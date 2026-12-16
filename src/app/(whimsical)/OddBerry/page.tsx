import type { Metadata } from "next";
import { Silkscreen, Cormorant_Garamond, Courier_Prime } from "next/font/google";
import OddBerryLanding from "@/components/oddberry/OddBerryLanding";
import "./oddberry.css";

const silkscreen = Silkscreen({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-ob-pixel",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-ob-serif",
  display: "swap",
});

const courierPrime = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-ob-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "OddBerry — Refrigerantes Botânicos Estranhamente Bons",
  description:
    "Estúdio indie de bebidas botânicas artesanais com estética Whimsical, stop-motion, Morango Disco, Yuzu Picante e Cereja Elétrica.",
  alternates: {
    canonical: "/OddBerry",
  },
};

export default function OddBerryPage() {
  return (
    <div
      className={`${silkscreen.variable} ${cormorant.variable} ${courierPrime.variable} ob-root`}
    >
      <OddBerryLanding />
    </div>
  );
}
