"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  CaretDownIcon,
  CheckIcon,
  ClockIcon,
  MapPinIcon,
  NavigationArrowIcon,
  ScissorsIcon,
  StarIcon,
  TicketIcon,
  WhatsappLogoIcon,
} from "@phosphor-icons/react";
import MiniHubMenu from "@/components/MiniHubMenu";
import {
  BARBERS,
  BARBER_FAQ,
  BARBER_REVIEWS,
  BARBER_SERVICES,
  BOOKING_DAYS,
  BOOKING_SLOTS,
  CLUB_MONTHLY_PRICE,
  DEMO_BARBER_WHATSAPP,
  SINGLE_CUT_PRICE,
  buildBarberBookingWhatsApp,
  buildClubWhatsApp,
  type BarberProfile,
  type BarberService,
} from "./barberData";

const TICKER_ITEMS = [
  "DEGRADÊ NA RÉGUA R$ 35",
  "BARBA NA NAVALHA R$ 30",
  "CORTE + BARBA R$ 55",
  "AGENDA 24H NO WHATSAPP",
  "PAGUE SÓ NA BARBEARIA",
  "CLUBE MENSAL R$ 89",
];

export default function Navalha62Landing() {
  const [service, setService] = useState<BarberService>(BARBER_SERVICES[0]);
  const [barber, setBarber] = useState<BarberProfile>(BARBERS[0]);
  const [day, setDay] = useState(BOOKING_DAYS[1]); // Amanhã (realistic late-night booking)
  const [slot, setSlot] = useState(BOOKING_SLOTS[5]); // 18:30
  const [clientName, setClientName] = useState("");
  const [showMsgPreview, setShowMsgPreview] = useState(false);
  const [cutsPerMonth, setCutsPerMonth] = useState(3);

  const bookingText = useMemo(
    () =>
      buildBarberBookingWhatsApp({
        service,
        barber,
        dayLabel: `${day.label} (${day.shortDate})`,
        slot,
        clientName,
      }),
    [service, barber, day, slot, clientName]
  );

  const bookingHref = useMemo(
    () => `https://wa.me/${DEMO_BARBER_WHATSAPP}?text=${encodeURIComponent(bookingText)}`,
    [bookingText]
  );

  const avulsoTotal = cutsPerMonth * SINGLE_CUT_PRICE;
  const clubSavings = Math.max(0, avulsoTotal - CLUB_MONTHLY_PRICE);
  const clubHref = useMemo(
    () =>
      `https://wa.me/${DEMO_BARBER_WHATSAPP}?text=${encodeURIComponent(
        buildClubWhatsApp(cutsPerMonth)
      )}`,
    [cutsPerMonth]
  );

  const pickBarberAndScroll = (b: BarberProfile) => {
    setBarber(b);
    document.getElementById("agendar")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="n62-root n62-subway-bg relative min-h-[100dvh] w-full overflow-x-hidden">
      <MiniHubMenu />

      {/* ====================================================================
          ACT I — FULL-BLEED LIVING BARBERSHOP COVER (100dvh, ZERO top navbar!)
          Real photography morphs with stepped shutter when tapping cuts
         ==================================================================== */}
      <section className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#111318]">
        {/* Vertical Rotating Barber-Pole Spine on the right edge */}
        <div
          aria-hidden="true"
          className="n62-barber-stripe-v absolute inset-y-0 right-0 z-20 w-2.5 sm:w-3"
        />

        {/* Full-Bleed Reactive Barbershop / Cut Photograph */}
        <img
          key={service.id}
          src={service.image}
          alt={service.name}
          fetchPriority="high"
          className="n62-shutter absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#111318]/80 via-[#111318]/35 to-[#111318]/94"
        />

        {/* Top Street Masthead (integrated directly over photo, zero repeated navbar box) */}
        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 pt-6 md:pl-16 md:pr-12 md:pt-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F7F6F2]/25 pb-3.5 text-[#F7F6F2]">
            <span className="n62-mono text-[10px] font-bold uppercase tracking-[0.18em]">
              SETOR GARAVELO · SEG A SÁB 09H–20H30
            </span>
            <div className="flex items-center gap-4">
              <a
                href="#clube"
                className="n62-mono hidden text-[10px] font-bold uppercase tracking-[0.16em] text-[#F7F6F2]/85 hover:text-[#93B4FF] sm:inline"
              >
                Clube R$89
              </a>
              <a
                href="#como-chegar"
                className="n62-mono hidden text-[10px] font-bold uppercase tracking-[0.16em] text-[#F7F6F2]/85 hover:text-[#93B4FF] md:inline"
              >
                Como chegar
              </a>
              <span className="n62-mono rounded-full bg-[#C9242E] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F7F6F2]">
                AGENDA 24H
              </span>
            </div>
          </div>

          <div className="mt-5">
            <h1 className="n62-display text-[clamp(3.3rem,12vw,9.2rem)] leading-[0.84] text-[#F7F6F2]">
              NAVALHA <span className="text-[#4F83FF]">62</span>
            </h1>
            <p className="mt-2.5 max-w-lg text-sm font-medium leading-relaxed text-[#F7F6F2]/90 sm:text-lg">
              Corte na régua de R$ 35 a R$ 55. Escolha o estilo na foto, marque sua
              cadeira em 20 segundos e vá sem pegar fila.
            </p>
          </div>
        </div>

        {/* Bottom Cover Interactive Cut Switcher + Giant Focal CTA (Mobile-First 9:16) */}
        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 pb-7 md:pl-16 md:pr-12 md:pb-10">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            {/* Active Cut Price & Info */}
            <div key={service.id} className="n62-flip text-[#F7F6F2]">
              <span className="n62-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#93B4FF]">
                {service.popular ? "MAIS PEDIDO · " : ""}
                {service.duration}
              </span>
              <p className="n62-display mt-1 text-3xl leading-none sm:text-4xl">
                {service.name} · R$ {service.price}
              </p>
              <p className="mt-1 max-w-md text-xs text-[#F7F6F2]/80 sm:text-sm">
                {service.note}
              </p>
            </div>

            {/* 4 Interactive Cut Swatches + Single Big Focal CTA */}
            <div className="flex w-full flex-col gap-3 md:w-auto md:min-w-[440px]">
              <div className="grid grid-cols-2 gap-2">
                {BARBER_SERVICES.slice(0, 4).map((s) => {
                  const active = s.id === service.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setService(s)}
                      className={`n62-snap n62-mono min-h-11 cursor-pointer rounded-full px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.1em] backdrop-blur-md ${
                        active
                          ? "bg-[#F7F6F2] text-[#111318]"
                          : "bg-[#111318]/70 text-[#F7F6F2]/90 ring-1 ring-[#F7F6F2]/20 hover:bg-[#111318]/90"
                      }`}
                    >
                      {s.shortLabel}
                    </button>
                  );
                })}
              </div>

              <a
                href="#agendar"
                className="n62-snap n62-mono flex min-h-[54px] w-full items-center justify-between rounded-full bg-[#1446C8] px-6 py-4 text-xs font-bold uppercase tracking-[0.15em] text-[#F7F6F2] shadow-[0_16px_36px_-10px_rgba(0,0,0,0.65)] hover:brightness-110"
              >
                <span>Garantir cadeira · R$ {service.price}</span>
                <ArrowDownIcon className="size-4" weight="bold" />
              </a>
              <p className="n62-mono text-center text-[10px] text-[#F7F6F2]/80 md:text-left md:pl-2">
                Pague só na barbearia · Sem cadastro · Confirma no WhatsApp
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Kinetic Cobalt Street Ticker */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-[#111318]/15 bg-[#1446C8] py-3 text-[#F7F6F2]"
      >
        <div className="n62-marquee-track n62-mono text-xs font-bold uppercase tracking-[0.18em]">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((txt, idx) => (
            <span key={idx} className="mx-6 inline-flex items-center gap-6">
              <span>{txt}</span>
              <span className="text-[#F7F6F2]/40">/</span>
            </span>
          ))}
        </div>
      </div>

      <main className="mx-auto max-w-[1320px] px-4 py-12 md:pl-16 md:pr-8 md:py-16">
        {/* ====================================================================
            ACT II — VISUAL CUT LOOKBOOK + 3-TAP CHAIR TICKET
           ==================================================================== */}
        <section id="agendar" className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* LEFT 7 COLS — PHOTO SERVICE PICKER + BARBER + DAY/SLOT */}
          <div className="space-y-8 lg:col-span-7">
            <div>
              <h2 className="n62-display text-3xl leading-[0.94] text-[#111318] sm:text-5xl">
                Monte seu <span className="text-[#1446C8]">horário</span> em 3 toques
              </h2>
              <p className="mt-2 text-sm text-[#111318]/75">
                Toque no serviço, escolha o barbeiro e garanta sua senha direto no WhatsApp.
              </p>
            </div>

            {/* 01 · PHOTO SERVICE CARDS */}
            <div>
              <span className="n62-mono flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#1446C8]">
                <ScissorsIcon className="size-3.5" weight="bold" />
                <span>01 · Escolha o serviço</span>
              </span>

              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {BARBER_SERVICES.map((s) => {
                  const active = s.id === service.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setService(s)}
                      className={`n62-photo-card flex cursor-pointer items-center gap-3.5 overflow-hidden rounded-[22px] border p-2.5 text-left ${
                        active
                          ? "border-[#1446C8] bg-[#1446C8] text-[#F7F6F2] shadow-[0_14px_28px_-14px_rgba(20,70,200,0.45)]"
                          : "border-[#111318]/12 bg-[#FDFDFB] text-[#111318] hover:border-[#1446C8]"
                      }`}
                    >
                      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-[#111318]">
                        <img
                          src={s.image}
                          alt={s.name}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1 pr-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate text-sm font-extrabold">{s.name}</span>
                          <span className="n62-display shrink-0 text-lg leading-none">
                            R${s.price}
                          </span>
                        </div>
                        <p
                          className={`mt-1 line-clamp-2 text-xs leading-snug ${
                            active ? "text-[#F7F6F2]/85" : "text-[#111318]/65"
                          }`}
                        >
                          {s.note}
                        </p>
                        <div className="mt-1.5 flex items-center gap-2">
                          <span
                            className={`n62-mono text-[10px] font-bold uppercase ${
                              active ? "text-[#F7F6F2]/85" : "text-[#1446C8]"
                            }`}
                          >
                            {s.duration}
                          </span>
                          {s.popular && (
                            <span
                              className={`n62-mono rounded-full px-2 py-0.5 text-[9px] font-bold uppercase ${
                                active
                                  ? "bg-[#F7F6F2] text-[#1446C8]"
                                  : "bg-[#C9242E] text-[#F7F6F2]"
                              }`}
                            >
                              Mais pedido
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 02 · BARBEIRO WITH REAL PHOTO THUMBS */}
            <div className="border-t border-[#111318]/12 pt-6">
              <span className="n62-mono block text-[10px] font-bold uppercase tracking-[0.16em] text-[#1446C8]">
                02 · Escolha o barbeiro
              </span>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {BARBERS.map((b) => {
                  const active = b.id === barber.id;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setBarber(b)}
                      className={`n62-snap overflow-hidden rounded-[22px] border text-left ${
                        active
                          ? "border-[#111318] bg-[#111318] text-[#F7F6F2]"
                          : "border-[#111318]/12 bg-[#FDFDFB] text-[#111318] hover:border-[#1446C8]"
                      }`}
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden">
                        <img
                          src={b.image}
                          alt={b.name}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                        {active && (
                          <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#1446C8] text-[#F7F6F2]">
                            <CheckIcon className="size-3.5" weight="bold" />
                          </span>
                        )}
                      </div>
                      <div className="p-3">
                        <span className="block text-xs font-extrabold">{b.name}</span>
                        <span
                          className={`mt-0.5 block truncate text-[10px] ${
                            active ? "text-[#F7F6F2]/75" : "text-[#111318]/65"
                          }`}
                        >
                          {b.specialty}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 03 · DIA E HORÁRIO */}
            <div className="border-t border-[#111318]/12 pt-6">
              <span className="n62-mono flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#1446C8]">
                <ClockIcon className="size-3.5" weight="bold" />
                <span>03 · Escolha o dia e o horário</span>
              </span>

              <div className="mt-3 grid grid-cols-5 gap-1.5">
                {BOOKING_DAYS.map((d) => {
                  const active = d.id === day.id;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setDay(d)}
                      className={`n62-snap n62-mono min-h-12 cursor-pointer rounded-2xl border py-2 text-center ${
                        active
                          ? "border-[#1446C8] bg-[#1446C8] font-bold text-[#F7F6F2]"
                          : "border-[#111318]/12 bg-[#FDFDFB] text-[#111318] hover:border-[#1446C8]"
                      }`}
                    >
                      <span className="block text-[11px] font-bold uppercase">{d.label}</span>
                      <span className="block text-[10px] opacity-80">{d.shortDate}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-7">
                {BOOKING_SLOTS.map((s) => {
                  const active = s === slot;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSlot(s)}
                      className={`n62-snap n62-mono min-h-11 cursor-pointer rounded-xl border text-xs font-bold ${
                        active
                          ? "border-[#111318] bg-[#111318] text-[#F7F6F2]"
                          : "border-[#111318]/12 bg-[#FDFDFB] text-[#111318] hover:border-[#1446C8]"
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT 5 COLS — LIVE CHAIR TICKET WITH STEPPED FLIP MOTION */}
          <aside className="lg:sticky lg:top-6 lg:col-span-5">
            <div className="overflow-hidden rounded-[28px] bg-[#111318] text-[#F7F6F2] shadow-[0_26px_60px_-20px_rgba(17,19,24,0.45)]">
              <div className="n62-barber-stripe h-2 w-full" aria-hidden="true" />
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-dashed border-[#F7F6F2]/20 pb-4">
                  <div className="n62-mono flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#93B4FF]">
                    <TicketIcon className="size-4" weight="bold" />
                    <span>SENHA DA CADEIRA</span>
                  </div>
                  <span className="n62-mono rounded-full bg-[#C9242E] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#F7F6F2]">
                    SEM FILA
                  </span>
                </div>

                <dl
                  key={`${service.id}-${barber.id}-${day.id}-${slot}`}
                  className="n62-flip mt-4 space-y-2.5 border-b border-dashed border-[#F7F6F2]/20 pb-4 text-sm"
                >
                  <div className="flex justify-between gap-3">
                    <dt className="n62-mono text-[11px] uppercase text-[#F7F6F2]/60">Serviço</dt>
                    <dd className="text-right font-bold">{service.name}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="n62-mono text-[11px] uppercase text-[#F7F6F2]/60">Barbeiro</dt>
                    <dd className="text-right font-bold">{barber.name}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="n62-mono text-[11px] uppercase text-[#F7F6F2]/60">Horário</dt>
                    <dd className="n62-mono text-right font-bold text-[#93B4FF]">
                      {day.label} ({day.shortDate}) · {slot}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 pt-1">
                    <dt className="n62-mono text-[11px] uppercase text-[#F7F6F2]/60">Total</dt>
                    <dd className="n62-display text-3xl leading-none text-[#F7F6F2]">
                      R$ {service.price}
                    </dd>
                  </div>
                </dl>

                <div className="mt-4">
                  <label
                    htmlFor="n62-client-name"
                    className="n62-mono block text-[10px] font-bold uppercase tracking-[0.14em] text-[#F7F6F2]/70"
                  >
                    Seu nome
                  </label>
                  <input
                    id="n62-client-name"
                    type="text"
                    autoComplete="name"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Ex: Gabriel"
                    className="mt-1.5 min-h-12 w-full rounded-2xl border border-[#F7F6F2]/20 bg-[#F7F6F2]/10 px-4 py-2.5 text-sm text-[#F7F6F2] placeholder:text-[#F7F6F2]/40 focus:border-[#93B4FF] focus:outline-none"
                  />
                </div>

                <div className="mt-3.5">
                  <button
                    type="button"
                    onClick={() => setShowMsgPreview((v) => !v)}
                    className="n62-mono cursor-pointer text-[10px] font-bold uppercase tracking-[0.12em] text-[#93B4FF] underline underline-offset-4 hover:text-[#F7F6F2]"
                  >
                    {showMsgPreview ? "Ocultar mensagem pronta" : "Ver mensagem do WhatsApp"}
                  </button>
                  {showMsgPreview && (
                    <pre className="n62-mono mt-2 whitespace-pre-wrap break-words rounded-2xl bg-[#192820] p-3.5 text-[11px] leading-relaxed text-[#E7F5EC]">
                      {bookingText}
                    </pre>
                  )}
                </div>

                <a
                  href={bookingHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="n62-snap n62-mono mt-4 flex min-h-[54px] w-full items-center justify-center gap-2 rounded-full bg-[#1446C8] px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#F7F6F2] hover:brightness-110"
                >
                  <WhatsappLogoIcon className="size-4" weight="fill" />
                  <span>Confirmar horário no WhatsApp</span>
                  <ArrowUpRightIcon className="size-4" weight="bold" />
                </a>
                <p className="n62-mono mt-2.5 text-center text-[10px] text-[#F7F6F2]/65">
                  Pague só na barbearia · Pix, Cartão ou Dinheiro
                </p>
              </div>
            </div>
          </aside>
        </section>

        {/* ====================================================================
            ACT III — CLUBE DA CADEIRA (Popular Monthly Subscription Simulator)
           ==================================================================== */}
        <section
          id="clube"
          className="mt-16 overflow-hidden rounded-[32px] bg-[#1446C8] p-6 text-[#F7F6F2] sm:p-9 md:mt-20"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <span className="n62-mono inline-block rounded-full bg-[#F7F6F2] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#1446C8]">
                Clube da Cadeira · R$ {CLUB_MONTHLY_PRICE}/mês
              </span>
              <h2 className="n62-display mt-3 text-3xl leading-[0.94] sm:text-5xl">
                Corta toda semana? Pague fixo e economize.
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#F7F6F2]/90">
                Corte ilimitado de segunda a quinta com horário marcado, sem fidelidade.
                Simule abaixo quantas vezes você corta por mês:
              </p>

              <div className="mt-5">
                <span className="n62-mono block text-[10px] font-bold uppercase tracking-[0.14em] text-[#F7F6F2]/80">
                  Quantas vezes você corta no mês?
                </span>
                <div className="mt-2.5 grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4].map((n) => {
                    const active = n === cutsPerMonth;
                    return (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setCutsPerMonth(n)}
                        className={`n62-snap n62-mono min-h-12 cursor-pointer rounded-2xl border text-sm font-bold ${
                          active
                            ? "border-[#F7F6F2] bg-[#F7F6F2] text-[#1446C8]"
                            : "border-[#F7F6F2]/30 bg-[#111318]/25 text-[#F7F6F2] hover:bg-[#111318]/45"
                        }`}
                      >
                        {n}x / mês
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="rounded-[26px] bg-[#F7F6F2] p-5 text-[#111318] sm:p-6 lg:col-span-6">
              <div className="grid grid-cols-2 gap-4 border-b border-[#111318]/12 pb-4">
                <div>
                  <span className="n62-mono block text-[10px] font-bold uppercase text-[#111318]/60">
                    Avulso ({cutsPerMonth}× R$ {SINGLE_CUT_PRICE})
                  </span>
                  <span className="n62-display mt-1 block text-3xl text-[#111318]/55 line-through">
                    R$ {avulsoTotal}
                  </span>
                </div>
                <div>
                  <span className="n62-mono block text-[10px] font-bold uppercase text-[#1446C8]">
                    No Clube Mensal
                  </span>
                  <span className="n62-display mt-1 block text-3xl text-[#1446C8]">
                    R$ {CLUB_MONTHLY_PRICE}
                  </span>
                </div>
              </div>

              <div className="mt-4">
                <span className="n62-mono block text-[10px] font-bold uppercase text-[#C9242E]">
                  {clubSavings > 0
                    ? `Você economiza R$ ${clubSavings} por mês`
                    : "Ideal pra quem corta 3x ou 4x no mês"}
                </span>
                <p className="mt-0.5 text-xs text-[#111318]/75">
                  {clubSavings > 0
                    ? `Em um ano são R$ ${clubSavings * 12} no bolso, sempre na régua.`
                    : "Com 3 cortes no mês o clube já sai mais barato que avulso."}
                </p>
              </div>

              <a
                href={clubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="n62-snap n62-mono mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#111318] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#F7F6F2] hover:bg-[#C9242E]"
              >
                <WhatsappLogoIcon className="size-4" weight="fill" />
                <span>Quero entrar pro Clube</span>
                <ArrowUpRightIcon className="size-4" weight="bold" />
              </a>
            </div>
          </div>
        </section>

        {/* ====================================================================
            ACT IV — TIME DA CADEIRA (Photo Cards) + PROVA SOCIAL LOCAL
           ==================================================================== */}
        <section id="barbeiros" className="mt-16 md:mt-20">
          <div className="flex flex-col justify-between gap-3 border-b border-[#111318]/12 pb-5 md:flex-row md:items-end">
            <h2 className="n62-display text-3xl leading-none text-[#111318] sm:text-4xl">
              Quem manda na <span className="text-[#1446C8]">cadeira</span>
            </h2>
            <div className="flex items-center gap-2 text-[#C9242E]">
              <div className="flex items-center gap-0.5" aria-label="Nota 4,9 de 5 estrelas">
                {[0, 1, 2, 3, 4].map((s) => (
                  <StarIcon key={s} className="size-4" weight="fill" />
                ))}
              </div>
              <span className="n62-mono text-xs font-bold text-[#111318]">
                4,9 · 210+ clientes (ilustrativo)
              </span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {BARBERS.slice(1).map((b) => (
              <div
                key={b.id}
                className="n62-photo-card flex flex-col justify-between overflow-hidden rounded-[26px] border border-[#111318]/12 bg-[#FDFDFB]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#111318]">
                  <img
                    src={b.image}
                    alt={`${b.name} — ${b.specialty}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-xl font-extrabold text-[#111318]">{b.name}</h3>
                      <span className="n62-mono text-[10px] font-bold uppercase text-[#1446C8]">
                        {b.experience}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-[#111318]/75">{b.specialty}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => pickBarberAndScroll(b)}
                    className="n62-snap n62-mono mt-5 min-h-11 w-full cursor-pointer rounded-full border border-[#111318] py-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#111318] hover:bg-[#111318] hover:text-[#F7F6F2]"
                  >
                    Agendar com {b.name}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 border-t border-[#111318]/12 pt-7 md:grid-cols-2">
            {BARBER_REVIEWS.map((rev) => (
              <blockquote
                key={rev.id}
                className="rounded-2xl border border-[#111318]/10 bg-[#FDFDFB] p-5"
              >
                <p className="text-sm font-medium leading-relaxed text-[#111318]">
                  “{rev.quote}”
                </p>
                <footer className="n62-mono mt-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#1446C8]">
                  {rev.author} · {rev.detail}
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        {/* ====================================================================
            ACT V — COMO CHEGAR (Mapa Estilizado) + FAQ (<details>)
           ==================================================================== */}
        <section
          id="como-chegar"
          className="mt-14 grid grid-cols-1 gap-10 border-t border-[#111318]/12 pt-12 lg:grid-cols-12"
        >
          <div className="lg:col-span-6">
            <h2 className="n62-display text-3xl leading-none text-[#111318]">
              Como <span className="text-[#1446C8]">chegar</span>
            </h2>
            <p className="mt-2 text-sm text-[#111318]/75">
              Av. Igualdade, Qd. 42, Lt. 08 — Setor Garavelo, Aparecida de Goiânia.
              Estacionamento fácil na porta.
            </p>

            <div className="mt-4 overflow-hidden rounded-[24px] border border-[#111318]/15 bg-[#EAECEF]">
              <svg
                viewBox="0 0 560 240"
                preserveAspectRatio="xMidYMid meet"
                className="h-52 w-full sm:h-60"
                aria-label="Mapa ilustrativo da Navalha 62 na Av. Igualdade, Setor Garavelo"
              >
                <rect width="560" height="240" fill="#ECEBE6" />
                <path d="M0,120 L560,115" stroke="#FFFFFF" strokeWidth="14" />
                <path d="M235,0 L248,240" stroke="#FFFFFF" strokeWidth="12" />
                <path d="M410,0 L402,240" stroke="#FFFFFF" strokeWidth="9" />
                <path d="M90,0 L102,240" stroke="#FFFFFF" strokeWidth="8" opacity="0.7" />

                <text x="48" y="112" fill="#111318" fontSize="10" fontFamily="monospace" opacity="0.65">
                  AV. IGUALDADE
                </text>
                <text x="256" y="42" fill="#111318" fontSize="10" fontFamily="monospace" opacity="0.65">
                  AV. TROPICAL
                </text>

                <circle cx="242" cy="118" r="24" fill="#1446C8" fillOpacity="0.20" />
                <circle cx="242" cy="118" r="9" fill="#C9242E" stroke="#F7F6F2" strokeWidth="3" />
                <rect x="176" y="76" width="132" height="24" rx="12" fill="#111318" />
                <text
                  x="242"
                  y="92"
                  textAnchor="middle"
                  fill="#F7F6F2"
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight="700"
                  letterSpacing="1.2"
                >
                  NAVALHA 62
                </text>
              </svg>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href="https://maps.google.com/?q=Setor+Garavelo+Aparecida+de+Goiania+GO"
                target="_blank"
                rel="noopener noreferrer"
                className="n62-snap n62-mono inline-flex min-h-11 items-center gap-2 rounded-full bg-[#111318] px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F7F6F2] hover:bg-[#1446C8]"
              >
                <MapPinIcon className="size-3.5" weight="bold" />
                <span>Abrir no Google Maps</span>
                <ArrowUpRightIcon className="size-3.5" />
              </a>
              <a
                href="https://waze.com/ul?q=Setor+Garavelo+Aparecida+de+Goiania+GO"
                target="_blank"
                rel="noopener noreferrer"
                className="n62-snap n62-mono inline-flex min-h-11 items-center gap-2 rounded-full border border-[#111318]/25 bg-[#FDFDFB] px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#111318] hover:border-[#111318]"
              >
                <NavigationArrowIcon className="size-3.5" weight="bold" />
                <span>Ir pelo Waze</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="n62-display text-3xl leading-none text-[#111318]">
              Dúvidas <span className="text-[#C9242E]">rápidas</span>
            </h2>
            <div className="mt-5 divide-y divide-[#111318]/15 border-b border-t border-[#111318]/15">
              {BARBER_FAQ.map((item) => (
                <details key={item.id} className="group py-3.5">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-bold text-[#111318]">
                    <span>{item.question}</span>
                    <CaretDownIcon
                      className="size-4 shrink-0 text-[#1446C8] transition-transform duration-200 group-open:rotate-180"
                      weight="bold"
                    />
                  </summary>
                  <p className="mt-2 pr-6 text-sm leading-relaxed text-[#111318]/75">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Honest Demo Footer */}
        <footer className="mt-14 border-t border-[#111318]/12 pt-6 text-xs text-[#111318]/70">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="n62-display text-lg text-[#111318]">
              NAVALHA <span className="text-[#1446C8]">62</span>
            </span>
            <span className="n62-mono text-[10px] font-bold uppercase tracking-[0.12em]">
              Seg a Sáb · 09h às 20h30 · Setor Garavelo
            </span>
          </div>
          <p className="mt-3 text-[11px] text-[#111318]/55">
            Conteúdo demonstrativo — preços, barbeiros, avaliações e horários ilustrativos
            para demonstração de agendamento 24h no WhatsApp.
          </p>
        </footer>
      </main>
    </div>
  );
}
