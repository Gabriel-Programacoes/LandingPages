export type StudioCategory = "todos" | "unhas" | "cilios" | "sobrancelhas";

export interface StudioWork {
  id: string;
  category: Exclude<StudioCategory, "todos">;
  categoryLabel: string;
  name: string;
  subtitle: string;
  duration: string;
  price: number;
  image: string;
  featured?: boolean;
}

export interface StudioPackage {
  id: string;
  name: string;
  includes: string;
  duration: string;
  regularPrice: number;
  price: number;
  tag: string;
}

export const DEMO_STUDIO_WHATSAPP = "5562999990062";
export const FIRST_VISIT_COUPON = "PRIMEIRAVEZ";
export const FIRST_VISIT_DISCOUNT_PCT = 0.15;

export const STUDIO_CATEGORIES: { id: StudioCategory; label: string }[] = [
  { id: "todos", label: "Todos os trabalhos" },
  { id: "unhas", label: "Unhas em Gel" },
  { id: "cilios", label: "Cílios" },
  { id: "sobrancelhas", label: "Sobrancelhas" },
];

export const STUDIO_WORKS: StudioWork[] = [
  {
    id: "alongamento-molde-f1",
    category: "unhas",
    categoryLabel: "Unhas em Gel",
    name: "Alongamento em Gel + Francesinha Perolada",
    subtitle: "Acabamento fino e natural, curvatura delicada e brilho duradouro por até 25 dias.",
    duration: "2h00",
    price: 165,
    image: "/assets/veranda/nails-gel.jpg",
    featured: true,
  },
  {
    id: "blindagem-veranda",
    category: "unhas",
    categoryLabel: "Unhas em Gel",
    name: "Blindagem + Esmaltação em Gel",
    subtitle: "Reforço cristalino sobre a unha natural com esmaltação em gel sem descascar.",
    duration: "1h15",
    price: 95,
    image: "/assets/veranda/nails-art.jpg",
  },
  {
    id: "volume-brasileiro",
    category: "cilios",
    categoryLabel: "Cílios",
    name: "Extensão Volume Brasileiro",
    subtitle: "Fios em Y ultraleves que entregam preenchimento marcante sem pesar no olhar.",
    duration: "1h45",
    price: 145,
    image: "/assets/veranda/lashes-volume.jpg",
    featured: true,
  },
  {
    id: "lash-lifting",
    category: "cilios",
    categoryLabel: "Cílios",
    name: "Lash Lifting + Tintura",
    subtitle: "Curvatura e nutrição dos seus cílios naturais com efeito rímel por até 6 semanas.",
    duration: "1h00",
    price: 115,
    image: "/assets/veranda/lashes-volume.jpg",
  },
  {
    id: "brow-lamination",
    category: "sobrancelhas",
    categoryLabel: "Sobrancelhas",
    name: "Brow Lamination + Design",
    subtitle: "Fios alinhados, encorpados e modelados respeitando o desenho natural do rosto.",
    duration: "50 min",
    price: 110,
    image: "/assets/veranda/brows-lamination.jpg",
    featured: true,
  },
  {
    id: "design-henna",
    category: "sobrancelhas",
    categoryLabel: "Sobrancelhas",
    name: "Design Estratégico + Henna Suave",
    subtitle: "Mapeamento facial personalizado com acabamento esfumado leve e natural.",
    duration: "40 min",
    price: 65,
    image: "/assets/veranda/brows-lamination.jpg",
  },
];

export const STUDIO_PACKAGES: StudioPackage[] = [
  {
    id: "pacote-maos-olhar",
    name: "Combo Mãos & Olhar",
    includes: "Blindagem em Gel + Volume Brasileiro",
    duration: "2h45",
    regularPrice: 240,
    price: 205,
    tag: "Mais escolhido",
  },
  {
    id: "pacote-olhar-completo",
    name: "Olhar Completo",
    includes: "Lash Lifting + Brow Lamination com Design",
    duration: "1h45",
    regularPrice: 225,
    price: 189,
    tag: "Efeito natural",
  },
  {
    id: "pacote-evento",
    name: "Produção Evento",
    includes: "Alongamento em Gel + Design com Henna + Volume Brasileiro",
    duration: "3h30",
    regularPrice: 375,
    price: 320,
    tag: "Economize R$ 55",
  },
];

export const AVAILABLE_DAYS = [
  { id: "ter", label: "Ter", date: "Amanhã" },
  { id: "qua", label: "Qua", date: "23/12" },
  { id: "qui", label: "Qui", date: "24/12" },
  { id: "sex", label: "Sex", date: "26/12" },
  { id: "sab", label: "Sáb", date: "27/12" },
];

export const AVAILABLE_SLOTS = ["09:30", "11:00", "14:00", "16:00", "17:30"];

export function formatReais(value: number): string {
  return value.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export interface BookingSummaryInput {
  serviceName: string;
  basePrice: number;
  duration: string;
  dayLabel: string;
  slot: string;
  couponApplied: boolean;
  clientName: string;
}

export function buildBookingWhatsAppText(input: BookingSummaryInput): string {
  const finalPrice = input.couponApplied
    ? input.basePrice * (1 - FIRST_VISIT_DISCOUNT_PCT)
    : input.basePrice;

  const lines = [
    "Olá! Quero agendar um horário no *Atelier Veranda*:",
    "",
    `Procedimento: *${input.serviceName}* (${input.duration})`,
    `Dia e horário: *${input.dayLabel} às ${input.slot}*`,
  ];

  if (input.couponApplied) {
    lines.push(
      `Cupom aplicado: *${FIRST_VISIT_COUPON}* (15% OFF na 1ª visita)`
    );
    lines.push(
      `Valor com desconto: *R$ ${formatReais(finalPrice)}* (de R$ ${formatReais(input.basePrice)})`
    );
  } else {
    lines.push(`Valor: *R$ ${formatReais(finalPrice)}*`);
  }

  if (input.clientName.trim()) {
    lines.push(`Meu nome: ${input.clientName.trim()}`);
  }

  lines.push("");
  lines.push("Esse horário ainda está livre?");
  return lines.join("\n");
}

export function buildReferralWhatsAppText(friendName: string): string {
  const greeting = friendName.trim() ? `Oi ${friendName.trim()}!` : "Oi amiga!";
  return [
    `${greeting} Lembrei de você — tô fazendo minhas unhas e cílios no *Atelier Veranda* e amando o resultado.`,
    "",
    "Se você agendar pelo link da bio falando que foi minha indicação, nós duas ganhamos *R$ 25 OFF* na próxima visita!",
  ].join("\n");
}

export interface StudioReview {
  id: string;
  author: string;
  context: string;
  quote: string;
}

export const STUDIO_REVIEWS: StudioReview[] = [
  {
    id: "r1",
    author: "Juliana M.",
    context: "Alongamento em Gel · Setor Bueno",
    quote:
      "Fiz a francesinha perolada há 24 dias e não levantou uma pontinha. Atendimento pontual e super caprichoso.",
  },
  {
    id: "r2",
    author: "Fernanda R.",
    context: "Volume Brasileiro · Aparecida",
    quote:
      "Os cílios ficam bem leves, ninguém acredita que é extensão. Agendei tudo pelo WhatsApp em dois minutos.",
  },
];

export interface StudioFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const STUDIO_FAQ: StudioFaqItem[] = [
  {
    id: "f1",
    question: "Quanto tempo dura o alongamento em gel e a extensão de cílios?",
    answer:
      "O alongamento em gel mantém acabamento intacto por 20 a 25 dias até a manutenção. Já o Volume Brasileiro tem retenção média de 15 a 21 dias conforme os cuidados diários.",
  },
  {
    id: "f2",
    question: "O procedimento estraga a unha ou o cílio natural?",
    answer:
      "Não. Trabalhamos com remoção segura sem lixamento agressivo e fios ultraleves que respeitam a espessura natural da sua unha e dos seus cílios.",
  },
  {
    id: "f3",
    question: "Preciso pagar sinal para agendar? Posso reagendar?",
    answer:
      "Não cobramos sinal antecipado na primeira reserva. Caso precise trocar o horário, basta avisar pelo WhatsApp com até 6 horas de antecedência.",
  },
  {
    id: "f4",
    question: "Quais formas de pagamento aceitam e tem estacionamento?",
    answer:
      "Aceitamos Pix, cartão de débito e crédito em até 2x sem juros nos pacotes. Temos estacionamento fácil bem em frente ao estúdio no Setor Bueno.",
  },
];

export const STUDIO_LOCATION = {
  address: "Rua T-37, nº 2480 — Setor Bueno, Goiânia",
  reference: "A 2 min do Parque Vaca Brava · Fácil acesso saindo de Aparecida",
  hours: "Terça a Sábado · 09h às 19h",
  mapsUrl: "https://maps.google.com/?q=Setor+Bueno+Goiania+GO",
  wazeUrl: "https://waze.com/ul?q=Setor+Bueno+Goiania+GO",
};

