import { defineConfig, devices } from '@playwright/test';

// Tests run against the static export (`npm run build` first) served like GitHub Pages.
// To test `next dev` instead: BASE_URL=http://localhost:3000/Druzhe-website/ npm test
const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3005/Druzhe-website/';

export default defineConfig({
  testDir: './tests',
  reporter: 'list',
  fullyParallel: true,
  use: { baseURL: BASE_URL, channel: 'chrome' },
  webServer: process.env.BASE_URL
    ? undefined
    : { command: 'node scripts/serve-out.mjs 3005', url: BASE_URL, reuseExistingServer: true },
  projects: [
    {
      name: 'desktop-chrome',
      use: { ...devices['Desktop Chrome'], channel: 'chrome', viewport: { width: 1440, height: 900 } },
    },
  ],
});
