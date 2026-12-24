import { defineConfig } from "@playwright/test";
export default defineConfig({
  use: {
    baseURL: "http://127.0.0.1:4181",
    channel: process.env.BROWSER_CHANNEL,
  },
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 4181 --strictPort",
    url: "http://127.0.0.1:4181",
  },
  outputDir: "node_modules/.test-results",
});
