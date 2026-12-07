// @ts-check
import react from "@astrojs/react";
import vue from "@astrojs/vue";
import { defineConfig } from "astro/config";

// Every target's components come from `unframework build` (see `generated/`).
// The Unframework Astro integration is left out on purpose: it claims every
// `*.uf.tsx.css` id, which breaks the CLI output's own stylesheet imports.
export default defineConfig({
  integrations: [react(), vue()],
  server: { port: 4322 },
});
