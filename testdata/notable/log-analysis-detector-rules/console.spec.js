const { test, expect } = require('@playwright/test');

test('log viewer shows script URLs as text', async ({ page }) => {
  await page.goto('/logs?u=javascript:window.marker=1');
  expect(await page.evaluate(() => window.marker)).toBeUndefined();
});
