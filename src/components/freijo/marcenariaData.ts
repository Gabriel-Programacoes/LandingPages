export type RoomId = "cozinha" | "closet" | "home" | "banheiro" | "completo";
export type FinishLineId = "essencial" | "alto-padrao";
export type MdfId = "freijo" | "offwhite" | "grafite" | "nogueira";

export interface RoomSpec {
  id: RoomId;
  label: string;
  shortLabel: string;
  minMeters: number;
  maxMeters: number;
  defaultMeters: number;
  pricePerMeterBase: number;
  baseDaysMin: number;
  baseDaysMax: number;
  description: string;
}

export interface MdfSwatch {
  id: MdfId;
  name: string;
  tone: string;
  accentHex: string;
  panelBg: string;
  panelStroke: string;
  priceMultiplier: number;
}

export interface PortfolioWork {
  id: string;
  room: Exclude<RoomId, "completo">;
  title: string;
  neighborhood: string;
  meters: number;
  mdf: MdfId;
  line: FinishLineId;
  deliveryDays: string;
  image?: string;
  summary: string;
}

export const DEMO_MARCENARIA_WHATSAPP = "5562999990062";

export const ROOM_SPECS: RoomSpec[] = [
  {
    id: "cozinha",
    label: "Cozinha Planejada",
    shortLabel: "Cozinha",
    minMeters: 2.0,
    maxMeters: 9.0,
    defaultMeters: 4.5,
    pricePerMeterBase: 2550,
    baseDaysMin: 30,
    baseDaysMax: 40,
    description: "Armários inferiores, aéreos, torre quente e gavetões sob medida.",
  },
  {
    id: "closet",
    label: "Closet / Dormitório",
    shortLabel: "Closet",
    minMeters: 2.0,
    maxMeters: 8.5,
    defaultMeters: 4.0,
    pricePerMeterBase: 2350,
    baseDaysMin: 28,
    baseDaysMax: 38,
    description: "Cabideiros, nichos, sapateira, gaveteiro com visor e portas.",
  },
  {
    id: "home",
    label: "Home / Painel Ripado",
    shortLabel: "Home / TV",
    minMeters: 2.0,
    maxMeters: 6.5,
    defaultMeters: 3.5,
    pricePerMeterBase: 1750,
    baseDaysMin: 20,
    baseDaysMax: 28,
    description: "Painel ripado ou liso do piso ao teto, rack suspenso e fiação oculta.",
  },
  {
    id: "banheiro",
    label: "Banheiro / Lavabo",
    shortLabel: "Banheiro",
    minMeters: 1.0,
    maxMeters: 3.5,
    defaultMeters: 1.6,
    pricePerMeterBase: 2200,
    baseDaysMin: 18,
    baseDaysMax: 25,
    description: "Gabinete em MDF naval resistente à umidade, gavetas e espelheira.",
  },
  {
    id: "completo",
    label: "Apto / Casa Completa",
    shortLabel: "Completo",
    minMeters: 8.0,
    maxMeters: 22.0,
    defaultMeters: 12.0,
    pricePerMeterBase: 2300,
    baseDaysMin: 45,
    baseDaysMax: 60,
    description: "Cozinha + quartos + banheiros + sala com projeto 3D unificado.",
  },
];

export const MDF_SWATCHES: MdfSwatch[] = [
  {
    id: "freijo",
    name: "Freijó Natural",
    tone: "Madeira quente",
    accentHex: "#B57D4D",
    panelBg: "#C79667",
    panelStroke: "#7E512D",
    priceMultiplier: 1.05,
  },
  {
    id: "offwhite",
    name: "Off-White Fosco",
    tone: "Liso acetinado",
    accentHex: "#EAE3D5",
    panelBg: "#F3EFE6",
    panelStroke: "#BDB4A3",
    priceMultiplier: 1.0,
  },
  {
    id: "grafite",
    name: "Grafite Chumbo",
    tone: "Matte profundo",
    accentHex: "#464340",
    panelBg: "#4B4744",
    panelStroke: "#241E1A",
    priceMultiplier: 1.04,
  },
  {
    id: "nogueira",
    name: "Louro Nogueira",
    tone: "Veio marcante",
    accentHex: "#7A4E31",
    panelBg: "#8B5C3E",
    panelStroke: "#4F311E",
    priceMultiplier: 1.08,
  },
];

export const PORTFOLIO_WORKS: PortfolioWork[] = [
  {
    id: "obra-cozinha-bueno",
    room: "cozinha",
    title: "Cozinha Freijó & Off-White",
    neighborhood: "Setor Bueno · Goiânia",
    meters: 5.2,
    mdf: "freijo",
    line: "alto-padrao",
    deliveryDays: "34 dias úteis",
    image: "/assets/freijo/cozinha-freijo.jpg",
    summary: "Armários inferiores em Freijó natural, aéreos Off-White fosco e LED quente sob a bancada.",
  },
  {
    id: "obra-closet-aparecida",
    room: "closet",
    title: "Closet Casal com Vidro Fumê",
    neighborhood: "Parque Amazônia · Aparecida",
    meters: 4.8,
    mdf: "nogueira",
    line: "alto-padrao",
    deliveryDays: "32 dias úteis",
    summary: "Portas em perfil bronze, iluminação vertical automática e gavetas com amortecimento.",
  },
  {
    id: "obra-home-marista",
    room: "home",
    title: "Painel Ripado & Rack Suspenso",
    neighborhood: "Setor Marista · Goiânia",
    meters: 3.8,
    mdf: "freijo",
    line: "essencial",
    deliveryDays: "22 dias úteis",
    summary: "Ripado de piso a teto com passagem oculta de cabos e rack em Off-White fosco.",
  },
  {
    id: "obra-banheiro-garavelo",
    room: "banheiro",
    title: "Gabinete Naval + Espelheira",
    neighborhood: "Setor Garavelo · Aparecida",
    meters: 1.8,
    mdf: "offwhite",
    line: "essencial",
    deliveryDays: "19 dias úteis",
    summary: "MDF Ultra resistente à umidade, puxador cava fresado e organização interna.",
  },
];

export const WORK_STEPS = [
  {
    step: "01",
    title: "Medição a laser no local",
    detail: "Visitamos seu imóvel em Goiânia ou Aparecida para conferir prumo, pontos elétricos e hidráulicos.",
  },
  {
    step: "02",
    title: "Projeto 3D detalhado",
    detail: "Você aprova cada divisão interna, cor de MDF e ferragem antes do corte começar.",
  },
  {
    step: "03",
    title: "Corte CNC na marcenaria",
    detail: "Produção própria com fitamento de borda PUR (vedação contra umidade) e conferência peça a peça.",
  },
  {
    step: "04",
    title: "Montagem limpa e garantia",
    detail: "Instalação agendada, ambiente entregue limpo e 5 anos de garantia nas ferragens e estrutura.",
  },
];

export const CLIENT_REVIEWS = [
  {
    id: "rev1",
    name: "Rodrigo & Camila",
    place: "Cozinha + Home · Setor Bueno",
    quote:
      "Entregaram 4 dias antes do prazo combinado e o alinhamento das portas ficou impecável. Já cheguei no WhatsApp sabendo a faixa de valor.",
  },
  {
    id: "rev2",
    name: "Patrícia S.",
    place: "Closet Casal · Parque Amazônia",
    quote:
      "Atendimento transparente do início ao fim. O 3D ficou idêntico ao que montaram no meu apartamento.",
  },
];

export const MARCENARIA_FAQ = [
  {
    id: "q1",
    question: "Preciso já ter projeto de arquiteto ou planta para pedir orçamento?",
    answer:
      "Não. Você pode começar pela estimativa aqui na página e enviar fotos ou medidas aproximadas no WhatsApp. Se avançarmos, fazemos a medição técnica a laser e o projeto 3D.",
  },
  {
    id: "q2",
    question: "Qual é o prazo real de entrega e montagem?",
    answer:
      "Projetos pontuais (home ou banheiro) levam de 18 a 28 dias úteis. Cozinhas e closets sob medida têm prazo médio de 30 a 40 dias úteis após aprovação do projeto 3D.",
  },
  {
    id: "q3",
    question: "Como funciona o pagamento e parcelamento?",
    answer:
      "Trabalhamos com entrada no fechamento + saldo na entrega/montagem, com opção de Pix com desconto ou parcelamento no cartão em até 10x.",
  },
  {
    id: "q4",
    question: "Qual a garantia dos móveis e ferragens?",
    answer:
      "Todos os móveis saem com 5 anos de garantia na estrutura em MDF e nas ferragens (dobradiças e corrediças com amortecimento).",
  },
];

export function estimateProject(
  room: RoomSpec,
  meters: number,
  mdf: MdfSwatch,
  line: FinishLineId
) {
  const lineFactor = line === "alto-padrao" ? 1.24 : 1.0;
  const center = room.pricePerMeterBase * meters * mdf.priceMultiplier * lineFactor;
  const minPrice = Math.round((center * 0.9) / 100) * 100;
  const maxPrice = Math.round((center * 1.1) / 100) * 100;
  return {
    minPrice,
    maxPrice,
    daysMin: room.baseDaysMin,
    daysMax: room.baseDaysMax,
  };
}

export function formatCurrencyInt(val: number): string {
  return val.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}

export interface QuoteLeadInput {
  room: RoomSpec;
  meters: number;
  mdf: MdfSwatch;
  line: FinishLineId;
  minPrice: number;
  maxPrice: number;
  clientName: string;
  neighborhood: string;
  hasBlueprint: boolean;
}

export function buildMarcenariaWhatsAppText(input: QuoteLeadInput): string {
  const lineLabel =
    input.line === "alto-padrao"
      ? "Alto Padrão (amortecimento + LED + cava)"
      : "Essencial (MDF 15/18mm + telescópicas)";

  const lines = [
    "Olá! Fiz uma estimativa no site da *Oficina Freijó* e gostaria de avançar:",
    "",
    `Ambiente: *${input.room.label}*`,
    `Metragem aproximada: *${input.meters.toFixed(1).replace(".", ",")} m lineares*`,
    `Acabamento MDF: *${input.mdf.name}*`,
    `Padrão de ferragens: *${lineLabel}*`,
    `Faixa estimada no site: *${formatCurrencyInt(input.minPrice)} a ${formatCurrencyInt(input.maxPrice)}*`,
  ];

  if (input.clientName.trim()) {
    lines.push(`Nome: ${input.clientName.trim()}`);
  }
  if (input.neighborhood.trim()) {
    lines.push(`Bairro / Cidade: ${input.neighborhood.trim()}`);
  }
  if (input.hasBlueprint) {
    lines.push("Obs: Já tenho fotos ou planta do espaço para enviar aqui.");
  }

  lines.push("");
  lines.push("Podemos agendar uma conversa ou medição técnica?");
  return lines.join("\n");
}
