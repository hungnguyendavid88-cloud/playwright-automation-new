import { test, expect } from '@playwright/test';
import { DocsPage } from '../pages/docs.page';

test.describe('Docs', () => {
  test('intro page shows the Installation heading', async ({ page }) => {
    const docs = new DocsPage(page);
    await docs.goto();
    await expect(docs.heading).toHaveText('Installation');
  });

  test('sidebar links to the Writing tests guide', async ({ page }) => {
    const docs = new DocsPage(page);
    await docs.goto();
    await docs.sidebar.getByRole('link', { name: 'Writing tests' }).click();
    await expect(page).toHaveURL(/writing-tests/);
    await expect(docs.heading).toHaveText('Writing tests');
  });

  test('search returns results for "locators"', async ({ page }) => {
    const docs = new DocsPage(page);
    await docs.goto();
    await docs.search('locators');
    await expect(page.locator('.DocSearch-Hit').first()).toBeVisible();
  });
});
