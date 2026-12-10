import fs from "node:fs";
import path from "node:path";

// Generates a 14.0s 128 BPM dark minimal-electro beat with shutter snaps -> assets/audio/reel-beat.wav

const dir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const outWav = path.join(dir, "assets", "audio", "reel-beat.wav");
fs.mkdirSync(path.dirname(outWav), { recursive: true });

const SR = 48000;
const DUR = 14.0;
const TOTAL = Math.ceil(SR * DUR);
const BPM = 128;
const BEAT = 60 / BPM; // 0.46875s

const L = new Float32Array(TOTAL);
const R = new Float32Array(TOTAL);

let seed = 77711;
const rand = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return (seed / 0xffffffff) * 2 - 1;
};
const midiHz = (m) => 440 * Math.pow(2, (m - 69) / 12);

function addKick(t0, amp = 0.5) {
  const start = Math.floor(t0 * SR);
  const len = Math.floor(0.22 * SR);
  let phase = 0;
  for (let i = 0; i < len; i++) {
    const idx = start + i;
    if (idx < 0 || idx >= TOTAL) continue;
    const t = i / SR;
    const f = 40 + 115 * Math.exp(-t * 36);
    phase += (2 * Math.PI * f) / SR;
    const s = (Math.sin(phase) + Math.exp(-t * 200) * 0.25) * Math.min(1, t / 0.002) * Math.exp(-t * 14) * amp;
    L[idx] += s;
    R[idx] += s;
  }
}

function addSnap(t0, amp = 0.36, pan = 0) {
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
    const hp = n - 0.8 * prev;
    prev = n;
    const tone = Math.sin(2 * Math.PI * 1600 * t) * Math.exp(-t * 75) * 0.4;
    const s = (hp * 0.72 + tone) * Math.exp(-t * 48);
    L[idx] += s * gL;
    R[idx] += s * gR;
  }
}

function addBass(t0, dur, freq, amp = 0.24, pan = 0) {
  const start = Math.floor(t0 * SR);
  const len = Math.floor(dur * SR);
  const gL = amp * Math.cos(((pan + 1) * Math.PI) / 4);
  const gR = amp * Math.sin(((pan + 1) * Math.PI) / 4);
  for (let i = 0; i < len; i++) {
    const idx = start + i;
    if (idx < 0 || idx >= TOTAL) continue;
    const t = i / SR;
    const env = Math.min(1, t / 0.006) * Math.exp(-t * 7);
    const s = (Math.sin(2 * Math.PI * freq * t) + 0.38 * Math.sin(2 * Math.PI * freq * 2 * t) * Math.exp(-t * 10)) * env;
    L[idx] += s * gL;
    R[idx] += s * gR;
  }
}

const BASS_NOTES = [40, 40, 43, 38];
const totalBeats = Math.ceil(DUR / BEAT);
for (let b = 0; b < totalBeats; b++) {
  const t = b * BEAT;
  const bar = Math.floor(b / 4);
  const root = BASS_NOTES[bar % BASS_NOTES.length];
  if (t >= 0.45) addKick(t, 0.48);
  addBass(t, 0.4 * BEAT, midiHz(root), 0.24, 0);
  addBass(t + 0.5 * BEAT, 0.35 * BEAT, midiHz(root + 12), 0.11, b % 2 === 0 ? -0.3 : 0.3);
  if (t >= 2.2) addSnap(t + 0.5 * BEAT, 0.1, b % 2 === 0 ? 0.25 : -0.25);
}

// Impacts at Hook -> Items (2.4s) and Items -> CTA (11.6s)
[2.4, 11.6].forEach((t) => addSnap(t, 0.45, 0));

for (let i = 0; i < TOTAL; i++) {
  const t = i / SR;
  const env = Math.min(1, t / 0.08) * Math.min(1, Math.max(0, (DUR - t) / 0.7));
  L[i] = Math.tanh(L[i] * 0.96) * env * 0.84;
  R[i] = Math.tanh(R[i] * 0.96) * env * 0.84;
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
console.log(`Generated ${outWav}`);
