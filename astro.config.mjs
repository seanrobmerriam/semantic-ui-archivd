// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";

export default defineConfig({
  integrations: [react()],
  vite: {
    plugins: [
      {
        name: "asu-separate-mode-cache",
        // Astro check uses production mode. Keep its optimized React runtime
        // separate from a concurrently running development server.
        config(_config, { mode }) {
          return { cacheDir: `node_modules/.vite/${mode}` };
        },
      },
    ],
  },
});
