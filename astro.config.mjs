import { defineConfig } from "astro/config";

import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://jaebradley.github.io/me",
  base: "",
  integrations: [sitemap()],
});