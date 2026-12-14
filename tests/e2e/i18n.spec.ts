import { expect, test } from '@playwright/test';

const pairs = [
  ['/', '/fr/', 'Small tools. Native to your Mac.', 'Des outils simples, natifs sur Mac.'],
  ['/apps', '/fr/apps', 'Applications', 'Applications'],
  ['/about', '/fr/a-propos', 'About 111iridescence', 'À propos de 111iridescence'],
  ['/apps/iridescence-pdf-reader', '/fr/apps/iridescence-pdf-reader', 'A workspace for everything you read.', 'Un espace pour tout ce que vous lisez.'],
  ['/apps/quickpad', '/fr/apps/quickpad', 'Plain text. More possibilities.', 'Le texte brut, sous tous ses angles.'],
  ['/404', '/fr/404', 'Page not found', 'Page introuvable'],
] as const;

for (const [english, french, englishTitle, frenchTitle] of pairs) {
  test(`${english} switches locale in both directions and keeps query and fragment`, async ({ page }) => {
    const suffix = '?source=switch#contenu';
    await page.goto(english + suffix);
    const header = page.getByRole('banner');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(englishTitle);
    await expect(header.getByRole('link', { name: 'FR · Français' })).toHaveAttribute('href', french + suffix);
    await header.getByRole('link', { name: 'FR · Français' }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(frenchTitle);
    await expect(header.getByRole('link', { name: 'EN · English' })).toHaveAttribute('href', english + suffix);
    await header.getByRole('link', { name: 'EN · English' }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(englishTitle);
  });
}

test('the selected language persists on a new visit to the root', async ({ page }) => {
  await page.goto('/apps/quickpad');
  await page.getByRole('banner').getByRole('link', { name: 'FR · Français' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
  await page.goto('/');
  await expect(page).toHaveURL(/\/fr\/$/);
  await page.getByRole('banner').getByRole('link', { name: 'EN · English' }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('content and language navigation work without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    for (const [english, french, englishTitle, frenchTitle] of pairs) {
      for (const [path, title, other] of [[english, englishTitle, 'FR · Français'], [french, frenchTitle, 'EN · English']]) {
        await page.goto(path);
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
        await expect(page.getByRole('banner').getByRole('link', { name: other })).toBeVisible();
      }
    }
  } finally {
    await context.close();
  }
});
