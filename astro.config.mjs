// @ts-check
import { defineConfig, sessionDrivers } from "astro/config";

import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
  site: "https://hellorobin.cc",
  // The old pages are now sections of the home page.
  redirects: {
    "/projects": "/#projects",
    "/arc": "/#work",
    "/connect": "/#contact",
  },
  session: {
    driver: sessionDrivers.lruCache(),
  },
  adapter: cloudflare(),
});
