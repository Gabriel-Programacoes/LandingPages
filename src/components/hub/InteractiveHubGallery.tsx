"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CodeIcon,
  CopyIcon,
  EnvelopeSimpleIcon,
  MapPinIcon,
  SquaresFourIcon,
} from "@phosphor-icons/react";
import {
  SiFramer,
  SiGithub,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
} from "@icons-pack/react-simple-icons";
import { CONTACT_EMAIL, CONTACT_WHATSAPP } from "@/lib/profile";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import LanguageSelector from "@/components/hub/LanguageSelector";
import { CaseStudyDrawer, IndexOverlay } from "@/components/hub/HubOverlays";

const SpatialGalleryCanvas = dynamic(
  () => import("@/components/hub/SpatialGalleryCanvas"),
  { ssr: false }
);

function StackBrandIcon({ item }: { item: string }) {
  const className = "size-4 text-[oklch(72%_0.01_260)]";
  if (item === "Next.js") return <SiNextdotjs aria-hidden className={className} />;
  if (item === "React") return <SiReact aria-hidden className={className} />;
  if (item === "TypeScript") return <SiTypescript aria-hidden className={className} />;
  if (item === "Tailwind CSS") return <SiTailwindcss aria-hidden className={className} />;
  if (item === "Framer Motion") return <SiFramer aria-hidden className={className} />;
  if (item === "Node.js") return <SiNodedotjs aria-hidden className={className} />;
  if (item === "Python") return <SiPython aria-hidden className={className} />;
  if (item === "Three.js") return <SiThreedotjs aria-hidden className={className} />;
  return <CodeIcon aria-hidden className={className} weight="duotone" />;
}

export default function InteractiveHubGallery() {
  const { locale, setLocale, t, profile, projects } = useLanguage();
  const framerReduced = useReducedMotion();
  const [mediaReduced, setMediaReduced] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const targetProgressRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [indexOpen, setIndexOpen] = useState(false);
  const [caseIndex, setCaseIndex] = useState<number | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const [galleryInView, setGalleryInView] = useState(true);
  const [emailCopied, setEmailCopied] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const triggerHaptic = useCallback(() => {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate(8);
      } catch {
        // Ignore on unsupported browsers
      }
    }
  }, []);

  useEffect(() => {
    const updateMobile = () => setIsMobile(window.innerWidth < 768);
    updateMobile();
    window.addEventListener("resize", updateMobile, { passive: true });
    return () => window.removeEventListener("resize", updateMobile);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setMediaReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Hide native OS scrollbar on the Hub route for borderless gallery immersion
  useEffect(() => {
    document.documentElement.classList.add("hub-hide-scrollbar");
    return () => {
      document.documentElement.classList.remove("hub-hide-scrollbar");
    };
  }, []);

  const reducedMotion = Boolean(framerReduced || mediaReduced);
  const is2DFallback = Boolean(reducedMotion || webglFailed);

  const total = projects.length;
  const safeIndex = Math.max(0, Math.min(total - 1, activeIndex));
  const safeIndexRef = useRef(safeIndex);
  safeIndexRef.current = safeIndex;
  const activeProject = projects[safeIndex] ?? projects[0];
  const caseProject = caseIndex !== null ? (projects[caseIndex] ?? null) : null;

  const emailHref = profile.links.find((l) => l.kind === "email")?.href ?? `mailto:${CONTACT_EMAIL}`;
  const whatsappHref = profile.links.find((l) => l.kind === "whatsapp")?.href ?? CONTACT_WHATSAPP;
  const githubHref =
    profile.links.find((l) => l.kind === "github")?.href ?? "https://github.com/Gabriel-Programacoes";
  const linkedinHref =
    profile.links.find((l) => l.kind === "linkedin")?.href ?? "https://www.linkedin.com/in/ghalvess/";
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}`;

  // Sync native scroll position inside the 3D track -> targetProgressRef (0..total-1)
  useEffect(() => {
    if (is2DFallback) return;

    const syncScroll = () => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const scrolled = Math.max(0, Math.min(scrollable, -rect.top));
      const normalized = scrolled / scrollable;
      targetProgressRef.current = normalized * (total - 1);

      // Pause WebGL automatically once user scrolls completely into the About/Contact finale
      setGalleryInView(rect.bottom > 40);
    };

    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });
    window.addEventListener("resize", syncScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", syncScroll);
      window.removeEventListener("resize", syncScroll);
    };
  }, [is2DFallback, total]);

  const scrollToProject = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(total - 1, index));
      const track = trackRef.current;
      if (!track) return;
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const targetY = track.offsetTop + (clamped / Math.max(1, total - 1)) * scrollable;
      window.scrollTo({ top: targetY, behavior: reducedMotion ? "auto" : "smooth" });
    },
    [total, reducedMotion]
  );

  // Keyboard Left/Right navigation while viewing the 3D gallery
  useEffect(() => {
    if (is2DFallback || indexOpen || caseIndex !== null || !galleryInView) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        scrollToProject(safeIndex + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        scrollToProject(safeIndex - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [is2DFallback, indexOpen, caseIndex, galleryInView, safeIndex, scrollToProject]);

  const handleSelect3D = useCallback(
    (index: number) => {
      triggerHaptic();
      if (index !== safeIndexRef.current) {
        scrollToProject(index);
      }
      setActiveIndex(index);
      setCaseIndex(index);
    },
    [scrollToProject, triggerHaptic]
  );

  const handleSwipeStep = useCallback(
    (delta: 1 | -1) => {
      const next = Math.max(0, Math.min(total - 1, safeIndexRef.current + delta));
      if (next !== safeIndexRef.current) {
        triggerHaptic();
        scrollToProject(next);
      }
    },
    [total, scrollToProject, triggerHaptic]
  );

  const handleJumpFromIndex = useCallback(
    (index: number) => {
      setIndexOpen(false);
      setCaseIndex(null);
      scrollToProject(index);
    },
    [scrollToProject]
  );

  const handleOpenCaseFromIndex = useCallback((index: number) => {
    setActiveIndex(index);
    setCaseIndex(index);
  }, []);

  const handleWebGLUnavailable = useCallback(() => {
    setWebglFailed(true);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      setEmailCopied(false);
    }
  };

  const scrollToSection = (id: string) => {
    setIndexOpen(false);
    setCaseIndex(null);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  };

  const canvasPaused = indexOpen || !galleryInView || (isMobile && caseIndex !== null);

  return (
    <main className="relative min-h-dvh w-full overflow-x-clip bg-[oklch(7%_0.008_260)] text-[oklch(95%_0.005_260)] font-[family-name:var(--font-geist-sans)]">
      {/* ====================================================================
          TOP FIXED HUD BAR (Safe-Area Aware, Zero Bullets)
          ==================================================================== */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-2 px-4 pb-3 pt-[max(0.875rem,env(safe-area-inset-top))] sm:px-8 sm:py-5">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" })}
          className="pointer-events-auto flex min-h-[44px] min-w-0 shrink flex-col justify-center text-left active:scale-[0.97] transition-transform"
        >
          <span className="truncate font-[family-name:var(--font-editorial)] text-sm font-semibold tracking-[0.04em] text-[oklch(96%_0.005_260)] sm:text-base">
            {profile.shortName}
          </span>
          <span className="hidden font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.16em] text-[oklch(62%_0.01_260)] sm:block">
            {profile.title}
          </span>
        </button>

        <nav
          aria-label="Hub Navigation"
          className="pointer-events-auto flex shrink-0 items-center gap-0.5 sm:gap-1 rounded-full border border-white/[0.12] bg-[oklch(9%_0.008_260/0.94)] sm:bg-[oklch(9%_0.008_260/0.84)] p-1 sm:backdrop-blur-xl sm:backdrop-saturate-[180%] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_12px_32px_rgba(0,0,0,0.45)] font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.16em]"
        >
          {!is2DFallback && (
            <button
              type="button"
              onClick={() => {
                triggerHaptic();
                setIndexOpen(true);
              }}
              className="inline-flex min-h-[38px] sm:h-8 items-center gap-1.5 rounded-full px-2 sm:px-3 text-[oklch(84%_0.01_260)] transition active:scale-[0.96] hover:bg-white/[0.08] hover:text-white"
            >
              <SquaresFourIcon className="size-3.5" weight="duotone" />
              <span className="hidden sm:inline">Index</span>
              <span className="tabular-nums text-[oklch(62%_0.01_260)]">
                {String(total).padStart(2, "0")}
              </span>
            </button>
          )}
          <button
            type="button"
            onClick={() => scrollToSection("about")}
            className="inline-flex min-h-[38px] sm:h-8 items-center rounded-full px-2 sm:px-3 text-[oklch(84%_0.01_260)] transition active:scale-[0.96] hover:bg-white/[0.08] hover:text-white"
          >
            {t.about.eyebrow}
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("contact")}
            className="inline-flex min-h-[38px] sm:h-8 items-center rounded-full px-2 sm:px-3 text-[oklch(84%_0.01_260)] transition active:scale-[0.96] hover:bg-white/[0.08] hover:text-white"
          >
            {t.common.contact}
          </button>
          <button
            type="button"
            onClick={() => {
              triggerHaptic();
              const order = ["pt-BR", "en", "es"] as const;
              const next = order[(order.indexOf(locale) + 1) % order.length];
              setLocale(next);
            }}
            aria-label={t.common.language}
            className="inline-flex min-h-[38px] items-center justify-center rounded-full border-l border-white/[0.10] px-2.5 text-white transition active:scale-[0.94] hover:bg-white/[0.08] md:hidden"
          >
            {locale === "pt-BR" ? "PT" : locale.toUpperCase()}
          </button>
          <div className="hidden md:block">
            <LanguageSelector showIcon={false} className="rounded-full border-0 bg-white/[0.04] shadow-none" />
          </div>
        </nav>
      </header>

      {/* ====================================================================
          STAGE 1: SCROLL-DRIVEN 3D SPATIAL GALLERY (or 2D Fallback)
          ==================================================================== */}
      {!is2DFallback ? (
        <section
          ref={trackRef}
          aria-label="3D Selected Works"
          className="relative w-full"
          style={{ height: `${isMobile ? Math.max(760, total * 85) : Math.max(980, total * 115)}vh` }}
        >
          <div className="sticky top-0 h-dvh w-full overflow-hidden">
            <SpatialGalleryCanvas
              projects={projects}
              targetProgressRef={targetProgressRef}
              focusedIndex={caseIndex}
              paused={canvasPaused}
              onActiveIndexChange={setActiveIndex}
              onSelectProject={handleSelect3D}
              onSwipeStep={handleSwipeStep}
              onWebGLUnavailable={handleWebGLUnavailable}
            />

            {/* Top & bottom obsidian vignettes for crisp HUD readability */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-10 h-32 bg-gradient-to-b from-[#050507]/85 via-[#050507]/35 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-48 bg-gradient-to-t from-[#050507]/95 via-[#050507]/50 to-transparent"
            />

            {/* Minimal vertical depth rail replacing the native OS scrollbar */}
            {activeProject && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-1/2 z-20 hidden h-28 w-[2px] -translate-y-1/2 overflow-hidden rounded-full bg-white/[0.10] sm:block"
              >
                <div
                  className="h-full w-full origin-top rounded-full transition-transform duration-300 ease-out will-change-transform"
                  style={{
                    transform: `scaleY(${(safeIndex + 1) / total})`,
                    backgroundColor: activeProject.accent,
                  }}
                />
              </div>
            )}

            {/* Bottom HUD inside the sticky stage (Ergonomic Thumb Zone on Mobile) */}
            {activeProject && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col gap-3.5 px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:flex-row sm:items-end sm:justify-between sm:gap-4 sm:px-8 sm:pb-7">
                <div className="pointer-events-auto max-w-xl">
                  {/* Mobile slim horizontal progress bar */}
                  <div
                    aria-hidden="true"
                    className="mb-3 h-[2px] w-full overflow-hidden rounded-full bg-white/[0.10] sm:hidden"
                  >
                    <div
                      className="h-full w-full origin-left rounded-full transition-transform duration-300 ease-out will-change-transform"
                      style={{
                        transform: `scaleX(${(safeIndex + 1) / total})`,
                        backgroundColor: activeProject.accent,
                      }}
                    />
                  </div>

                  <motion.div
                    key={activeProject.slug}
                    initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="will-change-transform"
                  >
                    <div className="flex items-center gap-2 font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.2em]">
                      <span className="tabular-nums text-[oklch(74%_0.01_260)]">
                        {String(safeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                      </span>
                      <span className="text-white/20">/</span>
                      <span style={{ color: activeProject.accent }}>{activeProject.tag}</span>
                      <span className="hidden text-white/20 sm:inline">/</span>
                      <span className="hidden text-[oklch(68%_0.01_260)] sm:inline">
                        {activeProject.category}
                      </span>
                    </div>
                    <h1 className="mt-1 font-[family-name:var(--font-editorial)] text-2xl font-semibold tracking-[-0.025em] text-white sm:mt-1.5 sm:text-5xl">
                      {activeProject.name}
                    </h1>
                    <p className="mt-0.5 line-clamp-1 text-xs text-[oklch(74%_0.01_260)] sm:mt-1 sm:text-sm">
                      {activeProject.strength}
                    </p>
                  </motion.div>
                </div>

                <div className="pointer-events-auto flex w-full items-center gap-2 sm:w-auto sm:justify-end">
                  {safeIndex === total - 1 ? (
                    <button
                      type="button"
                      onClick={() => scrollToSection("about")}
                      className="hidden sm:inline-flex mr-1 h-11 items-center gap-1.5 rounded-full border border-white/[0.14] bg-[oklch(9%_0.008_260/0.82)] px-4 font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.16em] text-[oklch(82%_0.01_260)] backdrop-blur-xl transition active:scale-[0.96] hover:border-white/35 hover:text-white"
                    >
                      <span>{t.about.eyebrow}</span>
                      <ArrowDownIcon className="size-3.5" />
                    </button>
                  ) : (
                    <span className="mr-2 hidden font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.18em] text-[oklch(58%_0.01_260)] lg:inline">
                      Scroll
                    </span>
                  )}

                  <div className="flex shrink-0 items-center overflow-hidden rounded-full border border-white/[0.12] bg-[oklch(9%_0.008_260/0.94)] sm:bg-[oklch(9%_0.008_260/0.84)] sm:backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.10)]">
                    <button
                      type="button"
                      onClick={() => {
                        triggerHaptic();
                        scrollToProject(safeIndex - 1);
                      }}
                      disabled={safeIndex === 0}
                      aria-label="Previous project"
                      className="flex h-11 w-11 items-center justify-center text-[oklch(78%_0.01_260)] transition active:scale-[0.92] hover:bg-white/[0.07] hover:text-white disabled:opacity-30"
                    >
                      <ArrowLeftIcon className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        triggerHaptic();
                        scrollToProject(safeIndex + 1);
                      }}
                      disabled={safeIndex === total - 1}
                      aria-label="Next project"
                      className="flex h-11 w-11 items-center justify-center border-l border-white/[0.08] text-[oklch(78%_0.01_260)] transition active:scale-[0.92] hover:bg-white/[0.07] hover:text-white disabled:opacity-30"
                    >
                      <ArrowRightIcon className="size-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelect3D(safeIndex)}
                    className="inline-flex h-11 shrink-0 items-center justify-center rounded-full border border-white/[0.16] bg-[oklch(9%_0.008_260/0.94)] sm:bg-[oklch(9%_0.008_260/0.84)] px-3.5 sm:px-4 font-[family-name:var(--font-geist-mono)] text-[10px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[oklch(88%_0.008_260)] sm:backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] transition active:scale-[0.96] hover:border-white/40 hover:text-white"
                  >
                    <span className="sm:hidden">Case</span>
                    <span className="hidden sm:inline">{t.observatory.casePanel.selectedCase}</span>
                  </button>

                  {activeProject.externalUrl ? (
                    <a
                      href={activeProject.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-full px-4 sm:px-5 font-[family-name:var(--font-geist-mono)] text-[10px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#050507] shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition active:scale-[0.97] hover:brightness-110"
                      style={{ backgroundColor: activeProject.accent }}
                    >
                      <span className="truncate">{t.observatory.card.viewWork}</span>
                      <ArrowUpRightIcon className="size-3.5 shrink-0" weight="bold" />
                    </a>
                  ) : (
                    <Link
                      href={activeProject.slug}
                      className="inline-flex h-11 flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-full px-4 sm:px-5 font-[family-name:var(--font-geist-mono)] text-[10px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#050507] shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition active:scale-[0.97] hover:brightness-110"
                      style={{ backgroundColor: activeProject.accent }}
                    >
                      <span className="truncate">{t.observatory.card.viewWork}</span>
                      <ArrowUpRightIcon className="size-3.5 shrink-0" weight="bold" />
                    </Link>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
      ) : (
        <IndexOverlay
          open
          isFallback
          projects={projects}
          t={t}
          onOpenCase={handleOpenCaseFromIndex}
        />
      )}

      {/* ====================================================================
          STAGE 2: EDITORIAL ABOUT & STACK FINALE (Monumental Focus at End)
          ==================================================================== */}
      <section
        id="about"
        className="relative z-20 border-t border-white/[0.10] bg-[oklch(7.5%_0.008_260)] px-5 py-16 sm:px-8 sm:py-24 lg:py-36"
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/[0.09] pb-10">
            <div>
              <p className="font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.28em] text-[oklch(62%_0.01_260)]">
                {t.about.eyebrow}
              </p>
              <h2 className="mt-4 font-[family-name:var(--font-editorial)] text-[clamp(2.6rem,6.5vw,5.4rem)] font-semibold leading-[0.96] tracking-[-0.03em] text-white">
                {t.about.titleFirst}
                <br />
                <span className="text-[oklch(58%_0.01_260)]">{t.about.titleSecond}</span>
              </h2>
            </div>

            <div className="flex flex-col gap-1.5 font-[family-name:var(--font-geist-mono)] text-[11px] uppercase tracking-[0.16em] text-[oklch(70%_0.01_260)]">
              <span className="inline-flex items-center gap-2 text-white">
                <MapPinIcon className="size-3.5 text-[oklch(75%_0.01_260)]" weight="duotone" />
                {t.about.basedIn}: {profile.location}
              </span>
              <span>{profile.availability.join(" / ")}</span>
            </div>
          </div>

          <div className="mt-14 grid gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
            {/* Left column: Narrative & Specialties */}
            <div className="space-y-8">
              <p className="font-[family-name:var(--font-editorial)] text-2xl font-medium leading-[1.35] tracking-[-0.015em] text-[oklch(94%_0.005_260)] sm:text-3xl">
                {profile.bio}
              </p>
              <p className="max-w-xl text-sm leading-7 text-[oklch(72%_0.01_260)] sm:text-[15px]">
                {profile.about}
              </p>
              <p className="max-w-xl rounded-2xl border border-white/[0.08] bg-[oklch(9.5%_0.008_260)] p-5 text-sm leading-7 text-[oklch(82%_0.008_260)]">
                {profile.positioning}
              </p>

              {/* Numbered Specialties Ledger (zero bullets) */}
              <div className="border-t border-white/[0.09] pt-2">
                {profile.specialties.map((item, idx) => (
                  <div
                    key={item}
                    className="flex items-baseline justify-between gap-4 border-b border-white/[0.07] py-3.5"
                  >
                    <span className="font-[family-name:var(--font-geist-mono)] text-[10px] tabular-nums text-[oklch(58%_0.01_260)]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-sm font-medium text-[oklch(88%_0.006_260)] sm:text-[15px]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right column: Core Stack Matrix */}
            <div className="flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <p className="font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.24em] text-[oklch(62%_0.01_260)]">
                  {t.profileSignal.coreStack}
                </p>
                <div className="grid gap-4">
                  {profile.stack.map((group) => (
                    <div
                      key={group.label}
                      className="rounded-3xl border border-white/[0.09] bg-[oklch(9.5%_0.008_260)] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                    >
                      <p className="mb-3.5 font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.2em] text-[oklch(62%_0.01_260)]">
                        {group.label}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center gap-2 rounded-xl border border-white/[0.09] bg-black/35 px-3 py-1.5 text-xs text-[oklch(86%_0.006_260)]"
                          >
                            <StackBrandIcon item={item} />
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-white/[0.09] bg-[oklch(9.5%_0.008_260)] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <p className="font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.2em] text-[oklch(62%_0.01_260)]">
                  {profile.education.heading}
                </p>
                <p className="mt-2.5 font-[family-name:var(--font-editorial)] text-lg font-semibold text-white">
                  {profile.education.institution}
                </p>
                <p className="mt-1 text-sm text-[oklch(82%_0.008_260)]">{profile.education.degree}</p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-3 font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.14em] text-[oklch(64%_0.01_260)]">
                  <span>{profile.education.period}</span>
                  <span>{profile.education.languages}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.09] pt-6 font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.18em] text-[oklch(66%_0.01_260)]">
                <span>{t.common.worksCount(total)}</span>
                {!is2DFallback && (
                  <button
                    type="button"
                    onClick={() => setIndexOpen(true)}
                    className="inline-flex items-center gap-1.5 text-white transition hover:text-[#d7ff3f]"
                  >
                    <SquaresFourIcon className="size-3.5" />
                    Index 2D
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Production Systems & Real Engineering Experience (MetaHub, Nexo, LicitaGoias) */}
          <div className="mt-20 border-t border-white/[0.09] pt-14">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.26em] text-[oklch(62%_0.01_260)]">
                  01 — 03
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-editorial)] text-2xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
                  {profile.productionHeading}
                </h3>
              </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-3">
              {profile.productionSystems.map((sys) => (
                <article
                  key={sys.name}
                  className="flex flex-col justify-between rounded-3xl border border-white/[0.09] bg-[oklch(9.5%_0.008_260)] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition hover:border-white/[0.20]"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.16em]">
                      <span className="text-[#d7ff3f]">{sys.badge}</span>
                      <span className="text-[oklch(58%_0.01_260)]">{sys.period}</span>
                    </div>

                    <h4 className="mt-3 font-[family-name:var(--font-editorial)] text-2xl font-semibold tracking-[-0.02em] text-white">
                      {sys.name}
                    </h4>
                    <p className="mt-1 font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.14em] text-[oklch(64%_0.01_260)]">
                      {sys.role}
                    </p>

                    <p className="mt-4 rounded-2xl border border-white/[0.08] bg-black/30 px-3.5 py-2.5 text-xs font-medium leading-5 text-[oklch(90%_0.006_260)]">
                      {sys.impact}
                    </p>

                    <p className="mt-4 text-sm leading-6 text-[oklch(72%_0.01_260)]">{sys.summary}</p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.08] pt-4">
                    {sys.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-xl border border-white/[0.08] bg-black/35 px-2.5 py-1 font-[family-name:var(--font-geist-mono)] text-[10px] text-[oklch(80%_0.008_260)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          STAGE 3: CONTACT & CLOSING FOOTER
          ==================================================================== */}
      <section
        id="contact"
        className="relative z-20 border-t border-white/[0.10] bg-[oklch(6.5%_0.008_260)] px-5 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-16 sm:px-8 sm:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end">
            <div>
              <p className="font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.28em] text-[oklch(62%_0.01_260)]">
                {t.contact.eyebrow}
              </p>
              <h2 className="mt-4 font-[family-name:var(--font-editorial)] text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[0.96] tracking-[-0.03em] text-white">
                {t.contact.titleFirst}
                <br />
                <span className="text-[oklch(58%_0.01_260)]">{t.contact.titleSecond}</span>
              </h2>
              <p className="mt-6 max-w-lg text-sm leading-7 text-[oklch(72%_0.01_260)] sm:text-[15px]">
                {t.contact.description}
              </p>
            </div>

            <div className="space-y-4">
              <div className="rounded-3xl border border-white/[0.10] bg-[oklch(9.5%_0.008_260)] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:p-7">
                <p className="font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.2em] text-[oklch(62%_0.01_260)]">
                  {t.contact.emailLabel}
                </p>
                <a
                  href={emailHref}
                  className="mt-2 block break-all font-[family-name:var(--font-editorial)] text-xl font-semibold text-white transition hover:text-[#d7ff3f] sm:text-2xl"
                >
                  {CONTACT_EMAIL}
                </a>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white px-5 py-2.5 font-[family-name:var(--font-geist-mono)] text-[10px] font-bold uppercase tracking-[0.18em] text-[#050507] transition hover:bg-[#d7ff3f]"
                  >
                    {emailCopied ? (
                      <CheckIcon className="size-3.5" weight="bold" />
                    ) : (
                      <CopyIcon className="size-3.5" />
                    )}
                    {emailCopied ? t.contact.copied : t.contact.copyEmail}
                  </button>
                  <a
                    href={gmailHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] px-5 py-2.5 font-[family-name:var(--font-geist-mono)] text-[10px] font-bold uppercase tracking-[0.18em] text-[oklch(84%_0.01_260)] transition hover:border-white/40 hover:text-white"
                  >
                    <EnvelopeSimpleIcon className="size-3.5" />
                    {t.contact.gmailCompose}
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-[48px] items-center justify-between rounded-2xl border border-white/[0.10] bg-[oklch(9%_0.008_260)] px-5 py-3.5 font-[family-name:var(--font-geist-mono)] text-[11px] uppercase tracking-[0.18em] text-[oklch(84%_0.01_260)] transition active:scale-[0.98] hover:border-white/35 hover:text-white"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRightIcon className="size-3.5" />
                </a>
                <a
                  href={githubHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-[48px] items-center justify-between rounded-2xl border border-white/[0.10] bg-[oklch(9%_0.008_260)] px-5 py-3.5 font-[family-name:var(--font-geist-mono)] text-[11px] uppercase tracking-[0.18em] text-[oklch(84%_0.01_260)] transition active:scale-[0.98] hover:border-white/35 hover:text-white"
                >
                  <span className="inline-flex items-center gap-2">
                    <SiGithub className="size-4" />
                    GitHub
                  </span>
                  <ArrowUpRightIcon className="size-3.5" />
                </a>
                <a
                  href={linkedinHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-[48px] items-center justify-between rounded-2xl border border-white/[0.10] bg-[oklch(9%_0.008_260)] px-5 py-3.5 font-[family-name:var(--font-geist-mono)] text-[11px] uppercase tracking-[0.18em] text-[oklch(84%_0.01_260)] transition active:scale-[0.98] hover:border-white/35 hover:text-white"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRightIcon className="size-3.5" />
                </a>
              </div>
            </div>
          </div>

          <footer className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6 font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.18em] text-[oklch(58%_0.01_260)]">
            <span>{t.footer.builtWith}</span>
            <div className="flex items-center gap-4">
              <LanguageSelector showIcon={false} className="md:hidden" />
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" })}
                className="inline-flex items-center gap-1.5 text-[oklch(80%_0.01_260)] transition hover:text-white"
              >
                <ArrowUpIcon className="size-3.5" />
                Top
              </button>
            </div>
          </footer>
        </div>
      </section>

      {/* ====================================================================
          OVERLAYS (Case Study Drawer + 2D Index Overlay)
          ==================================================================== */}
      <CaseStudyDrawer
        project={caseProject}
        t={t}
        onClose={() => setCaseIndex(null)}
      />
      {!is2DFallback && (
        <IndexOverlay
          open={indexOpen}
          projects={projects}
          t={t}
          onClose={() => setIndexOpen(false)}
          onJumpTo3D={handleJumpFromIndex}
          onOpenCase={handleOpenCaseFromIndex}
        />
      )}
    </main>
  );
}
