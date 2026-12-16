"use client";

import React, { useEffect, useRef, useState } from "react";

const QUIPS = [
  "OLHA PRO YUZU ANTES QUE ELE TE ACORDE!",
  "NÃO SOU REFRIGERANTE NORMAL. AINDA BEM.",
  "FRUTA DE VERDADE, ZERO XAROPE TRISTE.",
  "CLICA DE NOVO QUE EU FAÇO CARETA!",
  "ME LEVA PRA SUA GELADEIRA HOJE?",
  "PROMETO ESTALAR NO PRIMEIRO GOLE.",
];

export default function OddBerryMascot({
  flavorReaction,
  reactionKey = 0,
  compact = false,
  onDismiss,
}: {
  flavorReaction: string;
  reactionKey?: number;
  compact?: boolean;
  onDismiss?: () => void;
}) {
  const containerRef = useRef<HTMLButtonElement>(null);
  const leftPupilRef = useRef<SVGCircleElement>(null);
  const rightPupilRef = useRef<SVGCircleElement>(null);
  const [quipOverride, setQuipOverride] = useState<string | null>(null);
  const [quipCursor, setQuipCursor] = useState(0);
  const [pokeSeq, setPokeSeq] = useState(0);
  const [blinking, setBlinking] = useState(false);

  // Reset manual quip whenever parent sends a fresh live reaction
  useEffect(() => {
    if (reactionKey > 0) {
      setQuipOverride(null);
    }
  }, [reactionKey]);

  // Quantized googly-eye cursor tracking
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height * 0.56;
      const angle = Math.atan2(e.clientY - cy, e.clientX - cx);
      const dist = Math.min(7, Math.hypot(e.clientX - cx, e.clientY - cy) / 28);

      const qx = Math.round((Math.cos(angle) * dist) / 2) * 2;
      const qy = Math.round((Math.sin(angle) * dist) / 2) * 2;

      if (leftPupilRef.current) {
        leftPupilRef.current.setAttribute("cx", String(26 + qx));
        leftPupilRef.current.setAttribute("cy", String(26 + qy));
      }
      if (rightPupilRef.current) {
        rightPupilRef.current.setAttribute("cx", String(74 + qx));
        rightPupilRef.current.setAttribute("cy", String(26 + qy));
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // Occasional playful blink
  useEffect(() => {
    const id = window.setInterval(() => {
      setBlinking(true);
      window.setTimeout(() => setBlinking(false), 140);
    }, 4000);
    return () => window.clearInterval(id);
  }, []);

  const handlePoke = () => {
    setPokeSeq((s) => s + 1);
    setQuipOverride(QUIPS[quipCursor % QUIPS.length]);
    setQuipCursor((i) => i + 1);
    setBlinking(true);
    window.setTimeout(() => setBlinking(false), 160);
  };

  const activeText = quipOverride ?? flavorReaction;

  return (
    <div
      className={`relative inline-flex flex-col ${
        compact ? "items-end" : "items-center"
      }`}
    >
      {/* Playful Rounded Comic Speech Cloud */}
      <div
        key={`${activeText}-${pokeSeq}-${reactionKey}`}
        className={`ob-flipbook ob-pixel ob-craft-card mb-2 rounded-[20px] border border-[var(--ob-ink)]/15 bg-[var(--ob-mustard)] text-[var(--ob-ink)] uppercase ${
          compact
            ? "max-w-[215px] px-3 py-2 text-right text-[9px] leading-snug font-bold"
            : "max-w-[280px] px-4 py-2.5 text-center text-[10px] leading-snug font-bold"
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <span>{activeText}</span>
          {compact && onDismiss && (
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Esconder mascote flutuante"
              className="shrink-0 cursor-pointer rounded-full bg-[var(--ob-paper)] px-1.5 py-0.5 text-[9px] leading-none hover:bg-[var(--ob-berry)] hover:text-[var(--ob-paper)]"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* Free-Floating Die-Cut Disco-Strawberry Cowboy Mascot (zero square corners) */}
      <button
        ref={containerRef}
        type="button"
        onClick={handlePoke}
        aria-label="Cutucar o mascote OddBerry"
        className={`ob-wobble-a ob-sticker group relative cursor-pointer overflow-hidden rounded-full transition-transform active:scale-95 ${
          compact
            ? "h-24 w-24 bg-[var(--ob-paper)]/95 p-1 shadow-[0_12px_28px_-8px_rgba(92,54,34,0.28)] md:h-28 md:w-28"
            : "h-48 w-48 md:h-56 md:w-56"
        }`}
      >
        <img
          src="/assets/oddberry/mascot-berry.jpg"
          alt="Mascote morango disco com chapéu de caubói amarelo"
          className="h-full w-full object-contain mix-blend-multiply"
          style={{
            WebkitMaskImage:
              "radial-gradient(circle at 50% 50%, #000 48%, transparent 70%)",
            maskImage:
              "radial-gradient(circle at 50% 50%, #000 48%, transparent 70%)",
          }}
        />

        {/* Physical Googly Eyes SVG Overlay */}
        <svg
          viewBox="0 0 100 52"
          aria-hidden="true"
          className="pointer-events-none absolute top-[44%] left-1/2 w-[54%] -translate-x-1/2 -translate-y-1/2"
        >
          <circle
            cx="26"
            cy="26"
            r="20"
            fill="#FFFFFF"
            stroke="#1A1412"
            strokeWidth="3.5"
          />
          {blinking ? (
            <line
              x1="12"
              y1="26"
              x2="40"
              y2="26"
              stroke="#1A1412"
              strokeWidth="4"
            />
          ) : (
            <>
              <circle ref={leftPupilRef} cx="28" cy="26" r="10.5" fill="#1A1412" />
              <circle cx="22" cy="20" r="3" fill="#FFFFFF" />
            </>
          )}

          <circle
            cx="74"
            cy="26"
            r="20"
            fill="#FFFFFF"
            stroke="#1A1412"
            strokeWidth="3.5"
          />
          {blinking ? (
            <line
              x1="60"
              y1="26"
              x2="88"
              y2="26"
              stroke="#1A1412"
              strokeWidth="4"
            />
          ) : (
            <>
              <circle ref={rightPupilRef} cx="76" cy="26" r="10.5" fill="#1A1412" />
              <circle cx="70" cy="20" r="3" fill="#FFFFFF" />
            </>
          )}
        </svg>

        {!compact && (
          <span className="ob-pixel ob-craft-card absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[var(--ob-ink)]/15 bg-[var(--ob-paper)] px-3 py-1 text-[9px] font-bold uppercase">
            OI! ME CUTUCA
          </span>
        )}
      </button>
    </div>
  );
}
