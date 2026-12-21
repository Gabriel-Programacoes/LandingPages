"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CodeIcon,
  CopyIcon,
  CubeIcon,
  EnvelopeSimpleIcon,
  MapPinIcon,
  XIcon,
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
import { CAPABILITY_FILTERS } from "@/lib/projects";
import { CONTACT_EMAIL } from "@/lib/profile";
import type { Dictionary, ProfileData, ProjectCapability, ProjectData } from "@/lib/i18n/types";
import LanguageSelector from "@/components/hub/LanguageSelector";
import { getPreviewImagePath } from "./projectTexture";

export type OverlayKind = "case" | "index" | "about" | "contact" | null;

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

function ProjectThumb({ project, index, total }: { project: ProjectData; index: number; total: number }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[oklch(9%_0.008_260)]">
      {!imgFailed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={getPreviewImagePath(project.slug)}
          alt={project.name}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      ) : (
        <div
          className="relative flex h-full w-full flex-col justify-between p-5"
          style={{
            background: `radial-gradient(circle at 75% 25%, ${project.accentGlow}, transparent 62%), oklch(9% 0.008 260)`,
          }}
        >
          <div className="flex items-center justify-between font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.22em]">
            <span style={{ color: project.accent }}>{project.tag}</span>
            <span className="tabular-nums text-[oklch(62%_0.01_260)]">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
          </div>
          <div>
            <p className="font-[family-name:var(--font-editorial)] text-2xl font-semibold tracking-[-0.02em] text-[oklch(95%_0.005_260)]">
              {project.name}
            </p>
            <p className="mt-1 font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.16em] text-[oklch(68%_0.01_260)]">
              {project.category}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

type CaseStudyDrawerProps = {
  project: ProjectData | null;
  t: Dictionary;
  onClose: () => void;
};

export function CaseStudyDrawer({ project, t, onClose }: CaseStudyDrawerProps) {
  const reduced = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth < 640);
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-end justify-end sm:items-stretch">
          <motion.div
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 sm:bg-black/55 sm:backdrop-blur-[3px]"
            aria-hidden="true"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={project.name}
            drag={isMobile && !reduced ? "y" : false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.45 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 90 || info.velocity.y > 420) onClose();
            }}
            initial={reduced ? false : isMobile ? { y: "100%" } : { x: 48, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            exit={reduced ? undefined : isMobile ? { y: "100%" } : { x: 48, opacity: 0 }}
            transition={
              isMobile
                ? { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
                : { type: "spring", stiffness: 360, damping: 34 }
            }
            className="relative z-10 flex max-h-[88dvh] w-full flex-col overflow-hidden rounded-t-3xl border border-white/[0.12] bg-[#0c0d12] text-[oklch(95%_0.005_260)] will-change-transform shadow-[0_-12px_40px_rgba(0,0,0,0.65)] sm:m-4 sm:max-h-[calc(100dvh-2rem)] sm:w-[460px] sm:rounded-3xl sm:bg-[oklch(10%_0.008_260/0.95)] sm:backdrop-blur-2xl sm:backdrop-saturate-[180%] sm:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_32px_96px_rgba(0,0,0,0.7)]"
          >
            {/* Mobile drag-to-dismiss handle */}
            <div className="flex justify-center pt-2.5 pb-0.5 sm:hidden" aria-hidden="true">
              <span className="h-1 w-10 rounded-full bg-white/25" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3.5 sm:px-6 sm:py-4">
              <div className="flex items-center gap-2.5 font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.22em]">
                <span style={{ color: project.accent }}>{project.tag}</span>
                <span className="text-[oklch(55%_0.01_260)]">/</span>
                <span className="text-[oklch(70%_0.01_260)]">{t.observatory.casePanel.selectedCase}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.common.close}
                className="flex h-10 w-10 sm:h-8 sm:w-8 items-center justify-center rounded-full border border-white/[0.12] text-[oklch(75%_0.01_260)] transition active:scale-[0.94] hover:border-white/30 hover:bg-white/[0.06] hover:text-white"
              >
                <XIcon className="size-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
              <div>
                <p className="font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.18em] text-[oklch(66%_0.01_260)]">
                  {project.category}
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-editorial)] text-3xl font-semibold tracking-[-0.02em] text-white">
                  {project.name}
                </h2>
                <p className="mt-3 text-sm leading-6 text-[oklch(76%_0.01_260)]">{project.outcome}</p>
              </div>

              <div className="grid grid-cols-1 gap-4 border-y border-white/[0.08] py-5">
                <div>
                  <p className="font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.18em] text-[oklch(62%_0.01_260)]">
                    {t.observatory.casePanel.strength}
                  </p>
                  <p className="mt-1 text-sm font-semibold" style={{ color: project.accent }}>
                    {project.strength}
                  </p>
                </div>
                <div>
                  <p className="font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.18em] text-[oklch(62%_0.01_260)]">
                    {t.observatory.casePanel.role}
                  </p>
                  <p className="mt-1 text-sm text-[oklch(80%_0.01_260)]">{project.role}</p>
                </div>
              </div>

              {/* Case Study Notes */}
              <div className="space-y-4">
                <p className="font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.2em] text-[oklch(62%_0.01_260)]">
                  {t.observatory.casePanel.caseNotes}
                </p>
                {(
                  [
                    [t.observatory.casePanel.challenge, project.caseStudy.challenge],
                    [t.observatory.casePanel.design, project.caseStudy.design],
                    [t.observatory.casePanel.technical, project.caseStudy.technical],
                  ] as const
                ).map(([label, text]) => (
                  <div key={label} className="border-l border-white/[0.14] pl-3.5">
                    <p className="font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.16em] text-[oklch(68%_0.01_260)]">
                      {label}
                    </p>
                    <p className="mt-1 text-[13px] leading-6 text-[oklch(82%_0.01_260)]">{text}</p>
                  </div>
                ))}
              </div>

              {/* Complexity Matrix */}
              <div className="border-t border-white/[0.08] pt-5">
                <p className="mb-3 font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.2em] text-[oklch(62%_0.01_260)]">
                  {t.observatory.casePanel.complexity}
                </p>
                <div className="grid grid-cols-2 gap-3.5">
                  {(
                    [
                      [t.observatory.casePanel.complexityLabels.ui, project.complexity.ui],
                      [t.observatory.casePanel.complexityLabels.motion, project.complexity.motion],
                      [t.observatory.casePanel.complexityLabels.threeD, project.complexity.threeD],
                      [t.observatory.casePanel.complexityLabels.backend, project.complexity.backend],
                    ] as const
                  ).map(([label, val]) => (
                    <div key={label}>
                      <div className="mb-1.5 flex items-center justify-between font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tabular-nums text-[oklch(68%_0.01_260)]">
                        <span>{label}</span>
                        <span>{val}/5</span>
                      </div>
                      <div className="h-1 w-full overflow-hidden rounded-full bg-white/[0.08]">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{ width: `${val * 20}%`, backgroundColor: project.accent }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stack */}
              <div className="border-t border-white/[0.08] pt-5">
                <p className="mb-3 font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.2em] text-[oklch(62%_0.01_260)]">
                  {t.observatory.casePanel.stack}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-xl border border-white/[0.10] bg-white/[0.03] px-3 py-1 font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.14em] text-[oklch(82%_0.01_260)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.extras.length > 0 && (
                <div className="flex flex-wrap gap-2 border-t border-white/[0.08] pt-5">
                  {project.extras.map((extra) => {
                    const isExternalExtra = /^https?:\/\//.test(extra.href);
                    return isExternalExtra ? (
                      <a
                        key={extra.href}
                        href={extra.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] px-3.5 py-1.5 font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.16em] text-[oklch(78%_0.01_260)] transition hover:border-white/35 hover:text-white"
                      >
                        {extra.label}
                        <ArrowUpRightIcon className="size-3.5" />
                      </a>
                    ) : (
                      <Link
                        key={extra.href}
                        href={extra.href}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] px-3.5 py-1.5 font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.16em] text-[oklch(78%_0.01_260)] transition hover:border-white/35 hover:text-white"
                      >
                        {extra.label}
                        <ArrowUpRightIcon className="size-3.5" />
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer CTA */}
            <div className="border-t border-white/[0.08] px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-5">
              {project.externalUrl ? (
                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] w-full items-center justify-between rounded-full px-6 py-3.5 font-[family-name:var(--font-geist-mono)] text-[11px] font-bold uppercase tracking-[0.18em] text-[#050507] transition active:scale-[0.98] hover:brightness-110"
                  style={{ backgroundColor: project.accent }}
                >
                  <span>{t.observatory.casePanel.viewSelectedWork}</span>
                  <ArrowUpRightIcon className="size-4" weight="bold" />
                </a>
              ) : (
                <Link
                  href={project.slug}
                  className="flex min-h-[48px] w-full items-center justify-between rounded-full px-6 py-3.5 font-[family-name:var(--font-geist-mono)] text-[11px] font-bold uppercase tracking-[0.18em] text-[#050507] transition active:scale-[0.98] hover:brightness-110"
                  style={{ backgroundColor: project.accent }}
                >
                  <span>{t.observatory.casePanel.viewSelectedWork}</span>
                  <ArrowUpRightIcon className="size-4" weight="bold" />
                </Link>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

type IndexOverlayProps = {
  open: boolean;
  isFallback?: boolean;
  projects: ProjectData[];
  t: Dictionary;
  onClose?: () => void;
  onJumpTo3D?: (index: number) => void;
  onOpenCase: (index: number) => void;
};

export function IndexOverlay({
  open,
  isFallback = false,
  projects,
  t,
  onClose,
  onJumpTo3D,
  onOpenCase,
}: IndexOverlayProps) {
  const reduced = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<"All" | ProjectCapability>("All");

  useEffect(() => {
    if (!open || isFallback || !onClose) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, isFallback, onClose]);

  const filtered = useMemo(() => {
    if (activeFilter === "All") return projects.map((p, i) => ({ project: p, originalIndex: i }));
    return projects
      .map((p, i) => ({ project: p, originalIndex: i }))
      .filter(({ project }) => (project.capabilities as readonly ProjectCapability[]).includes(activeFilter));
  }, [activeFilter, projects]);

  const content = (
    <div className="mx-auto w-full max-w-6xl px-4 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-[max(1.5rem,env(safe-area-inset-top))] sm:px-8 sm:py-12">
      <div className="mb-6 flex items-end justify-between gap-4 border-b border-white/[0.09] pb-5 sm:mb-8 sm:pb-6">
        <div>
          <p className="font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.26em] text-[oklch(64%_0.01_260)]">
            {t.observatory.eyebrow}
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-editorial)] text-3xl font-semibold tracking-[-0.025em] text-white sm:text-5xl">
            {t.observatory.titleFirst}{" "}
            <span className="text-[oklch(62%_0.01_260)]">{t.observatory.titleSecond}</span>
          </h2>
        </div>
        {!isFallback && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/[0.14] text-[oklch(78%_0.01_260)] transition active:scale-[0.94] hover:border-white/40 hover:bg-white/[0.06] hover:text-white"
          >
            <XIcon className="size-4" />
          </button>
        )}
      </div>

      {/* Mobile language switcher accessible directly inside Index */}
      <div className="mb-5 md:hidden">
        <LanguageSelector variant="compact" />
      </div>

      {/* Capability Filters (horizontally scrollable with snap on mobile) */}
      <div className="mb-6 flex flex-nowrap gap-2 overflow-x-auto pb-1 snap-x sm:mb-8 sm:flex-wrap sm:overflow-visible sm:pb-0">
        {(["All", ...CAPABILITY_FILTERS] as const).map((filter) => {
          const active = activeFilter === filter;
          const label = filter === "All" ? t.observatory.allFilter : t.observatory.capabilityLabels[filter];
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`relative shrink-0 snap-start rounded-full border px-3.5 py-2 sm:py-1.5 font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.16em] transition ${
                active
                  ? "border-white/40 text-white"
                  : "border-white/[0.08] text-[oklch(66%_0.01_260)] hover:border-white/25 hover:text-white"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="hub-index-filter"
                  className="absolute inset-0 rounded-full bg-white/[0.09]"
                  transition={{ type: "spring", stiffness: 450, damping: 34 }}
                />
              )}
              <span className="relative z-10">{label}</span>
            </button>
          );
        })}
      </div>

      {/* Clean 2-Column Gallery */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map(({ project, originalIndex }) => (
          <article
            key={project.slug}
            className="group flex flex-col overflow-hidden rounded-3xl border border-white/[0.09] bg-[oklch(10%_0.008_260)] p-2.5 transition hover:border-white/[0.22]"
          >
            {project.externalUrl ? (
              <a href={project.externalUrl} target="_blank" rel="noopener noreferrer" className="block">
                <ProjectThumb project={project} index={originalIndex} total={projects.length} />
              </a>
            ) : (
              <Link href={project.slug} className="block">
                <ProjectThumb project={project} index={originalIndex} total={projects.length} />
              </Link>
            )}
            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.18em]">
                  <span style={{ color: project.accent }}>{project.tag}</span>
                  <span className="text-[oklch(62%_0.01_260)]">{project.category}</span>
                </div>
                <h3 className="mt-2 font-[family-name:var(--font-editorial)] text-xl font-semibold tracking-[-0.02em] text-white">
                  {project.name}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-[oklch(72%_0.01_260)]">{project.strength}</p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4 font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.16em]">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenCase(originalIndex)}
                    className="text-[oklch(72%_0.01_260)] transition hover:text-white"
                  >
                    {t.observatory.casePanel.selectedCase}
                  </button>
                  {!isFallback && onJumpTo3D && (
                    <button
                      type="button"
                      onClick={() => onJumpTo3D(originalIndex)}
                      className="inline-flex items-center gap-1 text-[oklch(64%_0.01_260)] transition hover:text-white"
                    >
                      <CubeIcon className="size-3.5" />
                      3D
                    </button>
                  )}
                </div>
                {project.externalUrl ? (
                  <a
                    href={project.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold transition hover:opacity-80"
                    style={{ color: project.accent }}
                  >
                    {t.observatory.card.viewWork}
                    <ArrowUpRightIcon className="size-3.5" weight="bold" />
                  </a>
                ) : (
                  <Link
                    href={project.slug}
                    className="inline-flex items-center gap-1 font-semibold transition hover:opacity-80"
                    style={{ color: project.accent }}
                  >
                    {t.observatory.card.viewWork}
                    <ArrowUpRightIcon className="size-3.5" weight="bold" />
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );

  if (isFallback) {
    return (
      <div className="min-h-dvh w-full bg-[oklch(7%_0.008_260)] pt-16 text-[oklch(95%_0.005_260)]">
        {content}
      </div>
    );
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Project Index"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 overflow-y-auto bg-[oklch(7%_0.008_260/0.96)] text-[oklch(95%_0.005_260)] backdrop-blur-2xl backdrop-saturate-[180%] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
        >
          {content}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

type ModalShellProps = {
  open: boolean;
  label: string;
  closeLabel: string;
  onClose: () => void;
  children: React.ReactNode;
};

function ModalShell({ open, label, closeLabel, onClose, children }: ModalShellProps) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-md"
            aria-hidden="true"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={label}
            initial={reduced ? false : { opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            className="relative z-10 max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/[0.12] bg-[oklch(10%_0.008_260)] p-6 text-[oklch(95%_0.005_260)] shadow-[0_32px_96px_rgba(0,0,0,0.75)] sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={closeLabel}
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] text-[oklch(75%_0.01_260)] transition hover:border-white/35 hover:bg-white/[0.06] hover:text-white"
            >
              <XIcon className="size-4" />
            </button>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function AboutOverlay({
  open,
  profile,
  t,
  onClose,
}: {
  open: boolean;
  profile: ProfileData;
  t: Dictionary;
  onClose: () => void;
}) {
  return (
    <ModalShell open={open} label={t.about.eyebrow} closeLabel={t.common.close} onClose={onClose}>
      <p className="font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.26em] text-[oklch(64%_0.01_260)]">
        {t.about.eyebrow}
      </p>
      <h2 className="mt-2 pr-10 font-[family-name:var(--font-editorial)] text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
        {t.about.titleFirst} <span className="text-[oklch(62%_0.01_260)]">{t.about.titleSecond}</span>
      </h2>
      <p className="mt-5 text-base font-medium leading-7 text-[oklch(88%_0.006_260)]">{profile.bio}</p>
      <p className="mt-3 text-sm leading-7 text-[oklch(72%_0.01_260)]">{profile.about}</p>

      <div className="mt-6 flex flex-wrap items-center gap-4 border-y border-white/[0.08] py-4 font-[family-name:var(--font-geist-mono)] text-[11px] uppercase tracking-[0.16em] text-[oklch(72%_0.01_260)]">
        <span className="inline-flex items-center gap-1.5">
          <MapPinIcon className="size-3.5 text-[oklch(80%_0.01_260)]" weight="duotone" />
          {t.about.basedIn}: {profile.location}
        </span>
        <span className="text-white/20">/</span>
        <span>{profile.availability.join(" / ")}</span>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {profile.stack.map((group) => (
          <div key={group.label} className="border border-white/[0.08] bg-white/[0.02] p-4">
            <p className="mb-3 font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.2em] text-[oklch(62%_0.01_260)]">
              {group.label}
            </p>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 border border-white/[0.08] bg-black/30 px-2.5 py-1 text-xs text-[oklch(84%_0.008_260)]"
                >
                  <StackBrandIcon item={item} />
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </ModalShell>
  );
}

export function ContactOverlay({
  open,
  profile,
  t,
  onClose,
}: {
  open: boolean;
  profile: ProfileData;
  t: Dictionary;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const emailHref = profile.links.find((l) => l.kind === "email")?.href ?? `mailto:${CONTACT_EMAIL}`;
  const githubHref =
    profile.links.find((l) => l.kind === "github")?.href ?? "https://github.com/Gabriel-Programacoes";
  const linkedinHref =
    profile.links.find((l) => l.kind === "linkedin")?.href ?? "https://www.linkedin.com/in/ghalvess/";
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}`;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <ModalShell open={open} label={t.contact.eyebrow} closeLabel={t.common.close} onClose={onClose}>
      <p className="font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.26em] text-[oklch(64%_0.01_260)]">
        {t.contact.eyebrow}
      </p>
      <h2 className="mt-2 pr-10 font-[family-name:var(--font-editorial)] text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
        {t.contact.titleFirst}{" "}
        <span className="text-[oklch(62%_0.01_260)]">{t.contact.titleSecond}</span>
      </h2>
      <p className="mt-4 text-sm leading-7 text-[oklch(74%_0.01_260)]">{t.contact.description}</p>

      <div className="mt-6 border border-white/[0.10] bg-white/[0.025] p-5">
        <p className="font-[family-name:var(--font-geist-mono)] text-[10px] uppercase tracking-[0.2em] text-[oklch(62%_0.01_260)]">
          {t.contact.emailLabel}
        </p>
        <a
          href={emailHref}
          className="mt-2 block break-all text-lg font-semibold text-white transition hover:text-[#d7ff3f] sm:text-xl"
        >
          {CONTACT_EMAIL}
        </a>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-2 border border-white/25 bg-white px-4 py-2 font-[family-name:var(--font-geist-mono)] text-[10px] font-bold uppercase tracking-[0.18em] text-[#050507] transition hover:bg-[#d7ff3f]"
          >
            {copied ? <CheckIcon className="size-3.5" weight="bold" /> : <CopyIcon className="size-3.5" />}
            {copied ? t.contact.copied : t.contact.copyEmail}
          </button>
          <a
            href={gmailHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 border border-white/[0.14] px-4 py-2 font-[family-name:var(--font-geist-mono)] text-[10px] font-bold uppercase tracking-[0.18em] text-[oklch(82%_0.01_260)] transition hover:border-white/40 hover:text-white"
          >
            <EnvelopeSimpleIcon className="size-3.5" />
            {t.contact.gmailCompose}
          </a>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <a
          href={githubHref}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between border border-white/[0.10] px-4 py-3.5 font-[family-name:var(--font-geist-mono)] text-[11px] uppercase tracking-[0.18em] text-[oklch(82%_0.01_260)] transition hover:border-white/35 hover:text-white"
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
          className="flex items-center justify-between border border-white/[0.10] px-4 py-3.5 font-[family-name:var(--font-geist-mono)] text-[11px] uppercase tracking-[0.18em] text-[oklch(82%_0.01_260)] transition hover:border-white/35 hover:text-white"
        >
          <span>LinkedIn</span>
          <ArrowUpRightIcon className="size-3.5" />
        </a>
      </div>
    </ModalShell>
  );
}
