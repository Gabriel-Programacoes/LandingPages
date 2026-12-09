import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";

// Usage: node midias-sociais/stories-destaques/export-stories.mjs
// Exports 4 Highlight Stories (1080x1920 PNG) to exports/

const dir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const htmlUrl = pathToFileURL(path.join(dir, "stories.html")).href;
const outDir = path.join(dir, "exports");
fs.mkdirSync(outDir, { recursive: true });

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  ].filter(Boolean);
  return candidates.find((p) => fs.existsSync(p)) || null;
}

const bin = findBrowser();
if (!bin) throw new Error("Chrome/Edge not found.");

const items = [
  { id: "story-1", file: "story-01-projetos.png" },
  { id: "story-2", file: "story-02-sistemas.png" },
  { id: "story-3", file: "story-03-sobre.png" },
  { id: "story-4", file: "story-04-orcamento.png" },
];

for (const item of items) {
  const outPath = path.join(outDir, item.file);
  console.log(`Exporting ${item.file} (1080x1920)...`);
  execFileSync(
    bin,
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      "--window-size=1080,1920",
      "--virtual-time-budget=3500",
      `--screenshot=${outPath}`,
      `${htmlUrl}?story=${item.id}`,
    ],
    { stdio: "ignore", timeout: 30000 }
  );
}

console.log("Done: All 4 Highlight Stories exported!");
