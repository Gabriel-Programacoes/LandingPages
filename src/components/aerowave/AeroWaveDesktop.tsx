"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import MiniHubMenu from "@/components/MiniHubMenu";
import { AERO_TRACKS, AeroSynthEngine } from "./aeroSynth";
import AeroAquarium from "./AeroAquarium";

type WinId = "player" | "hardware" | "aquarium" | "chat" | "order";
type ShellId = "aqua" | "chrome" | "lime";

interface ChatMsg {
  sender: string;
  text: string;
  mine?: boolean;
}

const INITIAL_CHAT: ChatMsg[] = [
  { sender: "Yuki_2002", text: "vc ja ouviu a faixa 02 no AERO_PLAYER??" },
  { sender: "Kenji_MD", text: "o AW-02 Aqua Ice chegou em Shibuya hj!!" },
];

const BOT_REPLIES = [
  "nossa sim!! 2002 ta futurista demais :D",
  "testa clicar nos peixinhos do AQUA_TANK!!",
  "manda um NUDGE pra tremer a tela haha",
  "me passa seu MSN dps!! ~*aErO*~:)",
];

interface ShellOption {
  id: ShellId;
  label: string;
  jp: string;
  image: string;
  swatch: string;
  price: string;
}

const SHELLS: ShellOption[] = [
  {
    id: "aqua",
    label: "AQUA ICE",
    jp: "アクア・アイス",
    image: "/assets/aerowave/aw02-aqua.jpg",
    swatch: "linear-gradient(135deg, #9af0ff, #0088ff)",
    price: "R$ 1.290",
  },
  {
    id: "chrome",
    label: "CHROME SILVER",
    jp: "クローム・シルバー",
    image: "/assets/aerowave/aw02-chrome.jpg",
    swatch: "linear-gradient(135deg, #ffffff, #7aa8d8)",
    price: "R$ 1.390",
  },
  {
    id: "lime",
    label: "AERO LIME",
    jp: "エアロ・ライム",
    image: "/assets/aerowave/aw02-lime.jpg",
    swatch: "linear-gradient(135deg, #d8ff72, #30c44b)",
    price: "R$ 1.290",
  },
];

const EQ_BASE = [28, 52, 74, 44, 88, 62, 95, 50, 78, 38, 66, 34];

export default function AeroWaveDesktop() {
  // Desktop window positions & z-order
  const [positions, setPositions] = useState<Record<WinId, { x: number; y: number }>>({
    player: { x: 158, y: 66 },
    hardware: { x: 548, y: 52 },
    aquarium: { x: 1028, y: 82 },
    chat: { x: 1018, y: 378 },
    order: { x: 460, y: 210 },
  });
  const [zOrder, setZOrder] = useState<WinId[]>([
    "order",
    "aquarium",
    "chat",
    "player",
    "hardware",
  ]);
  const [openWins, setOpenWins] = useState<Record<WinId, boolean>>({
    player: true,
    hardware: true,
    aquarium: true,
    chat: true,
    order: false,
  });
  const [mobileTab, setMobileTab] = useState<WinId>("hardware");

  // Retro MSN Chat state
  const [chatMsgs, setChatMsgs] = useState<ChatMsg[]>(INITIAL_CHAT);
  const [chatInput, setChatInput] = useState("");
  const [chatShaking, setChatShaking] = useState(false);
  const replyCursorRef = useRef(0);

  // Audio player state
  const synthRef = useRef<AeroSynthEngine | null>(null);
  const [trackIdx, setTrackIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.6);
  const [beatStep, setBeatStep] = useState(0);

  // Hardware & gallery state
  const [shellId, setShellId] = useState<ShellId>("aqua");
  const [hwView, setHwView] = useState<"product" | "campaign">("product");

  // Desktop FX & reservation state
  const [glitchOn, setGlitchOn] = useState(false);
  const [bubblesOn, setBubblesOn] = useState(true);
  const [clockText, setClockText] = useState("14:02 · 2002");
  const [email, setEmail] = useState("");
  const [serialCode, setSerialCode] = useState<string | null>(null);

  // Window drag ref (zero re-render drag setup)
  const dragRef = useRef<{
    id: WinId;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  useEffect(() => {
    synthRef.current = new AeroSynthEngine();
    return () => {
      synthRef.current?.dispose();
    };
  }, []);

  // Retro 2002 live clock
  useEffect(() => {
    const updateClock = () => {
      const d = new Date();
      const hh = String(d.getHours()).padStart(2, "0");
      const mm = String(d.getMinutes()).padStart(2, "0");
      setClockText(`${hh}:${mm} · 2002`);
    };
    updateClock();
    const id = window.setInterval(updateClock, 15000);
    return () => window.clearInterval(id);
  }, []);

  // Pointer drag handlers for desktop Aqua windows
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag) return;
      const nx = Math.max(24, Math.min(window.innerWidth - 280, drag.origX + (e.clientX - drag.startX)));
      const ny = Math.max(48, Math.min(window.innerHeight - 160, drag.origY + (e.clientY - drag.startY)));
      setPositions((prev) => ({ ...prev, [drag.id]: { x: nx, y: ny } }));
    };
    const onUp = () => {
      dragRef.current = null;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  const bringToFront = useCallback((id: WinId) => {
    setZOrder((prev) => [...prev.filter((w) => w !== id), id]);
  }, []);

  const startDrag = (id: WinId, e: React.PointerEvent) => {
    if (window.innerWidth < 1024) return;
    bringToFront(id);
    dragRef.current = {
      id,
      startX: e.clientX,
      startY: e.clientY,
      origX: positions[id].x,
      origY: positions[id].y,
    };
  };

  const togglePlay = () => {
    if (!synthRef.current) return;
    if (isPlaying) {
      synthRef.current.stop();
      setIsPlaying(false);
    } else {
      synthRef.current.setVolume(volume);
      synthRef.current.start(AERO_TRACKS[trackIdx], (s) => setBeatStep(s));
      setIsPlaying(true);
    }
  };

  const changeTrack = (nextIdx: number) => {
    const wrapped = (nextIdx + AERO_TRACKS.length) % AERO_TRACKS.length;
    setTrackIdx(wrapped);
    if (isPlaying && synthRef.current) {
      synthRef.current.start(AERO_TRACKS[wrapped], (s) => setBeatStep(s));
    }
  };

  const handleVolumeChange = (val: number) => {
    setVolume(val);
    synthRef.current?.setVolume(val);
  };

  const handleOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    const hash = Math.abs(
      email
        .trim()
        .split("")
        .reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) | 0, 19)
    );
    setSerialCode(`AW2K-JP-${String((hash % 8999) + 1000)}`);
    setEmail("");
  };

  const handleChatSend = (e: React.FormEvent) => {
    e.preventDefault();
    const txt = chatInput.trim();
    if (!txt) return;
    const reply = BOT_REPLIES[replyCursorRef.current % BOT_REPLIES.length];
    replyCursorRef.current += 1;
    setChatMsgs((prev) => [
      ...prev.slice(-4),
      { sender: "Você", text: txt, mine: true },
      { sender: "Yuki_2002", text: reply },
    ]);
    setChatInput("");
  };

  const triggerNudge = () => {
    setChatShaking(true);
    setChatMsgs((prev) => [
      ...prev.slice(-5),
      { sender: "SISTEMA", text: "Você chamou a atenção! (NUDGE)" },
    ]);
    window.setTimeout(() => setChatShaking(false), 420);
  };

  const activeShell = SHELLS.find((s) => s.id === shellId) ?? SHELLS[0];
  const activeTrack = AERO_TRACKS[trackIdx];

  const getZ = (id: WinId) => 15 + zOrder.indexOf(id) * 5;

  /* ---------------- Window Contents (shared between Desktop & Mobile) ---------------- */
  const renderPlayerContent = () => (
    <div className="p-4 md:p-5">
      {/* Top LCD + Spinning Translucent CD */}
      <div className="flex items-center gap-4">
        {/* Spinning Iridescent CD Disc */}
        <div
          className={`relative h-20 w-20 shrink-0 rounded-full border-2 border-white/90 shadow-lg ${
            isPlaying ? "aw-cd-spinning" : ""
          }`}
          style={{
            background:
              "conic-gradient(from 0deg, #b8f6ff, #ffffff, #7ce6ff, #d4ffb8, #c4b5ff, #ffffff, #b8f6ff)",
          }}
        >
          <div className="absolute inset-[28%] rounded-full border-2 border-white bg-[#0a344c]/90" />
          <div className="absolute inset-[42%] rounded-full bg-white/90" />
        </div>

        {/* Monochrome Cyan LCD Screen */}
        <div className="aw-lcd-screen flex-1 px-3.5 py-2.5">
          <div className="aw-lcd flex items-center justify-between text-[10px] tracking-widest opacity-80">
            <span>{isPlaying ? "▶ PLAYING" : "❚❚ READY"}</span>
            <span>{activeTrack.bpm} BPM</span>
          </div>
          <p className="aw-lcd mt-1 truncate text-sm font-bold tracking-wider">
            {activeTrack.title}
          </p>
          <p className="aw-lcd truncate text-[10px] opacity-75">
            {activeTrack.artist} · {activeTrack.duration}
          </p>

          {/* Live 12-Bar Audio Equalizer */}
          <div className="mt-2 flex h-6 items-end gap-1">
            {EQ_BASE.map((base, idx) => {
              const h = isPlaying
                ? 22 + ((base + beatStep * (19 + idx * 7)) % 76)
                : 14;
              return (
                <span
                  key={idx}
                  className="flex-1 rounded-t-full bg-[#7ef9ff] transition-all duration-150"
                  style={{ height: `${h}%` }}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Sculpted Brushed-Metal Transport Controls */}
      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => changeTrack(trackIdx - 1)}
            aria-label="Faixa anterior"
            className="aw-metal-circle flex h-10 w-10 cursor-pointer items-center justify-center text-xs font-bold text-[#041524]"
          >
            ⏮
          </button>
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pausar synth" : "Tocar synth Y2K"}
            className="aw-gel-btn flex h-12 w-12 cursor-pointer items-center justify-center text-base font-bold"
          >
            {isPlaying ? "❚❚" : "▶"}
          </button>
          <button
            type="button"
            onClick={() => changeTrack(trackIdx + 1)}
            aria-label="Próxima faixa"
            className="aw-metal-circle flex h-10 w-10 cursor-pointer items-center justify-center text-xs font-bold text-[#041524]"
          >
            ⏭
          </button>
        </div>

        {/* Volume Slider */}
        <div className="flex flex-1 flex-col items-end">
          <span className="aw-lcd text-[10px] font-bold tracking-wider text-[#041524]/75">
            VOL {Math.round(volume * 100)}%
          </span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => handleVolumeChange(Number(e.target.value))}
            aria-label="Volume do AeroWave Player"
            className="mt-1 w-28 accent-[#0070f3]"
          />
        </div>
      </div>

      {/* Tracklist Pills */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {AERO_TRACKS.map((t, idx) => (
          <button
            key={t.id}
            type="button"
            onClick={() => changeTrack(idx)}
            className={`cursor-pointer rounded-full px-3 py-1 text-[10px] font-bold tracking-wide transition-colors ${
              idx === trackIdx
                ? "bg-[#0070f3] text-white shadow-sm"
                : "bg-white/75 text-[#041524] hover:bg-white"
            }`}
          >
            0{idx + 1} · {t.title.split(" ")[0]}
          </button>
        ))}
      </div>
    </div>
  );

  const renderHardwareContent = () => (
    <div className="p-4 md:p-5">
      {/* View Mode Switcher */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="aw-display text-lg font-extrabold tracking-tight text-[#041524] md:text-xl">
            AEROWAVE AW-02
          </h2>
          <p className="text-xs font-semibold text-[#041524]/70">
            {activeShell.jp} · {activeShell.price}
          </p>
        </div>
        <div className="flex rounded-full bg-white/70 p-1 shadow-inner">
          <button
            type="button"
            onClick={() => setHwView("product")}
            className={`cursor-pointer rounded-full px-3 py-1 text-[10px] font-bold uppercase transition-colors ${
              hwView === "product" ? "bg-[#0070f3] text-white" : "text-[#041524]"
            }`}
          >
            HARDWARE
          </button>
          <button
            type="button"
            onClick={() => setHwView("campaign")}
            className={`cursor-pointer rounded-full px-3 py-1 text-[10px] font-bold uppercase transition-colors ${
              hwView === "campaign" ? "bg-[#0070f3] text-white" : "text-[#041524]"
            }`}
          >
            TOKYO 2002
          </button>
        </div>
      </div>

      {hwView === "product" ? (
        <>
          <div className="relative aspect-square max-h-[250px] w-full overflow-hidden rounded-[20px] bg-white shadow-inner">
            <img
              src={activeShell.image}
              alt={`AeroWave AW-02 acabamento ${activeShell.label}`}
              className="h-full w-full object-contain p-2"
            />
          </div>

          {/* Translucent Shell Swatch Selector */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {SHELLS.map((s) => {
                const active = s.id === shellId;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setShellId(s.id)}
                    className={`flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold transition-all ${
                      active
                        ? "bg-[#041524] text-white shadow-md"
                        : "bg-white/80 text-[#041524] hover:bg-white"
                    }`}
                  >
                    <span
                      className="h-3 w-3 rounded-full border border-white shadow-sm"
                      style={{ background: s.swatch }}
                    />
                    {s.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Glossy Technical Spec Strip */}
          <div className="mt-3 grid grid-cols-3 gap-2 rounded-2xl bg-white/65 p-2.5 text-center text-[10px] font-semibold">
            <div>
              <span className="block text-[#0070f3]">ANTI-SKIP</span>
              <span>45 SEGUNDOS</span>
            </div>
            <div>
              <span className="block text-[#0070f3]">BATERIA</span>
              <span>2x AA · 28H</span>
            </div>
            <div>
              <span className="block text-[#0070f3]">SAÍDA</span>
              <span>P2 3.5MM HI-FI</span>
            </div>
          </div>
        </>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          <div className="overflow-hidden rounded-[20px] shadow-md">
            <img
              src="/assets/aerowave/discman-editorial.jpg"
              alt="Campanha editorial Tokyo 2002 AeroWave Discman"
              className="aspect-[3/4] w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-[20px] shadow-md">
            <img
              src="/assets/aerowave/aero-headphones.jpg"
              alt="Fones translúcidos Y2K e MiniDiscs iridescentes"
              className="aspect-[3/4] w-full object-cover"
            />
          </div>
        </div>
      )}
    </div>
  );

  const renderChatContent = () => (
    <div className="p-3.5">
      <div className="mb-2 flex items-center justify-between rounded-full bg-white/75 px-3 py-1 text-[10px] font-bold">
        <span className="text-[#199e42]">● Yuki_2002 (Online)</span>
        <button
          type="button"
          onClick={triggerNudge}
          className="cursor-pointer rounded-full bg-[#0070f3] px-2 py-0.5 text-[9px] text-white hover:brightness-110"
        >
          CHAMAR ATENÇÃO
        </button>
      </div>

      <div className="h-[118px] space-y-1.5 overflow-y-auto rounded-2xl bg-white/85 p-2.5 text-[11px] shadow-inner">
        {chatMsgs.map((m, idx) => (
          <div key={idx} className={m.mine ? "text-right" : "text-left"}>
            <span className="font-bold text-[#0070f3]">{m.sender}: </span>
            <span className="text-[#041524]">{m.text}</span>
          </div>
        ))}
      </div>

      <form onSubmit={handleChatSend} className="mt-2 flex gap-1.5">
        <input
          type="text"
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
          placeholder="Escreva no AeroChat..."
          aria-label="Mensagem no AeroChat 2002"
          className="flex-1 rounded-full border border-[#041524]/15 bg-white/90 px-3 py-1.5 text-[11px] font-semibold"
        />
        <button
          type="submit"
          className="aw-gel-btn cursor-pointer px-3 py-1.5 text-[10px] font-bold uppercase"
        >
          ENVIAR
        </button>
      </form>
    </div>
  );

  const renderOrderContent = () => (
    <div className="p-4 md:p-5">
      <div className="flex items-center justify-between">
        <div>
          <span className="aw-lcd text-[10px] font-bold tracking-widest text-[#0070f3]">
            LOTE LIMITADO · 2002
          </span>
          <h3 className="aw-display text-base font-extrabold text-[#041524]">
            RESERVAR {activeShell.label}
          </h3>
        </div>
        <span className="aw-display text-lg font-extrabold text-[#0070f3]">
          {activeShell.price}
        </span>
      </div>

      {serialCode ? (
        <div className="mt-4 rounded-2xl bg-[#041524] p-4 text-center text-[#7ef9ff]">
          <span className="aw-lcd block text-[10px] tracking-widest opacity-75">
            NÚMERO DE SÉRIE RESERVADO
          </span>
          <p className="aw-display mt-1 text-xl font-extrabold">{serialCode}</p>
          <button
            type="button"
            onClick={() => setSerialCode(null)}
            className="mt-3 cursor-pointer rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold text-white uppercase hover:bg-white/25"
          >
            NOVA RESERVA
          </button>
        </div>
      ) : (
        <form onSubmit={handleOrder} className="mt-4 space-y-2.5">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="seu@email.com"
            aria-label="Seu e-mail para reservar o AeroWave AW-02"
            className="w-full rounded-full border border-[#041524]/15 bg-white/90 px-4 py-2.5 text-xs font-semibold text-[#041524] shadow-inner placeholder:text-[#041524]/45"
          />
          <button
            type="submit"
            className="aw-gel-btn w-full cursor-pointer py-2.5 text-xs font-bold tracking-wider uppercase"
          >
            GERAR SÉRIE AW-02 →
          </button>
        </form>
      )}
    </div>
  );

  return (
    <div
      className={`relative min-h-[100dvh] w-full overflow-hidden lg:h-[100dvh] ${
        glitchOn ? "aw-glitch-active" : ""
      }`}
    >
      <MiniHubMenu />

      {/* Sunlit Frutiger Aero Paradise Wallpaper */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(76,214,255,0.28) 0%, rgba(164,242,255,0.18) 100%), url("/assets/aerowave/aero-wallpaper.jpg")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Optional CRT Scanlines Overlay when Glitch is active */}
      {glitchOn && (
        <div
          aria-hidden="true"
          className="aw-scanlines pointer-events-none fixed inset-0 z-40"
        />
      )}

      {/* Floating Glossy Translucent Frutiger Aero Bubbles */}
      {bubblesOn && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
          <span
            className="aw-bubble absolute top-[12%] left-[18%] h-20 w-20"
            style={{ animationDelay: "0s" }}
          />
          <span
            className="aw-bubble absolute top-[62%] left-[8%] h-14 w-14"
            style={{ animationDelay: "1.6s" }}
          />
          <span
            className="aw-bubble absolute top-[18%] right-[14%] h-24 w-24"
            style={{ animationDelay: "2.4s" }}
          />
          <span
            className="aw-bubble absolute right-[24%] bottom-[20%] h-16 w-16"
            style={{ animationDelay: "0.9s" }}
          />
        </div>
      )}

      {/* Top Translucent Aero OS Menu Bar */}
      <header className="relative z-30 flex items-center justify-between bg-white/55 px-4 py-2 text-xs font-bold text-[#041524] backdrop-blur-md md:pl-14 md:pr-6">
        <div className="flex items-center gap-3">
          <span className="aw-display text-sm font-black tracking-wider text-[#0070f3]">
            AERO.OS
          </span>
          <span className="hidden opacity-75 sm:inline">
            AEROWAVE 2000 · ARRASTE AS JANELAS
          </span>
        </div>
        <div className="aw-lcd flex items-center gap-3 text-xs">
          <span className="hidden sm:inline">
            {isPlaying ? `♪ ${activeTrack.title}` : "AUDIO STANDBY"}
          </span>
          <span className="rounded-full bg-white/75 px-2.5 py-0.5 font-bold">
            {clockText}
          </span>
        </div>
      </header>

      {/* [type] Vertical Y2K Japanese Hardware Spine (Desktop right edge) */}
      <div
        aria-hidden="true"
        className="aw-vertical-spine aw-display pointer-events-none fixed top-1/2 right-3 z-20 hidden -translate-y-1/2 text-[11px] font-extrabold tracking-[0.28em] text-[#041524]/70 uppercase lg:block"
      >
        AEROWAVE AW-02 · 2002.03 · TOKYO EDITION
      </div>

      {/* ====================================================================
          DESKTOP INTERACTIVE DRAGGABLE WINDOWS (>= 1024px)
         ==================================================================== */}
      <div className="relative z-20 hidden h-[calc(100dvh-110px)] w-full lg:block">
        {/* Desktop Glossy Shortcut Icons (Left Column) */}
        <div className="absolute top-6 left-16 z-10 flex flex-col gap-3">
          {(
            [
              { id: "player", glyph: "💿", label: "Player" },
              { id: "hardware", glyph: "🎧", label: "AW-02" },
              { id: "aquarium", glyph: "🐠", label: "Aquário" },
              { id: "chat", glyph: "💬", label: "AeroChat" },
              { id: "order", glyph: "✨", label: "Reserva" },
            ] as { id: WinId; glyph: string; label: string }[]
          ).map((icon) => (
            <button
              key={icon.id}
              type="button"
              onClick={() => {
                setOpenWins((w) => ({ ...w, [icon.id]: true }));
                bringToFront(icon.id);
              }}
              className="group flex w-16 cursor-pointer flex-col items-center gap-1 rounded-2xl p-1.5 transition-colors hover:bg-white/35"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/90 bg-gradient-to-b from-white/90 to-[#a6e6ff]/80 text-xl shadow-md transition-transform group-hover:scale-105">
                {icon.glyph}
              </span>
              <span className="rounded-full bg-white/75 px-2 py-0.5 text-[9px] font-bold text-[#041524] shadow-sm">
                {icon.label}
              </span>
            </button>
          ))}
        </div>

        {/* Window 1 — Liquid Chrome Media Player */}
        {openWins.player && (
          <section
            onPointerDown={() => bringToFront("player")}
            style={{
              left: positions.player.x,
              top: positions.player.y,
              zIndex: getZ("player"),
            }}
            className="aw-chrome-shell absolute w-[372px] select-none"
          >
            <div
              onPointerDown={(e) => startDrag("player", e)}
              className="flex cursor-grab items-center justify-between px-5 pt-3.5 pb-1 active:cursor-grabbing"
            >
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setOpenWins((w) => ({ ...w, player: false }))}
                  aria-label="Minimizar player"
                  className="h-3.5 w-3.5 cursor-pointer rounded-full bg-gradient-to-b from-[#ff8a8a] to-[#e03131] shadow-sm"
                />
                <span className="h-3.5 w-3.5 rounded-full bg-gradient-to-b from-[#ffe066] to-[#f08c00] shadow-sm" />
                <span className="h-3.5 w-3.5 rounded-full bg-gradient-to-b from-[#8ce99a] to-[#2f9e44] shadow-sm" />
              </div>
              <span className="aw-display text-[11px] font-extrabold tracking-widest text-[#041524]/80">
                AERO_PLAYER.EXE
              </span>
            </div>
            {renderPlayerContent()}
          </section>
        )}

        {/* Window 2 — Discman AW-02 Hardware & Campaign */}
        {openWins.hardware && (
          <section
            onPointerDown={() => bringToFront("hardware")}
            style={{
              left: positions.hardware.x,
              top: positions.hardware.y,
              zIndex: getZ("hardware"),
            }}
            className="aw-window absolute w-[460px] select-none"
          >
            <div
              onPointerDown={(e) => startDrag("hardware", e)}
              className="aw-titlebar flex cursor-grab items-center justify-between px-5 py-2.5 active:cursor-grabbing"
            >
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setOpenWins((w) => ({ ...w, hardware: false }))}
                  aria-label="Minimizar hardware"
                  className="h-3.5 w-3.5 cursor-pointer rounded-full bg-gradient-to-b from-[#ff8a8a] to-[#e03131] shadow-sm"
                />
                <span className="h-3.5 w-3.5 rounded-full bg-gradient-to-b from-[#ffe066] to-[#f08c00] shadow-sm" />
                <span className="h-3.5 w-3.5 rounded-full bg-gradient-to-b from-[#8ce99a] to-[#2f9e44] shadow-sm" />
              </div>
              <span className="aw-display text-[11px] font-extrabold tracking-widest text-[#041524]">
                AW02_HARDWARE.APP
              </span>
              <span className="w-10" />
            </div>
            {renderHardwareContent()}
          </section>
        )}

        {/* Window 3 — Virtual Frutiger Aero Aquarium */}
        {openWins.aquarium && (
          <section
            onPointerDown={() => bringToFront("aquarium")}
            style={{
              left: positions.aquarium.x,
              top: positions.aquarium.y,
              zIndex: getZ("aquarium"),
            }}
            className="aw-window absolute w-[340px] select-none"
          >
            <div
              onPointerDown={(e) => startDrag("aquarium", e)}
              className="aw-titlebar flex cursor-grab items-center justify-between px-5 py-2.5 active:cursor-grabbing"
            >
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setOpenWins((w) => ({ ...w, aquarium: false }))}
                  aria-label="Minimizar aquário"
                  className="h-3.5 w-3.5 cursor-pointer rounded-full bg-gradient-to-b from-[#ff8a8a] to-[#e03131] shadow-sm"
                />
                <span className="h-3.5 w-3.5 rounded-full bg-gradient-to-b from-[#ffe066] to-[#f08c00] shadow-sm" />
                <span className="h-3.5 w-3.5 rounded-full bg-gradient-to-b from-[#8ce99a] to-[#2f9e44] shadow-sm" />
              </div>
              <span className="aw-display text-[11px] font-extrabold tracking-widest text-[#041524]">
                AQUA_TANK.SCR
              </span>
              <span className="w-8" />
            </div>
            <AeroAquarium />
          </section>
        )}

        {/* Window 4 — Retro 2002 AeroChat Messenger */}
        {openWins.chat && (
          <section
            onPointerDown={() => bringToFront("chat")}
            style={{
              left: positions.chat.x,
              top: positions.chat.y,
              zIndex: getZ("chat"),
            }}
            className={`aw-window absolute w-[350px] select-none ${
              chatShaking ? "aw-glitch-active" : ""
            }`}
          >
            <div
              onPointerDown={(e) => startDrag("chat", e)}
              className="aw-titlebar flex cursor-grab items-center justify-between px-5 py-2.5 active:cursor-grabbing"
            >
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setOpenWins((w) => ({ ...w, chat: false }))}
                  aria-label="Minimizar chat"
                  className="h-3.5 w-3.5 cursor-pointer rounded-full bg-gradient-to-b from-[#ff8a8a] to-[#e03131] shadow-sm"
                />
                <span className="h-3.5 w-3.5 rounded-full bg-gradient-to-b from-[#ffe066] to-[#f08c00] shadow-sm" />
                <span className="h-3.5 w-3.5 rounded-full bg-gradient-to-b from-[#8ce99a] to-[#2f9e44] shadow-sm" />
              </div>
              <span className="aw-display text-[11px] font-extrabold tracking-widest text-[#041524]">
                AERO_CHAT.EXE
              </span>
              <span className="w-8" />
            </div>
            {renderChatContent()}
          </section>
        )}

        {/* Window 5 — Optional Pre-Order Window */}
        {openWins.order && (
          <section
            onPointerDown={() => bringToFront("order")}
            style={{
              left: positions.order.x,
              top: positions.order.y,
              zIndex: getZ("order"),
            }}
            className="aw-window absolute w-[340px] select-none"
          >
            <div
              onPointerDown={(e) => startDrag("order", e)}
              className="aw-titlebar flex cursor-grab items-center justify-between px-5 py-2.5 active:cursor-grabbing"
            >
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setOpenWins((w) => ({ ...w, order: false }))}
                  aria-label="Minimizar reserva"
                  className="h-3.5 w-3.5 cursor-pointer rounded-full bg-gradient-to-b from-[#ff8a8a] to-[#e03131] shadow-sm"
                />
                <span className="h-3.5 w-3.5 rounded-full bg-gradient-to-b from-[#ffe066] to-[#f08c00] shadow-sm" />
                <span className="h-3.5 w-3.5 rounded-full bg-gradient-to-b from-[#8ce99a] to-[#2f9e44] shadow-sm" />
              </div>
              <span className="aw-display text-[11px] font-extrabold tracking-widest text-[#041524]">
                PRE_ORDER.EXE
              </span>
              <span className="w-10" />
            </div>
            {renderOrderContent()}
          </section>
        )}
      </div>

      {/* ====================================================================
          MOBILE HANDHELD VIEW (< 1024px)
         ==================================================================== */}
      <div className="relative z-20 mx-auto max-w-md px-4 pt-4 pb-24 lg:hidden">
        {mobileTab === "player" && (
          <div className="aw-chrome-shell">{renderPlayerContent()}</div>
        )}
        {mobileTab === "hardware" && (
          <div className="aw-window">{renderHardwareContent()}</div>
        )}
        {mobileTab === "aquarium" && (
          <div className="aw-window">
            <div className="aw-titlebar px-4 py-2 text-center">
              <span className="aw-display text-[11px] font-extrabold tracking-widest">
                AQUA_TANK.SCR
              </span>
            </div>
            <AeroAquarium />
          </div>
        )}
        {mobileTab === "chat" && (
          <div className={`aw-window ${chatShaking ? "aw-glitch-active" : ""}`}>
            <div className="aw-titlebar px-4 py-2 text-center">
              <span className="aw-display text-[11px] font-extrabold tracking-widest">
                AERO_CHAT.EXE
              </span>
            </div>
            {renderChatContent()}
          </div>
        )}
        {mobileTab === "order" && (
          <div className="aw-window">{renderOrderContent()}</div>
        )}
      </div>

      {/* ====================================================================
          BOTTOM GLOSSY AQUA DOCK (Desktop & Mobile)
         ==================================================================== */}
      <nav
        aria-label="Aero.OS Dock"
        className="aw-dock fixed bottom-4 left-1/2 z-50 flex max-w-[96vw] -translate-x-1/2 items-center gap-1 overflow-x-auto px-2.5 py-2 md:gap-2 md:px-5"
      >
        {(
          [
            { id: "player", label: "PLAYER" },
            { id: "hardware", label: "AW-02" },
            { id: "aquarium", label: "AQUÁRIO" },
            { id: "chat", label: "CHAT" },
            { id: "order", label: "RESERVA" },
          ] as { id: WinId; label: string }[]
        ).map((item) => {
          const activeDesktop = openWins[item.id];
          const activeMobile = mobileTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setMobileTab(item.id);
                setOpenWins((w) => ({ ...w, [item.id]: true }));
                bringToFront(item.id);
              }}
              className={`cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 text-[10px] font-bold tracking-wider uppercase transition-all md:px-4 md:text-xs ${
                activeMobile || activeDesktop
                  ? "bg-white/95 text-[#0070f3] shadow-md"
                  : "bg-white/40 text-[#041524] hover:bg-white/75"
              }`}
            >
              {item.label}
            </button>
          );
        })}

        <span className="mx-1 h-5 w-[1px] bg-[#041524]/20" />

        <button
          type="button"
          onClick={() => setGlitchOn((v) => !v)}
          className={`cursor-pointer rounded-full px-3 py-1.5 text-[10px] font-bold tracking-wider uppercase transition-all md:text-xs ${
            glitchOn
              ? "bg-[#041524] text-[#7ef9ff]"
              : "bg-white/55 text-[#041524] hover:bg-white/85"
          }`}
        >
          GLITCH
        </button>

        <button
          type="button"
          onClick={() => setBubblesOn((v) => !v)}
          className={`hidden cursor-pointer rounded-full px-3 py-1.5 text-[10px] font-bold tracking-wider uppercase transition-all sm:inline-block md:text-xs ${
            bubblesOn
              ? "bg-[#0070f3] text-white"
              : "bg-white/55 text-[#041524] hover:bg-white/85"
          }`}
        >
          BOLHAS
        </button>
      </nav>
    </div>
  );
}
