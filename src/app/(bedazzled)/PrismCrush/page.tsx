import type { Metadata } from "next";
import { Syne, Playfair_Display, IBM_Plex_Mono } from "next/font/google";
import PrismCrushLanding from "@/components/prismcrush/PrismCrushLanding";
import "./prismcrush.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-pc-display",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["700", "900"],
  style: ["italic"],
  variable: "--font-pc-editorial",
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-pc-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PrismCrush — Óculos em Cromo Líquido & Joias Cravejadas",
  description:
    "Coleção limitada de óculos em cromo líquido e joias cravejadas em cristais facetados com estética Bedazzled.",
  alternates: {
    canonical: "/PrismCrush",
  },
};

export default function PrismCrushRoute() {
  return (
    <div
      className={`${syne.variable} ${playfair.variable} ${ibmMono.variable} pc-root`}
    >
      <PrismCrushLanding />
    </div>
  );
}
