import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Geliştirme sunucusuna telefondan yerel ağ adresiyle (ör. 192.168.1.108:3000) erişebilmek için.
  // Yalnızca geliştirme ortamını etkiler; canlı siteyle ilgisi yoktur.
  allowedDevOrigins: ["192.168.1.108", "192.168.*.*"],
  // Genel "Esanslar" sayfası yok; katalog üç kategoriye ayrıldı. Eski bağlantılar parfüm esanslarına gider (sorgu korunur).
  async redirects() {
    return [{ source: "/esanslar", destination: "/esanslar/parfum", permanent: true }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
