import { defineConfig } from "@playwright/test";
import sites from "./packages/config/sites.json" with { type: "json" };
export default defineConfig({
  use: {
    baseURL: "http://127.0.0.1:4181",
    channel: process.env.BROWSER_CHANNEL,
  },
  webServer: Object.entries(sites).map(([id, site]) => ({
    command:
      "npm --prefix " +
      (id === "marketing" ? "websites/" : "apps/") +
      id +
      " run preview -- --host 127.0.0.1",
    url: "http://127.0.0.1:" + site.preview,
  })),
  outputDir: "node_modules/.test-results",
});
