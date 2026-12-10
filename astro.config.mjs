import { defineConfig } from "astro/config";

import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://jaebradley.github.io",
  base: "/me",
  integrations: [sitemap()],
});