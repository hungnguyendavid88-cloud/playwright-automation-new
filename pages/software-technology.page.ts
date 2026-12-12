import type { Locator, Page } from '@playwright/test';

export class SoftwareTechnologyPage {
  readonly mainHeading: Locator;
  readonly demoLink: Locator;
  readonly contactLink: Locator;

  constructor(private readonly page: Page) {
    this.mainHeading = page.getByRole('heading', { level: 1 });
    // The page repeats the Get a Demo CTA; any one of them is enough to assert on.
    // eslint-disable-next-line playwright/no-nth-methods
    this.demoLink = page.getByRole('main').getByRole('link', { name: /Get a Demo/ }).first();
    this.contactLink = page.getByRole('link', { name: /Chat With Our Team/ });
  }

  sectionHeading(name: string): Locator {
    return this.page.getByRole('heading', { level: 2, name });
  }

  faqQuestion(name: string): Locator {
    return this.page.getByRole('heading', { level: 3, name });
  }
}
