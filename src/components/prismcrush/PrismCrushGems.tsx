"use client";

export type GemKind = "star" | "heart" | "butterfly" | "emerald" | "pearl";

export interface StampedGem {
  id: number;
  chapter: number;
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  kind: GemKind;
  rot: number;
  scale: number;
}

export function CrystalGemSvg({
  kind,
  size = 42,
}: {
  kind: GemKind;
  size?: number;
}) {
  switch (kind) {
    case "star":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M32 2L39.5 24.5L62 32L39.5 39.5L32 62L24.5 39.5L2 32L24.5 24.5L32 2Z"
            fill="#F8FBFF"
            stroke="#07050A"
            strokeWidth="2"
          />
          <path
            d="M32 10L36.5 27.5L54 32L36.5 36.5L32 54L27.5 36.5L10 32L27.5 27.5L32 10Z"
            fill="#C7D8EB"
          />
          <polygon points="32,20 38,32 32,44 26,32" fill="#FF47AB" />
          <circle cx="32" cy="32" r="3.5" fill="#FFFFFF" />
        </svg>
      );

    case "heart":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M32 56C32 56 8 40.5 8 22.5C8 14.5 14.2 9 21.5 9C26.2 9 30 11.4 32 15.2C34 11.4 37.8 9 42.5 9C49.8 9 56 14.5 56 22.5C56 40.5 32 56 32 56Z"
            fill="#E7EEF7"
            stroke="#07050A"
            strokeWidth="2"
          />
          <polygon points="32,18 46,24 32,48 18,24" fill="#FFFFFF" />
          <polygon points="32,18 46,24 32,31" fill="#A9BCD4" />
          <polygon points="32,18 18,24 32,31" fill="#D5E3F2" />
          <polygon points="32,31 46,24 32,48" fill="#8EA5C2" />
          <circle cx="24" cy="21" r="2.5" fill="#FFFFFF" />
        </svg>
      );

    case "butterfly":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M31 30C24 14 8 10 8 24C8 33 17 36 27 35C16 38 11 46 18 52C24 57 30 48 31 38Z"
            fill="#2ED9FF"
            stroke="#07050A"
            strokeWidth="2"
          />
          <path
            d="M33 30C40 14 56 10 56 24C56 33 47 36 37 35C48 38 53 46 46 52C40 57 34 48 33 38Z"
            fill="#2ED9FF"
            stroke="#07050A"
            strokeWidth="2"
          />
          <polygon points="15,23 26,27 20,31" fill="#FFFFFF" />
          <polygon points="49,23 38,27 44,31" fill="#FFFFFF" />
          <rect
            x="29.5"
            y="20"
            width="5"
            height="25"
            rx="2.5"
            fill="#07050A"
          />
          <circle cx="32" cy="24" r="2" fill="#FF47AB" />
          <circle cx="32" cy="32" r="2" fill="#FFFFFF" />
        </svg>
      );

    case "emerald":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
        >
          <polygon
            points="20,6 44,6 54,16 54,48 44,58 20,58 10,48 10,16"
            fill="#FF47AB"
            stroke="#07050A"
            strokeWidth="2"
          />
          <polygon
            points="24,14 40,14 46,20 46,44 40,50 24,50 18,44 18,20"
            fill="#FF9AD2"
          />
          <polygon points="24,14 40,14 36,22 28,22" fill="#FFFFFF" />
          <polygon points="10,16 18,20 18,44 10,48" fill="#C41472" />
          <line x1="20" y1="6" x2="24" y2="14" stroke="#07050A" strokeWidth="1.5" />
          <line x1="44" y1="6" x2="40" y2="14" stroke="#07050A" strokeWidth="1.5" />
          <line x1="44" y1="58" x2="40" y2="50" stroke="#07050A" strokeWidth="1.5" />
          <line x1="20" y1="58" x2="24" y2="50" stroke="#07050A" strokeWidth="1.5" />
        </svg>
      );

    case "pearl":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="32" cy="18" r="10" fill="#FFF7FB" stroke="#07050A" strokeWidth="2" />
          <circle cx="20" cy="36" r="10" fill="#F2E4EE" stroke="#07050A" strokeWidth="2" />
          <circle cx="44" cy="36" r="10" fill="#FFF7FB" stroke="#07050A" strokeWidth="2" />
          <circle cx="32" cy="31" r="7" fill="#FF47AB" stroke="#07050A" strokeWidth="2" />
          <circle cx="29" cy="15" r="3" fill="#FFFFFF" />
          <circle cx="17" cy="33" r="3" fill="#FFFFFF" />
          <circle cx="41" cy="33" r="3" fill="#FFFFFF" />
        </svg>
      );
  }
}
