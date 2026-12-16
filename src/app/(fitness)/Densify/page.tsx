import type { Metadata } from "next";
import { Barlow_Condensed, DM_Sans, Roboto_Mono } from "next/font/google";
import DensifyLanding from "@/components/densify/DensifyLanding";
import "./densify.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-df-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-df-body",
  display: "swap",
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-df-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Densify — Protocolo de Hipertrofia em 40 Minutos",
  description:
    "Sistema de treino de alta densidade e bancada biomecânica Mifflin-St Jeor + ISSN para hipertrofia real em blocos de 20, 40 ou 60 minutos.",
  alternates: {
    canonical: "/Densify",
  },
};

export default function DensifyPage() {
  return (
    <div
      className={`${barlowCondensed.variable} ${dmSans.variable} ${robotoMono.variable} df-root`}
    >
      <DensifyLanding />
    </div>
  );
}
