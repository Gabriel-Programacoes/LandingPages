"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  CaretDownIcon,
  CheckIcon,
  MapPinIcon,
  ShieldCheckIcon,
  StarIcon,
  WhatsappLogoIcon,
} from "@phosphor-icons/react";
import MiniHubMenu from "@/components/MiniHubMenu";
import {
  CLIENT_REVIEWS,
  DEMO_MARCENARIA_WHATSAPP,
  MARCENARIA_FAQ,
  MDF_SWATCHES,
  ROOM_SPECS,
  WORK_STEPS,
  buildMarcenariaWhatsAppText,
  estimateProject,
  formatCurrencyInt,
  type FinishLineId,
  type MdfId,
  type RoomId,
} from "./marcenariaData";

const JOINERY_DETAILS = [
  {
    id: "d1",
    code: "01 · ACABAMENTO",
    title: "Puxador cava 45° & encaixe preciso",
    detail: "Portas fresadas na própria chapa sem puxadores aparentes, mantendo linhas limpas na cozinha e no closet.",
    cropPosition: "object-[22%_75%]",
    room: "cozinha" as RoomId,
    meters: 5.2,
    mdf: "freijo" as MdfId,
    line: "alto-padrao" as FinishLineId,
  },
  {
    id: "d2",
    code: "02 · ILUMINAÇÃO",
    title: "Fita LED 3000K embutida na usinagem",
    detail: "Perfil de alumínio embutido direto no MDF sob os aéreos e dentro dos nichos, sem fio aparente.",
    cropPosition: "object-[58%_46%]",
    room: "closet" as RoomId,
    meters: 4.5,
    mdf: "nogueira" as MdfId,
    line: "alto-padrao" as FinishLineId,
  },
  {
    id: "d3",
    code: "03 · DURABILIDADE",
    title: "MDF Ultra & colagem de borda PUR",
    detail: "Vedação resistente à umidade e calor para cozinhas e banheiros durarem anos sem estufar.",
    cropPosition: "object-[78%_30%]",
    room: "banheiro" as RoomId,
    meters: 1.8,
    mdf: "offwhite" as MdfId,
    line: "essencial" as FinishLineId,
  },
];

const COVERAGE_ZONES = [
  {
    id: "aparecida",
    name: "Aparecida de Goiânia",
    short: "Aparecida",
    x: 280,
    y: 205,
    visitFee: "Medição a laser gratuita",
    eta: "Visita em até 24h",
    note: "Sede da marcenaria e fábrica CNC · Garavelo, Parque Amazônia e região.",
  },
  {
    id: "goiania",
    name: "Goiânia",
    short: "Goiânia",
    x: 255,
    y: 105,
    visitFee: "Medição a laser gratuita",
    eta: "Visita em até 48h",
    note: "Atendimento diário no Setor Bueno, Marista, Jardim Goiás, Oeste e Sul.",
  },
  {
    id: "canedo",
    name: "Senador Canedo",
    short: "Sen. Canedo",
    x: 445,
    y: 142,
    visitFee: "Medição gratuita acima de 3m",
    eta: "Visita agendada (ter/qui)",
    note: "Condomínios horizontais e residências na região leste.",
  },
  {
    id: "trindade",
    name: "Trindade",
    short: "Trindade",
    x: 105,
    y: 118,
    visitFee: "Medição gratuita acima de 3m",
    eta: "Visita agendada (qua/sex)",
    note: "Cobertura completa para casas e apartamentos na região oeste.",
  },
] as const;

export default function OficinaFreijoLanding() {
  const [roomId, setRoomId] = useState<RoomId>("cozinha");
  const [meters, setMeters] = useState<number>(ROOM_SPECS[0].defaultMeters);
  const [mdfId, setMdfId] = useState<MdfId>("freijo");
  const [line, setLine] = useState<FinishLineId>("alto-padrao");
  const [clientName, setClientName] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [hasBlueprint, setHasBlueprint] = useState(false);
  const [showMsgPreview, setShowMsgPreview] = useState(false);
  const [activeZoneId, setActiveZoneId] = useState<(typeof COVERAGE_ZONES)[number]["id"]>("goiania");

  const activeZone =
    COVERAGE_ZONES.find((z) => z.id === activeZoneId) ?? COVERAGE_ZONES[0];

  const room = useMemo(
    () => ROOM_SPECS.find((r) => r.id === roomId) ?? ROOM_SPECS[0],
    [roomId]
  );

  const mdf = useMemo(
    () => MDF_SWATCHES.find((m) => m.id === mdfId) ?? MDF_SWATCHES[0],
    [mdfId]
  );

  const estimate = useMemo(
    () => estimateProject(room, meters, mdf, line),
    [room, meters, mdf, line]
  );

  const whatsappText = useMemo(
    () =>
      buildMarcenariaWhatsAppText({
        room,
        meters,
        mdf,
        line,
        minPrice: estimate.minPrice,
        maxPrice: estimate.maxPrice,
        clientName,
        neighborhood,
        hasBlueprint,
      }),
    [room, meters, mdf, line, estimate, clientName, neighborhood, hasBlueprint]
  );

  const whatsappHref = useMemo(
    () => `https://wa.me/${DEMO_MARCENARIA_WHATSAPP}?text=${encodeURIComponent(whatsappText)}`,
    [whatsappText]
  );

  const handleRoomSelect = (nextRoom: RoomId) => {
    const spec = ROOM_SPECS.find((r) => r.id === nextRoom) ?? ROOM_SPECS[0];
    setRoomId(spec.id);
    setMeters(spec.defaultMeters);
  };

  const applyPresetAndScroll = (
    nextRoom: RoomId,
    nextMeters: number,
    nextMdf: MdfId,
    nextLine: FinishLineId
  ) => {
    setRoomId(nextRoom);
    setMeters(nextMeters);
    setMdfId(nextMdf);
    setLine(nextLine);
    document.getElementById("simulador")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="of-root relative min-h-[100dvh] w-full overflow-x-hidden">
      <MiniHubMenu />

      {/* ====================================================================
          ACT I — FULL-BLEED ARCHITECTURAL COVER (100dvh · Casa Vogue Soul)
          Real Freijó kitchen photography + monumental Antonio display + live quick CTA
         ==================================================================== */}
      <section className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#14110F]">
        <img
          src="/assets/freijo/cozinha-freijo.jpg"
          alt="Cozinha sob medida em madeira Freijó natural e Off-White fosco — Oficina Freijó"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#14110F]/75 via-[#14110F]/22 to-[#14110F]/92"
        />

        {/* Architectural Masthead */}
        <header className="relative z-10 mx-auto w-full max-w-[1380px] px-5 pt-6 md:pl-16 md:pr-10 md:pt-8">
          <div className="flex items-center justify-between gap-4 border-b border-[#EFE9DE]/25 pb-3.5 text-[#EFE9DE]">
            <span className="of-mono text-[10px] uppercase tracking-[0.2em] opacity-90">
              Goiânia &amp; Aparecida · Marcenaria Autoral
            </span>
            <div className="flex items-center gap-5">
              <a
                href="#obra"
                className="of-mono hidden text-[10px] uppercase tracking-[0.2em] opacity-80 transition hover:opacity-100 sm:inline"
              >
                Acabamento
              </a>
              <a
                href="#processo"
                className="of-mono hidden text-[10px] uppercase tracking-[0.2em] opacity-80 transition hover:opacity-100 md:inline"
              >
                Processo
              </a>
              <a
                href="#simulador"
                className="of-btn of-mono inline-flex min-h-11 items-center rounded-full bg-[#EFE9DE] px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#14110F] hover:bg-[#E2A96C]"
              >
                Simular valor
              </a>
            </div>
          </div>

          <div className="mt-5 flex flex-col items-center text-center">
            <h1 className="of-display text-[clamp(3.6rem,13vw,10.5rem)] font-bold leading-[0.84] text-[#EFE9DE] drop-shadow-[0_16px_42px_rgba(0,0,0,0.45)]">
              OFICINA FREIJÓ
            </h1>
            <p className="of-serif mt-3 text-lg italic text-[#EFE9DE]/90 sm:text-2xl">
              Cozinhas, closets e painéis sob medida com estimativa na hora.
            </p>
          </div>
        </header>

        {/* Bottom Cover Focal Strip (Mobile-First 9:16 Thumb Zone) */}
        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 pb-7 md:pl-16 md:pr-10 md:pb-10">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            {/* Live Spec Preview */}
            <div className="text-[#EFE9DE]">
              <span className="of-mono block text-[10px] uppercase tracking-[0.2em] text-[#E2A96C]">
                {room.label} · {meters.toFixed(1).replace(".", ",")}M · {mdf.name}
              </span>
              <p className="of-mono mt-1 text-2xl font-semibold sm:text-3xl">
                {formatCurrencyInt(estimate.minPrice)} – {formatCurrencyInt(estimate.maxPrice)}
              </p>
              <p className="of-mono mt-1 text-[10px] uppercase tracking-[0.14em] opacity-75">
                Entrega em {estimate.daysMin}–{estimate.daysMax} dias úteis · 5 anos de garantia
              </p>
            </div>

            {/* Single Dominant Primary CTA */}
            <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:min-w-[360px]">
              <a
                href="#simulador"
                className="of-btn of-mono flex min-h-[54px] w-full items-center justify-between rounded-full bg-[#E2A96C] px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#14110F] shadow-[0_14px_30px_-10px_rgba(0,0,0,0.65)] hover:brightness-105"
              >
                <span>Montar meu orçamento agora</span>
                <ArrowDownIcon className="size-4" weight="bold" />
              </a>
              <p className="of-mono text-center text-[10px] tracking-[0.08em] text-[#EFE9DE]/80 sm:text-left sm:pl-2">
                Sem cadastro · Estimativa transparente em 30 segundos
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          ACT II — A MESA DE CORTE (Full-Bleed Dark Smoked Walnut Drafting Table)
          Zero white SaaS cards — raw walnut table, giant caliper meter readout,
          tactile MDF wood slabs & direct WhatsApp cut-list ticket!
         ==================================================================== */}
      <section
        id="simulador"
        className="border-t border-[#EFE9DE]/12 bg-[#14110F] px-5 py-16 text-[#EFE9DE] md:pl-16 md:pr-10 md:py-24"
      >
        <div className="mx-auto max-w-[1380px]">
          <div className="flex flex-col justify-between gap-4 border-b border-[#EFE9DE]/15 pb-6 md:flex-row md:items-end">
            <div>
              <span className="of-mono text-[10px] uppercase tracking-[0.2em] text-[#E2A96C]">
                Prancheta interativa · 01 a 03
              </span>
              <h2 className="of-display mt-2 text-[clamp(2.5rem,6vw,4.8rem)] font-bold leading-[0.88] text-[#EFE9DE]">
                SIMULE SEU PROJETO
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#EFE9DE]/75">
              Ajuste o ambiente, deslize a metragem na régua e toque na chapa de MDF para
              ver a faixa real de investimento antes de chamar no WhatsApp.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* LEFT 7 COLS: OPEN DRAFTING CONTROLS */}
            <div className="space-y-10 lg:col-span-7">
              {/* 01 · AMBIENTE */}
              <div>
                <span className="of-mono block text-[10px] uppercase tracking-[0.18em] text-[#E2A96C]">
                  01 · Escolha o ambiente
                </span>
                <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                  {ROOM_SPECS.map((r) => {
                    const active = r.id === room.id;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => handleRoomSelect(r.id)}
                        className={`of-btn of-mono min-h-12 cursor-pointer rounded-full border px-3 py-2.5 text-[11px] font-medium uppercase tracking-[0.08em] transition ${
                          r.id === "completo" ? "col-span-2 sm:col-span-1" : ""
                        } ${
                          active
                            ? "border-[#E2A96C] bg-[#E2A96C] font-semibold text-[#14110F]"
                            : "border-[#EFE9DE]/20 bg-[#1E1916] text-[#EFE9DE]/85 hover:border-[#E2A96C]/60"
                        }`}
                      >
                        {r.shortLabel}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-3 text-xs text-[#EFE9DE]/65">{room.description}</p>
              </div>

              {/* 02 · MONUMENTAL BRASS CALIPER RULER */}
              <div className="border-t border-[#EFE9DE]/12 pt-8">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <label
                      htmlFor="of-caliper-input"
                      className="of-mono block text-[10px] uppercase tracking-[0.18em] text-[#E2A96C]"
                    >
                      02 · Metragem linear aproximada
                    </label>
                    <p className="mt-1 text-xs text-[#EFE9DE]/65">
                      Deslize a régua — depois medimos a laser no local.
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="of-display text-[clamp(3.2rem,9vw,5.5rem)] font-bold leading-none text-[#EFE9DE]">
                      {meters.toFixed(1).replace(".", ",")}
                    </span>
                    <span className="of-mono ml-1.5 text-sm uppercase text-[#E2A96C]">m</span>
                  </div>
                </div>

                <div className="mt-5 rounded-3xl border border-[#EFE9DE]/12 bg-[#1E1916] px-5 pb-4 pt-6">
                  <input
                    id="of-caliper-input"
                    type="range"
                    min={room.minMeters}
                    max={room.maxMeters}
                    step={0.5}
                    value={meters}
                    onChange={(e) => setMeters(parseFloat(e.target.value))}
                    className="of-caliper-range"
                  />
                  <div className="of-brass-ruler mt-3 h-5 w-full" aria-hidden="true" />
                  <div className="of-mono mt-2 flex justify-between text-[10px] uppercase text-[#EFE9DE]/55">
                    <span>{room.minMeters.toFixed(1).replace(".", ",")}m</span>
                    <span>{((room.minMeters + room.maxMeters) / 2).toFixed(1).replace(".", ",")}m</span>
                    <span>{room.maxMeters.toFixed(1).replace(".", ",")}m</span>
                  </div>
                </div>
              </div>

              {/* 03 · TACTILE MDF WOOD SLABS + HARDWARE LINE */}
              <div className="border-t border-[#EFE9DE]/12 pt-8">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="of-mono text-[10px] uppercase tracking-[0.18em] text-[#E2A96C]">
                    03 · Toque na chapa de MDF
                  </span>
                  <span className="of-serif text-base italic text-[#EFE9DE]">
                    {mdf.name}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {MDF_SWATCHES.map((sw) => {
                    const active = sw.id === mdf.id;
                    const isLightSlab = sw.id === "offwhite";
                    return (
                      <button
                        key={sw.id}
                        type="button"
                        onClick={() => setMdfId(sw.id)}
                        className={`of-wood-slab flex h-28 cursor-pointer flex-col justify-between rounded-2xl p-3.5 text-left ${
                          active
                            ? "ring-2 ring-[#E2A96C] ring-offset-2 ring-offset-[#14110F]"
                            : "opacity-85 hover:opacity-100"
                        }`}
                        style={{ backgroundColor: sw.accentHex }}
                      >
                        <div className="relative z-10 flex items-center justify-between">
                          <span
                            className={`of-mono text-[9px] uppercase tracking-[0.14em] ${
                              isLightSlab ? "text-[#14110F]/70" : "text-[#EFE9DE]/80"
                            }`}
                          >
                            18MM
                          </span>
                          {active && (
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#14110F] text-[#E2A96C]">
                              <CheckIcon className="size-3" weight="bold" />
                            </span>
                          )}
                        </div>
                        <div className="relative z-10">
                          <span
                            className={`block text-xs font-bold leading-tight ${
                              isLightSlab ? "text-[#14110F]" : "text-[#EFE9DE]"
                            }`}
                          >
                            {sw.name}
                          </span>
                          <span
                            className={`block text-[10px] ${
                              isLightSlab ? "text-[#14110F]/70" : "text-[#EFE9DE]/75"
                            }`}
                          >
                            {sw.tone}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Hardware Tier Toggle */}
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setLine("essencial")}
                    className={`of-btn min-h-[76px] cursor-pointer rounded-2xl border p-4 text-left transition ${
                      line === "essencial"
                        ? "border-[#E2A96C] bg-[#EFE9DE] text-[#14110F]"
                        : "border-[#EFE9DE]/15 bg-[#1E1916] text-[#EFE9DE]/85 hover:border-[#EFE9DE]/40"
                    }`}
                  >
                    <span className="of-mono block text-[11px] font-semibold uppercase tracking-[0.12em]">
                      Linha Essencial
                    </span>
                    <span className="mt-1 block text-xs opacity-80">
                      MDF 15/18mm com corrediças telescópicas e dobradiças reforçadas.
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setLine("alto-padrao")}
                    className={`of-btn min-h-[76px] cursor-pointer rounded-2xl border p-4 text-left transition ${
                      line === "alto-padrao"
                        ? "border-[#E2A96C] bg-[#EFE9DE] text-[#14110F]"
                        : "border-[#EFE9DE]/15 bg-[#1E1916] text-[#EFE9DE]/85 hover:border-[#EFE9DE]/40"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="of-mono text-[11px] font-semibold uppercase tracking-[0.12em]">
                        Linha Alto Padrão
                      </span>
                      <span className="of-mono rounded-full bg-[#8C5835] px-2.5 py-0.5 text-[9px] font-semibold uppercase text-[#EFE9DE]">
                        Mais escolhida
                      </span>
                    </div>
                    <span className="mt-1 block text-xs opacity-80">
                      Amortecimento suave, fita LED 3000K embutida e puxador cava.
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT 5 COLS: ARCHITECTURAL SPEC TICKET & WHATSAPP HANDOFF */}
            <aside className="lg:sticky lg:top-8 lg:col-span-5">
              <div className="rounded-[32px] bg-[#EFE9DE] p-6 text-[#14110F] shadow-[0_32px_72px_-20px_rgba(0,0,0,0.65)] sm:p-7">
                <div className="flex items-baseline justify-between border-b border-[#14110F]/15 pb-4">
                  <span className="of-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8C5835]">
                    Ficha de pré-orçamento
                  </span>
                  <span className="of-mono text-[11px] uppercase text-[#14110F]/65">
                    {room.shortLabel} · {meters.toFixed(1).replace(".", ",")}m
                  </span>
                </div>

                {/* Spec Summary Lines */}
                <dl className="mt-4 space-y-2 border-b border-dashed border-[#14110F]/20 pb-4 text-xs">
                  <div className="flex justify-between gap-2">
                    <dt className="of-mono uppercase text-[#14110F]/60">Ambiente</dt>
                    <dd className="font-semibold text-[#14110F]">{room.label}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="of-mono uppercase text-[#14110F]/60">Chapa MDF</dt>
                    <dd className="flex items-center gap-2 font-semibold text-[#14110F]">
                      <span
                        className="h-3 w-3 rounded-full border border-[#14110F]/25"
                        style={{ backgroundColor: mdf.accentHex }}
                      />
                      {mdf.name}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="of-mono uppercase text-[#14110F]/60">Ferragens</dt>
                    <dd className="font-semibold text-[#14110F]">
                      {line === "alto-padrao" ? "Alto Padrão + LED" : "Linha Essencial"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="of-mono uppercase text-[#14110F]/60">Prazo médio</dt>
                    <dd className="font-semibold text-[#14110F]">
                      {estimate.daysMin} a {estimate.daysMax} dias úteis
                    </dd>
                  </div>
                </dl>

                {/* Oversized Transparent Price Estimate */}
                <div className="mt-4">
                  <span className="of-mono block text-[10px] uppercase tracking-[0.14em] text-[#14110F]/65">
                    Estimativa de investimento
                  </span>
                  <p className="of-display mt-1 text-4xl font-bold tracking-tight text-[#14110F] sm:text-[2.65rem]">
                    {formatCurrencyInt(estimate.minPrice)} – {formatCurrencyInt(estimate.maxPrice)}
                  </p>
                </div>

                {/* Lightweight Inputs with Visible Labels */}
                <div className="mt-5 space-y-3">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="of-client-name"
                        className="of-mono block text-[10px] uppercase tracking-[0.12em] text-[#14110F]/70"
                      >
                        Seu nome
                      </label>
                      <input
                        id="of-client-name"
                        type="text"
                        autoComplete="name"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Ex: Marcelo"
                        className="mt-1 min-h-11 w-full rounded-2xl border border-[#14110F]/18 bg-[#F7F3EC] px-3.5 py-2 text-sm text-[#14110F] placeholder:text-[#14110F]/40 focus:border-[#8C5835] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="of-neighborhood"
                        className="of-mono block text-[10px] uppercase tracking-[0.12em] text-[#14110F]/70"
                      >
                        Bairro / Cidade
                      </label>
                      <input
                        id="of-neighborhood"
                        type="text"
                        value={neighborhood}
                        onChange={(e) => setNeighborhood(e.target.value)}
                        placeholder="Ex: Setor Bueno"
                        className="mt-1 min-h-11 w-full rounded-2xl border border-[#14110F]/18 bg-[#F7F3EC] px-3.5 py-2 text-sm text-[#14110F] placeholder:text-[#14110F]/40 focus:border-[#8C5835] focus:outline-none"
                      />
                    </div>
                  </div>

                  <label className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-2xl border border-[#14110F]/12 bg-[#F7F3EC] px-3.5 py-2 text-xs text-[#14110F]/85">
                    <input
                      type="checkbox"
                      checked={hasBlueprint}
                      onChange={(e) => setHasBlueprint(e.target.checked)}
                      className="h-4 w-4 accent-[#3B4F40]"
                    />
                    <span>Já tenho planta ou fotos do espaço para enviar</span>
                  </label>

                  <div>
                    <button
                      type="button"
                      onClick={() => setShowMsgPreview((v) => !v)}
                      className="of-mono cursor-pointer text-[10px] uppercase tracking-[0.12em] text-[#8C5835] underline underline-offset-4 hover:text-[#14110F]"
                    >
                      {showMsgPreview ? "Ocultar mensagem pronta" : "Ver mensagem do WhatsApp"}
                    </button>
                    {showMsgPreview && (
                      <pre className="of-mono mt-2 whitespace-pre-wrap break-words rounded-2xl bg-[#14110F] p-3.5 text-[11px] leading-relaxed text-[#EFE9DE]">
                        {whatsappText}
                      </pre>
                    )}
                  </div>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="of-btn of-mono flex min-h-[54px] w-full items-center justify-center gap-2 rounded-full bg-[#3B4F40] px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#EFE9DE] shadow-lg hover:brightness-110"
                  >
                    <WhatsappLogoIcon className="size-4" weight="fill" />
                    <span>Enviar orçamento no WhatsApp</span>
                    <ArrowUpRightIcon className="size-4" weight="bold" />
                  </a>
                  <p className="of-mono text-center text-[10px] text-[#14110F]/65">
                    Estimativa gratuita · Medição técnica a laser sem compromisso
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ====================================================================
          ACT III — EDITORIAL JOINERY SPREAD (Warm Plaster #EFE9DE)
          Real photography + rotated vertical dimension rail + macro details
         ==================================================================== */}
      <section
        id="obra"
        className="bg-[#EFE9DE] px-5 py-16 text-[#14110F] md:pl-16 md:pr-10 md:py-24"
      >
        <div className="mx-auto max-w-[1380px]">
          <div className="flex flex-col justify-between gap-4 border-b border-[#14110F]/15 pb-6 md:flex-row md:items-end">
            <div>
              <span className="of-mono text-[10px] uppercase tracking-[0.18em] text-[#8C5835]">
                Padrão de oficina · Detalhes que diferenciam
              </span>
              <h2 className="of-display mt-2 text-[clamp(2.5rem,6vw,4.8rem)] font-bold leading-[0.88] text-[#14110F]">
                ACABAMENTO DE PERTO
              </h2>
            </div>
            <p className="of-serif max-w-md text-lg italic text-[#14110F]/80">
              “A diferença entre móvel que dura 2 anos e móvel que dura 15 está no que você
              toca todos os dias.”
            </p>
          </div>

          {/* Featured Full-Width Architectural Spread with Vertical Rotated Spec Rail */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="flex overflow-hidden rounded-[28px] bg-[#14110F] lg:col-span-7">
              <div className="flex w-11 shrink-0 items-center justify-center border-r border-[#EFE9DE]/15 py-5">
                <span className="of-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#E2A96C] [writing-mode:vertical-rl] rotate-180">
                  5,20M · FREIJÓ NATURAL · SETOR BUENO · 34 DIAS
                </span>
              </div>
              <div className="relative flex-1">
                <img
                  src="/assets/freijo/cozinha-freijo.jpg"
                  alt="Cozinha executada em Freijó natural com iluminação embutida"
                  loading="lazy"
                  decoding="async"
                  className="h-full min-h-[280px] w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14110F]/90 via-[#14110F]/40 to-transparent p-5 sm:p-7">
                  <p className="of-serif text-2xl italic text-[#EFE9DE] sm:text-3xl">
                    Cozinha Freijó &amp; Off-White Fosco
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <span className="of-mono text-[10px] uppercase tracking-[0.14em] text-[#E2A96C]">
                      Linha Alto Padrão · LED 3000K · Puxador Cava
                    </span>
                    <button
                      type="button"
                      onClick={() => applyPresetAndScroll("cozinha", 5.2, "freijo", "alto-padrao")}
                      className="of-btn of-mono min-h-11 cursor-pointer rounded-full bg-[#EFE9DE] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#14110F] hover:bg-[#E2A96C]"
                    >
                      Simular este padrão ↗
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Macro Joinery Detail Plates */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              {JOINERY_DETAILS.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-12 items-center gap-4 overflow-hidden rounded-[24px] border border-[#14110F]/12 bg-[#F7F3EC] p-3"
                >
                  <div className="col-span-4 aspect-square overflow-hidden rounded-2xl">
                    <img
                      src="/assets/freijo/cozinha-freijo.jpg"
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className={`h-full w-full scale-125 object-cover ${item.cropPosition}`}
                    />
                  </div>
                  <div className="col-span-8 pr-2">
                    <span className="of-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8C5835]">
                      {item.code}
                    </span>
                    <h3 className="of-serif mt-0.5 text-lg font-medium leading-snug text-[#14110F]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#14110F]/75">
                      {item.detail}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        applyPresetAndScroll(item.room, item.meters, item.mdf, item.line)
                      }
                      className="of-mono mt-2 inline-flex cursor-pointer items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#3B4F40] underline underline-offset-4 hover:text-[#8C5835]"
                    >
                      Simular ambiente
                      <ArrowUpRightIcon className="size-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ====================================================================
              ACT IV — PROCESSO EM 4 ETAPAS + ÁREA ATENDIDA (Monumental Numerals)
             ==================================================================== */}
          <div id="processo" className="mt-20 border-t border-[#14110F]/15 pt-14">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <h2 className="of-display text-[clamp(2.4rem,5.5vw,4.4rem)] font-bold leading-[0.88] text-[#14110F]">
                DA MEDIÇÃO À MONTAGEM
              </h2>
              <span className="of-mono inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#3B4F40]">
                <ShieldCheckIcon className="size-4" weight="bold" />
                <span>5 anos de garantia em estrutura e ferragens</span>
              </span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {WORK_STEPS.map((s) => (
                <div key={s.step} className="border-t border-[#14110F]/20 pt-5">
                  <span className="of-display text-5xl font-bold leading-none text-[#8C5835]/80">
                    {s.step}
                  </span>
                  <h3 className="of-serif mt-3 text-2xl font-medium text-[#14110F]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#14110F]/75">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Interactive Architectural Coverage Map (Grande Goiânia) */}
            <div className="mt-10 grid grid-cols-1 gap-6 overflow-hidden rounded-[32px] bg-[#14110F] p-5 text-[#EFE9DE] sm:p-7 lg:grid-cols-12 lg:items-center">
              {/* Left: Interactive SVG Map of Grande Goiânia */}
              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-[24px] border border-[#EFE9DE]/12 bg-[#1A1613]">
                  <svg
                    viewBox="0 0 560 270"
                    preserveAspectRatio="xMidYMid meet"
                    className="h-56 w-full sm:h-64"
                    aria-label="Mapa interativo da área atendida pela Oficina Freijó na Grande Goiânia"
                  >
                    <defs>
                      <pattern id="ofMapGrid" width="28" height="28" patternUnits="userSpaceOnUse">
                        <path
                          d="M 28 0 L 0 0 0 28"
                          fill="none"
                          stroke="#EFE9DE"
                          strokeOpacity="0.045"
                          strokeWidth="1"
                        />
                      </pattern>
                    </defs>
                    <rect width="560" height="270" fill="url(#ofMapGrid)" />

                    {/* Major regional highways (BR-153, GO-060, GO-020) */}
                    <path
                      d="M320,0 Q290,120 272,270"
                      stroke="#EFE9DE"
                      strokeOpacity="0.14"
                      strokeWidth="6"
                      fill="none"
                    />
                    <path
                      d="M0,122 Q160,112 255,105 Q360,120 560,152"
                      stroke="#EFE9DE"
                      strokeOpacity="0.12"
                      strokeWidth="5"
                      fill="none"
                    />
                    <path
                      d="M175,270 Q220,175 255,105"
                      stroke="#EFE9DE"
                      strokeOpacity="0.10"
                      strokeWidth="4"
                      fill="none"
                    />

                    {/* Coverage radius ring centered on Aparecida / Goiânia */}
                    <circle
                      cx="275"
                      cy="160"
                      r="118"
                      fill="#E2A96C"
                      fillOpacity="0.05"
                      stroke="#E2A96C"
                      strokeOpacity="0.22"
                      strokeDasharray="4 5"
                    />

                    {/* Dynamic route arc from factory (Aparecida) to selected city */}
                    {activeZone.id !== "aparecida" && (
                      <path
                        d={`M 280 205 Q ${(280 + activeZone.x) / 2} ${Math.min(205, activeZone.y) - 32} ${activeZone.x} ${activeZone.y}`}
                        fill="none"
                        stroke="#E2A96C"
                        strokeWidth="2.2"
                        strokeDasharray="6 4"
                      />
                    )}

                    {/* Clickable City Pins */}
                    {COVERAGE_ZONES.map((z) => {
                      const active = z.id === activeZone.id;
                      const isHub = z.id === "aparecida";
                      return (
                        <g
                          key={z.id}
                          onClick={() => setActiveZoneId(z.id)}
                          className="cursor-pointer"
                          role="button"
                          tabIndex={0}
                          aria-label={`Ver atendimento em ${z.name}`}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setActiveZoneId(z.id);
                            }
                          }}
                        >
                          {active && (
                            <circle
                              cx={z.x}
                              cy={z.y}
                              r="22"
                              fill="#E2A96C"
                              fillOpacity="0.22"
                            />
                          )}
                          <circle
                            cx={z.x}
                            cy={z.y}
                            r={active ? 8 : isHub ? 7 : 6}
                            fill={active ? "#E2A96C" : isHub ? "#EFE9DE" : "#8C5835"}
                            stroke="#14110F"
                            strokeWidth="2.5"
                          />
                          <rect
                            x={z.x - 46}
                            y={z.y - 31}
                            width="92"
                            height="19"
                            rx="9.5"
                            fill={active ? "#E2A96C" : "#241E1A"}
                            stroke="#EFE9DE"
                            strokeOpacity={active ? "0" : "0.18"}
                          />
                          <text
                            x={z.x}
                            y={z.y - 18.5}
                            textAnchor="middle"
                            fill={active ? "#14110F" : "#EFE9DE"}
                            fontSize="9"
                            fontFamily="monospace"
                            fontWeight="700"
                            letterSpacing="0.8"
                          >
                            {z.short.toUpperCase()}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>

              {/* Right: City Switcher + Live Technical Visit Info */}
              <div className="flex flex-col justify-between gap-5 lg:col-span-5">
                <div>
                  <span className="of-mono text-[10px] uppercase tracking-[0.18em] text-[#E2A96C]">
                    Área atendida · Toque na cidade
                  </span>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {COVERAGE_ZONES.map((z) => {
                      const active = z.id === activeZone.id;
                      return (
                        <button
                          key={z.id}
                          type="button"
                          onClick={() => setActiveZoneId(z.id)}
                          className={`of-btn of-mono min-h-11 cursor-pointer rounded-full px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.1em] transition ${
                            active
                              ? "bg-[#E2A96C] font-semibold text-[#14110F]"
                              : "border border-[#EFE9DE]/20 bg-[#1E1916] text-[#EFE9DE]/80 hover:border-[#E2A96C]/60"
                          }`}
                        >
                          {z.short}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5 border-t border-[#EFE9DE]/15 pt-4">
                    <h3 className="of-serif text-2xl font-medium italic text-[#EFE9DE]">
                      {activeZone.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#EFE9DE]/75">
                      {activeZone.note}
                    </p>
                    <div className="of-mono mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[10px] uppercase tracking-[0.12em] text-[#E2A96C]">
                      <span>{activeZone.visitFee}</span>
                      <span>· {activeZone.eta}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setNeighborhood(activeZone.name);
                      document.getElementById("simulador")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="of-btn of-mono inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[#3B4F40] px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#EFE9DE] hover:brightness-110"
                  >
                    <span>Simular para {activeZone.short}</span>
                    <ArrowUpRightIcon className="size-3.5" weight="bold" />
                  </button>
                  <a
                    href="https://maps.google.com/?q=Aparecida+de+Goiania+GO"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="of-btn of-mono inline-flex min-h-11 items-center gap-2 rounded-full border border-[#EFE9DE]/25 px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#EFE9DE] hover:border-[#E2A96C] hover:text-[#E2A96C]"
                  >
                    <MapPinIcon className="size-3.5" weight="bold" />
                    <span>Maps</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* ====================================================================
              ACT V — PROVA SOCIAL EDITORIAL + FAQ (<details>)
             ==================================================================== */}
          <div
            id="duvidas"
            className="mt-16 grid grid-cols-1 gap-12 border-t border-[#14110F]/15 pt-14 lg:grid-cols-12"
          >
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 text-[#8C5835]">
                <div className="flex items-center gap-0.5" aria-label="Nota 4,9 de 5 estrelas">
                  {[0, 1, 2, 3, 4].map((n) => (
                    <StarIcon key={n} className="size-4" weight="fill" />
                  ))}
                </div>
                <span className="of-mono text-xs font-semibold text-[#14110F]">
                  4,9 · 90+ obras entregues (ilustrativo)
                </span>
              </div>

              <div className="mt-6 divide-y divide-[#14110F]/15">
                {CLIENT_REVIEWS.map((rev) => (
                  <blockquote key={rev.id} className="py-5 first:pt-0 last:pb-0">
                    <p className="of-serif text-xl italic leading-snug text-[#14110F]">
                      “{rev.quote}”
                    </p>
                    <footer className="of-mono mt-2 text-[10px] uppercase tracking-[0.14em] text-[#14110F]/65">
                      {rev.name} · {rev.place}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 lg:pl-6">
              <h2 className="of-display text-4xl font-bold leading-none text-[#14110F] sm:text-5xl">
                DÚVIDAS ANTES DE FECHAR
              </h2>
              <div className="mt-6 divide-y divide-[#14110F]/15 border-b border-t border-[#14110F]/15">
                {MARCENARIA_FAQ.map((item) => (
                  <details key={item.id} className="group py-4">
                    <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-medium text-[#14110F]">
                      <span className="of-serif text-xl font-medium leading-snug">
                        {item.question}
                      </span>
                      <CaretDownIcon
                        className="size-4 shrink-0 text-[#8C5835] transition-transform duration-200 group-open:rotate-180"
                        weight="bold"
                      />
                    </summary>
                    <p className="mt-2.5 pr-6 text-sm leading-relaxed text-[#14110F]/80">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>

          {/* Honest Demo Footer */}
          <footer className="mt-16 border-t border-[#14110F]/15 pt-6 text-xs text-[#14110F]/70">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="of-display text-xl font-bold text-[#14110F]">
                OFICINA FREIJÓ
              </span>
              <span className="of-mono text-[10px] uppercase tracking-[0.14em]">
                Seg a Sex 08h–18h · Sáb 08h–12h · Goiânia &amp; Aparecida
              </span>
            </div>
            <p className="mt-3 text-[11px] text-[#14110F]/55">
              Conteúdo demonstrativo — estimativas, projetos e avaliações ilustrativos para
              demonstração de orçamento direto no WhatsApp.
            </p>
          </footer>
        </div>
      </section>
    </div>
  );
}
