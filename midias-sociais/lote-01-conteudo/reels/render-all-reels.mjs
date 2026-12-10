import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { THEMES } from "../data.mjs";

// V2 VISUAL SHOWCASE REELS (Zero PowerPoint! Real 3D floating browser screens + Ken Burns + 3-word punchy captions)
// Usage: node render-all-reels.mjs [01 02 ...]

const CLI = "C:\\Users\\Ti-03\\.gemini\\antigravity-cli\\skills\\hyperframes\\scripts\\plugin-cli.mjs";
const dir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const compDir = path.join(dir, "compositions");
const outDir = path.join(dir, "exports");
const imgDir = path.join(dir, "assets", "images");
fs.mkdirSync(compDir, { recursive: true });
fs.mkdirSync(outDir, { recursive: true });

const IMG_MAP = {
  SwissTransfer: "swisstransfer.png",
  Photopea: "photopea.png",
  Squoosh: "squoosh.png",
  ShareDrop: "sharedrop.png",
  VirusTotal: "virustotal.png",
  Fontshare: null, // Uses bespoke Aa editorial specimen inside browser frame
  "Phosphor Icons": "phosphoricons.png",
  Mobbin: "mobbin.png",
  "21st.dev": "21st.png",
  "Type Scale": "typescale.png",
  "Cal.com": "cal.png",
  "Tally & Formbricks": "tally.png",
  Excalidraw: "excalidraw.png",
  Penpot: "penpot.png",
  "Contraste Tipográfico": "valmont.png",
  "Espaço Negativo": "sculptedsilence.png",
  "Física de 200ms": "avantgarde.png",
  "Identidade Seca": "lexdossier.png",
  TinyWow: "tinywow.png",
  iLovePDF: "ilovepdf.png",
  "Pixian.ai": "pixian.png",
  "Temp Mail": null, // Uses bespoke disposable inbox mockup inside browser frame
};

const filterIds = process.argv.slice(2);
const targets = filterIds.length ? THEMES.filter((t) => filterIds.includes(t.id)) : THEMES;

function writeIndex() {
  const html = `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { width: 1080px; height: 1920px; overflow: hidden; background: #050507; font-family: "Inter", sans-serif; }
      #root { position: relative; width: 1080px; height: 1920px; overflow: hidden; }
      #root-bg { position: absolute; inset: 0; background: #050507; z-index: 0; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="14" data-width="1080" data-height="1920">
      <div id="root-bg"></div>
      <div id="s1-hook" class="clip" data-composition-id="s1-hook" data-composition-src="compositions/s1-hook.html" data-start="0" data-duration="2.4" data-track-index="0" data-track-kind="graphics" data-width="1080" data-height="1920" style="z-index:1"></div>
      <div id="s2-items" class="clip" data-composition-id="s2-items" data-composition-src="compositions/s2-items.html" data-start="2.4" data-duration="9.2" data-track-index="0" data-track-kind="graphics" data-width="1080" data-height="1920" style="z-index:2"></div>
      <div id="s3-cta" class="clip" data-composition-id="s3-cta" data-composition-src="compositions/s3-cta.html" data-start="11.6" data-duration="2.4" data-track-index="0" data-track-kind="graphics" data-width="1080" data-height="1920" style="z-index:3"></div>
      <audio id="bgm" class="clip" src="assets/audio/reel-beat.wav" data-start="0" data-duration="14" data-volume="0.92" data-track-index="1"></audio>
    </div>
    <script>
      const tl = gsap.timeline({ paused: true });
      window.__timelines["main"] = tl;
      tl.seek(0);
    </script>
  </body>
</html>`;
  fs.writeFileSync(path.join(dir, "index.html"), html);
}

function writeHook(theme) {
  const isPaper = theme.themeStyle === "paper-editorial";
  const isLime = theme.themeStyle === "lime-shock";
  const bg = isLime ? "#d7ff3f" : isPaper ? "#efefe9" : "#050507";
  const fg = isLime || isPaper ? "#050507" : "#f4f5f8";
  const pillBg = isLime ? "#050507" : "#d7ff3f";
  const pillFg = isLime ? "#d7ff3f" : "#050507";

  const html = `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; font-family: "Inter", sans-serif; }
    #h-bg { position: absolute; inset: 0; background: ${bg}; }
    #h-shader { position: absolute; inset: 0; width: 1080px; height: 1920px; display: block; opacity: ${isLime ? 0.14 : 1}; }
    #h-ghost {
      position: absolute; right: -60px; top: 240px;
      font-family: "Outfit", sans-serif; font-size: 460px; font-weight: 900; line-height: 0.78; letter-spacing: -0.06em;
      color: transparent; -webkit-text-stroke: 2.5px ${isLime || isPaper ? "rgba(5,5,7,0.12)" : "rgba(244,245,248,0.12)"};
      z-index: 2;
    }
    #h-wrap {
      position: absolute; inset: 0; padding: 265px 92px 370px;
      display: flex; flex-direction: column; justify-content: space-between; color: ${fg}; z-index: 5;
    }
    .h-kicker {
      font-family: "JetBrains Mono", monospace; font-size: 21px; font-weight: 700; letter-spacing: 0.18em;
      text-transform: uppercase; color: ${isPaper || isLime ? "#050507" : "#d7ff3f"};
    }
    .h-main { margin: auto 0; }
    .h-mask { overflow: hidden; padding: 0 20px 14px 0; }
    .h-grotesk { display: block; font-family: "Outfit", sans-serif; font-size: 132px; font-weight: 900; line-height: 0.88; letter-spacing: -0.045em; text-transform: uppercase; }
    .h-italic { display: block; font-family: "Playfair Display", serif; font-style: italic; font-weight: 700; font-size: 124px; line-height: 0.96; }
    #h-stamp {
      display: inline-block; margin-top: 10px; padding: 6px 30px 12px; border-radius: 18px;
      background: ${pillBg}; color: ${pillFg};
      font-family: "Outfit", sans-serif; font-size: 126px; font-weight: 900; line-height: 0.9; letter-spacing: -0.045em;
    }
    .h-foot { font-family: "JetBrains Mono", monospace; font-size: 19px; letter-spacing: 0.16em; opacity: 0.65; display: flex; justify-content: space-between; }
  </style>
  <div id="root" data-composition-id="s1-hook" data-width="1080" data-height="1920">
    <div id="h-bg"></div>
    <canvas id="h-shader" width="540" height="960"></canvas>
    <div id="h-ghost" data-layout-allow-overflow="true">${theme.id}</div>
    <div id="h-wrap">
      <div class="h-kicker">${theme.kicker}</div>
      <div class="h-main">
        <div class="h-mask"><span class="h-grotesk" id="h-l1">${theme.coverPre}</span></div>
        <div class="h-mask"><span class="h-italic" id="h-l2">${theme.coverItalic}</span></div>
        <div id="h-stamp">${theme.coverPost}</div>
      </div>
      <div class="h-foot"><span>@GABRIELALVES.FDEV</span><span>SALVA ESSE REEL</span></div>
    </div>
  </div>
  <script>
    (function () {
      const canvas = document.getElementById("h-shader");
      const gl = canvas.getContext("webgl", { preserveDrawingBuffer: true, antialias: false });
      let draw = () => {};
      if (gl) {
        const vs = "attribute vec2 a; varying vec2 u; void main(){ u=a*0.5+0.5; gl_Position=vec4(a,0.0,1.0); }";
        const isDark = ${!isPaper && !isLime ? "true" : "false"};
        const fs = \`precision highp float; varying vec2 u; uniform float t;
        void main(){
          vec2 p = (u - 0.5) * vec2(1.0, 1.777);
          float e = sin(p.x*2.6 + t*1.1)*cos(p.y*2.2 - t*0.8) + sin(length(p)*4.2 - t*1.3)*0.5;
          float ln = 1.0 - smoothstep(0.0, 0.045, abs(fract(e*6.5 + 0.5) - 0.5));
          float ml = 1.0 - smoothstep(0.0, 0.018, abs(fract(e*1.4 + 0.5) - 0.5));
          vec3 bg = \${isDark ? "vec3(0.0196,0.0196,0.0275)" : "vec3(0.937,0.937,0.914)"};
          vec3 wire = \${isDark ? "vec3(0.24,0.27,0.34)" : "vec3(0.05,0.05,0.07)"};
          vec3 lime = vec3(0.843,1.0,0.247);
          vec3 c = mix(bg, wire, ln * \${isDark ? "0.42" : "0.10"});
          c = mix(c, lime, ml * \${isDark ? "0.52" : "0.18"});
          gl_FragColor = vec4(c, 1.0);
        }\`;
        const cS = (tp, s) => { const sh = gl.createShader(tp); gl.shaderSource(sh, s); gl.compileShader(sh); return sh; };
        const pr = gl.createProgram();
        gl.attachShader(pr, cS(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, cS(gl.FRAGMENT_SHADER, fs));
        gl.linkProgram(pr); gl.useProgram(pr);
        const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);
        const l = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
        const uT = gl.getUniformLocation(pr, "t");
        draw = (val) => { gl.viewport(0,0,canvas.width,canvas.height); gl.uniform1f(uT, val); gl.drawArrays(gl.TRIANGLE_STRIP,0,4); };
      }
      const px = { t: 0 };
      const tl = gsap.timeline({ paused: true });
      tl.fromTo(px, { t: 0 }, { t: 2.4, duration: 2.4, ease: "none", onUpdate: () => draw(px.t) }, 0);
      tl.fromTo("#h-l1", { yPercent: 118 }, { yPercent: 0, duration: 0.45, ease: "expo.out" }, 0.06);
      tl.fromTo("#h-l2", { yPercent: 118 }, { yPercent: 0, duration: 0.45, ease: "expo.out" }, 0.2);
      tl.fromTo("#h-stamp", { scale: 1.4, opacity: 0, rotation: -4 }, { scale: 1, opacity: 1, rotation: -1.5, duration: 0.4, ease: "expo.out" }, 0.45);
      window.__timelines["s1-hook"] = tl;
      draw(0);
      tl.seek(0);
    })();
  </script>
</template>`;
  fs.writeFileSync(path.join(compDir, "s1-hook.html"), html);
}

function writeItems(theme) {
  const enriched = theme.items.map((item) => {
    const file = IMG_MAP[item.name];
    const hasFile = file && fs.existsSync(path.join(imgDir, file));
    return { ...item, img: hasFile ? `assets/images/${file}` : null };
  });
  const itemsJson = JSON.stringify(enriched);
  const perItem = 9.2 / enriched.length;

  const slidesMarkup = enriched
    .map((item, idx) => {
      const inner = item.img
        ? `<img id="im-${idx}" src="${item.img}" alt="${item.name}" />`
        : item.name === "Fontshare"
          ? `<div class="mock-card is-paper"><div class="mock-big">Aa Bb</div><div class="mock-sub">SYNONYM · CLASH · SATOSHI · 100% COMERCIAL GRÁTIS</div></div>`
          : `<div class="mock-card is-dark"><div class="mock-pill">temp_94x@inbox.org</div><div class="mock-sub">CAIXA DESCARTÁVEL · ZERO SPAM · 1 CLIQUE</div></div>`;

      return `
        <div class="shot" id="sh-${idx}">
          <div class="browser-card" id="br-${idx}">
            <div class="browser-bar">
              <span class="b-url">${item.url}</span>
              <span class="b-tag">${item.tag}</span>
            </div>
            <div class="browser-view">${inner}</div>
          </div>
        </div>
      `;
    })
    .join("");

  const html = `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; font-family: "Inter", sans-serif; }
    #it-bg {
      position: absolute; inset: 0; background: #050507;
      background-image:
        linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px);
      background-size: 90px 90px;
    }
    #it-rig { position: absolute; inset: 0; perspective: 1400px; z-index: 4; }
    .shot {
      position: absolute; inset: 0;
      display: flex; align-items: center; justify-content: center;
      padding: 250px 54px 390px;
      opacity: 0;
    }
    .browser-card {
      width: 970px;
      border-radius: 30px;
      overflow: hidden;
      border: 2.5px solid #d7ff3f;
      background: #0d0f15;
      box-shadow: 0 42px 100px rgba(0,0,0,0.85);
    }
    .browser-bar {
      display: flex; justify-content: space-between; align-items: center;
      padding: 18px 28px;
      background: #0d0f15;
      border-bottom: 1.5px solid rgba(255,255,255,0.12);
      font-family: "JetBrains Mono", monospace;
    }
    .b-url { font-size: 22px; font-weight: 700; color: #f4f5f8; }
    .b-tag {
      padding: 6px 16px; border-radius: 999px;
      background: #d7ff3f; color: #050507;
      font-size: 16px; font-weight: 700; letter-spacing: 0.12em;
    }
    .browser-view {
      width: 100%; height: 690px; overflow: hidden; background: #101218;
      display: flex; align-items: center; justify-content: center;
    }
    .browser-view img {
      width: 100%; height: 100%; object-fit: cover; object-position: top center; display: block;
    }
    .mock-card {
      width: 100%; height: 100%; padding: 60px; display: flex; flex-direction: column;
      justify-content: center; align-items: center; text-align: center; gap: 28px;
    }
    .mock-card.is-paper { background: #efefe9; color: #050507; }
    .mock-card.is-dark { background: #0a0c12; color: #f4f5f8; }
    .mock-big { font-family: "Playfair Display", serif; font-style: italic; font-weight: 700; font-size: 210px; line-height: 0.85; }
    .mock-pill { padding: 24px 44px; border-radius: 18px; background: #d7ff3f; color: #050507; font-family: "JetBrains Mono", monospace; font-size: 38px; font-weight: 700; }
    .mock-sub { font-family: "JetBrains Mono", monospace; font-size: 22px; letter-spacing: 0.14em; opacity: 0.72; }

    /* Minimal Punchy Visual HUD (Zero paragraphs!) */
    #it-hud {
      position: absolute; inset: 0; padding: 225px 76px 350px;
      display: flex; flex-direction: column; justify-content: space-between;
      pointer-events: none; z-index: 12;
    }
    .hud-top { display: flex; justify-content: space-between; align-items: flex-start; }
    #hud-num {
      font-family: "Outfit", sans-serif; font-size: 158px; font-weight: 900; line-height: 0.78;
      letter-spacing: -0.06em; color: #d7ff3f;
      text-shadow: 0 12px 32px rgba(0,0,0,0.85);
    }
    #hud-old {
      font-family: "JetBrains Mono", monospace; font-size: 20px; font-weight: 700;
      padding: 10px 20px; border-radius: 999px; background: #050507; border: 1.5px solid #ff5555; color: #ff8080;
      display: none;
    }
    .hud-bot {
      background: #050507; border: 2px solid rgba(255,255,255,0.22); border-radius: 26px;
      padding: 26px 34px; display: flex; justify-content: space-between; align-items: center; gap: 20px;
    }
    #hud-name { font-family: "Outfit", sans-serif; font-size: 58px; font-weight: 900; line-height: 0.96; letter-spacing: -0.03em; color: #f4f5f8; }
    #hud-url {
      padding: 14px 24px; border-radius: 14px; background: #d7ff3f; color: #050507;
      font-family: "JetBrains Mono", monospace; font-size: 22px; font-weight: 700; white-space: nowrap;
    }
  </style>

  <div id="root" data-composition-id="s2-items" data-width="1080" data-height="1920">
    <div id="it-bg"></div>
    <div id="it-rig" data-layout-allow-overlap="true" data-layout-allow-overflow="true">
      ${slidesMarkup}
    </div>
    <div id="it-hud" data-layout-allow-overlap="true">
      <div class="hud-top">
        <div id="hud-num">01</div>
        <div id="hud-old"></div>
      </div>
      <div class="hud-bot">
        <div id="hud-name">Site</div>
        <div id="hud-url">url ↗</div>
      </div>
    </div>
  </div>

  <script>
    (function () {
      const ITEMS = ${itemsJson};
      const PER = ${perItem.toFixed(4)};
      const shots = ITEMS.map((_, i) => document.getElementById("sh-" + i));
      const browsers = ITEMS.map((_, i) => document.getElementById("br-" + i));
      const imgs = ITEMS.map((_, i) => document.getElementById("im-" + i));
      const rig = document.getElementById("it-rig");
      const numEl = document.getElementById("hud-num");
      const oldEl = document.getElementById("hud-old");
      const nameEl = document.getElementById("hud-name");
      const urlEl = document.getElementById("hud-url");

      const px = { t: 0 };
      function render() {
        const idx = Math.min(ITEMS.length - 1, Math.floor(px.t / PER));
        const local = px.t - idx * PER;
        const p = Math.min(1, local / PER);
        const item = ITEMS[idx];

        for (let i = 0; i < shots.length; i++) {
          if (i === idx) {
            shots[i].style.opacity = "1";
            // Sculptural 3D browser glide + smooth Ken Burns zoom on the live screenshot
            const rotY = (i % 2 === 0 ? -1 : 1) * (10 - p * 14);
            const rotX = 5 - p * 5;
            const sc = 0.94 + Math.min(1, local / 0.35) * 0.06;
            browsers[i].style.transform = \`rotateY(\${rotY.toFixed(2)}deg) rotateX(\${rotX.toFixed(2)}deg) scale(\${sc.toFixed(4)})\`;
            if (imgs[i]) {
              const zoom = 1.0 + p * 0.12;
              const panY = -p * 34;
              imgs[i].style.transform = \`scale(\${zoom.toFixed(4)}) translateY(\${panY.toFixed(1)}px)\`;
            }
          } else {
            shots[i].style.opacity = "0";
          }
        }

        const shake = Math.exp(-local * 26) * 16;
        rig.style.transform = \`translate3d(\${(Math.sin(local * 130 + idx) * shake).toFixed(1)}px, 0, 0)\`;

        numEl.textContent = item.num;
        nameEl.textContent = item.name;
        urlEl.textContent = item.url + " ↗";
        if (item.oldPaid) {
          oldEl.style.display = "block";
          oldEl.textContent = "✕ " + item.oldPaid.toUpperCase();
        } else {
          oldEl.style.display = "none";
        }
      }

      const tl = gsap.timeline({ paused: true });
      tl.fromTo(px, { t: 0 }, { t: 9.19, duration: 9.2, ease: "none", onUpdate: render }, 0);
      window.__timelines["s2-items"] = tl;
      render();
      tl.seek(0);
    })();
  </script>
</template>`;
  fs.writeFileSync(path.join(compDir, "s2-items.html"), html);
}

function writeCta(theme) {
  const html = `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; font-family: "Inter", sans-serif; }
    #c-bg {
      position: absolute; inset: 0; background: #050507;
      background-image:
        linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px);
      background-size: 90px 90px;
    }
    #c-wrap {
      position: absolute; inset: 0; padding: 270px 92px 370px;
      display: flex; flex-direction: column; justify-content: space-between; color: #f4f5f8; z-index: 5;
    }
    .c-top { font-family: "JetBrains Mono", monospace; font-size: 20px; letter-spacing: 0.2em; color: #d7ff3f; font-weight: 700; }
    .c-mid { margin: auto 0; display: flex; flex-direction: column; gap: 34px; }
    #c-title { font-family: "Playfair Display", serif; font-style: italic; font-weight: 700; font-size: 118px; line-height: 0.95; color: #f4f5f8; }
    #c-pill {
      display: inline-flex; align-self: flex-start; align-items: center; gap: 18px;
      padding: 28px 44px; border-radius: 18px; background: #d7ff3f; color: #050507;
      font-family: "JetBrains Mono", monospace; font-size: 30px; font-weight: 700;
    }
    .c-foot { display: flex; justify-content: space-between; border-top: 1.5px solid rgba(255,255,255,0.18); padding-top: 22px; font-family: "JetBrains Mono", monospace; font-size: 20px; letter-spacing: 0.16em; color: #949ba9; }
  </style>
  <div id="root" data-composition-id="s3-cta" data-width="1080" data-height="1920">
    <div id="c-bg"></div>
    <div id="c-wrap">
      <div class="c-top">SALVAR · COMPARTILHAR · SEGUIR</div>
      <div class="c-mid">
        <div id="c-title">${theme.ctaHeadline}</div>
        <div id="c-pill">landingpages-hub.vercel.app ↗</div>
      </div>
      <div class="c-foot"><span>@GABRIELALVES.FDEV</span><span>LINK NA BIO</span></div>
    </div>
  </div>
  <script>
    (function () {
      const tl = gsap.timeline({ paused: true });
      tl.fromTo("#c-title", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "expo.out" }, 0.04);
      tl.fromTo("#c-pill", { scale: 0.88, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 0.25);
      window.__timelines["s3-cta"] = tl;
      tl.seek(0);
    })();
  </script>
</template>`;
  fs.writeFileSync(path.join(compDir, "s3-cta.html"), html);
}

writeIndex();

for (const theme of targets) {
  console.log(`\n=== Rendering Visual V2 Reel ${theme.id}: ${theme.slug} ===`);
  writeHook(theme);
  writeItems(theme);
  writeCta(theme);
  const outFile = path.join(outDir, `reel-${theme.slug}.mp4`);
  execFileSync("node", [CLI, "render", "--output", outFile, "--json"], {
    cwd: dir,
    stdio: "ignore",
    timeout: 180000,
  });
  const mb = (fs.statSync(outFile).size / (1024 * 1024)).toFixed(2);
  console.log(`Rendered ${path.basename(outFile)} (${mb} MB)`);
}
