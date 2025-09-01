const { test, expect } = require('@playwright/test');

test('navigates to Pattern Matcher panel', async ({ page }) => {
  await page.goto('file://' + require('path').join(__dirname, '../../dist/index.html'));
  await page.click('#nav-pattern');
  await expect(page.locator('text=Pattern Matcher')).toBeVisible();
});