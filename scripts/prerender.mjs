// Build-time DOM snapshots of every Angular route. Not Angular SSR or hydration.
// No server process is required in production: each page is a plain HTML file
// (about/index.html and so on) that any static host serves. Angular then boots
// on top of the same content for interactions and page-to-page navigation.
import { mkdir, readdir, rename, readFile, writeFile } from "node:fs/promises";
import { launchBrowser } from "./browser.mjs";
import { serve } from "./static-server.mjs";
import {
  DESCRIPTION,
  MISSION,
  VISION,
  ROUTES,
  HIDDEN_ROUTES,
  PAGES,
  describe,
} from "../src/app/content/site-content.ts";
const root = "dist/public-web/browser";
await mkdir(`${root}/public-site`, { recursive: true });
for (const file of await readdir(root))
  if (/\.(js|css|map)$/.test(file))
    await rename(`${root}/${file}`, `${root}/public-site/${file}`);
// The client-only shell. Every route is rendered from it before any page is written.
const shell = await readFile(`${root}/index.html`, "utf8");
await writeFile(`${root}/_shell.html`, shell);
const server = await serve(root, 0, { fallback: "_shell.html" });
const base = `http://127.0.0.1:${server.address().port}/`;
const escape = (s) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
// Approved copy that must render exactly, by route.
const required = {
  "": { description: DESCRIPTION, mission: MISSION, vision: VISION },
  about: { mission: MISSION, vision: VISION },
};
let browser;
const outputs = [];
try {
  browser = await launchBrowser();
  for (const route of [...ROUTES, ...HIDDEN_ROUTES, "__not-found__"]) {
    const page = await browser.newPage();
    // Pages that show live news render their loading state, never a stale copy.
    await page.addInitScript(() => (window.__PRERENDER__ = true));
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(base + route, { waitUntil: "networkidle" });
    await page.waitForSelector("main h1");
    for (const [key, text] of Object.entries(required[route] ?? {}))
      if ((await page.locator(`[data-content="${key}"]`).textContent()) !== text)
        throw new Error(`/${route}: ${key} rendered copy mismatch`);
    if (errors.length) throw new Error(errors.join("\n"));
    // Keep the build-generated head, scripts and stylesheet links; snapshot only the
    // app root, and copy Angular's component styles so no-JS readers see the design.
    const snapshot = await page.locator("app-root").evaluate((e) => e.innerHTML);
    const componentStyles = await page.locator("head style").evaluateAll((es) =>
      es
        .filter((e) => e.textContent.includes("_ngcontent"))
        .map((e) => e.outerHTML)
        .join("\n"),
    );
    const head = await page.evaluate(() => ({
      title: document.title,
      canonical: document.querySelector('link[rel="canonical"]').href,
    }));
    let html = shell
      .replace("<app-root></app-root>", `<app-root>${snapshot}</app-root>`)
      .replace("</head>", `${componentStyles}</head>`)
      .replace(/<title>[^<]*<\/title>/, `<title>${escape(head.title)}</title>`)
      .replace(
        /(<meta property="og:title" content=")[^"]*/,
        `$1${escape(head.title)}`,
      )
      .replace(
        /(<meta name="twitter:title" content=")[^"]*/,
        `$1${escape(head.title)}`,
      )
      .replace(
        /(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*/g,
        `$1${escape(describe(route === "__not-found__" ? PAGES.notFound.path : route))}`,
      );
    const notFound = route === "__not-found__";
    if (notFound || HIDDEN_ROUTES.includes(route))
      html = html
        .replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex">')
        .replace(/<meta property="og:url"[^>]*>/, "");
    else
      html = html
        .replace(/(<link rel="canonical" href=")[^"]*/, `$1${head.canonical}`)
        .replace(/(<meta property="og:url" content=")[^"]*/, `$1${head.canonical}`);
    const file = notFound
      ? `${root}/404.html`
      : `${root}/${route ? route + "/" : ""}index.html`;
    outputs.push([file, html]);
    await page.close();
  }
} finally {
  await browser?.close();
  await new Promise((resolve) => server.close(resolve));
}
const { rm } = await import("node:fs/promises");
await rm(`${root}/_shell.html`);
for (const [file, html] of outputs) {
  await mkdir(file.slice(0, file.lastIndexOf("/")), { recursive: true });
  await writeFile(file, html);
  console.log(`Prerendered ${file} (${Buffer.byteLength(html)} bytes)`);
}
console.log("Approved copy assertions passed.");
