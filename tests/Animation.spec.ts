import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://assessment.pathstone.bornwest.io/');
  await expect(page.getByRole('button', { name: 'Start your Assessment' })).toBeVisible();
  await page.getByRole('button', { name: 'Start your Assessment' }).click();
  await page.locator('g:nth-child(10) > .chart-section').click();
});