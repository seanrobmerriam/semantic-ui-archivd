import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  workers: 1,
  use: { baseURL: "http://localhost:4322" },
  // `--ignore-lock` keeps preview in the foreground: Astro 7 backgrounds it when it detects an agent.
  webServer: {
    command: "pnpm run build && pnpm exec astro preview --ignore-lock",
    url: "http://localhost:4322",
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
