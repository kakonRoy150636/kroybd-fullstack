import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["src/**/*.test.ts"],
    environment: "node",
  },
  resolve: {
    alias: [{ find: "@/", replacement: new URL("./src/", import.meta.url).pathname }],
  },
});
