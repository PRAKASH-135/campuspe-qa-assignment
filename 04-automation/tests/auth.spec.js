const { test, expect } = require('@playwright/test');
require('dotenv').config();
const { TEST_EMAIL, TEST_PASSWORD } = process.env;

async function openLogin(page) {
  await page.goto('/');
  // TODO: adjust to the real login entry point
  await page.getByRole('link', { name: /log ?in|sign ?in/i }).first().click();
}

test.describe('Authentication', () => {
  test('TC-003 empty login shows validation', async ({ page }) => {
    await openLogin(page);
    await page.getByRole('button', { name: /log ?in|sign ?in|submit/i }).click();
    await expect(page.getByText(/required|enter|invalid/i).first()).toBeVisible();
  });

  test('TC-002 wrong password rejected', async ({ page }) => {
    await openLogin(page);
    await page.getByLabel(/email/i).fill(TEST_EMAIL || 'nobody@example.com');
    await page.getByLabel(/password/i).fill('Wrong#Pass123');
    await page.getByRole('button', { name: /log ?in|sign ?in|submit/i }).click();
    await expect(page.getByText(/invalid|incorrect|wrong|failed/i).first()).toBeVisible();
  });

  test('TC-001 valid login', async ({ page }) => {
    test.skip(!TEST_EMAIL || !TEST_PASSWORD, 'Set credentials in .env');
    await openLogin(page);
    await page.getByLabel(/email/i).fill(TEST_EMAIL);
    await page.getByLabel(/password/i).fill(TEST_PASSWORD);
    await page.getByRole('button', { name: /log ?in|sign ?in|submit/i }).click();
    await expect(page).not.toHaveURL(/login|signin/i);
  });
});
