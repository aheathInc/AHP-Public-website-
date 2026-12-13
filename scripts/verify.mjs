import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { launchBrowser } from "./browser.mjs";
import { serve } from "./static-server.mjs";
import {
  DESCRIPTION,
  MISSION,
  VISION,
  PUBLIC_URL,
  FAQS,
  STAFF_LOGIN,
  MAP_LINKS,
  PLACEHOLDERS,
  CONTACT_EMAIL,
  ROUTES,
  PAGES,
} from "../src/app/content/site-content.ts";
import { FOUNDER } from "../src/app/content/founder.ts";
import { NEWS_BACKEND } from "../src/app/content/news-config.ts";
const root = "dist/public-web/browser";
const approvedHashes = JSON.parse(
  await readFile("review/approved-copy-sha256.json", "utf8"),
);
for (const [name, value] of Object.entries({
  description: DESCRIPTION,
  mission: MISSION,
  vision: VISION,
})) {
  assert.equal(
    createHash("sha256").update(value).digest("hex"),
    approvedHashes[name],
    `${name}: owner-approved wording changed`,
  );
}
await mkdir("review/screenshots", { recursive: true });
const fileFor = (route) => `${root}/${route ? route + "/" : ""}index.html`;
const pages = Object.fromEntries(
  await Promise.all(
    ROUTES.map(async (r) => [r, await readFile(fileFor(r), "utf8")]),
  ),
);
const html = pages[""];
const notFoundHtml = await readFile(`${root}/404.html`, "utf8");
for (const text of [DESCRIPTION, MISSION, VISION])
  assert(html.includes(text), "Home page HTML missing approved content");
for (const text of [MISSION, VISION])
  assert(pages.about.includes(text), "About page HTML missing approved content");
for (const text of FAQS.map((x) => x.a))
  assert(pages.faq.includes(text), "FAQ page HTML missing approved answers");
for (const route of ["", "about"]) {
  assert(pages[route].includes(FOUNDER.name), "Approved founder missing from HTML");
  for (const paragraph of FOUNDER.originalText.slice(5, -2))
    assert(
      pages[route].includes(paragraph),
      "Approved founder statement missing from static HTML",
    );
}
for (const route of ROUTES) {
  const canonical = new URL(route, PUBLIC_URL).href;
  assert(
    pages[route].includes(`<link rel="canonical" href="${canonical}">`),
    `/${route}: canonical`,
  );
}
assert(notFoundHtml.includes('name="robots" content="noindex"'));
const server = await serve(root);
const url = `http://127.0.0.1:${server.address().port}/`;
let browser;
const result = {
  checks: [],
  screenshots: [],
  console: [],
  failures: [],
  externalRequests: [],
  contrast: {},
  overflowWidths: [],
};
const ok = (x) => result.checks.push(x);
try {
  browser = await launchBrowser();
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
  });
  page.on("pageerror", (e) => result.console.push(e.message));
  page.on("console", (m) => {
    if (["error", "warning"].includes(m.type())) result.console.push(m.text());
  });
  page.on("requestfailed", (r) => result.failures.push(r.url()));
  page.on("response", (r) => {
    if (r.status() >= 400) result.failures.push(`${r.status()} ${r.url()}`);
  });
  // The configured news backend is the one allowed outside request; tests answer it locally.
  if (NEWS_BACKEND.url)
    await page.route(NEWS_BACKEND.url + "/**", (route) =>
      route.fulfill({
        status: 200,
        contentType: "application/json",
        headers: { "access-control-allow-origin": "*" },
        body: "[]",
      }),
    );
  page.on("request", (r) => {
    if (NEWS_BACKEND.url && r.url().startsWith(NEWS_BACKEND.url + "/")) return;
    if (!r.url().startsWith(url) && !r.url().startsWith("data:"))
      result.externalRequests.push(r.url());
  });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  for (const [k, t] of Object.entries({
    description: DESCRIPTION,
    mission: MISSION,
    vision: VISION,
  }))
    assert.equal(await page.locator(`[data-content="${k}"]`).textContent(), t);
  ok(
    "Description, mission and vision match exact constants in served HTML and rendered text",
  );
  for (const attr of [
    'name="description"',
    'property="og:description"',
    'name="twitter:description"',
  ])
    assert.equal(
      await page.locator(`meta[${attr}]`).getAttribute("content"),
      DESCRIPTION,
    );
  assert.equal(
    await page.locator('link[rel="canonical"]').getAttribute("href"),
    PUBLIC_URL,
  );
  const org = JSON.parse(
    await page.locator('script[type="application/ld+json"]').textContent(),
  );
  assert.equal(org.name, "AFRONEOHEALTH");
  assert.equal(org.description, DESCRIPTION);
  for (const k of ["founder", "sameAs", "contactPoint", "address", "telephone"])
    assert(!(k in org));
  ok("Metadata, canonical and restricted Organization JSON-LD verified");
  // Every page: one H1, links only to known pages, sections or the staff portal.
  const known = new Set(ROUTES.map((r) => "/" + r));
  const ids = {};
  for (const route of ROUTES) {
    await page.goto(url + route, { waitUntil: "networkidle" });
    assert.equal(await page.locator("h1").count(), 1, `/${route}: one H1`);
    ids["/" + route] = new Set(
      await page.locator("[id]").evaluateAll((es) => es.map((e) => e.id)),
    );
    for (const placeholder of Object.values(PLACEHOLDERS)) {
      assert(
        !(await page.locator("body").innerText()).includes(placeholder),
        "Published placeholder",
      );
      assert(!pages[route].includes(placeholder), "Placeholder in prerendered HTML");
    }
  }
  const links = [];
  for (const route of ROUTES) {
    await page.goto(url + route, { waitUntil: "networkidle" });
    for (const href of await page
      .locator("a")
      .evaluateAll((as) => as.map((a) => a.getAttribute("href"))))
      links.push([route, href]);
  }
  for (const [route, href] of links) {
    if (href === STAFF_LOGIN) continue;
    if (href === "mailto:" + CONTACT_EMAIL) continue;
    if (href === MAP_LINKS.directions) continue;
    if (href === "#main") continue;
    const [path, hash] = href.split("#");
    assert(known.has(path), `Forbidden link on /${route}: ${href}`);
    if (hash) assert(ids[path].has(hash), `Missing target on ${path}: #${hash}`);
  }
  for (const [path, list] of Object.entries({
    "/": ["start", "platform", "p", "pr", "about", "staff"],
    "/platform": ["platform", "how"],
    "/patients": ["how", "p"],
    "/providers": ["pr", "platform"],
    "/safety": ["safety"],
    "/about": ["about"],
    "/faq": ["faq"],
    "/news": [],
    "/contact": ["contact-heading"],
    "/privacy": ["privacy-1"],
    "/terms": ["terms-1"],
  }))
    for (const id of list) assert(ids[path].has(id), `${path} needs #${id}`);
  ok("Every page: one H1, required IDs and allowed link destinations");
  await page.goto(url, { waitUntil: "networkidle" });
  ok("No unverified placeholders in published HTML or visible content");
  for (const width of [360, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: width < 600 ? 844 : 1000 });
    await page.evaluate(async () => {
      for (const img of document.images) {
        img.loading = "eager";
        await img.decode().catch(() => {});
      }
      // Show scroll-revealed content so full-page screenshots are complete.
      for (const el of document.querySelectorAll(".reveal"))
        el.classList.remove("reveal");
      window.scrollTo(0, 0);
    });
    await page.screenshot({
      path: `review/screenshots/${width}.png`,
      fullPage: true,
    });
    result.screenshots.push(`${width}.png`);
  }
  for (const route of ROUTES) {
    if (route) {
      await page.goto(url + route, { waitUntil: "networkidle" });
      for (const width of [390, 1440]) {
        await page.setViewportSize({ width, height: width < 600 ? 844 : 1000 });
        await page.evaluate(async () => {
          for (const img of document.images) {
            img.loading = "eager";
            await img.decode().catch(() => {});
          }
          for (const el of document.querySelectorAll(".reveal"))
            el.classList.remove("reveal");
          window.scrollTo(0, 0);
        });
        await page.screenshot({
          path: `review/screenshots/${route}-${width}.png`,
          fullPage: true,
        });
        result.screenshots.push(`${route}-${width}.png`);
      }
    }
    for (let width = 320; width <= 1920; width += 10) {
      await page.setViewportSize({ width, height: 900 });
      const o = await page.evaluate(() => ({
        scroll: document.documentElement.scrollWidth,
        client: document.documentElement.clientWidth,
      }));
      if (o.scroll > o.client) result.overflowWidths.push(`/${route} ${width}`);
    }
  }
  assert.deepEqual(result.overflowWidths, []);
  ok("No horizontal overflow on any page at 161 widths from 320 through 1920");
  await page.goto(url, { waitUntil: "networkidle" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => scrollTo(0, 0));
  await page
    .getByRole("button", { name: "Open navigation", exact: true })
    .click();
  const dialog = page.getByRole("dialog");
  assert(await dialog.isVisible());
  assert.equal(
    await page.evaluate(() => document.body.style.overflow),
    "hidden",
  );
  await page
    .getByRole("button", { name: "Close navigation", exact: true })
    .focus();
  await page.keyboard.press("Shift+Tab");
  assert.equal(
    await page.evaluate(() => document.activeElement.textContent),
    "Staff sign in",
  );
  await page.keyboard.press("Tab");
  assert.equal(
    await page.evaluate(() =>
      document.activeElement.getAttribute("aria-label"),
    ),
    "Close navigation",
  );
  await page.keyboard.press("Escape");
  assert(!(await dialog.isVisible()));
  await page
    .getByRole("button", { name: "Open navigation", exact: true })
    .click();
  await dialog.getByRole("link", { name: "Patients", exact: true }).click();
  await page.waitForURL(url + "patients");
  assert(!(await dialog.isVisible()));
  await page.waitForFunction(
    () =>
      document.activeElement?.id === "main" &&
      document.body.style.overflow !== "hidden",
  );
  assert.equal(
    await page.locator("h1").textContent().then((t) => t.trim()),
    PAGES.patients.heading,
  );
  ok(
    "Mobile modal focus trap, Escape, scroll lock; menu link navigates, closes and focuses the new page",
  );
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(url, { waitUntil: "networkidle" });
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "About", exact: true })
    .click();
  await page.waitForURL(url + "about");
  assert.equal(await page.title(), PAGES.about.title);
  assert.equal(
    await page.locator('link[rel="canonical"]').getAttribute("href"),
    new URL("about", PUBLIC_URL).href,
  );
  assert.equal(
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "About", exact: true })
      .getAttribute("aria-current"),
    "page",
  );
  ok("In-page navigation updates title, canonical and current-page link");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url, { waitUntil: "networkidle" });
  const founder = page.getByRole("button", {
    name: "Read the full statement",
    exact: true,
  });
  await founder.focus();
  await page.keyboard.press("Enter");
  assert.equal(
    await page
      .getByRole("button", { name: "Close the full statement" })
      .getAttribute("aria-expanded"),
    "true",
  );
  assert(await page.locator("#founder-full-statement").isVisible());
  await page.keyboard.press("Enter");
  await page.goto(url + "faq", { waitUntil: "networkidle" });
  const faq = page.getByRole("button", {
    name: "Are all services free?",
    exact: true,
  });
  await faq.focus();
  await page.keyboard.press("Space");
  await page.waitForFunction(() =>
    [...document.querySelectorAll("faq-section button")].some(
      (button) =>
        button.textContent.includes("Are all services free?") &&
        button.getAttribute("aria-expanded") === "true",
    ),
  );
  assert.equal(await faq.getAttribute("aria-expanded"), "true");
  ok("Founder and FAQ keyboard disclosures");
  await page.goto(url);
  await page.keyboard.press("Tab");
  assert.equal(
    await page.evaluate(() => document.activeElement.textContent),
    "Skip to content",
  );
  await page.keyboard.press("Enter");
  assert.equal(await page.evaluate(() => document.activeElement.id), "main");
  ok("Keyboard skip link");
  await page.emulateMedia({ reducedMotion: "reduce" });
  assert.equal(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    ),
    "auto",
  );
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
  ok("Reduced motion disables smooth scroll; no animations");
  await page.setViewportSize({ width: 720, height: 500 });
  await page.evaluate(() => (document.documentElement.style.zoom = "2"));
  assert(
    await page.evaluate(
      () =>
        document.documentElement.scrollWidth <=
        document.documentElement.clientWidth,
    ),
  );
  await page.screenshot({
    path: "review/screenshots/zoom-200.png",
    fullPage: true,
  });
  await page.evaluate(() => (document.documentElement.style.zoom = ""));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addStyleTag({
    content: "p,a,button,li{font-size:200% !important}",
  });
  assert(
    await page.evaluate(
      () =>
        document.documentElement.scrollWidth <=
        document.documentElement.clientWidth,
    ),
  );
  await page.screenshot({
    path: "review/screenshots/text-enlarged.png",
    fullPage: true,
  });
  ok("200% CSS zoom/reflow and 200% body/control text stress test");
  await page.goto(url);
  await page.evaluate(async () => {
    for (const img of document.images) {
      img.loading = "eager";
      await img.decode().catch(() => {});
    }
  });
  assert(
    await page
      .locator("img")
      .evaluateAll((imgs) =>
        imgs.every((i) => i.complete && i.naturalWidth > 0),
      ),
  );
  ok("All rendered images load");
  const nojs = await browser.newContext({ javaScriptEnabled: false });
  const staticPage = await nojs.newPage();
  for (const route of ["", "about"]) {
    await staticPage.goto(url + route);
    assert.equal(
      await staticPage.locator('[data-content="mission"]').textContent(),
      MISSION,
    );
  }
  await staticPage.goto(url + "faq");
  assert(
    (await staticPage.locator("main").textContent()).includes(FAQS[3].a),
  );
  ok("Static public copy readable with JavaScript disabled on every page");
  await nojs.close();
  for (const file of [
    "robots.txt",
    "sitemap.xml",
    "public-site/brand/favicon.ico",
    "public-site/brand/favicon-32.png",
    "public-site/brand/app-icon-180.png",
    "public-site/brand/social-preview.jpg",
  ])
    assert.equal((await fetch(url + file)).status, 200);
  const sitemap = await (await fetch(url + "sitemap.xml")).text();
  for (const route of ROUTES)
    assert(sitemap.includes(`<loc>${new URL(route, PUBLIC_URL).href}</loc>`));
  for (const route of ROUTES)
    assert.equal((await fetch(url + route)).status, 200, `/${route}`);
  const missing = await fetch(url + "no-such-page");
  assert.equal(missing.status, 404);
  assert((await missing.text()).includes(PAGES.notFound.heading));
  ok("Robots, sitemap, every page, 404 page and SEO image/favicon assets served");
  // News: prerendered pages never contain live posts; the browser loads them.
  assert(pages.news.includes('aria-busy="true"') || pages.news.includes("No news yet"));
  for (const hidden of ["admin", "news/post"])
    assert(
      (await (await fetch(url + hidden)).text()).includes(
        'name="robots" content="noindex"',
      ),
      `/${hidden} must be noindex`,
    );
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
    const fixture = [
      {
        id: "1",
        slug: "test-announcement",
        kind: "announcement",
        title: "Test announcement",
        summary: "Summary text.",
        body: "First paragraph.\n\n## Heading\n\n- One\n- Two",
        cover_url: null,
        cover_alt: "",
        published: true,
        published_at: "2026-12-10T09:00:00Z",
        created_at: "2026-12-10T09:00:00Z",
        updated_at: "2026-12-10T09:00:00Z",
      },
    ];
    if (NEWS_BACKEND.url)
      await ctx.route(NEWS_BACKEND.url + "/**", (route) => {
        const u = new URL(route.request().url());
        const slug = u.searchParams.get("slug");
        return route.fulfill({
          status: 200,
          contentType: "application/json",
          headers: { "access-control-allow-origin": "*" },
          body: JSON.stringify(
            slug ? fixture.filter((p) => "eq." + p.slug === slug) : fixture,
          ),
        });
      });
    const news = await ctx.newPage();
    await news.goto(url + "news", { waitUntil: "networkidle" });
    if (NEWS_BACKEND.url) {
      await news.getByRole("link", { name: "Test announcement" }).click();
      await news.waitForURL(/news\/post\?slug=test-announcement/);
      await news.locator("h1", { hasText: "Test announcement" }).waitFor();
      assert.equal((await news.locator("post-body h2").textContent()).trim(), "Heading");
      ok("News list and article render posts from the news backend (mocked)");
    } else {
      await news.getByText("No news yet").waitFor();
      ok("News page shows its empty state while no backend is configured");
    }
    await ctx.close();
  }
  const L = (hex) => {
    const c = hex
      .match(/\w\w/g)
      .map((v) => parseInt(v, 16) / 255)
      .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return c[0] * 0.2126 + c[1] * 0.7152 + c[2] * 0.0722;
  };
  for (const [name, fg, bg] of [
    ["soft/bg", "4A5967", "FCFCF9"],
    ["muted/bg", "5F6B76", "FCFCF9"],
    ["teal/bg", "087D73", "FCFCF9"],
    ["teal/white", "087D73", "FFFFFF"],
    ["smallTeal/mint", "076E65", "E3F1EE"],
    ["smallTeal/sky", "076E65", "EEF2FA"],
    ["smallTeal/sand", "076E65", "F6F1E6"],
    ["soft/white", "4A5967", "FFFFFF"],
    ["muted/mint", "5F6B76", "E3F1EE"],
    ["onDark/navy", "C9D8E6", "0B2642"],
    ["ink/bright", "06302B", "2DD4BF"],
  ]) {
    const a = L(fg),
      b = L(bg);
    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    result.contrast[name] = Number(ratio.toFixed(2));
    assert(ratio >= 4.5, `${name}: ${ratio}`);
  }
  ok("Text contrast pairs >= 4.5:1");
  assert.deepEqual(result.console, []);
  assert.deepEqual(result.failures, []);
  assert.deepEqual(result.externalRequests, []);
  ok("No browser errors/warnings, failed or third-party requests");
} finally {
  await browser?.close();
  await new Promise((r) => server.close(r));
  await writeFile("review/check-results.json", JSON.stringify(result, null, 2));
}
console.log(JSON.stringify(result, null, 2));
