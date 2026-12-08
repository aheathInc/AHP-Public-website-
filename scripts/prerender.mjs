// Build-time DOM snapshot of the single Angular route. Not Angular SSR or hydration.
// No server process is required in production. Angular bootstraps the same content for interactions.
import { mkdir, readdir, rename, readFile, writeFile } from "node:fs/promises";
import { launchBrowser } from "./browser.mjs";
import { serve } from "./static-server.mjs";
import {
  DESCRIPTION,
  MISSION,
  VISION,
} from "../src/app/content/site-content.ts";
const root = "dist/public-web/browser";
await mkdir(`${root}/public-site`, { recursive: true });
for (const file of await readdir(root))
  if (/\.(js|css|map)$/.test(file))
    await rename(`${root}/${file}`, `${root}/public-site/${file}`);
const server = await serve(root);
let browser;
try {
  browser = await launchBrowser();
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(`http://127.0.0.1:${server.address().port}/`, {
    waitUntil: "networkidle",
  });
  await page.waitForSelector('[data-content="vision"]');
  for (const [key, text] of Object.entries({
    description: DESCRIPTION,
    mission: MISSION,
    vision: VISION,
  }))
    if ((await page.locator(`[data-content="${key}"]`).textContent()) !== text)
      throw new Error(`${key} rendered copy mismatch`);
  if (errors.length) throw new Error(errors.join("\n"));
  // Preserve build-generated head, scripts and stylesheet links. Only snapshot the root;
  // Angular's component style tags are copied separately so no-JS readers see the design.
  const original = await readFile(`${root}/index.html`, "utf8");
  const snapshot = await page.locator("app-root").evaluate((e) => e.innerHTML);
  const componentStyles = await page.locator("head style").evaluateAll((es) =>
    es
      .filter((e) => e.textContent.includes("_ngcontent"))
      .map((e) => e.outerHTML)
      .join("\n"),
  );
  const html = original
    .replace("<app-root></app-root>", `<app-root>${snapshot}</app-root>`)
    .replace("</head>", `${componentStyles}</head>`);
  await writeFile(`${root}/index.html`, html);
  console.log(
    `Prerendered / → ${root}/index.html (${Buffer.byteLength(html)} bytes). Approved copy assertions passed.`,
  );
} finally {
  await browser?.close();
  await new Promise((resolve) => server.close(resolve));
}
