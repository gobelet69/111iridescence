import { expect, test } from '@playwright/test';

test('homepage offers product details and direct downloads beside authentic screenshots', async ({ page }) => {
  await page.route('**/api/releases/**', (route) => route.fulfill({
    json: route.request().url().endsWith('/quickpad') ? {
      available: true,
      version: '1.0.0',
      format: 'Universal DMG',
      downloadUrl: 'https://github.com/gobelet69/quickpad/releases/download/v1.0.0/QuickPad-universal.dmg',
      notes: '',
    } : { available: false },
  }));
  await page.goto('/');
  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { level: 1 })).toHaveText('Small tools. Native to your Mac.');
  await expect(main.getByRole('table').getByRole('row')).toHaveCount(3);
  const articles = main.getByRole('article');
  await expect(articles).toHaveCount(2);
  await expect(articles.first().getByRole('link', { name: 'Discover Iridescence PDF Reader' })).toHaveAttribute('href', '/apps/iridescence-pdf-reader');
  await expect(articles.first().getByRole('link', { name: /View releases on GitHub/ })).toHaveAttribute('href', /iridecence-pdf-reader\/releases$/);
  await expect(articles.first().getByRole('img')).toHaveAttribute('src', /reader-workspace-light\.png$/);
  await expect(articles.last().getByRole('link', { name: 'Discover QuickPad' })).toHaveAttribute('href', '/apps/quickpad');
  await expect(articles.last().getByRole('link', { name: /Download for macOS/ })).toHaveAttribute('href', /QuickPad-universal\.dmg$/);
  await expect(articles.last().getByRole('img')).toHaveAttribute('src', /quickpad-main\.png$/);
  await expect(main).not.toContainText(/Mass Print|Resource Guard|Iridescence Installer|Screenshot Asset/);
});

test('missing routes serve the 404 with ways back to the site', async ({ page }) => {
  const response = await page.goto('/adresse-inconnue');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found');
  const main = page.getByRole('main');
  await expect(main.getByRole('link', { name: 'Return home' })).toHaveAttribute('href', '/');
  await expect(main.getByRole('link', { name: 'QuickPad' })).toHaveAttribute('href', '/apps/quickpad');
  await expect(main.getByRole('link', { name: 'Iridescence PDF Reader' })).toHaveAttribute('href', '/apps/iridescence-pdf-reader');
});
