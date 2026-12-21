export type MenuCategoryId = "smash" | "frango" | "acompanhamentos" | "bebidas" | "combos";

export interface BurgerSizeOption {
  id: "simples" | "duplo" | "triplo";
  label: string;
  weight: string;
  priceDelta: number;
}

export interface ExtraOption {
  id: string;
  label: string;
  price: number;
}

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  description: string;
  price: number;
  weight?: string;
  image: string;
  badge?: string;
  customizable?: boolean;
}

export interface CartItem {
  uid: string;
  item: MenuItem;
  size?: BurgerSizeOption;
  extras: ExtraOption[];
  note: string;
  qty: number;
  unitPrice: number;
}

export interface BairroRule {
  name: string;
  /** 0 = grátis, number = valor fixo do bairro, null = a combinar no WhatsApp */
  fee: number | null;
}

export const DEMO_WHATSAPP_NUMBER = "5562999990062";

export const CATEGORIES: { id: MenuCategoryId; label: string }[] = [
  { id: "smash", label: "Smash Burgers" },
  { id: "frango", label: "Frango & Veggie" },
  { id: "acompanhamentos", label: "Acompanhamentos" },
  { id: "bebidas", label: "Bebidas" },
  { id: "combos", label: "Combos" },
];

export const BURGER_SIZES: BurgerSizeOption[] = [
  { id: "simples", label: "Simples", weight: "100g", priceDelta: 0 },
  { id: "duplo", label: "Duplo", weight: "200g", priceDelta: 8 },
  { id: "triplo", label: "Triplo", weight: "300g", priceDelta: 15 },
];

export const BURGER_EXTRAS: ExtraOption[] = [
  { id: "bacon", label: "Bacon crocante", price: 5.0 },
  { id: "cheddar", label: "Cheddar extra", price: 4.0 },
  { id: "cebola", label: "Cebola caramelizada", price: 3.0 },
  { id: "maionese", label: "Maionese defumada", price: 3.0 },
  { id: "picles", label: "Picles artesanal", price: 2.5 },
];

export const BAIRROS_APARECIDA: BairroRule[] = [
  { name: "Setor Garavelo", fee: 0 },
  { name: "Cidade Vera Cruz", fee: 5 },
  { name: "Jardim Buriti Sereno", fee: 6 },
  { name: "Parque Amazônia", fee: 8 },
  { name: "Vila Brasília", fee: 7 },
  { name: "Setor Bueno", fee: 10 },
  { name: "Setor Marista", fee: 10 },
  { name: "Outro bairro (a combinar)", fee: null },
];

export function getBairroFee(bairroName: string): number | null {
  const found = BAIRROS_APARECIDA.find((b) => b.name === bairroName);
  return found ? found.fee : null;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "smash-62-duplo",
    category: "smash",
    name: "Smash 62 da Casa",
    description:
      "Blend bovino prensado na chapa com crosta crocante, queijo cheddar derretido, cebola roxa fininha, picles e molho da casa no brioche tostado.",
    price: 24.9,
    weight: "100g base",
    image: "/assets/brasa62/smash-duplo.jpg",
    badge: "MAIS PEDIDO",
    customizable: true,
  },
  {
    id: "bacon-brasa",
    category: "smash",
    name: "Bacon na Brasa",
    description:
      "Carne smash com borda caramelizada, tiras grossas de bacon defumado, queijo prato, cebola caramelizada e maionese de alho assado.",
    price: 28.9,
    weight: "100g base",
    image: "/assets/brasa62/bacon-brasa.jpg",
    badge: "DEFUMADO",
    customizable: true,
  },
  {
    id: "salada-chapa",
    category: "smash",
    name: "Clássico Salad",
    description:
      "Smash suculento na chapa quente, cheddar inglês, alface americana crocante, tomate fresco e maionese verde artesanal.",
    price: 23.9,
    weight: "100g base",
    image: "/assets/brasa62/smash-duplo.jpg",
    customizable: true,
  },
  {
    id: "crispy-chicken",
    category: "frango",
    name: "Crispy Chicken 62",
    description:
      "Sobrecoxa empanada ultra-crocante no buttermilk, alface americana, picles da casa e maionese de páprica defumada no brioche.",
    price: 27.9,
    weight: "160g",
    image: "/assets/brasa62/chicken-crispy.jpg",
    badge: "CROCANTE",
    customizable: true,
  },
  {
    id: "veggie-brasa",
    category: "frango",
    name: "Veggie Cogumelo",
    description:
      "Hambúrguer artesanal de cogumelos tostados com queijo prato, cebola caramelizada, rúcula fresca e maionese de ervas.",
    price: 26.9,
    weight: "140g",
    image: "/assets/brasa62/bacon-brasa.jpg",
    customizable: true,
  },
  {
    id: "batata-rustica",
    category: "acompanhamentos",
    name: "Batata Rústica Cheddar & Bacon",
    description:
      "Porção generosa de batata com casca frita na hora, creme de cheddar quente, bacon crocante picado, alecrim e potinho de maionese da casa.",
    price: 21.9,
    weight: "320g",
    image: "/assets/brasa62/batata-rustica.jpg",
    badge: "PRA DIVIDIR",
  },
  {
    id: "batata-individual",
    category: "acompanhamentos",
    name: "Fritas da Chapa (Individual)",
    description:
      "Batata crocante temperada com sal defumado e páprica doce. Acompanha maionese verde da casa.",
    price: 12.9,
    weight: "160g",
    image: "/assets/brasa62/batata-rustica.jpg",
  },
  {
    id: "milkshake-ovomaltine",
    category: "bebidas",
    name: "Milkshake Ovomaltine",
    description:
      "Sorvete artesanal de creme batido na hora com bastante Ovomaltine crocante e cobertura de chocolate meio amargo.",
    price: 18.9,
    weight: "400ml",
    image: "/assets/brasa62/shake-soda.jpg",
    badge: "GELADO",
  },
  {
    id: "soda-frutas-vermelhas",
    category: "bebidas",
    name: "Soda Italiana Frutas Vermelhas",
    description:
      "Água com gás bem gelada, xarope artesanal de frutas vermelhas, limão siciliano e muito gelo.",
    price: 11.9,
    weight: "350ml",
    image: "/assets/brasa62/shake-soda.jpg",
  },
  {
    id: "refri-lata",
    category: "bebidas",
    name: "Refrigerante Lata 350ml",
    description: "Coca-Cola, Coca Zero ou Guaraná Antarctica trincando de gelado.",
    price: 6.5,
    weight: "350ml",
    image: "/assets/brasa62/shake-soda.jpg",
  },
  {
    id: "combo-casal",
    category: "combos",
    name: "Combo Casal na Chapa",
    description:
      "2 Smash 62 Duplos + 1 Batata Rústica Cheddar & Bacon + 2 Refrigerantes Lata. Economia real sem taxa de aplicativo.",
    price: 84.9,
    weight: "Serve 2",
    image: "/assets/brasa62/smash-duplo.jpg",
    badge: "ECONOMIZE R$ 14",
  },
  {
    id: "combo-solo",
    category: "combos",
    name: "Combo Individual Completo",
    description:
      "1 Smash 62 Duplo + 1 Fritas da Chapa Individual + 1 Refrigerante Lata.",
    price: 46.9,
    weight: "Serve 1",
    image: "/assets/brasa62/bacon-brasa.jpg",
  },
];

export function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export interface OrderCheckoutData {
  customerName: string;
  mode: "entrega" | "retirada";
  bairro: string;
  address: string;
  complement: string;
  payment: "pix" | "cartao" | "dinheiro";
  changeFor: string;
}

export function buildWhatsAppOrderText(
  cart: CartItem[],
  checkout: OrderCheckoutData
): string {
  const subtotal = cart.reduce((acc, c) => acc + c.unitPrice * c.qty, 0);
  const bairroFee = checkout.mode === "entrega" ? getBairroFee(checkout.bairro) : 0;
  const numericFee = typeof bairroFee === "number" ? bairroFee : 0;
  const total = subtotal + numericFee;

  const lines: string[] = [
    "*NOVO PEDIDO — BRASA 62*",
    "--------------------------------",
  ];

  cart.forEach((c) => {
    const sizeLabel = c.size ? ` (${c.size.label} ${c.size.weight})` : "";
    lines.push(`${c.qty}x ${c.item.name}${sizeLabel} — ${formatBRL(c.unitPrice * c.qty)}`);
    if (c.extras.length > 0) {
      lines.push(`   + ${c.extras.map((e) => e.label).join(", ")}`);
    }
    if (c.note.trim()) {
      lines.push(`   Obs: ${c.note.trim()}`);
    }
  });

  lines.push("--------------------------------");
  lines.push(`Subtotal: ${formatBRL(subtotal)}`);
  if (checkout.mode === "retirada") {
    lines.push("Retirada no balcão: GRÁTIS (~20 min)");
  } else if (bairroFee === 0) {
    lines.push(`Entrega (${checkout.bairro}): GRÁTIS`);
  } else if (bairroFee === null) {
    lines.push(`Entrega (${checkout.bairro}): a combinar`);
  } else {
    lines.push(`Entrega (${checkout.bairro}): ${formatBRL(bairroFee)}`);
  }
  lines.push(
    bairroFee === null && checkout.mode === "entrega"
      ? `*TOTAL: ${formatBRL(total)} + taxa de entrega*`
      : `*TOTAL: ${formatBRL(total)}*`
  );
  lines.push("--------------------------------");

  if (checkout.customerName.trim()) {
    lines.push(`Cliente: ${checkout.customerName.trim()}`);
  }

  if (checkout.mode === "entrega") {
    const addr = checkout.address.trim() || "Endereço a confirmar";
    const comp = checkout.complement.trim() ? ` (${checkout.complement.trim()})` : "";
    lines.push(`Endereço: ${addr}${comp} — ${checkout.bairro}`);
  } else {
    lines.push("Modalidade: Retirada no balcão (Brasa 62)");
  }

  const payLabel =
    checkout.payment === "pix"
      ? "Pix (enviar chave)"
      : checkout.payment === "cartao"
        ? "Cartão na entrega"
        : checkout.changeFor.trim()
          ? `Dinheiro (troco para R$ ${checkout.changeFor.trim()})`
          : "Dinheiro (sem troco)";
  lines.push(`Pagamento: ${payLabel}`);

  return lines.join("\n");
}
