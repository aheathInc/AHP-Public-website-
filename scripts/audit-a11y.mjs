// Provide an external audit-only axe file; no third-party script is shipped in the website.
import { launchBrowser } from "./browser.mjs";
import { serve } from "./static-server.mjs";
import { writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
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
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 1000 } });
    await page.goto(`http://127.0.0.1:${server.address().port}/`, {
      waitUntil: "networkidle",
    });
    await page.addScriptTag({ path: axePath });
    results[width] = await page.evaluate(async () => {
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
  for (const r of Object.values(results)) assert.deepEqual(r.violations, []);
  console.log("axe: zero violations at 390 and 1440px");
} finally {
  await browser?.close();
  await new Promise((r) => server.close(r));
}
