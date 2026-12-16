"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import MiniHubMenu from "@/components/MiniHubMenu";
import { CrystalGemSvg, GemKind, StampedGem } from "./PrismCrushGems";
import PrismCrushCanvas, { PrismCanvasHandle } from "./PrismCrushCanvas";

const GEM_CYCLE: GemKind[] = ["star", "butterfly", "heart", "emerald", "pearl"];

interface SpecimenItem {
  code: string;
  tabLabel: string;
  name: string;
  subtitle: string;
  image: string;
  blendScreen?: boolean;
  material: string;
  stones: string;
  edition: string;
  price: string;
  note: string;
}

const SPECIMENS: SpecimenItem[] = [
  {
    code: "01",
    tabLabel: "VISOR",
    name: "PRISM-01 VISOR",
    subtitle: "Wraparound em Cromo Líquido",
    image: "/assets/prismcrush/hero-eyewear.jpg",
    material: "Liga Cromo Espelhado + Lente Rosa UV400",
    stones: "184 cristais lapidação navete & micro-pavé",
    edition: "35 unidades numeradas",
    price: "R$ 1.890",
    note: "Armação esculpida a mão com reflexo estourado em flash direto.",
  },
  {
    code: "02",
    tabLabel: "RING",
    name: "CANDY PRISM RING",
    subtitle: "Anel Escultural Esmeralda Neon",
    image: "/assets/prismcrush/drop-ring.jpg",
    material: "Prata 925 Polida a Espelho",
    stones: "Cristal central 14ct rosa chiclete + 62 garras",
    edition: "50 unidades numeradas",
    price: "R$ 1.240",
    note: "Dispersão prismática real sob luz de câmera compacta.",
  },
  {
    code: "03",
    tabLabel: "CHOKER",
    name: "HEARTBREAKER CHOKER",
    subtitle: "Gargantilha Espinhosa em Cromo",
    image: "/assets/prismcrush/crystal-choker.jpg",
    material: "Prata 925 Fundida + Fecho Oculto",
    stones: "11 corações rosa lapidados + micro-pavé",
    edition: "25 unidades numeradas",
    price: "R$ 2.190",
    note: "Garras orgânicas cromadas abraçando cristais coração em alto brilho.",
  },
  {
    code: "04",
    tabLabel: "BAG",
    name: "PEARL CHROME BAG",
    subtitle: "Mini Bag Escultural & Pérolas",
    image: "/assets/prismcrush/chrome-bag.jpg",
    material: "Casco Metálico Espelhado + Correntes Pérola",
    stones: "640 strass rosa chiclete + pingentes estrela",
    edition: "15 unidades numeradas",
    price: "R$ 3.490",
    note: "Silhueta líquida Y2K com cascata tripla de pérolas e estrelas.",
  },
  {
    code: "05",
    tabLabel: "STAR",
    name: "CROMA STAR PENDANT",
    subtitle: "Pingente Estrela 4 Pontas Y2K",
    image: "/assets/prismcrush/chrome-star.jpg",
    blendScreen: true,
    material: "Aço Cirúrgico Cromado + Corrente 55cm",
    stones: "96 diamantes sintéticos + 4 safiras rosa",
    edition: "40 unidades numeradas",
    price: "R$ 1.490",
    note: "Pontas em lâmina com micro-cravação de alto contraste.",
  },
];

const CHAPTER_LABELS = [
  { num: "01", label: "CAPA" },
  { num: "02", label: "EDITORIAL" },
  { num: "03", label: "PEÇAS" },
  { num: "04", label: "ACESSO" },
];

const INITIAL_GEMS: StampedGem[] = [
  { id: 1, chapter: 0, x: 88, y: 17, kind: "star", rot: -12, scale: 1.05 },
  { id: 2, chapter: 0, x: 12, y: 66, kind: "emerald", rot: 14, scale: 0.92 },
  { id: 3, chapter: 1, x: 84, y: 24, kind: "butterfly", rot: 10, scale: 1.1 },
  { id: 4, chapter: 1, x: 22, y: 80, kind: "heart", rot: -15, scale: 0.95 },
  { id: 5, chapter: 2, x: 48, y: 82, kind: "pearl", rot: 8, scale: 1.0 },
  { id: 6, chapter: 3, x: 14, y: 26, kind: "star", rot: 18, scale: 1.15 },
  { id: 7, chapter: 3, x: 86, y: 58, kind: "butterfly", rot: -14, scale: 1.05 },
];

export default function PrismCrushLanding() {
  const [chapter, setChapter] = useState(0);
  const [flashKey, setFlashKey] = useState(0);
  const [specimenIndex, setSpecimenIndex] = useState(0);
  const [gems, setGems] = useState<StampedGem[]>(INITIAL_GEMS);
  const [email, setEmail] = useState("");
  const [ticketCode, setTicketCode] = useState<string | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<PrismCanvasHandle>(null);
  const loupeRef = useRef<HTMLDivElement>(null);
  const loupeBaseRef = useRef<HTMLDivElement>(null);
  const loupeRedRef = useRef<HTMLDivElement>(null);
  const loupeCyanRef = useRef<HTMLDivElement>(null);
  const loupeCoordsRef = useRef<HTMLSpanElement>(null);

  const targetMouseRef = useRef({ x: 0, y: 0 });
  const currentMouseRef = useRef({ x: 0, y: 0 });
  const wheelLockRef = useRef(0);
  const touchStartYRef = useRef<number | null>(null);
  const gemIdRef = useRef(100);
  const gemCycleRef = useRef(0);

  // Smooth 60fps 3D lenticular mouse parallax (--mx, --my CSS vars, zero React re-renders)
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let rafId = 0;
    const loop = () => {
      const cur = currentMouseRef.current;
      const tgt = targetMouseRef.current;
      cur.x += (tgt.x - cur.x) * 0.11;
      cur.y += (tgt.y - cur.y) * 0.11;

      if (stageRef.current) {
        stageRef.current.style.setProperty("--mx", cur.x.toFixed(4));
        stageRef.current.style.setProperty("--my", cur.y.toFixed(4));
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const goToChapter = useCallback((next: number) => {
    const clamped = Math.max(0, Math.min(3, next));
    setChapter((prev) => {
      if (prev === clamped) return prev;
      setFlashKey((k) => k + 1);
      return clamped;
    });
  }, []);

  // Optional deep-link chapter via ?ch=1..4
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ch = Number(params.get("ch"));
    if (ch >= 1 && ch <= 4) {
      setChapter(ch - 1);
    }
  }, []);

  // Wheel + Keyboard navigation for pinned 4-chapter stage
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const now = Date.now();
      if (now - wheelLockRef.current < 620) return;
      if (Math.abs(e.deltaY) < 26) return;
      wheelLockRef.current = now;
      if (e.deltaY > 0) {
        setChapter((prev) => {
          if (prev >= 3) return prev;
          setFlashKey((k) => k + 1);
          return prev + 1;
        });
      } else {
        setChapter((prev) => {
          if (prev <= 0) return prev;
          setFlashKey((k) => k + 1);
          return prev - 1;
        });
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement &&
        document.activeElement.tagName === "INPUT"
      ) {
        return;
      }
      if (e.key === "ArrowDown" || e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        goToChapter(chapter + 1);
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        goToChapter(chapter - 1);
      } else if (e.key >= "1" && e.key <= "4") {
        goToChapter(Number(e.key) - 1);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [chapter, goToChapter]);

  // Zero-rerender Prismatic Cursor Loupe + 3D Parallax Target + Sparkle Wake
  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;

    // Update normalized parallax target (-1..1)
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    targetMouseRef.current.x = nx;
    targetMouseRef.current.y = ny;

    // Emit crisp sparkle wake on canvas
    canvasRef.current?.wake(e.clientX, e.clientY);

    const loupe = loupeRef.current;
    if (!loupe) return;

    const targetEl = (e.target as HTMLElement | null)?.closest(
      "[data-prism-src]"
    ) as HTMLElement | null;

    if (!targetEl) {
      loupe.dataset.active = "false";
      return;
    }

    const src = targetEl.dataset.prismSrc;
    if (!src) return;

    const imgEl = targetEl.querySelector("img") as HTMLImageElement | null;
    const rect = (imgEl ?? targetEl).getBoundingClientRect();

    // Compute actual rendered image box (handles both object-contain and object-cover accurately)
    let drawnW = rect.width;
    let drawnH = rect.height;
    let drawnLeft = rect.left;
    let drawnTop = rect.top;

    if (imgEl && imgEl.naturalWidth > 0 && imgEl.naturalHeight > 0) {
      const natRatio = imgEl.naturalWidth / imgEl.naturalHeight;
      const boxRatio = rect.width / rect.height;
      const fit = window.getComputedStyle(imgEl).objectFit;

      if (fit === "contain") {
        if (natRatio > boxRatio) {
          drawnW = rect.width;
          drawnH = rect.width / natRatio;
          drawnTop = rect.top + (rect.height - drawnH) / 2;
        } else {
          drawnH = rect.height;
          drawnW = rect.height * natRatio;
          drawnLeft = rect.left + (rect.width - drawnW) / 2;
        }
      } else if (fit === "cover") {
        if (natRatio > boxRatio) {
          drawnH = rect.height;
          drawnW = rect.height * natRatio;
          drawnLeft = rect.left - (drawnW - rect.width) / 2;
        } else {
          drawnW = rect.width;
          drawnH = rect.width / natRatio;
          drawnTop = rect.top - (drawnH - rect.height) / 2;
        }
      }
    }

    const ZOOM = 2.4;
    const LOUPE_HALF = 74;
    const cursorInImgX = e.clientX - drawnLeft;
    const cursorInImgY = e.clientY - drawnTop;

    const bgW = drawnW * ZOOM;
    const bgH = drawnH * ZOOM;
    const bgX = LOUPE_HALF - cursorInImgX * ZOOM;
    const bgY = LOUPE_HALF - cursorInImgY * ZOOM;

    const relX = Math.max(0, Math.min(100, (cursorInImgX / drawnW) * 100));
    const relY = Math.max(0, Math.min(100, (cursorInImgY / drawnH) * 100));

    loupe.dataset.active = "true";
    loupe.style.transform = `translate3d(${e.clientX - LOUPE_HALF}px, ${e.clientY - LOUPE_HALF}px, 0)`;

    const bgUrl = `url("${src}")`;
    const bgSize = `${bgW.toFixed(1)}px ${bgH.toFixed(1)}px`;

    if (loupeBaseRef.current) {
      loupeBaseRef.current.style.backgroundImage = bgUrl;
      loupeBaseRef.current.style.backgroundSize = bgSize;
      loupeBaseRef.current.style.backgroundPosition = `${bgX.toFixed(1)}px ${bgY.toFixed(1)}px`;
    }
    if (loupeRedRef.current) {
      loupeRedRef.current.style.backgroundImage = bgUrl;
      loupeRedRef.current.style.backgroundSize = bgSize;
      loupeRedRef.current.style.backgroundPosition = `${(bgX - 3.5).toFixed(1)}px ${(bgY - 1.2).toFixed(1)}px`;
    }
    if (loupeCyanRef.current) {
      loupeCyanRef.current.style.backgroundImage = bgUrl;
      loupeCyanRef.current.style.backgroundSize = bgSize;
      loupeCyanRef.current.style.backgroundPosition = `${(bgX + 3.5).toFixed(1)}px ${(bgY + 1.2).toFixed(1)}px`;
    }
    if (loupeCoordsRef.current) {
      loupeCoordsRef.current.textContent = `2.4x · ${Math.round(relX)}:${Math.round(relY)}`;
    }
  }, []);

  const handlePointerLeave = useCallback(() => {
    targetMouseRef.current.x = 0;
    targetMouseRef.current.y = 0;
    if (loupeRef.current) {
      loupeRef.current.dataset.active = "false";
    }
  }, []);

  // Touch swipe for mobile chapter switching
  const handleTouchStart = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    touchStartYRef.current = e.touches[0]?.clientY ?? null;
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      if (touchStartYRef.current === null) return;
      const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
      const diff = touchStartYRef.current - endY;
      touchStartYRef.current = null;
      if (Math.abs(diff) < 48) return;
      if (diff > 0) goToChapter(chapter + 1);
      else goToChapter(chapter - 1);
    },
    [chapter, goToChapter]
  );

  // Click-to-Bedazzle anywhere on stage
  const handleStageClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("button, a, input, form, [data-no-bedazzle]")) {
        return;
      }
      const rect = stageRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      const kind = GEM_CYCLE[gemCycleRef.current % GEM_CYCLE.length];
      gemCycleRef.current += 1;
      gemIdRef.current += 1;
      const rot = ((gemIdRef.current * 37) % 44) - 22;
      const scale = 0.85 + ((gemIdRef.current * 13) % 40) / 100;

      // Explode diamond shards + flash ring on live canvas
      canvasRef.current?.burst(e.clientX, e.clientY);

      setGems((prev) => {
        const next = [
          ...prev,
          { id: gemIdRef.current, chapter, x, y, kind, rot, scale },
        ];
        return next.length > 48 ? next.slice(next.length - 48) : next;
      });
    },
    [chapter]
  );

  const clearChapterGems = useCallback(() => {
    setGems((prev) => prev.filter((g) => g.chapter !== chapter));
  }, [chapter]);

  const handleReserveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    const hash = Math.abs(
      email
        .trim()
        .split("")
        .reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) | 0, 7)
    );
    const num = String((hash % 8999) + 1000);
    setTicketCode(`PRISM-01-${num}`);
    setEmail("");
  };

  const isPinkTheme = chapter === 0 || chapter === 2;
  const activeSpecimen = SPECIMENS[specimenIndex];
  const chapterGems = gems.filter((g) => g.chapter === chapter);

  return (
    <main
      ref={stageRef}
      onClick={handleStageClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={`pc-stage-root relative h-[100dvh] w-full overflow-hidden select-none transition-colors duration-200 ${
        isPinkTheme ? "pc-theme-pink" : "pc-theme-ink"
      }`}
    >
      {/* Shared Hub Control Menu */}
      <div data-no-bedazzle>
        <MiniHubMenu />
      </div>

      {/* Live 60fps Specular Starburst & Click-Burst Particle Canvas */}
      <PrismCrushCanvas ref={canvasRef} isPinkTheme={isPinkTheme} />

      {/* Direct-flash shutter overlay on chapter transition */}
      {flashKey > 0 && (
        <div
          key={flashKey}
          aria-hidden="true"
          className="pc-flash-overlay pointer-events-none fixed inset-0 z-50"
          style={{
            backgroundColor: isPinkTheme ? "#FFFFFF" : "var(--pc-pink)",
          }}
        />
      )}

      {/* Top Editorial HUD (Zero pill badges, strict hairline framing) */}
      <header
        data-no-bedazzle
        className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between border-b-2 border-current px-3 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase md:px-6"
        style={{ backgroundColor: "var(--pc-bg)" }}
      >
        <div className="flex items-center gap-3 md:gap-5">
          <span className="font-bold tracking-[0.2em]">
            PRISMCRUSH
          </span>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <span className="hidden md:inline">
            TOQUE PARA CRAVEJAR
          </span>
          <span className="border-2 border-current px-2 py-1 tabular-nums">
            CRISTAIS {String(chapterGems.length).padStart(2, "0")}
          </span>
          {chapterGems.length > 0 && (
            <button
              type="button"
              onClick={clearChapterGems}
              className="cursor-pointer border-2 border-current px-2 py-1 transition-colors hover:bg-[var(--pc-fg)] hover:text-[var(--pc-bg)]"
            >
              LIMPAR
            </button>
          )}
          <span className="font-bold tabular-nums">
            0{chapter + 1} · 04
          </span>
        </div>
      </header>

      {/* Desktop Right-Edge Chapter Index Rail */}
      <nav
        aria-label="Capítulos PrismCrush"
        data-no-bedazzle
        className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 flex-col border-y-2 border-l-2 border-current md:flex"
        style={{ backgroundColor: "var(--pc-bg)" }}
      >
        {CHAPTER_LABELS.map((item, idx) => {
          const active = idx === chapter;
          return (
            <button
              key={item.num}
              type="button"
              onClick={() => goToChapter(idx)}
              className={`cursor-pointer border-b-2 border-current px-3 py-3 text-left text-[10px] font-semibold tracking-[0.16em] uppercase last:border-b-0 transition-colors ${
                active
                  ? "bg-[var(--pc-fg)] text-[var(--pc-bg)]"
                  : "hover:bg-[var(--pc-fg)] hover:text-[var(--pc-bg)]"
              }`}
            >
              <span className="block font-bold">{item.num}</span>
            </button>
          );
        })}
      </nav>

      {/* Mobile Bottom Chapter Bar */}
      <nav
        aria-label="Capítulos Mobile"
        data-no-bedazzle
        className="fixed bottom-0 left-0 right-0 z-40 flex border-t-2 border-current md:hidden"
        style={{ backgroundColor: "var(--pc-bg)" }}
      >
        {CHAPTER_LABELS.map((item, idx) => {
          const active = idx === chapter;
          return (
            <button
              key={item.num}
              type="button"
              onClick={() => goToChapter(idx)}
              className={`flex-1 border-r-2 border-current py-2.5 text-center text-[10px] font-semibold tracking-[0.12em] uppercase last:border-r-0 ${
                active ? "bg-[var(--pc-fg)] text-[var(--pc-bg)]" : ""
              }`}
            >
              {item.num} {item.label.split(" ")[0]}
            </button>
          );
        })}
      </nav>

      {/* Active Chapter Viewport */}
      <div
        key={chapter}
        className="pc-stage-enter relative h-full w-full pt-12 pb-11 md:pt-12 md:pb-0 md:pr-11"
      >
        {/* ================================================================
            CHAPTER 01 — CAPA ZINE / FLASH (PINK BG / INK FG)
            13-col broken grid: PRISM bleeds past col 13, Crush plate crosses photo
           ================================================================ */}
        {chapter === 0 && (
          <section className="pc-grid-13 relative h-full items-stretch px-3 py-3 md:px-6 md:py-5">
            {/* Giant broken-grid display headline bleeding past column 13 */}
            <div className="pc-parallax-bg pc-stagger-1 pointer-events-none col-span-13 z-20 flex flex-col justify-start md:-mr-[5vw]">
              <h1 className="pc-font-display text-[clamp(3.9rem,14.5vw,13.2rem)] leading-[0.80] font-extrabold tracking-[-0.06em] uppercase">
                PRISM
              </h1>
            </div>

            {/* Left editorial manifesto block (cols 1-4) */}
            <div className="pc-stagger-2 col-span-13 md:col-span-4 z-20 flex flex-col justify-between gap-3 py-2 md:pl-8 md:py-4">
              <div className="border-t-2 border-current pt-2.5">
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase">
                  COLEÇÃO PRISM
                </p>
                <p className="pc-font-editorial mt-2 text-2xl leading-[1.08] font-black md:text-4xl">
                  Brilho ilegal para quem cansou de tela fosca.
                </p>
              </div>

              {/* Layered editorial inset — chrome nails + heart crystal mirror */}
              <div
                data-prism-src="/assets/prismcrush/editorial-nails.jpg"
                className="pc-parallax-deep pc-card-pop-a hidden h-36 w-32 overflow-hidden border-2 border-current bg-[#07050A] md:block lg:h-44 lg:w-36"
              >
                <img
                  src="/assets/prismcrush/editorial-nails.jpg"
                  alt="Unhas cromadas com strass segurando espelho coração de cristal"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => goToChapter(1)}
                  className="cursor-pointer border-2 border-current bg-[var(--pc-fg)] px-4 py-2.5 text-xs font-semibold tracking-[0.14em] text-[var(--pc-bg)] uppercase transition-transform active:translate-y-0.5"
                >
                  EXPLORAR EDITORIAL ↓
                </button>
                <button
                  type="button"
                  onClick={() => goToChapter(2)}
                  className="cursor-pointer border-2 border-current px-3.5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition-colors hover:bg-[var(--pc-fg)] hover:text-[var(--pc-bg)]"
                >
                  VER 5 PEÇAS
                </button>
              </div>
            </div>

            {/* Hero Eyewear Photo (cols 5-12, broken diagonally by rhinestone Crush plate) */}
            <div className="pc-card-reveal-up relative col-span-13 md:col-span-9 md:col-start-5 flex items-center justify-center">
              <div
                data-prism-src="/assets/prismcrush/hero-eyewear.jpg"
                className="pc-parallax-tilt pc-sheen-sweep relative h-[38dvh] w-full overflow-hidden border-2 border-current bg-[#07050A] md:h-[62dvh]"
              >
                <img
                  src="/assets/prismcrush/hero-eyewear.jpg"
                  alt="PrismCrush Visor 01 em cromo líquido com cristais rosa"
                  className="h-full w-full object-cover object-center"
                />
                {/* Top-left piece caption */}
                <div className="pointer-events-none absolute top-3 left-3 border-2 border-[var(--pc-pink)] bg-[#07050A] px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-[var(--pc-pink)] uppercase">
                  PRISM-01 · CROMO LÍQUIDO
                </div>
                {/* Chrome star blended right into dark corner of eyewear frame */}
                <img
                  src="/assets/prismcrush/chrome-star.jpg"
                  alt=""
                  aria-hidden="true"
                  className="pc-float-star pointer-events-none absolute -top-4 -right-4 h-24 w-24 object-contain mix-blend-screen md:h-36 md:w-36"
                />
              </div>

              {/* Rhinestone "Crush" physical lettering plate breaking past bottom edge */}
              <div className="pc-parallax-fg pc-card-pop-b pc-sheen-sweep pointer-events-none absolute -bottom-3 left-2 z-30 w-[60%] border-2 border-current bg-[#07050A] p-1.5 md:-bottom-5 md:left-6 md:w-[46%] md:p-2">
                <img
                  src="/assets/prismcrush/rhinestone-crush.jpg"
                  alt="Lettering físico Crush em strass rosa e pérolas"
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
          </section>
        )}

        {/* ================================================================
            CHAPTER 02 — COLAGEM KISS N TELL (INK BG / PINK FG)
            13-col broken grid: main editorial photo + 2 zoomed pixel-cutouts
            + iOS blue selection-handle callouts + screen-blended crystal charms
           ================================================================ */}
        {chapter === 1 && (
          <section className="pc-grid-13 relative h-full items-center px-3 py-3 md:px-6 md:py-5">
            {/* Constellation SVG connecting the collage cutouts */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full md:block"
              viewBox="0 0 1300 800"
              preserveAspectRatio="none"
            >
              <polyline
                points="140,180 420,130 760,260 1110,190 960,590 520,650"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeDasharray="6 6"
                className="pc-constellation-flow"
              />
              <circle cx="140" cy="180" r="4" fill="currentColor" />
              <circle cx="420" cy="130" r="4" fill="currentColor" />
              <circle cx="760" cy="260" r="5" fill="currentColor" />
              <circle cx="1110" cy="190" r="4" fill="currentColor" />
              <circle cx="960" cy="590" r="4" fill="currentColor" />
            </svg>

            {/* Primary Editorial Look Portrait (cols 2-7) */}
            <div className="pc-card-reveal-clip relative col-span-13 md:col-span-6 md:col-start-2 z-20 flex items-center">
              <div
                data-prism-src="/assets/prismcrush/editorial-look.jpg"
                className="pc-parallax-tilt pc-sheen-sweep relative h-[34dvh] w-full overflow-hidden border-2 border-current md:h-[74dvh]"
              >
                <img
                  src="/assets/prismcrush/editorial-look.jpg"
                  alt="Editorial direct-flash Y2K com choker de strass e brincos estrela"
                  className="h-full w-full object-cover object-top"
                />

                {/* iOS blue selection-handle collage callout #1 */}
                <div className="pointer-events-none absolute top-5 left-4 z-30 text-xs font-semibold md:top-8 md:left-6 md:text-sm">
                  <span className="pc-editor-selection">
                    too bright to scroll past
                  </span>
                </div>

                {/* iOS blue selection-handle collage callout #2 */}
                <div className="pointer-events-none absolute right-4 bottom-6 z-30 text-[11px] font-semibold md:right-6 md:bottom-10 md:text-xs">
                  <span className="pc-editor-selection">
                    420 cristais cravados à mão
                  </span>
                </div>
              </div>

              {/* Distinct Editorial Inset #1 (Chrome Nails + Heart Mirror) breaking LEFT across col 1 */}
              <div
                data-prism-src="/assets/prismcrush/editorial-nails.jpg"
                className="pc-parallax-fg pc-card-pop-a pc-drift-a absolute -bottom-3 -left-2 z-30 hidden h-32 w-28 overflow-hidden border-2 border-current bg-[#07050A] md:block md:-left-8 md:h-40 md:w-32"
              >
                <img
                  src="/assets/prismcrush/editorial-nails.jpg"
                  alt="Detalhe unhas cromadas e espelho de cristal"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Distinct Editorial Inset #2 (Bedazzled Chrome Lips + Star Stickers) breaking RIGHT across col 8 */}
              <div
                data-prism-src="/assets/prismcrush/bedazzled-lips.jpg"
                className="pc-parallax-deep pc-card-pop-b pc-drift-b absolute top-8 -right-14 z-30 hidden h-36 w-36 overflow-hidden border-2 border-current bg-[#07050A] lg:block"
              >
                <img
                  src="/assets/prismcrush/bedazzled-lips.jpg"
                  alt="Macro editorial com lábios rosa cromo e estrelas de cristal"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Right Zine Editorial Column + Screen-Blended Crystal Butterfly & Heart (cols 9-13) */}
            <div className="pc-stagger-2 relative col-span-13 md:col-span-5 md:col-start-9 z-20 flex flex-col justify-between gap-4 pt-3 md:h-[74dvh] md:pt-0">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase">
                  EDITORIAL
                </p>
                <h2 className="pc-font-display mt-2 text-[clamp(1.9rem,4.4vw,4.1rem)] leading-[0.88] font-extrabold tracking-[-0.04em] uppercase md:-ml-6">
                  EXCESSO COM PRECISÃO.
                </h2>
                <p className="pc-font-editorial mt-2.5 text-lg leading-[1.15] font-bold md:mt-3 md:text-3xl">
                  Cada peça nasce como adesivo de revista, recorte de flash e
                  joia de vitrine noturna.
                </p>
              </div>

              {/* Real Nano Banana Turquoise Crystal Butterfly + Silver Heart */}
              <div className="pc-parallax-fg relative flex items-center justify-center">
                <img
                  src="/assets/prismcrush/crystal-charms.jpg"
                  alt="Charms de borboleta de cristal turquesa e coração cravejado em diamantes"
                  className="pc-float-charm pc-edge-melt h-24 w-auto object-contain mix-blend-lighten md:h-44"
                />
              </div>

              <div className="flex items-center justify-between border-t-2 border-current pt-3 text-[11px] font-semibold tracking-[0.12em] uppercase">
                <span>PRISMCRUSH ATELIER</span>
                <button
                  type="button"
                  onClick={() => goToChapter(2)}
                  className="cursor-pointer border-2 border-current bg-[var(--pc-fg)] px-3.5 py-2 text-[var(--pc-bg)]"
                >
                  VER PEÇAS →
                </button>
              </div>
            </div>
          </section>
        )}

        {/* ================================================================
            CHAPTER 03 — RAIO-X DA JOIA (PINK BG / INK FG)
            13-col broken grid: specimen bleeds left edge, giant № breaks col 7/8 seam
            Zero 3-equal-card grid — single interactive specimen bench + hairline ledger
           ================================================================ */}
        {chapter === 2 && (
          <section className="pc-grid-13 relative h-full items-center px-3 py-3 md:px-6 md:py-5">
            {/* Left Specimen Stage (cols 1-7, breaking left margin) */}
            <div className="pc-card-reveal-clip relative col-span-13 md:col-span-7 md:-ml-6 flex flex-col gap-2">
              <div
                key={activeSpecimen.code}
                data-prism-src={activeSpecimen.image}
                className="pc-parallax-tilt pc-specimen-swap pc-sheen-sweep relative h-[36dvh] w-full overflow-hidden border-y-2 border-r-2 border-l-2 border-current bg-[#000000] md:h-[66dvh] md:border-l-0"
              >
                <img
                  src={activeSpecimen.image}
                  alt={activeSpecimen.name}
                  className="pc-edge-melt h-full w-full object-contain"
                />
              </div>

              {/* Oversized Specimen Number breaking across col 7/8 seam */}
              <div
                key={`num-${activeSpecimen.code}`}
                className="pc-parallax-fg pc-card-pop-a pointer-events-none absolute -top-3 right-2 z-30 md:top-6 md:-right-12"
              >
                <span className="pc-font-display inline-block border-2 border-current bg-[var(--pc-fg)] px-3 py-1 text-3xl leading-none font-extrabold text-[var(--pc-bg)] md:text-6xl">
                  №{activeSpecimen.code}
                </span>
              </div>
            </div>

            {/* Right Raw Hairline Spec Ledger (cols 8-13) */}
            <div className="col-span-13 md:col-span-6 md:col-start-8 z-20 flex flex-col justify-between gap-3 pt-2 md:h-[66dvh] md:pl-8 md:pt-0">
              {/* Piece Switcher Visual Strip (5 unique specimens, zero pills) */}
              <div className="pc-card-reveal-up flex border-2 border-current" data-no-bedazzle>
                {SPECIMENS.map((item, idx) => {
                  const active = idx === specimenIndex;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => setSpecimenIndex(idx)}
                      className={`flex flex-1 cursor-pointer flex-col items-center gap-1 border-r-2 border-current p-1.5 text-center text-[9px] font-bold tracking-[0.12em] uppercase last:border-r-0 md:text-[10px] ${
                        active
                          ? "bg-[var(--pc-fg)] text-[var(--pc-bg)]"
                          : "hover:bg-[var(--pc-fg)] hover:text-[var(--pc-bg)]"
                      }`}
                    >
                      <span className="block h-8 w-full overflow-hidden border border-current bg-[#07050A] md:h-11">
                        <img
                          src={item.image}
                          alt={item.tabLabel}
                          className="h-full w-full object-cover"
                        />
                      </span>
                      <span>{item.tabLabel}</span>
                    </button>
                  );
                })}
              </div>

              <div key={`info-${activeSpecimen.code}`} className="pc-specimen-swap">
                <h2 className="pc-font-display text-[clamp(1.85rem,4.4vw,3.9rem)] leading-[0.88] font-extrabold tracking-[-0.04em] uppercase">
                  {activeSpecimen.name}
                </h2>
                <p className="pc-font-editorial mt-1 text-lg font-bold md:text-2xl">
                  {activeSpecimen.subtitle}
                </p>
                <p className="mt-2 text-xs leading-relaxed font-medium md:text-sm">
                  {activeSpecimen.note}
                </p>
              </div>

              {/* Raw Hairline Technical Table */}
              <dl
                key={`dl-${activeSpecimen.code}`}
                className="divide-y-2 divide-current border-y-2 border-current text-[11px] md:text-xs"
              >
                <div
                  className="pc-row-cascade flex justify-between gap-4 py-2"
                  style={{ "--row-delay": "80ms" } as React.CSSProperties}
                >
                  <dt className="font-bold uppercase">MATERIAL</dt>
                  <dd className="text-right font-medium">{activeSpecimen.material}</dd>
                </div>
                <div
                  className="pc-row-cascade flex justify-between gap-4 py-2"
                  style={{ "--row-delay": "140ms" } as React.CSSProperties}
                >
                  <dt className="font-bold uppercase">CRAVAÇÃO</dt>
                  <dd className="text-right font-medium">{activeSpecimen.stones}</dd>
                </div>
                <div
                  className="pc-row-cascade flex justify-between gap-4 py-2"
                  style={{ "--row-delay": "200ms" } as React.CSSProperties}
                >
                  <dt className="font-bold uppercase">TIRAGEM</dt>
                  <dd className="text-right font-medium">{activeSpecimen.edition}</dd>
                </div>
                <div
                  className="pc-row-cascade flex items-baseline justify-between gap-4 py-2"
                  style={{ "--row-delay": "260ms" } as React.CSSProperties}
                >
                  <dt className="font-bold uppercase">VALOR</dt>
                  <dd className="pc-font-display text-xl font-extrabold md:text-2xl">
                    {activeSpecimen.price}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => goToChapter(3)}
                className="w-full cursor-pointer border-2 border-current bg-[var(--pc-fg)] py-3 text-xs font-bold tracking-[0.16em] text-[var(--pc-bg)] uppercase transition-transform active:translate-y-0.5 md:text-sm"
              >
                RESERVAR {activeSpecimen.name} →
              </button>
            </div>
          </section>
        )}

        {/* ================================================================
            CHAPTER 04 — MANIFESTO & RESERVA DROP 01 (INK BG / PINK FG)
            13-col broken grid: free Bedazzle poster + screen-blended Rhinestone Crush
            + raw full-width hairline reservation strip (zero centered card box!)
           ================================================================ */}
        {chapter === 3 && (
          <section className="pc-grid-13 relative h-full grid-rows-[1fr_auto] px-3 py-3 md:px-6 md:py-5">
            {/* Free Bedazzle Poster Area */}
            <div className="relative col-span-13 flex flex-col items-center justify-center overflow-hidden">
              {/* Floating Collector Cutout Left — Pearl Chrome Bag */}
              <div
                data-prism-src="/assets/prismcrush/chrome-bag.jpg"
                className="pc-parallax-fg pc-card-pop-a pc-drift-a absolute top-14 left-16 z-10 hidden h-44 w-36 overflow-hidden border-2 border-current bg-[#07050A] lg:block"
              >
                <img
                  src="/assets/prismcrush/chrome-bag.jpg"
                  alt="Mini Bag Cromada com Pérolas"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Floating Collector Cutout Right — Heartbreaker Choker */}
              <div
                data-prism-src="/assets/prismcrush/crystal-choker.jpg"
                className="pc-parallax-deep pc-card-pop-b pc-drift-b absolute top-44 right-16 z-10 hidden h-36 w-36 overflow-hidden border-2 border-current bg-[#07050A] lg:block"
              >
                <img
                  src="/assets/prismcrush/crystal-choker.jpg"
                  alt="Gargantilha Cromada com Corações de Cristal"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Floating Chrome Star top-right breaking grid */}
              <img
                src="/assets/prismcrush/chrome-star.jpg"
                alt=""
                aria-hidden="true"
                className="pc-float-star pc-edge-melt pointer-events-none absolute -top-2 right-0 h-28 w-28 object-contain mix-blend-lighten md:top-2 md:right-6 md:h-48 md:w-48"
              />

              {/* Giant broken-grid manifesto line */}
              <p className="pc-stagger-1 text-center text-[11px] font-semibold tracking-[0.22em] uppercase">
                EDIÇÃO LIMITADA
              </p>

              {/* Real Rhinestone "Crush" Script glowing directly on #07050A */}
              <div className="pc-parallax-tilt pc-stagger-2 pc-sheen-sweep my-2 flex w-[88%] max-w-[680px] justify-center md:my-3">
                <img
                  src="/assets/prismcrush/rhinestone-crush.jpg"
                  alt="Crush em cristais e pérolas"
                  className="pc-edge-melt pointer-events-none w-full object-contain mix-blend-lighten"
                />
              </div>

              <h2 className="pc-parallax-bg pc-stagger-3 pc-font-display text-center text-[clamp(2rem,6.5vw,6rem)] leading-[0.86] font-extrabold tracking-[-0.05em] uppercase md:-mx-[4vw]">
                ACESSO ANTECIPADO
              </h2>
            </div>

            {/* Bottom Raw Hairline Reservation Strip (cols 1-13, zero rounded box) */}
            <div
              data-no-bedazzle
              className="pc-card-reveal-up col-span-13 z-30 border-t-2 border-current pt-3 md:pt-4"
            >
              {ticketCode ? (
                <div className="flex flex-col items-start justify-between gap-3 border-2 border-current bg-[var(--pc-fg)] p-3 text-[var(--pc-bg)] md:flex-row md:items-center md:p-4">
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.2em] uppercase">
                      RESERVA CONFIRMADA · {activeSpecimen.name}
                    </p>
                    <p className="pc-font-display text-2xl font-extrabold tracking-tight md:text-3xl">
                      TICKET #{ticketCode}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setTicketCode(null)}
                    className="cursor-pointer border-2 border-current px-4 py-2 text-xs font-bold tracking-[0.14em] uppercase"
                  >
                    NOVA RESERVA
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleReserveSubmit}
                  className="grid grid-cols-1 gap-2 md:grid-cols-13 md:items-stretch"
                >
                  <div className="flex flex-col justify-center border-2 border-current px-3 py-2 md:col-span-4">
                    <span className="text-[10px] font-bold tracking-[0.16em] uppercase">
                      PEÇA SELECIONADA
                    </span>
                    <span className="pc-font-display text-base font-extrabold uppercase">
                      {activeSpecimen.name} · {activeSpecimen.price}
                    </span>
                  </div>

                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="SEU@EMAIL.COM"
                    aria-label="Seu e-mail para reserva"
                    className="border-2 border-current bg-transparent px-3 py-3 text-xs font-semibold tracking-[0.1em] uppercase placeholder:text-current placeholder:opacity-75 md:col-span-6 md:text-sm"
                  />

                  <button
                    type="submit"
                    className="cursor-pointer border-2 border-current bg-[var(--pc-fg)] px-4 py-3 text-xs font-bold tracking-[0.16em] text-[var(--pc-bg)] uppercase transition-transform active:translate-y-0.5 md:col-span-3 md:text-sm"
                  >
                    RESERVAR ACESSO →
                  </button>
                </form>
              )}
            </div>
          </section>
        )}
      </div>

      {/* Click-to-Bedazzle Permanent Stamped Crystals Layer (per chapter) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      >
        {chapterGems.map((gem) => (
          <div
            key={gem.id}
            className="pc-gem-stamped absolute"
            style={
              {
                left: `${gem.x}%`,
                top: `${gem.y}%`,
                "--gem-rot": `${gem.rot}deg`,
              } as React.CSSProperties
            }
          >
            <div
              className="pc-gem-twinkle"
              style={{
                transform: `scale(${gem.scale})`,
                animationDelay: `${(gem.id % 7) * 0.42}s`,
              }}
            >
              <CrystalGemSvg kind={gem.kind} size={44} />
            </div>
            <span className="pc-gem-burst pointer-events-none absolute inset-0 flex items-center justify-center">
              <span className="h-7 w-[2px] bg-white" />
              <span className="absolute h-[2px] w-7 bg-white" />
            </span>
          </div>
        ))}
      </div>

      {/* Prismatic RGB Cursor Loupe (Desktop Hover on Photos — true 2.4x optical magnification) */}
      <div ref={loupeRef} data-active="false" className="pc-loupe hidden bg-[#000000] md:block">
        <div
          ref={loupeBaseRef}
          className="absolute inset-0 bg-no-repeat"
        />
        <div
          ref={loupeRedRef}
          className="absolute inset-0 bg-no-repeat mix-blend-screen"
          style={{
            filter: "saturate(2.4) hue-rotate(-28deg)",
            opacity: 0.5,
          }}
        />
        <div
          ref={loupeCyanRef}
          className="absolute inset-0 bg-no-repeat mix-blend-screen"
          style={{
            filter: "saturate(2.2) hue-rotate(155deg)",
            opacity: 0.42,
          }}
        />
        {/* Diamond facet crosshair */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-full w-[1px] bg-white/70" />
          <div className="absolute h-[1px] w-full bg-white/70" />
          <div className="absolute h-6 w-6 rotate-45 border border-white" />
        </div>
        <span
          ref={loupeCoordsRef}
          className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-[#07050A] px-1.5 py-0.5 text-[9px] font-bold tracking-widest text-[#FF47AB]"
        >
          00:00
        </span>
      </div>
    </main>
  );
}
