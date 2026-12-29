import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwind from "@tailwindcss/vite";
export default defineConfig({
  site: process.env.SITE_URL || "https://parchicalisthenicsitalia.com",
  devToolbar: { enabled: false },
  output: "static",
  integrations: [sitemap()],
  vite: { plugins: [tailwind()] },
});
