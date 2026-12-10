"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { GlobeHemisphereWestIcon } from "@phosphor-icons/react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { Locale } from "@/lib/i18n/types";

type LanguageSelectorProps = {
  className?: string;
  variant?: "header" | "compact";
  showIcon?: boolean;
};

const OPTIONS: { locale: Locale; label: string; fullLabel: string }[] = [
  { locale: "en", label: "EN", fullLabel: "English" },
  { locale: "pt-BR", label: "PT-BR", fullLabel: "Português (Brasil)" },
  { locale: "es", label: "ES", fullLabel: "Español" },
];

export default function LanguageSelector({
  className = "",
  variant = "header",
  showIcon = true,
}: LanguageSelectorProps) {
  const { locale, setLocale, t } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [indicator, setIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const activeIdx = Math.max(
    0,
    OPTIONS.findIndex((o) => o.locale === locale)
  );

  // Local DOM-relative measurement so the sliding pill NEVER flies across the viewport
  useLayoutEffect(() => {
    const update = () => {
      const btn = btnRefs.current[activeIdx];
      if (!btn || btn.offsetWidth === 0) return;
      setIndicator({ left: btn.offsetLeft, width: btn.offsetWidth, ready: true });
    };
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, [activeIdx, variant]);

  if (variant === "compact") {
    return (
      <div
        ref={trackRef}
        className={`relative flex items-center gap-1 rounded-xl border border-white/[0.08] bg-white/[0.03] p-1 ${className}`}
        role="group"
        aria-label={t.common.language}
      >
        {indicator.ready && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-lg border border-white/14 bg-white/12 shadow-[0_0_12px_rgba(255,255,255,0.06)] transition-[transform,width] duration-200 ease-out will-change-transform"
            style={{
              width: indicator.width,
              transform: `translate3d(${indicator.left}px, 0, 0)`,
            }}
          />
        )}
        {OPTIONS.map((opt, idx) => {
          const isActive = locale === opt.locale;
          return (
            <button
              key={opt.locale}
              ref={(el) => {
                btnRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => setLocale(opt.locale)}
              aria-pressed={isActive}
              title={opt.fullLabel}
              className={`relative z-10 flex-1 py-1.5 px-2 text-center font-[family-name:var(--font-geist-mono)] text-[10px] font-bold uppercase tracking-[0.14em] transition-colors ${
                isActive ? "text-white" : "text-white/40 hover:text-white/75"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center rounded-lg border border-white/[0.10] bg-black/40 p-0.5 backdrop-blur-md shadow-[0_2px_12px_rgba(0,0,0,0.4)] ${className}`}
      role="group"
      aria-label={t.common.language}
    >
      {showIcon && (
        <span className="pl-2 pr-1 text-white/30" aria-hidden>
          <GlobeHemisphereWestIcon className="size-3.5" weight="duotone" />
        </span>
      )}
      <div ref={trackRef} className="relative flex items-center gap-0.5">
        {indicator.ready && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 rounded-md border border-white/20 bg-white/[0.14] shadow-[0_0_14px_rgba(255,255,255,0.08)] transition-[transform,width] duration-200 ease-out will-change-transform"
            style={{
              width: indicator.width,
              transform: `translate3d(${indicator.left}px, 0, 0)`,
            }}
          />
        )}
        {OPTIONS.map((opt, idx) => {
          const isActive = locale === opt.locale;
          return (
            <button
              key={opt.locale}
              ref={(el) => {
                btnRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => setLocale(opt.locale)}
              aria-pressed={isActive}
              title={opt.fullLabel}
              className={`relative z-10 rounded-md px-2.5 py-1 font-[family-name:var(--font-geist-mono)] text-[10px] font-bold uppercase tracking-[0.15em] transition-colors ${
                isActive ? "text-white" : "text-white/40 hover:text-white/75"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
