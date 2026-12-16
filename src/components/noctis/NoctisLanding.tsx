"use client";

import React, { useEffect, useRef, useState } from "react";
import MiniHubMenu from "@/components/MiniHubMenu";
import NoctisMistCanvas from "./NoctisMistCanvas";

/* Delicate 1px Gothic Diamond Ornament */
function GothicCrest({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size * 1.4}
      viewBox="0 0 20 28"
      fill="none"
      aria-hidden="true"
      className="text-[#E6E2E8]/70"
    >
      <path
        d="M10 1L18 14L10 27L2 14L10 1Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path d="M10 6L14 14L10 22L6 14L10 6Z" fill="#8B0A1A" />
    </svg>
  );
}

export default function NoctisLanding() {
  const pageRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const [veilLit, setVeilLit] = useState(false);
  const [openPlate, setOpenPlate] = useState<"I" | "II" | null>("I");
  const [activeAct, setActiveAct] = useState(0);

  // Scroll-driven mist-dissipation reveals for plates, veil & colophon
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;
    const nodes = Array.from(root.querySelectorAll<HTMLElement>(".no-mist-reveal"));
    if (nodes.length === 0) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.visible = "true";
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -40px 0px" }
    );
    nodes.forEach((n) => obs.observe(n));
    return () => obs.disconnect();
  }, []);

  // Track active act for the quiet Roman compass
  useEffect(() => {
    const ids = ["ato-i", "ato-ii", "ato-iii", "ato-iv"];
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (els.length === 0) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = ids.indexOf(entry.target.id);
            if (idx >= 0) setActiveAct(idx);
          }
        });
      },
      { threshold: 0.35 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // Zero-rerender Chiaroscuro Veil Torch tracking (--vx, --vy)
  const handleVeilPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = veilRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--vx", `${x.toFixed(1)}px`);
    el.style.setProperty("--vy", `${y.toFixed(1)}px`);
  };

  return (
    <div ref={pageRef} className="relative w-full">
      <MiniHubMenu />
      <NoctisMistCanvas />

      {/* Whisper-quiet Roman Numeral Compass (NO traditional sticky header bar!) */}
      <nav
        aria-label="Atos NoctisAtelier"
        className="no-roman fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-center gap-5 text-[10px] tracking-[0.26em] md:flex"
      >
        {[
          { id: "ato-i", roman: "I" },
          { id: "ato-ii", roman: "II" },
          { id: "ato-iii", roman: "III" },
          { id: "ato-iv", roman: "IV" },
        ].map((act, idx) => (
          <a
            key={act.id}
            href={`#${act.id}`}
            className={`transition-colors ${
              activeAct === idx
                ? "text-[#E6E2E8]"
                : "text-[#E6E2E8]/35 hover:text-[#E6E2E8]/80"
            }`}
          >
            {act.roman}
          </a>
        ))}
      </nav>

      {/* ====================================================================
          ACT I — FULL-BLEED SYMMETRICAL CATHEDRAL NAVE (100dvh Cinema Opening)
          Zero header bar, zero paragraph, zero 2-button SaaS hero row!
         ==================================================================== */}
      <section
        id="ato-i"
        className="relative flex min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden px-4 py-10"
      >
        {/* Full-bleed midnight cathedral backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <img
            src="/assets/noctis/cathedral-candles.jpg"
            alt=""
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#070507]/85 via-[#070507]/45 to-[#070507]" />
        </div>

        {/* Top whispered house emblem */}
        <div className="relative z-20 flex flex-col items-center gap-2 text-center">
          <GothicCrest size={16} />
          <span className="no-roman text-[10px] tracking-[0.38em] text-[#E6E2E8]/65 uppercase">
            MAISON NOCTIS · MMXXVI
          </span>
        </div>

        {/* Monumental Blackletter crowned cleanly above Central Pointed Gothic Lancet Arch */}
        <div className="relative z-20 my-auto flex w-full max-w-[1320px] flex-col items-center justify-center py-6">
          <h1 className="no-gothic no-chrome-text no-clip-curtain pointer-events-none select-none text-center text-[clamp(4rem,13vw,11.5rem)] leading-[0.9] tracking-normal">
            Noctis
          </h1>

          {/* Central Pointed Cathedral Arch sitting cleanly below the full wordmark */}
          <div className="no-clip-arch no-candle-glow no-lancet-tall relative mt-4 w-[240px] overflow-hidden border border-[#E6E2E8]/30 bg-[#070507] p-2 sm:w-[280px] md:mt-5 md:w-[310px]">
            <div className="no-lancet-tall aspect-[3/4] w-full overflow-hidden">
              <img
                src="/assets/noctis/obsidian-flacon.jpg"
                alt="Relíquia em vidro obsidiana e espinhos de prata líquida"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <p className="no-serif mt-6 text-center text-lg italic tracking-wide text-[#E6E2E8]/80 md:text-2xl">
            Perfumaria de sombra, cromo e silêncio.
          </p>
        </div>

        {/* Delicate vertical scroll thread */}
        <a
          href="#ato-ii"
          className="relative z-20 flex flex-col items-center gap-3 text-[#E6E2E8]/60 transition-colors hover:text-[#E6E2E8]"
        >
          <span className="no-roman text-[9px] tracking-[0.34em] uppercase">
            Descer à Cripta
          </span>
          <span className="h-10 w-[1px] bg-gradient-to-b from-[#E6E2E8]/60 to-transparent" />
        </a>
      </section>

      {/* ====================================================================
          ACT II — ASYMMETRIC GOTHIC EXHIBITION PLATES (Zero product-tabs!)
         ==================================================================== */}
      <section
        id="ato-ii"
        className="relative mx-auto max-w-[1380px] space-y-28 px-4 py-24 md:px-14 md:py-36"
      >
        {/* [type] Vertical rotated cathedral manuscript marginalia */}
        <div
          aria-hidden="true"
          className="no-vertical-latin no-roman pointer-events-none absolute top-28 left-4 hidden text-[10px] tracking-[0.36em] text-[#E6E2E8]/35 uppercase lg:block"
        >
          EX UMBRA IN LUCEM · ARQUIVO OLFATIVO
        </div>

        {/* Exhibition Plate I — Left-bleeding Lancet Arch + Marginalia */}
        <article className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div
            className="no-mist-reveal relative lg:col-span-6 lg:col-start-2"
            style={{ "--no-delay": "0ms" } as React.CSSProperties}
          >
            <div className="no-lancet-arch overflow-hidden border border-[#E6E2E8]/20 bg-[#0A060A] p-2.5">
              <div className="no-lancet-arch aspect-[3/4] w-full overflow-hidden">
                <img
                  src="/assets/noctis/chrome-lilies.jpg"
                  alt="Lírios brancos entrelaçados com espinhos de prata líquida"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <span className="no-roman pointer-events-none absolute -top-8 -left-4 text-7xl text-[#8B0A1A]/75 md:-left-10 md:text-9xl">
              I
            </span>
          </div>

          <div
            className="no-mist-reveal space-y-6 lg:col-span-5 lg:pl-8"
            style={{ "--no-delay": "160ms" } as React.CSSProperties}
          >
            <span className="no-roman block text-[10px] tracking-[0.3em] text-[#C9182E] uppercase">
              LILIUM SANGUIS · 90 NOITES DE MACERAÇÃO
            </span>
            <h2 className="no-gothic text-5xl leading-none text-[#E6E2E8] md:text-7xl">
              Sangue de Lírio
            </h2>
            <p className="no-serif text-xl leading-relaxed italic text-[#E6E2E8]/80 md:text-2xl">
              “Lírios brancos colhidos sob garoa fria, atravessados por incenso
              de pedra úmida e resina escura de sangue-de-dragão.”
            </p>

            <button
              type="button"
              onClick={() => setOpenPlate(openPlate === "I" ? null : "I")}
              className="no-roman cursor-pointer border-b border-[#E6E2E8]/40 pb-1 text-[10px] tracking-[0.28em] text-[#E6E2E8]/85 uppercase transition-colors hover:border-[#C9182E] hover:text-[#E6E2E8]"
            >
              {openPlate === "I" ? "Ocultar Fórmula" : "Revelar Fórmula"}
            </button>

            {openPlate === "I" && (
              <div className="no-clip-curtain space-y-2 border-l border-[#8B0A1A] pl-5 text-base text-[#E6E2E8]/75">
                <p>
                  <strong className="text-[#E6E2E8]">Saída:</strong> Aldeído
                  metálico frio, pimenta preta moída.
                </p>
                <p>
                  <strong className="text-[#E6E2E8]">Coração:</strong> Lírio
                  noturno, olíbano de catedral, sangue-de-dragão.
                </p>
                <p>
                  <strong className="text-[#E6E2E8]">Fundo:</strong> Mirra
                  queimada, cedro cinzento, pele fria.
                </p>
              </div>
            )}
          </div>
        </article>

        {/* Exhibition Plate II — Mirrored Asymmetric Composition */}
        <article className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div
            className="no-mist-reveal order-2 space-y-6 lg:order-1 lg:col-span-5 lg:col-start-2 lg:pr-8 lg:text-right"
            style={{ "--no-delay": "160ms" } as React.CSSProperties}
          >
            <span className="no-roman block text-[10px] tracking-[0.3em] text-[#C9182E] uppercase">
              ROSA UMBRA · SOLSTÍCIO DE INVERNO
            </span>
            <h2 className="no-gothic text-5xl leading-none text-[#E6E2E8] md:text-7xl">
              Eclipse de Veludo
            </h2>
            <p className="no-serif text-xl leading-relaxed italic text-[#E6E2E8]/80 md:text-2xl">
              “Pétalas quase negras maceradas em vinho tinto seco, oud resinoso
              e o rastro quente de velas apagadas no altar.”
            </p>

            <button
              type="button"
              onClick={() => setOpenPlate(openPlate === "II" ? null : "II")}
              className="no-roman cursor-pointer border-b border-[#E6E2E8]/40 pb-1 text-[10px] tracking-[0.28em] text-[#E6E2E8]/85 uppercase transition-colors hover:border-[#C9182E] hover:text-[#E6E2E8]"
            >
              {openPlate === "II" ? "Ocultar Fórmula" : "Revelar Fórmula"}
            </button>

            {openPlate === "II" && (
              <div className="no-clip-curtain space-y-2 border-l border-[#8B0A1A] pl-5 text-left text-base text-[#E6E2E8]/75 lg:border-r lg:border-l-0 lg:pr-5 lg:pl-0 lg:text-right">
                <p>
                  <strong className="text-[#E6E2E8]">Saída:</strong> Cereja
                  negra amarga, açafrão carmesim.
                </p>
                <p>
                  <strong className="text-[#E6E2E8]">Coração:</strong> Rosa
                  turca aveludada, benjoim do Sião.
                </p>
                <p>
                  <strong className="text-[#E6E2E8]">Fundo:</strong> Oud
                  envelhecido, patchouli de adega, ládano.
                </p>
              </div>
            )}
          </div>

          <div
            className="no-mist-reveal relative order-1 lg:order-2 lg:col-span-5"
            style={{ "--no-delay": "0ms" } as React.CSSProperties}
          >
            <div className="no-lancet-arch overflow-hidden border border-[#E6E2E8]/20 bg-[#0A060A] p-2.5">
              <div className="no-lancet-arch aspect-[3/4] w-full overflow-hidden">
                <img
                  src="/assets/noctis/crimson-velvet-rose.jpg"
                  alt="Rosa carmesim aveludada envolta em névoa de incenso"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <span className="no-roman pointer-events-none absolute -top-8 -right-2 text-7xl text-[#8B0A1A]/75 md:-right-8 md:text-9xl">
              II
            </span>
          </div>
        </article>
      </section>

      {/* ====================================================================
          ACT III — THE CHIAROSCURO VEIL (Interactive Torch Sanctuary)
          Move cursor/finger to illuminate the hidden aristocratic portrait
         ==================================================================== */}
      <section
        id="ato-iii"
        ref={veilRef}
        onPointerMove={handleVeilPointer}
        className="relative flex min-h-[88dvh] w-full flex-col items-center justify-center overflow-hidden border-y border-[#E6E2E8]/12 bg-[#040304] px-4 py-20 select-none"
      >
        {/* Hidden Chiaroscuro Layer — ONLY visible inside the cursor's moonlight beam (or when lit) */}
        <div
          data-full={veilLit ? "true" : "false"}
          className="no-veil-reveal pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <img
            src="/assets/noctis/chiaroscuro-portrait.jpg"
            alt="Retrato aristocrático em chiaroscuro revelado pela luz da lanterna"
            className="h-full w-full max-w-[920px] object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#040304] via-transparent to-[#040304]" />
        </div>

        {/* Quiet poetic foreground prompt */}
        <div className="no-mist-reveal relative z-20 max-w-2xl text-center">
          <span className="no-roman block text-[10px] tracking-[0.34em] text-[#C9182E] uppercase">
            ATO III · O VÉU DE CHIAROSCURO
          </span>
          <h2 className="no-gothic mt-4 text-5xl leading-tight text-[#E6E2E8] md:text-7xl">
            O que o dia esconde,
            <br />a noite consagra.
          </h2>
          <p className="no-serif mt-4 text-base italic text-[#E6E2E8]/65 md:text-lg">
            Passe o cursor sobre a escuridão para iluminar a silhueta oculta.
          </p>

          <button
            type="button"
            onClick={() => setVeilLit((v) => !v)}
            className="no-roman mt-8 cursor-pointer rounded-full border border-[#E6E2E8]/30 bg-[#070507]/70 px-6 py-2.5 text-[10px] tracking-[0.26em] text-[#E6E2E8] uppercase backdrop-blur-sm transition-colors hover:border-[#C9182E] hover:bg-[#8B0A1A]"
          >
            {veilLit ? "Restaurar Sombra" : "Acender as Velas"}
          </button>
        </div>
      </section>

      {/* ====================================================================
          ACT IV — SOLEMN MUSEUM COLOPHON (Zero newsletter form, zero fake ticket!)
         ==================================================================== */}
      <footer
        id="ato-iv"
        className="no-mist-reveal relative flex flex-col items-center justify-center px-4 py-24 text-center md:py-32"
      >
        {/* Crimson Wax Crest */}
        <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#E6E2E8]/30 bg-gradient-to-br from-[#b8142a] via-[#8b0a1a] to-[#4a030c] shadow-[0_0_48px_rgba(139,10,26,0.55)]">
          <span className="no-gothic text-3xl text-[#E6E2E8]">N</span>
        </div>

        <h2 className="no-gothic mt-6 text-4xl text-[#E6E2E8] md:text-5xl">
          Noctis Atelier
        </h2>

        <p className="no-serif mt-3 max-w-md text-lg italic text-[#E6E2E8]/70">
          Visitas apenas sob silêncio e agendamento noturno.
        </p>

        <div className="no-roman mt-10 flex flex-col items-center gap-3 text-[10px] tracking-[0.28em] text-[#E6E2E8]/60 uppercase sm:flex-row sm:gap-8">
          <span>PARIS · RUE DES ARCHIVES · 22H–03H</span>
          <span className="hidden sm:inline">·</span>
          <span>SÃO PAULO · SALÃO NOTURNO</span>
        </div>

        <a
          href="mailto:noctis@atelier.dark"
          className="no-roman mt-8 border-b border-[#8B0A1A] pb-1 text-xs tracking-[0.26em] text-[#E6E2E8] uppercase transition-colors hover:border-[#E6E2E8]"
        >
          noctis@atelier.dark
        </a>
      </footer>
    </div>
  );
}
