import type { Locator, Page } from '@playwright/test';

export class DocsPage {
  readonly heading: Locator;
  readonly sidebar: Locator;
  readonly searchButton: Locator;
  readonly searchResults: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { level: 1 });
    this.sidebar = page.getByRole('navigation', { name: 'Docs sidebar' });
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.searchResults = page.locator('.DocSearch-Hit');
  }

  async goto(path = '/docs/intro'): Promise<void> {
    await this.page.goto(path);
  }

  async search(query: string): Promise<void> {
    await this.searchButton.click();
    await this.page.getByPlaceholder('Search docs').fill(query);
  }
}
