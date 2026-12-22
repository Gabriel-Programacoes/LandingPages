"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import LanguageSelector from "@/components/hub/LanguageSelector";

const LINKS = [
  { href: "/", label: "Hub" },
  { href: "/ClinicaAlvorada", label: "Clínica Alvorada" },
  { href: "/Navalha62", label: "Navalha 62" },
  { href: "/OficinaFreijo", label: "Oficina Freijó" },
  { href: "/AtelierVeranda", label: "Atelier Veranda" },
  { href: "/Brasa62", label: "Brasa 62" },
  { href: "/AeroWave", label: "AeroWave 2000" },
  { href: "/NoctisAtelier", label: "NoctisAtelier" },
  { href: "/PrismCrush", label: "PrismCrush" },
  { href: "/OddBerry", label: "OddBerry" },
  { href: "/Densify", label: "Densify" },
  { href: "/Nexa", label: "Nexa" },
  { href: "/AvantGarde", label: "Avant-Garde" },
  { href: "/Valmont", label: "Valmont Barber" },
  { href: "/LexDossier", label: "LexDossier" },
  { href: "/SpectralCore", label: "Spectral Core" },
  { href: "/CinematicInkConcrete", label: "Cinematic Ink" },
  { href: "/DraftedObsidian", label: "Drafted Obsidian" },
  { href: "/SculptedSilence", label: "Sculpted Silence" },
];

interface MenuTheme {
  trigger: string;
  drawer: string;
  headerBorder: string;
  titleText: string;
  closeBtn: string;
  linkActive: string;
  linkIdle: string;
  footerBorder: string;
  backdrop: string;
}

function getThemeForPath(pathname: string): MenuTheme {
  if (pathname.startsWith("/ClinicaAlvorada")) {
    return {
      trigger:
        "rounded-none border border-[#0B1F1B]/30 bg-[#CBE3DA]/95 text-[#0B1F1B] shadow-[0_10px_24px_-8px_rgba(11,31,27,0.32)] backdrop-blur-md hover:bg-[#0B1F1B] hover:text-[#F7F4EC]",
      drawer:
        "rounded-none border border-[#0B1F1B]/25 bg-[#CBE3DA]/98 text-[#0B1F1B] shadow-[0_24px_64px_rgba(11,31,27,0.35)]",
      headerBorder: "border-[#0B1F1B]/20",
      titleText: "text-[#9A4A20]",
      closeBtn:
        "rounded-none border border-[#0B1F1B]/30 bg-[#F7F4EC] text-[#0B1F1B] hover:bg-[#0B1F1B] hover:text-[#F7F4EC]",
      linkActive: "rounded-none bg-[#0B1F1B] text-[#F7F4EC] font-bold",
      linkIdle: "rounded-none text-[#0B1F1B]/80 hover:bg-[#F7F4EC]/75 hover:text-[#0B1F1B]",
      footerBorder: "border-[#0B1F1B]/20",
      backdrop: "bg-[#0B1F1B]/35 backdrop-blur-[2px]",
    };
  }

  if (pathname.startsWith("/Navalha62")) {
    return {
      trigger:
        "rounded-full border border-[#111318]/20 bg-[#FDFDFB]/95 text-[#1446C8] shadow-[0_10px_24px_-8px_rgba(17,19,24,0.22)] hover:bg-[#1446C8] hover:text-[#F7F6F2]",
      drawer:
        "rounded-[28px] border border-[#111318]/15 bg-[#F7F6F2]/98 text-[#111318] shadow-[0_24px_64px_rgba(17,19,24,0.26)]",
      headerBorder: "border-[#111318]/12",
      titleText: "text-[#1446C8]",
      closeBtn:
        "rounded-full border border-[#111318]/20 bg-[#FDFDFB] text-[#111318] hover:bg-[#111318] hover:text-[#F7F6F2]",
      linkActive: "rounded-full bg-[#1446C8] text-[#F7F6F2] font-bold",
      linkIdle: "rounded-full text-[#111318]/75 hover:bg-[#1446C8]/12 hover:text-[#111318]",
      footerBorder: "border-[#111318]/12",
      backdrop: "bg-[#111318]/25 backdrop-blur-[2px]",
    };
  }

  if (pathname.startsWith("/OficinaFreijo")) {
    return {
      trigger:
        "rounded-full border border-[#E2A96C]/35 bg-[#14110F]/92 text-[#EFE9DE] shadow-[0_12px_28px_-8px_rgba(0,0,0,0.55)] backdrop-blur-md hover:bg-[#E2A96C] hover:text-[#14110F]",
      drawer:
        "rounded-[28px] border border-[#E2A96C]/25 bg-[#14110F]/98 text-[#EFE9DE] shadow-[0_24px_64px_rgba(0,0,0,0.75)]",
      headerBorder: "border-[#EFE9DE]/15",
      titleText: "text-[#E2A96C]",
      closeBtn:
        "rounded-full border border-[#EFE9DE]/20 bg-[#1E1916] text-[#EFE9DE] hover:bg-[#E2A96C] hover:text-[#14110F]",
      linkActive: "rounded-full bg-[#E2A96C] text-[#14110F] font-bold",
      linkIdle: "rounded-full text-[#EFE9DE]/75 hover:bg-[#EFE9DE]/10 hover:text-[#EFE9DE]",
      footerBorder: "border-[#EFE9DE]/15",
      backdrop: "bg-black/45 backdrop-blur-[2px]",
    };
  }

  if (pathname.startsWith("/AtelierVeranda")) {
    return {
      trigger:
        "rounded-full border border-[#1E3332]/15 bg-[#F8F7EE]/92 text-[#1E3332] shadow-[0_12px_28px_-8px_rgba(30,51,50,0.20)] backdrop-blur-md hover:bg-[#6BB1AD]",
      drawer:
        "rounded-[30px] border border-[#1E3332]/15 bg-[#EDECDB]/98 text-[#1E3332] shadow-[0_24px_64px_rgba(30,51,50,0.24)]",
      headerBorder: "border-[#1E3332]/12",
      titleText: "text-[#A83B57]",
      closeBtn:
        "rounded-full border border-[#1E3332]/15 bg-[#F8F7EE] text-[#1E3332] hover:bg-[#A83B57] hover:border-[#A83B57] hover:text-[#EDECDB]",
      linkActive: "rounded-full bg-[#6BB1AD] text-[#1E3332] font-bold",
      linkIdle: "rounded-full text-[#1E3332]/75 hover:bg-[#E5A9A9]/45 hover:text-[#1E3332]",
      footerBorder: "border-[#1E3332]/12",
      backdrop: "bg-[#1E3332]/25 backdrop-blur-[2px]",
    };
  }

  if (pathname.startsWith("/Brasa62")) {
    return {
      trigger:
        "rounded-none border border-[#E59E1F]/55 bg-[#161311]/95 text-[#E59E1F] shadow-[0_10px_24px_-6px_rgba(0,0,0,0.75)] hover:bg-[#B32514] hover:border-[#B32514] hover:text-[#F3EAD8]",
      drawer:
        "rounded-none border border-[#F3EAD8]/25 bg-[#161311]/98 text-[#F3EAD8] shadow-[0_24px_64px_rgba(0,0,0,0.85)]",
      headerBorder: "border-dashed border-[#F3EAD8]/20",
      titleText: "text-[#E59E1F]",
      closeBtn:
        "rounded-none border border-[#F3EAD8]/25 text-[#F3EAD8]/80 hover:border-[#B32514] hover:bg-[#B32514] hover:text-[#F3EAD8]",
      linkActive: "rounded-none bg-[#B32514] text-[#F3EAD8] font-bold",
      linkIdle: "rounded-none text-[#F3EAD8]/75 hover:bg-[#F3EAD8]/10 hover:text-[#F3EAD8]",
      footerBorder: "border-dashed border-[#F3EAD8]/20",
      backdrop: "bg-black/55 backdrop-blur-[2px]",
    };
  }

  if (pathname.startsWith("/NoctisAtelier")) {
    return {
      trigger:
        "rounded-full border border-[#E6E2E8]/30 bg-[#0A060A]/90 text-[#E6E2E8] shadow-[0_12px_28px_-6px_rgba(139,10,26,0.55)] backdrop-blur-xl hover:border-[#C9182E] hover:bg-[#8B0A1A]",
      drawer:
        "rounded-[24px] border border-[#E6E2E8]/20 bg-[#090609]/95 text-[#E6E2E8] shadow-[0_24px_64px_rgba(0,0,0,0.85)] backdrop-blur-2xl",
      headerBorder: "border-[#E6E2E8]/15",
      titleText: "text-[#C9182E]",
      closeBtn:
        "rounded-full border border-[#E6E2E8]/25 text-[#E6E2E8]/80 hover:border-[#C9182E] hover:bg-[#8B0A1A] hover:text-[#E6E2E8]",
      linkActive: "rounded-full bg-[#8B0A1A] text-[#E6E2E8]",
      linkIdle: "rounded-full text-[#E6E2E8]/70 hover:bg-[#E6E2E8]/10 hover:text-[#E6E2E8]",
      footerBorder: "border-[#E6E2E8]/15",
      backdrop: "bg-black/45 backdrop-blur-[2px]",
    };
  }

  if (pathname.startsWith("/AeroWave")) {
    return {
      trigger:
        "rounded-full border border-white/95 bg-gradient-to-b from-white/90 via-[#cceeff]/85 to-[#7ad4ff]/90 text-[#041524] shadow-[0_10px_24px_-4px_rgba(0,112,243,0.35),inset_0_1.5px_2px_rgba(255,255,255,0.95)] backdrop-blur-xl hover:brightness-105",
      drawer:
        "rounded-[26px] border border-white/95 bg-gradient-to-b from-[#f4fcff]/95 to-[#d8f3ff]/92 text-[#041524] shadow-[0_24px_60px_-10px_rgba(4,48,92,0.38)] backdrop-blur-2xl",
      headerBorder: "border-[#041524]/12",
      titleText: "text-[#0070f3]",
      closeBtn:
        "rounded-full border border-[#041524]/15 bg-white/80 text-[#041524] hover:bg-[#0070f3] hover:text-white",
      linkActive: "rounded-full bg-[#0070f3] text-white shadow-sm",
      linkIdle: "rounded-full text-[#041524]/80 hover:bg-white/80 hover:text-[#041524]",
      footerBorder: "border-[#041524]/12",
      backdrop: "bg-[#0070f3]/10 backdrop-blur-[2px]",
    };
  }

  if (pathname.startsWith("/OddBerry")) {
    return {
      trigger:
        "rounded-full border border-[#1A1412]/15 bg-[#FAF3E0]/95 text-[#D12040] shadow-[0_10px_24px_-6px_rgba(92,54,34,0.28)] hover:bg-[#F2B705] hover:text-[#1A1412]",
      drawer:
        "rounded-[28px] border border-[#1A1412]/15 bg-[#FAF3E0] text-[#1A1412] shadow-[0_24px_54px_-12px_rgba(92,54,34,0.32)]",
      headerBorder: "border-dashed border-[#1A1412]/20",
      titleText: "text-[#D12040]",
      closeBtn:
        "rounded-full border border-[#1A1412]/20 bg-[#F2B705]/80 text-[#1A1412] hover:bg-[#D12040] hover:text-[#FAF3E0]",
      linkActive: "rounded-full bg-[#D12040] text-[#FAF3E0]",
      linkIdle: "rounded-full text-[#1A1412]/80 hover:bg-[#F2B705]/45 hover:text-[#1A1412]",
      footerBorder: "border-dashed border-[#1A1412]/20",
      backdrop: "bg-[#1A1412]/15 backdrop-blur-[2px]",
    };
  }

  if (pathname.startsWith("/PrismCrush")) {
    return {
      trigger:
        "rounded-none border-2 border-[#FF47AB] bg-[#07050A] text-[#FF47AB] hover:bg-[#FF47AB] hover:text-[#07050A]",
      drawer:
        "rounded-none border-2 border-[#FF47AB] bg-[#07050A] text-[#FF47AB] shadow-[6px_6px_0_#FF47AB]",
      headerBorder: "border-[#FF47AB]/40",
      titleText: "text-[#FF47AB]",
      closeBtn:
        "rounded-none border border-[#FF47AB] text-[#FF47AB] hover:bg-[#FF47AB] hover:text-[#07050A]",
      linkActive: "rounded-none bg-[#FF47AB] text-[#07050A] font-bold",
      linkIdle: "rounded-none text-[#FF47AB]/85 hover:bg-[#FF47AB]/15 hover:text-[#FF47AB]",
      footerBorder: "border-[#FF47AB]/40",
      backdrop: "bg-black/35 backdrop-blur-[2px]",
    };
  }

  if (pathname.startsWith("/Densify")) {
    return {
      trigger:
        "rounded-none border-2 border-[#0E0F11] bg-[#ECEAE4] text-[#0E0F11] hover:bg-[#FF4D00] hover:text-[#0E0F11]",
      drawer:
        "rounded-none border-2 border-[#0E0F11] bg-[#ECEAE4] text-[#0E0F11] shadow-[6px_6px_0_#0E0F11]",
      headerBorder: "border-[#0E0F11]/25",
      titleText: "text-[#0E0F11]",
      closeBtn:
        "rounded-none border border-[#0E0F11] text-[#0E0F11] hover:bg-[#0E0F11] hover:text-[#ECEAE4]",
      linkActive: "rounded-none bg-[#FF4D00] text-[#0E0F11] font-bold",
      linkIdle: "rounded-none text-[#0E0F11]/80 hover:bg-[#0E0F11] hover:text-[#ECEAE4]",
      footerBorder: "border-[#0E0F11]/25",
      backdrop: "bg-[#0E0F11]/20 backdrop-blur-[2px]",
    };
  }

  if (pathname.startsWith("/Nexa")) {
    return {
      trigger:
        "rounded-none border-2 border-[#0B0D08] bg-[#0B0D08] text-[#C7FF48] shadow-[3px_3px_0_#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0B0D08]",
      drawer:
        "rounded-none border-2 border-[#0B0D08] bg-[#FFFFFF] text-[#0B0D08] shadow-[6px_6px_0_#0B0D08]",
      headerBorder: "border-[#0B0D08]/25",
      titleText: "text-[#0B0D08]",
      closeBtn:
        "rounded-none border border-[#0B0D08] text-[#0B0D08] hover:bg-[#0B0D08] hover:text-[#C7FF48]",
      linkActive: "rounded-none bg-[#0B0D08] text-[#C7FF48] font-bold",
      linkIdle: "rounded-none text-[#0B0D08]/80 hover:bg-[#C7FF48] hover:text-[#0B0D08]",
      footerBorder: "border-[#0B0D08]/25",
      backdrop: "bg-[#0B0D08]/25 backdrop-blur-[2px]",
    };
  }

  return {
    trigger:
      "rounded-full border border-white/[0.14] bg-[oklch(8%_0.008_260/0.88)] backdrop-blur-xl text-[oklch(82%_0.01_260)] hover:border-white/35 hover:text-white",
    drawer:
      "rounded-3xl border border-white/[0.12] bg-[oklch(8%_0.008_260/0.94)] backdrop-blur-2xl shadow-[0_24px_64px_rgba(0,0,0,0.75)]",
    headerBorder: "border-white/[0.08]",
    titleText: "text-[oklch(72%_0.01_260)]",
    closeBtn:
      "rounded-full border border-white/[0.12] text-[oklch(72%_0.01_260)] hover:border-white/35 hover:text-white",
    linkActive: "rounded-xl bg-white/[0.12] text-white",
    linkIdle: "rounded-xl text-[oklch(68%_0.01_260)] hover:bg-white/[0.06] hover:text-white",
    footerBorder: "border-white/[0.08]",
    backdrop: "bg-black/20 backdrop-blur-[2px]",
  };
}

export default function MiniHubMenu({ className }: { className?: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();
  const theme = getThemeForPath(pathname);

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
          className={`fixed inset-0 z-[-1] ${theme.backdrop}`}
        />
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Menu Landing Page Hub"
        aria-expanded={open}
        className={`h-24 w-8 cursor-pointer font-bold transition-all font-[family-name:var(--font-geist-mono)] text-[10px] tracking-[0.22em] [writing-mode:vertical-rl] ${
          theme.trigger
        } ${open ? "opacity-0 pointer-events-none" : "opacity-100"}`}
      >
        HUB
      </button>

      <div
        className={`absolute left-0 top-1/2 -translate-y-1/2 w-[196px] max-h-[calc(100vh-2rem)] overflow-y-auto overscroll-contain transition-all duration-200 ${
          theme.drawer
        } ${
          open
            ? "opacity-100 translate-x-0 pointer-events-auto"
            : "opacity-0 -translate-x-3 pointer-events-none"
        }`}
      >
        <div className="p-3">
          <div
            className={`mb-2 flex items-center justify-between border-b pb-2 ${theme.headerBorder}`}
          >
            <span
              className={`pl-1.5 text-[9px] font-bold uppercase tracking-[0.2em] ${theme.titleText}`}
            >
              HUB // {LINKS.length - 1}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className={`min-h-[30px] cursor-pointer px-2.5 text-[9px] font-bold uppercase tracking-[0.16em] transition active:scale-[0.95] ${theme.closeBtn}`}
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
                  className={`flex min-h-[36px] items-center justify-between px-3 py-1.5 text-[10px] font-[family-name:var(--font-geist-mono)] transition-colors whitespace-nowrap ${
                    active ? theme.linkActive : theme.linkIdle
                  }`}
                >
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className={`mt-2.5 border-t pt-2.5 ${theme.footerBorder}`}>
            <LanguageSelector variant="compact" />
          </div>
        </div>
      </div>
    </div>
  );
}
