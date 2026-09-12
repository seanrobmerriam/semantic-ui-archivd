import { defineConfig } from "@playwright/test";
export default defineConfig({
  workers: 2,
  testDir: "./tests/components",
  use: { baseURL: "http://localhost:4321" },
});
