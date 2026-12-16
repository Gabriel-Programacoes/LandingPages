import type { Metadata } from "next";
import { Orbitron, Exo_2, Share_Tech_Mono } from "next/font/google";
import AeroWaveDesktop from "@/components/aerowave/AeroWaveDesktop";
import "./aerowave.css";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-aw-display",
  display: "swap",
});

const exo2 = Exo_2({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-aw-body",
  display: "swap",
});

const shareTechMono = Share_Tech_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-aw-lcd",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AeroWave 2000 — AERO.OS Portable Disc Player",
  description:
    "Experiência interativa Y2K / Frutiger Aero com janelas translúcidas arrastáveis, Chrome Media Player com synth Web Audio API ao vivo e hardware AW-02.",
  alternates: {
    canonical: "/AeroWave",
  },
};

export default function AeroWavePage() {
  return (
    <div
      className={`${orbitron.variable} ${exo2.variable} ${shareTechMono.variable} aw-root`}
    >
      <AeroWaveDesktop />
    </div>
  );
}
