"use client";

import React, { useEffect, useImperativeHandle, useRef, forwardRef } from "react";

export interface PrismCanvasHandle {
  burst: (clientX: number, clientY: number) => void;
  wake: (clientX: number, clientY: number) => void;
}

interface AmbientStar {
  x: number;
  y: number;
  phase: number;
  speed: number;
  size: number;
  vx: number;
  vy: number;
}

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface FlashRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  life: number;
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rot: number,
  alpha: number,
  color: string
) {
  if (alpha <= 0.02 || size <= 0.5) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;

  const inner = size * 0.16;
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.lineTo(inner, -inner);
  ctx.lineTo(size, 0);
  ctx.lineTo(inner, inner);
  ctx.lineTo(0, size);
  ctx.lineTo(-inner, inner);
  ctx.lineTo(-size, 0);
  ctx.lineTo(-inner, -inner);
  ctx.closePath();
  ctx.fill();

  // Sharp core specular dot
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(0, 0, Math.max(1, size * 0.16), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

const PrismCrushCanvas = forwardRef<PrismCanvasHandle, { isPinkTheme: boolean }>(
  function PrismCrushCanvas({ isPinkTheme }, ref) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const isPinkRef = useRef(isPinkTheme);
    isPinkRef.current = isPinkTheme;

    const sparksRef = useRef<SparkParticle[]>([]);
    const ringsRef = useRef<FlashRing[]>([]);
    const lastWakeRef = useRef(0);

    useImperativeHandle(ref, () => ({
      burst(clientX: number, clientY: number) {
        const palette = ["#FFFFFF", "#FF47AB", "#2ED9FF", "#FFFFFF"];
        for (let i = 0; i < 14; i++) {
          const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.35;
          const speed = 2.2 + Math.random() * 4.4;
          sparksRef.current.push({
            x: clientX,
            y: clientY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 1,
            maxLife: 0.55 + Math.random() * 0.35,
            size: 5 + Math.random() * 7,
            color: palette[i % palette.length],
          });
        }
        ringsRef.current.push({
          x: clientX,
          y: clientY,
          radius: 8,
          maxRadius: 68,
          life: 1,
        });
      },
      wake(clientX: number, clientY: number) {
        const now = performance.now();
        if (now - lastWakeRef.current < 34) return;
        lastWakeRef.current = now;
        sparksRef.current.push({
          x: clientX + (Math.random() - 0.5) * 14,
          y: clientY + (Math.random() - 0.5) * 14,
          vx: (Math.random() - 0.5) * 0.9,
          vy: -0.4 - Math.random() * 0.8,
          life: 1,
          maxLife: 0.42,
          size: 4 + Math.random() * 4.5,
          color: Math.random() > 0.35 ? "#FFFFFF" : "#2ED9FF",
        });
        if (sparksRef.current.length > 90) {
          sparksRef.current.splice(0, sparksRef.current.length - 90);
        }
      },
    }));

    useEffect(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      let width = window.innerWidth;
      let height = window.innerHeight;
      let dpr = Math.min(window.devicePixelRatio || 1, 2);

      const resize = () => {
        width = window.innerWidth;
        height = window.innerHeight;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();
      window.addEventListener("resize", resize);

      // 26 ambient diamond starburst glints floating slowly across the stage
      const stars: AmbientStar[] = Array.from({ length: 26 }, (_, i) => ({
        x: ((i * 173) % 100) * (width / 100),
        y: ((i * 97 + 19) % 100) * (height / 100),
        phase: (i * 0.87) % (Math.PI * 2),
        speed: 1.4 + (i % 5) * 0.45,
        size: 5 + (i % 4) * 3.5,
        vx: ((i % 3) - 1) * 0.16,
        vy: -0.12 - (i % 4) * 0.06,
      }));

      let rafId = 0;
      let prevTime = performance.now();

      const tick = (now: number) => {
        const dt = Math.min((now - prevTime) / 1000, 0.05);
        prevTime = now;

        ctx.clearRect(0, 0, width, height);

        const starColor = isPinkRef.current ? "#FFFFFF" : "#FF47AB";

        // 1. Ambient twinkling diamond glints
        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];
          s.phase += dt * s.speed;
          s.x += s.vx;
          s.y += s.vy;

          if (s.y < -20) s.y = height + 20;
          if (s.x < -20) s.x = width + 20;
          if (s.x > width + 20) s.x = -20;

          const wave = Math.sin(s.phase);
          // Sharp sparkle peaks — twinkling like real faceted rhinestones
          const peak = Math.pow(Math.max(0, wave), 4);
          if (peak > 0.04) {
            drawFourPointStar(
              ctx,
              s.x,
              s.y,
              s.size * (0.55 + peak * 0.85),
              s.phase * 0.35,
              peak * 0.88,
              i % 3 === 0 ? "#FFFFFF" : starColor
            );
          }
        }

        // 2. Click-to-bedazzle flash rings
        const rings = ringsRef.current;
        for (let i = rings.length - 1; i >= 0; i--) {
          const r = rings[i];
          r.life -= dt * 2.8;
          if (r.life <= 0) {
            rings.splice(i, 1);
            continue;
          }
          const progress = 1 - r.life;
          const curRadius = r.radius + (r.maxRadius - r.radius) * progress;
          ctx.save();
          ctx.globalAlpha = r.life * 0.85;
          ctx.strokeStyle = "#FFFFFF";
          ctx.lineWidth = 2 * r.life;
          ctx.beginPath();
          ctx.arc(r.x, r.y, curRadius, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // 3. Cursor wake & click-burst sparks
        const sparks = sparksRef.current;
        for (let i = sparks.length - 1; i >= 0; i--) {
          const p = sparks[i];
          p.life -= dt / p.maxLife;
          if (p.life <= 0) {
            sparks.splice(i, 1);
            continue;
          }
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.94;
          p.vy *= 0.94;
          drawFourPointStar(
            ctx,
            p.x,
            p.y,
            p.size * p.life,
            p.life * 2.4,
            p.life,
            p.color
          );
        }

        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);
      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener("resize", resize);
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-25"
      />
    );
  }
);

export default PrismCrushCanvas;
