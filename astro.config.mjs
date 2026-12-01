// @ts-check
import { defineConfig } from "astro/config";
import typo from "./integrations/typo.mjs";

export default defineConfig({
  site: "https://xomtra.com",
  trailingSlash: "always",
  build: { format: "directory" },
  compressHTML: true,
  integrations: [typo()],
  // Fonts stay separate files: the CSP allows fonts only from the site itself, not data: URIs.
  vite: { build: { assetsInlineLimit: (file) => (/\.woff2?$/.test(file) ? false : undefined) } },
});
