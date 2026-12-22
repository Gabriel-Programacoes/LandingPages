import type { Metadata } from "next";
import Brasa62Landing from "@/components/brasa62/Brasa62Landing";
import "@/components/brasa62/brasa62.css";

export const metadata: Metadata = {
  title: "Brasa 62 — Smash Burger & Delivery Direto no WhatsApp",
  description:
    "Cardápio digital com comanda térmica ao vivo, personalização de smash burgers e pedido formatado direto no WhatsApp em Aparecida e Goiânia.",
};

export default function Brasa62Page() {
  return <Brasa62Landing />;
}
