"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRightIcon,
  CaretDownIcon,
  CheckIcon,
  MapPinIcon,
  NavigationArrowIcon,
  StarIcon,
  TagIcon,
  WhatsappLogoIcon,
  XIcon,
} from "@phosphor-icons/react";
import MiniHubMenu from "@/components/MiniHubMenu";
import {
  AVAILABLE_DAYS,
  AVAILABLE_SLOTS,
  DEMO_STUDIO_WHATSAPP,
  FIRST_VISIT_COUPON,
  FIRST_VISIT_DISCOUNT_PCT,
  STUDIO_CATEGORIES,
  STUDIO_FAQ,
  STUDIO_LOCATION,
  STUDIO_PACKAGES,
  STUDIO_REVIEWS,
  STUDIO_WORKS,
  buildBookingWhatsAppText,
  buildReferralWhatsAppText,
  formatReais,
  type StudioCategory,
  type StudioWork,
} from "./studioData";

interface SelectedOption {
  id: string;
  name: string;
  price: number;
  duration: string;
}

interface CoverSlide {
  id: string;
  label: string;
  swatch: string;
  work: StudioWork;
}

const COVER_SLIDES: CoverSlide[] = [
  { id: "gel", label: "Unhas em Gel", swatch: "#E5A9A9", work: STUDIO_WORKS[0] },
  { id: "blindagem", label: "Blindagem", swatch: "#6BB1AD", work: STUDIO_WORKS[1] },
  { id: "cilios", label: "Volume Brasileiro", swatch: "#A7BCBD", work: STUDIO_WORKS[2] },
  { id: "brow", label: "Brow Lamination", swatch: "#E6748E", work: STUDIO_WORKS[4] },
];

export default function AtelierVerandaLanding() {
  const [coverIdx, setCoverIdx] = useState(0);
  const [activeCategory, setActiveCategory] = useState<StudioCategory>("todos");
  const [focusedWorkId, setFocusedWorkId] = useState<string>(STUDIO_WORKS[0].id);

  const [bookingOpen, setBookingOpen] = useState(false);
  const [selected, setSelected] = useState<SelectedOption>({
    id: STUDIO_WORKS[0].id,
    name: STUDIO_WORKS[0].name,
    price: STUDIO_WORKS[0].price,
    duration: STUDIO_WORKS[0].duration,
  });
  const [selectedDay, setSelectedDay] = useState(AVAILABLE_DAYS[0]);
  const [selectedSlot, setSelectedSlot] = useState(AVAILABLE_SLOTS[2]);
  const [couponApplied, setCouponApplied] = useState(false);
  const [clientName, setClientName] = useState("");
  const [showMsgPreview, setShowMsgPreview] = useState(false);
  const [serviceMenuOpen, setServiceMenuOpen] = useState(false);
  const [showFloatingBar, setShowFloatingBar] = useState(false);
  const [friendName, setFriendName] = useState("");

  useEffect(() => {
    const onScroll = () => setShowFloatingBar(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!bookingOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [bookingOpen]);

  const currentCover = COVER_SLIDES[coverIdx];

  const filteredWorks = useMemo(
    () =>
      activeCategory === "todos"
        ? STUDIO_WORKS
        : STUDIO_WORKS.filter((w) => w.category === activeCategory),
    [activeCategory]
  );

  const focusedWork = useMemo(
    () =>
      filteredWorks.find((w) => w.id === focusedWorkId) ??
      filteredWorks[0] ??
      STUDIO_WORKS[0],
    [filteredWorks, focusedWorkId]
  );

  const allBookableOptions: SelectedOption[] = useMemo(
    () => [
      ...STUDIO_WORKS.map((w) => ({
        id: w.id,
        name: w.name,
        price: w.price,
        duration: w.duration,
      })),
      ...STUDIO_PACKAGES.map((p) => ({
        id: p.id,
        name: p.name,
        price: p.price,
        duration: p.duration,
      })),
    ],
    []
  );

  const finalPrice = useMemo(
    () =>
      couponApplied
        ? selected.price * (1 - FIRST_VISIT_DISCOUNT_PCT)
        : selected.price,
    [selected.price, couponApplied]
  );

  const bookingText = useMemo(
    () =>
      buildBookingWhatsAppText({
        serviceName: selected.name,
        basePrice: selected.price,
        duration: selected.duration,
        dayLabel: `${selectedDay.label} (${selectedDay.date})`,
        slot: selectedSlot,
        couponApplied,
        clientName,
      }),
    [selected, selectedDay, selectedSlot, couponApplied, clientName]
  );

  const bookingHref = useMemo(
    () => `https://wa.me/${DEMO_STUDIO_WHATSAPP}?text=${encodeURIComponent(bookingText)}`,
    [bookingText]
  );

  const referralHref = useMemo(() => {
    const text = buildReferralWhatsAppText(friendName);
    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  }, [friendName]);

  const openBookingWith = (opt: SelectedOption) => {
    setSelected(opt);
    setBookingOpen(true);
  };

  return (
    <div className="av-root relative min-h-[100dvh] w-full overflow-x-hidden pb-20 md:pb-0">
      <MiniHubMenu />

      {/* ====================================================================
          ACT I — FULL-BLEED MAGAZINE COVER (100dvh, zero navbar, zero split hero)
          Full-bleed photography + giant editorial masthead + 4-swatch bottom ribbon
         ==================================================================== */}
      <section className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#1E3332]">
        {/* Full-bleed live photograph */}
        <img
          key={currentCover.id}
          src={currentCover.work.image}
          alt={currentCover.work.name}
          fetchPriority="high"
          className="av-curtain absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Delicate editorial vignette so masthead & bottom bar stay effortlessly legible */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1E3332]/55 via-[#1E3332]/12 to-[#1E3332]/75"
        />

        {/* Magazine Masthead Top */}
        <header className="relative z-10 mx-auto w-full max-w-[1380px] px-5 pt-6 md:pl-16 md:pr-10 md:pt-8">
          <div className="flex items-center justify-between gap-4 border-b border-[#EDECDB]/30 pb-3.5 text-[#EDECDB]">
            <span className="av-mono text-[10px] uppercase tracking-[0.2em] opacity-90">
              Goiânia &amp; Aparecida · Ter a Sáb · 09h–19h
            </span>
            <div className="flex items-center gap-5">
              <a
                href="#servicos"
                className="av-mono hidden text-[10px] uppercase tracking-[0.2em] opacity-85 transition hover:opacity-100 sm:inline"
              >
                Serviços
              </a>
              <a
                href="#pacotes"
                className="av-mono hidden text-[10px] uppercase tracking-[0.2em] opacity-85 transition hover:opacity-100 sm:inline"
              >
                Pacotes
              </a>
              <a
                href="#como-chegar"
                className="av-mono hidden text-[10px] uppercase tracking-[0.2em] opacity-85 transition hover:opacity-100 md:inline"
              >
                Como chegar
              </a>
              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="av-btn av-mono min-h-11 cursor-pointer rounded-full bg-[#EDECDB] px-5 py-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[#1E3332] hover:bg-[#E5A9A9]"
              >
                Agendar
              </button>
            </div>
          </div>

          <h1 className="av-serif mt-4 text-center text-[clamp(3.2rem,11.5vw,9.2rem)] font-medium leading-[0.86] tracking-[-0.03em] text-[#EDECDB] drop-shadow-[0_12px_36px_rgba(30,51,50,0.35)]">
            Atelier <span className="italic">Veranda</span>
          </h1>
          <p className="av-mono mt-3 text-center text-[10px] uppercase tracking-[0.24em] text-[#EDECDB]/90 sm:text-[11px]">
            Unhas em Gel · Cílios · Sobrancelhas
          </p>
        </header>

        {/* Bottom Interactive Cover Controls: Info -> 4 Options -> Big Hero Focal CTA */}
        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 pb-7 md:pl-16 md:pr-10 md:pb-10">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            {/* Active Cover Work Info */}
            <div className="max-w-md text-[#EDECDB]">
              <p className="av-serif text-2xl font-medium italic leading-snug sm:text-3xl md:text-4xl">
                {currentCover.work.name}
              </p>
              <div className="mt-1.5 flex items-baseline gap-3">
                <span className="av-mono text-xl sm:text-2xl">
                  <sup className="mr-0.5 text-xs">R$</sup>
                  {currentCover.work.price}
                </span>
                <span className="av-mono text-[11px] uppercase tracking-[0.14em] opacity-80">
                  {currentCover.work.duration}
                </span>
              </div>
            </div>

            {/* Right / Bottom: 4 Swatches + Big Focal "Quero esse" CTA directly underneath */}
            <div className="flex w-full flex-col gap-3 md:w-auto md:min-w-[440px]">
              <div className="grid grid-cols-2 gap-2">
                {COVER_SLIDES.map((slide, idx) => {
                  const active = idx === coverIdx;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setCoverIdx(idx)}
                      className={`av-btn av-mono inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-3 py-2.5 text-[10px] uppercase tracking-[0.11em] backdrop-blur-md transition md:px-4 md:tracking-[0.14em] ${
                        active
                          ? "bg-[#EDECDB] font-medium text-[#1E3332]"
                          : "bg-[#1E3332]/65 text-[#EDECDB]/95 hover:bg-[#1E3332]/85"
                      }`}
                    >
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-black/15"
                        style={{ backgroundColor: slide.swatch }}
                      />
                      <span className="truncate">{slide.label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => openBookingWith(currentCover.work)}
                className="av-btn av-mono flex min-h-[52px] w-full cursor-pointer items-center justify-between rounded-full bg-[#A83B57] px-6 py-4 text-xs font-medium uppercase tracking-[0.16em] text-[#EDECDB] shadow-[0_18px_40px_-10px_rgba(168,59,87,0.65)] hover:brightness-110"
              >
                <span>Quero esse · R$ {currentCover.work.price}</span>
                <ArrowUpRightIcon className="size-4" weight="bold" />
              </button>
              <p className="av-mono text-center text-[10px] tracking-[0.08em] text-[#EDECDB]/85 md:text-left md:pl-2">
                Sem sinal antecipado · Confirmação rápida no WhatsApp
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          ACT II — INTERACTIVE ATELIER INDEX (Zero 6-card grid!)
          Left: sticky editorial portrait that morphs on hover/tap
          Right: hairline Parisian salon menu with live prices & 1-tap booking
         ==================================================================== */}
      <section
        id="servicos"
        className="mx-auto max-w-[1380px] px-5 py-16 md:pl-16 md:pr-10 md:py-24"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Editorial Portrait Frame (Desktop only — mobile shows inline thumbs per row) */}
          <div className="hidden lg:sticky lg:top-10 lg:col-span-5 lg:block">
            <div className="overflow-hidden rounded-t-[220px] rounded-b-[28px] bg-[#A7BCBD]/30">
              <div className="aspect-[3/3.8] w-full overflow-hidden">
                <img
                  key={focusedWork.id}
                  src={focusedWork.image}
                  alt={focusedWork.name}
                  loading="lazy"
                  decoding="async"
                  className="av-curtain h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-4 px-2">
              <p className="av-serif text-xl font-medium italic text-[#1E3332]">
                {focusedWork.name}
              </p>
              <span className="av-mono text-xs uppercase tracking-[0.14em] text-[#A83B57]">
                {focusedWork.duration}
              </span>
            </div>
          </div>

          {/* Right: Editorial Menu Index */}
          <div className="lg:col-span-7 lg:pl-6">
            <div className="flex flex-col justify-between gap-4 border-b border-[#1E3332]/20 pb-6 sm:flex-row sm:items-end">
              <h2 className="av-serif text-4xl font-medium leading-none tracking-[-0.02em] text-[#1E3332] sm:text-5xl">
                Menu de <span className="italic text-[#A83B57]">serviços</span>
              </h2>

              <div className="flex flex-wrap gap-1.5">
                {STUDIO_CATEGORIES.map((cat) => {
                  const active = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setActiveCategory(cat.id);
                        const first =
                          cat.id === "todos"
                            ? STUDIO_WORKS[0]
                            : STUDIO_WORKS.find((w) => w.category === cat.id);
                        if (first) setFocusedWorkId(first.id);
                      }}
                      className={`av-btn av-mono min-h-11 cursor-pointer rounded-full px-4 py-2 text-[10px] uppercase tracking-[0.12em] transition ${
                        active
                          ? "bg-[#6BB1AD] font-medium text-[#1E3332]"
                          : "text-[#1E3332]/75 hover:bg-[#A7BCBD]/30 hover:text-[#1E3332]"
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Hairline Editorial Service Rows */}
            <div className="divide-y divide-[#1E3332]/15">
              {filteredWorks.map((work, i) => {
                const isFocused = focusedWork.id === work.id;
                const discounted = work.price * (1 - FIRST_VISIT_DISCOUNT_PCT);
                return (
                  <div
                    key={work.id}
                    onMouseEnter={() => setFocusedWorkId(work.id)}
                    onClick={() => setFocusedWorkId(work.id)}
                    className={`group cursor-pointer py-5 transition-colors sm:py-6 ${
                      isFocused ? "bg-[#F8F7EE]/70 -mx-4 px-4 rounded-2xl" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 sm:items-baseline sm:gap-4">
                      <div className="flex items-start gap-3.5 sm:items-baseline sm:gap-4">
                        {/* Mobile inline thumbnail (lg:hidden) so mobile stays visual without scrolling back up */}
                        <img
                          src={work.image}
                          alt={work.name}
                          loading="lazy"
                          decoding="async"
                          className="h-16 w-16 shrink-0 rounded-2xl object-cover lg:hidden"
                        />
                        <span className="av-mono hidden text-xs text-[#A83B57] lg:inline">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <h3 className="av-serif text-xl font-medium leading-snug text-[#1E3332] sm:text-[1.75rem]">
                            {work.name}
                          </h3>
                          <p className="mt-1 max-w-md text-xs leading-relaxed text-[#1E3332]/75 sm:text-sm">
                            {work.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 text-right">
                        <span className="av-mono block text-xl font-medium text-[#1E3332] sm:text-3xl">
                          <sup className="mr-0.5 text-xs">R$</sup>
                          {work.price}
                        </span>
                        <span className="av-mono block text-[10px] uppercase tracking-[0.12em] text-[#1E3332]/55">
                          {work.duration}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between pl-0 lg:pl-8">
                      <span className="av-mono text-[10px] uppercase tracking-[0.12em] text-[#A83B57]">
                        {couponApplied
                          ? `Com cupom 1ª visita: R$ ${formatReais(discounted)}`
                          : work.categoryLabel}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openBookingWith(work);
                        }}
                        className="av-btn av-mono inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full bg-[#1E3332] px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[#EDECDB] hover:bg-[#A83B57]"
                      >
                        <span>Reservar</span>
                        <ArrowUpRightIcon className="size-3" weight="bold" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          ACT III — FULL-BLEED COLOR-BLOCK ARCHITECTURAL SPREAD
          Left Half: Veranda Blue (#6BB1AD) — Combos + 15% OFF Coupon
          Right Half: Melon (#E5A9A9) — Indique uma Amiga + Studio Corner
          (Zero 3-column SaaS pricing cards!)
         ==================================================================== */}
      <section id="pacotes" className="grid grid-cols-1 lg:grid-cols-2">
        {/* LEFT BLOCK — VERANDA BLUE: COMBOS & CUPOM 1ª VISITA */}
        <div className="flex flex-col justify-between bg-[#6BB1AD] px-6 py-14 text-[#1E3332] sm:px-12 md:pl-16 lg:py-20">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1E3332]/20 pb-5">
              <h2 className="av-serif text-4xl font-medium tracking-[-0.02em] sm:text-5xl">
                Pacotes do <span className="italic">dia</span>
              </h2>
              <button
                type="button"
                onClick={() => setCouponApplied((v) => !v)}
                className={`av-btn av-mono inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[10px] font-medium uppercase tracking-[0.12em] transition ${
                  couponApplied
                    ? "bg-[#1E3332] text-[#EDECDB]"
                    : "bg-[#EDECDB] text-[#1E3332] hover:bg-[#E6748E]"
                }`}
              >
                {couponApplied ? (
                  <>
                    <CheckIcon className="size-3.5 text-[#E6748E]" weight="bold" />
                    <span>{FIRST_VISIT_COUPON} · 15% OFF ativo</span>
                  </>
                ) : (
                  <>
                    <TagIcon className="size-3.5 text-[#A83B57]" weight="bold" />
                    <span>Ativar 15% OFF 1ª visita</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-6 space-y-3">
              {STUDIO_PACKAGES.map((pkg, idx) => {
                const savings = pkg.regularPrice - pkg.price;
                const isRecommended = idx === 0;
                return (
                  <div
                    key={pkg.id}
                    className={`flex flex-col justify-between gap-4 transition sm:flex-row sm:items-center ${
                      isRecommended
                        ? "rounded-[28px] bg-[#EDECDB] p-5 text-[#1E3332] shadow-[0_20px_44px_-18px_rgba(30,51,50,0.28)] sm:p-6"
                        : "border-b border-[#1E3332]/20 py-5 last:border-b-0"
                    }`}
                  >
                    <div>
                      <span
                        className={`av-mono inline-block text-[10px] uppercase tracking-[0.14em] ${
                          isRecommended
                            ? "rounded-full bg-[#E5A9A9]/85 px-3 py-1 font-medium text-[#1E3332]"
                            : "text-[#1E3332]/75"
                        }`}
                      >
                        {pkg.tag} · {pkg.duration}
                        {!pkg.tag.toLowerCase().includes("economize") && ` · Economize R$ ${savings}`}
                      </span>
                      <h3 className="av-serif mt-2 text-2xl font-semibold text-[#1E3332]">
                        {pkg.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#1E3332]/85">{pkg.includes}</p>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-2.5">
                      <div className="text-left sm:text-right">
                        <span className="av-mono mr-2 text-xs line-through opacity-60">
                          R$ {pkg.regularPrice}
                        </span>
                        <span className="av-mono text-3xl font-medium">
                          <sup className="mr-0.5 text-xs">R$</sup>
                          {pkg.price}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          openBookingWith({
                            id: pkg.id,
                            name: pkg.name,
                            price: pkg.price,
                            duration: pkg.duration,
                          })
                        }
                        className={`av-btn av-mono min-h-11 cursor-pointer rounded-full px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.12em] transition ${
                          isRecommended
                            ? "bg-[#A83B57] text-[#EDECDB] hover:brightness-110"
                            : "bg-[#1E3332] text-[#EDECDB] hover:bg-[#A83B57]"
                        }`}
                      >
                        Agendar pacote
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="av-mono mt-8 text-[11px] uppercase tracking-[0.14em] text-[#1E3332]/75">
            Cupom de 1ª visita válido para todos os procedimentos individuais e pacotes.
          </p>
        </div>

        {/* RIGHT BLOCK — MELON (#E5A9A9) + STUDIO PHOTO: INDIQUE UMA AMIGA */}
        <div className="flex flex-col justify-between bg-[#E5A9A9] text-[#1E3332]">
          <div className="aspect-[16/9] w-full overflow-hidden">
            <img
              src="/assets/veranda/studio-corner.jpg"
              alt="Bancada iluminada do Atelier Veranda com cerâmica e flores"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-1 flex-col justify-between px-6 py-10 sm:px-12 lg:py-12">
            <div>
              <span className="av-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#1E3332]/75">
                Indique uma amiga · R$ 25 OFF para as duas
              </span>
              <h2 className="av-serif mt-2 text-3xl font-medium leading-tight sm:text-4xl">
                Traga uma amiga e ganhe crédito na próxima{" "}
                <span className="italic">manutenção.</span>
              </h2>
              <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#1E3332]/85">
                Escreva o nome dela e encaminhe o convite pronto no WhatsApp. Assim que
                ela vier ao estúdio, vocês duas ganham R$ 25 OFF.
              </p>
            </div>

            <div className="mt-6">
              <label
                htmlFor="av-friend-name"
                className="av-mono block text-[10px] uppercase tracking-[0.14em] text-[#1E3332]/75"
              >
                Nome da amiga (opcional)
              </label>
              <div className="mt-1.5 flex flex-col gap-3 sm:flex-row">
                <input
                  id="av-friend-name"
                  type="text"
                  autoComplete="name"
                  value={friendName}
                  onChange={(e) => setFriendName(e.target.value)}
                  placeholder="Ex: Ana Paula"
                  className="min-h-12 flex-1 rounded-full bg-[#EDECDB] px-5 py-3 text-sm text-[#1E3332] placeholder:text-[#1E3332]/50 focus:outline-none focus:ring-2 focus:ring-[#1E3332]/30"
                />
                <a
                  href={referralHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="av-btn av-mono inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#A83B57] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-[#EDECDB] hover:brightness-110"
                >
                  <WhatsappLogoIcon className="size-4" weight="fill" />
                  <span>Enviar convite</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          ACT IV — QUEM ATENDE VOCÊ & PROVA SOCIAL EDITORIAL (Lychee Canvas)
         ==================================================================== */}
      <section className="mx-auto max-w-[1380px] px-5 py-16 md:pl-16 md:pr-10 md:py-22">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Specialist Arched Portrait + Bio */}
          <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12 lg:col-span-7">
            <div className="mx-auto w-56 overflow-hidden rounded-t-[160px] rounded-b-[28px] bg-[#A7BCBD]/30 sm:mx-0 sm:w-full sm:col-span-5">
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src="/assets/veranda/lashes-volume.jpg"
                  alt="Marina Costa, fundadora do Atelier Veranda"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="sm:col-span-7">
              <span className="av-mono text-[10px] uppercase tracking-[0.18em] text-[#A83B57]">
                Quem atende você
              </span>
              <h2 className="av-serif mt-2 text-3xl font-medium leading-tight text-[#1E3332] sm:text-4xl">
                Marina Costa &amp; equipe
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#1E3332]/80">
                Especialista em alongamento natural e design do olhar há 6 anos. Cada
                atendimento é individual, sem correria e com materiais esterilizados em
                autoclave.
              </p>
              <p className="av-mono mt-4 text-[11px] uppercase tracking-[0.12em] text-[#1E3332]/65">
                Biossegurança em autoclave · Atendimento com hora marcada
              </p>
            </div>
          </div>

          {/* Hairline Editorial Social Proof (Zero card boxes) */}
          <div className="border-t border-[#1E3332]/15 pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div className="flex items-center gap-2 text-[#A83B57]">
              <div className="flex items-center gap-0.5" aria-label="Nota 4,9 de 5 estrelas">
                {[0, 1, 2, 3, 4].map((s) => (
                  <StarIcon key={s} className="size-4" weight="fill" />
                ))}
              </div>
              <span className="av-mono text-xs font-medium text-[#1E3332]">
                4,9 · 140+ avaliações (ilustrativo)
              </span>
            </div>

            <div className="mt-5 divide-y divide-[#1E3332]/15">
              {STUDIO_REVIEWS.map((rev) => (
                <blockquote key={rev.id} className="py-4 first:pt-0 last:pb-0">
                  <p className="av-serif text-lg italic leading-snug text-[#1E3332]">
                    “{rev.quote}”
                  </p>
                  <footer className="av-mono mt-2 text-[10px] uppercase tracking-[0.14em] text-[#1E3332]/65">
                    {rev.author} · {rev.context}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          ACT V — COMO CHEGAR (Mapa Editorial) + FAQ DE OBJEÇÕES (<details>)
         ==================================================================== */}
      <section
        id="como-chegar"
        className="border-t border-[#1E3332]/12 bg-[#F8F7EE]/75 px-5 py-16 md:pl-16 md:pr-10 md:py-20"
      >
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Bespoke Stylized Palette Map + Directions CTAs */}
          <div className="lg:col-span-6">
            <h2 className="av-serif text-3xl font-medium tracking-[-0.02em] text-[#1E3332] sm:text-4xl">
              Como <span className="italic text-[#A83B57]">chegar</span>
            </h2>
            <p className="mt-2 text-sm text-[#1E3332]/80">
              {STUDIO_LOCATION.address} · {STUDIO_LOCATION.reference}
            </p>

            {/* Bespoke Architectural Stylized Map in Exact Palette */}
            <div className="relative mt-5 overflow-hidden rounded-[32px] border border-[#1E3332]/12 bg-[#A7BCBD]/40">
              <svg
                viewBox="0 0 600 280"
                preserveAspectRatio="xMidYMid slice"
                className="h-56 w-full sm:h-64"
                aria-label="Mapa ilustrativo do Setor Bueno próximo ao Parque Vaca Brava"
              >
                <rect width="600" height="280" fill="#DFEAE8" />
                {/* Parque Vaca Brava organic green-veranda shape */}
                <path
                  d="M420,40 Q510,20 555,95 Q585,170 500,225 Q425,250 385,180 Q360,115 420,40 Z"
                  fill="#6BB1AD"
                  fillOpacity="0.48"
                />
                <text
                  x="468"
                  y="138"
                  textAnchor="middle"
                  fill="#1E3332"
                  fontSize="11"
                  fontWeight="600"
                  letterSpacing="1.6"
                >
                  PARQUE VACA BRAVA
                </text>

                {/* Main Avenues */}
                <path d="M0,95 L600,115" stroke="#EDECDB" strokeWidth="14" />
                <path d="M0,210 L600,195" stroke="#EDECDB" strokeWidth="10" />
                <path d="M185,0 L165,280" stroke="#EDECDB" strokeWidth="12" />
                <path d="M320,0 L300,280" stroke="#EDECDB" strokeWidth="10" />
                <path d="M60,0 L90,280" stroke="#EDECDB" strokeWidth="7" opacity="0.7" />

                {/* Street Labels */}
                <text x="58" y="88" fill="#1E3332" fontSize="10" opacity="0.65" letterSpacing="1.2">
                  AV. T-10
                </text>
                <text x="198" y="198" fill="#1E3332" fontSize="10" opacity="0.65" letterSpacing="1.2">
                  RUA T-37
                </text>

                {/* Studio Pin */}
                <circle cx="242" cy="148" r="26" fill="#E6748E" fillOpacity="0.28" />
                <circle cx="242" cy="148" r="11" fill="#A83B57" stroke="#EDECDB" strokeWidth="3.5" />
                <rect x="172" y="108" width="140" height="24" rx="12" fill="#1E3332" />
                <text
                  x="242"
                  y="124"
                  textAnchor="middle"
                  fill="#EDECDB"
                  fontSize="10"
                  fontWeight="600"
                  letterSpacing="1.4"
                >
                  ATELIER VERANDA
                </text>
              </svg>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={STUDIO_LOCATION.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="av-btn av-mono inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1E3332] px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#EDECDB] hover:bg-[#A83B57]"
              >
                <MapPinIcon className="size-3.5" weight="bold" />
                <span>Abrir no Google Maps</span>
                <ArrowUpRightIcon className="size-3.5" />
              </a>
              <a
                href={STUDIO_LOCATION.wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="av-btn av-mono inline-flex min-h-11 items-center gap-2 rounded-full border border-[#1E3332]/25 bg-[#EDECDB] px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#1E3332] hover:border-[#1E3332]"
              >
                <NavigationArrowIcon className="size-3.5" weight="bold" />
                <span>Ir pelo Waze</span>
              </a>
            </div>
          </div>

          {/* Right: Native Accessible <details> FAQ */}
          <div className="lg:col-span-6 lg:pl-6">
            <h2 className="av-serif text-3xl font-medium tracking-[-0.02em] text-[#1E3332] sm:text-4xl">
              Dúvidas <span className="italic text-[#A83B57]">frequentes</span>
            </h2>
            <p className="mt-2 text-sm text-[#1E3332]/75">
              Respostas diretas antes de reservar seu horário.
            </p>

            <div className="mt-5 divide-y divide-[#1E3332]/15 border-t border-b border-[#1E3332]/15">
              {STUDIO_FAQ.map((item) => (
                <details key={item.id} className="group py-4">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-medium text-[#1E3332]">
                    <span className="av-serif text-xl font-medium leading-snug">
                      {item.question}
                    </span>
                    <CaretDownIcon
                      className="size-4 shrink-0 text-[#A83B57] transition-transform duration-200 group-open:rotate-180"
                      weight="bold"
                    />
                  </summary>
                  <p className="mt-2.5 pr-8 text-sm leading-relaxed text-[#1E3332]/80">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer on Sky Cloud (#A7BCBD) */}
      <footer className="bg-[#A7BCBD] px-5 py-8 text-[#1E3332] md:pl-16 md:pr-10">
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-3">
          <span className="av-serif text-xl font-medium">Atelier Veranda</span>
          <span className="av-mono text-[11px] uppercase tracking-[0.14em] opacity-80">
            Setor Bueno · Goiânia &amp; Aparecida · Ter a Sáb 09h–19h
          </span>
        </div>
        <p className="mx-auto mt-3 max-w-[1380px] text-[11px] opacity-70">
          Conteúdo demonstrativo — serviços, valores e horários ilustrativos criados
          para demonstração de agendamento direto no WhatsApp.
        </p>
      </footer>

      {/* ====================================================================
          MOBILE FLOATING POCKET BOOKING BAR (Safe-area iOS + Thumb Zone)
         ==================================================================== */}
      {showFloatingBar && (
        <div className="fixed inset-x-0 bottom-0 z-30 px-4 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
          <button
            type="button"
            onClick={() => setBookingOpen(true)}
            className="av-btn flex min-h-[52px] w-full cursor-pointer items-center justify-between rounded-full bg-[#A83B57] px-5 py-3.5 text-[#EDECDB] shadow-[0_18px_36px_-10px_rgba(168,59,87,0.55)]"
          >
            <span className="av-mono text-[11px] font-medium uppercase tracking-[0.12em]">
              {couponApplied ? "Agendar · 15% OFF ativo" : "Agendar meu horário"}
            </span>
            <span className="av-mono rounded-full bg-[#1E3332] px-3 py-1 text-[10px] uppercase text-[#EDECDB]">
              R$ {formatReais(finalPrice)}
            </span>
          </button>
        </div>
      )}

      {/* ====================================================================
          POCKET BOOKING SHEET (z-[140], scroll locked, zero internal scrollbar)
         ==================================================================== */}
      {bookingOpen && (
        <div
          className="fixed inset-0 z-[140] flex items-end justify-center bg-[#1E3332]/65 p-2 backdrop-blur-xs sm:items-center sm:p-4"
          onClick={() => setBookingOpen(false)}
        >
          <div
            className="max-h-[92dvh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-t-[36px] rounded-b-[24px] bg-[#EDECDB] p-6 text-[#1E3332] shadow-2xl sm:rounded-[36px]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#1E3332]/12 pb-4">
              <div>
                <h3 className="av-serif text-2xl font-semibold text-[#1E3332]">
                  Agenda de Bolso
                </h3>
                <p className="text-xs text-[#1E3332]/75">
                  Escolha o dia e horário — confirmamos direto no WhatsApp.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBookingOpen(false)}
                aria-label="Fechar agenda"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#F8F7EE] text-[#1E3332] shadow-xs"
              >
                <XIcon className="size-4" weight="bold" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div className="relative">
                <span className="av-mono block text-[10px] uppercase tracking-[0.14em] text-[#1E3332]/70">
                  Procedimento ou pacote
                </span>
                <button
                  type="button"
                  aria-haspopup="listbox"
                  aria-expanded={serviceMenuOpen}
                  onClick={() => setServiceMenuOpen((v) => !v)}
                  className="mt-1.5 flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl bg-[#F8F7EE] px-4 py-3 text-left text-sm font-medium text-[#1E3332] ring-1 ring-[#1E3332]/15 transition hover:ring-[#6BB1AD] focus:outline-none focus:ring-2 focus:ring-[#A83B57]"
                >
                  <span className="min-w-0 truncate">
                    {selected.name}
                    <span className="av-mono ml-2 text-xs text-[#A83B57]">
                      R$ {selected.price}
                    </span>
                  </span>
                  <CaretDownIcon
                    className={`size-4 shrink-0 text-[#1E3332]/70 transition-transform duration-200 ${
                      serviceMenuOpen ? "rotate-180" : ""
                    }`}
                    weight="bold"
                  />
                </button>

                {serviceMenuOpen && (
                  <div
                    role="listbox"
                    aria-label="Escolher procedimento ou pacote"
                    className="mt-2 max-h-56 overflow-y-auto overscroll-contain rounded-2xl border border-[#1E3332]/15 bg-[#F8F7EE] p-1.5 shadow-[0_18px_40px_-14px_rgba(30,51,50,0.28)]"
                  >
                    {allBookableOptions.map((o) => {
                      const active = o.id === selected.id;
                      return (
                        <button
                          key={o.id}
                          type="button"
                          role="option"
                          aria-selected={active}
                          onClick={() => {
                            setSelected(o);
                            setServiceMenuOpen(false);
                          }}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-xs transition ${
                            active
                              ? "bg-[#6BB1AD]/35 font-semibold text-[#1E3332]"
                              : "text-[#1E3332]/85 hover:bg-[#E5A9A9]/30"
                          }`}
                        >
                          <span className="min-w-0">
                            <span className="block truncate text-sm font-medium">
                              {o.name}
                            </span>
                            <span className="av-mono block text-[10px] uppercase tracking-[0.12em] text-[#1E3332]/60">
                              {o.duration}
                            </span>
                          </span>
                          <span className="av-mono flex shrink-0 items-center gap-1.5 text-xs font-medium text-[#1E3332]">
                            <span>R$ {o.price}</span>
                            {active && (
                              <CheckIcon className="size-3.5 text-[#A83B57]" weight="bold" />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div>
                <span className="av-mono block text-[10px] uppercase tracking-[0.14em] text-[#1E3332]/70">
                  Dia disponível
                </span>
                <div className="mt-1.5 grid grid-cols-5 gap-1.5">
                  {AVAILABLE_DAYS.map((day) => {
                    const active = selectedDay.id === day.id;
                    return (
                      <button
                        key={day.id}
                        type="button"
                        onClick={() => setSelectedDay(day)}
                        className={`av-mono cursor-pointer rounded-2xl py-2.5 text-center transition ${
                          active
                            ? "bg-[#6BB1AD] font-medium text-[#1E3332] shadow-xs"
                            : "bg-[#F8F7EE] text-[#1E3332]/80 hover:bg-[#A7BCBD]/35"
                        }`}
                      >
                        <span className="block text-xs font-bold uppercase">{day.label}</span>
                        <span className="block text-[10px] opacity-80">{day.date}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="av-mono block text-[10px] uppercase tracking-[0.14em] text-[#1E3332]/70">
                  Horário
                </span>
                <div className="mt-1.5 grid grid-cols-5 gap-1.5">
                  {AVAILABLE_SLOTS.map((slot) => {
                    const active = selectedSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`av-mono cursor-pointer rounded-full py-2 text-xs transition ${
                          active
                            ? "bg-[#1E3332] font-medium text-[#EDECDB]"
                            : "bg-[#F8F7EE] text-[#1E3332] hover:bg-[#E5A9A9]/45"
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setCouponApplied((v) => !v)}
                className={`flex w-full cursor-pointer items-center justify-between rounded-2xl px-4 py-3 text-left text-xs transition ${
                  couponApplied
                    ? "bg-[#E5A9A9]/80 text-[#1E3332]"
                    : "bg-[#F8F7EE] text-[#1E3332]/80 ring-1 ring-dashed ring-[#1E3332]/25"
                }`}
              >
                <span className="flex items-center gap-2 font-medium">
                  <TagIcon className="size-4 text-[#A83B57]" weight="bold" />
                  <span>Aplicar cupom {FIRST_VISIT_COUPON} (15% OFF)</span>
                </span>
                <span className="av-mono rounded-full bg-[#EDECDB] px-2.5 py-0.5 text-[10px] font-bold uppercase">
                  {couponApplied ? "Ativo" : "Aplicar"}
                </span>
              </button>

              <div>
                <label
                  htmlFor="av-client-name"
                  className="av-mono block text-[10px] uppercase tracking-[0.14em] text-[#1E3332]/70"
                >
                  Seu nome
                </label>
                <input
                  id="av-client-name"
                  type="text"
                  autoComplete="name"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Ex: Camila"
                  className="mt-1.5 min-h-11 w-full rounded-full bg-[#F8F7EE] px-4 py-3 text-sm text-[#1E3332] placeholder:text-[#1E3332]/45 ring-1 ring-[#1E3332]/15 focus:outline-none focus:ring-2 focus:ring-[#A83B57]"
                />
              </div>

              <div className="flex items-baseline justify-between border-t border-[#1E3332]/12 pt-3">
                <span className="av-mono text-xs uppercase tracking-[0.12em] text-[#1E3332]/75">
                  Total estimado
                </span>
                <div className="text-right">
                  {couponApplied && (
                    <span className="av-mono mr-2 text-xs text-[#1E3332]/50 line-through">
                      R$ {formatReais(selected.price)}
                    </span>
                  )}
                  <span className="av-mono text-2xl font-medium text-[#1E3332]">
                    <sup className="mr-0.5 text-xs">R$</sup>
                    {formatReais(finalPrice)}
                  </span>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setShowMsgPreview((v) => !v)}
                  className="av-mono cursor-pointer text-[10px] uppercase tracking-[0.12em] text-[#1E3332]/75 underline underline-offset-4 hover:text-[#1E3332]"
                >
                  {showMsgPreview ? "Ocultar mensagem pronta" : "Ver mensagem do WhatsApp"}
                </button>
                {showMsgPreview && (
                  <pre className="av-mono mt-2 whitespace-pre-wrap break-words rounded-2xl bg-[#1E3332] p-4 text-[11px] leading-relaxed text-[#EDECDB]">
                    {bookingText}
                  </pre>
                )}
              </div>

              <a
                href={bookingHref}
                target="_blank"
                rel="noopener noreferrer"
                className="av-btn av-mono flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#A83B57] py-3.5 text-xs font-medium uppercase tracking-[0.12em] text-[#EDECDB] hover:brightness-110"
              >
                <WhatsappLogoIcon className="size-4" weight="fill" />
                <span>Confirmar horário no WhatsApp</span>
              </a>
              <p className="av-mono text-center text-[10px] text-[#1E3332]/65">
                Sem pagamento antecipado · Resposta em até 15 min
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
