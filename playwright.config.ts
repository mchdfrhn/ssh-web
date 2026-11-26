import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "tests/e2e",
  outputDir: "test-results",
  fullyParallel: true,
  reporter: [["list"]],
  use: { baseURL: "http://localhost:4321", ...devices["Desktop Chrome"] },
  webServer: {
    command: "npx astro preview --port 4321 --ignore-lock",
    url: "http://localhost:4321/",
    reuseExistingServer: true,
    timeout: 60_000,
  },
});
