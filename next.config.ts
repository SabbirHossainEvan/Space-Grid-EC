import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Produce a self-contained server (server.js + minimal traced node_modules)
  // so the ZCode Sites cloud can run `node server.js` without a full install.
  output: "standalone",
  // Allow the sandbox gateway (which sends a different Host header) to access
  // the dev server without tripping Next.js' allowed-dev-origins check.
  allowedDevOrigins: ["*"],
  // Tailwind CSS v4 must run through its Turbopack loader so directives such
  // as @theme are expanded and utility classes are emitted.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
      },
    ],
  },
};

export default withNextIntl(nextConfig);
