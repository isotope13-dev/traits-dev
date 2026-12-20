import { test, expect } from '@playwright/test';

test('checkout form validation', async ({ page }) => {
  await page.goto('https://staging.example.com/checkout');
  await page.fill('#card_number', '4242424242424242');
  await page.fill('#cvv', '123');
  await page.click('button[type="submit"]');
  await expect(page).toHaveURL(/success/);
});
