"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import LanguageSelector from "@/components/hub/LanguageSelector";

const LINKS = [
  { href: "/", label: "Hub" },
  { href: "/LexDossier", label: "LexDossier" },
  { href: "/Valmont", label: "Valmont Barber" },
  { href: "/Nexa", label: "Nexa" },
  { href: "/Densify", label: "Densify" },
  { href: "/LegisFlow", label: "LegisFlow" },
  { href: "/CinematicInkConcrete", label: "Cinematic Ink" },
  { href: "/DraftedObsidian", label: "Drafted Obsidian" },
  { href: "/SculptedSilence", label: "Sculpted Silence" },
  { href: "/SpectralCore", label: "Spectral Core" },
  { href: "/AvantGarde", label: "Avant-Garde" },
  { href: "/PrismCrush", label: "PrismCrush" },
];

export default function MiniHubMenu({ className }: { className?: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div
      data-hub-menu
      className={`fixed left-3 top-1/2 -translate-y-1/2 z-[120] font-[family-name:var(--font-geist-mono)] ${className ?? ""}`}
    >
      {open && (
        <div
          aria-hidden="true"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[-1] bg-black/20 backdrop-blur-[2px]"
        />
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Menu Landing Page Hub"
        aria-expanded={open}
        className={`h-24 w-8 rounded-full border border-white/[0.14] bg-[oklch(8%_0.008_260/0.88)] backdrop-blur-xl text-[oklch(82%_0.01_260)] hover:border-white/35 hover:text-white transition-colors font-[family-name:var(--font-geist-mono)] text-[10px] tracking-[0.22em] [writing-mode:vertical-rl] ${
          open ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        HUB
      </button>

      <div
        className={`absolute left-0 top-1/2 -translate-y-1/2 w-[188px] max-h-[calc(100vh-2rem)] overflow-y-auto overscroll-contain rounded-3xl border border-white/[0.12] bg-[oklch(8%_0.008_260/0.94)] backdrop-blur-2xl shadow-[0_24px_64px_rgba(0,0,0,0.75)] transition-all duration-200 ${
          open ? "opacity-100 translate-x-0 pointer-events-auto" : "opacity-0 -translate-x-3 pointer-events-none"
        }`}
      >
        <div className="p-3">
          <div className="mb-2 flex items-center justify-between border-b border-white/[0.08] pb-2">
            <span className="pl-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[oklch(72%_0.01_260)]">
              HUB // 11
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="min-h-[32px] rounded-full border border-white/[0.12] px-3 text-[9px] uppercase tracking-[0.16em] text-[oklch(72%_0.01_260)] transition active:scale-[0.95] hover:border-white/35 hover:text-white"
            >
              {t.common.close}
            </button>
          </div>

          <nav className="flex flex-col gap-0.5">
            {LINKS.map((link) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(`${link.href}/`));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-[38px] items-center justify-between rounded-xl px-3 py-2 text-[10px] font-[family-name:var(--font-geist-mono)] transition-colors whitespace-nowrap ${
                    active
                      ? "bg-white/[0.12] text-white"
                      : "text-[oklch(68%_0.01_260)] hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-2.5 border-t border-white/[0.08] pt-2.5">
            <LanguageSelector variant="compact" />
          </div>
        </div>
      </div>
    </div>
  );
}
