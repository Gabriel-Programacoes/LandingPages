import type { Metadata } from "next";
import { Antonio, IBM_Plex_Mono, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import OficinaFreijoLanding from "@/components/freijo/OficinaFreijoLanding";
import "@/components/freijo/freijo.css";

const antonio = Antonio({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-of-display",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-of-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-of-sans",
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-of-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Oficina Freijó — Marcenaria Autoral Sob Medida",
  description:
    "Marcenaria arquitetônica sob medida em Goiânia e Aparecida. Simule seu ambiente, metragem e chapa de MDF e envie o pré-orçamento direto no WhatsApp.",
  openGraph: {
    title: "Oficina Freijó — Marcenaria Autoral Sob Medida",
    description:
      "Simule seu ambiente, metragem e chapa de MDF e envie o pré-orçamento direto no WhatsApp.",
    images: [{ url: "/previews/oficinafreijo.jpg", width: 1200, height: 750 }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/previews/oficinafreijo.jpg"],
  },
};

export default function OficinaFreijoPage() {
  return (
    <div
      className={`${antonio.variable} ${playfair.variable} ${plusJakarta.variable} ${ibmMono.variable}`}
    >
      <OficinaFreijoLanding />
    </div>
  );
}
