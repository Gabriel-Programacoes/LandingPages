import type { Metadata } from "next";
import NexaContact from "@/components/nexa/NexaContact";

export const metadata: Metadata = {
  title: "Diagnóstico Operacional | Nexa",
  description:
    "Converse com um engenheiro de operações Nexa e mapeie seus gargalos entre CRM, financeiro, estoque e BI.",
  alternates: {
    canonical: "/Nexa/contato",
  },
};

export default function NexaContactPage() {
  return <NexaContact />;
}
