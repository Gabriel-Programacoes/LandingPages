"use client";

import React, { useEffect, useRef } from "react";

interface SmokePuff {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  crimson: boolean;
  phase: number;
}

interface EmberMote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  phase: number;
  crimson: boolean;
}

export default function NoctisMistCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = window.innerWidth;
    let h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const mouse = { x: -9999, y: -9999 };
    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // 14 slow drifting cathedral incense mist plumes
    const puffs: SmokePuff[] = Array.from({ length: 14 }, (_, i) => ({
      x: ((i * 197) % 100) * (w / 100),
      y: ((i * 83) % 100) * (h / 100),
      r: 170 + (i % 5) * 65,
      vx: (i % 2 === 0 ? 1 : -1) * (0.14 + (i % 3) * 0.08),
      vy: -0.22 - (i % 4) * 0.08,
      alpha: 0.045 + (i % 3) * 0.018,
      crimson: i % 4 === 0,
      phase: i * 1.1,
    }));

    // 22 subtle drifting silver & crimson candle-ash motes
    const motes: EmberMote[] = Array.from({ length: 22 }, (_, i) => ({
      x: ((i * 131) % 100) * (w / 100),
      y: ((i * 67) % 100) * (h / 100),
      r: 1 + (i % 3) * 0.7,
      vx: ((i % 3) - 1) * 0.12,
      vy: -0.25 - (i % 4) * 0.1,
      phase: i * 0.7,
      crimson: i % 3 === 0,
    }));

    let raf = 0;

    const tick = () => {
      ctx.clearRect(0, 0, w, h);

      // 1. Swirling incense smoke plumes
      for (const p of puffs) {
        p.phase += 0.008;
        p.x += p.vx + Math.sin(p.phase) * 0.25;
        p.y += p.vy;

        // Subtle cursor parting in the mist
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 220 && dist > 1) {
          p.x += (dx / dist) * 0.65;
          p.y += (dy / dist) * 0.45;
        }

        if (p.y < -p.r) {
          p.y = h + p.r * 0.8;
          p.x = Math.random() * w;
        }
        if (p.x < -p.r) p.x = w + p.r;
        if (p.x > w + p.r) p.x = -p.r;

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        if (p.crimson) {
          grad.addColorStop(0, `rgba(163, 15, 36, ${(p.alpha * 1.15).toFixed(3)})`);
          grad.addColorStop(0.55, `rgba(110, 8, 22, ${(p.alpha * 0.45).toFixed(3)})`);
          grad.addColorStop(1, "rgba(7, 5, 7, 0)");
        } else {
          grad.addColorStop(0, `rgba(220, 216, 228, ${p.alpha.toFixed(3)})`);
          grad.addColorStop(0.55, `rgba(165, 162, 178, ${(p.alpha * 0.4).toFixed(3)})`);
          grad.addColorStop(1, "rgba(7, 5, 7, 0)");
        }

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Drifting silver & crimson incense motes
      for (const m of motes) {
        m.phase += 0.03;
        m.x += m.vx + Math.sin(m.phase) * 0.2;
        m.y += m.vy;

        if (m.y < -12) {
          m.y = h + 12;
          m.x = Math.random() * w;
        }

        const twinkle = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(m.phase * 1.4));
        ctx.fillStyle = m.crimson
          ? `rgba(201, 24, 46, ${twinkle.toFixed(2)})`
          : `rgba(230, 226, 232, ${(twinkle * 0.75).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-15"
    />
  );
}
