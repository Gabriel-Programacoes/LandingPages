import type { Metadata } from "next";
import { Archivo_Black, Plus_Jakarta_Sans, Space_Mono } from "next/font/google";
import Navalha62Landing from "@/components/navalha62/Navalha62Landing";
import "@/components/navalha62/navalha62.css";

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-n62-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-n62-sans",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-n62-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Navalha 62 — Barbearia Urbana & Agendamento 24h no WhatsApp",
  description:
    "Agende seu corte degradê ou barba em 20 segundos sem cadastro: escolha serviço, barbeiro e horário e confirme direto no WhatsApp.",
};

export default function Navalha62Page() {
  return (
    <div className={`${archivoBlack.variable} ${plusJakarta.variable} ${spaceMono.variable}`}>
      <Navalha62Landing />
    </div>
  );
}
