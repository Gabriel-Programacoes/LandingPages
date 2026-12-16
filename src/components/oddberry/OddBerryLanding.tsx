"use client";

import React, { useEffect, useMemo, useState } from "react";
import MiniHubMenu from "@/components/MiniHubMenu";
import OddBerryMascot from "./OddBerryMascot";

type FlavorId = "morango" | "yuzu" | "cereja";

interface FlavorItem {
  id: FlavorId;
  code: string;
  name: string;
  tagline: string;
  image: string;
  accentBg: string;
  accentFg: string;
  mascotQuip: string;
  notes: string;
  ingredients: string;
  fizz: string;
  acidity: string;
  price: number;
}

const FLAVORS: FlavorItem[] = [
  {
    id: "morango",
    code: "01",
    name: "MORANGO DISCO",
    tagline: "Morango silvestre, hortelã fresca e um toque de pimenta rosa.",
    image: "/assets/oddberry/berry-disco.jpg",
    accentBg: "var(--ob-berry)",
    accentFg: "var(--ob-paper)",
    mascotQuip: "MORANGO DISCO: MEU FAVORITO! GÁS ALTO E ZERO VERGONHA.",
    notes: "Frutado brilhante com final fresquinho de hortelã.",
    ingredients: "Água com gás, morango de verdade, hortelã, limão e pimenta rosa.",
    fizz: "BEM FORTES",
    acidity: "NA MEDIDA",
    price: 16,
  },
  {
    id: "yuzu",
    code: "02",
    name: "YUZU PICANTE",
    tagline: "Cítrico japonês elétrico, gengibre ralado e mel silvestre.",
    image: "/assets/oddberry/yuzu-spice.jpg",
    accentBg: "var(--ob-mustard)",
    accentFg: "var(--ob-ink)",
    mascotQuip: "YUZU PICANTE: ACORDA ATÉ SEGUNDA-FEIRA!",
    notes: "Explosão cítrica com calor gostoso de gengibre fresco.",
    ingredients: "Água com gás, suco de yuzu, gengibre fresco e casca de laranja.",
    fizz: "EXPLOSIVAS",
    acidity: "ACORDA NA HORA",
    price: 17,
  },
  {
    id: "cereja",
    code: "03",
    name: "CEREJA ELÉTRICA",
    tagline: "Cereja azedinha de pomar, hibisco escuro e baunilha de fava.",
    image: "/assets/oddberry/cherry-electric.jpg",
    accentBg: "var(--ob-cobalt)",
    accentFg: "var(--ob-paper)",
    mascotQuip: "CEREJA ELÉTRICA: TEM GOSTO DE TARDE DE VERÃO.",
    notes: "Pouco doce, floral de hibisco e cheirinho nostálgico.",
    ingredients: "Água com gás, cereja de pomar, chá de hibisco e baunilha natural.",
    fizz: "FININHAS & CROCANTES",
    acidity: "DOCE & AZEDINHO",
    price: 18,
  },
];

const CRAFT_TRUTHS = [
  {
    num: "01",
    title: "Fruta torta também entra na receita.",
    text: "Compramos colheitas fora do padrão de supermercado direto de pequenos pomares — sabor mais concentrado, zero desperdício.",
  },
  {
    num: "02",
    title: "Sem xarope de laboratório, sem corante triste.",
    text: "A cor vem da infusão real de hibisco, morango maduro e casca cítrica prensada a frio no mesmo dia do envase.",
  },
  {
    num: "03",
    title: "Gás calibrado para estalar no primeiro gole.",
    text: "Carbonatação artesanal em tanque frio para manter bolhas finas do início ao fim da garrafa de vidro retornável.",
  },
];

/* Hand-drawn Die-Cut Star Sticker SVG */
function DieCutStar({ color = "#F2B705", size = 54 }: { color?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="ob-sticker"
    >
      <path
        d="M32 4L39 23L59 24L43 36L49 56L32 44L15 56L21 36L5 24L25 23L32 4Z"
        fill={color}
        stroke="#FFFFFF"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M32 4L39 23L59 24L43 36L49 56L32 44L15 56L21 36L5 24L25 23L32 4Z"
        fill={color}
        stroke="#1A1412"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function OddBerryLanding() {
  const [activeFlavorId, setActiveFlavorId] = useState<FlavorId>("morango");
  const [boxCounts, setBoxCounts] = useState<Record<FlavorId, number>>({
    morango: 2,
    yuzu: 2,
    cereja: 2,
  });
  const [email, setEmail] = useState("");
  const [postalCode, setPostalCode] = useState<string | null>(null);
  const [buddyLine, setBuddyLine] = useState<string>(FLAVORS[0].mascotQuip);
  const [reactionKey, setReactionKey] = useState(0);
  const [showFloatingBuddy, setShowFloatingBuddy] = useState(false);
  const [buddyDismissed, setBuddyDismissed] = useState(false);

  const activeFlavor =
    FLAVORS.find((f) => f.id === activeFlavorId) ?? FLAVORS[0];

  const triggerBuddy = (line: string) => {
    setBuddyLine(line);
    setReactionKey((k) => k + 1);
  };

  // Show floating companion mascot once user scrolls past hero
  useEffect(() => {
    const onScroll = () => {
      setShowFloatingBuddy(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const totalBottles = useMemo(
    () => boxCounts.morango + boxCounts.yuzu + boxCounts.cereja,
    [boxCounts]
  );

  const totalPrice = useMemo(
    () =>
      FLAVORS.reduce((acc, f) => acc + boxCounts[f.id] * f.price, 0),
    [boxCounts]
  );

  const adjustFlavor = (id: FlavorId, delta: number) => {
    setBoxCounts((prev) => {
      const nextVal = prev[id] + delta;
      if (nextVal < 0) return prev;
      const nextSum = prev.morango + prev.yuzu + prev.cereja + delta;
      if (delta > 0 && nextSum > 6) {
        triggerBuddy("CAIXA CHEIA! TIRE UMA SE QUISER TROCAR.");
        return prev;
      }
      if (nextSum === 6) {
        triggerBuddy("CAIXA COMPLETA! AGORA É SÓ CARIMBAR.");
      } else if (delta > 0) {
        triggerBuddy("BOA ESCOLHA! MAIS UMA PRA GELADEIRA.");
      }
      return { ...prev, [id]: nextVal };
    });
  };

  const addActiveToBox = () => {
    setBoxCounts((prev) => {
      const sum = prev.morango + prev.yuzu + prev.cereja;
      if (sum >= 6) {
        const other = FLAVORS.find((f) => f.id !== activeFlavorId && prev[f.id] > 0);
        if (!other) return prev;
        triggerBuddy(`TROQUEI UMA POR ${activeFlavor.name}!`);
        return {
          ...prev,
          [other.id]: prev[other.id] - 1,
          [activeFlavorId]: prev[activeFlavorId] + 1,
        };
      }
      triggerBuddy(`EBAAA! +1 ${activeFlavor.name} NA CAIXA!`);
      return { ...prev, [activeFlavorId]: prev[activeFlavorId] + 1 };
    });
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    const hash = Math.abs(
      email
        .trim()
        .split("")
        .reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) | 0, 23)
    );
    setPostalCode(`ODD-${String((hash % 8999) + 1000)}`);
    triggerBuddy("PEDIDO CARIMBADO! TÔ INDO PRA SUA CASA!");
    setEmail("");
  };

  // Build visual 6-slot crate representation
  const crateSlots: FlavorItem[] = [];
  FLAVORS.forEach((f) => {
    for (let i = 0; i < boxCounts[f.id]; i++) {
      crateSlots.push(f);
    }
  });

  return (
    <div className="ob-paper-grid relative w-full">
      <MiniHubMenu />

      {/* ====================================================================
          TOP ARTISANAL HEADER (Silkscreen + Courier Prime, zero sans-serif)
         ==================================================================== */}
      <header className="sticky top-0 z-40 border-b-2 border-[var(--ob-ink)] bg-[var(--ob-paper)]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3 md:pl-14 md:pr-8">
          <div className="flex items-center gap-4">
            <span className="ob-pixel text-xl font-bold tracking-tight text-[var(--ob-berry)] uppercase md:text-2xl">
              ODDBERRY
            </span>
            <span className="ob-mono hidden border-l-2 border-[var(--ob-ink)] pl-4 text-xs font-bold uppercase sm:inline">
              REFRIGERANTES ESQUISITAMENTE BONS
            </span>
          </div>

          <nav className="ob-pixel flex items-center gap-2 text-[10px] font-bold uppercase md:gap-4 md:text-xs">
            <a
              href="#sabores"
              className="hidden px-2 py-1 hover:bg-[var(--ob-mustard)] md:inline-block"
            >
              SABORES
            </a>
            <a
              href="#receita"
              className="hidden px-2 py-1 hover:bg-[var(--ob-mustard)] sm:inline-block"
            >
              RECEITA
            </a>
            <a
              href="#caixa"
              className="ob-stamp-btn border-2 border-[var(--ob-ink)] bg-[var(--ob-berry)] px-3 py-1.5 text-[var(--ob-paper)]"
            >
              CAIXA ({totalBottles}/6)
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px]">
        {/* ====================================================================
            SECTION 01 — VINTAGE COLLAGE HERO + GOOGLY-EYED MASCOT
           ==================================================================== */}
        <section className="grid grid-cols-1 border-b-2 border-[var(--ob-ink)] lg:grid-cols-12">
          {/* Left Vintage 35mm Photo with Oversized Pixel Overlay */}
          <div className="relative border-b-2 border-[var(--ob-ink)] p-4 md:pl-14 md:pr-8 md:py-10 lg:col-span-7 lg:border-r-2 lg:border-b-0">
            <div className="relative border-2 border-[var(--ob-ink)] bg-[var(--ob-paper-2)] p-2.5 shadow-[8px_8px_0_#1A1412]">
              {/* Masking tape strips */}
              <div
                aria-hidden="true"
                className="ob-tape pointer-events-none absolute -top-3 left-8 z-20 h-6 w-24 -rotate-3"
              />
              <div
                aria-hidden="true"
                className="ob-tape pointer-events-none absolute -top-3 right-10 z-20 h-6 w-20 rotate-6"
              />

              <div className="relative aspect-[4/3] w-full overflow-hidden border-2 border-[var(--ob-ink)]">
                <img
                  src="/assets/oddberry/berry-disco.jpg"
                  alt="Garrafa artesanal de refrigerante de morango botânico em filme 35mm"
                  className="h-full w-full object-cover"
                />

                {/* Oversized Pixel Display Stamped Directly Over Vintage Photo */}
                <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 border-2 border-[var(--ob-ink)] bg-[var(--ob-paper)] px-3 py-2 shadow-[4px_4px_0_#1A1412] md:inset-x-5 md:bottom-5 md:px-4 md:py-3">
                  <h1 className="ob-pixel text-[clamp(2rem,5.2vw,4.3rem)] leading-[0.9] font-bold tracking-tight text-[var(--ob-berry)] uppercase">
                    ODDBERRY
                  </h1>
                  <p className="ob-serif mt-1 text-xl leading-none font-bold italic md:text-3xl">
                    Estranhamente botânico. Ridiculamente bom.
                  </p>
                </div>
              </div>

              {/* Stop-Motion Wobbling Die-Cut Star Sticker */}
              <div className="ob-wobble-b pointer-events-none absolute -right-5 -bottom-5 z-30">
                <DieCutStar color="#F2B705" size={62} />
              </div>
            </div>
          </div>

          {/* Right Googly-Eyed Mascot & Craft Manifesto */}
          <div className="flex flex-col items-center justify-between gap-8 px-4 py-10 text-center md:px-10 md:py-12 lg:col-span-5">
            <OddBerryMascot
              flavorReaction={buddyLine}
              reactionKey={reactionKey}
            />

            <div className="max-w-md space-y-5">
              <p className="ob-serif text-2xl leading-snug font-bold md:text-3xl">
                Refrigerantes artesanais de frutas fora de contexto, feitos em
                pequenos lotes com{" "}
                <span className="italic text-[var(--ob-cobalt)]">
                  gás alto e zero xarope industrial.
                </span>
              </p>

              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href="#sabores"
                  className="ob-stamp-btn ob-pixel border-2 border-[var(--ob-ink)] bg-[var(--ob-cobalt)] px-5 py-3 text-xs font-bold text-[var(--ob-paper)] uppercase"
                >
                  PROVOCAR OS SABORES ↓
                </a>
                <a
                  href="#caixa"
                  className="ob-stamp-btn ob-pixel border-2 border-[var(--ob-ink)] bg-[var(--ob-mustard)] px-4 py-3 text-xs font-bold text-[var(--ob-ink)] uppercase"
                >
                  MONTAR CAIXA
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 02 — STOP-MOTION FLAVOR MIXER (Signature Interaction)
           ==================================================================== */}
        <section
          id="sabores"
          className="border-b-2 border-[var(--ob-ink)] px-4 py-12 md:pl-14 md:pr-8 md:py-16"
        >
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="ob-pixel text-3xl leading-none font-bold uppercase md:text-5xl">
                MIXADOR DE SABORES
              </h2>
              <p className="ob-serif mt-2 text-2xl font-bold italic">
                Troque o sabor para virar a página do caderno de receitas.
              </p>
            </div>

            {/* 3 Mechanical Stop-Motion Flavor Tabs */}
            <div className="flex flex-wrap gap-2">
              {FLAVORS.map((f) => {
                const active = f.id === activeFlavorId;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      setActiveFlavorId(f.id);
                      triggerBuddy(f.mascotQuip);
                    }}
                    className={`ob-stamp-btn ob-pixel cursor-pointer border-2 border-[var(--ob-ink)] px-3.5 py-2.5 text-[10px] font-bold uppercase md:text-xs ${
                      active
                        ? "bg-[var(--ob-ink)] text-[var(--ob-mustard)]"
                        : "bg-[var(--ob-paper)] text-[var(--ob-ink)]"
                    }`}
                  >
                    {f.code} {f.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            key={activeFlavor.id}
            className="ob-flipbook grid grid-cols-1 gap-8 border-2 border-[var(--ob-ink)] bg-[var(--ob-paper)] p-5 shadow-[8px_8px_0_#1A1412] md:p-8 lg:grid-cols-12"
          >
            {/* Vintage 35mm Product Photo */}
            <div className="relative lg:col-span-5">
              <div className="relative aspect-[3/4] w-full overflow-hidden border-2 border-[var(--ob-ink)]">
                <img
                  src={activeFlavor.image}
                  alt={activeFlavor.name}
                  className="h-full w-full object-cover"
                />
                <span
                  className="ob-pixel absolute top-3 left-3 border-2 border-[var(--ob-ink)] px-2.5 py-1 text-[10px] font-bold uppercase shadow-[3px_3px_0_#1A1412]"
                  style={{
                    backgroundColor: activeFlavor.accentBg,
                    color: activeFlavor.accentFg,
                  }}
                >
                  № {activeFlavor.code} · 350ML
                </span>
              </div>

              <div className="ob-wobble-a pointer-events-none absolute -bottom-4 -left-4 z-20">
                <DieCutStar color="#1E4FD6" size={50} />
              </div>
            </div>

            {/* Botanical Recipe Ledger */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-7">
              <div>
                <h3 className="ob-pixel text-3xl leading-tight font-bold uppercase md:text-5xl">
                  {activeFlavor.name}
                </h3>
                <p className="ob-serif mt-2 text-2xl leading-snug font-bold italic md:text-3xl">
                  {activeFlavor.tagline}
                </p>

                <dl className="ob-mono mt-6 divide-y-2 divide-dashed divide-[var(--ob-ink)] border-y-2 border-[var(--ob-ink)] text-xs md:text-sm">
                  <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
                    <dt className="font-bold uppercase">NOTAS DE PROVA</dt>
                    <dd className="sm:text-right">{activeFlavor.notes}</dd>
                  </div>
                  <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
                    <dt className="font-bold uppercase">INGREDIENTES</dt>
                    <dd className="max-w-md sm:text-right">
                      {activeFlavor.ingredients}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="font-bold uppercase">BORBULHAS</dt>
                    <dd className="font-bold">{activeFlavor.fizz}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="font-bold uppercase">TOQUE AZEDINHO</dt>
                    <dd className="font-bold">{activeFlavor.acidity}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="font-bold uppercase">CADA GARRAFA</dt>
                    <dd className="ob-pixel text-xl font-bold text-[var(--ob-berry)]">
                      R$ {activeFlavor.price},00
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={addActiveToBox}
                  className="ob-stamp-btn ob-pixel cursor-pointer border-2 border-[var(--ob-ink)] bg-[var(--ob-berry)] px-5 py-3.5 text-xs font-bold text-[var(--ob-paper)] uppercase"
                >
                  + COLOCAR NA CAIXA ({boxCounts[activeFlavor.id]} NO PACK)
                </button>
                <a
                  href="#caixa"
                  className="ob-pixel border-2 border-[var(--ob-ink)] px-4 py-3.5 text-xs font-bold uppercase hover:bg-[var(--ob-mustard)]"
                >
                  IR PARA CAIXA →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 03 — PICNIC MANIFESTO (Wide 35mm Photo + Asymmetric Truths)
           ==================================================================== */}
        <section
          id="receita"
          className="border-b-2 border-[var(--ob-ink)] px-4 py-12 md:pl-14 md:pr-8 md:py-16"
        >
          <div className="relative overflow-hidden border-2 border-[var(--ob-ink)] shadow-[8px_8px_0_#1A1412]">
            <div className="aspect-[16/9] w-full md:aspect-[21/9]">
              <img
                src="/assets/oddberry/editorial-picnic.jpg"
                alt="Mesa de piquenique excêntrica ao sol com jarras cerâmicas e garrafas OddBerry"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="border-t-2 border-[var(--ob-ink)] bg-[var(--ob-cobalt)] px-5 py-4 text-[var(--ob-paper)] md:flex md:items-center md:justify-between">
              <p className="ob-pixel text-sm font-bold uppercase md:text-lg">
                FEITO EM COZINHA BOTÂNICA · NUNCA EM FÁBRICA CINZA
              </p>
              <span className="ob-serif text-xl font-bold italic">
                sol da tarde · fruta de verdade · zero pressa
              </span>
            </div>
          </div>

          <div className="mt-8 divide-y-2 divide-[var(--ob-ink)] border-y-2 border-[var(--ob-ink)] bg-[var(--ob-paper)]">
            {CRAFT_TRUTHS.map((item) => (
              <div
                key={item.num}
                className="grid grid-cols-1 gap-3 px-4 py-6 md:grid-cols-[90px_1fr_1.1fr] md:items-baseline md:px-6"
              >
                <span className="ob-pixel text-2xl font-bold text-[var(--ob-berry)]">
                  #{item.num}
                </span>
                <h3 className="ob-serif text-2xl leading-tight font-bold italic md:text-3xl">
                  {item.title}
                </h3>
                <p className="ob-mono text-xs leading-relaxed md:text-sm">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ====================================================================
            SECTION 04 — 6-PACK CRAFT BOX BUILDER & POSTAL STAMP RESERVATION
           ==================================================================== */}
        <section
          id="caixa"
          className="px-4 py-12 md:pl-14 md:pr-8 md:py-16"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Pack Builder */}
            <div className="border-2 border-[var(--ob-ink)] bg-[var(--ob-paper)] p-5 shadow-[8px_8px_0_#1A1412] md:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-[var(--ob-ink)] pb-4">
                <h2 className="ob-pixel text-2xl font-bold uppercase md:text-4xl">
                  MONTE SUA CAIXA (6)
                </h2>
                <span className="ob-pixel text-lg font-bold text-[var(--ob-cobalt)]">
                  R$ {totalPrice},00
                </span>
              </div>

              {/* 6 Physical Crate Slots */}
              <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-6">
                {Array.from({ length: 6 }).map((_, idx) => {
                  const slot = crateSlots[idx];
                  return (
                    <div
                      key={idx}
                      className="flex h-20 flex-col items-center justify-center border-2 border-[var(--ob-ink)] p-1 text-center"
                      style={{
                        backgroundColor: slot
                          ? slot.accentBg
                          : "var(--ob-paper-2)",
                        color: slot ? slot.accentFg : "var(--ob-ink)",
                      }}
                    >
                      <span className="ob-pixel text-[9px] font-bold uppercase">
                        {slot ? slot.name.split(" ")[0] : "VAZIO"}
                      </span>
                      <span className="ob-mono text-[10px] font-bold">
                        {slot ? "350ML" : `0${idx + 1}`}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Per-flavor Stepper Controls */}
              <div className="mt-6 divide-y-2 divide-[var(--ob-ink)] border-y-2 border-[var(--ob-ink)]">
                {FLAVORS.map((f) => (
                  <div
                    key={f.id}
                    className="flex items-center justify-between gap-4 py-3"
                  >
                    <div>
                      <span className="ob-pixel block text-xs font-bold uppercase">
                        {f.name}
                      </span>
                      <span className="ob-mono text-xs">R$ {f.price},00</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => adjustFlavor(f.id, -1)}
                        aria-label={`Remover 1 ${f.name}`}
                        className="ob-pixel h-9 w-9 cursor-pointer border-2 border-[var(--ob-ink)] bg-[var(--ob-paper-2)] text-sm font-bold hover:bg-[var(--ob-mustard)]"
                      >
                        -
                      </button>
                      <span className="ob-pixel w-6 text-center text-sm font-bold tabular-nums">
                        {boxCounts[f.id]}
                      </span>
                      <button
                        type="button"
                        onClick={() => adjustFlavor(f.id, 1)}
                        aria-label={`Adicionar 1 ${f.name}`}
                        className="ob-pixel h-9 w-9 cursor-pointer border-2 border-[var(--ob-ink)] bg-[var(--ob-mustard)] text-sm font-bold hover:bg-[var(--ob-berry)] hover:text-[var(--ob-paper)]"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Postal Stamp Checkout Card */}
            <div className="flex flex-col justify-between border-2 border-[var(--ob-ink)] bg-[var(--ob-mustard)] p-5 shadow-[8px_8px_0_#1A1412] md:p-8 lg:col-span-5">
              <div>
                <h3 className="ob-serif text-3xl leading-tight font-bold italic md:text-4xl">
                  Envio gelado direto do lote da semana.
                </h3>
                <p className="ob-mono mt-3 text-xs leading-relaxed font-bold md:text-sm">
                  Caixa atual: {boxCounts.morango} Morango Disco,{" "}
                  {boxCounts.yuzu} Yuzu Picante e {boxCounts.cereja} Cereja
                  Elétrica ({totalBottles}/6 garrafas).
                </p>
              </div>

              {postalCode ? (
                <div className="mt-6 border-2 border-[var(--ob-ink)] bg-[var(--ob-paper)] p-5">
                  <span className="ob-pixel block text-[10px] font-bold text-[var(--ob-cobalt)] uppercase">
                    SELO POSTAL RESERVADO
                  </span>
                  <p className="ob-pixel mt-1 text-2xl font-bold">
                    #{postalCode}
                  </p>
                  <button
                    type="button"
                    onClick={() => setPostalCode(null)}
                    className="ob-pixel mt-4 cursor-pointer border-2 border-[var(--ob-ink)] px-3 py-1.5 text-[10px] font-bold uppercase hover:bg-[var(--ob-mustard)]"
                  >
                    MONTAR OUTRA CAIXA
                  </button>
                </div>
              ) : (
                <form onSubmit={handleOrderSubmit} className="mt-6 space-y-3">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="SEU@EMAIL.COM"
                    aria-label="Seu e-mail para reservar a caixa OddBerry"
                    className="ob-mono w-full border-2 border-[var(--ob-ink)] bg-[var(--ob-paper)] px-3.5 py-3 text-xs font-bold uppercase"
                  />
                  <button
                    type="submit"
                    className="ob-stamp-btn ob-pixel w-full cursor-pointer border-2 border-[var(--ob-ink)] bg-[var(--ob-ink)] py-3.5 text-xs font-bold text-[var(--ob-mustard)] uppercase hover:bg-[var(--ob-berry)] hover:text-[var(--ob-paper)]"
                  >
                    CARIMBAR PEDIDO (R$ {totalPrice},00) →
                  </button>
                </form>
              )}
            </div>
          </div>

          <footer className="ob-mono mt-12 flex flex-wrap items-center justify-between gap-4 border-t-2 border-[var(--ob-ink)] pt-5 text-xs font-bold uppercase">
            <span>ODDBERRY · BEBIDAS BOTÂNICAS ESTRANHAMENTE BOAS</span>
            <span>MORANGO DISCO · YUZU PICANTE · CEREJA ELÉTRICA</span>
          </footer>
        </section>
      </main>

      {/* Floating Companion Mascot — stays with the user across the whole journey */}
      {showFloatingBuddy && !buddyDismissed && (
        <div className="fixed right-4 bottom-4 z-50 md:right-6 md:bottom-6">
          <OddBerryMascot
            compact
            flavorReaction={buddyLine}
            reactionKey={reactionKey}
            onDismiss={() => setBuddyDismissed(true)}
          />
        </div>
      )}
    </div>
  );
}
