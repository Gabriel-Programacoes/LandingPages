import fs from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

const dir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const outDir = path.join(dir, "assets", "site-previews");
fs.mkdirSync(outDir, { recursive: true });

const SITES = [
  // Tema 01
  { key: "swisstransfer", url: "https://www.swisstransfer.com/" },
  { key: "photopea", url: "https://www.photopea.com/" },
  { key: "squoosh", url: "https://squoosh.app/" },
  { key: "sharedrop", url: "https://www.sharedrop.io/" },
  { key: "virustotal", url: "https://www.virustotal.com/gui/home/upload" },
  // Tema 02
  { key: "fontshare", url: "https://www.fontshare.com/" },
  { key: "phosphoricons", url: "https://phosphoricons.com/" },
  { key: "mobbin", url: "https://mobbin.com/" },
  { key: "21st", url: "https://21st.dev/" },
  { key: "typescale", url: "https://typescale.com/" },
  // Tema 03
  { key: "cal", url: "https://cal.com/" },
  { key: "tally", url: "https://tally.so/" },
  { key: "excalidraw", url: "https://excalidraw.com/" },
  { key: "penpot", url: "https://penpot.app/" },
  // Tema 05
  { key: "tinywow", url: "https://tinywow.com/" },
  { key: "ilovepdf", url: "https://www.ilovepdf.com/" },
  { key: "pixian", url: "https://pixian.ai/" },
  { key: "tempmail", url: "https://temp-mail.org/" },
];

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

async function captureOne(site) {
  const outPath = path.join(outDir, `${site.key}.png`);
  try {
    await execFileAsync(
      bin,
      [
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        "--force-device-scale-factor=1",
        "--window-size=1280,800",
        "--virtual-time-budget=5000",
        `--screenshot=${outPath}`,
        site.url,
      ],
      { timeout: 22000 }
    );
    const sz = fs.existsSync(outPath) ? fs.statSync(outPath).size : 0;
    console.log(`  OK  ${site.key}.png (${(sz / 1024).toFixed(0)} KB)`);
  } catch (err) {
    console.log(`  SKIP ${site.key}: ${err.message.split("\n")[0]}`);
  }
}

// Run 5 at a time for speed
for (let i = 0; i < SITES.length; i += 5) {
  await Promise.all(SITES.slice(i, i + 5).map(captureOne));
}
console.log("Capture pass complete.");
