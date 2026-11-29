// scripts/capture.mjs — render design.html in a real Chromium and save
// a 1024x1024 PNG screenshot as entry.png (next to this repo's root).
// Run: node scripts/capture.mjs
// Uses playwright-core from the shared toolchain install; the browser
// binary is the Playwright-managed Chromium in ~/.cache/ms-playwright.
import { chromium } from "playwright-core";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { existsSync, readdirSync } from "node:fs";
import { homedir } from "node:os";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const HTML = join(ROOT, "design.html");
const OUT = join(ROOT, "entry.png");

function findChromium() {
  const base = join(homedir(), ".cache", "ms-playwright");
  if (!existsSync(base)) return null;
  for (const dir of readdirSync(base)) {
    if (!dir.startsWith("chromium-")) continue;
    const p = join(base, dir, "chrome-linux64", "chrome");
    if (existsSync(p)) return p;
    const p2 = join(base, dir, "chrome-linux", "chrome");
    if (existsSync(p2)) return p2;
  }
  return null;
}

const executablePath = findChromium();
if (!executablePath) {
  console.error("capture: no Playwright Chromium found under ~/.cache/ms-playwright");
  process.exit(1);
}

const browser = await chromium.launch({ executablePath });
const page = await browser.newPage({ viewport: { width: 1024, height: 1024 } });
await page.goto("file://" + HTML, { waitUntil: "load" });
await page.waitForTimeout(400);
await page.screenshot({ path: OUT });
await browser.close();
console.log("capture: wrote " + OUT);
