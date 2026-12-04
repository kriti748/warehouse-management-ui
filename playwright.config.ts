import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,

  reporter: [["list"], ["json", { outputFile: "test-results/results.json" }]],

  use: {
    baseURL: "http://localhost:5173",
    ...devices["Desktop Chrome"],
    headless: true,
  },
});
