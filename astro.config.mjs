// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://softcorex-website.softcorexsolutions.workers.dev",

  integrations: [
    sitemap()
  ],
});
