import { defineConfig } from "@uxfront/unframework/config";

// The spike compiles only the targets the new library needs.
export default defineConfig({
  targets: ["react", "vue", "astro"],
  srcDir: "src/components",
  outDir: "generated",
});
