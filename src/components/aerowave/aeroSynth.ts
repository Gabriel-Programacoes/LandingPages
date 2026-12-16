// Zero-asset procedural Y2K / Frutiger Aero Web Audio API Synthesizer
// Generates 3 shimmering early-2000s ambient/electronic loops on demand.

export interface AeroTrack {
  id: number;
  title: string;
  artist: string;
  bpm: number;
  duration: string;
  notes: number[]; // Hz arpeggio sequence
  bass: number[];
}

export const AERO_TRACKS: AeroTrack[] = [
  {
    id: 0,
    title: "AQUA DRIFT 2002",
    artist: "AERO.OS SOUND SYSTEM",
    bpm: 122,
    duration: "03:44",
    notes: [523.25, 659.25, 783.99, 987.77, 1046.5, 987.77, 783.99, 659.25],
    bass: [130.81, 130.81, 146.83, 164.81],
  },
  {
    id: 1,
    title: "SHIBUYA CHROME BREAK",
    artist: "TOKYO MINIDISC LAB",
    bpm: 136,
    duration: "04:12",
    notes: [587.33, 739.99, 880.0, 1174.66, 880.0, 739.99, 659.25, 493.88],
    bass: [146.83, 146.83, 164.81, 196.0],
  },
  {
    id: 2,
    title: "GLASS HORIZON",
    artist: "FRUTIGER DREAMCORE",
    bpm: 98,
    duration: "05:08",
    notes: [440.0, 554.37, 659.25, 880.0, 987.77, 880.0, 659.25, 554.37],
    bass: [110.0, 110.0, 130.81, 146.83],
  },
];

export class AeroSynthEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timer: number | null = null;
  private step = 0;
  private volume = 0.55;

  private ensureContext() {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctx) return null;
      this.ctx = new Ctx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume * 0.22;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.volume * 0.22,
        this.ctx.currentTime,
        0.04
      );
    }
  }

  public start(track: AeroTrack, onBeat?: (step: number) => void) {
    this.stop();
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const stepMs = (60 / track.bpm / 2) * 1000;
    this.step = 0;

    const playStep = () => {
      if (!this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      const noteFreq = track.notes[this.step % track.notes.length];

      // Shimmering FM-like aqua chime lead
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(noteFreq, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.32, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.36);

      // Soft glassy harmonic overtone every 2nd step
      if (this.step % 2 === 0) {
        const bassFreq =
          track.bass[Math.floor(this.step / 2) % track.bass.length];
        const bassOsc = this.ctx.createOscillator();
        const bassGain = this.ctx.createGain();
        bassOsc.type = "triangle";
        bassOsc.frequency.setValueAtTime(bassFreq, now);

        bassGain.gain.setValueAtTime(0.001, now);
        bassGain.gain.linearRampToValueAtTime(0.4, now + 0.02);
        bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

        bassOsc.connect(bassGain);
        bassGain.connect(this.masterGain);
        bassOsc.start(now);
        bassOsc.stop(now + 0.48);
      }

      onBeat?.(this.step);
      this.step += 1;
    };

    playStep();
    this.timer = window.setInterval(playStep, stepMs);
  }

  public stop() {
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
  }

  public dispose() {
    this.stop();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
      this.masterGain = null;
    }
  }
}
