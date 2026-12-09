import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";

// Usage: node midias-sociais/carrossel-02-nexo/export-slides.mjs
// Exports:
//   - exports/slide-01.png .. slide-06.png (1080x1350 PNG for Instagram)
//   - exports/nexo-carrossel-linkedin.pdf  (6-page 1080x1350 PDF for LinkedIn Document Carousel)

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
if (!bin) throw new Error("Chrome/Edge not found.");

const baseUrl = pathToFileURL(htmlPath).href;

// 1. Export 6 PNGs for Instagram
for (let i = 1; i <= 6; i++) {
  const fileName = `slide-0${i}.png`;
  const outPath = path.join(outDir, fileName);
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
      `${baseUrl}?slide=${i}`,
    ],
    { stdio: "ignore", timeout: 30000 }
  );
}

// 2. Export multi-page PDF for LinkedIn Document Carousel
const pdfPath = path.join(outDir, "nexo-carrossel-linkedin.pdf");
console.log("Exporting nexo-carrossel-linkedin.pdf (6 pages for LinkedIn)...");
execFileSync(
  bin,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--virtual-time-budget=3500",
    `--print-to-pdf=${pdfPath}`,
    baseUrl,
  ],
  { stdio: "ignore", timeout: 30000 }
);

console.log(`Done: 6 PNGs + LinkedIn PDF exported to ${outDir}`);
