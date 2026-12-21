// @ts-check
import { defineConfig } from "astro/config";

import cloudflare from "@astrojs/cloudflare";
import sitemap from "@astrojs/sitemap";
import { imageConfig } from "./src/utils/image-config";

// https://astro.build/config
export default defineConfig({
  site: "https://vidzro.com",
  trailingSlash: "never",
  image: {
    service: {
      entrypoint: "astro/assets/services/sharp",
      config: imageConfig,
    },
  },

  integrations: [
    sitemap({ filter: (url) => !/^\/404(?:\.html)?\/?$/.test(new URL(url).pathname) }),
  ],


  adapter: cloudflare(),
});
