import type { NextConfig } from "next";

// GitHub Pages serves a project site from /<repo>, so the build needs that
// prefix. The deploy workflow sets NEXT_PUBLIC_BASE_PATH; locally and on
// Vercel it stays empty.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  // Static hosts map /about/ to /about/index.html without any rewrites.
  trailingSlash: true,
  // A static export has no image server to optimise on request.
  images: { unoptimized: true },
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
