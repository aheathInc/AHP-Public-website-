// Provide an external audit-only axe file; no third-party script is shipped in the website.
import { launchBrowser } from "./browser.mjs";
import { serve } from "./static-server.mjs";
import { writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { ROUTES, HIDDEN_ROUTES } from "../src/app/content/site-content.ts";
const axePath = process.env.AXE_PATH;
if (!axePath)
  throw new Error(
    "Set AXE_PATH to an installed axe-core/axe.min.js (audit-only).",
  );
const server = await serve("dist/public-web/browser");
let browser;
const results = {};
try {
  browser = await launchBrowser();
  for (const route of [...ROUTES, ...HIDDEN_ROUTES, "no-such-page"])
  for (const width of [390, 1440]) {
    // The audit injects axe, which the site's Content-Security-Policy would block.
    const page = await browser.newPage({
      viewport: { width, height: 1000 },
      bypassCSP: true,
    });
    await page.goto(`http://127.0.0.1:${server.address().port}/${route}`, {
      waitUntil: "networkidle",
    });
    await page.addScriptTag({ path: axePath });
    results[`/${route} ${width}`] = await page.evaluate(async () => {
      const r = await axe.run(document, {
        runOnly: {
          type: "tag",
          values: ["wcag2a", "wcag2aa", "wcag21aa", "best-practice"],
        },
      });
      return {
        version: axe.version,
        violations: r.violations,
        incomplete: r.incomplete.map((i) => ({
          id: i.id,
          description: i.description,
        })),
        passes: r.passes.length,
      };
    });
    await page.close();
  }
  await writeFile("review/axe-results.json", JSON.stringify(results, null, 2));
  for (const [k, r] of Object.entries(results))
    assert.deepEqual(r.violations.map((v) => `${k}: ${v.id}`), []);
  console.log("axe: zero violations on every page at 390 and 1440px");
} finally {
  await browser?.close();
  await new Promise((r) => server.close(r));
}
