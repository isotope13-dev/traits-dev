import { defineConfig, devices } from '@playwright/test';

// Lab hosts run self-signed certificates; the e2e run only trusts them when the
// variable is left unset by the operator.
if (process.env.NODE_TLS_REJECT_UNAUTHORIZED === undefined) {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
}

export default defineConfig({
  testDir: './e2e',
  reporter: [['list']],
  use: {
    baseURL: 'https://lab-host.example',
    trace: 'on-first-retry',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
