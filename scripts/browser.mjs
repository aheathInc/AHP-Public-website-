import { chromium } from "@playwright/test";
import { existsSync } from "node:fs";

export async function launchBrowser() {
  const path =
    process.env.CHROME_PATH ||
    (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined);
  try {
    // Stock Playwright browser when present (local dev, CI with browsers).
    return await chromium.launch({
      headless: true,
      executablePath: path,
      args: ["--no-sandbox"],
    });
  } catch (e) {
    if (e && typeof e === "object" && "executor" in e) throw e;
    // Minimal build images (e.g. Vercel) cannot run the stock browser;
    // the serverless build ships its own binary and libraries.
    const { default: serverless } = await import("@sparticuz/chromium");
    return chromium.launch({
      headless: true,
      executablePath: await serverless.executablePath(),
      args: [...serverless.args, "--no-sandbox"],
    });
  }
}
