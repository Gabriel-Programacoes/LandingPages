import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { spawn } from "node:child_process";

// Deterministic 1080x1920 30fps H.264 MP4 Showreel renderer (Chrome CDP + ffmpeg)
// Usage: node midias-sociais/reel-01-portfolio-3d/render-reel.mjs

const WIDTH = 1080;
const HEIGHT = 1920;
const FPS = 30;
const DURATION = 15.0;
const TOTAL_FRAMES = Math.round(DURATION * FPS);
const PORT = 9335;

const dir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const htmlUrl = `${pathToFileURL(path.join(dir, "reel-portfolio-3d.html")).href}?manual=1`;
const outMp4 = path.join(dir, "gabriel-alves-showreel-3d-1080x1920.mp4");
const checkDir = path.join(dir, "frames-check");
fs.mkdirSync(checkDir, { recursive: true });

const CHECK_FRAMES = new Map([
  [Math.round(1.6 * FPS), "cena-1-hook.jpg"],
  [Math.round(4.2 * FPS), "cena-2-galeria-3d.jpg"],
  [Math.round(9.0 * FPS), "cena-3-split-craft.jpg"],
  [Math.round(11.8 * FPS), "cena-4-10-projetos.jpg"],
  [Math.round(14.2 * FPS), "cena-5-cta.jpg"],
]);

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

const chromeBin = findBrowser();
if (!chromeBin) throw new Error("Chrome/Edge not found.");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForDevTools(port) {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      if (res.ok) {
        const targets = await res.json();
        const page = targets.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
        if (page) return page.webSocketDebuggerUrl;
      }
    } catch {}
    await sleep(150);
  }
  throw new Error("Chrome DevTools did not respond.");
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.ready = new Promise((resolve, reject) => {
      this.ws.addEventListener("open", resolve);
      this.ws.addEventListener("error", reject);
    });
    this.ws.addEventListener("message", (evt) => {
      const msg = JSON.parse(evt.data.toString());
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      }
    });
  }
  async send(method, params = {}) {
    await this.ready;
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  close() {
    this.ws.close();
  }
}

const userDataDir = path.join(dir, ".chrome-profile");
fs.mkdirSync(userDataDir, { recursive: true });

console.log(`Launching headless Chrome on port ${PORT}...`);
const chrome = spawn(
  chromeBin,
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--no-first-run",
    "--no-default-browser-check",
    `--user-data-dir=${userDataDir}`,
    `--remote-debugging-port=${PORT}`,
    `--window-size=${WIDTH},${HEIGHT}`,
    "about:blank",
  ],
  { stdio: "ignore" }
);

let cdp;
try {
  const wsUrl = await waitForDevTools(PORT);
  cdp = new CDPClient(wsUrl);

  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: WIDTH,
    height: HEIGHT,
    deviceScaleFactor: 1,
    mobile: false,
  });

  await cdp.send("Page.navigate", { url: htmlUrl });
  await cdp.send("Runtime.evaluate", {
    awaitPromise: true,
    expression: `new Promise(async (resolve) => {
      const waitLoad = () => new Promise(r => document.readyState === "complete" ? r() : window.addEventListener("load", r, { once: true }));
      await waitLoad();
      await document.fonts.ready;
      const imgs = Array.from(document.images);
      await Promise.all(imgs.map(img => img.complete ? Promise.resolve() : new Promise(r => { img.onload = r; img.onerror = r; })));
      setTimeout(resolve, 250);
    })`,
  });

  console.log(`Rendering ${TOTAL_FRAMES} frames @ ${FPS}fps -> ${path.basename(outMp4)}...`);
  const ffmpeg = spawn(
    "ffmpeg",
    [
      "-y",
      "-f", "image2pipe",
      "-vcodec", "mjpeg",
      "-r", String(FPS),
      "-i", "-",
      "-c:v", "libx264",
      "-pix_fmt", "yuv420p",
      "-profile:v", "high",
      "-level", "4.2",
      "-crf", "17",
      "-preset", "medium",
      "-movflags", "+faststart",
      outMp4,
    ],
    { stdio: ["pipe", "ignore", "pipe"] }
  );

  let ffmpegErr = "";
  ffmpeg.stderr.on("data", (d) => (ffmpegErr += d.toString()));

  const t0 = Date.now();
  for (let frame = 0; frame < TOTAL_FRAMES; frame++) {
    const t = frame / FPS;
    await cdp.send("Runtime.evaluate", {
      expression: `window.setFrameTime(${t.toFixed(4)});`,
    });
    const { data } = await cdp.send("Page.captureScreenshot", {
      format: "jpeg",
      quality: 95,
      fromSurface: true,
    });
    const buf = Buffer.from(data, "base64");

    if (CHECK_FRAMES.has(frame)) {
      fs.writeFileSync(path.join(checkDir, CHECK_FRAMES.get(frame)), buf);
    }

    if (!ffmpeg.stdin.write(buf)) {
      await new Promise((r) => ffmpeg.stdin.once("drain", r));
    }

    if ((frame + 1) % 90 === 0 || frame === TOTAL_FRAMES - 1) {
      const pct = Math.round(((frame + 1) / TOTAL_FRAMES) * 100);
      const sec = ((Date.now() - t0) / 1000).toFixed(1);
      console.log(`  Rendered ${frame + 1}/${TOTAL_FRAMES} (${pct}%) in ${sec}s`);
    }
  }

  ffmpeg.stdin.end();
  const exitCode = await new Promise((resolve) => ffmpeg.on("close", resolve));
  if (exitCode !== 0) {
    throw new Error(`ffmpeg failed (${exitCode}): ${ffmpegErr.slice(-500)}`);
  }

  const sizeMb = (fs.statSync(outMp4).size / (1024 * 1024)).toFixed(2);
  console.log(`Done! Exported ${outMp4} (${sizeMb} MB)`);
} finally {
  if (cdp) cdp.close();
  chrome.kill();
  fs.rmSync(userDataDir, { recursive: true, force: true });
}
