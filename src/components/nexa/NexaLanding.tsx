"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import MiniHubMenu from "@/components/MiniHubMenu";

const LIVE_EVENTS = [
  "PEDIDO #4812 → DRE + ESTOQUE · 84MS",
  "BOLETO PIX CONCILIADO → BI LIVE · 62MS",
  "ESTOQUE MÍNIMO → COMPRA DISPARADA · 91MS",
  "LEAD QUALIFICADO → WHATSAPP HANDOFF · 73MS",
];

type ModuleId = "crm" | "financeiro" | "estoque" | "bi" | "whatsapp";
type TeamSize = "small" | "medium" | "large";

interface OpsModule {
  id: ModuleId;
  code: string;
  label: string;
  desc: string;
  hoursPerWeek: number;
  bottlenecks: number;
  nodeX: number;
  nodeY: number;
}

const OPS_MODULES: OpsModule[] = [
  {
    id: "crm",
    code: "M01",
    label: "CRM & PIPELINE",
    desc: "Leads, propostas e follow-up automático sem planilhas paralelas.",
    hoursPerWeek: 6,
    bottlenecks: 2,
    nodeX: 78,
    nodeY: 54,
  },
  {
    id: "financeiro",
    code: "M02",
    label: "FINANCEIRO & COBRANÇA",
    desc: "DRE em tempo real, conciliação bancária e régua de boletos/Pix.",
    hoursPerWeek: 8,
    bottlenecks: 3,
    nodeX: 78,
    nodeY: 162,
  },
  {
    id: "estoque",
    code: "M03",
    label: "ESTOQUE & SUPRIMENTOS",
    desc: "Ponto de reposição automático e baixa integrada ao pedido.",
    hoursPerWeek: 7,
    bottlenecks: 2,
    nodeX: 78,
    nodeY: 270,
  },
  {
    id: "bi",
    code: "M04",
    label: "BI & PREVISÃO",
    desc: "Projeção de caixa, margem por canal e alertas de desvio.",
    hoursPerWeek: 5,
    bottlenecks: 2,
    nodeX: 462,
    nodeY: 96,
  },
  {
    id: "whatsapp",
    code: "M05",
    label: "AUTOMAÇÃO WHATSAPP",
    desc: "Disparos operacionais, aprovação interna e handoff comercial.",
    hoursPerWeek: 6,
    bottlenecks: 2,
    nodeX: 462,
    nodeY: 228,
  },
];

const TEAM_TIERS: { id: TeamSize; label: string; multiplier: number }[] = [
  { id: "small", label: "5–15 PESSOAS", multiplier: 1 },
  { id: "medium", label: "16–50 PESSOAS", multiplier: 1.65 },
  { id: "large", label: "51–150 PESSOAS", multiplier: 2.6 },
];

const PILLARS = [
  {
    index: "01 DADOS",
    title: "UMA ÚNICA VERDADE OPERACIONAL.",
    body: "Cada venda fechada atualiza fluxo de caixa, reserva estoque e recalcula margem no mesmo segundo. Sem exportação de CSV sexta-feira à noite.",
    metric: "< 120MS",
    metricLabel: "PROPAGAÇÃO ENTRE MÓDULOS",
  },
  {
    index: "02 PESSOAS",
    title: "AUTONOMIA SEM MICROGERENCIAMENTO.",
    body: "Permissões granulares por setor, filas claras de aprovação e histórico auditável de cada decisão — sua liderança para de cobrar status no WhatsApp.",
    metric: "-64%",
    metricLabel: "REUNIÕES DE ALINHAMENTO",
  },
  {
    index: "03 PROCESSOS",
    title: "ROTINAS REPETITIVAS EM PILOTO AUTOMÁTICO.",
    body: "Gatilhos conectam comercial, cobrança e operação em regras auditáveis. Quando um pedido atrasa ou uma meta bate, a Nexa age antes do incêndio.",
    metric: "99.98%",
    metricLabel: "DISPONIBILIDADE EM PRODUÇÃO",
  },
];

const PLANS = [
  {
    id: "CORE",
    name: "CORE",
    monthly: 490,
    annual: 390,
    fit: "Equipes enxutas de até 15 pessoas",
    features: [
      "Até 3 módulos operacionais integrados",
      "Conciliação financeira + pipeline comercial",
      "Integrações Webhook & WhatsApp",
      "Implantação assistida em 7 dias",
    ],
  },
  {
    id: "SCALE",
    name: "SCALE",
    monthly: 1190,
    annual: 950,
    fit: "Operações em aceleração (16 a 50 pessoas)",
    features: [
      "Todos os 5 módulos + BI preditivo",
      "Automações ilimitadas entre departamentos",
      "Permissões granulares e trilha de auditoria",
      "Engenheiro de operações dedicado no onboarding",
    ],
  },
  {
    id: "ENTERPRISE",
    name: "ENTERPRISE",
    monthly: 2490,
    annual: 1990,
    fit: "Multi-unidades e operações 50+ pessoas",
    features: [
      "Multi-CNPJ, ERP legado e API dedicada",
      "SLA contratual 99.98% + ambiente isolado",
      "Migração completa de histórico e planilhas",
      "Suporte prioritário direto no canal da equipe",
    ],
  },
];

const FAQS = [
  {
    q: "Quanto tempo leva para colocar a Nexa rodando sem parar minha operação?",
    a: "A ativação inicial leva de 7 a 14 dias. Importamos suas planilhas e conectamos o financeiro/CRM em paralelo, virando a chave apenas quando os números batem 100%.",
  },
  {
    q: "Preciso abandonar meu ERP atual para usar a Nexa?",
    a: "Não. A Nexa pode substituir planilhas e ferramentas soltas ou rodar como camada operacional conectada via API/Webhooks ao seu ERP fiscal.",
  },
  {
    q: "Como funciona a segurança e conformidade com a LGPD?",
    a: "Criptografia em trânsito e em repouso, controle de acesso por perfil, logs imutáveis de auditoria e backups automáticos diários em nuvem redundante.",
  },
  {
    q: "A equipe consegue usar sem treinamento longo?",
    a: "Sim. Cada setor vê apenas sua fila operacional e seus indicadores essenciais — sem telas de 40 abas de software legado.",
  },
  {
    q: "Existe fidelidade contratual ou multa de cancelamento?",
    a: "No plano mensal não há fidelidade. No plano anual você ganha 20% de desconto e pode exportar toda a base em JSON/CSV a qualquer momento.",
  },
];

export default function NexaLanding() {
  const [selectedModules, setSelectedModules] = useState<ModuleId[]>([
    "crm",
    "financeiro",
    "bi",
  ]);
  const [teamSize, setTeamSize] = useState<TeamSize>("medium");
  const [billing, setBilling] = useState<"annual" | "monthly">("annual");
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [liveEventIdx, setLiveEventIdx] = useState(0);
  const [pulseSeq, setPulseSeq] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  // Cycle live OS event telemetry ticker
  useEffect(() => {
    const id = window.setInterval(() => {
      setLiveEventIdx((i) => (i + 1) % LIVE_EVENTS.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  // Scroll-triggered choreographed reveals (zero external library overhead)
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const targets = Array.from(root.querySelectorAll<HTMLElement>(".nx-reveal"));
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.visible = "true";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleModule = (id: ModuleId) => {
    setPulseSeq((s) => s + 1);
    setSelectedModules((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      return [...prev, id];
    });
  };

  const sim = useMemo(() => {
    const active = OPS_MODULES.filter((m) => selectedModules.includes(m.id));
    const mult =
      TEAM_TIERS.find((t) => t.id === teamSize)?.multiplier ?? 1;
    const weeklyHours = active.reduce((acc, m) => acc + m.hoursPerWeek, 0);
    const monthlyHours = Math.round(weeklyHours * 4 * mult);
    const bottlenecks = active.reduce((acc, m) => acc + m.bottlenecks, 0);
    const recommendedPlan =
      teamSize === "large"
        ? "ENTERPRISE"
        : teamSize === "medium" || active.length >= 4
          ? "SCALE"
          : "CORE";

    const moduleNames = active.map((m) => m.label).join(", ");
    const contactHref = `/Nexa/contato?plano=${encodeURIComponent(
      recommendedPlan
    )}&modulos=${encodeURIComponent(moduleNames)}`;

    return {
      activeCount: active.length,
      monthlyHours,
      bottlenecks,
      recommendedPlan,
      contactHref,
    };
  }, [selectedModules, teamSize]);

  return (
    <div ref={rootRef} className="relative w-full">
      <MiniHubMenu />

      {/* ====================================================================
          TOP NAVIGATION (Saturated Volt + 2px Obsidian Hairline)
         ==================================================================== */}
      <header className="sticky top-0 z-40 border-b-2 border-[var(--nx-ink)] bg-[var(--nx-volt)]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3.5 md:pl-14 md:pr-8">
          <div className="flex items-center gap-5">
            <span className="nx-display text-2xl font-extrabold tracking-[-0.04em] uppercase">
              NEXA
            </span>
            <span className="nx-mono hidden border-l-2 border-[var(--nx-ink)] pl-4 text-[11px] font-bold tracking-[0.12em] uppercase sm:inline">
              SISTEMA OPERACIONAL B2B
            </span>
          </div>

          <nav className="nx-mono flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] uppercase md:gap-5">
            <a
              href="#simulador"
              className="hidden px-2 py-1 hover:bg-[var(--nx-ink)] hover:text-[var(--nx-volt)] md:inline-block"
            >
              FLUXO
            </a>
            <a
              href="#planos"
              className="hidden px-2 py-1 hover:bg-[var(--nx-ink)] hover:text-[var(--nx-volt)] sm:inline-block"
            >
              PLANOS
            </a>
            <a
              href="#faq"
              className="hidden px-2 py-1 hover:bg-[var(--nx-ink)] hover:text-[var(--nx-volt)] md:inline-block"
            >
              FAQ
            </a>
            <Link
              href={sim.contactHref}
              className="nx-tactile border-2 border-[var(--nx-ink)] bg-[var(--nx-ink)] px-3.5 py-2 text-[var(--nx-volt)] hover:bg-[var(--nx-paper)] hover:text-[var(--nx-ink)]"
            >
              DIAGNÓSTICO →
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px]">
        {/* ====================================================================
            SECTION 01 — SATURATED VOLT HERO + LIVE SCHEMATIC PLATE
           ==================================================================== */}
        <section className="grid grid-cols-1 border-b-2 border-[var(--nx-ink)] lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-8 border-b-2 border-[var(--nx-ink)] px-4 py-10 md:pl-14 md:pr-10 md:py-14 lg:col-span-7 lg:border-r-2 lg:border-b-0">
            <div>
              <h1
                className="nx-hero-wipe nx-display text-[clamp(3rem,7.2vw,6.4rem)] leading-[0.88] font-extrabold tracking-[-0.04em] uppercase"
                style={{ "--nx-delay": "30ms" } as React.CSSProperties}
              >
                SUA OPERAÇÃO
                <br />
                SEM ATRITO.
                <br />
                UM SÓ MOTOR.
              </h1>

              <p
                className="nx-hero-wipe mt-6 max-w-xl text-base leading-relaxed font-semibold md:text-lg"
                style={{ "--nx-delay": "140ms" } as React.CSSProperties}
              >
                Conecte dados, pessoas e processos em uma arquitetura criada
                para eliminar planilhas paralelas, retrabalho financeiro e
                decisões no escuro.
              </p>
            </div>

            <div
              className="nx-hero-wipe space-y-6"
              style={{ "--nx-delay": "220ms" } as React.CSSProperties}
            >
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#simulador"
                  className="nx-tactile nx-mono border-2 border-[var(--nx-ink)] bg-[var(--nx-ink)] px-6 py-4 text-xs font-bold tracking-[0.14em] text-[var(--nx-volt)] uppercase hover:bg-[var(--nx-paper)] hover:text-[var(--nx-ink)]"
                >
                  SIMULAR MINHA OPERAÇÃO ↓
                </a>
                <Link
                  href={sim.contactHref}
                  className="nx-tactile nx-mono border-2 border-[var(--nx-ink)] bg-[var(--nx-paper)] px-5 py-4 text-xs font-bold tracking-[0.14em] text-[var(--nx-ink)] uppercase hover:bg-[var(--nx-ink)] hover:text-[var(--nx-volt)]"
                >
                  FALAR NO WHATSAPP
                </Link>
              </div>

              <div className="nx-mono grid grid-cols-3 border-t-2 border-[var(--nx-ink)] pt-4 text-xs">
                <div className="border-r-2 border-[var(--nx-ink)] pr-3">
                  <span className="block text-[10px] font-bold">
                    ECONOMIA MÉDIA
                  </span>
                  <span className="nx-display text-2xl font-extrabold md:text-3xl">
                    84H/MÊS
                  </span>
                </div>
                <div className="border-r-2 border-[var(--nx-ink)] px-3">
                  <span className="block text-[10px] font-bold">
                    IMPLANTAÇÃO
                  </span>
                  <span className="nx-display text-2xl font-extrabold md:text-3xl">
                    7–14 DIAS
                  </span>
                </div>
                <div className="pl-3">
                  <span className="block text-[10px] font-bold">
                    SINCRONIA
                  </span>
                  <span className="nx-display text-2xl font-extrabold md:text-3xl">
                    TEMPO REAL
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Live Schematic Plate (#FFFFFF on Volt) */}
          <div
            className="nx-hero-wipe relative flex flex-col justify-between p-4 md:p-8 lg:col-span-5"
            style={{ "--nx-delay": "160ms" } as React.CSSProperties}
          >
            <div className="nx-schematic-grid relative flex h-full min-h-[340px] flex-col justify-between border-2 border-[var(--nx-ink)] p-5 shadow-[6px_6px_0_#0B0D08]">
              <div className="flex items-start justify-between">
                <span className="nx-mono text-[11px] font-bold tracking-[0.14em] uppercase">
                  TOPOLOGIA NEXA OS
                </span>
                {/* [type] Rotated stamp with tactile slap entrance */}
                <span className="nx-mono nx-stamp-slap inline-block border-2 border-[var(--nx-ink)] bg-[var(--nx-volt)] px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] uppercase">
                  SYNC 99.98%
                </span>
              </div>

              {/* Animated Operational Graph SVG with real moving data packets */}
              <svg
                viewBox="0 0 420 260"
                className="my-4 h-auto w-full"
                aria-label="Diagrama esquemático de fluxo de dados Nexa"
              >
                {/* Animated Signal Lines */}
                <path
                  id="nx-h-1"
                  d="M95 55 L210 130"
                  stroke="#0B0D08"
                  strokeWidth="2.5"
                  fill="none"
                  className="nx-pipe-active"
                />
                <path
                  id="nx-h-2"
                  d="M95 130 L210 130"
                  stroke="#0B0D08"
                  strokeWidth="2.5"
                  fill="none"
                  className="nx-pipe-active"
                />
                <path
                  id="nx-h-3"
                  d="M95 205 L210 130"
                  stroke="#0B0D08"
                  strokeWidth="2.5"
                  fill="none"
                  className="nx-pipe-active"
                />
                <path
                  id="nx-h-4"
                  d="M210 130 L330 80"
                  stroke="#0B0D08"
                  strokeWidth="2.5"
                  fill="none"
                  className="nx-pipe-active"
                />
                <path
                  id="nx-h-5"
                  d="M210 130 L330 180"
                  stroke="#0B0D08"
                  strokeWidth="2.5"
                  fill="none"
                  className="nx-pipe-active"
                />

                {/* Moving live data packets */}
                {["#nx-h-1", "#nx-h-2", "#nx-h-3", "#nx-h-4", "#nx-h-5"].map(
                  (href, i) => (
                    <rect
                      key={href}
                      width="8"
                      height="8"
                      x="-4"
                      y="-4"
                      fill="#C7FF48"
                      stroke="#0B0D08"
                      strokeWidth="1.5"
                    >
                      <animateMotion
                        dur={`${1.6 + i * 0.25}s`}
                        repeatCount="indefinite"
                      >
                        <mpath href={href} />
                      </animateMotion>
                    </rect>
                  )
                )}

                {/* Left Input Nodes */}
                {[
                  { y: 35, label: "CRM" },
                  { y: 110, label: "FINANCEIRO" },
                  { y: 185, label: "ESTOQUE" },
                ].map((node) => (
                  <g key={node.label}>
                    <rect
                      x="10"
                      y={node.y}
                      width="102"
                      height="38"
                      fill="#FFFFFF"
                      stroke="#0B0D08"
                      strokeWidth="2"
                    />
                    <text
                      x="61"
                      y={node.y + 23}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="var(--font-nx-mono), monospace"
                      fill="#0B0D08"
                    >
                      {node.label}
                    </text>
                  </g>
                ))}

                {/* Pulsing Heartbeat Ring around Central Engine */}
                <rect
                  x="164"
                  y="92"
                  width="92"
                  height="76"
                  fill="none"
                  stroke="#0B0D08"
                  strokeWidth="2"
                  className="nx-core-pulse"
                />

                {/* Central Engine Node */}
                <rect
                  x="164"
                  y="92"
                  width="92"
                  height="76"
                  fill="#0B0D08"
                  stroke="#0B0D08"
                  strokeWidth="2"
                />
                <text
                  x="210"
                  y="126"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="800"
                  fontFamily="var(--font-nx-display), sans-serif"
                  fill="#C7FF48"
                >
                  NEXA
                </text>
                <text
                  x="210"
                  y="144"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fontFamily="var(--font-nx-mono), monospace"
                  fill="#FFFFFF"
                >
                  CORE OS
                </text>

                {/* Right Output Nodes */}
                {[
                  { y: 60, label: "BI LIVE" },
                  { y: 160, label: "WHATSAPP" },
                ].map((node) => (
                  <g key={node.label}>
                    <rect
                      x="312"
                      y={node.y}
                      width="98"
                      height="38"
                      fill="#C7FF48"
                      stroke="#0B0D08"
                      strokeWidth="2"
                    />
                    <text
                      x="361"
                      y={node.y + 23}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="var(--font-nx-mono), monospace"
                      fill="#0B0D08"
                    >
                      {node.label}
                    </text>
                  </g>
                ))}
              </svg>

              <div className="nx-mono flex items-center justify-between gap-2 border-t-2 border-[var(--nx-ink)] pt-3 text-[10px] font-bold uppercase">
                <span key={liveEventIdx} className="nx-metric-pop truncate">
                  {LIVE_EVENTS[liveEventIdx]}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 02 — LIVE OPERATIONAL FLOW SIMULATOR (Signature Moment)
           ==================================================================== */}
        <section
          id="simulador"
          className="border-b-2 border-[var(--nx-ink)] px-4 py-12 md:pl-14 md:pr-8 md:py-16"
        >
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="nx-display text-4xl leading-[0.9] font-extrabold tracking-[-0.03em] uppercase md:text-6xl">
                SIMULADOR DE FLUXO OPERACIONAL
              </h2>
              <p className="mt-2 max-w-2xl text-sm font-semibold md:text-base">
                Ative os módulos que hoje drenam tempo da sua equipe e veja a
                malha operacional sincronizar em tempo real.
              </p>
            </div>

            {/* Team Size Selector */}
            <div className="flex border-2 border-[var(--nx-ink)] bg-[var(--nx-paper)]">
              {TEAM_TIERS.map((tier) => {
                const active = tier.id === teamSize;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setTeamSize(tier.id)}
                    className={`nx-mono cursor-pointer border-r-2 border-[var(--nx-ink)] px-3 py-2 text-[10px] font-bold uppercase last:border-r-0 md:px-4 md:text-xs ${
                      active
                        ? "bg-[var(--nx-ink)] text-[var(--nx-volt)]"
                        : "hover:bg-[var(--nx-volt)]"
                    }`}
                  >
                    {tier.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Toggle Switches */}
            <div className="space-y-3 lg:col-span-5">
              {OPS_MODULES.map((mod) => {
                const active = selectedModules.includes(mod.id);
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => toggleModule(mod.id)}
                    aria-pressed={active}
                    className={`nx-tactile flex w-full cursor-pointer items-start justify-between gap-4 border-2 border-[var(--nx-ink)] p-4 text-left ${
                      active
                        ? "bg-[var(--nx-ink)] text-[var(--nx-volt)]"
                        : "bg-[var(--nx-paper)] text-[var(--nx-ink)] hover:bg-[var(--nx-volt-deep)]"
                    }`}
                  >
                    <div>
                      <div className="nx-mono flex items-center gap-2 text-xs font-bold uppercase">
                        <span>{mod.code}</span>
                        <span>{mod.label}</span>
                      </div>
                      <p
                        className={`mt-1 text-xs leading-relaxed ${
                          active ? "text-white/80" : "text-[var(--nx-ink)]/80"
                        }`}
                      >
                        {mod.desc}
                      </p>
                    </div>
                    <span
                      className={`nx-mono shrink-0 border-2 px-2 py-0.5 text-[10px] font-bold uppercase ${
                        active
                          ? "border-[var(--nx-volt)] bg-[var(--nx-volt)] text-[var(--nx-ink)]"
                          : "border-[var(--nx-ink)]"
                      }`}
                    >
                      {active ? "ATIVO" : "OFF"}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Reactive SVG Topology + Live Telemetry Readout */}
            <div className="flex flex-col justify-between border-2 border-[var(--nx-ink)] bg-[var(--nx-paper)] lg:col-span-7">
              <div className="nx-schematic-grid flex-1 p-5 md:p-7">
                <div className="nx-mono mb-3 flex items-center justify-between text-[11px] font-bold uppercase">
                  <span>MALHA ATIVA ({sim.activeCount}/5 MÓDULOS)</span>
                  <span>PLANO INDICADO: {sim.recommendedPlan}</span>
                </div>

                <svg
                  viewBox="0 0 540 324"
                  className="h-auto w-full"
                  aria-label="Malha interativa dos módulos selecionados"
                >
                  {/* Dynamic Connectors + Live Data Packets on Active Routes */}
                  {OPS_MODULES.map((mod, idx) => {
                    const active = selectedModules.includes(mod.id);
                    const pathId = `nx-sim-path-${mod.id}`;
                    return (
                      <g key={`line-${mod.id}`}>
                        <path
                          id={pathId}
                          d={`M ${mod.nodeX} ${mod.nodeY} L 270 162`}
                          stroke={active ? "#0B0D08" : "rgba(11,13,8,0.18)"}
                          strokeWidth={active ? 3 : 1.5}
                          fill="none"
                          className={active ? "nx-pipe-active" : ""}
                        />
                        {active && (
                          <rect
                            width="9"
                            height="9"
                            x="-4.5"
                            y="-4.5"
                            fill="#C7FF48"
                            stroke="#0B0D08"
                            strokeWidth="1.5"
                          >
                            <animateMotion
                              dur={`${1.4 + idx * 0.22}s`}
                              repeatCount="indefinite"
                            >
                              <mpath href={`#${pathId}`} />
                            </animateMotion>
                          </rect>
                        )}
                      </g>
                    );
                  })}

                  {/* Central NEXA Hub (pings on every toggle) */}
                  <g key={`hub-${pulseSeq}`} className="nx-core-ping">
                    <rect
                      x="212"
                      y="120"
                      width="116"
                      height="84"
                      fill="#0B0D08"
                      stroke="#0B0D08"
                      strokeWidth="2.5"
                    />
                    <text
                      x="270"
                      y="158"
                      textAnchor="middle"
                      fontSize="16"
                      fontWeight="800"
                      fontFamily="var(--font-nx-display), sans-serif"
                      fill="#C7FF48"
                    >
                      NEXA OS
                    </text>
                    <text
                      x="270"
                      y="178"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="var(--font-nx-mono), monospace"
                      fill="#FFFFFF"
                    >
                      {sim.activeCount} ROTAS LIVE
                    </text>
                  </g>

                  {/* Module Nodes */}
                  {OPS_MODULES.map((mod) => {
                    const active = selectedModules.includes(mod.id);
                    return (
                      <g
                        key={mod.id}
                        onClick={() => toggleModule(mod.id)}
                        style={{ cursor: "pointer" }}
                      >
                        <rect
                          x={mod.nodeX - 66}
                          y={mod.nodeY - 24}
                          width="132"
                          height="48"
                          fill={active ? "#C7FF48" : "#FFFFFF"}
                          stroke="#0B0D08"
                          strokeWidth={active ? 2.5 : 1.5}
                        />
                        <text
                          x={mod.nodeX}
                          y={mod.nodeY - 2}
                          textAnchor="middle"
                          fontSize="10"
                          fontWeight="700"
                          fontFamily="var(--font-nx-mono), monospace"
                          fill="#0B0D08"
                        >
                          {mod.label.split(" ")[0]}
                        </text>
                        <text
                          x={mod.nodeX}
                          y={mod.nodeY + 13}
                          textAnchor="middle"
                          fontSize="9"
                          fontWeight="600"
                          fontFamily="var(--font-nx-mono), monospace"
                          fill="#0B0D08"
                        >
                          {active ? `-${mod.hoursPerWeek}H/SEM` : "INATIVO"}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Bottom Dark Telemetry Strip */}
              <div className="grid grid-cols-1 border-t-2 border-[var(--nx-ink)] bg-[var(--nx-ink)] text-[var(--nx-volt)] sm:grid-cols-3">
                <div
                  key={`hrs-${sim.monthlyHours}`}
                  className="nx-metric-pop border-b border-white/15 p-4 sm:border-r sm:border-b-0"
                >
                  <span className="nx-mono block text-[10px] font-bold text-white/65 uppercase">
                    HORAS DEVOLVIDAS
                  </span>
                  <span className="nx-display text-4xl font-extrabold tabular-nums">
                    {sim.monthlyHours}H/MÊS
                  </span>
                </div>
                <div
                  key={`bot-${sim.bottlenecks}`}
                  className="nx-metric-pop border-b border-white/15 p-4 sm:border-r sm:border-b-0"
                >
                  <span className="nx-mono block text-[10px] font-bold text-white/65 uppercase">
                    GARGALOS CORTADOS
                  </span>
                  <span className="nx-display text-4xl font-extrabold tabular-nums">
                    {sim.bottlenecks} PONTOS
                  </span>
                </div>
                <div className="flex items-center justify-center p-4">
                  <Link
                    href={sim.contactHref}
                    className="nx-mono w-full border-2 border-[var(--nx-volt)] bg-[var(--nx-volt)] py-3 text-center text-xs font-bold tracking-[0.12em] text-[var(--nx-ink)] uppercase transition-colors hover:bg-[var(--nx-paper)] hover:border-[var(--nx-paper)]"
                  >
                    ATIVAR {sim.recommendedPlan} →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 03 — ASYMMETRIC HORIZONTAL PILLARS ([type] Vertical Labels)
           ==================================================================== */}
        <section className="divide-y-2 divide-[var(--nx-ink)] border-b-2 border-[var(--nx-ink)]">
          {PILLARS.map((pillar, idx) => (
            <div
              key={pillar.index}
              className="nx-reveal grid grid-cols-1 md:grid-cols-[88px_1fr_280px]"
              style={{ "--nx-delay": `${idx * 80}ms` } as React.CSSProperties}
            >
              {/* [type] Vertical rotated pillar index */}
              <div className="hidden items-center justify-center border-r-2 border-[var(--nx-ink)] bg-[var(--nx-ink)] py-8 text-[var(--nx-volt)] md:flex">
                <span className="nx-mono nx-vertical-label text-xs font-bold tracking-[0.22em] uppercase">
                  {pillar.index}
                </span>
              </div>

              <div className="px-4 py-8 md:px-10 md:py-12">
                <span className="nx-mono mb-2 inline-block bg-[var(--nx-ink)] px-2 py-0.5 text-[10px] font-bold text-[var(--nx-volt)] uppercase md:hidden">
                  {pillar.index}
                </span>
                <h3 className="nx-display text-3xl leading-[0.94] font-extrabold tracking-[-0.03em] uppercase md:text-5xl">
                  {pillar.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed font-semibold md:text-base">
                  {pillar.body}
                </p>
              </div>

              <div className="flex flex-col justify-center border-t-2 border-[var(--nx-ink)] bg-[var(--nx-paper)] px-4 py-6 md:border-t-0 md:border-l-2 md:px-8">
                <span className="nx-display text-5xl leading-none font-extrabold">
                  {pillar.metric}
                </span>
                <span className="nx-mono mt-2 text-[10px] font-bold tracking-[0.14em] uppercase">
                  {pillar.metricLabel}
                </span>
              </div>
            </div>
          ))}
        </section>

        {/* ====================================================================
            SECTION 04 — RAW PRICING MATRIX (Highlights Simulator Match)
           ==================================================================== */}
        <section
          id="planos"
          className="border-b-2 border-[var(--nx-ink)] px-4 py-12 md:pl-14 md:pr-8 md:py-16"
        >
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className="nx-display text-4xl leading-[0.9] font-extrabold tracking-[-0.03em] uppercase md:text-6xl">
              PLANOS SEM LETRA MIÚDA
            </h2>

            <div className="flex border-2 border-[var(--nx-ink)] bg-[var(--nx-paper)]">
              <button
                type="button"
                onClick={() => setBilling("annual")}
                className={`nx-mono cursor-pointer border-r-2 border-[var(--nx-ink)] px-4 py-2 text-xs font-bold uppercase ${
                  billing === "annual"
                    ? "bg-[var(--nx-ink)] text-[var(--nx-volt)]"
                    : ""
                }`}
              >
                ANUAL (-20%)
              </button>
              <button
                type="button"
                onClick={() => setBilling("monthly")}
                className={`nx-mono cursor-pointer px-4 py-2 text-xs font-bold uppercase ${
                  billing === "monthly"
                    ? "bg-[var(--nx-ink)] text-[var(--nx-volt)]"
                    : ""
                }`}
              >
                MENSAL
              </button>
            </div>
          </div>

          <div className="nx-reveal grid grid-cols-1 border-2 border-[var(--nx-ink)] bg-[var(--nx-paper)] shadow-[6px_6px_0_#0B0D08] lg:grid-cols-[1fr_1.15fr_1fr]">
            {PLANS.map((plan, idx) => {
              const isRec = plan.id === sim.recommendedPlan;
              const price = billing === "annual" ? plan.annual : plan.monthly;
              return (
                <div
                  key={plan.id}
                  className={`relative flex flex-col justify-between gap-6 p-6 md:p-8 ${
                    idx < 2
                      ? "border-b-2 border-[var(--nx-ink)] lg:border-r-2 lg:border-b-0"
                      : ""
                  } ${
                    isRec
                      ? "bg-[var(--nx-ink)] text-[var(--nx-volt)]"
                      : "bg-[var(--nx-paper)] text-[var(--nx-ink)]"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="nx-display text-3xl font-extrabold uppercase">
                        {plan.name}
                      </h3>
                      {isRec && (
                        <span className="nx-mono nx-stamp-tilt inline-block border-2 border-[var(--nx-volt)] bg-[var(--nx-volt)] px-2 py-0.5 text-[10px] font-bold text-[var(--nx-ink)] uppercase">
                          RECOMENDADO
                        </span>
                      )}
                    </div>
                    <p
                      className={`mt-1 text-xs font-semibold ${
                        isRec ? "text-white/75" : "text-[var(--nx-ink)]/75"
                      }`}
                    >
                      {plan.fit}
                    </p>

                    <div className="mt-6 flex items-baseline gap-1.5 border-y-2 border-current py-4">
                      <span className="nx-mono text-xs font-bold">R$</span>
                      <span className="nx-display text-5xl leading-none font-extrabold tabular-nums">
                        {price}
                      </span>
                      <span className="nx-mono text-xs font-bold">/MÊS</span>
                    </div>

                    <ul className="mt-5 space-y-2.5 text-sm font-semibold">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <span className="nx-mono font-bold">→</span>
                          <span className={isRec ? "text-white/90" : ""}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/Nexa/contato?plano=${plan.id}`}
                    className={`nx-mono block w-full border-2 py-3.5 text-center text-xs font-bold tracking-[0.14em] uppercase transition-colors ${
                      isRec
                        ? "border-[var(--nx-volt)] bg-[var(--nx-volt)] text-[var(--nx-ink)] hover:bg-[var(--nx-paper)] hover:border-[var(--nx-paper)]"
                        : "border-[var(--nx-ink)] bg-[var(--nx-ink)] text-[var(--nx-volt)] hover:bg-[var(--nx-volt)] hover:text-[var(--nx-ink)]"
                    }`}
                  >
                    ESCOLHER {plan.name} →
                  </Link>
                </div>
              );
            })}
          </div>
        </section>

        {/* ====================================================================
            SECTION 05 — TECHNICAL FAQ & DIRECT CONVERSION FOOTER
           ==================================================================== */}
        <section
          id="faq"
          className="px-4 py-12 md:pl-14 md:pr-8 md:py-16"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="nx-display text-4xl leading-[0.9] font-extrabold tracking-[-0.03em] uppercase md:text-5xl">
                PERGUNTAS FREQUENTES
              </h2>
              <p className="mt-3 text-sm font-semibold">
                Respostas diretas sobre implantação, integração com ERP e
                segurança.
              </p>
              <Link
                href={sim.contactHref}
                className="nx-mono mt-6 inline-block border-2 border-[var(--nx-ink)] bg-[var(--nx-ink)] px-5 py-3 text-xs font-bold tracking-[0.14em] text-[var(--nx-volt)] uppercase transition-colors hover:bg-[var(--nx-paper)] hover:text-[var(--nx-ink)]"
              >
                CONVERSAR COM ENGENHEIRO →
              </Link>
            </div>

            <div className="divide-y-2 divide-[var(--nx-ink)] border-y-2 border-[var(--nx-ink)] bg-[var(--nx-paper)] lg:col-span-8">
              {FAQS.map((item, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? -1 : idx)}
                      aria-expanded={open}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-bold hover:bg-[var(--nx-volt)]"
                    >
                      <span className="text-sm md:text-base">{item.q}</span>
                      <span className="nx-mono shrink-0 text-lg font-bold">
                        {open ? "−" : "+"}
                      </span>
                    </button>
                    {open && (
                      <div className="nx-faq-open border-t border-[var(--nx-ink)]/20 px-5 py-4 text-sm leading-relaxed font-medium">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <footer className="nx-mono mt-14 flex flex-wrap items-center justify-between gap-4 border-t-2 border-[var(--nx-ink)] pt-5 text-[11px] font-bold uppercase">
            <span>NEXA · O SISTEMA OPERACIONAL DO SEU CRESCIMENTO</span>
            <span>DADOS · PESSOAS · PROCESSOS</span>
          </footer>
        </section>
      </main>
    </div>
  );
}
