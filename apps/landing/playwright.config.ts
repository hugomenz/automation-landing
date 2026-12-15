import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  timeout: 40_000,
  retries: 0,
  workers: 1,
  reporter: [['list'], ['html', { outputFolder: '../../review-evidence/qa-demo/report', open: 'never' }]],
  use: { baseURL: 'http://127.0.0.1:4361', browserName: 'chromium', channel: 'chrome', trace: 'on-first-retry' },
  webServer: { command: 'node scripts/serve-prerender.mjs 4361', url: 'http://127.0.0.1:4361', timeout: 120_000, reuseExistingServer: false },
});
