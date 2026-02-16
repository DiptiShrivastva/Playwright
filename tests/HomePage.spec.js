import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.locator('body').click();
  await page.goto('https://the-internet.herokuapp.com/');
  await page.getByRole('link', { name: 'Challenging DOM' }).click();
  
  await page.goto('https://the-internet.herokuapp.com/');
  await page.getByRole('link', { name: 'A/B Testing' }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Elemental Selenium' }).click();
  const page1 = await page1Promise;
});