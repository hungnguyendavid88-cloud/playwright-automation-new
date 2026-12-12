import type { Locator, Page } from '@playwright/test';
import { SoftwareTechnologyPage } from './software-technology.page';

export class HomePage {
  readonly solutionsMenu: Locator;
  readonly softwareAndTechnologyLink: Locator;

  constructor(private readonly page: Page) {
    this.solutionsMenu = page.getByRole('button', { name: 'Solutions' });
    this.softwareAndTechnologyLink = page.getByRole('link', { name: 'Software And Technology' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async openSolutionsMenu(): Promise<void> {
    // The nav opens on hover; clicking can toggle it shut again when hover already opened it.
    await this.solutionsMenu.hover();
  }

  async openSoftwareAndTechnology(): Promise<SoftwareTechnologyPage> {
    await this.openSolutionsMenu();
    await this.softwareAndTechnologyLink.click();
    return new SoftwareTechnologyPage(this.page);
  }
}
