// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

import sitemap from "@astrojs/sitemap";

import vercel from "@astrojs/vercel";

// https://astro.build/config
export default defineConfig({
  site: "https://eloysm.dev",
  integrations: [sitemap()],

  experimental: {
    fonts: [
      {
        provider: fontProviders.fontsource(),
        name: "Bricolage Grotesque",
        cssVariable: "--font-display",
        weights: [500, 600],
        styles: ["normal"],
        fallbacks: ["system-ui", "sans-serif"],
      },
      {
        provider: fontProviders.fontsource(),
        name: "Instrument Sans",
        cssVariable: "--font-text",
        weights: [400, 500, 600],
        styles: ["normal"],
        fallbacks: ["system-ui", "sans-serif"],
      },
    ],
  },

  vite: {
    plugins: [tailwindcss()],
  },

  i18n: {
    defaultLocale: "en",
    locales: ["en", "es"],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  adapter: vercel(),
});
