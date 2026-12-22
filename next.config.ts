import type { NextConfig } from "next";
import archive from "./lib/archive.json";

const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"] } } },
  images: { deviceSizes: [360, 480, 640, 750, 900, 1080, 1280, 1536, 1800] },
  async headers() {
    // Keep resources local. The static Next.js bootstrap and styles are inline.
    // Dev uses additional connections for hot reload.
    const policy = [
      "default-src 'self'",
      "base-uri 'none'",
      "object-src 'none'",
      "frame-ancestors 'none'",
      "frame-src 'none'",
      "form-action 'none'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      "connect-src 'self'",
    ].join("; ");
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-DNS-Prefetch-Control", value: "off" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
          ...(process.env.NODE_ENV === "production"
            ? [{ key: "Content-Security-Policy", value: policy }]
            : []),
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/node/16",
        destination: "/proiecte/grow-together",
        permanent: true,
      },
      {
        source: "/node/17",
        destination: "/proiecte/create-and-belong",
        permanent: true,
      },
      {
        source: "/output/pdf/ARDOM-Grow-Together.pdf",
        destination: "/output/pdf/ARDOM-Centru-de-zi-Respiro.pdf",
        permanent: true,
      },
      ...archive
        .filter((page) => page.path !== "/node/" + page.n)
        .map((page) => ({
          source: "/node/" + page.n,
          destination: page.path,
          permanent: true,
        })),
      ...["/node/15", "/acasa"].map((source) => ({
        source,
        destination: "/",
        permanent: true,
      })),
      {
        source: "/violenta-domestica",
        destination: "/combatere-violenta-domestica",
        permanent: true,
      },
      { source: "/contact", destination: "/form/contact", permanent: true },
      { source: "/node", destination: "/proiecte", permanent: false },
    ];
  },
};
export default config;
