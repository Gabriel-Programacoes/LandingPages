import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";

// Usage: node midias-sociais/carrossel-01-o-que-construo/export-slides.mjs
// Exports all 5 slides from slides.html into 1080x1350 PNG files ready for Instagram.

const dir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const htmlPath = path.join(dir, "slides.html");
const outDir = path.join(dir, "exports");
fs.mkdirSync(outDir, { recursive: true });

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
  ].filter(Boolean);
  return candidates.find((p) => fs.existsSync(p)) || null;
}

const bin = findBrowser();
if (!bin) {
  throw new Error("Chrome/Edge not found. Set CHROME_PATH or open slides.html directly in your browser.");
}

const baseUrl = pathToFileURL(htmlPath).href;

for (let i = 1; i <= 5; i++) {
  const fileName = `slide-0${i}.png`;
  const outPath = path.join(outDir, fileName);
  const url = `${baseUrl}?slide=${i}`;
  console.log(`Exporting ${fileName} (1080x1350)...`);
  execFileSync(
    bin,
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      "--window-size=1080,1350",
      "--virtual-time-budget=3000",
      `--screenshot=${outPath}`,
      url,
    ],
    { stdio: "ignore", timeout: 30000 }
  );
}

console.log(`Done: 5 slides exported to ${outDir}`);
