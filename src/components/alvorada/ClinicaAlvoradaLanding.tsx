"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowsLeftRightIcon,
  ArrowUpRightIcon,
  CaretDownIcon,
  MapPinIcon,
  NavigationArrowIcon,
  PlusIcon,
  ShieldCheckIcon,
  StarIcon,
  WhatsappLogoIcon,
} from "@phosphor-icons/react";
import MiniHubMenu from "@/components/MiniHubMenu";
import {
  BEFORE_AFTER_CASES,
  CLINIC_CRO_RT,
  CLINIC_DOCTORS,
  CLINIC_FAQ,
  CLINIC_REVIEWS,
  CLINIC_SHIFTS,
  CLINIC_TREATMENTS,
  DEMO_CLINIC_WHATSAPP,
  buildClinicWhatsAppText,
} from "./clinicData";

const TICKER_ITEMS = [
  "CRO-GO 14.892",
  "ESCANEAMENTO INTRAORAL 3D",
  "ANESTESIA COMPUTADORIZADA",
  "PLANEJAMENTO CONSERVADOR",
  "NOTA FISCAL PARA REEMBOLSO",
  "SETOR MARISTA · GOIÂNIA",
];

export default function ClinicaAlvoradaLanding() {
  const [caseIdx, setCaseIdx] = useState(0);
  const [sliderPos, setSliderPos] = useState(26);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [openTreatmentId, setOpenTreatmentId] = useState<string>(CLINIC_TREATMENTS[0].id);
  const [reviewIdx, setReviewIdx] = useState(0);

  const [selectedTreatment, setSelectedTreatment] = useState(CLINIC_TREATMENTS[0].name);
  const [selectedShift, setSelectedShift] = useState(CLINIC_SHIFTS[0]);
  const [attendanceType, setAttendanceType] = useState<"particular" | "reembolso">("particular");
  const [patientName, setPatientName] = useState("");
  const [showMsgPreview, setShowMsgPreview] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const activeCase = BEFORE_AFTER_CASES[caseIdx];
  const activeReview = CLINIC_REVIEWS[reviewIdx];

  // Auto-sweep optical reveal on mount so the user sees the live Before/After lens immediately
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSliderPos(54);
      return;
    }
    let rafId = 0;
    const start = performance.now();
    const duration = 1250;
    const from = 24;
    const to = 54;

    const tick = (now: number) => {
      if (draggingRef.current) return;
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 4);
      setSliderPos(Math.round(from + (to - from) * eased));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const timeout = window.setTimeout(() => {
      rafId = requestAnimationFrame(tick);
    }, 280);

    return () => {
      window.clearTimeout(timeout);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Scroll-triggered reveals for every .ca-reveal section
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const nodes = Array.from(root.querySelectorAll<HTMLElement>(".ca-reveal"));
    if (typeof IntersectionObserver === "undefined") {
      nodes.forEach((n) => n.setAttribute("data-visible", "true"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-visible", "true");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 120px 0px" }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  const updateSliderFromClientX = (clientX: number) => {
    const box = stageRef.current?.getBoundingClientRect();
    if (!box || box.width === 0) return;
    const pct = ((clientX - box.left) / box.width) * 100;
    setSliderPos(Math.max(8, Math.min(92, Math.round(pct))));
  };

  const whatsappText = useMemo(
    () =>
      buildClinicWhatsAppText({
        treatment: selectedTreatment,
        shiftLabel: `${selectedShift.label} (${selectedShift.detail})`,
        attendanceType,
        patientName,
      }),
    [selectedTreatment, selectedShift, attendanceType, patientName]
  );

  const whatsappHref = useMemo(
    () => `https://wa.me/${DEMO_CLINIC_WHATSAPP}?text=${encodeURIComponent(whatsappText)}`,
    [whatsappText]
  );

  const selectTreatmentAndScroll = (name: string) => {
    setSelectedTreatment(name);
    document.getElementById("avaliacao")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div ref={rootRef} className="ca-root ca-grain relative min-h-[100dvh] w-full overflow-x-hidden">
      <MiniHubMenu />

      {/* ====================================================================
          ACT I — FULL-BLEED 100dvh LIVE OPTICAL BEFORE/AFTER APERTURE COVER
          Zero generic navbar. Zero 5/7 SaaS split.
          The entire viewport IS the interactive Before/After dental scanner.
         ==================================================================== */}
      <section
        ref={stageRef}
        onPointerDown={(e) => {
          // Do not steal clicks from buttons/links inside the cover
          if ((e.target as HTMLElement).closest("a, button, input")) return;
          draggingRef.current = true;
          setHasInteracted(true);
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          updateSliderFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (!draggingRef.current) return;
          updateSliderFromClientX(e.clientX);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerCancel={() => {
          draggingRef.current = false;
        }}
        className="relative flex min-h-[100dvh] w-full cursor-ew-resize select-none flex-col justify-between overflow-hidden bg-[#0B1F1B] text-[#F7F4EC] touch-pan-y"
      >
        {/* Full-Bleed Base Layer: DEPOIS (After) */}
        <img
          key={`after-${activeCase.id}`}
          src={activeCase.image}
          alt={`Depois — ${activeCase.title}`}
          fetchPriority="high"
          draggable={false}
          className="ca-wipe ca-after-tone pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Full-Bleed Clipped Layer: ANTES (Before) */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          <img
            src={activeCase.image}
            alt={`Antes — ${activeCase.title}`}
            draggable={false}
            className="ca-before-tone h-full w-full object-cover object-center"
          />
        </div>

        {/* Architectural Vignettes for 15:1 Contrast Top & Bottom */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B1F1B]/72 via-[#0B1F1B]/12 to-[#0B1F1B]/92"
        />

        {/* Optical Prism Divider Beam & Tactile Handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-10 w-10 -translate-x-1/2"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="ca-prism-beam h-full w-full" />
          <div className="absolute left-1/2 top-[26%] flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#F7F4EC]/90 bg-[#0B1F1B]/80 text-[#F7F4EC] backdrop-blur-md sm:top-[43%] sm:h-12 sm:w-12">
            <ArrowsLeftRightIcon className="size-4" weight="bold" />
          </div>
          <div className="absolute left-1/2 top-[26%] mt-8 -translate-x-1/2 whitespace-nowrap bg-[#0B1F1B]/85 px-2.5 py-0.5 text-[9px] uppercase tracking-[0.18em] text-[#CBE3DA] backdrop-blur-sm sm:top-[43%] sm:mt-9">
            {hasInteracted ? `${sliderPos}%` : "ARRASTE · ANTES / DEPOIS"}
          </div>
        </div>

        {/* Naked Editorial Top Corners (Zero Navbar Box) */}
        <div className="relative z-20 mx-auto flex w-full max-w-[1380px] items-start justify-between gap-4 px-5 pt-6 md:pl-16 md:pr-10 md:pt-8">
          <div className="ca-rise">
            <p className="ca-serif text-xl tracking-tight text-[#F7F4EC] sm:text-2xl">
              Clínica Alvorada
            </p>
            <p className="mt-0.5 text-[9px] uppercase tracking-[0.2em] text-[#CBE3DA]/85 sm:text-[10px]">
              {CLINIC_CRO_RT} · ODONTOLOGIA ESTÉTICA 3D
            </p>
          </div>

          <div className="ca-rise ca-rise-d1 flex flex-col items-end gap-1 text-right">
            <span className="text-[9px] uppercase tracking-[0.2em] text-[#CBE3DA]/80 sm:text-[10px]">
              SETOR MARISTA · GOIÂNIA
            </span>
            <a
              href="#avaliacao"
              className="inline-flex min-h-10 items-center gap-1 border-b border-[#C89B6E] pb-0.5 text-[10px] uppercase tracking-[0.16em] text-[#F7F4EC] hover:text-[#C89B6E]"
            >
              <span>Avaliação 3D</span>
              <ArrowUpRightIcon className="size-3" weight="bold" />
            </a>
          </div>
        </div>

        {/* Floating Before / After Side Coordinate Markers */}
        <div className="pointer-events-none relative z-20 mx-auto hidden w-full max-w-[1380px] items-center justify-between px-5 sm:flex md:pl-16 md:pr-10">
          <span className="border-l-2 border-[#C89B6E] pl-2.5 text-[9px] uppercase tracking-[0.2em] text-[#F7F4EC]/85">
            ANTES · {activeCase.beforeNote}
          </span>
          <span className="border-r-2 border-[#CBE3DA] pr-2.5 text-right text-[9px] uppercase tracking-[0.2em] text-[#F7F4EC]/95">
            DEPOIS · {activeCase.afterNote}
          </span>
        </div>

        {/* Bottom Editorial Stage: Monumental Prata Headline + Case Switcher + Primary CTA */}
        <div className="relative z-20 mx-auto w-full max-w-[1380px] px-5 pb-6 pt-32 sm:pt-10 md:pl-16 md:pr-10 md:pb-10">
          <div className="grid grid-cols-1 items-end gap-5 lg:grid-cols-12 lg:gap-6">
            {/* Headline & Active Case Spec */}
            <div className="lg:col-span-7">
              <h1 className="ca-serif ca-rise text-[clamp(2.25rem,7.2vw,6.1rem)] font-normal leading-[0.91] tracking-[-0.02em] text-[#F7F4EC]">
                Sorriso natural,
                <br />
                <span className="text-[#CBE3DA]">sem cara de artificial.</span>
              </h1>

              {/* 3 Hairline Case Selectors (Zero pastel pill soup) */}
              <div className="ca-rise ca-rise-d2 mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-[#F7F4EC]/20 pt-3 sm:mt-5 sm:gap-x-6 sm:pt-3.5">
                {BEFORE_AFTER_CASES.map((c, idx) => {
                  const active = idx === caseIdx;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setCaseIdx(idx);
                        setSliderPos(54);
                        setHasInteracted(true);
                      }}
                      className={`min-h-11 cursor-pointer border-b-2 pb-1 text-left text-[10px] uppercase tracking-[0.16em] transition sm:text-[11px] ${
                        active
                          ? "border-[#C89B6E] text-[#F7F4EC]"
                          : "border-transparent text-[#CBE3DA]/65 hover:text-[#F7F4EC]"
                      }`}
                    >
                      <span className="mr-1.5 text-[#C89B6E]">0{idx + 1}</span>
                      {c.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Dominant CTA + Accessible Range Fallback */}
            <div className="ca-rise ca-rise-d3 flex flex-col gap-3 lg:col-span-5 lg:items-end">
              <p
                key={activeCase.id}
                className="ca-wipe text-[11px] leading-relaxed text-[#CBE3DA]/90 lg:max-w-[360px] lg:text-right"
              >
                {activeCase.title} — {activeCase.protocol} ({activeCase.sessions}).
                <span className="block text-[9px] uppercase tracking-[0.16em] text-[#C89B6E]">
                  Simulação ilustrativa · Arraste a tela para comparar
                </span>
              </p>

              <a
                href="#avaliacao"
                className="ca-btn flex min-h-[56px] w-full items-center justify-between gap-4 bg-[#F7F4EC] px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0B1F1B] hover:bg-[#CBE3DA] lg:w-auto lg:min-w-[340px]"
              >
                <span>Agendar avaliação com 3D</span>
                <ArrowUpRightIcon className="size-4" weight="bold" />
              </a>

              <input
                type="range"
                min={8}
                max={92}
                value={sliderPos}
                onChange={(e) => {
                  setSliderPos(Number(e.target.value));
                  setHasInteracted(true);
                }}
                aria-label="Comparar Antes e Depois"
                className="sr-only"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          KINETIC CREDENTIAL TICKER (Living architectural separator)
         ==================================================================== */}
      <div className="overflow-hidden border-y border-[#0B1F1B] bg-[#0B1F1B] py-3.5 text-[#CBE3DA]">
        <div className="ca-ticker-track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="mx-7 inline-flex items-center gap-7 text-[10px] uppercase tracking-[0.22em]"
            >
              <span>{item}</span>
              <span className="size-1.5 bg-[#C89B6E]" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      {/* ====================================================================
          ACT II — SATURATED CELADON PORCELAIN DOSSIER ("PARA QUEM É" INDEX)
          Dark ink on luminous saturated celadon (#CBE3DA, WCAG 12.67:1)
         ==================================================================== */}
      <section
        id="tratamentos"
        className="ca-reveal mx-auto max-w-[1380px] px-5 py-16 md:pl-16 md:pr-10 md:py-24"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Sculptural Arch Clinic Suite + Thesis */}
          <div className="lg:sticky lg:top-8 lg:col-span-5">
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#9A4A20]">
              01 · PROTOCOLOS CLÍNICOS
            </span>
            <h2 className="ca-serif mt-3 text-[clamp(2.2rem,4.4vw,3.9rem)] font-normal leading-[0.96] tracking-[-0.02em] text-[#0B1F1B]">
              Tratamentos explicados sem mediquês.
            </h2>
            <p className="mt-4 max-w-[44ch] text-xs leading-relaxed text-[#0B1F1B]/80">
              Toque em cada protocolo para ver para quem é indicado, quantas visitas leva
              e já pré-selecionar sua avaliação com escaneamento intraoral 3D.
            </p>

            {/* Sculptural Architectural Arch Frame */}
            <div className="relative mt-8 overflow-hidden rounded-t-[160px] border border-[#0B1F1B]/20 bg-[#0B1F1B]">
              <img
                src="/assets/alvorada/clinic-interior.jpg"
                alt="Consultório odontológico iluminado da Clínica Alvorada no Setor Marista"
                loading="lazy"
                className="aspect-[4/4.3] w-full object-cover transition duration-700 hover:scale-[1.03]"
              />
              <div className="flex items-center justify-between border-t border-[#0B1F1B]/20 bg-[#F7F4EC] px-5 py-3.5 text-[10px] uppercase tracking-[0.14em] text-[#0B1F1B]">
                <span className="inline-flex items-center gap-2.5">
                  <span className="ca-beacon relative inline-block size-2 rounded-full bg-[#9A4A20] text-[#9A4A20]" />
                  <span>Ambiente acolhedor · Zero cara de hospital</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right: Interactive Expanding Clinical Index (Zero equal rounded boxes!) */}
          <div className="border-t border-[#0B1F1B]/30 lg:col-span-7">
            {CLINIC_TREATMENTS.map((item, idx) => {
              const isOpen = openTreatmentId === item.id;
              return (
                <article
                  key={item.id}
                  className="border-b border-[#0B1F1B]/30 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenTreatmentId(isOpen ? "" : item.id)}
                    aria-expanded={isOpen}
                    className="flex min-h-[78px] w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span className="text-[11px] font-medium tracking-[0.18em] text-[#9A4A20]">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="ca-serif text-2xl font-normal text-[#0B1F1B] sm:text-3xl">
                          {item.name}
                        </h3>
                        <span className="mt-1 block text-[10px] uppercase tracking-[0.16em] text-[#0B1F1B]/65">
                          {item.duration} · {item.comfort}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`flex size-10 shrink-0 items-center justify-center border border-[#0B1F1B]/35 text-[#0B1F1B] transition-transform duration-300 ${
                        isOpen ? "rotate-45 bg-[#0B1F1B] text-[#F7F4EC]" : ""
                      }`}
                    >
                      <PlusIcon className="size-4" weight="bold" />
                    </span>
                  </button>

                  <div className="ca-accordion-body" data-open={isOpen ? "true" : "false"}>
                    <div className="ca-accordion-inner">
                      <div className="mb-6 ml-0 border-l-2 border-[#9A4A20] bg-[#F7F4EC]/75 p-5 sm:ml-10">
                        <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9A4A20]">
                          PARA QUEM É
                        </span>
                        <p className="mt-2 text-xs leading-relaxed text-[#0B1F1B]/90 sm:text-[13px]">
                          {item.forWho}
                        </p>

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#0B1F1B]/15 pt-4">
                          <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-[#0B1F1B]/75">
                            <ShieldCheckIcon className="size-4 text-[#9A4A20]" weight="bold" />
                            {item.comfort}
                          </span>
                          <button
                            type="button"
                            onClick={() => selectTreatmentAndScroll(item.name)}
                            className="ca-btn inline-flex min-h-11 cursor-pointer items-center gap-2 bg-[#0B1F1B] px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#F7F4EC] hover:bg-[#9A4A20]"
                          >
                            <span>Avaliar este tratamento</span>
                            <ArrowUpRightIcon className="size-3.5" weight="bold" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          ACT III — ASYMMETRIC SPECIALIST SPREAD + INTERACTIVE REVIEW DECK
         ==================================================================== */}
      <section
        id="equipe"
        className="ca-reveal border-t border-[#0B1F1B]/20 bg-[#F7F4EC]/55 py-16 md:py-24"
      >
        <div className="mx-auto max-w-[1380px] px-5 md:pl-16 md:pr-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            {/* Left: Dra. Helena Sculptural Portrait */}
            <div className="lg:col-span-5">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#9A4A20]">
                02 · CORPO CLÍNICO REGISTRADO
              </span>
              <h2 className="ca-serif mt-3 text-[clamp(2.2rem,4.4vw,3.9rem)] font-normal leading-[0.96] tracking-[-0.02em] text-[#0B1F1B]">
                Quem cuida do seu sorriso.
              </h2>

              <div className="relative mt-7 overflow-hidden border border-[#0B1F1B]/20 bg-[#0B1F1B]">
                <img
                  src={CLINIC_DOCTORS[0].image}
                  alt={CLINIC_DOCTORS[0].name}
                  loading="lazy"
                  className="aspect-[4/4.6] w-full object-cover object-top"
                />
                <div className="bg-[#0B1F1B] p-5 text-[#F7F4EC]">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="ca-serif text-2xl font-normal">
                      {CLINIC_DOCTORS[0].name}
                    </h3>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#C89B6E]">
                      {CLINIC_DOCTORS[0].cro}
                    </span>
                  </div>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-[#CBE3DA]/80">
                    {CLINIC_DOCTORS[0].role}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#F7F4EC]/80">
                    {CLINIC_DOCTORS[0].bio}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Dr. Rafael Dossier + Interactive Patient Voices Deck */}
            <div className="flex flex-col gap-8 lg:col-span-7">
              <div className="grid grid-cols-1 gap-6 border-y border-[#0B1F1B]/25 py-7 sm:grid-cols-2">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#9A4A20]">
                    {CLINIC_DOCTORS[1].cro}
                  </span>
                  <h3 className="ca-serif mt-2 text-2xl font-normal text-[#0B1F1B]">
                    {CLINIC_DOCTORS[1].name}
                  </h3>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-[#0B1F1B]/65">
                    {CLINIC_DOCTORS[1].role}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#0B1F1B]/80">
                    {CLINIC_DOCTORS[1].bio}
                  </p>
                </div>

                <div className="border-t border-[#0B1F1B]/20 pt-5 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#9A4A20]">
                    PADRÃO ALVORADA
                  </span>
                  <ul className="mt-3 space-y-3 text-xs leading-relaxed text-[#0B1F1B]/85">
                    <li>01 / Escaneamento intraoral 3D — zero moldagem desconfortável.</li>
                    <li>02 / Anestesia computadorizada para conforto real na cadeira.</li>
                    <li>03 / Nota fiscal completa para pedido de reembolso no convênio.</li>
                  </ul>
                </div>
              </div>

              {/* Interactive Review Switcher (Kinetic wipe instead of 2 static boxes) */}
              <div className="border border-[#0B1F1B]/25 bg-[#CBE3DA] p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-[#0B1F1B]">
                    <span className="flex items-center gap-0.5 text-[#9A4A20]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <StarIcon key={i} className="size-3.5" weight="fill" />
                      ))}
                    </span>
                    <span>4,9 · 320+ avaliações (ilustrativo)</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] tracking-[0.16em] text-[#0B1F1B]/70">
                      0{reviewIdx + 1} / 0{CLINIC_REVIEWS.length}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setReviewIdx((i) => (i - 1 + CLINIC_REVIEWS.length) % CLINIC_REVIEWS.length)
                      }
                      aria-label="Avaliação anterior"
                      className="ca-btn flex size-11 cursor-pointer items-center justify-center border border-[#0B1F1B]/30 text-[#0B1F1B] hover:bg-[#0B1F1B] hover:text-[#F7F4EC]"
                    >
                      <ArrowLeftIcon className="size-4" weight="bold" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setReviewIdx((i) => (i + 1) % CLINIC_REVIEWS.length)}
                      aria-label="Próxima avaliação"
                      className="ca-btn flex size-11 cursor-pointer items-center justify-center border border-[#0B1F1B]/30 text-[#0B1F1B] hover:bg-[#0B1F1B] hover:text-[#F7F4EC]"
                    >
                      <ArrowRightIcon className="size-4" weight="bold" />
                    </button>
                  </div>
                </div>

                <blockquote
                  key={activeReview.id}
                  className="ca-wipe ca-serif mt-6 text-2xl font-normal leading-snug text-[#0B1F1B] sm:text-3xl"
                >
                  “{activeReview.quote}”
                </blockquote>

                <p className="mt-5 text-[10px] uppercase tracking-[0.18em] text-[#0B1F1B]/75">
                  {activeReview.author} · {activeReview.detail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          ACT IV — DEEP OBSIDIAN PRONTUÁRIO DE AVALIAÇÃO -> WHATSAPP
         ==================================================================== */}
      <section
        id="avaliacao"
        className="ca-reveal bg-[#0B1F1B] py-16 text-[#F7F4EC] md:py-24"
      >
        <div className="mx-auto max-w-[1380px] px-5 md:pl-16 md:pr-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left: Clinical Evaluation Promise */}
            <div className="lg:col-span-5">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#C89B6E]">
                03 · PRONTUÁRIO DE AVALIAÇÃO · {CLINIC_CRO_RT}
              </span>
              <h2 className="ca-serif mt-3 text-[clamp(2.3rem,4.6vw,4.1rem)] font-normal leading-[0.95] tracking-[-0.02em] text-[#F7F4EC]">
                Reserve sua avaliação pelo WhatsApp.
              </h2>
              <p className="mt-4 max-w-[40ch] text-xs leading-relaxed text-[#CBE3DA]/80">
                Selecione o interesse e o melhor turno. Nossa recepção recebe o resumo
                formatado e confirma o horário exato em até 15 minutos.
              </p>

              <div className="mt-8 space-y-3 border-t border-[#F7F4EC]/15 pt-6 text-[11px] text-[#CBE3DA]/85">
                <p>✓ Inclui escaneamento intraoral 3D e plano escrito</p>
                <p>✓ Valores transparentes apresentados antes de qualquer etapa</p>
                <p>✓ Estacionamento próprio gratuito no Setor Marista</p>
              </div>
            </div>

            {/* Right: Tactile 3-Step Clinical Form */}
            <div className="border border-[#F7F4EC]/18 bg-[#102924] p-6 sm:p-8 lg:col-span-7">
              <div className="space-y-6">
                {/* 1. Treatment */}
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-[#C89B6E]">
                    01 · INTERESSE PRINCIPAL
                  </span>
                  <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {CLINIC_TREATMENTS.map((t) => {
                      const active = selectedTreatment === t.name;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setSelectedTreatment(t.name)}
                          className={`ca-btn min-h-11 cursor-pointer border px-4 py-3 text-left text-[11px] transition ${
                            active
                              ? "border-[#F7F4EC] bg-[#F7F4EC] font-semibold text-[#0B1F1B]"
                              : "border-[#F7F4EC]/20 bg-transparent text-[#F7F4EC]/85 hover:border-[#CBE3DA]"
                          }`}
                        >
                          {t.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Shift + Attendance */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-[#C89B6E]">
                      02 · MELHOR TURNO
                    </span>
                    <div className="mt-2.5 grid grid-cols-3 gap-2">
                      {CLINIC_SHIFTS.map((s) => {
                        const active = selectedShift.id === s.id;
                        return (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => setSelectedShift(s)}
                            className={`ca-btn flex min-h-11 cursor-pointer flex-col items-center justify-center border px-2 py-2 text-center transition ${
                              active
                                ? "border-[#F7F4EC] bg-[#F7F4EC] text-[#0B1F1B]"
                                : "border-[#F7F4EC]/20 text-[#F7F4EC]/85 hover:border-[#CBE3DA]"
                            }`}
                          >
                            <span className="text-[10px] font-semibold uppercase tracking-[0.1em]">
                              {s.label}
                            </span>
                            <span className="text-[9px] opacity-75">{s.detail}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-[#C89B6E]">
                      03 · MODALIDADE
                    </span>
                    <div className="mt-2.5 grid grid-cols-2 gap-2">
                      {(
                        [
                          { id: "particular", label: "Particular" },
                          { id: "reembolso", label: "Reembolso" },
                        ] as const
                      ).map((opt) => {
                        const active = attendanceType === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setAttendanceType(opt.id)}
                            className={`ca-btn min-h-11 cursor-pointer border px-3 py-2 text-[10px] font-medium uppercase tracking-[0.14em] transition ${
                              active
                                ? "border-[#C89B6E] bg-[#C89B6E] text-[#0B1F1B]"
                                : "border-[#F7F4EC]/20 text-[#F7F4EC]/85 hover:border-[#C89B6E]"
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* 3. Name */}
                <div>
                  <label
                    htmlFor="ca-patient-name"
                    className="block text-[10px] uppercase tracking-[0.18em] text-[#C89B6E]"
                  >
                    04 · SEU NOME
                  </label>
                  <input
                    id="ca-patient-name"
                    type="text"
                    autoComplete="name"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Ex: Fernanda Oliveira"
                    className="mt-2 min-h-12 w-full border border-[#F7F4EC]/25 bg-[#0B1F1B] px-4 py-3 text-xs text-[#F7F4EC] placeholder:text-[#CBE3DA]/45 focus:border-[#C89B6E] focus:outline-none"
                  />
                </div>

                {/* Collapsible WhatsApp Preview (No internal scrollbar) */}
                <div>
                  <button
                    type="button"
                    onClick={() => setShowMsgPreview((v) => !v)}
                    className="inline-flex min-h-10 cursor-pointer items-center border-b border-[#CBE3DA]/40 pb-0.5 text-[10px] uppercase tracking-[0.16em] text-[#CBE3DA] hover:text-[#F7F4EC]"
                  >
                    {showMsgPreview ? "Ocultar prévia do WhatsApp" : "Ver mensagem do WhatsApp"}
                  </button>
                  {showMsgPreview && (
                    <pre className="mt-3 whitespace-pre-wrap border border-[#F7F4EC]/15 bg-[#0B1F1B] p-4 text-[11px] leading-relaxed text-[#CBE3DA]">
                      {whatsappText}
                    </pre>
                  )}
                </div>

                {/* Primary WhatsApp CTA */}
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ca-btn flex min-h-[56px] w-full items-center justify-center gap-3 bg-[#F7F4EC] px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0B1F1B] hover:bg-[#CBE3DA]"
                >
                  <WhatsappLogoIcon className="size-5 text-[#0B1F1B]" weight="fill" />
                  <span>Confirmar avaliação no WhatsApp</span>
                  <ArrowUpRightIcon className="size-4" weight="bold" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          ACT V — SETOR MARISTA ARCHITECTURAL MAP + FAQ (<details>)
         ==================================================================== */}
      <section
        id="duvidas"
        className="ca-reveal mx-auto max-w-[1380px] px-5 py-16 md:pl-16 md:pr-10 md:py-24"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Setor Marista Map */}
          <div className="lg:col-span-5">
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#9A4A20]">
              04 · LOCALIZAÇÃO
            </span>
            <h2 className="ca-serif mt-3 text-3xl font-normal text-[#0B1F1B] sm:text-4xl">
              Como chegar ao consultório.
            </h2>
            <p className="mt-2.5 text-xs leading-relaxed text-[#0B1F1B]/80">
              Av. Ricardo Paranhos, nº 940 — Setor Marista, Goiânia. Acesso rápido pela Av.
              85 vindo de Aparecida. Estacionamento próprio.
            </p>

            <div className="mt-5 overflow-hidden border border-[#0B1F1B]/25 bg-[#F7F4EC]">
              <svg
                viewBox="0 0 420 210"
                preserveAspectRatio="xMidYMid slice"
                role="img"
                aria-label="Mapa ilustrativo da Clínica Alvorada no Setor Marista, Goiânia"
                className="h-[200px] w-full"
              >
                <rect width="420" height="210" fill="#DFECE7" />
                <path d="M0 112 L420 98" stroke="#F7F4EC" strokeWidth="14" />
                <path d="M210 0 L226 210" stroke="#F7F4EC" strokeWidth="11" />
                <path d="M78 0 L90 210" stroke="#F7F4EC" strokeWidth="7" />
                <rect x="292" y="122" width="106" height="68" fill="#B1D4C8" />
                <text
                  x="345"
                  y="160"
                  textAnchor="middle"
                  fill="#0B1F1B"
                  fontSize="8.5"
                  letterSpacing="1.6"
                >
                  PARQUE AREIÃO
                </text>
                <text
                  x="96"
                  y="113"
                  textAnchor="middle"
                  fill="#0B1F1B"
                  fontSize="8"
                  opacity="0.7"
                >
                  AV. RICARDO PARANHOS
                </text>
                <text x="234" y="42" fill="#0B1F1B" fontSize="8" opacity="0.7">
                  AV. 85
                </text>
                <circle cx="216" cy="105" r="20" fill="#9A4A20" opacity="0.18" />
                <circle cx="216" cy="105" r="7" fill="#9A4A20" stroke="#F7F4EC" strokeWidth="2.5" />
                <rect x="148" y="66" width="136" height="24" fill="#0B1F1B" />
                <text
                  x="216"
                  y="81"
                  textAnchor="middle"
                  fill="#F7F4EC"
                  fontSize="9"
                  letterSpacing="1.4"
                >
                  CLÍNICA ALVORADA
                </text>
              </svg>
            </div>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Av+Ricardo+Paranhos+Setor+Marista+Goiania"
                target="_blank"
                rel="noopener noreferrer"
                className="ca-btn inline-flex min-h-11 items-center gap-2 bg-[#0B1F1B] px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#F7F4EC] hover:bg-[#9A4A20]"
              >
                <MapPinIcon className="size-3.5" weight="bold" />
                <span>Google Maps</span>
                <ArrowUpRightIcon className="size-3.5" weight="bold" />
              </a>
              <a
                href="https://waze.com/ul?q=Av%20Ricardo%20Paranhos%20Setor%20Marista%20Goiania"
                target="_blank"
                rel="noopener noreferrer"
                className="ca-btn inline-flex min-h-11 items-center gap-2 border border-[#0B1F1B]/35 px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#0B1F1B] hover:border-[#0B1F1B] hover:bg-[#F7F4EC]"
              >
                <NavigationArrowIcon className="size-3.5" weight="bold" />
                <span>Abrir no Waze</span>
              </a>
            </div>
          </div>

          {/* Right: Hairline FAQ */}
          <div className="lg:col-span-7">
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#9A4A20]">
              05 · PERGUNTAS FREQUENTES
            </span>
            <h2 className="ca-serif mt-3 text-3xl font-normal text-[#0B1F1B] sm:text-4xl">
              Dor, valores e convênio.
            </h2>

            <div className="mt-6 border-t border-[#0B1F1B]/30">
              {CLINIC_FAQ.map((faq) => (
                <details
                  key={faq.id}
                  className="ca-faq border-b border-[#0B1F1B]/30 py-4"
                >
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-left text-xs font-medium text-[#0B1F1B] sm:text-[13px]">
                    <span>{faq.question}</span>
                    <CaretDownIcon
                      className="ca-faq-chevron size-4 shrink-0 text-[#9A4A20]"
                      weight="bold"
                    />
                  </summary>
                  <p className="mt-3 pr-6 text-xs leading-relaxed text-[#0B1F1B]/80">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          COLOPHON FOOTER
         ==================================================================== */}
      <footer className="border-t border-[#0B1F1B]/25 bg-[#0B1F1B] py-8 text-[#CBE3DA]">
        <div className="mx-auto flex max-w-[1380px] flex-col gap-3 px-5 sm:flex-row sm:items-center sm:justify-between md:pl-16 md:pr-10">
          <div>
            <span className="ca-serif text-lg text-[#F7F4EC]">Clínica Alvorada</span>
            <span className="ml-3 text-[10px] uppercase tracking-[0.16em] text-[#C89B6E]">
              {CLINIC_CRO_RT}
            </span>
          </div>
          <p className="text-[10px] uppercase tracking-[0.14em] text-[#CBE3DA]/70">
            Seg a Sex 08h–19h · Sáb 08h–12h · Setor Marista, Goiânia
          </p>
        </div>
        <div className="mx-auto mt-3 max-w-[1380px] px-5 md:pl-16 md:pr-10">
          <p className="text-[10px] text-[#CBE3DA]/55">
            Conteúdo demonstrativo — registros CRO, simulações Antes/Depois e avaliações
            ilustrativos criados para demonstração de agendamento de clínica no WhatsApp.
          </p>
        </div>
      </footer>
    </div>
  );
}
