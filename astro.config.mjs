import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

// Fully static site: `astro build` writes plain HTML/CSS/JS to dist/.
// Change `site` once your domain is live; it is used for the sitemap and social previews.
export default defineConfig({
  site: "https://osamafayyaz.dev",
  output: "static",
  integrations: [sitemap()],
});
