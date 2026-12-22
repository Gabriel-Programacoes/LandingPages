export interface BarberService {
  id: string;
  name: string;
  shortLabel: string;
  price: number;
  duration: string;
  note: string;
  image: string;
  popular?: boolean;
}

export interface BarberProfile {
  id: string;
  name: string;
  initials: string;
  specialty: string;
  accent: string;
  experience: string;
  image: string;
}

export const DEMO_BARBER_WHATSAPP = "5562999990062";
export const CLUB_MONTHLY_PRICE = 89;
export const SINGLE_CUT_PRICE = 35;

export const BARBER_SERVICES: BarberService[] = [
  {
    id: "corte-barba",
    name: "Corte + Barba",
    shortLabel: "Corte + Barba",
    price: 55,
    duration: "50 min",
    note: "Degradê ou social + barba na navalha com toalha quente.",
    image: "/assets/navalha62/shop-hero.jpg",
    popular: true,
  },
  {
    id: "corte",
    name: "Corte Degradê / Social",
    shortLabel: "Degradê R$35",
    price: 35,
    duration: "30 min",
    note: "Na máquina e tesoura, acabamento na navalha e lavagem rápida.",
    image: "/assets/navalha62/cut-fade.jpg",
  },
  {
    id: "barba",
    name: "Barba na Navalha",
    shortLabel: "Barba R$30",
    price: 30,
    duration: "25 min",
    note: "Alinhamento, espuma quente, balm pós-barba e acabamento.",
    image: "/assets/navalha62/cut-beard.jpg",
  },
  {
    id: "corte-pigmentacao",
    name: "Corte + Pigmentação",
    shortLabel: "Pigmentação",
    price: 55,
    duration: "45 min",
    note: "Degradê na régua com pigmentação natural no contorno.",
    image: "/assets/navalha62/barber-portrait.jpg",
  },
  {
    id: "pezinho-sobrancelha",
    name: "Pezinho + Sobrancelha",
    shortLabel: "Pezinho R$15",
    price: 15,
    duration: "15 min",
    note: "Limpeza rápida na navalha pra manter o corte em dia.",
    image: "/assets/navalha62/cut-fade.jpg",
  },
];

export const BARBERS: BarberProfile[] = [
  {
    id: "qualquer",
    name: "Qualquer livre",
    initials: "24h",
    specialty: "Horário mais rápido disponível",
    accent: "#1446C8",
    experience: "Equipe completa",
    image: "/assets/navalha62/shop-hero.jpg",
  },
  {
    id: "matheus",
    name: "Matheus",
    initials: "MT",
    specialty: "Degradê, Navalhado & Freestyle",
    accent: "#C9242E",
    experience: "7 anos de cadeira",
    image: "/assets/navalha62/cut-fade.jpg",
  },
  {
    id: "lucas",
    name: "Lucas",
    initials: "LC",
    specialty: "Barba Completa & Tesoura",
    accent: "#1446C8",
    experience: "5 anos de cadeira",
    image: "/assets/navalha62/cut-beard.jpg",
  },
  {
    id: "diego",
    name: "Diego",
    initials: "DG",
    specialty: "Social, Clássico & Infantil",
    accent: "#111318",
    experience: "6 anos de cadeira",
    image: "/assets/navalha62/barber-portrait.jpg",
  },
];

export const BOOKING_DAYS = [
  { id: "hoje", label: "Hoje", shortDate: "22/12" },
  { id: "amanha", label: "Amanhã", shortDate: "23/12" },
  { id: "qua", label: "Qua", shortDate: "24/12" },
  { id: "qui", label: "Qui", shortDate: "25/12" },
  { id: "sex", label: "Sex", shortDate: "26/12" },
];

export const BOOKING_SLOTS = [
  "09:00",
  "10:30",
  "13:30",
  "15:00",
  "17:00",
  "18:30",
  "20:00",
];

export const BARBER_REVIEWS = [
  {
    id: "b1",
    author: "Thiago A.",
    detail: "Corte + Barba · Garavelo",
    quote:
      "Marquei às 23h de terça pra cortar quarta às 18h30. Cheguei, sentei na cadeira sem fila e o degradê ficou zerado.",
  },
  {
    id: "b2",
    author: "Rafael M.",
    detail: "Clube da Cadeira · Aparecida",
    quote:
      "Antes eu gastava R$ 140 cortando toda semana. No clube pago R$ 89 e tô sempre na régua.",
  },
];

export const BARBER_FAQ = [
  {
    id: "q1",
    question: "Preciso pagar antes para agendar o horário?",
    answer:
      "Não. Você agenda de graça em 20 segundos e paga só na barbearia depois do corte — aceitamos Pix, débito, crédito e dinheiro.",
  },
  {
    id: "q2",
    question: "Como funciona o Clube da Cadeira de R$ 89/mês?",
    answer:
      "Você pode cortar o cabelo toda semana (de segunda a quinta, com horário marcado) pagando um valor fixo mensal. Sem fidelidade — cancela quando quiser pelo WhatsApp.",
  },
  {
    id: "q3",
    question: "Posso chegar sem agendar ou vocês atendem só com hora marcada?",
    answer:
      "Atendemos por encaixe quando sobra vaga, mas quem agenda aqui no site tem prioridade total na cadeira e não pega fila.",
  },
  {
    id: "q4",
    question: "Vocês fazem corte infantil?",
    answer:
      "Sim! O Diego e o Matheus atendem corte infantil com a mesma atenção e preço popular (R$ 35).",
  },
];

export function buildBarberBookingWhatsApp(input: {
  service: BarberService;
  barber: BarberProfile;
  dayLabel: string;
  slot: string;
  clientName: string;
}): string {
  const lines = [
    "Fala *Navalha 62*! Quero confirmar meu horário:",
    "",
    `Serviço: *${input.service.name}* (R$ ${input.service.price} · ${input.service.duration})`,
    `Barbeiro: *${input.barber.name}*`,
    `Dia e horário: *${input.dayLabel} às ${input.slot}*`,
  ];
  if (input.clientName.trim()) {
    lines.push(`Nome: ${input.clientName.trim()}`);
  }
  lines.push("");
  lines.push("Tá confirmado?");
  return lines.join("\n");
}

export function buildClubWhatsApp(cutsPerMonth: number): string {
  const avulso = cutsPerMonth * SINGLE_CUT_PRICE;
  const savings = Math.max(0, avulso - CLUB_MONTHLY_PRICE);
  return [
    "Fala *Navalha 62*! Quero entrar pro *Clube da Cadeira (R$ 89/mês)*.",
    "",
    `Eu costumo cortar *${cutsPerMonth}x por mês*${savings > 0 ? ` (economia de R$ ${savings}/mês)` : ""}.`,
    "Como faço pra ativar hoje?",
  ].join("\n");
}
