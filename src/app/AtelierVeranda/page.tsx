import type { Metadata } from "next";
import { Bodoni_Moda, DM_Mono, DM_Sans } from "next/font/google";
import AtelierVerandaLanding from "@/components/veranda/AtelierVerandaLanding";
import "@/components/veranda/veranda.css";

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-av-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-av-sans",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-av-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Atelier Veranda — Unhas em Gel, Cílios & Sobrancelhas",
  description:
    "Galeria de trabalhos por categoria, pacotes com economia, cupom de primeira visita e agendamento rápido direto no WhatsApp.",
  openGraph: {
    title: "Atelier Veranda — Unhas em Gel, Cílios & Sobrancelhas",
    description:
      "Galeria de trabalhos, pacotes com economia e agendamento rápido direto no WhatsApp.",
    images: [{ url: "/previews/atelierveranda.jpg", width: 1200, height: 750 }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/previews/atelierveranda.jpg"],
  },
};

export default function AtelierVerandaPage() {
  return (
    <div className={`${bodoniModa.variable} ${dmSans.variable} ${dmMono.variable}`}>
      <AtelierVerandaLanding />
    </div>
  );
}
