import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // 90 is used by the hero portrait; 75 is the default elsewhere.
  images: { qualities: [75, 90] },
  // Barrel packages: import only the icons//helpers actually used.
  experimental: {
    optimizePackageImports: ["lucide-react", "motion"],
  },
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
