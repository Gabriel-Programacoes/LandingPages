"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import MiniHubMenu from "@/components/MiniHubMenu";

type ModuleId = "crm" | "financeiro" | "estoque" | "bi" | "whatsapp";

interface OpsNode {
  id: ModuleId;
  label: string;
  chaosMsg: string;
  orderMsg: string;
  hoursSaved: number;
  baseCost: number;
  cx: number;
  cy: number;
  chaosX: number;
  chaosY: number;
}

const NODES: OpsNode[] = [
  {
    id: "crm",
    label: "CRM",
    chaosMsg: "PROPOSTA_FINAL_V7.XLSX PERDIDA",
    orderMsg: "PIPELINE SINCRONIZADO · 0ms",
    hoursSaved: 24,
    baseCost: 140,
    cx: 130,
    cy: 80,
    chaosX: 90,
    chaosY: 48,
  },
  {
    id: "financeiro",
    label: "FINANCEIRO",
    chaosMsg: "BOLETO SEM CONCILIAÇÃO (3 DIAS)",
    orderMsg: "DRE & PIX CONCILIADOS AO VIVO",
    hoursSaved: 32,
    baseCost: 180,
    cx: 130,
    cy: 220,
    chaosX: 165,
    chaosY: 256,
  },
  {
    id: "estoque",
    label: "ESTOQUE",
    chaosMsg: "SKU NEGATIVO NO ERP LEGADO",
    orderMsg: "BAIXA AUTOMÁTICA NO PEDIDO",
    hoursSaved: 28,
    baseCost: 150,
    cx: 390,
    cy: 64,
    chaosX: 435,
    chaosY: 42,
  },
  {
    id: "bi",
    label: "BI LIVE",
    chaosMsg: "FECHAMENTO SÓ NA SEXTA À NOITE",
    orderMsg: "MARGEM POR CANAL EM TEMPO REAL",
    hoursSaved: 20,
    baseCost: 170,
    cx: 650,
    cy: 95,
    chaosX: 688,
    chaosY: 64,
  },
  {
    id: "whatsapp",
    label: "WHATSAPP",
    chaosMsg: "COBRANÇA MANUAL EM 14 GRUPOS",
    orderMsg: "APROVAÇÃO & HANDOFF AUTOMÁTICO",
    hoursSaved: 24,
    baseCost: 130,
    cx: 650,
    cy: 225,
    chaosX: 605,
    chaosY: 262,
  },
];

const QUICK_QA = [
  {
    prompt: "IMPLANTAÇÃO?",
    answer:
      "7 a 14 dias rodando em paralelo às suas planilhas atuais. Só viramos a chave quando os números batem 100%.",
  },
  {
    prompt: "INTEGRA ERP?",
    answer:
      "Sim. Conecta via API/Webhook ao ERP fiscal que você já usa, ou substitui planilhas soltas como camada operacional única.",
  },
  {
    prompt: "LGPD?",
    answer:
      "Criptografia ponta a ponta, controle granular de permissões por equipe, trilha de auditoria imutável e backup diário.",
  },
  {
    prompt: "FIDELIDADE?",
    answer:
      "Zero multa no plano mensal. Exportação completa da sua base em JSON/CSV quando quiser.",
  },
];

const TEAM_STEPS = [10, 30, 80, 150] as const;

export default function NexaLanding() {
  const [nexaActive, setNexaActive] = useState(true);
  const [activeModules, setActiveModules] = useState<ModuleId[]>([
    "crm",
    "financeiro",
    "estoque",
    "bi",
    "whatsapp",
  ]);
  const [teamCount, setTeamCount] = useState<number>(30);
  const [qaIdx, setQaIdx] = useState(0);
  const [streamTick, setStreamTick] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setStreamTick((t) => t + 1);
    }, 2400);
    return () => window.clearInterval(id);
  }, []);

  const toggleModule = (id: ModuleId) => {
    setActiveModules((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((m) => m !== id)
          : prev
        : [...prev, id]
    );
  };

  const telemetry = useMemo(() => {
    const picked = NODES.filter((n) => activeModules.includes(n.id));
    const scaleMult = teamCount <= 10 ? 1 : teamCount <= 30 ? 1.55 : teamCount <= 80 ? 2.4 : 3.6;
    const hoursSaved = Math.round(
      picked.reduce((acc, n) => acc + n.hoursSaved, 0) * (scaleMult * 0.75)
    );
    const monthlyInvestment = Math.round(
      (220 + picked.reduce((acc, n) => acc + n.baseCost, 0)) * (scaleMult * 0.68)
    );
    const paybackDays = Math.max(6, Math.round((monthlyInvestment / Math.max(1, hoursSaved * 65)) * 30));
    const planLabel = teamCount <= 10 ? "CORE" : teamCount <= 80 ? "SCALE" : "ENTERPRISE";
    const contactHref = `/Nexa/contato?plano=${planLabel}&modulos=${encodeURIComponent(
      picked.map((n) => n.label).join(", ")
    )}`;

    return {
      picked,
      hoursSaved,
      monthlyInvestment,
      paybackDays,
      planLabel,
      contactHref,
    };
  }, [activeModules, teamCount]);

  const liveNode = NODES[streamTick % NODES.length];

  return (
    <div className="relative min-h-[100dvh] w-full pb-12">
      <MiniHubMenu />

      {/* ====================================================================
          TOP MINIMAL OPERATIONAL STRIP (Zero sticky marketing navbar!)
         ==================================================================== */}
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-4 pt-6 pb-4 md:pl-14 md:pr-8">
        <div className="flex items-baseline gap-3">
          <span className="nx-display text-3xl font-extrabold tracking-[-0.05em] uppercase">
            NEXA
          </span>
          <span className="nx-mono text-[11px] font-bold tracking-[0.14em] uppercase opacity-75">
            MOTOR OPERACIONAL B2B
          </span>
        </div>

        {/* Giant Master Switch: CHAOS (Sem Nexa) vs ORDER (Com Nexa) */}
        <div className="flex items-center gap-2 rounded-full border-2 border-[var(--nx-ink)] bg-[var(--nx-paper)] p-1">
          <button
            type="button"
            onClick={() => setNexaActive(false)}
            className={`nx-mono cursor-pointer rounded-full px-3.5 py-1.5 text-[10px] font-bold tracking-[0.12em] uppercase transition-colors md:text-xs ${
              !nexaActive
                ? "bg-[#D92D20] text-white"
                : "text-[var(--nx-ink)] hover:bg-black/5"
            }`}
          >
            SEM NEXA (CAOS)
          </button>
          <button
            type="button"
            onClick={() => setNexaActive(true)}
            className={`nx-mono cursor-pointer rounded-full px-3.5 py-1.5 text-[10px] font-bold tracking-[0.12em] uppercase transition-colors md:text-xs ${
              nexaActive
                ? "bg-[var(--nx-ink)] text-[var(--nx-volt)]"
                : "text-[var(--nx-ink)] hover:bg-black/5"
            }`}
          >
            MOTOR NEXA (ATIVO)
          </button>
        </div>
      </div>

      {/* ====================================================================
          ACT I — FULL-WIDTH LIVE CHAOS → ORDER OPERATIONAL CANVAS
          No split hero! The product simulation IS the opening screen.
         ==================================================================== */}
      <main className="mx-auto max-w-[1400px] space-y-8 px-4 md:pl-14 md:pr-8">
        <section className="overflow-hidden rounded-[28px] border-2 border-[var(--nx-ink)] bg-[var(--nx-paper)] shadow-[0_24px_60px_-20px_rgba(11,13,8,0.28)]">
          {/* Top Canvas Headline & Live Event Stream */}
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--nx-ink)]/15 px-5 py-6 md:flex-row md:items-end md:px-8">
            <div>
              <h1 className="nx-display text-[clamp(2.2rem,5.4vw,4.6rem)] leading-[0.9] font-extrabold tracking-[-0.04em] uppercase">
                {nexaActive
                  ? "TODA A OPERAÇÃO EM UM SÓ PULSO."
                  : "PLANILHAS SOLTAS DRENANDO SUA MARGEM."}
              </h1>
            </div>
            <div
              key={`${nexaActive}-${streamTick}`}
              className={`nx-metric-pop nx-mono shrink-0 rounded-full px-3.5 py-1.5 text-[10px] font-bold uppercase ${
                nexaActive
                  ? "bg-[var(--nx-ink)] text-[var(--nx-volt)]"
                  : "bg-[#D92D20] text-white"
              }`}
            >
              {nexaActive ? liveNode.orderMsg : liveNode.chaosMsg}
            </div>
          </div>

          {/* Interactive SVG Live Topology Canvas */}
          <div className="nx-schematic-grid relative px-4 py-6 md:px-8">
            {/* [type] Vertical rotated spine inside canvas */}
            <span
              aria-hidden="true"
              className="nx-vertical-label nx-mono pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 text-[9px] font-bold tracking-[0.28em] opacity-40 uppercase md:block"
            >
              {nexaActive ? "SYNC · <120MS · LIVE" : "DISCONNECTED · MANUAL"}
            </span>

            <svg
              viewBox="0 0 780 300"
              className="mx-auto h-auto max-h-[340px] w-full"
              aria-label="Canvas interativo de fluxo operacional Nexa"
            >
              {/* Connection Paths (snap from broken chaos to animated Volt pipelines!) */}
              {NODES.map((n, idx) => {
                const isOn = activeModules.includes(n.id);
                const x = nexaActive ? n.cx : n.chaosX;
                const y = nexaActive ? n.cy : n.chaosY;
                const pathId = `nx-live-p-${n.id}`;

                return (
                  <g key={`edge-${n.id}`}>
                    <path
                      id={pathId}
                      d={`M ${x} ${y} L 390 165`}
                      stroke={
                        !nexaActive
                          ? "rgba(217,45,32,0.45)"
                          : isOn
                            ? "#0B0D08"
                            : "rgba(11,13,8,0.14)"
                      }
                      strokeWidth={!nexaActive ? 1.5 : isOn ? 2.8 : 1.2}
                      strokeDasharray={!nexaActive ? "4 8" : undefined}
                      fill="none"
                      className={nexaActive && isOn ? "nx-pipe-active" : ""}
                    />
                    {nexaActive && isOn && (
                      <circle r="5" fill="#C7FF48" stroke="#0B0D08" strokeWidth="1.8">
                        <animateMotion
                          dur={`${1.5 + idx * 0.2}s`}
                          repeatCount="indefinite"
                        >
                          <mpath href={`#${pathId}`} />
                        </animateMotion>
                      </circle>
                    )}
                  </g>
                );
              })}

              {/* Central Core Node */}
              <g>
                {nexaActive && (
                  <rect
                    x="332"
                    y="124"
                    width="116"
                    height="82"
                    rx="18"
                    fill="none"
                    stroke="#0B0D08"
                    strokeWidth="2"
                    className="nx-core-pulse"
                  />
                )}
                <rect
                  x="332"
                  y="124"
                  width="116"
                  height="82"
                  rx="18"
                  fill={nexaActive ? "#0B0D08" : "#FFFFFF"}
                  stroke={nexaActive ? "#0B0D08" : "#D92D20"}
                  strokeWidth="2.5"
                />
                <text
                  x="390"
                  y="162"
                  textAnchor="middle"
                  fontSize="16"
                  fontWeight="800"
                  fontFamily="var(--font-nx-display), sans-serif"
                  fill={nexaActive ? "#C7FF48" : "#D92D20"}
                >
                  {nexaActive ? "NEXA OS" : "SEM BASE"}
                </text>
                <text
                  x="390"
                  y="182"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fontFamily="var(--font-nx-mono), monospace"
                  fill={nexaActive ? "#FFFFFF" : "#D92D20"}
                >
                  {nexaActive
                    ? `${activeModules.length} MÓDULOS LIVE`
                    : "5 PLANILHAS SOLTAS"}
                </text>
              </g>

              {/* Clickable Department Nodes */}
              {NODES.map((n) => {
                const isOn = activeModules.includes(n.id);
                const x = nexaActive ? n.cx : n.chaosX;
                const y = nexaActive ? n.cy : n.chaosY;
                return (
                  <g
                    key={n.id}
                    onClick={() => toggleModule(n.id)}
                    style={{ cursor: "pointer", transition: "transform 300ms ease" }}
                  >
                    <rect
                      x={x - 68}
                      y={y - 24}
                      width="136"
                      height="48"
                      rx="14"
                      fill={
                        !nexaActive
                          ? "#FFF5F5"
                          : isOn
                            ? "#C7FF48"
                            : "#FFFFFF"
                      }
                      stroke={!nexaActive ? "#D92D20" : "#0B0D08"}
                      strokeWidth={isOn || !nexaActive ? 2.2 : 1.2}
                    />
                    <text
                      x={x}
                      y={y - 2}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fontFamily="var(--font-nx-mono), monospace"
                      fill="#0B0D08"
                    >
                      {n.label}
                    </text>
                    <text
                      x={x}
                      y={y + 13}
                      textAnchor="middle"
                      fontSize="9"
                      fontWeight="600"
                      fontFamily="var(--font-nx-mono), monospace"
                      fill={!nexaActive ? "#D92D20" : "#0B0D08"}
                    >
                      {!nexaActive
                        ? "ATRITO MANUAL"
                        : isOn
                          ? `-${n.hoursSaved}H/MÊS`
                          : "CLIQUE P/ ATIVAR"}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Interactive Module Chips Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--nx-ink)]/15 bg-[var(--nx-ink)] px-5 py-4 text-[var(--nx-volt)] md:px-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="nx-mono text-[10px] font-bold text-white/65 uppercase">
                MÓDULOS:
              </span>
              {NODES.map((n) => {
                const on = activeModules.includes(n.id);
                return (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => toggleModule(n.id)}
                    className={`nx-mono cursor-pointer rounded-full px-3 py-1 text-[10px] font-bold uppercase transition-colors ${
                      on
                        ? "bg-[var(--nx-volt)] text-[var(--nx-ink)]"
                        : "border border-white/25 text-white/65 hover:text-white"
                    }`}
                  >
                    {on ? "✓ " : "+ "}
                    {n.label}
                  </button>
                );
              })}
            </div>

            <span className="nx-mono text-xs font-bold">
              {nexaActive
                ? `ECONOMIA ESTIMADA: ${telemetry.hoursSaved}H/MÊS`
                : `PERDA ESTIMADA: ${telemetry.hoursSaved}H/MÊS EM RETRABALHO`}
            </span>
          </div>
        </section>

        {/* ====================================================================
            ACT II — SINGLE INTERACTIVE SCOPE DIAL & LIVE ROI (Zero 3-card pricing grid!)
           ==================================================================== */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Single Scope & ROI Calculator */}
          <div className="flex flex-col justify-between gap-6 rounded-[28px] border-2 border-[var(--nx-ink)] bg-[var(--nx-ink)] p-6 text-[var(--nx-volt)] md:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="nx-mono block text-[10px] font-bold tracking-[0.18em] text-white/60 uppercase">
                  INVESTIMENTO CALIBRADO · PLANO {telemetry.planLabel}
                </span>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="nx-mono text-sm font-bold">R$</span>
                  <span
                    key={telemetry.monthlyInvestment}
                    className="nx-metric-pop nx-display text-6xl leading-none font-extrabold tabular-nums md:text-7xl"
                  >
                    {telemetry.monthlyInvestment}
                  </span>
                  <span className="nx-mono text-xs font-bold text-white/70">
                    /MÊS
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-right">
                <span className="nx-mono block text-[10px] text-white/60 uppercase">
                  PAYBACK ESTIMADO
                </span>
                <span className="nx-display text-3xl font-extrabold">
                  {telemetry.paybackDays} DIAS
                </span>
              </div>
            </div>

            {/* Team Scale Selector */}
            <div>
              <span className="nx-mono mb-2 block text-[10px] font-bold text-white/65 uppercase">
                PORTE DA EQUIPE OPERACIONAL
              </span>
              <div className="flex flex-wrap gap-2">
                {TEAM_STEPS.map((step) => {
                  const active = step === teamCount;
                  return (
                    <button
                      key={step}
                      type="button"
                      onClick={() => setTeamCount(step)}
                      className={`nx-mono flex-1 cursor-pointer rounded-full py-2.5 text-xs font-bold uppercase transition-colors ${
                        active
                          ? "bg-[var(--nx-volt)] text-[var(--nx-ink)]"
                          : "border border-white/25 text-white/75 hover:border-white"
                      }`}
                    >
                      ATÉ {step}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
              <p className="max-w-sm text-xs leading-relaxed text-white/75">
                Inclui implantação assistida em 7–14 dias, migração de planilhas
                e suporte direto com engenheiro de operações.
              </p>
              <Link
                href={telemetry.contactHref}
                className="nx-mono rounded-full bg-[var(--nx-volt)] px-6 py-3.5 text-xs font-bold tracking-[0.12em] text-[var(--nx-ink)] uppercase transition-transform hover:-translate-y-0.5"
              >
                AGENDAR DIAGNÓSTICO →
              </Link>
            </div>
          </div>

          {/* Right: Interactive Engineering Quick-Ask Console (Zero FAQ accordion wall!) */}
          <div className="flex flex-col justify-between gap-5 rounded-[28px] border-2 border-[var(--nx-ink)] bg-[var(--nx-paper)] p-6 md:p-8 lg:col-span-5">
            <div>
              <span className="nx-mono block text-[10px] font-bold tracking-[0.16em] uppercase opacity-65">
                RESPOSTAS DIRETAS DA ENGENHARIA
              </span>
              <div className="mt-3 flex flex-wrap gap-2">
                {QUICK_QA.map((item, idx) => {
                  const active = idx === qaIdx;
                  return (
                    <button
                      key={item.prompt}
                      type="button"
                      onClick={() => setQaIdx(idx)}
                      className={`nx-mono cursor-pointer rounded-full px-3.5 py-1.5 text-[10px] font-bold uppercase transition-colors ${
                        active
                          ? "bg-[var(--nx-ink)] text-[var(--nx-volt)]"
                          : "border border-[var(--nx-ink)]/25 hover:bg-[var(--nx-volt)]"
                      }`}
                    >
                      {item.prompt}
                    </button>
                  );
                })}
              </div>

              <div
                key={qaIdx}
                className="nx-metric-pop mt-5 rounded-2xl bg-[var(--nx-volt)]/45 p-5"
              >
                <p className="text-base leading-relaxed font-semibold text-[var(--nx-ink)]">
                  {QUICK_QA[qaIdx].answer}
                </p>
              </div>
            </div>

            <div className="nx-mono flex items-center justify-between border-t border-[var(--nx-ink)]/15 pt-4 text-[10px] font-bold uppercase opacity-70">
              <span>NEXA OS · DADOS · PESSOAS · PROCESSOS</span>
              <Link href="/Nexa/contato" className="underline">
                WHATSAPP
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
