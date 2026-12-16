import type { ReactNode } from "react";
import { Bricolage_Grotesque, Manrope, Fira_Code } from "next/font/google";
import "./nexa.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-nx-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-nx-body",
  display: "swap",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-nx-mono",
  display: "swap",
});

export default function NexaLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className={`${bricolage.variable} ${manrope.variable} ${firaCode.variable} nx-root`}
    >
      {children}
    </div>
  );
}
