import fs from "node:fs";
import path from "node:path";

// Generates a 16.0s 128 BPM dark Berlin-minimal electro soundtrack
// locked to exact V3 scene cuts & all 8 staccato montage shots!

const dir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const outWav = path.join(dir, "assets", "audio", "showreel-score.wav");
fs.mkdirSync(path.dirname(outWav), { recursive: true });

const SR = 48000;
const DUR = 16.0;
const TOTAL = Math.ceil(SR * DUR);
const BPM = 128;
const BEAT = 60 / BPM; // 0.46875s exact

const L = new Float32Array(TOTAL);
const R = new Float32Array(TOTAL);

let seed = 90909;
const rand = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return (seed / 0xffffffff) * 2 - 1;
};
const midiHz = (m) => 440 * Math.pow(2, (m - 69) / 12);

function addKick(t0, amp = 0.52) {
  const start = Math.floor(t0 * SR);
  const len = Math.floor(0.24 * SR);
  let phase = 0;
  for (let i = 0; i < len; i++) {
    const idx = start + i;
    if (idx < 0 || idx >= TOTAL) continue;
    const t = i / SR;
    const freq = 40 + 118 * Math.exp(-t * 36);
    phase += (2 * Math.PI * freq) / SR;
    const click = Math.exp(-t * 210) * 0.3;
    const env = Math.min(1, t / 0.0018) * Math.exp(-t * 14);
    const s = (Math.sin(phase) + click) * env * amp;
    L[idx] += s;
    R[idx] += s;
  }
}

function addSnap(t0, amp = 0.36, pan = 0) {
  // Crisp mechanical shutter/rim snap for every staccato cut
  const start = Math.floor(t0 * SR);
  const len = Math.floor(0.08 * SR);
  const gL = amp * Math.cos(((pan + 1) * Math.PI) / 4);
  const gR = amp * Math.sin(((pan + 1) * Math.PI) / 4);
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const idx = start + i;
    if (idx < 0 || idx >= TOTAL) continue;
    const t = i / SR;
    const n = rand();
    const hp = n - 0.78 * prev;
    prev = n;
    const tone = Math.sin(2 * Math.PI * 1650 * t) * Math.exp(-t * 75) * 0.45;
    const env = Math.exp(-t * 48);
    const s = (hp * 0.7 + tone) * env;
    L[idx] += s * gL;
    R[idx] += s * gR;
  }
}

function addBass(t0, dur, freq, amp = 0.25, pan = 0) {
  const start = Math.floor(t0 * SR);
  const len = Math.floor(dur * SR);
  const gL = amp * Math.cos(((pan + 1) * Math.PI) / 4);
  const gR = amp * Math.sin(((pan + 1) * Math.PI) / 4);
  for (let i = 0; i < len; i++) {
    const idx = start + i;
    if (idx < 0 || idx >= TOTAL) continue;
    const t = i / SR;
    const env = Math.min(1, t / 0.006) * Math.exp(-t * 7.2);
    const s =
      (Math.sin(2 * Math.PI * freq * t) +
        0.4 * Math.sin(2 * Math.PI * freq * 2 * t) * Math.exp(-t * 10)) *
      env;
    L[idx] += s * gL;
    R[idx] += s * gR;
  }
}

function addSubDrop(t0, amp = 0.5) {
  const start = Math.floor(t0 * SR);
  const len = Math.floor(0.55 * SR);
  let phase = 0;
  for (let i = 0; i < len; i++) {
    const idx = start + i;
    if (idx < 0 || idx >= TOTAL) continue;
    const t = i / SR;
    const f = 34 + 86 * Math.exp(-t * 11);
    phase += (2 * Math.PI * f) / SR;
    const s = Math.sin(phase) * Math.exp(-t * 4.8) * amp;
    L[idx] += s;
    R[idx] += s;
  }
}

const BASS_NOTES = [40, 40, 43, 38]; // E2, E2, G2, D2
const totalBeats = Math.ceil(DUR / BEAT);

for (let b = 0; b < totalBeats; b++) {
  const t = b * BEAT;
  const bar = Math.floor(b / 4);
  const root = BASS_NOTES[bar % BASS_NOTES.length];

  // Brief tension silence right before Swiss paper shock (10.18 - 10.31s)
  if (t >= 10.15 && t < 10.3) continue;

  if (t >= 1.12) addKick(t, t >= 2.81 && t < 6.56 ? 0.54 : 0.44);
  addBass(t, 0.4 * BEAT, midiHz(root), 0.25, 0);
  addBass(t + 0.5 * BEAT, 0.35 * BEAT, midiHz(root + 12), 0.12, b % 2 === 0 ? -0.35 : 0.35);

  if (t >= 2.81 && t < 13.12) {
    addSnap(t + 0.5 * BEAT, 0.11, b % 2 === 0 ? 0.3 : -0.3);
  }
}

// Razor blade slash hit at 1.12s
addSnap(1.12, 0.48, 0);
addSubDrop(1.12, 0.42);

// Exact shutter snaps on ALL 8 staccato montage cuts (2.8125s + i * 0.46875s)
for (let i = 0; i < 8; i++) {
  addSnap(2.8125 + i * BEAT, 0.38, i % 2 === 0 ? -0.25 : 0.25);
}

// Cinematic sub-drops on major scene transitions
[2.8125, 6.5625, 10.3125, 13.125].forEach((t) => addSubDrop(t, 0.48));

// Clean fade in/out + warm saturation
for (let i = 0; i < TOTAL; i++) {
  const t = i / SR;
  const fi = Math.min(1, t / 0.08);
  const fo = Math.min(1, Math.max(0, (DUR - t) / 0.85));
  const env = fi * fo;
  L[i] = Math.tanh(L[i] * 0.96) * env * 0.85;
  R[i] = Math.tanh(R[i] * 0.96) * env * 0.85;
}

const dataSize = TOTAL * 4;
const buf = Buffer.alloc(44 + dataSize);
buf.write("RIFF", 0);
buf.writeUInt32LE(36 + dataSize, 4);
buf.write("WAVE", 8);
buf.write("fmt ", 12);
buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20);
buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24);
buf.writeUInt32LE(SR * 4, 28);
buf.writeUInt16LE(4, 32);
buf.writeUInt16LE(16, 34);
buf.write("data", 36);
buf.writeUInt32LE(dataSize, 40);

let off = 44;
for (let i = 0; i < TOTAL; i++) {
  buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i])) * 32767), off);
  buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i])) * 32767), off + 2);
  off += 4;
}
fs.writeFileSync(outWav, buf);
console.log(`Generated V3 128 BPM score -> ${outWav}`);
