import type { Metadata } from "next";
import NexaLanding from "@/components/nexa/NexaLanding";

export const metadata: Metadata = {
  title: "Nexa — O Sistema Operacional do Seu Crescimento",
  description:
    "Conecte dados, pessoas e processos em uma arquitetura operacional criada para transformar complexidade em crescimento previsível.",
  keywords: ["gestão operacional", "automação", "business intelligence", "SaaS B2B"],
  alternates: {
    canonical: "/Nexa",
  },
};

export default function NexaPage() {
  return <NexaLanding />;
}
