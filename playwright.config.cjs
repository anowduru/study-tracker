const { defineConfig } = require("@playwright/test");
module.exports = defineConfig({
  testDir: "./test",
  testMatch: "*.spec.cjs",
  timeout: 45000,
  workers: 1,
  retries: 0,
  reporter: "list",
  use: { baseURL: "http://127.0.0.1:4317", headless: true },
  webServer: {
    command: "node scripts/preview.cjs",
    url: "http://127.0.0.1:4317",
    reuseExistingServer: false,
    timeout: 90000
  }
});
