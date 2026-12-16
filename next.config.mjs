import { CATALOG_ITEMS } from "./src/data/catalog.js";

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2592000,
  },
  async redirects() {
    const productImageRedirects = CATALOG_ITEMS.flatMap((item) => {
      const oldBase = item.imageName.replace(/-delhi\.webp$/, "");
      return [
        {
          source: `/prodcut%20images/${oldBase}.png`,
          destination: item.image,
          permanent: true,
        },
        {
          source: `/prodcut%20images/${oldBase}.jpg`,
          destination: item.image,
          permanent: true,
        },
      ];
    });

    return [
      {
        source: "/banner/banner1.png",
        destination: "/banner/vape-shop-delhi-original-vapes-banner.webp",
        permanent: true,
      },
      {
        source: "/banner/banner2.png",
        destination: "/banner/vape-shop-delhi-same-day-delivery-banner.webp",
        permanent: true,
      },
      {
        source: "/banner/mobilebanner1.png",
        destination: "/banner/vape-shop-delhi-mobile-hero-banner.webp",
        permanent: true,
      },
      {
        source: "/banner/mobilebanner2.png",
        destination: "/banner/vape-shop-delhi-pod-delivery-mobile-banner.webp",
        permanent: true,
      },
      ...productImageRedirects,
    ];
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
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
