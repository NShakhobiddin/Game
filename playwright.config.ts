import { defineConfig } from '@playwright/test';

/** Avtomatik sinovlar: telefon o'lchamidagi oynada, yig'ilgan ilovada. */
export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 60_000,
  fullyParallel: true,
  workers: 4,
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:4173/Game/',
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    trace: 'off',
  },
  webServer: {
    command: 'npm run preview',
    url: 'http://localhost:4173/Game/',
    reuseExistingServer: true,
    timeout: 30_000,
  },
});
