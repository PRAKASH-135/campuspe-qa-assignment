// Selectors are generic (role/label based). Inspect the real DOM and adjust before running.
const { test, expect } = require('@playwright/test');

test.describe('Smoke', () => {
  test('home page loads with a title and no console errors', async ({ page }) => {
    const errors = [];
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    const res = await page.goto('/');
    expect(res.status()).toBeLessThan(400);
    await expect(page).toHaveTitle(/.+/);
    expect(errors, `Console errors: ${errors.join(' | ')}`).toHaveLength(0);
  });

  test('TC-035 unknown route shows a not-found experience', async ({ page }) => {
    await page.goto('/this-page-does-not-exist-123');
    await expect(page.getByText(/not found|404|doesn.t exist/i).first()).toBeVisible();
  });
});
