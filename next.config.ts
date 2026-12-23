import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow cross-origin access during development (e.g. mobile/Tailscale/LAN)
  allowedDevOrigins: [
    "100.119.24.127",
    "100.119.24.127:3000",
    "localhost",
    "localhost:3000",
    "127.0.0.1",
    "127.0.0.1:3000",
  ],

  // Strict output for Vercel serverless/edge deployment
  output: "standalone",

  // Automatically tree-shake barrel imports for icon and animation packages
  experimental: {
    optimizePackageImports: [
      "@phosphor-icons/react",
      "@icons-pack/react-simple-icons",
      "framer-motion",
    ],
  },

  // Image optimization for external assets
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "covers.openlibrary.org",
      },
    ],
  },

  // Improve build performance and catch issues early
  typescript: {
    ignoreBuildErrors: false,
  },

  // Security & static asset cache headers
  async headers() {
    return [
      {
        source: "/assets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/previews/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
