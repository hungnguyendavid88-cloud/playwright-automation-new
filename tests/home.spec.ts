import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';

test.describe('Home page', () => {
  test('has Playwright in the title', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await expect(page).toHaveTitle(/Playwright/);
  });

  test('Get started link opens the intro docs', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.getStartedLink.click();
    await expect(page).toHaveURL(/intro/);
  });
});
