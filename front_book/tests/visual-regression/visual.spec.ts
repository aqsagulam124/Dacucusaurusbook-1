import { test, expect } from '@playwright/test';

test.describe('Docusaurus Visual Regression', () => {
  test('homepage looks good', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveScreenshot('homepage.png', { fullPage: true });
  });

  test('docs intro page looks good', async ({ page }) => {
    await page.goto('/docs/intro');
    await expect(page).toHaveScreenshot('docs-intro.png', { fullPage: true });
  });

  test('blog page looks good', async ({ page }) => {
    await page.goto('/blog');
    await expect(page).toHaveScreenshot('blog-page.png', { fullPage: true });
  });
});
