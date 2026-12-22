import type { NextConfig } from "next";
import archive from "./lib/archive.json";

const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"] } } },
  images: { deviceSizes: [360, 480, 640, 750, 900, 1080, 1280, 1536, 1800] },
  async redirects() {
    return [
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
