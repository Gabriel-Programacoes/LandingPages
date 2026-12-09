import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";

// Usage:
//   npm run dev   (in another terminal)
//   node scripts/capture-previews.mjs [base-url]
// Captures 1440x900 (16:10) previews of all 10 routes into public/previews/<slug>.png
// Uses Playwright if available; otherwise falls back automatically to native headless Chrome/Edge (zero dependencies).

const base = process.argv[2] && process.argv[2].startsWith("http")
  ? process.argv[2]
  : process.argv[3] || "http://localhost:3000";

const ROUTES = [
  "/Nexa",
  "/SculptedSilence",
  "/SpectralCore",
  "/DraftedObsidian",
  "/LegisFlow",
  "/CinematicInkConcrete",
  "/Densify",
  "/AvantGarde",
  "/Valmont",
  "/LexDossier",
];

const outDir = path.resolve(process.cwd(), "public/previews");
fs.mkdirSync(outDir, { recursive: true });

async function captureWithPlaywright() {
  const require = createRequire(import.meta.url);
  const { chromium } = require("playwright");
  let browser;
  try {
    browser = await chromium.launch({ channel: "msedge" });
  } catch {
    browser = await chromium.launch();
  }
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    for (const route of ROUTES) {
      const slug = route.replace(/^\/+/, "").toLowerCase();
      const outPath = path.join(outDir, `${slug}.png`);
      console.log(`[playwright] ${base}${route} -> public/previews/${slug}.png`);
      await page.goto(`${base}${route}`, { waitUntil: "networkidle" });
      await page.waitForTimeout(1200);
      await page.evaluate(() => {
        const hub = document.querySelector("[data-hub-menu]");
        if (hub instanceof HTMLElement) hub.style.display = "none";
      });
      await page.screenshot({ path: outPath, type: "png" });
    }
  } finally {
    await browser.close();
  }
}

function findNativeBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean);

  return candidates.find((p) => fs.existsSync(p)) || null;
}

function captureWithNativeBrowser() {
  const bin = findNativeBrowser();
  if (!bin) {
    throw new Error(
      "Neither Playwright nor Chrome/Edge was found. Install Playwright (`npm i -D playwright`) or set CHROME_PATH."
    );
  }
  console.log(`Using native headless browser: ${bin}`);
  for (const route of ROUTES) {
    const slug = route.replace(/^\/+/, "").toLowerCase();
    const outPath = path.join(outDir, `${slug}.png`);
    const url = `${base}${route}`;
    console.log(`[headless] ${url} -> public/previews/${slug}.png`);
    execFileSync(
      bin,
      [
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        "--window-size=1440,900",
        "--virtual-time-budget=3500",
        `--screenshot=${outPath}`,
        url,
      ],
      { stdio: "ignore", timeout: 30000 }
    );
  }
}

try {
  await captureWithPlaywright();
} catch (err) {
  if (err && (err.code === "MODULE_NOT_FOUND" || String(err.message).includes("Cannot find module"))) {
    captureWithNativeBrowser();
  } else {
    throw err;
  }
}

console.log(`Done: captured ${ROUTES.length} previews in public/previews/.`);
