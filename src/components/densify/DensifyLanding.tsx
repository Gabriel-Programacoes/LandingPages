"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import MiniHubMenu from "@/components/MiniHubMenu";
import {
  Activity,
  computeDensifyProtocol,
  Diet,
  Goal,
  Sex,
  TrainTime,
} from "./densifyMath";

type ConsoleMode = "protocolo" | "cronometro" | "manual";

const GOALS: { id: Goal; label: string; tag: string }[] = [
  { id: "hipertrofia", label: "HIPERTROFIA", tag: "+10%" },
  { id: "manutencao", label: "MANUTENÇÃO", tag: "0%" },
  { id: "emagrecimento", label: "DÉFICIT", tag: "-18%" },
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

const SESSION_PHASES = [
  { range: "00–05 MIN", title: "AQUECIMENTO ESPECÍFICO", sets: "2 séries de aproximação" },
  { range: "05–18 MIN", title: "COMPOSTO PRINCIPAL A", sets: "4 séries · RIR 1–2 · 90s" },
  { range: "18–31 MIN", title: "COMPOSTO PRINCIPAL B", sets: "4 séries · RIR 1–2 · 75s" },
  { range: "31–40 MIN", title: "ACESSÓRIOS EM DENSIDADE", sets: "6 séries · RIR 1 · 60s" },
];

const FIELD_LOGS = [
  {
    code: "01",
    person: "RAFAEL M. · 34 ANOS",
    delta: "+14% CARGA · 12 SEM",
    note: "Cortou de 85 para 40 min mantendo 100% das séries próximas da falha.",
  },
  {
    code: "02",
    person: "CAMILA S. · 31 ANOS",
    delta: "94% ADESÃO",
    note: "Blocos de 20 min entre plantões eliminaram a inconsistência.",
  },
  {
    code: "03",
    person: "BRUNO T. · 38 ANOS",
    delta: "-6.4 KG · FORÇA MANTIDA",
    note: "Déficit de 18% com 2.0 g/kg de proteína preservou cargas máximas.",
  },
];

function formatClock(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function DensifyLanding() {
  const [mode, setMode] = useState<ConsoleMode>("protocolo");
  const [soundOn, setSoundOn] = useState(false);

  // Biomechanical bench state
  const [goal, setGoal] = useState<Goal>("hipertrofia");
  const [sex, setSex] = useState<Sex>("masculino");
  const [age, setAge] = useState(32);
  const [height, setHeight] = useState(176);
  const [weight, setWeight] = useState(78);
  const [activity, setActivity] = useState<Activity>("moderado");
  const [diet, setDiet] = useState<Diet>("onivoro");
  const [time, setTime] = useState<TrainTime>(40);
  const [copied, setCopied] = useState(false);

  // Live 40-min workout chronograph & rest timer state
  const [sessionSec, setSessionSec] = useState(40 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [restSec, setRestSec] = useState(0);

  const audioCtxRef = useRef<AudioContext | null>(null);

  const playClick = useCallback(
    (freq = 920) => {
      if (!soundOn || typeof window === "undefined") return;
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return;
        if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx();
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
        // Ignore audio errors
      }
    },
    [soundOn]
  );

  // Keep session timer synced when user switches 20/40/60 min while stopped
  useEffect(() => {
    if (!timerRunning) {
      setSessionSec(time * 60);
    }
  }, [time, timerRunning]);

  // Live 1-second mechanical chronograph tick
  useEffect(() => {
    if (!timerRunning && restSec <= 0) return;
    const id = window.setInterval(() => {
      if (timerRunning) {
        setSessionSec((s) => (s > 0 ? s - 1 : 0));
      }
      if (restSec > 0) {
        setRestSec((r) => {
          if (r === 1) playClick(1420);
          return r > 0 ? r - 1 : 0;
        });
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, restSec, playClick]);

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

  const handleCopyProtocol = useCallback(() => {
    playClick(1280);
    const text = [
      `DENSIFY-${time} · PROTOCOLO CALIBRADO`,
      `Objetivo: ${goal.toUpperCase()} | Bloco: ${time} MIN (${result.trainDays}x/sem)`,
      `Perfil: ${sex}, ${age}a, ${height}cm, ${weight}kg | Dieta: ${diet}`,
      `Meta: ${result.kcal} kcal/dia (TMB ${result.bmr} | TDEE ${result.tdee})`,
      `Macros: P ${result.protein}g (${result.proteinPerKg}g/kg) | C ${result.carbs}g | G ${result.fat}g`,
      `Fibras: ${result.fiber}g | Água: ${result.water}L/dia | ${result.weeklyEffectiveSets} séries efetivas/sem`,
    ].join("\n");
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }, [age, diet, goal, height, playClick, result, sex, time, weight]);

  return (
    <div className="relative min-h-[100dvh] w-full lg:h-[100dvh] lg:overflow-hidden">
      <MiniHubMenu />

      {/* ====================================================================
          PHYSICAL HARDWARE SPLIT-CONSOLE (Zero marketing navbar, zero hero-template!)
          Left: Anodized Aluminum Control Chassis | Middle: Vertical 40MIN Spine
          Right: Permanent Graphite Digital Odometer & Telemetry Unit
         ==================================================================== */}
      <div className="grid min-h-[100dvh] grid-cols-1 lg:h-[100dvh] lg:grid-cols-[1fr_64px_450px] xl:grid-cols-[1fr_72px_500px]">
        {/* ================================================================
            LEFT CHASSIS — INTERACTIVE INSTRUMENT MODES (Scrollable inside console)
           ================================================================ */}
        <section className="flex flex-col justify-between bg-[var(--df-surface)] lg:h-[100dvh] lg:overflow-y-auto">
          {/* Top Chassis Plate — Model Stamp & 3 Mechanical Mode Switches */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--df-ink)] bg-[var(--df-surface-2)] px-4 py-3 md:pl-14 md:pr-6">
            <div className="flex items-baseline gap-3">
              <h1 className="df-display text-3xl leading-none font-black tracking-[0.04em] uppercase">
                DENSIFY-{time}
              </h1>
              <span className="df-mono hidden text-[10px] font-bold tracking-[0.14em] text-[var(--df-ink-muted)] uppercase sm:inline">
                INSTRUMENTO DE HIPERTROFIA
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex border-2 border-[var(--df-ink)] bg-[var(--df-surface)]">
                {(
                  [
                    { id: "protocolo", label: "01 BANCADA" },
                    { id: "cronometro", label: "02 CRONÔMETRO" },
                    { id: "manual", label: "03 MANUAL" },
                  ] as { id: ConsoleMode; label: string }[]
                ).map((tab) => {
                  const active = tab.id === mode;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        playClick(1020);
                        setMode(tab.id);
                      }}
                      className={`df-detent df-mono cursor-pointer border-r-2 border-[var(--df-ink)] px-2.5 py-1.5 text-[10px] font-bold tracking-[0.12em] uppercase last:border-r-0 md:px-3.5 ${
                        active
                          ? "bg-[var(--df-ink)] text-[var(--df-surface)]"
                          : "hover:bg-[var(--df-signal)] hover:text-[var(--df-ink)]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setSoundOn((v) => !v)}
                aria-pressed={soundOn}
                className={`df-detent df-mono cursor-pointer border-2 border-[var(--df-ink)] px-2.5 py-1.5 text-[10px] font-bold uppercase ${
                  soundOn ? "bg-[var(--df-signal)]" : "bg-[var(--df-surface)]"
                }`}
              >
                SOM:{soundOn ? "ON" : "OFF"}
              </button>
            </div>
          </div>

          {/* ================= MODE 01: LIVE BIOMECHANICAL BENCH ================= */}
          {mode === "protocolo" && (
            <div className="flex flex-1 flex-col justify-between gap-5 p-4 md:pl-14 md:pr-8 md:py-6">
              {/* Top Specimen Strip + Block Selector */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-[180px_1fr]">
                <div className="aspect-[4/3] overflow-hidden border-2 border-[var(--df-ink)] bg-[var(--df-surface-2)] sm:aspect-auto sm:h-full">
                  <img
                    src="/assets/densify/iron-chalk.jpg"
                    alt="Anilha de ferro fundido e barra com pó de magnésio"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-col justify-between gap-3">
                  <div>
                    <h2 className="df-display text-4xl leading-[0.88] font-black uppercase md:text-5xl">
                      HIPERTROFIA EM{" "}
                      <span className="text-[var(--df-signal)]">
                        {time} MINUTOS.
                      </span>{" "}
                      ZERO VOLUME LIXO.
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed font-medium text-[var(--df-ink-muted)] md:text-sm">
                      Ajuste os pinos abaixo para calibrar TDEE, proteína ISSN e
                      volume efetivo semanal instantaneamente no painel ao lado.
                    </p>
                  </div>

                  {/* 3-Detent Time Block Switch */}
                  <div className="flex border-2 border-[var(--df-ink)]">
                    {([20, 40, 60] as TrainTime[]).map((t) => {
                      const active = t === time;
                      return (
                        <button
                          key={t}
                          type="button"
                          onClick={() => {
                            playClick(980);
                            setTime(t);
                          }}
                          className={`df-detent df-mono flex-1 cursor-pointer border-r-2 border-[var(--df-ink)] py-2 text-xs font-bold uppercase last:border-r-0 ${
                            active
                              ? "bg-[var(--df-signal)] text-[var(--df-ink)]"
                              : "bg-[var(--df-surface)] hover:bg-[var(--df-ink)] hover:text-[var(--df-surface)]"
                          }`}
                        >
                          {t} MIN
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Control Deck Grid */}
              <div className="space-y-4 border-2 border-[var(--df-ink)] bg-[var(--df-surface-2)] p-4">
                {/* Goal + Sex */}
                <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
                  <div className="md:col-span-8">
                    <span className="df-mono mb-1.5 block text-[10px] font-bold tracking-[0.14em] uppercase">
                      OBJETIVO
                    </span>
                    <div className="flex border-2 border-[var(--df-ink)]">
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
                            className={`df-detent df-mono flex-1 cursor-pointer border-r-2 border-[var(--df-ink)] py-2 text-center text-[10px] font-bold uppercase last:border-r-0 ${
                              active
                                ? "bg-[var(--df-ink)] text-[var(--df-surface)]"
                                : "bg-[var(--df-surface)]"
                            }`}
                          >
                            {g.label}{" "}
                            <span
                              className={
                                active ? "text-[var(--df-signal)]" : "opacity-60"
                              }
                            >
                              {g.tag}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="md:col-span-4">
                    <span className="df-mono mb-1.5 block text-[10px] font-bold tracking-[0.14em] uppercase">
                      PERFIL
                    </span>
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
                            className={`df-detent df-mono flex-1 cursor-pointer border-r-2 border-[var(--df-ink)] py-2 text-[10px] font-bold uppercase last:border-r-0 ${
                              active
                                ? "bg-[var(--df-ink)] text-[var(--df-surface)]"
                                : "bg-[var(--df-surface)]"
                            }`}
                          >
                            {s.slice(0, 4)}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Biometric Sliders */}
                <div className="grid grid-cols-1 gap-4 border-2 border-[var(--df-ink)] bg-[var(--df-surface)] p-3 sm:grid-cols-3">
                  <div>
                    <div className="df-mono flex justify-between text-[11px] font-bold">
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
                      aria-label="Peso em kg"
                      className="df-range"
                    />
                  </div>
                  <div>
                    <div className="df-mono flex justify-between text-[11px] font-bold">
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
                      aria-label="Altura em cm"
                      className="df-range"
                    />
                  </div>
                  <div>
                    <div className="df-mono flex justify-between text-[11px] font-bold">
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
                      aria-label="Idade"
                      className="df-range"
                    />
                  </div>
                </div>

                {/* Activity + Diet */}
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  <div>
                    <span className="df-mono mb-1.5 block text-[10px] font-bold tracking-[0.14em] uppercase">
                      ATIVIDADE DIÁRIA
                    </span>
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
                            className={`df-detent df-mono flex-1 cursor-pointer border-r-2 border-[var(--df-ink)] py-2 text-[10px] font-bold uppercase last:border-r-0 ${
                              active
                                ? "bg-[var(--df-ink)] text-[var(--df-surface)]"
                                : "bg-[var(--df-surface)]"
                            }`}
                          >
                            {a.label.slice(0, 3)}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <span className="df-mono mb-1.5 block text-[10px] font-bold tracking-[0.14em] uppercase">
                      DIETA
                    </span>
                    <div className="flex border-2 border-[var(--df-ink)]">
                      {DIETS.map((d) => {
                        const active = d.id === diet;
                        return (
                          <button
                            key={d.id}
                            type="button"
                            onClick={() => {
                              playClick(900);
                              setDiet(d.id);
                            }}
                            className={`df-detent df-mono flex-1 cursor-pointer border-r-2 border-[var(--df-ink)] py-2 text-[10px] font-bold uppercase last:border-r-0 ${
                              active
                                ? "bg-[var(--df-ink)] text-[var(--df-surface)]"
                                : "bg-[var(--df-surface)]"
                            }`}
                          >
                            {d.label.slice(0, 4)}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              <div className="df-ruler-x h-2 w-full opacity-40" />
            </div>
          )}

          {/* ================= MODE 02: LIVE 40-MIN CHRONOGRAPH ================= */}
          {mode === "cronometro" && (
            <div className="flex flex-1 flex-col justify-between gap-5 p-4 md:pl-14 md:pr-8 md:py-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                <div className="border-2 border-[var(--df-ink)] bg-[var(--df-ink)] p-5 text-[var(--df-surface)] md:col-span-7">
                  <div className="df-mono flex items-center justify-between text-[10px] font-bold tracking-[0.16em] uppercase">
                    <span className="text-[var(--df-signal)]">
                      CRONÔMETRO DE SESSÃO ({time} MIN)
                    </span>
                    <span>{timerRunning ? "EM CURSO" : "PRONTO"}</span>
                  </div>
                  <div className="df-display mt-2 text-7xl leading-none font-black tabular-nums md:text-8xl">
                    {formatClock(sessionSec)}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        playClick(1120);
                        setTimerRunning((v) => !v);
                      }}
                      className="df-detent df-mono cursor-pointer border-2 border-[var(--df-signal)] bg-[var(--df-signal)] px-4 py-2 text-xs font-bold text-[var(--df-ink)] uppercase"
                    >
                      {timerRunning ? "PAUSAR" : "INICIAR BLOCO"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        playClick(700);
                        setTimerRunning(false);
                        setSessionSec(time * 60);
                      }}
                      className="df-detent df-mono cursor-pointer border-2 border-white/35 px-3 py-2 text-xs font-bold uppercase"
                    >
                      ZERAR
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        playClick(1240);
                        setRestSec(75);
                      }}
                      className="df-detent df-mono cursor-pointer border-2 border-white/35 px-3 py-2 text-xs font-bold uppercase hover:border-[var(--df-signal)]"
                    >
                      {restSec > 0
                        ? `DESCANSO ${restSec}S`
                        : "DESCANSO 75S"}
                    </button>
                  </div>
                </div>

                <div className="overflow-hidden border-2 border-[var(--df-ink)] md:col-span-5">
                  <img
                    src="/assets/densify/athlete-telemetry.jpg"
                    alt="Atleta executando bloco de alta tensão"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="divide-y-2 divide-[var(--df-ink)] border-y-2 border-[var(--df-ink)]">
                {SESSION_PHASES.map((phase) => (
                  <div
                    key={phase.range}
                    className="df-mono flex flex-wrap items-center justify-between gap-2 py-3 text-xs"
                  >
                    <span className="font-bold text-[var(--df-signal)]">
                      {phase.range}
                    </span>
                    <span className="font-bold uppercase">{phase.title}</span>
                    <span className="text-[var(--df-ink-muted)]">
                      {phase.sets}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================= MODE 03: TECHNICAL FIELD MANUAL ================= */}
          {mode === "manual" && (
            <div className="flex flex-1 flex-col justify-between gap-5 p-4 md:pl-14 md:pr-8 md:py-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="overflow-hidden border-2 border-[var(--df-ink)]">
                  <img
                    src="/assets/densify/macro-fuel.jpg"
                    alt="Refeição proteica de alta densidade em bandeja metálica"
                    className="aspect-square w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between gap-3">
                  <div>
                    <h2 className="df-display text-4xl leading-none font-black uppercase">
                      AUDITORIA DE CAMPO
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed font-medium text-[var(--df-ink-muted)]">
                      Por que 40 minutos em RIR 1–2 superam treinos inchados de
                      90 minutos com 60% de descanso ocioso.
                    </p>
                  </div>

                  <div className="divide-y-2 divide-[var(--df-ink)] border-y-2 border-[var(--df-ink)]">
                    {FIELD_LOGS.map((log) => (
                      <div key={log.code} className="py-2.5">
                        <div className="df-mono flex items-center justify-between text-[10px] font-bold">
                          <span>
                            {log.code} · {log.person}
                          </span>
                          <span className="bg-[var(--df-ink)] px-1.5 py-0.5 text-[var(--df-signal)]">
                            {log.delta}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[var(--df-ink-muted)]">
                          {log.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* ================================================================
            CENTER VERTICAL CALIBRATION SPINE ([type] Rotated 40MIN Rail)
           ================================================================ */}
        <aside className="relative hidden flex-col items-center justify-between border-x-2 border-[var(--df-ink)] bg-[var(--df-surface-2)] py-6 lg:flex">
          <div className="df-ruler-y absolute top-0 right-0 bottom-0 w-2 opacity-60" />
          <span className="df-mono text-[10px] font-bold">RIR 1–2</span>
          <span className="df-display df-vertical-type text-5xl leading-none font-black tracking-[-0.02em] uppercase">
            {time}MIN · DENSIFY
          </span>
          <span className="h-3 w-3 bg-[var(--df-signal)]" />
        </aside>

        {/* ================================================================
            RIGHT CHASSIS — PERMANENT LIVE DIGITAL ODOMETER UNIT (#0E0F11)
           ================================================================ */}
        <aside className="flex flex-col justify-between gap-6 bg-[var(--df-ink)] p-5 text-[var(--df-surface)] md:p-8 lg:h-[100dvh]">
          <div>
            <div className="df-mono flex items-center justify-between border-b border-white/20 pb-3 text-[10px] font-bold tracking-[0.18em] uppercase">
              <span className="text-[var(--df-signal)]">TELEMETRIA AO VIVO</span>
              <span>
                {time} MIN · {result.trainDays}X/SEM
              </span>
            </div>

            <div key={result.kcal} className="df-odometer-snap mt-5">
              <span className="df-mono block text-[10px] tracking-[0.18em] text-white/60 uppercase">
                META ENERGÉTICA DIÁRIA
              </span>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="df-display text-7xl leading-none font-black tabular-nums xl:text-8xl">
                  {result.kcal}
                </span>
                <span className="df-mono text-sm font-bold text-[var(--df-signal)]">
                  KCAL
                </span>
              </div>
              <p className="df-mono mt-2 text-[11px] text-white/70">
                TMB {result.bmr} · TDEE {result.tdee} ·{" "}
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

            <dl className="df-mono mt-6 divide-y divide-white/15 border-y border-white/15 text-xs">
              <div className="flex justify-between py-2.5">
                <dt className="text-white/70">
                  PROTEÍNA ({result.proteinPerKg} g/kg)
                </dt>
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
                <dt className="text-white/70">FIBRAS · ÁGUA</dt>
                <dd className="font-bold tabular-nums">
                  {result.fiber} G · {result.water} L
                </dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-white/70">VOLUME SEMANAL</dt>
                <dd className="font-bold tabular-nums">
                  {result.weeklyEffectiveSets} SÉRIES ({result.restWindow})
                </dd>
              </div>
            </dl>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={handleCopyProtocol}
              className="df-detent df-mono w-full cursor-pointer border-2 border-[var(--df-signal)] bg-[var(--df-signal)] py-3.5 text-xs font-bold tracking-[0.16em] text-[var(--df-ink)] uppercase hover:bg-[var(--df-surface)] hover:border-[var(--df-surface)]"
            >
              {copied ? "PROTOCOLO COPIADO ✓" : "COPIAR PROTOCOLO (.TXT)"}
            </button>
            <p className="df-mono text-center text-[10px] tracking-[0.14em] text-white/45 uppercase">
              MIFFLIN-ST JEOR · ISSN · ZERO VOLUME LIXO
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
