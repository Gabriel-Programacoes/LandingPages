import type { Metadata } from "next";
import { Bebas_Neue, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Brasa62Landing from "@/components/brasa62/Brasa62Landing";
import "@/components/brasa62/brasa62.css";

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-b62-display",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-b62-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  variable: "--font-b62-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Brasa 62 — Smash Burger & Delivery Direto no WhatsApp",
  description:
    "Cardápio digital com comanda térmica ao vivo, personalização de smash burgers e pedido formatado direto no WhatsApp em Aparecida e Goiânia.",
  openGraph: {
    title: "Brasa 62 — Smash Burger & Delivery Direto no WhatsApp",
    description:
      "Cardápio digital com comanda térmica ao vivo e pedido formatado direto no WhatsApp.",
    images: [{ url: "/previews/brasa62.jpg", width: 1200, height: 750 }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/previews/brasa62.jpg"],
  },
};

export default function Brasa62Page() {
  return (
    <div className={`${bebasNeue.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <Brasa62Landing />
    </div>
  );
}
