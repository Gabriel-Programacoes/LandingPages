"use client";

import React, { useEffect, useRef, useState } from "react";

interface Fish {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  tailPhase: number;
}

interface Pellet {
  x: number;
  y: number;
  vy: number;
}

interface Ripple {
  x: number;
  y: number;
  r: number;
  alpha: number;
}

export default function AeroAquarium() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pelletsRef = useRef<Pellet[]>([]);
  const ripplesRef = useRef<Ripple[]>([]);
  const [fedCount, setFedCount] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 310;
    const H = 175;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const fishes: Fish[] = [
      { x: 70, y: 62, vx: 0.9, vy: 0.15, size: 13, color: "#ff7b29", tailPhase: 0 },
      { x: 210, y: 112, vx: -0.75, vy: -0.1, size: 11, color: "#00d4ff", tailPhase: 2 },
      { x: 145, y: 86, vx: 0.65, vy: 0.08, size: 10, color: "#ffe047", tailPhase: 4 },
      { x: 245, y: 54, vx: -0.85, vy: 0.12, size: 9, color: "#5ef27c", tailPhase: 1 },
    ];

    const bubbles = Array.from({ length: 12 }, (_, i) => ({
      x: 20 + ((i * 27) % (W - 40)),
      y: H - (i * 15) % H,
      r: 2 + (i % 4) * 1.4,
      speed: 0.35 + (i % 3) * 0.2,
    }));

    let raf = 0;

    const render = () => {
      // Sunlit Frutiger Aero aquarium water gradient
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#7eeeff");
      bg.addColorStop(0.55, "#19a7e8");
      bg.addColorStop(1, "#06599c");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Subtle sunlit caustic beams
      ctx.save();
      ctx.fillStyle = "rgba(255,255,255,0.14)";
      ctx.beginPath();
      ctx.moveTo(45, 0);
      ctx.lineTo(95, 0);
      ctx.lineTo(145, H);
      ctx.lineTo(80, H);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(190, 0);
      ctx.lineTo(230, 0);
      ctx.lineTo(270, H);
      ctx.lineTo(220, H);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Rising glass bubbles
      for (const b of bubbles) {
        b.y -= b.speed;
        if (b.y < -10) {
          b.y = H + 8;
          b.x = 18 + Math.random() * (W - 36);
        }
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255,255,255,0.75)";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255,0.22)";
        ctx.fill();
      }

      // Food pellets sinking
      const pellets = pelletsRef.current;
      for (let i = pellets.length - 1; i >= 0; i--) {
        const p = pellets[i];
        p.y += p.vy;
        ctx.fillStyle = "#fff4a3";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fill();
        if (p.y > H - 6) pellets.splice(i, 1);
      }

      // Fish AI (chases nearest pellet or cruises gracefully)
      for (const f of fishes) {
        f.tailPhase += 0.22;

        if (pellets.length > 0) {
          let nearest = pellets[0];
          let minD = Math.hypot(nearest.x - f.x, nearest.y - f.y);
          for (const p of pellets) {
            const d = Math.hypot(p.x - f.x, p.y - f.y);
            if (d < minD) {
              minD = d;
              nearest = p;
            }
          }
          const dx = nearest.x - f.x;
          const dy = nearest.y - f.y;
          const len = Math.max(1, Math.hypot(dx, dy));
          f.vx += (dx / len) * 0.14;
          f.vy += (dy / len) * 0.14;
          if (len < 12) {
            const idx = pellets.indexOf(nearest);
            if (idx >= 0) pellets.splice(idx, 1);
          }
        } else {
          f.vy += (Math.sin(f.tailPhase * 0.18) * 0.02);
        }

        const speed = Math.hypot(f.vx, f.vy);
        if (speed > 2.1) {
          f.vx = (f.vx / speed) * 2.1;
          f.vy = (f.vy / speed) * 2.1;
        }

        f.x += f.vx;
        f.y += f.vy;

        if (f.x < 18) { f.x = 18; f.vx = Math.abs(f.vx); }
        if (f.x > W - 18) { f.x = W - 18; f.vx = -Math.abs(f.vx); }
        if (f.y < 18) { f.y = 18; f.vy = Math.abs(f.vy); }
        if (f.y > H - 20) { f.y = H - 20; f.vy = -Math.abs(f.vy); }

        const facingRight = f.vx >= 0;
        const wag = Math.sin(f.tailPhase) * 3.5;

        ctx.save();
        ctx.translate(f.x, f.y);
        if (!facingRight) ctx.scale(-1, 1);

        // Tail
        ctx.fillStyle = f.color;
        ctx.beginPath();
        ctx.moveTo(-f.size * 0.7, 0);
        ctx.lineTo(-f.size * 1.45, -f.size * 0.55 + wag * 0.4);
        ctx.lineTo(-f.size * 1.45, f.size * 0.55 + wag * 0.4);
        ctx.closePath();
        ctx.fill();

        // Glossy fish body
        ctx.beginPath();
        ctx.ellipse(0, 0, f.size, f.size * 0.56, 0, 0, Math.PI * 2);
        ctx.fill();

        // Specular highlight
        ctx.fillStyle = "rgba(255,255,255,0.45)";
        ctx.beginPath();
        ctx.ellipse(f.size * 0.1, -f.size * 0.2, f.size * 0.5, f.size * 0.16, 0, 0, Math.PI * 2);
        ctx.fill();

        // Eye
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(f.size * 0.48, -f.size * 0.1, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#041524";
        ctx.beginPath();
        ctx.arc(f.size * 0.52, -f.size * 0.1, 1.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Click water ripples
      const ripples = ripplesRef.current;
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.r += 1.4;
        r.alpha -= 0.03;
        if (r.alpha <= 0) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255,255,255,${r.alpha.toFixed(2)})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 310;
    const y = ((e.clientY - rect.top) / rect.height) * 175;
    pelletsRef.current.push(
      { x: x - 4, y, vy: 0.45 },
      { x: x + 5, y: y - 3, vy: 0.55 }
    );
    ripplesRef.current.push({ x, y, r: 4, alpha: 0.9 });
    setFedCount((c) => c + 1);
  };

  return (
    <div className="p-3.5">
      <div className="overflow-hidden rounded-[18px] border-2 border-white/90 shadow-inner">
        <canvas
          ref={canvasRef}
          onClick={handleClick}
          className="block h-[175px] w-full cursor-pointer"
        />
      </div>
      <div className="mt-2.5 flex items-center justify-between px-1 text-[11px] font-semibold text-[#041524]/80">
        <span>Clique na água para alimentar</span>
        <span className="aw-lcd rounded-full bg-white/80 px-2 py-0.5 text-[10px] text-[#0070f3]">
          RAÇÃO: {fedCount}
        </span>
      </div>
    </div>
  );
}
