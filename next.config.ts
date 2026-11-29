import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  devIndicators: false,
  async headers() {
    const revalidateOnRequest = [
      { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
    ];

    return [
      { source: "/images/bride-parents.jpeg", headers: revalidateOnRequest },
      { source: "/images/groom-parents.jpeg", headers: revalidateOnRequest },
      { source: "/images/couple-namaste.png", headers: revalidateOnRequest },
      { source: "/images/og-image.png", headers: revalidateOnRequest },
    ];
  },
  images: {
    localPatterns: [
      { pathname: "/_next/static/media/**", search: "" },
      { pathname: "/images/**", search: "" },
    ],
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
