import type { Metadata } from "next";
import { Azeret_Mono, Prata } from "next/font/google";
import ClinicaAlvoradaLanding from "@/components/alvorada/ClinicaAlvoradaLanding";
import "@/components/alvorada/alvorada.css";

const prata = Prata({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-ca-serif",
  display: "swap",
});

const azeretMono = Azeret_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-ca-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Clínica Alvorada | Odontologia Estética & Reabilitação 3D — Setor Marista",
  description:
    "Lentes em resina, clareamento a laser, alinhadores 3D e implantes guiados no Setor Marista. Compare resultados ilustrativos e agende sua avaliação pelo WhatsApp.",
};

export default function ClinicaAlvoradaPage() {
  return (
    <div className={`${prata.variable} ${azeretMono.variable}`}>
      <ClinicaAlvoradaLanding />
    </div>
  );
}
