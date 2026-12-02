const { test, expect } = require('@playwright/test');
for (const [name, w, h] of [['mobile', 375, 812], ['tablet', 768, 1024], ['desktop', 1440, 900]]) {
  test(`TC-030 no horizontal overflow at ${name}`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h });
    await page.goto('/');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow, 'Horizontal scroll detected').toBeFalsy();
    await page.screenshot({ path: `screenshots/home-${name}.png`, fullPage: true });
  });
}
