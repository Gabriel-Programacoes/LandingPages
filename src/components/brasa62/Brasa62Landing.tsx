"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  CheckIcon,
  ClockIcon,
  MapPinIcon,
  MinusIcon,
  PlusIcon,
  QrCodeIcon,
  ReceiptIcon,
  ShoppingBagIcon,
  StorefrontIcon,
  TrashIcon,
  WhatsappLogoIcon,
  XIcon,
} from "@phosphor-icons/react";
import MiniHubMenu from "@/components/MiniHubMenu";
import {
  BAIRROS_APARECIDA,
  BURGER_EXTRAS,
  BURGER_SIZES,
  CATEGORIES,
  DEMO_WHATSAPP_NUMBER,
  MENU_ITEMS,
  buildWhatsAppOrderText,
  formatBRL,
  getBairroFee,
  type BurgerSizeOption,
  type CartItem,
  type ExtraOption,
  type MenuCategoryId,
  type MenuItem,
  type OrderCheckoutData,
} from "./menuData";

/* Crisp deterministic QR code matrix SVG for table cardápio demo */
function TableQrSvg() {
  const pattern = [
    "111111101010011111111",
    "100000100101001000001",
    "101110101110101011101",
    "101110100011001011101",
    "101110101000101011101",
    "100000100110001000001",
    "111111101010101111111",
    "000000001101000000000",
    "101101110010110101101",
    "010010011101001010010",
    "110111001011101101110",
    "001000110100010010001",
    "101110101101101011101",
    "000000001010010000100",
    "111111100101101011011",
    "100000101010010100101",
    "101110101101101110110",
    "101110100010110001001",
    "101110101101001011101",
    "100000100110100100010",
    "111111101001011011101",
  ];

  return (
    <svg
      viewBox="0 0 21 21"
      className="h-44 w-44 rounded-lg bg-[#F3EAD8] p-2.5"
      shapeRendering="crispEdges"
      aria-label="QR Code do cardápio digital da mesa"
    >
      {pattern.map((row, y) =>
        row.split("").map((cell, x) =>
          cell === "1" ? (
            <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="#161311" />
          ) : null
        )
      )}
    </svg>
  );
}

const INITIAL_CART: CartItem[] = [
  {
    uid: "smash-62-duplo-duplo-bacon",
    item: MENU_ITEMS[0],
    size: BURGER_SIZES[1],
    extras: [BURGER_EXTRAS[0]],
    note: "Ponto bem passado",
    qty: 1,
    unitPrice: MENU_ITEMS[0].price + BURGER_SIZES[1].priceDelta + BURGER_EXTRAS[0].price,
  },
];

export default function Brasa62Landing() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>("smash");
  const [cart, setCart] = useState<CartItem[]>(INITIAL_CART);
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [selectedSize, setSelectedSize] = useState<BurgerSizeOption>(BURGER_SIZES[1]);
  const [selectedExtras, setSelectedExtras] = useState<ExtraOption[]>([]);
  const [itemNote, setItemNote] = useState("");

  const [mobileComandaOpen, setMobileComandaOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [showPreviewMsg, setShowPreviewMsg] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);

  const [checkout, setCheckout] = useState<OrderCheckoutData>({
    customerName: "",
    mode: "entrega",
    bairro: BAIRROS_APARECIDA[0].name,
    address: "",
    complement: "",
    payment: "pix",
    changeFor: "",
  });

  // Lock background page scroll whenever any modal or mobile drawer is open
  const anyOverlayOpen = Boolean(customizingItem || mobileComandaOpen || qrOpen);
  useEffect(() => {
    if (!anyOverlayOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [anyOverlayOpen]);

  const filteredItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const itemCount = useMemo(() => cart.reduce((acc, c) => acc + c.qty, 0), [cart]);
  const subtotal = useMemo(() => cart.reduce((acc, c) => acc + c.unitPrice * c.qty, 0), [cart]);
  const bairroFee = useMemo(
    () => (checkout.mode === "entrega" ? getBairroFee(checkout.bairro) : 0),
    [checkout.mode, checkout.bairro]
  );
  const numericFee = cart.length > 0 && typeof bairroFee === "number" ? bairroFee : 0;
  const total = subtotal + numericFee;

  const whatsappText = useMemo(
    () => buildWhatsAppOrderText(cart, checkout),
    [cart, checkout]
  );

  const whatsappHref = useMemo(
    () => `https://wa.me/${DEMO_WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`,
    [whatsappText]
  );

  const openCustomizer = (item: MenuItem) => {
    setCustomizingItem(item);
    setSelectedSize(BURGER_SIZES[1]); // default Duplo 200g
    setSelectedExtras([]);
    setItemNote("");
  };

  const quickAddItem = (item: MenuItem) => {
    const uid = `${item.id}-default`;
    setCart((prev) => {
      const existing = prev.find((c) => c.uid === uid);
      if (existing) {
        return prev.map((c) => (c.uid === uid ? { ...c, qty: c.qty + 1 } : c));
      }
      return [
        ...prev,
        {
          uid,
          item,
          extras: [],
          note: "",
          qty: 1,
          unitPrice: item.price,
        },
      ];
    });
  };

  const confirmCustomItem = () => {
    if (!customizingItem) return;
    const extrasSum = selectedExtras.reduce((acc, e) => acc + e.price, 0);
    const unitPrice = customizingItem.price + selectedSize.priceDelta + extrasSum;
    const extrasKey = selectedExtras.map((e) => e.id).sort().join("-");
    const uid = `${customizingItem.id}-${selectedSize.id}-${extrasKey}-${itemNote.trim()}`;

    setCart((prev) => {
      const existing = prev.find((c) => c.uid === uid);
      if (existing) {
        return prev.map((c) => (c.uid === uid ? { ...c, qty: c.qty + 1 } : c));
      }
      return [
        ...prev,
        {
          uid,
          item: customizingItem,
          size: selectedSize,
          extras: selectedExtras,
          note: itemNote.trim(),
          qty: 1,
          unitPrice,
        },
      ];
    });
    setCustomizingItem(null);
  };

  const updateQty = (uid: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.uid === uid ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const toggleExtra = (extra: ExtraOption) => {
    setSelectedExtras((prev) =>
      prev.some((e) => e.id === extra.id)
        ? prev.filter((e) => e.id !== extra.id)
        : [...prev, extra]
    );
  };

  const copyWhatsAppPreview = async () => {
    try {
      await navigator.clipboard.writeText(whatsappText);
      setCopiedMsg(true);
      setTimeout(() => setCopiedMsg(false), 1800);
    } catch {
      // clipboard blocked
    }
  };

  /* Reusable Thermal Comanda Panel (Desktop sticky + Mobile slide-up drawer) */
  const renderThermalComanda = (isMobileDrawer = false) => (
    <div className="w-full">
      <div className="b62-sawtooth-top" aria-hidden="true" />
      <div className="b62-receipt px-5 py-5">
        {/* Receipt Header */}
        <div className="flex items-start justify-between border-b border-dashed border-[#161311]/30 pb-3.5">
          <div>
            <div className="b62-mono flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#B32514]">
              <ReceiptIcon className="size-4" weight="bold" />
              <span>COMANDA #062</span>
            </div>
            <p className="b62-display mt-0.5 text-xl font-black leading-none text-[#161311]">
              Brasa 62 · Chapa Direta
            </p>
          </div>
          {isMobileDrawer ? (
            <button
              type="button"
              onClick={() => setMobileComandaOpen(false)}
              aria-label="Fechar comanda"
              className="b62-btn flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[#161311]/25 bg-[#161311]/5 text-[#161311]"
            >
              <XIcon className="size-4" weight="bold" />
            </button>
          ) : (
            <span className="b62-mono bg-[#161311] px-2 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#E59E1F]">
              PEDIDO DIRETO
            </span>
          )}
        </div>

        {/* Cart Lines */}
        {cart.length === 0 ? (
          <div className="border-b border-dashed border-[#161311]/25 py-8 text-center">
            <ShoppingBagIcon className="mx-auto size-7 text-[#161311]/40" />
            <p className="b62-mono mt-2 text-xs font-bold uppercase tracking-[0.12em] text-[#161311]/70">
              Comanda vazia
            </p>
            <p className="mt-1 text-xs text-[#161311]/65">
              Escolha um smash ao lado para montar seu pedido.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-dashed divide-[#161311]/20 border-b border-dashed border-[#161311]/30 py-2">
            {cart.map((c) => (
              <li key={c.uid} className="b62-print-line py-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-extrabold leading-snug text-[#161311]">
                      {c.item.name}
                      {c.size && (
                        <span className="b62-mono ml-1.5 text-[11px] font-bold text-[#B32514]">
                          [{c.size.label} {c.size.weight}]
                        </span>
                      )}
                    </p>
                    {c.extras.length > 0 && (
                      <p className="b62-mono mt-0.5 text-[11px] text-[#161311]/75">
                        + {c.extras.map((e) => e.label).join(", ")}
                      </p>
                    )}
                    {c.note && (
                      <p className="mt-0.5 text-[11px] italic text-[#161311]/70">
                        Obs: {c.note}
                      </p>
                    )}
                  </div>
                  <span className="b62-mono shrink-0 text-sm font-bold text-[#161311]">
                    {formatBRL(c.unitPrice * c.qty)}
                  </span>
                </div>

                <div className="mt-2 flex items-center justify-between">
                  <div className="inline-flex items-center border border-[#161311]/25 bg-[#161311]/[0.04]">
                    <button
                      type="button"
                      onClick={() => updateQty(c.uid, -1)}
                      aria-label={`Remover 1 ${c.item.name}`}
                      className="flex h-7 w-7 cursor-pointer items-center justify-center text-[#161311] hover:bg-[#161311]/10"
                    >
                      {c.qty === 1 ? (
                        <TrashIcon className="size-3.5 text-[#B32514]" />
                      ) : (
                        <MinusIcon className="size-3.5" />
                      )}
                    </button>
                    <span className="b62-mono w-7 text-center text-xs font-bold text-[#161311]">
                      {c.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQty(c.uid, 1)}
                      aria-label={`Adicionar 1 ${c.item.name}`}
                      className="flex h-7 w-7 cursor-pointer items-center justify-center text-[#161311] hover:bg-[#161311]/10"
                    >
                      <PlusIcon className="size-3.5" />
                    </button>
                  </div>
                  <span className="b62-mono text-[10px] text-[#161311]/60">
                    {formatBRL(c.unitPrice)} un.
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}

        {/* Delivery vs Pickup Switch */}
        <div className="mt-4">
          <div className="grid grid-cols-2 border border-[#161311]/30 bg-[#161311]/[0.05] p-0.5">
            <button
              type="button"
              onClick={() => setCheckout((prev) => ({ ...prev, mode: "entrega" }))}
              className={`b62-mono flex cursor-pointer items-center justify-center gap-1.5 py-2 text-[11px] font-bold uppercase transition ${
                checkout.mode === "entrega"
                  ? "bg-[#161311] text-[#F3EAD8]"
                  : "text-[#161311]/75 hover:text-[#161311]"
              }`}
            >
              <MapPinIcon className="size-3.5" weight="bold" />
              <span>Entrega</span>
            </button>
            <button
              type="button"
              onClick={() => setCheckout((prev) => ({ ...prev, mode: "retirada" }))}
              className={`b62-mono flex cursor-pointer items-center justify-center gap-1.5 py-2 text-[11px] font-bold uppercase transition ${
                checkout.mode === "retirada"
                  ? "bg-[#161311] text-[#F3EAD8]"
                  : "text-[#161311]/75 hover:text-[#161311]"
              }`}
            >
              <StorefrontIcon className="size-3.5" weight="bold" />
              <span>Retirada</span>
            </button>
          </div>
        </div>

        {/* Customer & Address Fields */}
        <div className="mt-3.5 space-y-2.5">
          <input
            type="text"
            value={checkout.customerName}
            onChange={(e) => setCheckout((p) => ({ ...p, customerName: e.target.value }))}
            placeholder="Seu nome (ex: Lucas)"
            className="w-full border border-[#161311]/25 bg-white/70 px-3 py-2 text-xs font-medium text-[#161311] placeholder:text-[#161311]/45 focus:border-[#B32514] focus:outline-none"
          />

          {checkout.mode === "entrega" ? (
            <>
              <select
                value={checkout.bairro}
                onChange={(e) => setCheckout((p) => ({ ...p, bairro: e.target.value }))}
                aria-label="Selecione o bairro"
                className="w-full border border-[#161311]/25 bg-white/70 px-3 py-2 text-xs font-semibold text-[#161311] focus:border-[#B32514] focus:outline-none"
              >
                {BAIRROS_APARECIDA.map((b) => (
                  <option key={b.name} value={b.name}>
                    {b.name} —{" "}
                    {b.fee === 0
                      ? "Entrega grátis"
                      : b.fee === null
                        ? "Taxa a combinar"
                        : formatBRL(b.fee)}
                  </option>
                ))}
              </select>
              <div className="grid grid-cols-5 gap-2">
                <input
                  type="text"
                  value={checkout.address}
                  onChange={(e) => setCheckout((p) => ({ ...p, address: e.target.value }))}
                  placeholder="Rua, Qd, Lt e nº"
                  className="col-span-3 border border-[#161311]/25 bg-white/70 px-3 py-2 text-xs font-medium text-[#161311] placeholder:text-[#161311]/45 focus:border-[#B32514] focus:outline-none"
                />
                <input
                  type="text"
                  value={checkout.complement}
                  onChange={(e) => setCheckout((p) => ({ ...p, complement: e.target.value }))}
                  placeholder="Apto / Ref."
                  className="col-span-2 border border-[#161311]/25 bg-white/70 px-3 py-2 text-xs font-medium text-[#161311] placeholder:text-[#161311]/45 focus:border-[#B32514] focus:outline-none"
                />
              </div>
            </>
          ) : (
            <p className="b62-mono border border-dashed border-[#161311]/30 bg-[#161311]/[0.04] px-3 py-2 text-[11px] font-semibold text-[#161311]">
              Retirada em ~20 min · Av. Igualdade, Setor Garavelo
            </p>
          )}

          {/* Payment Selector */}
          <div className="pt-1">
            <span className="b62-mono block text-[10px] font-bold uppercase tracking-[0.14em] text-[#161311]/70">
              Forma de pagamento
            </span>
            <div className="mt-1.5 grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: "pix", label: "Pix" },
                  { id: "cartao", label: "Cartão" },
                  { id: "dinheiro", label: "Dinheiro" },
                ] as const
              ).map((pay) => (
                <button
                  key={pay.id}
                  type="button"
                  onClick={() => setCheckout((p) => ({ ...p, payment: pay.id }))}
                  className={`b62-mono cursor-pointer border py-1.5 text-[11px] font-bold uppercase transition ${
                    checkout.payment === pay.id
                      ? "border-[#161311] bg-[#161311] text-[#E59E1F]"
                      : "border-[#161311]/25 bg-white/50 text-[#161311] hover:border-[#161311]"
                  }`}
                >
                  {pay.label}
                </button>
              ))}
            </div>
            {checkout.payment === "dinheiro" && (
              <input
                type="text"
                value={checkout.changeFor}
                onChange={(e) => setCheckout((p) => ({ ...p, changeFor: e.target.value }))}
                placeholder="Troco para quanto? (ex: 100)"
                className="mt-2 w-full border border-[#161311]/25 bg-white/70 px-3 py-2 text-xs font-medium text-[#161311] placeholder:text-[#161311]/45 focus:border-[#B32514] focus:outline-none"
              />
            )}
          </div>
        </div>

        {/* Totals */}
        <div className="mt-4 space-y-1.5 border-t border-dashed border-[#161311]/30 pt-3.5">
          <div className="b62-mono flex justify-between text-xs text-[#161311]/80">
            <span>SUBTOTAL</span>
            <span>{formatBRL(subtotal)}</span>
          </div>
          <div className="b62-mono flex justify-between text-xs text-[#161311]/80">
            <span>{checkout.mode === "entrega" ? "ENTREGA" : "RETIRADA"}</span>
            <span>
              {checkout.mode === "retirada" || bairroFee === 0
                ? "GRÁTIS"
                : bairroFee === null
                  ? "A COMBINAR"
                  : formatBRL(bairroFee)}
            </span>
          </div>
          <div className="b62-mono flex items-baseline justify-between border-t border-[#161311]/20 pt-2 text-lg font-black text-[#161311]">
            <span>TOTAL</span>
            <span>
              {formatBRL(total)}
              {checkout.mode === "entrega" && bairroFee === null && (
                <span className="ml-1 text-[10px] font-bold text-[#B32514]">+ entrega</span>
              )}
            </span>
          </div>
        </div>

        {/* Live WhatsApp Message Preview */}
        {cart.length > 0 && (
          <div className="mt-4">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setShowPreviewMsg((v) => !v)}
                className="b62-mono cursor-pointer text-[10px] font-bold uppercase tracking-[0.12em] text-[#161311]/75 underline underline-offset-2 hover:text-[#161311]"
              >
                {showPreviewMsg ? "Ocultar prévia do WhatsApp" : "Ver prévia do WhatsApp"}
              </button>
              <button
                type="button"
                onClick={copyWhatsAppPreview}
                className="b62-mono cursor-pointer text-[10px] font-bold uppercase text-[#B32514] hover:underline"
              >
                {copiedMsg ? "Copiado!" : "Copiar texto"}
              </button>
            </div>
            {showPreviewMsg && (
              <pre className="b62-mono mt-2 whitespace-pre-wrap break-words rounded-md bg-[#11261D] p-3.5 text-[11px] leading-relaxed text-[#E7F5EC]">
                {whatsappText}
              </pre>
            )}
          </div>
        )}

        {/* Primary WhatsApp Handoff CTA */}
        <a
          href={cart.length > 0 ? whatsappHref : "#cardapio"}
          target={cart.length > 0 ? "_blank" : undefined}
          rel={cart.length > 0 ? "noopener noreferrer" : undefined}
          onClick={(e) => {
            if (cart.length === 0) e.preventDefault();
          }}
          className={`b62-btn b62-mono mt-4 flex w-full items-center justify-center gap-2 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] transition ${
            cart.length > 0
              ? "bg-[#B32514] text-[#F3EAD8] hover:brightness-110"
              : "cursor-not-allowed bg-[#161311]/20 text-[#161311]/50"
          }`}
        >
          <WhatsappLogoIcon className="size-4" weight="fill" />
          <span>Enviar pedido no WhatsApp</span>
        </a>
      </div>
      <div className="b62-sawtooth-bottom" aria-hidden="true" />
    </div>
  );

  return (
    <div className="b62-root b62-griddle-bg relative min-h-[100dvh] w-full pb-24 lg:pb-14">
      <MiniHubMenu />

      {/* ====================================================================
          TOP OPERATIONAL STRIP (Zero bullets, zero navbar fluff)
         ==================================================================== */}
      <header className="border-b border-[#F3EAD8]/15 bg-[#161311]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-3 px-4 py-3 md:pl-16 md:pr-8">
          <div className="flex items-center gap-4">
            <span className="b62-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#86EFAC]">
              ABERTO AGORA · 18H–23H30
            </span>
            <span className="b62-mono hidden text-[11px] uppercase tracking-[0.14em] text-[#F3EAD8]/60 sm:inline">
              SETOR GARAVELO · APARECIDA DE GOIÂNIA
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="b62-mono hidden items-center gap-1.5 text-[11px] text-[#E59E1F] md:inline-flex">
              <ClockIcon className="size-3.5" weight="bold" />
              <span>ENTREGA 30–40 MIN</span>
            </span>
            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="b62-btn b62-mono inline-flex cursor-pointer items-center gap-1.5 border border-[#F3EAD8]/25 bg-[#211C19] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F3EAD8] transition hover:border-[#E59E1F] hover:text-[#E59E1F]"
            >
              <QrCodeIcon className="size-3.5" weight="bold" />
              <span>QR da Mesa</span>
            </button>
          </div>
        </div>
      </header>

      {/* ====================================================================
          MAIN ASYMMETRIC COUNTER: LEFT STOREFRONT + MENU | RIGHT COMANDA
         ==================================================================== */}
      <main className="mx-auto grid max-w-[1360px] grid-cols-1 gap-8 px-4 pt-6 md:pl-16 md:pr-8 lg:grid-cols-[minmax(0,1fr)_390px] lg:items-start lg:pt-7">
        {/* LEFT COLUMN — FULL-BLEED STOREFRONT BANNER + LIVE MENU */}
        <div>
          {/* Storefront Griddle Banner (Zero split-hero cliché, zero eyebrow, zero duplicate card) */}
          <section className="relative overflow-hidden border border-[#F3EAD8]/18 bg-[#211C19]">
            <div className="relative h-56 w-full sm:h-64 md:h-72">
              <img
                src="/assets/brasa62/bacon-brasa.jpg"
                alt="Smash burger artesanal na chapa quente da Brasa 62"
                className="h-full w-full object-cover object-center brightness-[0.58]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#161311] via-[#161311]/55 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-5 sm:p-7">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <h1 className="b62-display text-[clamp(2.3rem,5vw,3.9rem)] font-black leading-[0.94] tracking-[-0.02em] text-[#F3EAD8]">
                      Brasa 62
                    </h1>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#F3EAD8]/90 sm:text-base">
                      Smash prensado na hora com preço de balcão — monte o pedido e envie
                      direto no WhatsApp, sem cadastro.
                    </p>
                  </div>
                  <div className="b62-mono border-l-2 border-[#E59E1F] pl-3 text-[11px] uppercase leading-snug text-[#F3EAD8]/85">
                    <span className="block font-bold text-[#E59E1F]">Taxa por bairro</span>
                    <span>Garavelo grátis · demais sob regra</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Sticky Category Navigation */}
          <nav
            id="cardapio"
            aria-label="Categorias do cardápio"
            className="sticky top-0 z-20 -mx-4 mt-5 overflow-x-auto border-b border-[#F3EAD8]/15 bg-[#161311]/95 px-4 py-2.5 backdrop-blur-md md:mx-0 md:px-0"
          >
            <div className="flex min-w-max items-center gap-2">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`b62-mono cursor-pointer border px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.12em] transition ${
                      active
                        ? "border-[#E59E1F] bg-[#E59E1F] text-[#161311]"
                        : "border-[#F3EAD8]/15 bg-[#211C19] text-[#F3EAD8]/80 hover:border-[#F3EAD8]/40 hover:text-[#F3EAD8]"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Menu Items Grid */}
          <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="b62-card flex flex-col overflow-hidden border border-[#F3EAD8]/15 bg-[#211C19]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#161311]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                  {item.badge && (
                    <span className="b62-mono absolute left-3 top-3 bg-[#161311]/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#E59E1F] border border-[#E59E1F]/40">
                      {item.badge}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h2 className="b62-display text-xl font-extrabold leading-tight text-[#F3EAD8]">
                        {item.name}
                      </h2>
                      {item.weight && (
                        <span className="b62-mono shrink-0 text-[10px] uppercase text-[#F3EAD8]/55">
                          {item.weight}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#F3EAD8]/75">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-dashed border-[#F3EAD8]/15 pt-3.5">
                    <div>
                      {item.customizable && (
                        <span className="b62-mono block text-[9px] uppercase tracking-[0.12em] text-[#F3EAD8]/55">
                          A partir de
                        </span>
                      )}
                      <span className="b62-mono text-lg font-extrabold text-[#E59E1F]">
                        {formatBRL(item.price)}
                      </span>
                    </div>

                    {item.customizable ? (
                      <button
                        type="button"
                        onClick={() => openCustomizer(item)}
                        className="b62-btn b62-mono inline-flex cursor-pointer items-center gap-1.5 bg-[#B32514] px-3.5 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#F3EAD8] hover:brightness-110"
                      >
                        <PlusIcon className="size-3.5" weight="bold" />
                        <span>Montar</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => quickAddItem(item)}
                        className="b62-btn b62-mono inline-flex cursor-pointer items-center gap-1.5 border border-[#E59E1F] bg-[#E59E1F]/10 px-3.5 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#E59E1F] hover:bg-[#E59E1F] hover:text-[#161311]"
                      >
                        <PlusIcon className="size-3.5" weight="bold" />
                        <span>Adicionar</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </section>

          {/* Direct Order Benefit Strip + Honest Demo Footer */}
          <footer className="mt-10 border-t border-[#F3EAD8]/15 pt-6 text-xs text-[#F3EAD8]/65">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="b62-mono uppercase tracking-[0.12em] text-[#F3EAD8]/80">
                BRASA 62 · SETOR GARAVELO · APARECIDA DE GOIÂNIA
              </p>
              <p className="b62-mono text-[11px] text-[#E59E1F]">
                TER A DOM · 18H ÀS 23H30
              </p>
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-[#F3EAD8]/50">
              Conteúdo demonstrativo — cardápio, preços e número de WhatsApp ilustrativos
              criados para demonstrar pedido direto sem comissão de aplicativos.
            </p>
          </footer>
        </div>

        {/* RIGHT COLUMN — DESKTOP STICKY THERMAL COMANDA */}
        <aside className="hidden lg:sticky lg:top-6 lg:block">
          {renderThermalComanda(false)}
        </aside>
      </main>

      {/* ====================================================================
          MOBILE 9:16 FLOATING COMANDA BAR (Reel Hero Payoff!)
         ==================================================================== */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#F3EAD8]/20 bg-[#161311]/95 px-4 py-3 backdrop-blur-lg lg:hidden">
        <button
          type="button"
          onClick={() => setMobileComandaOpen(true)}
          className="b62-btn flex w-full cursor-pointer items-center justify-between bg-[#B32514] px-4 py-3.5 text-[#F3EAD8] shadow-lg"
        >
          <span className="b62-mono flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.12em]">
            <ReceiptIcon className="size-4" weight="bold" />
            <span>
              {itemCount === 0
                ? "Ver Comanda"
                : `${itemCount} ${itemCount === 1 ? "item" : "itens"} · ${formatBRL(total)}`}
            </span>
          </span>
          <span className="b62-mono bg-[#161311] px-2.5 py-1 text-[10px] font-bold uppercase text-[#E59E1F]">
            Fechar pedido →
          </span>
        </button>
      </div>

      {/* ====================================================================
          MOBILE SLIDE-UP THERMAL COMANDA DRAWER
         ==================================================================== */}
      {mobileComandaOpen && (
        <div
          className="fixed inset-0 z-[140] flex items-end justify-center bg-black/75 p-2 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileComandaOpen(false)}
        >
          <div
            className="max-h-[92dvh] w-full max-w-md overflow-y-auto overscroll-contain"
            onClick={(e) => e.stopPropagation()}
          >
            {renderThermalComanda(true)}
          </div>
        </div>
      )}

      {/* ====================================================================
          TACTILE BURGER CUSTOMIZER MODAL (Live Variant Swatch & Spec Morph)
         ==================================================================== */}
      {customizingItem && (
        <div
          className="fixed inset-0 z-[140] flex items-end justify-center bg-black/80 p-3 backdrop-blur-xs sm:items-center"
          onClick={() => setCustomizingItem(null)}
        >
          <div
            className="max-h-[90dvh] w-full max-w-lg overflow-y-auto overscroll-contain border border-[#F3EAD8]/25 bg-[#1B1714] text-[#F3EAD8] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-44 w-full overflow-hidden">
              <img
                src={customizingItem.image}
                alt={customizingItem.name}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setCustomizingItem(null)}
                aria-label="Fechar personalização"
                className="absolute right-3 top-3 flex h-9 w-9 cursor-pointer items-center justify-center bg-[#161311]/90 text-[#F3EAD8] border border-[#F3EAD8]/25"
              >
                <XIcon className="size-4" weight="bold" />
              </button>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1B1714] to-transparent px-5 pb-3 pt-10">
                <h3 className="b62-display text-2xl font-black text-[#F3EAD8]">
                  {customizingItem.name}
                </h3>
              </div>
            </div>

            <div className="space-y-5 p-5">
              {/* Size Variant Swatch */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="b62-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#E59E1F]">
                    1. Escolha a carne na chapa
                  </span>
                  <span className="b62-mono text-[10px] text-[#F3EAD8]/60">OBRIGATÓRIO</span>
                </div>
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {BURGER_SIZES.map((sz) => {
                    const active = selectedSize.id === sz.id;
                    return (
                      <button
                        key={sz.id}
                        type="button"
                        onClick={() => setSelectedSize(sz)}
                        className={`b62-btn cursor-pointer border p-2.5 text-left transition ${
                          active
                            ? "border-[#E59E1F] bg-[#E59E1F] text-[#161311]"
                            : "border-[#F3EAD8]/20 bg-[#211C19] text-[#F3EAD8] hover:border-[#F3EAD8]/50"
                        }`}
                      >
                        <span className="b62-mono block text-xs font-extrabold uppercase">
                          {sz.label}
                        </span>
                        <span className="b62-mono block text-[10px] opacity-80">
                          {sz.weight} · {sz.priceDelta === 0 ? "Base" : `+${formatBRL(sz.priceDelta)}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Extras */}
              <div>
                <span className="b62-mono block text-[11px] font-bold uppercase tracking-[0.14em] text-[#E59E1F]">
                  2. Turbinar com adicionais
                </span>
                <div className="mt-2.5 divide-y divide-dashed divide-[#F3EAD8]/15 border border-[#F3EAD8]/15 bg-[#211C19]">
                  {BURGER_EXTRAS.map((extra) => {
                    const checked = selectedExtras.some((e) => e.id === extra.id);
                    return (
                      <button
                        key={extra.id}
                        type="button"
                        onClick={() => toggleExtra(extra)}
                        className="flex w-full cursor-pointer items-center justify-between px-3.5 py-2.5 text-left text-xs transition hover:bg-[#F3EAD8]/[0.04]"
                      >
                        <span className="flex items-center gap-2.5 font-semibold text-[#F3EAD8]">
                          <span
                            className={`flex h-4 w-4 items-center justify-center border ${
                              checked
                                ? "border-[#E59E1F] bg-[#E59E1F] text-[#161311]"
                                : "border-[#F3EAD8]/40"
                            }`}
                          >
                            {checked && <CheckIcon className="size-3" weight="bold" />}
                          </span>
                          {extra.label}
                        </span>
                        <span className="b62-mono font-bold text-[#E59E1F]">
                          + {formatBRL(extra.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Note */}
              <div>
                <label
                  htmlFor="b62-note"
                  className="b62-mono block text-[11px] font-bold uppercase tracking-[0.14em] text-[#F3EAD8]/75"
                >
                  3. Alguma observação?
                </label>
                <input
                  id="b62-note"
                  type="text"
                  value={itemNote}
                  onChange={(e) => setItemNote(e.target.value)}
                  placeholder="Ex: sem cebola, ponto bem passado, molho à parte..."
                  className="mt-2 w-full border border-[#F3EAD8]/20 bg-[#211C19] px-3 py-2.5 text-xs text-[#F3EAD8] placeholder:text-[#F3EAD8]/40 focus:border-[#E59E1F] focus:outline-none"
                />
              </div>

              {/* Confirm */}
              <button
                type="button"
                onClick={confirmCustomItem}
                className="b62-btn b62-mono flex w-full cursor-pointer items-center justify-between bg-[#B32514] px-4 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#F3EAD8] hover:brightness-110"
              >
                <span>Adicionar à comanda</span>
                <span>
                  {formatBRL(
                    customizingItem.price +
                      selectedSize.priceDelta +
                      selectedExtras.reduce((acc, e) => acc + e.price, 0)
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          TABLE QR CODE MODAL (For in-store tables & Reel B-roll)
         ==================================================================== */}
      {qrOpen && (
        <div
          className="fixed inset-0 z-[140] flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setQrOpen(false)}
        >
          <div
            className="w-full max-w-sm border border-[#F3EAD8]/25 bg-[#1B1714] p-6 text-center text-[#F3EAD8] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="b62-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#E59E1F]">
                CARDÁPIO NA MESA
              </span>
              <button
                type="button"
                onClick={() => setQrOpen(false)}
                aria-label="Fechar QR Code"
                className="cursor-pointer text-[#F3EAD8]/70 hover:text-[#F3EAD8]"
              >
                <XIcon className="size-4" weight="bold" />
              </button>
            </div>
            <h3 className="b62-display mt-2 text-2xl font-black">
              Brasa 62 · Mesa 04
            </h3>
            <p className="mt-1 text-xs text-[#F3EAD8]/70">
              Cliente escaneia na mesa, escolhe o lanche e envia direto pro balcão.
            </p>
            <div className="mt-5 flex justify-center">
              <TableQrSvg />
            </div>
            <p className="b62-mono mt-4 text-[10px] uppercase tracking-[0.14em] text-[#F3EAD8]/55">
              Sem baixar app · Abre direto no navegador
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
