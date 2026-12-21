import type { Metadata } from "next";
import { Fraunces, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import Brasa62Landing from "@/components/brasa62/Brasa62Landing";
import "@/components/brasa62/brasa62.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-b62-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  variable: "--font-b62-mono",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-b62-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Brasa 62 — Smash Burger & Delivery Direto no WhatsApp",
  description:
    "Cardápio digital com comanda térmica ao vivo, personalização de smash burgers e pedido formatado direto no WhatsApp sem taxa de aplicativo.",
};

export default function Brasa62Page() {
  return (
    <div className={`${fraunces.variable} ${jetbrainsMono.variable} ${plusJakarta.variable}`}>
      <Brasa62Landing />
    </div>
  );
}
