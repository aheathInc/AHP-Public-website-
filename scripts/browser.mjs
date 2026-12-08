import { chromium } from "@playwright/test";
import { existsSync } from "node:fs";
export function launchBrowser() {
  const path =
    process.env.CHROME_PATH ||
    (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined);
  return chromium.launch({
    headless: true,
    executablePath: path,
    args: ["--no-sandbox"],
  });
}
