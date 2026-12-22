"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  CaretDownIcon,
  CheckIcon,
  ClockIcon,
  FlameIcon,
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

const HERO_DISHES = [
  { id: "smash-62-duplo", shortLabel: "Smash 62" },
  { id: "bacon-brasa", shortLabel: "Bacon Brasa" },
  { id: "crispy-chicken", shortLabel: "Crispy Frango" },
  { id: "batata-rustica", shortLabel: "Batata Cheddar" },
]
  .map((ref) => ({
    shortLabel: ref.shortLabel,
    item: MENU_ITEMS.find((m) => m.id === ref.id)!,
  }))
  .filter((entry) => Boolean(entry.item));

const GRILL_TICKER = [
  "SMASH PRENSADO NA HORA",
  "SETOR GARAVELO · ENTREGA GRÁTIS",
  "BRIOCHE TOSTADO NA MANTEIGA",
  "PEDIDO DIRETO NO WHATSAPP",
  "SEM CADASTRO · SEM APP",
  "ABERTO 18H–23H30",
];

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
      className="h-44 w-44 rounded-xl bg-[#F5ECD8] p-2.5"
      shapeRendering="crispEdges"
      aria-label="QR Code do cardápio digital da mesa"
    >
      {pattern.map((row, y) =>
        row.split("").map((cell, x) =>
          cell === "1" ? (
            <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="#110E0C" />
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
  const [heroIdx, setHeroIdx] = useState(0);
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>("smash");
  const [cart, setCart] = useState<CartItem[]>(INITIAL_CART);
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [selectedSize, setSelectedSize] = useState<BurgerSizeOption>(BURGER_SIZES[1]);
  const [selectedExtras, setSelectedExtras] = useState<ExtraOption[]>([]);
  const [itemNote, setItemNote] = useState("");
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const [mobileComandaOpen, setMobileComandaOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [bairroDropdownOpen, setBairroDropdownOpen] = useState(false);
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

  const activeHero = HERO_DISHES[heroIdx];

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

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const c of CATEGORIES) {
      map[c.id] = MENU_ITEMS.filter((i) => i.category === c.id).length;
    }
    return map;
  }, []);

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
    setJustAddedId(item.id);
    window.setTimeout(() => setJustAddedId(null), 900);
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
    setJustAddedId(customizingItem.id);
    window.setTimeout(() => setJustAddedId(null), 900);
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
      window.setTimeout(() => setCopiedMsg(false), 1800);
    } catch {
      // clipboard blocked
    }
  };

  const activeBairroObj =
    BAIRROS_APARECIDA.find((b) => b.name === checkout.bairro) ?? BAIRROS_APARECIDA[0];

  /* Reusable Thermal Comanda Panel (Desktop sticky + Mobile slide-up drawer) */
  const renderThermalComanda = (isMobileDrawer = false) => (
    <div className="w-full">
      <div className="b62-sawtooth-top" aria-hidden="true" />
      <div className="b62-receipt px-5 py-5">
        {/* Receipt Header */}
        <div className="flex items-start justify-between border-b border-dashed border-[#110E0C]/30 pb-3.5">
          <div>
            <div className="b62-mono flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#B32514]">
              <ReceiptIcon className="size-4" weight="bold" />
              <span>COMANDA #062</span>
            </div>
            <p className="b62-display mt-1 text-2xl leading-none text-[#110E0C]">
              BRASA 62 · CHAPA DIRETA
            </p>
          </div>
          {isMobileDrawer ? (
            <button
              type="button"
              onClick={() => setMobileComandaOpen(false)}
              aria-label="Fechar comanda"
              className="b62-btn flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#110E0C]/25 bg-[#110E0C]/5 text-[#110E0C]"
            >
              <XIcon className="size-5" weight="bold" />
            </button>
          ) : (
            <span className="b62-mono rounded-lg bg-[#110E0C] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#F0A822]">
              PEDIDO DIRETO
            </span>
          )}
        </div>

        {/* Cart Lines */}
        {cart.length === 0 ? (
          <div className="border-b border-dashed border-[#110E0C]/25 py-8 text-center">
            <ShoppingBagIcon className="mx-auto size-7 text-[#110E0C]/40" />
            <p className="b62-mono mt-2 text-xs font-bold uppercase tracking-[0.12em] text-[#110E0C]/70">
              Comanda vazia
            </p>
            <p className="mt-1 text-xs text-[#110E0C]/65">
              Escolha um smash ao lado para montar seu pedido.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-dashed divide-[#110E0C]/20 border-b border-dashed border-[#110E0C]/30 py-2">
            {cart.map((c) => (
              <li key={c.uid} className="b62-print-line py-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold leading-snug text-[#110E0C]">
                      {c.item.name}
                      {c.size && (
                        <span className="b62-mono ml-1.5 text-[11px] font-bold text-[#B32514]">
                          [{c.size.label} {c.size.weight}]
                        </span>
                      )}
                    </p>
                    {c.extras.length > 0 && (
                      <p className="b62-mono mt-0.5 text-[11px] text-[#110E0C]/75">
                        + {c.extras.map((e) => e.label).join(", ")}
                      </p>
                    )}
                    {c.note && (
                      <p className="mt-0.5 text-[11px] italic text-[#110E0C]/70">
                        Obs: {c.note}
                      </p>
                    )}
                  </div>
                  <span className="b62-mono shrink-0 text-sm font-bold text-[#110E0C]">
                    {formatBRL(c.unitPrice * c.qty)}
                  </span>
                </div>

                <div className="mt-2.5 flex items-center justify-between">
                  <div className="inline-flex items-center overflow-hidden rounded-lg border border-[#110E0C]/25 bg-[#110E0C]/[0.04]">
                    <button
                      type="button"
                      onClick={() => updateQty(c.uid, -1)}
                      aria-label={`Remover 1 ${c.item.name}`}
                      className="flex h-10 w-10 cursor-pointer items-center justify-center text-[#110E0C] hover:bg-[#110E0C]/10"
                    >
                      {c.qty === 1 ? (
                        <TrashIcon className="size-4 text-[#B32514]" />
                      ) : (
                        <MinusIcon className="size-4" />
                      )}
                    </button>
                    <span className="b62-mono w-8 text-center text-xs font-bold text-[#110E0C]">
                      {c.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQty(c.uid, 1)}
                      aria-label={`Adicionar 1 ${c.item.name}`}
                      className="flex h-10 w-10 cursor-pointer items-center justify-center text-[#110E0C] hover:bg-[#110E0C]/10"
                    >
                      <PlusIcon className="size-4" />
                    </button>
                  </div>
                  <span className="b62-mono text-[10px] text-[#110E0C]/65">
                    {formatBRL(c.unitPrice)} un.
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}

        {/* Delivery vs Pickup Switch */}
        <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-xl border border-[#110E0C]/25 bg-[#110E0C]/[0.05] p-1">
          <button
            type="button"
            onClick={() => setCheckout((prev) => ({ ...prev, mode: "entrega" }))}
            className={`b62-btn b62-mono flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-lg text-[11px] font-bold uppercase transition ${
              checkout.mode === "entrega"
                ? "bg-[#110E0C] text-[#F5ECD8]"
                : "text-[#110E0C]/75 hover:text-[#110E0C]"
            }`}
          >
            <MapPinIcon className="size-3.5" weight="bold" />
            <span>Entrega</span>
          </button>
          <button
            type="button"
            onClick={() => setCheckout((prev) => ({ ...prev, mode: "retirada" }))}
            className={`b62-btn b62-mono flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-lg text-[11px] font-bold uppercase transition ${
              checkout.mode === "retirada"
                ? "bg-[#110E0C] text-[#F5ECD8]"
                : "text-[#110E0C]/75 hover:text-[#110E0C]"
            }`}
          >
            <StorefrontIcon className="size-3.5" weight="bold" />
            <span>Retirada</span>
          </button>
        </div>

        {/* Customer & Address Fields */}
        <div className="mt-4 space-y-3">
          <div>
            <label
              htmlFor={isMobileDrawer ? "b62-name-mob" : "b62-name-desk"}
              className="b62-mono block text-[10px] font-bold uppercase tracking-[0.14em] text-[#110E0C]/70"
            >
              Seu nome
            </label>
            <input
              id={isMobileDrawer ? "b62-name-mob" : "b62-name-desk"}
              type="text"
              autoComplete="name"
              value={checkout.customerName}
              onChange={(e) => setCheckout((p) => ({ ...p, customerName: e.target.value }))}
              placeholder="Ex: Lucas"
              className="mt-1 min-h-11 w-full rounded-xl border border-[#110E0C]/25 bg-white/80 px-3.5 py-2 text-xs font-medium text-[#110E0C] placeholder:text-[#110E0C]/45 focus:border-[#B32514] focus:outline-none"
            />
          </div>

          {checkout.mode === "entrega" ? (
            <>
              {/* Custom Themed Bairro Select */}
              <div className="relative">
                <span className="b62-mono block text-[10px] font-bold uppercase tracking-[0.14em] text-[#110E0C]/70">
                  Bairro (taxa de entrega)
                </span>
                <button
                  type="button"
                  onClick={() => setBairroDropdownOpen((v) => !v)}
                  aria-expanded={bairroDropdownOpen}
                  className="mt-1 flex min-h-11 w-full cursor-pointer items-center justify-between rounded-xl border border-[#110E0C]/25 bg-white/80 px-3.5 py-2 text-left text-xs font-semibold text-[#110E0C] focus:border-[#B32514] focus:outline-none"
                >
                  <span className="truncate">
                    {activeBairroObj.name} —{" "}
                    {activeBairroObj.fee === 0
                      ? "Grátis"
                      : activeBairroObj.fee === null
                        ? "A combinar"
                        : formatBRL(activeBairroObj.fee)}
                  </span>
                  <CaretDownIcon
                    className={`size-4 shrink-0 text-[#B32514] transition-transform ${
                      bairroDropdownOpen ? "rotate-180" : ""
                    }`}
                    weight="bold"
                  />
                </button>
                {bairroDropdownOpen && (
                  <div className="mt-1 max-h-52 overflow-y-auto rounded-xl border border-[#110E0C]/25 bg-[#F5ECD8] p-1 shadow-lg">
                    {BAIRROS_APARECIDA.map((b) => {
                      const active = b.name === checkout.bairro;
                      return (
                        <button
                          key={b.name}
                          type="button"
                          onClick={() => {
                            setCheckout((p) => ({ ...p, bairro: b.name }));
                            setBairroDropdownOpen(false);
                          }}
                          className={`flex min-h-10 w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition ${
                            active
                              ? "bg-[#110E0C] font-bold text-[#F0A822]"
                              : "text-[#110E0C] hover:bg-[#110E0C]/10"
                          }`}
                        >
                          <span>{b.name}</span>
                          <span className="b62-mono text-[10px]">
                            {b.fee === 0
                              ? "GRÁTIS"
                              : b.fee === null
                                ? "A COMBINAR"
                                : formatBRL(b.fee)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-5 gap-2">
                <input
                  type="text"
                  autoComplete="street-address"
                  value={checkout.address}
                  onChange={(e) => setCheckout((p) => ({ ...p, address: e.target.value }))}
                  placeholder="Rua, Qd, Lt e nº"
                  aria-label="Endereço de entrega"
                  className="col-span-3 min-h-11 rounded-xl border border-[#110E0C]/25 bg-white/80 px-3 py-2 text-xs font-medium text-[#110E0C] placeholder:text-[#110E0C]/45 focus:border-[#B32514] focus:outline-none"
                />
                <input
                  type="text"
                  value={checkout.complement}
                  onChange={(e) => setCheckout((p) => ({ ...p, complement: e.target.value }))}
                  placeholder="Apto / Ref."
                  aria-label="Complemento"
                  className="col-span-2 min-h-11 rounded-xl border border-[#110E0C]/25 bg-white/80 px-3 py-2 text-xs font-medium text-[#110E0C] placeholder:text-[#110E0C]/45 focus:border-[#B32514] focus:outline-none"
                />
              </div>
            </>
          ) : (
            <p className="b62-mono rounded-xl border border-dashed border-[#110E0C]/30 bg-[#110E0C]/[0.04] px-3.5 py-2.5 text-[11px] font-semibold text-[#110E0C]">
              Retirada em ~20 min · Av. Igualdade, Setor Garavelo
            </p>
          )}

          {/* Payment Selector */}
          <div>
            <span className="b62-mono block text-[10px] font-bold uppercase tracking-[0.14em] text-[#110E0C]/70">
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
                  className={`b62-btn b62-mono min-h-11 cursor-pointer rounded-xl border text-[11px] font-bold uppercase transition ${
                    checkout.payment === pay.id
                      ? "border-[#110E0C] bg-[#110E0C] text-[#F0A822]"
                      : "border-[#110E0C]/25 bg-white/60 text-[#110E0C] hover:border-[#110E0C]"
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
                className="mt-2 min-h-11 w-full rounded-xl border border-[#110E0C]/25 bg-white/80 px-3.5 py-2 text-xs font-medium text-[#110E0C] placeholder:text-[#110E0C]/45 focus:border-[#B32514] focus:outline-none"
              />
            )}
          </div>
        </div>

        {/* Totals */}
        <div className="mt-4 space-y-1.5 border-t border-dashed border-[#110E0C]/30 pt-3.5">
          <div className="b62-mono flex justify-between text-xs text-[#110E0C]/80">
            <span>SUBTOTAL</span>
            <span>{formatBRL(subtotal)}</span>
          </div>
          <div className="b62-mono flex justify-between text-xs text-[#110E0C]/80">
            <span>{checkout.mode === "entrega" ? "ENTREGA" : "RETIRADA"}</span>
            <span>
              {checkout.mode === "retirada" || bairroFee === 0
                ? "GRÁTIS"
                : bairroFee === null
                  ? "A COMBINAR"
                  : formatBRL(bairroFee)}
            </span>
          </div>
          <div className="b62-mono flex items-baseline justify-between border-t border-[#110E0C]/20 pt-2 text-lg font-black text-[#110E0C]">
            <span>TOTAL</span>
            <span>
              {formatBRL(total)}
              {checkout.mode === "entrega" && bairroFee === null ? " + taxa" : ""}
            </span>
          </div>
        </div>

        {/* Collapsible WhatsApp Preview (Zero internal scrollbar) */}
        <div className="mt-3.5 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setShowPreviewMsg((v) => !v)}
            className="b62-mono inline-flex min-h-10 cursor-pointer items-center text-[10px] font-bold uppercase tracking-[0.12em] text-[#110E0C]/80 underline underline-offset-4 hover:text-[#B32514]"
          >
            {showPreviewMsg ? "Ocultar prévia" : "Ver mensagem do WhatsApp"}
          </button>
          {showPreviewMsg && (
            <button
              type="button"
              onClick={copyWhatsAppPreview}
              className="b62-mono inline-flex min-h-10 cursor-pointer items-center text-[10px] font-bold uppercase tracking-[0.12em] text-[#B32514] hover:underline"
            >
              {copiedMsg ? "Copiado!" : "Copiar texto"}
            </button>
          )}
        </div>

        {showPreviewMsg && (
          <pre className="b62-mono mt-2 whitespace-pre-wrap rounded-xl bg-[#110E0C] p-3.5 text-[11px] leading-relaxed text-[#F5ECD8]">
            {whatsappText}
          </pre>
        )}

        {/* Primary WhatsApp CTA */}
        <a
          href={cart.length > 0 ? whatsappHref : "#cardapio"}
          target={cart.length > 0 ? "_blank" : undefined}
          rel={cart.length > 0 ? "noopener noreferrer" : undefined}
          className={`b62-btn b62-mono mt-3 flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-xl px-5 py-3.5 text-xs font-extrabold uppercase tracking-[0.12em] transition ${
            cart.length > 0
              ? "bg-[#B32514] text-[#F5ECD8] hover:bg-[#110E0C] hover:text-[#F0A822]"
              : "cursor-not-allowed bg-[#110E0C]/20 text-[#110E0C]/50"
          }`}
        >
          <WhatsappLogoIcon className="size-5" weight="fill" />
          <span>Enviar pedido no WhatsApp</span>
          <ArrowUpRightIcon className="size-4" weight="bold" />
        </a>
      </div>
      <div className="b62-sawtooth-bottom" aria-hidden="true" />
    </div>
  );

  return (
    <div className="b62-root relative min-h-[100dvh] w-full overflow-x-hidden pb-24 lg:pb-12">
      <MiniHubMenu />

      {/* ====================================================================
          ACT I — FULL-BLEED 100dvh REACTIVE SMASH COVER
          Zero generic navbar. Zero boxed hero card.
          Tap any of the 4 signature dishes to morph the full-bleed photograph.
         ==================================================================== */}
      <section className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#110E0C]">
        {/* Full-bleed Reactive Food Photography */}
        <img
          key={activeHero.item.id}
          src={activeHero.item.image}
          alt={activeHero.item.name}
          fetchPriority="high"
          className="b62-photo-wipe absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Appetite-preserving Dark Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#110E0C]/80 via-[#110E0C]/25 to-[#110E0C]/95"
        />

        {/* Floating Top Corners (Zero Navbar Box) */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1380px] items-center justify-between gap-3 px-4 pt-5 md:pl-16 md:pr-10 md:pt-7">
          <div className="flex flex-col gap-0.5">
            <span className="b62-mono inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#F5ECD8]">
              <span className="b62-beacon inline-block size-2 rounded-full bg-[#22C55E]" />
              <span>Aberto agora · 18h–23h30</span>
            </span>
            <span className="b62-mono text-[10px] uppercase tracking-[0.14em] text-[#F0A822]">
              Setor Garavelo · Entrega grátis
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="b62-btn b62-mono inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border border-[#F5ECD8]/30 bg-[#110E0C]/70 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F5ECD8] backdrop-blur-md hover:border-[#F0A822] hover:text-[#F0A822]"
            >
              <QrCodeIcon className="size-4" weight="bold" />
              <span className="hidden sm:inline">QR da mesa</span>
              <span className="sm:hidden">QR</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (window.innerWidth < 1024) {
                  setMobileComandaOpen(true);
                } else {
                  document.getElementById("cardapio")?.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="b62-btn b62-mono inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[#F0A822] px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#110E0C] hover:bg-[#F5ECD8]"
            >
              <ShoppingBagIcon className="size-4" weight="bold" />
              <span>
                {itemCount} · {formatBRL(total)}
              </span>
            </button>
          </div>
        </div>

        {/* Bottom Editorial Stage: Giant Diner Signage + 2x2 Dish Switcher + Dominant CTA */}
        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 pb-7 pt-12 md:pl-16 md:pr-10 md:pb-10">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            {/* Left: Monumental Brasa 62 Signage + Active Dish Info */}
            <div className="lg:col-span-6">
              <div className="b62-rise">
                <h1 className="b62-display text-[clamp(4.2rem,14vw,9.2rem)] leading-[0.82] text-[#F5ECD8]">
                  BRASA <span className="text-[#F0A822]">62</span>
                </h1>
                <p className="mt-2.5 max-w-[44ch] text-sm leading-relaxed text-[#F5ECD8]/90 sm:text-base">
                  Smash prensado na hora com crosta crocante. Escolha no cardápio e envie o
                  pedido pronto no WhatsApp em 30 segundos.
                </p>
              </div>

              {/* Active Dish Highlight */}
              <div
                key={activeHero.item.id}
                className="b62-rise b62-rise-d1 mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-l-2 border-[#F0A822] pl-3.5"
              >
                <span className="b62-display text-2xl text-[#F5ECD8] sm:text-3xl">
                  {activeHero.item.name}
                </span>
                <span className="b62-mono text-sm font-extrabold text-[#F0A822]">
                  {formatBRL(activeHero.item.price)}
                </span>
              </div>
            </div>

            {/* Right: 2x2 Signature Dish Switcher (Zero horizontal scroll) + Focal CTA */}
            <div className="b62-rise b62-rise-d2 flex flex-col gap-3 lg:col-span-6">
              <div className="grid grid-cols-2 gap-2">
                {HERO_DISHES.map((dish, idx) => {
                  const active = idx === heroIdx;
                  return (
                    <button
                      key={dish.item.id}
                      type="button"
                      onClick={() => setHeroIdx(idx)}
                      className={`b62-btn b62-mono flex min-h-11 cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-[10px] font-bold uppercase tracking-[0.1em] backdrop-blur-md transition sm:text-[11px] ${
                        active
                          ? "border-[#F0A822] bg-[#F5ECD8] text-[#110E0C]"
                          : "border-[#F5ECD8]/25 bg-[#110E0C]/70 text-[#F5ECD8] hover:border-[#F0A822]"
                      }`}
                    >
                      <span className="truncate">{dish.shortLabel}</span>
                      <span className={active ? "text-[#B32514]" : "text-[#F0A822]"}>
                        {formatBRL(dish.item.price)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() =>
                    activeHero.item.customizable
                      ? openCustomizer(activeHero.item)
                      : quickAddItem(activeHero.item)
                  }
                  className="b62-btn b62-mono flex min-h-[54px] cursor-pointer items-center justify-between rounded-xl bg-[#D6331F] px-5 py-3.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#F5ECD8] hover:bg-[#F0A822] hover:text-[#110E0C]"
                >
                  <span>
                    {activeHero.item.customizable ? "Montar este" : "Adicionar"} ·{" "}
                    {formatBRL(activeHero.item.price)}
                  </span>
                  <PlusIcon className="size-4" weight="bold" />
                </button>

                <a
                  href="#cardapio"
                  className="b62-btn b62-mono flex min-h-[54px] items-center justify-between rounded-xl border border-[#F5ECD8]/30 bg-[#110E0C]/75 px-5 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#F5ECD8] backdrop-blur-md hover:border-[#F0A822] hover:text-[#F0A822]"
                >
                  <span>Ver cardápio completo</span>
                  <ArrowDownIcon className="size-4" weight="bold" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          KINETIC CHEDDAR MARQUEE (High-energy smash diner band)
         ==================================================================== */}
      <div className="overflow-hidden border-y border-[#110E0C] bg-[#F0A822] py-3 text-[#110E0C]">
        <div className="b62-ticker-track">
          {[...GRILL_TICKER, ...GRILL_TICKER].map((text, idx) => (
            <span
              key={`${text}-${idx}`}
              className="b62-mono mx-6 inline-flex items-center gap-6 text-[11px] font-extrabold uppercase tracking-[0.18em]"
            >
              <span>{text}</span>
              <FlameIcon className="size-3.5 text-[#B32514]" weight="fill" />
            </span>
          ))}
        </div>
      </div>

      {/* ====================================================================
          ACT II — FAST VIRTUAL MENU + STICKY SAWTOOTH THERMAL COMANDA
          Zero horizontal scroll cut-off on categories!
         ==================================================================== */}
      <main
        id="cardapio"
        className="mx-auto max-w-[1380px] px-4 pt-10 md:pl-16 md:pr-10 md:pt-14"
      >
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left: Fast Category Wrapping Bar + Photo Menu */}
          <section className="lg:col-span-7 xl:col-span-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <span className="b62-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#F0A822]">
                  CARDÁPIO DIGITAL · PREÇO DE BALCÃO
                </span>
                <h2 className="b62-display mt-1 text-4xl leading-none text-[#F5ECD8] sm:text-5xl">
                  MONTE SEU PEDIDO NA CHAPA
                </h2>
              </div>
              <span className="b62-mono inline-flex items-center gap-1.5 text-[11px] text-[#F5ECD8]/70">
                <ClockIcon className="size-4 text-[#F0A822]" weight="bold" />
                <span>Preparo médio: 25–35 min</span>
              </span>
            </div>

            {/* Wrapping Category Tabs — 100% visible on 390px mobile, all min-h-11 */}
            <div className="mt-6 flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = cat.id === activeCategory;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`b62-btn b62-mono inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 text-[11px] font-bold uppercase tracking-[0.1em] transition ${
                      active
                        ? "border-[#F0A822] bg-[#F0A822] text-[#110E0C]"
                        : "border-[#F5ECD8]/18 bg-[#1C1714] text-[#F5ECD8]/85 hover:border-[#F0A822]/60 hover:text-[#F5ECD8]"
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={`text-[10px] ${
                        active ? "text-[#110E0C]/70" : "text-[#F0A822]"
                      }`}
                    >
                      {categoryCounts[cat.id]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Menu Items List */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {filteredItems.map((item) => {
                const wasJustAdded = justAddedId === item.id;
                return (
                  <article
                    key={item.id}
                    className="b62-card flex flex-col overflow-hidden rounded-2xl border border-[#F5ECD8]/14 bg-[#1C1714]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#110E0C]">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 hover:scale-[1.04]"
                      />
                      {item.badge && (
                        <span className="b62-mono absolute left-3 top-3 rounded-lg bg-[#110E0C]/90 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#F0A822] backdrop-blur-sm">
                          {item.badge}
                        </span>
                      )}
                      {item.weight && (
                        <span className="b62-mono absolute bottom-3 right-3 rounded-lg bg-[#110E0C]/85 px-2.5 py-1 text-[10px] font-bold uppercase text-[#F5ECD8]">
                          {item.weight}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                      <div>
                        <h3 className="b62-display text-2xl leading-tight text-[#F5ECD8]">
                          {item.name}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#F5ECD8]/75">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#F5ECD8]/12 pt-3.5">
                        <div>
                          <span className="b62-mono block text-[10px] uppercase text-[#F5ECD8]/55">
                            {item.customizable ? "A partir de" : "Unidade"}
                          </span>
                          <span className="b62-mono text-lg font-extrabold text-[#F0A822]">
                            {formatBRL(item.price)}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            item.customizable ? openCustomizer(item) : quickAddItem(item)
                          }
                          className={`b62-btn b62-mono inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.1em] transition ${
                            wasJustAdded
                              ? "bg-[#1E9E55] text-[#F5ECD8]"
                              : "bg-[#F5ECD8] text-[#110E0C] hover:bg-[#F0A822]"
                          }`}
                        >
                          {wasJustAdded ? (
                            <>
                              <CheckIcon className="size-4" weight="bold" />
                              <span>Na comanda</span>
                            </>
                          ) : (
                            <>
                              <PlusIcon className="size-4" weight="bold" />
                              <span>{item.customizable ? "Montar" : "Adicionar"}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Right: Sticky Sawtooth Kraft Thermal Comanda (Desktop) */}
          <aside className="hidden lg:sticky lg:top-6 lg:col-span-5 lg:block xl:col-span-4">
            {renderThermalComanda(false)}
          </aside>
        </div>

        {/* Footer */}
        <footer className="mt-16 border-t border-[#F5ECD8]/12 pt-6 text-xs text-[#F5ECD8]/65">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="b62-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#F5ECD8]">
              Brasa 62 · Av. Igualdade, Setor Garavelo — Aparecida de Goiânia
            </p>
            <p className="b62-mono text-[10px] uppercase tracking-[0.12em]">
              Ter a Dom · 18h às 23h30
            </p>
          </div>
          <p className="mt-2 text-[11px] text-[#F5ECD8]/45">
            Conteúdo demonstrativo — preços, taxas por bairro e envio via WhatsApp ilustrativos
            para demonstração de cardápio digital.
          </p>
        </footer>
      </main>

      {/* ====================================================================
          MOBILE STICKY COMANDA BAR (< lg)
         ==================================================================== */}
      <div className="fixed inset-x-3 bottom-3 z-[100] lg:hidden">
        <button
          type="button"
          onClick={() => setMobileComandaOpen(true)}
          className="b62-btn b62-mono flex min-h-[56px] w-full cursor-pointer items-center justify-between rounded-2xl bg-[#D6331F] px-5 py-3 text-xs font-extrabold uppercase tracking-[0.12em] text-[#F5ECD8] shadow-[0_18px_40px_rgba(0,0,0,0.65)]"
        >
          <span className="inline-flex items-center gap-2">
            <ReceiptIcon className="size-4 text-[#F0A822]" weight="bold" />
            <span>
              {itemCount} {itemCount === 1 ? "item" : "itens"} · {formatBRL(total)}
            </span>
          </span>
          <span className="rounded-lg bg-[#110E0C] px-3 py-1.5 text-[10px] text-[#F0A822]">
            Ver comanda →
          </span>
        </button>
      </div>

      {/* ====================================================================
          MOBILE THERMAL COMANDA DRAWER (z-[140], body scroll-locked)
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
          BURGER CUSTOMIZER MODAL (z-[140], body scroll-locked)
         ==================================================================== */}
      {customizingItem && (
        <div
          className="fixed inset-0 z-[140] flex items-end justify-center bg-black/80 p-2 backdrop-blur-xs sm:items-center sm:p-4"
          onClick={() => setCustomizingItem(null)}
        >
          <div
            className="max-h-[92dvh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-3xl border border-[#F5ECD8]/20 bg-[#1C1714] text-[#F5ECD8] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-44 w-full overflow-hidden bg-[#110E0C]">
              <img
                src={customizingItem.image}
                alt={customizingItem.name}
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C1714] via-transparent to-black/40" />
              <button
                type="button"
                onClick={() => setCustomizingItem(null)}
                aria-label="Fechar personalização"
                className="b62-btn absolute right-3 top-3 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#110E0C]/85 text-[#F5ECD8]"
              >
                <XIcon className="size-5" weight="bold" />
              </button>
              <div className="absolute bottom-3 left-5 right-5">
                <h3 className="b62-display text-3xl leading-none text-[#F5ECD8]">
                  {customizingItem.name}
                </h3>
              </div>
            </div>

            <div className="space-y-5 p-5">
              {/* 1. Size */}
              <div>
                <span className="b62-mono block text-[10px] font-bold uppercase tracking-[0.16em] text-[#F0A822]">
                  1 · Escolha o tamanho da carne
                </span>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {BURGER_SIZES.map((sz) => {
                    const active = selectedSize.id === sz.id;
                    return (
                      <button
                        key={sz.id}
                        type="button"
                        onClick={() => setSelectedSize(sz)}
                        className={`b62-btn flex min-h-[60px] cursor-pointer flex-col items-center justify-center rounded-xl border px-2 py-2 text-center transition ${
                          active
                            ? "border-[#F0A822] bg-[#F0A822] text-[#110E0C]"
                            : "border-[#F5ECD8]/20 bg-[#110E0C] text-[#F5ECD8] hover:border-[#F0A822]/60"
                        }`}
                      >
                        <span className="b62-mono text-xs font-extrabold uppercase">
                          {sz.label}
                        </span>
                        <span className="b62-mono text-[10px] opacity-80">
                          {sz.weight} {sz.priceDelta > 0 ? `(+${formatBRL(sz.priceDelta)})` : ""}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Extras */}
              <div>
                <span className="b62-mono block text-[10px] font-bold uppercase tracking-[0.16em] text-[#F0A822]">
                  2 · Adicionais na chapa
                </span>
                <div className="mt-2 space-y-2">
                  {BURGER_EXTRAS.map((extra) => {
                    const checked = selectedExtras.some((e) => e.id === extra.id);
                    return (
                      <button
                        key={extra.id}
                        type="button"
                        onClick={() => toggleExtra(extra)}
                        className={`b62-btn flex min-h-11 w-full cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${
                          checked
                            ? "border-[#F0A822] bg-[#F0A822]/15 text-[#F5ECD8]"
                            : "border-[#F5ECD8]/15 bg-[#110E0C]/60 text-[#F5ECD8]/85 hover:border-[#F5ECD8]/35"
                        }`}
                      >
                        <span className="inline-flex items-center gap-2.5 font-medium">
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded border ${
                              checked
                                ? "border-[#F0A822] bg-[#F0A822] text-[#110E0C]"
                                : "border-[#F5ECD8]/35"
                            }`}
                          >
                            {checked && <CheckIcon className="size-3.5" weight="bold" />}
                          </span>
                          {extra.label}
                        </span>
                        <span className="b62-mono font-bold text-[#F0A822]">
                          + {formatBRL(extra.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Note */}
              <div>
                <label
                  htmlFor="b62-item-note"
                  className="b62-mono block text-[10px] font-bold uppercase tracking-[0.16em] text-[#F0A822]"
                >
                  3 · Alguma observação?
                </label>
                <input
                  id="b62-item-note"
                  type="text"
                  value={itemNote}
                  onChange={(e) => setItemNote(e.target.value)}
                  placeholder="Ex: Sem picles, carne bem passada..."
                  className="mt-2 min-h-11 w-full rounded-xl border border-[#F5ECD8]/20 bg-[#110E0C] px-3.5 py-2.5 text-xs text-[#F5ECD8] placeholder:text-[#F5ECD8]/40 focus:border-[#F0A822] focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={confirmCustomItem}
                className="b62-btn b62-mono flex min-h-[54px] w-full cursor-pointer items-center justify-between rounded-xl bg-[#D6331F] px-5 py-3.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#F5ECD8] hover:bg-[#F0A822] hover:text-[#110E0C]"
              >
                <span>Adicionar na comanda</span>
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
          TABLE QR CODE MODAL (z-[140], body scroll-locked)
         ==================================================================== */}
      {qrOpen && (
        <div
          className="fixed inset-0 z-[140] flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setQrOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-3xl border border-[#F5ECD8]/20 bg-[#1C1714] p-6 text-center text-[#F5ECD8] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="b62-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#F0A822]">
                QR CODE PARA MESA
              </span>
              <button
                type="button"
                onClick={() => setQrOpen(false)}
                aria-label="Fechar QR Code"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F5ECD8]/20 text-[#F5ECD8]"
              >
                <XIcon className="size-4" weight="bold" />
              </button>
            </div>

            <div className="mt-4 flex justify-center">
              <TableQrSvg />
            </div>

            <p className="b62-display mt-4 text-3xl text-[#F5ECD8]">
              MESA 04 · BRASA 62
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#F5ECD8]/75">
              Escaneie com a câmera do celular para abrir o cardápio digital direto na mesa e
              fazer o pedido sem esperar garçom.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
