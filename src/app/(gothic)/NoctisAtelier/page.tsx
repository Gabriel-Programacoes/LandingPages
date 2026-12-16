import type { Metadata } from "next";
import {
  UnifrakturMaguntia,
  EB_Garamond,
  Cinzel_Decorative,
} from "next/font/google";
import NoctisLanding from "@/components/noctis/NoctisLanding";
import "./noctis.css";

const unifraktur = UnifrakturMaguntia({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-no-gothic",
  display: "swap",
});

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-no-serif",
  display: "swap",
});

const cinzelDeco = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-no-roman",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NoctisAtelier — Casa de Perfumaria Gótica & Grimório Olfativo",
  description:
    "Elixires noturnos em vidro obsidiana, silhuetas em chiaroscuro, filigranas de prata e rituais olfativos sob arcos de catedral.",
  alternates: {
    canonical: "/NoctisAtelier",
  },
};

export default function NoctisAtelierPage() {
  return (
    <div
      className={`${unifraktur.variable} ${ebGaramond.variable} ${cinzelDeco.variable} no-root`}
    >
      <NoctisLanding />
    </div>
  );
}
