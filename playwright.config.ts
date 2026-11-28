import { defineConfig, devices } from "@playwright/test";

const localUrl = "http://localhost:3000";
const remoteUrl = process.env.BASE_URL || undefined;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: remoteUrl ?? localUrl,
    trace: "on-first-retry",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: remoteUrl
    ? undefined
    : {
        command: "pnpm dev",
        url: localUrl,
        reuseExistingServer: !process.env.CI,
      },
});
