import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';

test.describe('Solutions > Software And Technology', () => {
  test('Solutions menu lists Software And Technology', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.openSolutionsMenu();
    await expect(home.softwareAndTechnologyLink).toBeVisible();
  });

  test('navigates to the Software And Technology page', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.openSoftwareAndTechnology();
    await expect(page).toHaveURL(/\/solutions\/industries\/software-and-technology/);
    await expect(page).toHaveTitle(/Autonomous Pentesting For Software And Technology/);
  });

  test('shows the page headline and key sections', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    const softwarePage = await home.openSoftwareAndTechnology();

    await expect(softwarePage.mainHeading).toHaveText('Assess Every Release, Not Every Year');
    for (const section of [
      'Annual Pentest Does not Reduce Exposure and Risk',
      'Assess Your Footprint with XBOW',
      'Proof From Teams That Ship Every Day',
      'Evidence for Audits and Customer Reviews',
      'Built Into How You Ship',
      'FAQ',
    ]) {
      await expect(softwarePage.sectionHeading(section)).toBeVisible();
    }
  });

  test('shows the FAQ questions', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    const softwarePage = await home.openSoftwareAndTechnology();

    await expect(
      softwarePage.faqQuestion('How is XBOW different from the scanners we already run?'),
    ).toBeVisible();
    await expect(
      softwarePage.faqQuestion('Does XBOW replace our bug bounty or our annual pentest?'),
    ).toBeVisible();
  });

  test('offers demo and contact calls to action', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    const softwarePage = await home.openSoftwareAndTechnology();

    await expect(softwarePage.demoLink).toBeVisible();
    await expect(softwarePage.contactLink).toHaveAttribute('href', '/contact');
  });
});
