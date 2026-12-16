"use client";

import React, { useCallback, useMemo, useRef, useState } from "react";
import MiniHubMenu from "@/components/MiniHubMenu";
import {
  Activity,
  computeDensifyProtocol,
  Diet,
  Goal,
  Sex,
  TrainTime,
} from "./densifyMath";

const GOALS: { id: Goal; label: string; tag: string }[] = [
  { id: "hipertrofia", label: "HIPERTROFIA", tag: "+10% SUPERÁVIT" },
  { id: "manutencao", label: "MANUTENÇÃO", tag: "0% ESTÁVEL" },
  { id: "emagrecimento", label: "DÉFICIT", tag: "-18% CORTE" },
];

const DIETS: { id: Diet; label: string }[] = [
  { id: "onivoro", label: "ONÍVORO" },
  { id: "ovolacto", label: "OVOLACTO" },
  { id: "vegetariano", label: "VEGETARIANO" },
  { id: "vegano", label: "VEGANO" },
];

const ACTIVITIES: { id: Activity; label: string; factor: string }[] = [
  { id: "sedentario", label: "BAIXA", factor: "1.20x" },
  { id: "leve", label: "LEVE", factor: "1.38x" },
  { id: "moderado", label: "MODERADA", factor: "1.55x" },
  { id: "alto", label: "ALTA", factor: "1.73x" },
];

const TIME_BLOCKS: {
  id: TrainTime;
  label: string;
  effectivePct: number;
  idlePct: number;
  adherencePct: number;
  summary: string;
}[] = [
  {
    id: 20,
    label: "20 MIN",
    effectivePct: 86,
    idlePct: 14,
    adherencePct: 96,
    summary: "5 sessões curtas/semana. Zero aquecimento inflado, foco em 2–3 compostos em RIR 1–2.",
  },
  {
    id: 40,
    label: "40 MIN",
    effectivePct: 82,
    idlePct: 18,
    adherencePct: 92,
    summary: "Ponto ótimo de densidade: 4 sessões/semana entregando 56 séries efetivas sem fadiga lixo.",
  },
  {
    id: 60,
    label: "60 MIN",
    effectivePct: 74,
    idlePct: 26,
    adherencePct: 78,
    summary: "3 sessões densas/semana para quem prefere menos idas à academia com maior volume por sessão.",
  },
];

const FIELD_LOGS = [
  {
    code: "LOG 01",
    person: "RAFAEL M. · ENG. SOFTWARE, 34",
    before: "85 MIN · 3X/SEM",
    after: "40 MIN · 4X/SEM",
    delta: "+14% CARGA EM 12 SEMANAS",
    note: "Cortei metade do tempo de academia mantendo o mesmo volume efetivo de séries próximas da falha.",
  },
  {
    code: "LOG 02",
    person: "CAMILA S. · MÉDICA PLANTONISTA, 31",
    before: "0–1X/SEM (INCONSISTENTE)",
    after: "20 MIN · 5X/SEM",
    delta: "94% ADESÃO NO TRIMESTRE",
    note: "Treino de 20 minutos entre plantões eliminou a desculpa do tempo. Os macros travados seguraram massa magra.",
  },
  {
    code: "LOG 03",
    person: "BRUNO T. · FUNDADOR, 38",
    before: "70 MIN · VOLUME EXCESSIVO",
    after: "40 MIN · 4X/SEM",
    delta: "-6.4 KG GORDURA / FORÇA MANTIDA",
    note: "O déficit de 18% com proteína calibrada em 2.0 g/kg manteve supino e agachamento intactos durante o corte.",
  },
];

export default function DensifyLanding() {
  const [soundOn, setSoundOn] = useState(false);
  const [goal, setGoal] = useState<Goal>("hipertrofia");
  const [sex, setSex] = useState<Sex>("masculino");
  const [age, setAge] = useState(32);
  const [height, setHeight] = useState(176);
  const [weight, setWeight] = useState(78);
  const [activity, setActivity] = useState<Activity>("moderado");
  const [diet, setDiet] = useState<Diet>("onivoro");
  const [time, setTime] = useState<TrainTime>(40);

  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState("");
  const [passCode, setPassCode] = useState<string | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);

  // Mechanical metallic detent click via Web Audio API (opt-in via SOM: ON)
  const playClick = useCallback(
    (freq = 920) => {
      if (!soundOn || typeof window === "undefined") return;
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return;
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioCtx();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === "suspended") ctx.resume();

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 0.018);

        gain.gain.setValueAtTime(0.14, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.02);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.022);
      } catch {
        // Ignore audio errors on restricted devices
      }
    },
    [soundOn]
  );

  const result = useMemo(
    () =>
      computeDensifyProtocol({
        goal,
        diet,
        time,
        sex,
        age,
        height,
        weight,
        activity,
      }),
    [goal, diet, time, sex, age, height, weight, activity]
  );

  const activeTimeBlock =
    TIME_BLOCKS.find((b) => b.id === time) ?? TIME_BLOCKS[1];

  const handleCopyProtocol = useCallback(() => {
    playClick(1280);
    const text = [
      `DENSIFY PROTOCOLO CALIBRADO`,
      `Objetivo: ${goal.toUpperCase()} | Bloco: ${time} MIN (${result.trainDays}x/semana)`,
      `Perfil: ${sex}, ${age} anos, ${height} cm, ${weight} kg | Dieta: ${diet}`,
      `Meta Calórica: ${result.kcal} kcal/dia (TMB ${result.bmr} | TDEE ${result.tdee})`,
      `Macros: Proteína ${result.protein}g (${result.proteinPerKg}g/kg) | Carbo ${result.carbs}g | Gordura ${result.fat}g`,
      `Fibras: ${result.fiber}g | Água: ${result.water}L/dia`,
      `Volume Efetivo: ${result.effectiveSetsPerSession} séries/sessão (${result.weeklyEffectiveSets}/sem) | Descanso ${result.restWindow}`,
    ].join("\n");

    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }, [age, diet, goal, height, playClick, result, sex, time, weight]);

  const handleAccessSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    playClick(1320);
    const hash = Math.abs(
      email
        .trim()
        .split("")
        .reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) | 0, 17)
    );
    setPassCode(`DNS-${time}-${String((hash % 8999) + 1000)}`);
    setEmail("");
  };

  return (
    <div className="relative w-full">
      <MiniHubMenu />

      {/* ====================================================================
          TOP INSTRUMENT HEADER (Hard hairline, zero pills)
         ==================================================================== */}
      <header className="sticky top-0 z-40 border-b-2 border-[var(--df-ink)] bg-[var(--df-surface)]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3 md:pl-14 md:pr-8">
          <div className="flex items-center gap-4">
            <span className="df-display text-2xl font-black tracking-[0.06em] uppercase">
              DENSIFY
            </span>
            <span className="df-mono hidden border-l-2 border-[var(--df-ink)] pl-4 text-[11px] font-bold tracking-[0.14em] uppercase sm:inline">
              BLOCO {time} MIN · {result.trainDays}X/SEM
            </span>
          </div>

          <nav className="df-mono flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] uppercase md:gap-4">
            <a
              href="#metodo"
              className="df-detent hidden px-2 py-1 hover:bg-[var(--df-ink)] hover:text-[var(--df-surface)] md:inline-block"
            >
              MÉTODO
            </a>
            <a
              href="#bancada"
              className="df-detent px-2 py-1 hover:bg-[var(--df-ink)] hover:text-[var(--df-surface)]"
            >
              BANCADA
            </a>
            <a
              href="#campo"
              className="df-detent hidden px-2 py-1 hover:bg-[var(--df-ink)] hover:text-[var(--df-surface)] md:inline-block"
            >
              CAMPO
            </a>
            <button
              type="button"
              onClick={() => setSoundOn((v) => !v)}
              aria-pressed={soundOn}
              className={`df-detent cursor-pointer border-2 border-[var(--df-ink)] px-2.5 py-1 ${
                soundOn
                  ? "bg-[var(--df-signal)] text-[var(--df-ink)]"
                  : "bg-transparent text-[var(--df-ink)]"
              }`}
            >
              SOM: {soundOn ? "ON" : "OFF"}
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px]">
        {/* ====================================================================
            SECTION 01 — CALIBRATED HERO ([type] Vertical rotated 40MIN column)
           ==================================================================== */}
        <section className="grid grid-cols-1 border-b-2 border-[var(--df-ink)] md:grid-cols-[84px_1fr_420px] lg:grid-cols-[104px_1fr_480px]">
          {/* Vertical Rotated Calibration Column */}
          <div className="relative hidden flex-col items-end justify-between border-r-2 border-[var(--df-ink)] bg-[var(--df-surface-2)] py-6 pr-4 pl-10 md:flex">
            <div className="df-ruler-y absolute top-0 right-0 bottom-0 w-2.5 opacity-60" />
            <span className="df-mono text-[10px] font-bold tracking-[0.18em]">
              01
            </span>
            <span className="df-display df-vertical-type text-5xl leading-none font-black tracking-[-0.02em] uppercase lg:text-6xl">
              {time}MIN · DENSIFY
            </span>
            <span className="h-3 w-3 bg-[var(--df-signal)]" />
          </div>

          {/* Main Asymmetric Headline & Precision Copy */}
          <div className="flex flex-col justify-between gap-8 border-b-2 border-[var(--df-ink)] px-4 py-8 md:border-r-2 md:border-b-0 md:px-10 md:py-12">
            <div>
              <h1 className="df-display text-[clamp(3.3rem,8.4vw,7.4rem)] leading-[0.86] font-black tracking-[-0.02em] uppercase">
                HIPERTROFIA REAL.
                <br />
                <span className="text-[var(--df-signal)]">40 MINUTOS.</span>
                <br />
                ZERO VOLUME LIXO.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed font-medium text-[var(--df-ink-muted)] md:text-lg">
                Protocolo calibrado para rotinas impossíveis. Cortamos o repouso
                ocioso e as séries redundantes para concentrar estímulo mecânico
                efetivo e macros exatos em blocos de 20, 40 ou 60 minutos.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#bancada"
                  onClick={() => playClick(1040)}
                  className="df-detent df-mono inline-flex items-center gap-3 border-2 border-[var(--df-ink)] bg-[var(--df-ink)] px-6 py-3.5 text-xs font-bold tracking-[0.16em] text-[var(--df-surface)] uppercase hover:bg-[var(--df-signal)] hover:text-[var(--df-ink)]"
                >
                  CALIBRAR MEU PROTOCOLO ↓
                </a>
                <a
                  href="#metodo"
                  onClick={() => playClick(840)}
                  className="df-detent df-mono inline-flex items-center border-2 border-[var(--df-ink)] px-5 py-3.5 text-xs font-bold tracking-[0.16em] uppercase hover:bg-[var(--df-ink)] hover:text-[var(--df-surface)]"
                >
                  VER COMPARATIVO
                </a>
              </div>

              {/* Calibrated Key Telemetry Strip */}
              <div className="df-mono grid grid-cols-3 border-t-2 border-[var(--df-ink)] pt-4 text-xs">
                <div className="border-r border-[var(--df-ink)] pr-3">
                  <span className="block text-[10px] font-bold text-[var(--df-ink-muted)]">
                    ESTÍMULO EFETIVO
                  </span>
                  <span className="df-display text-2xl font-black md:text-3xl">
                    RIR 1–2
                  </span>
                </div>
                <div className="border-r border-[var(--df-ink)] px-3">
                  <span className="block text-[10px] font-bold text-[var(--df-ink-muted)]">
                    EQUAÇÃO BASE
                  </span>
                  <span className="df-display text-2xl font-black md:text-3xl">
                    MIFFLIN + ISSN
                  </span>
                </div>
                <div className="pl-3">
                  <span className="block text-[10px] font-bold text-[var(--df-ink-muted)]">
                    TEMPO CORTADO
                  </span>
                  <span className="df-display text-2xl font-black text-[var(--df-signal)] md:text-3xl">
                    -52%
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Plate — Cast Iron & Magnesium Chalk */}
          <div className="relative flex flex-col justify-between bg-[var(--df-surface-2)]">
            <div className="relative aspect-[3/4] w-full overflow-hidden md:aspect-auto md:h-full">
              <img
                src="/assets/densify/iron-chalk.jpg"
                alt="Anilha de ferro fundido e barra recartilhada com pó de magnésio"
                className="h-full w-full object-cover"
              />
              {/* Precision crosshair registration corner */}
              <div className="df-mono pointer-events-none absolute top-3 left-3 border-2 border-[var(--df-ink)] bg-[var(--df-surface)] px-2.5 py-1 text-[10px] font-bold tracking-[0.16em] uppercase">
                TENSÃO MECÂNICA · ALTA CARGA
              </div>
              <div className="df-mono pointer-events-none absolute right-3 bottom-3 border-2 border-[var(--df-ink)] bg-[var(--df-ink)] px-2.5 py-1 text-[10px] font-bold tracking-[0.16em] text-[var(--df-surface)] uppercase">
                40.0 MIN
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 02 — MECHANICAL DENSITY COMPARATOR (Stepped Bars + Athlete)
           ==================================================================== */}
        <section
          id="metodo"
          className="grid grid-cols-1 border-b-2 border-[var(--df-ink)] md:grid-cols-[84px_1fr] lg:grid-cols-[104px_1fr]"
        >
          {/* Vertical Index Rail */}
          <div className="hidden flex-col items-center justify-between border-r-2 border-[var(--df-ink)] py-8 md:flex">
            <span className="df-mono text-[10px] font-bold">02</span>
            <span className="df-mono df-vertical-type text-xs font-bold tracking-[0.24em] uppercase">
              MÉTODO · DENSIDADE MECÂNICA
            </span>
            <span className="df-mono text-[10px] font-bold">RIR</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Mechanical Block Switcher & Stepped Bars */}
            <div className="flex flex-col justify-between gap-6 border-b-2 border-[var(--df-ink)] p-4 md:p-10 lg:col-span-6 lg:border-r-2 lg:border-b-0">
              <div>
                <p className="df-mono text-[11px] font-bold tracking-[0.16em] uppercase text-[var(--df-ink-muted)]">
                  COMPARATIVO DE EFICIÊNCIA
                </p>
                <h2 className="df-display mt-2 text-4xl leading-[0.9] font-black uppercase md:text-6xl">
                  90 MIN DE ACADEMIA COMUM CABEM EM {time} MINUTOS.
                </h2>
                <p className="mt-3 text-sm leading-relaxed font-medium text-[var(--df-ink-muted)]">
                  {activeTimeBlock.summary}
                </p>
              </div>

              {/* 3-Detent Mechanical Selector */}
              <div>
                <span className="df-mono mb-2 block text-[10px] font-bold tracking-[0.16em] uppercase">
                  SELECIONE O BLOCO DE TEMPO
                </span>
                <div className="flex border-2 border-[var(--df-ink)]">
                  {TIME_BLOCKS.map((blk) => {
                    const active = blk.id === time;
                    return (
                      <button
                        key={blk.id}
                        type="button"
                        onClick={() => {
                          playClick(980);
                          setTime(blk.id);
                        }}
                        className={`df-detent df-mono flex-1 cursor-pointer border-r-2 border-[var(--df-ink)] py-3 text-xs font-bold tracking-[0.14em] uppercase last:border-r-0 ${
                          active
                            ? "bg-[var(--df-signal)] text-[var(--df-ink)]"
                            : "bg-[var(--df-surface)] text-[var(--df-ink)] hover:bg-[var(--df-ink)] hover:text-[var(--df-surface)]"
                        }`}
                      >
                        {blk.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Stepped Mechanical Comparison Bars */}
              <div className="df-mono space-y-4 border-t-2 border-[var(--df-ink)] pt-5 text-xs">
                <div>
                  <div className="mb-1 flex justify-between font-bold">
                    <span>DENSIFY ({time} MIN) · TEMPO EM SÉRIES EFETIVAS</span>
                    <span className="text-[var(--df-signal)]">
                      {activeTimeBlock.effectivePct}%
                    </span>
                  </div>
                  <div className="h-5 w-full border-2 border-[var(--df-ink)] bg-[var(--df-surface-2)]">
                    <div
                      className="df-bar-step h-full bg-[var(--df-signal)]"
                      style={{ width: `${activeTimeBlock.effectivePct}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex justify-between font-bold">
                    <span>TREINO TRADICIONAL (90 MIN) · TEMPO EFETIVO</span>
                    <span>38%</span>
                  </div>
                  <div className="h-5 w-full border-2 border-[var(--df-ink)] bg-[var(--df-surface-2)]">
                    <div
                      className="df-bar-step h-full bg-[var(--df-ink)]"
                      style={{ width: "38%" }}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex justify-between font-bold">
                    <span>ADERÊNCIA EM 12 SEMANAS (ROTINA EXECUTIVA)</span>
                    <span>{activeTimeBlock.adherencePct}%</span>
                  </div>
                  <div className="h-5 w-full border-2 border-[var(--df-ink)] bg-[var(--df-surface-2)]">
                    <div
                      className="df-bar-step h-full bg-[var(--df-ink)]"
                      style={{ width: `${activeTimeBlock.adherencePct}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Editorial Athlete Photo + Calibrated Ruler Footer */}
            <div className="flex flex-col justify-between bg-[var(--df-surface-2)] lg:col-span-6">
              <div className="relative aspect-[16/10] w-full flex-1 overflow-hidden">
                <img
                  src="/assets/densify/athlete-telemetry.jpg"
                  alt="Atleta em treino de alta tensão em laboratório minimalista"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="df-mono flex items-center justify-between border-t-2 border-[var(--df-ink)] bg-[var(--df-surface)] px-4 py-3 text-[11px] font-bold uppercase md:px-6">
                <span>DESCANSO CONTROLADO: {result.restWindow}</span>
                <span>{result.weeklyEffectiveSets} SÉRIES EFETIVAS / SEM</span>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 03 — LIVE BIOMECHANICAL BENCH (Signature Interaction)
           ==================================================================== */}
        <section
          id="bancada"
          className="grid grid-cols-1 border-b-2 border-[var(--df-ink)] md:grid-cols-[84px_1fr] lg:grid-cols-[104px_1fr]"
        >
          {/* Vertical Index Rail */}
          <div className="hidden flex-col items-center justify-between border-r-2 border-[var(--df-ink)] bg-[var(--df-surface-2)] py-8 md:flex">
            <span className="df-mono text-[10px] font-bold">03</span>
            <span className="df-mono df-vertical-type text-xs font-bold tracking-[0.24em] uppercase">
              BANCADA BIOMECÂNICA · AO VIVO
            </span>
            <span className="h-2.5 w-2.5 bg-[var(--df-signal)]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* LEFT: Hardware Control Deck */}
            <div className="space-y-6 bg-[var(--df-surface-2)] p-4 md:p-10 lg:col-span-7 lg:border-r-2 lg:border-[var(--df-ink)]">
              <div className="flex flex-wrap items-end justify-between gap-2 border-b-2 border-[var(--df-ink)] pb-4">
                <div>
                  <p className="df-mono text-[11px] font-bold tracking-[0.16em] uppercase text-[var(--df-ink-muted)]">
                    SIMULADOR MIFFLIN-ST JEOR + ISSN
                  </p>
                  <h2 className="df-display mt-1 text-4xl leading-none font-black uppercase md:text-5xl">
                    BANCADA DE PROTOCOLO
                  </h2>
                </div>
                <span className="df-mono text-[11px] font-bold uppercase">
                  RECÁLCULO INSTANTÂNEO
                </span>
              </div>

              {/* 1. Objetivo */}
              <div>
                <label className="df-mono mb-2 block text-[10px] font-bold tracking-[0.16em] uppercase">
                  01 · OBJETIVO METABÓLICO
                </label>
                <div className="flex flex-col border-2 border-[var(--df-ink)] sm:flex-row">
                  {GOALS.map((g) => {
                    const active = g.id === goal;
                    return (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => {
                          playClick(920);
                          setGoal(g.id);
                        }}
                        className={`df-detent df-mono flex-1 cursor-pointer border-b-2 border-[var(--df-ink)] px-3 py-2.5 text-left last:border-b-0 sm:border-r-2 sm:border-b-0 sm:last:border-r-0 ${
                          active
                            ? "bg-[var(--df-ink)] text-[var(--df-surface)]"
                            : "bg-[var(--df-surface)] text-[var(--df-ink)] hover:bg-[var(--df-ink)] hover:text-[var(--df-surface)]"
                        }`}
                      >
                        <span className="block text-xs font-bold">{g.label}</span>
                        <span
                          className={`block text-[10px] ${
                            active ? "text-[var(--df-signal)]" : "text-[var(--df-ink-muted)]"
                          }`}
                        >
                          {g.tag}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Sexo & Dieta */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="df-mono mb-2 block text-[10px] font-bold tracking-[0.16em] uppercase">
                    02 · PERFIL BIOLÓGICO
                  </label>
                  <div className="flex border-2 border-[var(--df-ink)]">
                    {(["masculino", "feminino"] as Sex[]).map((s) => {
                      const active = s === sex;
                      return (
                        <button
                          key={s}
                          type="button"
                          onClick={() => {
                            playClick(860);
                            setSex(s);
                          }}
                          className={`df-detent df-mono flex-1 cursor-pointer border-r-2 border-[var(--df-ink)] py-2.5 text-xs font-bold uppercase last:border-r-0 ${
                            active
                              ? "bg-[var(--df-ink)] text-[var(--df-surface)]"
                              : "bg-[var(--df-surface)]"
                          }`}
                        >
                          {s}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="df-mono mb-2 block text-[10px] font-bold tracking-[0.16em] uppercase">
                    03 · PADRÃO ALIMENTAR
                  </label>
                  <div className="grid grid-cols-2 border-2 border-[var(--df-ink)]">
                    {DIETS.map((d, i) => {
                      const active = d.id === diet;
                      return (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => {
                            playClick(900);
                            setDiet(d.id);
                          }}
                          className={`df-detent df-mono cursor-pointer py-2 text-[11px] font-bold uppercase ${
                            i % 2 === 0 ? "border-r-2 border-[var(--df-ink)]" : ""
                          } ${i < 2 ? "border-b-2 border-[var(--df-ink)]" : ""} ${
                            active
                              ? "bg-[var(--df-ink)] text-[var(--df-surface)]"
                              : "bg-[var(--df-surface)]"
                          }`}
                        >
                          {d.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 3. Biometria Mecânica (Peso, Altura, Idade) */}
              <div className="space-y-4 border-2 border-[var(--df-ink)] bg-[var(--df-surface)] p-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {/* Peso */}
                  <div>
                    <div className="df-mono mb-1 flex items-center justify-between text-[11px] font-bold">
                      <span>PESO</span>
                      <span>{weight} KG</span>
                    </div>
                    <input
                      type="range"
                      min={42}
                      max={150}
                      value={weight}
                      onChange={(e) => {
                        playClick(740);
                        setWeight(Number(e.target.value));
                      }}
                      aria-label="Peso em quilogramas"
                      className="df-range"
                    />
                  </div>

                  {/* Altura */}
                  <div>
                    <div className="df-mono mb-1 flex items-center justify-between text-[11px] font-bold">
                      <span>ALTURA</span>
                      <span>{height} CM</span>
                    </div>
                    <input
                      type="range"
                      min={145}
                      max={210}
                      value={height}
                      onChange={(e) => {
                        playClick(780);
                        setHeight(Number(e.target.value));
                      }}
                      aria-label="Altura em centímetros"
                      className="df-range"
                    />
                  </div>

                  {/* Idade */}
                  <div>
                    <div className="df-mono mb-1 flex items-center justify-between text-[11px] font-bold">
                      <span>IDADE</span>
                      <span>{age} ANOS</span>
                    </div>
                    <input
                      type="range"
                      min={18}
                      max={70}
                      value={age}
                      onChange={(e) => {
                        playClick(820);
                        setAge(Number(e.target.value));
                      }}
                      aria-label="Idade em anos"
                      className="df-range"
                    />
                  </div>
                </div>
                <div className="df-ruler-x h-2 w-full opacity-40" />
              </div>

              {/* 4. Atividade */}
              <div>
                <label className="df-mono mb-2 block text-[10px] font-bold tracking-[0.16em] uppercase">
                  04 · NÍVEL DE ATIVIDADE DIÁRIA
                </label>
                <div className="flex border-2 border-[var(--df-ink)]">
                  {ACTIVITIES.map((a) => {
                    const active = a.id === activity;
                    return (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => {
                          playClick(950);
                          setActivity(a.id);
                        }}
                        className={`df-detent df-mono flex-1 cursor-pointer border-r-2 border-[var(--df-ink)] py-2.5 text-center last:border-r-0 ${
                          active
                            ? "bg-[var(--df-ink)] text-[var(--df-surface)]"
                            : "bg-[var(--df-surface)]"
                        }`}
                      >
                        <span className="block text-[11px] font-bold">{a.label}</span>
                        <span
                          className={`block text-[10px] ${
                            active ? "text-[var(--df-signal)]" : "text-[var(--df-ink-muted)]"
                          }`}
                        >
                          {a.factor}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT: Dark Graphite Odometer Telemetry Display (#0E0F11) */}
            <div className="flex flex-col justify-between gap-6 bg-[var(--df-ink)] p-5 text-[var(--df-surface)] md:p-10 lg:col-span-5">
              <div>
                <div className="df-mono flex items-center justify-between border-b border-white/20 pb-3 text-[10px] font-bold tracking-[0.18em] uppercase">
                  <span className="text-[var(--df-signal)]">SAÍDA CALIBRADA</span>
                  <span>
                    {time} MIN · {result.trainDays}X/SEM
                  </span>
                </div>

                {/* Main Mechanical Kcal Odometer */}
                <div key={result.kcal} className="df-odometer-snap mt-5">
                  <span className="df-mono block text-[10px] tracking-[0.18em] text-white/60 uppercase">
                    META ENERGÉTICA DIÁRIA
                  </span>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="df-display text-7xl leading-none font-black tabular-nums md:text-8xl">
                      {result.kcal}
                    </span>
                    <span className="df-mono text-sm font-bold text-[var(--df-signal)]">
                      KCAL/DIA
                    </span>
                  </div>
                  <p className="df-mono mt-2 text-[11px] text-white/70">
                    TMB {result.bmr} · TDEE {result.tdee} · AJUSTE{" "}
                    {result.adjustment > 0
                      ? `+${result.adjustment}`
                      : result.adjustment}{" "}
                    KCAL
                  </p>
                </div>

                {/* Segmented Macro Distribution Bar */}
                <div className="mt-6">
                  <div className="df-mono mb-1.5 flex justify-between text-[10px] font-bold uppercase">
                    <span className="text-[var(--df-signal)]">
                      PROT {result.proteinPct}%
                    </span>
                    <span>CARBO {result.carbsPct}%</span>
                    <span className="text-white/65">GORD {result.fatPct}%</span>
                  </div>
                  <div className="flex h-4 w-full gap-1">
                    <div
                      className="df-bar-step h-full bg-[var(--df-signal)]"
                      style={{ width: `${result.proteinPct}%` }}
                    />
                    <div
                      className="df-bar-step h-full bg-[var(--df-surface)]"
                      style={{ width: `${result.carbsPct}%` }}
                    />
                    <div
                      className="df-bar-step h-full bg-white/35"
                      style={{ width: `${result.fatPct}%` }}
                    />
                  </div>
                </div>

                {/* Exact Grams Ledger */}
                <dl className="df-mono mt-6 divide-y divide-white/15 border-y border-white/15 text-xs">
                  <div className="flex justify-between py-2.5">
                    <dt className="text-white/70">PROTEÍNA ({result.proteinPerKg} g/kg)</dt>
                    <dd className="font-bold text-[var(--df-signal)] tabular-nums">
                      {result.protein} G
                    </dd>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <dt className="text-white/70">CARBOIDRATOS</dt>
                    <dd className="font-bold tabular-nums">{result.carbs} G</dd>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <dt className="text-white/70">GORDURAS</dt>
                    <dd className="font-bold tabular-nums">{result.fat} G</dd>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <dt className="text-white/70">FIBRAS / HIDRATAÇÃO</dt>
                    <dd className="font-bold tabular-nums">
                      {result.fiber} G · {result.water} L
                    </dd>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <dt className="text-white/70">VOLUME EFETIVO SEMANAL</dt>
                    <dd className="font-bold tabular-nums">
                      {result.weeklyEffectiveSets} SÉRIES ({result.effectiveSetsPerSession}/SESSÃO)
                    </dd>
                  </div>
                </dl>
              </div>

              <button
                type="button"
                onClick={handleCopyProtocol}
                className="df-detent df-mono w-full cursor-pointer border-2 border-[var(--df-signal)] bg-[var(--df-signal)] py-3.5 text-xs font-bold tracking-[0.16em] text-[var(--df-ink)] uppercase hover:bg-[var(--df-surface)] hover:border-[var(--df-surface)]"
              >
                {copied ? "PROTOCOLO COPIADO ✓" : "COPIAR PROTOCOLO (.TXT)"}
              </button>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 04 — NUTRITION & FIELD LOGS (macro-fuel.jpg + Raw Logs)
           ==================================================================== */}
        <section
          id="campo"
          className="grid grid-cols-1 border-b-2 border-[var(--df-ink)] md:grid-cols-[84px_1fr] lg:grid-cols-[104px_1fr]"
        >
          <div className="hidden flex-col items-center justify-between border-r-2 border-[var(--df-ink)] py-8 md:flex">
            <span className="df-mono text-[10px] font-bold">04</span>
            <span className="df-mono df-vertical-type text-xs font-bold tracking-[0.24em] uppercase">
              NUTRIÇÃO & REGISTROS DE CAMPO
            </span>
            <span className="df-mono text-[10px] font-bold">ISSN</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Macro Fuel Architectural Photo */}
            <div className="flex flex-col justify-between border-b-2 border-[var(--df-ink)] bg-[var(--df-surface-2)] lg:col-span-5 lg:border-r-2 lg:border-b-0">
              <div className="aspect-square w-full overflow-hidden">
                <img
                  src="/assets/densify/macro-fuel.jpg"
                  alt="Refeição de alta densidade proteica em bandeja de aço escovado"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="border-t-2 border-[var(--df-ink)] p-4 md:p-6">
                <p className="df-mono text-[10px] font-bold tracking-[0.16em] uppercase text-[var(--df-ink-muted)]">
                  COMBUSTÍVEL DE ALTA DENSIDADE
                </p>
                <p className="mt-1 text-sm font-medium">
                  Sem marmitas gourmet complexas: proteína por quilo travada e
                  carboidrato concentrado no peri-treino.
                </p>
              </div>
            </div>

            {/* Right Raw Field Logs (Zero testimonial bubble cards) */}
            <div className="flex flex-col justify-between p-4 md:p-10 lg:col-span-7">
              <div>
                <p className="df-mono text-[11px] font-bold tracking-[0.16em] uppercase text-[var(--df-ink-muted)]">
                  AUDITORIA DE RESULTADOS REAIS
                </p>
                <h2 className="df-display mt-1 text-4xl leading-none font-black uppercase md:text-5xl">
                  REGISTROS DE CAMPO
                </h2>
              </div>

              <div className="mt-6 divide-y-2 divide-[var(--df-ink)] border-y-2 border-[var(--df-ink)]">
                {FIELD_LOGS.map((log) => (
                  <article key={log.code} className="py-5">
                    <div className="df-mono flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold uppercase">
                      <span>
                        {log.code} · {log.person}
                      </span>
                      <span className="bg-[var(--df-ink)] px-2 py-0.5 text-[var(--df-signal)]">
                        {log.delta}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed font-medium text-[var(--df-ink-muted)]">
                      “{log.note}”
                    </p>
                    <div className="df-mono mt-2.5 flex flex-wrap gap-4 text-[10px] font-bold uppercase">
                      <span>ANTES: {log.before}</span>
                      <span>→</span>
                      <span className="text-[var(--df-signal)]">
                        DEPOIS: {log.after}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 05 — DIRECT ACCESS BAR & SPEC FOOTER
           ==================================================================== */}
        <section className="bg-[var(--df-ink)] px-4 py-10 text-[var(--df-surface)] md:pl-14 md:pr-8 md:py-14">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="df-mono text-[11px] font-bold tracking-[0.18em] text-[var(--df-signal)] uppercase">
                ACESSO AO APLICATIVO · TURMA ATUAL
              </p>
              <h2 className="df-display mt-2 text-5xl leading-[0.88] font-black uppercase md:text-6xl">
                LEVE O PROTOCOLO {time} MIN PARA O TREINO DE AMANHÃ.
              </h2>
            </div>

            <div className="lg:col-span-6">
              {passCode ? (
                <div className="flex flex-col items-start justify-between gap-3 border-2 border-[var(--df-signal)] bg-[var(--df-signal)] p-4 text-[var(--df-ink)] sm:flex-row sm:items-center">
                  <div>
                    <span className="df-mono block text-[10px] font-bold tracking-[0.16em] uppercase">
                      ACESSO LIBERADO · BLOCO {time} MIN ({result.kcal} KCAL)
                    </span>
                    <span className="df-display text-3xl font-black">
                      PASSE #{passCode}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPassCode(null)}
                    className="df-detent df-mono cursor-pointer border-2 border-[var(--df-ink)] px-3 py-1.5 text-[11px] font-bold uppercase"
                  >
                    NOVO E-MAIL
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleAccessSubmit}
                  className="flex flex-col gap-2 sm:flex-row"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="SEU@EMAIL.COM"
                    aria-label="Seu e-mail para liberar o protocolo Densify"
                    className="df-mono flex-1 border-2 border-white/35 bg-transparent px-4 py-3.5 text-xs font-bold tracking-[0.12em] text-white uppercase placeholder:text-white/50"
                  />
                  <button
                    type="submit"
                    className="df-detent df-mono cursor-pointer border-2 border-[var(--df-signal)] bg-[var(--df-signal)] px-6 py-3.5 text-xs font-bold tracking-[0.16em] text-[var(--df-ink)] uppercase hover:bg-[var(--df-surface)] hover:border-[var(--df-surface)]"
                  >
                    LIBERAR ACESSO →
                  </button>
                </form>
              )}
            </div>
          </div>

          <footer className="df-mono mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-[10px] tracking-[0.14em] text-white/60 uppercase">
            <span>DENSIFY · INSTRUMENTO DE HIPERTROFIA DE ALTA DENSIDADE</span>
            <span>MIFFLIN-ST JEOR · ISSN 1.4–2.0 G/KG · RIR 1–2</span>
          </footer>
        </section>
      </main>
    </div>
  );
}
