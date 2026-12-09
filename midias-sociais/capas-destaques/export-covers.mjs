import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";

// Usage: node midias-sociais/capas-destaques/export-covers.mjs
// Exports all 4 Instagram Highlight Covers (1080x1920 PNG) into exports/

const dir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const htmlPath = path.join(dir, "covers.html");
const outDir = path.join(dir, "exports");
fs.mkdirSync(outDir, { recursive: true });

const COVERS = [
  { id: 1, name: "capa-01-projetos.png" },
  { id: 2, name: "capa-02-sistemas.png" },
  { id: 3, name: "capa-03-sobre.png" },
  { id: 4, name: "capa-04-orcamento.png" },
];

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
  throw new Error("Chrome/Edge not found.");
}

const baseUrl = pathToFileURL(htmlPath).href;

for (const cover of COVERS) {
  const outPath = path.join(outDir, cover.name);
  const url = `${baseUrl}?cover=${cover.id}`;
  console.log(`Exporting ${cover.name} (1080x1920)...`);
  execFileSync(
    bin,
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      "--window-size=1080,1920",
      "--virtual-time-budget=3000",
      `--screenshot=${outPath}`,
      url,
    ],
    { stdio: "ignore", timeout: 30000 }
  );
}

console.log(`Done: 4 highlight covers exported to ${outDir}`);
