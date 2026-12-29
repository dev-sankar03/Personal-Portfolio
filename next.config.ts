import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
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
