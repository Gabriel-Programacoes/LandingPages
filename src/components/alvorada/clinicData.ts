export interface BeforeAfterCase {
  id: string;
  label: string;
  title: string;
  protocol: string;
  sessions: string;
  beforeNote: string;
  afterNote: string;
  image: string;
}

export interface ClinicTreatment {
  id: string;
  name: string;
  forWho: string;
  comfort: string;
  duration: string;
  highlight?: boolean;
}

export interface DoctorProfile {
  id: string;
  name: string;
  cro: string;
  role: string;
  bio: string;
  image: string;
}

export const DEMO_CLINIC_WHATSAPP = "5562999990062";
export const CLINIC_CRO_RT = "CRO-GO 14.892";

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: "lentes",
    label: "Lentes em Resina",
    title: "Reanatomização em Resina Composta",
    protocol: "Planejamento digital 3D · Sem desgaste excessivo",
    sessions: "1 a 2 sessões",
    beforeNote: "Bordas desgastadas e tom amarelado",
    afterNote: "Contorno harmônico e translucidez natural",
    image: "/assets/alvorada/smile-hero.jpg",
  },
  {
    id: "clareamento",
    label: "Clareamento a Laser",
    title: "Clareamento Clínico Dessensibilizante",
    protocol: "Gel pH neutro + dessensibilizante incluso",
    sessions: "1 sessão de 50 min",
    beforeNote: "Pigmentação por café e tempo",
    afterNote: "Até 3 tons mais claro sem sensibilidade",
    image: "/assets/alvorada/smile-hero.jpg",
  },
  {
    id: "alinhador",
    label: "Alinhador Invisível",
    title: "Ortodontia com Placas Transparentes",
    protocol: "Escaneamento intraoral 3D (sem massinha)",
    sessions: "Média 6 a 10 meses",
    beforeNote: "Apinhamento leve nos dentes anteriores",
    afterNote: "Alinhamento discreto sem bráquetes metálicos",
    image: "/assets/alvorada/smile-hero.jpg",
  },
];

export const CLINIC_TREATMENTS: ClinicTreatment[] = [
  {
    id: "lentes-resina",
    name: "Lentes em Resina & Porcelana",
    forWho:
      "Para quem quer corrigir dentes quebrados, espaços (diastemas) ou formato irregular mantendo aspecto 100% natural — sem cara de dente artificial.",
    comfort: "Minimamente invasivo · Indolor",
    duration: "1 a 2 visitas",
    highlight: true,
  },
  {
    id: "clareamento",
    name: "Clareamento a Laser + Caseiro",
    forWho:
      "Para quem sente o sorriso escurecido por café, vinho ou tempo e quer resultado seguro com protocolo que evita sensibilidade.",
    comfort: "Dessensibilizante incluso",
    duration: "50 min em consultório",
  },
  {
    id: "alinhadores",
    name: "Alinhadores Invisíveis 3D",
    forWho:
      "Para adultos e jovens que querem alinhar o sorriso sem aparelho fixo metálico, removendo as placas para comer e escovar.",
    comfort: "Sem fio ou corte na boca",
    duration: "Escaneamento na hora",
  },
  {
    id: "implantes",
    name: "Implantes & Reabilitação Oral",
    forWho:
      "Para quem perdeu um ou mais dentes e busca mastigação firme e estética definitiva com cirurgia guiada computadorizada.",
    comfort: "Anestesia computadorizada",
    duration: "Planejamento tomográfico",
  },
];

export const CLINIC_DOCTORS: DoctorProfile[] = [
  {
    id: "helena",
    name: "Dra. Helena Queiroz",
    cro: "CRO-GO 14.892",
    role: "Responsável Técnica · Estética & Lentes",
    bio: "Especialista em Dentística Restauradora há 11 anos, focada em reabilitações naturais com planejamento digital do sorriso.",
    image: "/assets/alvorada/dra-helena.jpg",
  },
  {
    id: "rafael",
    name: "Dr. Rafael Nogueira",
    cro: "CRO-GO 16.204",
    role: "Implantodontia & Reabilitação Oral",
    bio: "Mestre em Implantodontia com foco em cirurgia guiada minimamente invasiva e conforto pós-operatório.",
    image: "/assets/alvorada/dr-rafael.jpg",
  },
];

export const CLINIC_SHIFTS = [
  { id: "manha", label: "Manhã", detail: "08h às 12h" },
  { id: "tarde", label: "Tarde", detail: "13h às 18h" },
  { id: "sabado", label: "Sábado", detail: "08h às 12h" },
];

export const CLINIC_REVIEWS = [
  {
    id: "c1",
    author: "Mariana V.",
    detail: "Lentes em Resina · Setor Marista",
    quote:
      "Eu tinha medo de ficar artificial e a Dra. Helena mostrou a simulação 3D antes. Ficou super natural e não senti nenhuma dor.",
  },
  {
    id: "c2",
    author: "Carlos Eduardo P.",
    detail: "Implante Guiado · Aparecida",
    quote:
      "Ambiente calmo, zero cara de hospital. Explicaram cada valor com transparência na avaliação e o pós-operatório foi super tranquilo.",
  },
];

export const CLINIC_FAQ = [
  {
    id: "q1",
    question: "Os procedimentos doem? Tenho receio de dentista.",
    answer:
      "Usamos anestesia computadorizada (aplicação lenta e praticamente imperceptível) e protocolo dessensibilizante no clareamento. Nosso atendimento é sem pressa e explicado passo a passo.",
  },
  {
    id: "q2",
    question: "Como funciona o valor e o parcelamento dos tratamentos?",
    answer:
      "Na consulta de avaliação fazemos o escaneamento 3D e entregamos o plano completo com valores transparentes por escrito. Parcelamos em até 12x no cartão ou com condição especial no Pix.",
  },
  {
    id: "q3",
    question: "Vocês aceitam convênio odontológico?",
    answer:
      "Nosso atendimento é particular para garantir tempo dedicado e materiais de primeira linha, mas emitimos nota fiscal e documentação completa para você solicitar reembolso no seu plano quando aplicável.",
  },
  {
    id: "q4",
    question: "O que está incluso na primeira consulta de avaliação?",
    answer:
      "Conversa clínica sem pressa, exame detalhado, escaneamento intraoral 3D e plano de tratamento personalizado com prazos e investimento claro — sem obrigação de fechar na hora.",
  },
];

export function buildClinicWhatsAppText(input: {
  treatment: string;
  shiftLabel: string;
  attendanceType: "particular" | "reembolso";
  patientName: string;
}): string {
  const lines = [
    "Olá *Clínica Alvorada*! Gostaria de agendar uma consulta de avaliação:",
    "",
    `Interesse principal: *${input.treatment}*`,
    `Turno preferido: *${input.shiftLabel}*`,
    `Atendimento: *${input.attendanceType === "particular" ? "Particular" : "Particular (com nota para reembolso de convênio)"}*`,
  ];
  if (input.patientName.trim()) {
    lines.push(`Nome: ${input.patientName.trim()}`);
  }
  lines.push("");
  lines.push("Quais horários vocês têm disponíveis nesta semana?");
  return lines.join("\n");
}
