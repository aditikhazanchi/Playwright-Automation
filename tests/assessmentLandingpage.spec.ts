import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://assessment.pathstone.bornwest.io/');
  await expect(page.getByRole('heading')).toContainText('Clarify the lifeyou prefer.');
  await expect(page.getByRole('button', { name: 'Start your Assessment' })).toBeVisible();
});