import { defineConfig, devices } from "@playwright/test";

const port = 3210;

export default defineConfig({
  testDir: "tests/browser",
  fullyParallel: true,
  reporter: "list",
  // Uses the Chrome already installed, so there is no browser to download.
  use: { baseURL: `http://localhost:${port}`, channel: "chrome" },
  projects: [
    { name: "phone", use: { ...devices["Pixel 7"], viewport: { width: 360, height: 740 } } },
    {
      name: "laptop",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 } },
    },
  ],
  webServer: {
    command: `npm run build && npm start -- --port ${port}`,
    url: `http://localhost:${port}`,
  },
});
