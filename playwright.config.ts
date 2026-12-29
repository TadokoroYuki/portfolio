import { defineConfig, devices } from '@playwright/test';

const baseURL = 'http://127.0.0.1:48172';
const chrome = {
  browserName: 'chromium' as const,
  channel: process.env.PLAYWRIGHT_USE_CHROME ? 'chrome' : undefined,
};
const phone = {
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
  deviceScaleFactor: 1,
};
const desktop = { viewport: { width: 1440, height: 1000 } };

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  workers: 2,
  reporter: 'list',
  timeout: 45000,
  use: {
    baseURL,
    colorScheme: 'light',
    screenshot: 'only-on-failure',
    reducedMotion: 'reduce',
    actionTimeout: 7000,
  },
  webServer: {
    command: 'npm run start -- --hostname 127.0.0.1 --port 48172',
    url: baseURL + '/ja',
    reuseExistingServer: false,
  },
  projects: [
    { name: 'chromium-desktop', use: { ...chrome, ...desktop } },
    { name: 'chromium-mobile', use: { ...chrome, ...phone } },
    { name: 'webkit-desktop', use: { browserName: 'webkit', ...desktop } },
    { name: 'webkit-mobile', use: { ...devices['iPhone 13'], ...phone } },
  ],
});
