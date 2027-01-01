import { fileURLToPath } from "node:url";

import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

// CHROME_PATH points the tests at an installed browser instead of Playwright's own download.
const executablePath = process.env.CHROME_PATH;

export default defineConfig({
  test: {
    projects: [
      { test: { name: "unit", include: ["tests/**/*.test.ts"], environment: "node" } },
      // Every story, with its accessibility checks, in each theme.
      ...["light", "dark"].map((theme) => ({
        plugins: [storybookTest({ configDir: fileURLToPath(new URL(".storybook", import.meta.url)) })],
        test: {
          name: `storybook-${theme}`,
          env: { STORYBOOK_THEME: theme },
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({ launchOptions: executablePath ? { executablePath } : {} }),
            instances: [{ browser: "chromium" as const }],
          },
        },
      })),
    ],
  },
});
