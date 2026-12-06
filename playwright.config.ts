import { defineConfig, devices } from "@playwright/test";

const port = process.env.PORT ?? "4173";
const server = `http://127.0.0.1:${port}`;
const prefix = process.env.NEXT_PUBLIC_SITE_URL
  ? new URL(process.env.NEXT_PUBLIC_SITE_URL).pathname.replace(/\/+$/, "")
  : "";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  workers: 2,
  timeout: 45_000,
  reporter: "list",
  use: {
    ...devices["Desktop Chrome"],
    baseURL: server,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  webServer: {
    command: "node scripts/serve-static.mjs",
    url: `${server}${prefix}/`,
    reuseExistingServer: false,
    timeout: 20_000,
  },
});
