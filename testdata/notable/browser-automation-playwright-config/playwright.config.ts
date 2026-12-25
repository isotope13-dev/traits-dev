import { defineConfig } from "@playwright/test";

export default defineConfig({
  use: {
    launchOptions: {
      ignoreDefaultArgs: ["--enable-automation"],
    },
  },
});
