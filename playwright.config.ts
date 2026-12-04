import { defineConfig, devices } from '@playwright/test';

// Tests run against a fresh static export: the web server builds out/ and serves it like GitHub Pages.
// Locally an already running server on PORT is reused as is (rebuild yourself after changes); in CI never.
// PORT picks the static server's port so parallel runs don't collide (default 3005).
// CI uses Playwright's bundled Chromium; locally the installed Google Chrome.
// To test `next dev` instead: BASE_URL=http://localhost:3000/Druzhe-website/ npm test
const PORT = Number(process.env.PORT ?? 3005);
const CHANNEL = process.env.CI ? undefined : 'chrome';
const BASE_URL = process.env.BASE_URL ?? `http://localhost:${PORT}/Druzhe-website/`;

export default defineConfig({
  testDir: './tests',
  reporter: 'list',
  fullyParallel: true,
  use: { baseURL: BASE_URL, channel: CHANNEL },
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: `npm run build && node scripts/serve-out.mjs ${PORT}`,
        url: BASE_URL,
        reuseExistingServer: !process.env.CI,
        timeout: 300_000,
      },
  projects: [
    {
      name: 'desktop-chrome',
      use: { ...devices['Desktop Chrome'], channel: CHANNEL, viewport: { width: 1440, height: 900 } },
    },
  ],
});
