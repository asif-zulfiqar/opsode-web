import type { NextConfig } from "next";

// Static marketing site: every route is prerendered to /out at build time.
// cacheComponents and partialPrefetching are not supported with output: "export".
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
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
