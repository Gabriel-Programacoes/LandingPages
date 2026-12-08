import { Nunito, Archivo } from "next/font/google";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  display: "swap",
});

const archivo = Archivo({
  variable: "--font-archivo-base",
  subsets: ["latin"],
  display: "swap",
});

export default function FitnessLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${nunito.variable} ${archivo.variable}`}>
      {/* ── Liquid Glass SVG filters (static cached maps for 60fps compositing) ── */}
      <svg
        aria-hidden
        focusable="false"
        style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
      >
        <defs>
          <filter
            id="glass-distortion"
            x="-8%"
            y="-8%"
            width="116%"
            height="116%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.006 0.009"
              numOctaves="2"
              seed="17"
              result="noise"
            />
            <feGaussianBlur in="noise" stdDeviation="1.15" result="map" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="map"
              scale="15"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>

          {/* ── Original-style filter: static noise, scale=32 ── */}
          <filter id="orig-lg" x="-8%" y="-8%" width="116%" height="116%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.008 0.008"
              numOctaves="2"
              seed="92"
              result="noise"
            />
            <feGaussianBlur in="noise" stdDeviation="0.8" result="blur" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="blur"
              scale="32"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>

          {/* ── Densify filter: cached refraction map for hero/showcase surfaces ── */}
          <filter
            id="densify-lg"
            x="-8%"
            y="-8%"
            width="116%"
            height="116%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.006 0.009"
              numOctaves="2"
              seed="92"
              result="noise"
            />
            <feGaussianBlur in="noise" stdDeviation="1.15" result="map" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="map"
              scale="14"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>

          {/* Small text controls need a quieter lens so glyphs stay crisp. */}
          <filter
            id="densify-control"
            x="-6%"
            y="-6%"
            width="112%"
            height="112%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.005 0.008"
              numOctaves="1"
              seed="41"
              result="noise"
            />
            <feGaussianBlur in="noise" stdDeviation="1.4" result="map" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="map"
              scale="4"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {children}
    </div>
  );
}
