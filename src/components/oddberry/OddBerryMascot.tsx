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
      {/* Playful Speech Bubble */}
      <div
        key={`${activeText}-${pokeSeq}-${reactionKey}`}
        className={`ob-flipbook ob-pixel mb-2.5 border-2 border-[var(--ob-ink)] bg-[var(--ob-mustard)] text-[var(--ob-ink)] uppercase shadow-[4px_4px_0_#1A1412] ${
          compact
            ? "max-w-[215px] px-2.5 py-1.5 text-right text-[9px] leading-snug font-bold"
            : "max-w-[270px] px-3 py-2 text-center text-[10px] leading-snug font-bold"
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <span>{activeText}</span>
          {compact && onDismiss && (
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Esconder mascote flutuante"
              className="shrink-0 cursor-pointer border border-[var(--ob-ink)] bg-[var(--ob-paper)] px-1 text-[9px] leading-none hover:bg-[var(--ob-berry)] hover:text-[var(--ob-paper)]"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* Interactive Disco-Strawberry Cowboy Mascot + Physical Googly Eyes */}
      <button
        ref={containerRef}
        type="button"
        onClick={handlePoke}
        aria-label="Cutucar o mascote OddBerry"
        className={`ob-wobble-a group relative cursor-pointer border-2 border-[var(--ob-ink)] bg-[var(--ob-paper)] p-1 shadow-[6px_6px_0_#1A1412] transition-transform active:scale-95 ${
          compact ? "h-24 w-24 md:h-28 md:w-28" : "h-44 w-44 md:h-52 md:w-52"
        }`}
      >
        <img
          src="/assets/oddberry/mascot-berry.jpg"
          alt="Mascote morango disco com chapéu de caubói amarelo"
          className="h-full w-full object-contain"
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
          <span className="ob-pixel absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap border-2 border-[var(--ob-ink)] bg-[var(--ob-paper)] px-2 py-0.5 text-[9px] font-bold uppercase">
            OI! ME CUTUCA
          </span>
        )}
      </button>
    </div>
  );
}
