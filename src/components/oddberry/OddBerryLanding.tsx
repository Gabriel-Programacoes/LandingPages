"use client";

import React, { useState } from "react";
import MiniHubMenu from "@/components/MiniHubMenu";
import OddBerryMascot from "./OddBerryMascot";

type FlavorId = "morango" | "yuzu" | "cereja";
type StickerKind = "star" | "cherry" | "sun" | "heart";

interface PolaroidFlavor {
  id: FlavorId;
  name: string;
  short: string;
  image: string;
  tilt: string;
  accent: string;
  accentText: string;
  vibe: string;
  story: string;
  mascotLine: string;
}

interface PlacedSticker {
  id: number;
  kind: StickerKind;
  x: number;
  y: number;
  rot: number;
}

const POLAROIDS: PolaroidFlavor[] = [
  {
    id: "morango",
    name: "Morango Disco",
    short: "Morango + Hortelã + Pimenta Rosa",
    image: "/assets/oddberry/berry-disco.jpg",
    tilt: "-rotate-3",
    accent: "var(--ob-berry)",
    accentText: "var(--ob-paper)",
    vibe: "BORBULHAS BEM FORTES",
    story:
      "Fruta colhida madura demais pra supermercado, macerada com folha de hortelã fresca e um estalo leve de pimenta rosa.",
    mascotLine: "MORANGO DISCO! ESSE É MEU PRIMO FAMOSO.",
  },
  {
    id: "yuzu",
    name: "Yuzu Picante",
    short: "Yuzu + Gengibre + Casca de Laranja",
    image: "/assets/oddberry/yuzu-spice.jpg",
    tilt: "rotate-2",
    accent: "var(--ob-mustard)",
    accentText: "var(--ob-ink)",
    vibe: "ACORDA NA HORA",
    story:
      "Cítrico perfumado que estala na língua, gengibre ralado no dia e zero xarope pesado. Bom gelado com gelo grande.",
    mascotLine: "CUIDADO! O YUZU DÁ UM CHOCÃO GOSTOSO.",
  },
  {
    id: "cereja",
    name: "Cereja Elétrica",
    short: "Cereja de Pomar + Hibisco + Baunilha",
    image: "/assets/oddberry/cherry-electric.jpg",
    tilt: "-rotate-2",
    accent: "var(--ob-cobalt)",
    accentText: "var(--ob-paper)",
    vibe: "DOCE & AZEDINHO",
    story:
      "Cor de rubi natural do chá de hibisco escuro, cereja azedinha de verdade e um fundo quentinho de fava de baunilha.",
    mascotLine: "CEREJA GELADA TEM GOSTO DE TARDE DE SOL!",
  },
];

function StickerSvg({ kind, size = 46 }: { kind: StickerKind; size?: number }) {
  switch (kind) {
    case "star":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="ob-sticker">
          <path
            d="M32 5L39 23L58 24L43 36L48 55L32 44L16 55L21 36L6 24L25 23L32 5Z"
            fill="#F2B705"
            stroke="#FFFFFF"
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <path
            d="M32 5L39 23L58 24L43 36L48 55L32 44L16 55L21 36L6 24L25 23L32 5Z"
            fill="#F2B705"
            stroke="#1A1412"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "cherry":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="ob-sticker">
          <path d="M24 34C26 20 34 12 42 10C38 18 39 26 42 34" stroke="#1E4FD6" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="22" cy="42" r="12" fill="#D12040" stroke="#FFFFFF" strokeWidth="4" />
          <circle cx="42" cy="44" r="12" fill="#D12040" stroke="#FFFFFF" strokeWidth="4" />
          <circle cx="19" cy="38" r="2.5" fill="#FFFFFF" />
          <circle cx="39" cy="40" r="2.5" fill="#FFFFFF" />
        </svg>
      );
    case "sun":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="ob-sticker">
          <circle cx="32" cy="32" r="18" fill="#F2B705" stroke="#FFFFFF" strokeWidth="5" />
          <circle cx="26" cy="29" r="2.5" fill="#1A1412" />
          <circle cx="38" cy="29" r="2.5" fill="#1A1412" />
          <path d="M26 37Q32 42 38 37" stroke="#1A1412" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case "heart":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="ob-sticker">
          <path
            d="M32 54C32 54 10 40 10 23C10 15 16 10 23 10C27 10 30 12 32 16C34 12 37 10 41 10C48 10 54 15 54 23C54 40 32 54 32 54Z"
            fill="#1E4FD6"
            stroke="#FFFFFF"
            strokeWidth="5"
          />
        </svg>
      );
  }
}

const INITIAL_STICKERS: PlacedSticker[] = [
  { id: 1, kind: "star", x: 8, y: 16, rot: -12 },
  { id: 2, kind: "cherry", x: 90, y: 19, rot: 14 },
  { id: 3, kind: "sun", x: 91, y: 76, rot: -8 },
];

export default function OddBerryLanding() {
  const [selectedId, setSelectedId] = useState<FlavorId>("morango");
  const [buddyLine, setBuddyLine] = useState(POLAROIDS[0].mascotLine);
  const [reactionKey, setReactionKey] = useState(0);
  const [postcardFlipped, setPostcardFlipped] = useState(false);
  const [stickers, setStickers] = useState<PlacedSticker[]>(INITIAL_STICKERS);
  const [nextStickerId, setNextStickerId] = useState(10);

  const selected = POLAROIDS.find((p) => p.id === selectedId) ?? POLAROIDS[0];

  const selectPolaroid = (p: PolaroidFlavor) => {
    setSelectedId(p.id);
    setBuddyLine(p.mascotLine);
    setReactionKey((k) => k + 1);
  };

  const stampSticker = (kind: StickerKind) => {
    const id = nextStickerId;
    setNextStickerId(id + 1);
    const x = 12 + ((id * 29) % 76);
    const y = 14 + ((id * 41) % 70);
    const rot = ((id * 23) % 36) - 18;
    setStickers((prev) => [...prev.slice(-14), { id, kind, x, y, rot }]);
    setBuddyLine("EBAAA! ADESIVO NOVO NA MESA!");
    setReactionKey((k) => k + 1);
  };

  return (
    <div className="ob-paper-grid relative min-h-[100dvh] w-full overflow-x-hidden pb-20">
      <MiniHubMenu />

      {/* ====================================================================
          ACT I — SUNLIT PICNIC SCRAPBOOK TABLE (Zero sticky navbar, zero split hero!)
          All 3 Polaroids taped on the table + Googly-Eyed Mascot + Sticker Tray
         ==================================================================== */}
      <section className="relative mx-auto max-w-[1340px] px-4 pt-10 pb-16 md:pl-14 md:pr-8 md:pt-14">
        {/* Placed Die-Cut Stop-Motion Stickers stuck ON TOP of the table & polaroids */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
          {stickers.map((s) => (
            <div
              key={s.id}
              className="ob-wobble-b absolute drop-shadow-[0_4px_8px_rgba(26,20,18,0.18)]"
              style={{
                left: `${s.x}%`,
                top: `${s.y}%`,
                transform: `translate(-50%, -50%) rotate(${s.rot}deg)`,
              }}
            >
              <StickerSvg kind={s.kind} size={50} />
            </div>
          ))}
        </div>

        {/* Centered Scrapbook Title & Interactive Mascot */}
        <div className="relative z-20 flex flex-col items-center text-center">
          <h1 className="ob-pixel text-[clamp(2.8rem,8.5vw,6.8rem)] leading-[0.88] font-bold tracking-tight text-[var(--ob-berry)] uppercase">
            ODDBERRY
          </h1>
          <p className="ob-serif mt-2 max-w-xl text-2xl leading-snug font-bold italic md:text-4xl">
            Refrigerantes artesanais de frutas fora de contexto.
          </p>

          <div className="mt-7">
            <OddBerryMascot
              flavorReaction={buddyLine}
              reactionKey={reactionKey}
            />
          </div>
        </div>

        {/* Interactive 3-Polaroid Picnic Spread (Click any Polaroid to lift & read!) */}
        <div className="relative z-20 mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:items-start">
          {POLAROIDS.map((p) => {
            const active = p.id === selectedId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => selectPolaroid(p)}
                className={`ob-craft-card group relative cursor-pointer rounded-[28px] border bg-[var(--ob-paper)] p-3.5 text-left transition-transform duration-200 ${
                  active
                    ? "z-20 -translate-y-3 scale-[1.03] rotate-0 border-[var(--ob-ink)]/25"
                    : `${p.tilt} border-[var(--ob-ink)]/10 opacity-92 hover:-translate-y-1 hover:rotate-0 hover:opacity-100`
                }`}
              >
                {/* Masking Tape */}
                <span
                  aria-hidden="true"
                  className="ob-tape pointer-events-none absolute -top-2.5 left-1/2 h-5 w-20 -translate-x-1/2 -rotate-2"
                />

                <div className="aspect-[3/4] w-full overflow-hidden rounded-[20px]">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="mt-3.5 flex items-baseline justify-between gap-2 px-1">
                  <span className="ob-pixel text-base font-bold uppercase md:text-lg">
                    {p.name}
                  </span>
                  <span
                    className="ob-pixel rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase"
                    style={{ backgroundColor: p.accent, color: p.accentText }}
                  >
                    {p.vibe}
                  </span>
                </div>
                <p className="ob-serif mt-1 px-1 text-lg font-bold italic opacity-80">
                  {p.short}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Polaroid Handwritten Tasting Note + Sticker Stamping Tray */}
        <div
          key={selected.id}
          className="ob-flipbook ob-craft-card relative z-20 mx-auto mt-10 flex max-w-4xl flex-col items-center justify-between gap-6 rounded-[28px] border border-[var(--ob-ink)]/12 bg-[var(--ob-paper)] px-6 py-6 md:flex-row md:px-8"
        >
          <div className="max-w-lg text-center md:text-left">
            <span
              className="ob-pixel inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase"
              style={{
                backgroundColor: selected.accent,
                color: selected.accentText,
              }}
            >
              NO COPO AGORA · {selected.name}
            </span>
            <p className="ob-serif mt-2.5 text-xl leading-relaxed font-bold italic md:text-2xl">
              “{selected.story}”
            </p>
          </div>

          {/* Interactive Die-Cut Sticker Tray */}
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-2">
              <span className="ob-pixel text-[9px] font-bold uppercase opacity-70">
                COLAR ADESIVO NA MESA
              </span>
              {stickers.length > INITIAL_STICKERS.length && (
                <button
                  type="button"
                  onClick={() => setStickers(INITIAL_STICKERS)}
                  className="ob-pixel cursor-pointer rounded-full bg-[var(--ob-paper-2)] px-2 py-0.5 text-[8px] font-bold text-[var(--ob-berry)] uppercase hover:bg-[var(--ob-berry)] hover:text-[var(--ob-paper)]"
                >
                  LIMPAR
                </button>
              )}
            </div>
            <div className="flex items-center gap-2">
              {(["star", "cherry", "sun", "heart"] as StickerKind[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => stampSticker(k)}
                  aria-label={`Colar adesivo ${k}`}
                  className="ob-stamp-btn flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[var(--ob-paper-2)] p-1.5"
                >
                  <StickerSvg kind={k} size={28} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          ACT II — FLIPPABLE VINTAGE PICNIC POSTCARD (Zero feature-list rows!)
         ==================================================================== */}
      <section className="mx-auto max-w-[1140px] px-4 py-10 md:pl-14 md:pr-8">
        <div className="ob-craft-card overflow-hidden rounded-[34px] border border-[var(--ob-ink)]/12 bg-[var(--ob-paper)] p-3 md:p-4">
          {!postcardFlipped ? (
            <div className="relative overflow-hidden rounded-[26px]">
              <div className="aspect-[16/9] w-full">
                <img
                  src="/assets/oddberry/editorial-picnic.jpg"
                  alt="Mesa de piquenique ao sol com frutas frescas e garrafas OddBerry"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 bg-[var(--ob-cobalt)] px-6 py-4 text-[var(--ob-paper)]">
                <p className="ob-serif text-xl font-bold italic md:text-2xl">
                  Feito em cozinha botânica com fruta torta de pomar — nunca em
                  fábrica cinza.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setPostcardFlipped(true);
                    setBuddyLine("OLHA O VERSO DO CARTÃO-POSTAL!");
                    setReactionKey((k) => k + 1);
                  }}
                  className="ob-stamp-btn ob-pixel cursor-pointer rounded-full bg-[var(--ob-mustard)] px-5 py-2.5 text-[10px] font-bold text-[var(--ob-ink)] uppercase"
                >
                  VIRAR CARTÃO-POSTAL ↻
                </button>
              </div>
            </div>
          ) : (
            <div className="ob-flipbook grid min-h-[380px] grid-cols-1 gap-8 rounded-[26px] bg-[var(--ob-paper-2)] p-6 md:grid-cols-12 md:p-10">
              <div className="flex flex-col justify-between gap-5 md:col-span-7 md:border-r md:border-dashed md:border-[var(--ob-ink)]/25 md:pr-8">
                <div>
                  <span className="ob-pixel text-xs font-bold text-[var(--ob-berry)] uppercase">
                    QUERIDO BEBEDOR DE COISAS BOAS,
                  </span>
                  <p className="ob-serif mt-4 text-2xl leading-relaxed font-bold italic md:text-3xl">
                    A gente começou a OddBerry porque toda geladeira de mercado
                    parecia igual: corante neon, açúcar demais e zero graça.
                    Aqui entra fruta torta de pequeno produtor, chá de verdade e
                    bolha que estala até o último gole.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPostcardFlipped(false)}
                  className="ob-stamp-btn ob-pixel w-fit cursor-pointer rounded-full bg-[var(--ob-cobalt)] px-5 py-2.5 text-[10px] font-bold text-[var(--ob-paper)] uppercase"
                >
                  ← VER A FOTO DA FRENTE
                </button>
              </div>

              <div className="flex flex-col justify-between gap-6 md:col-span-5">
                <div className="ml-auto flex h-24 w-20 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[var(--ob-berry)] bg-[var(--ob-paper)] text-center">
                  <StickerSvg kind="cherry" size={38} />
                  <span className="ob-pixel text-[8px] font-bold text-[var(--ob-berry)]">
                    CORREIO
                  </span>
                </div>

                <div className="ob-mono space-y-2 border-t border-dashed border-[var(--ob-ink)]/25 pt-4 text-xs font-bold">
                  <p>ONDE ENCONTRAR A GENTE:</p>
                  <p className="text-[var(--ob-cobalt)]">
                    FEIRAS DE DOMINGO · MERCEARIAS DE BAIRRO
                  </p>
                  <p>GARRAFA DE VIDRO RETORNÁVEL · 350ML</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ====================================================================
          ACT III — WARM WHIMSICAL COLOPHON (Zero fake email form / ticket!)
         ==================================================================== */}
      <footer className="mx-auto mt-8 max-w-[1140px] px-4 text-center md:pl-14 md:pr-8">
        <p className="ob-serif text-2xl font-bold italic text-[var(--ob-ink)] md:text-3xl">
          Gelado, esquisito e feito pra dividir na sombra.
        </p>
        <p className="ob-pixel mt-3 text-xs font-bold tracking-wider text-[var(--ob-berry)] uppercase">
          @ODDBERRY.SODA · MORANGO DISCO · YUZU PICANTE · CEREJA ELÉTRICA
        </p>
      </footer>
    </div>
  );
}
