const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests",
  use: { channel: process.env.HMI_BROWSER_CHANNEL || undefined },
  workers: 2,
});
