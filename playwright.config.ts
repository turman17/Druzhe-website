import { defineConfig, devices } from '@playwright/test';

// Tests run against the static export (`npm run build` first) served like GitHub Pages.
// PORT picks the static server's port so parallel runs don't collide (default 3005).
// To test `next dev` instead: BASE_URL=http://localhost:3000/Druzhe-website/ npm test
const PORT = Number(process.env.PORT ?? 3005);
const BASE_URL = process.env.BASE_URL ?? `http://localhost:${PORT}/Druzhe-website/`;

export default defineConfig({
  testDir: './tests',
  reporter: 'list',
  fullyParallel: true,
  use: { baseURL: BASE_URL, channel: 'chrome' },
  webServer: process.env.BASE_URL
    ? undefined
    : { command: `node scripts/serve-out.mjs ${PORT}`, url: BASE_URL, reuseExistingServer: true },
  projects: [
    {
      name: 'desktop-chrome',
      use: { ...devices['Desktop Chrome'], channel: 'chrome', viewport: { width: 1440, height: 900 } },
    },
  ],
});
