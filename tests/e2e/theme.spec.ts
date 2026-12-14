import { expect, test } from '@playwright/test';

test('system theme is live, then a keyboard override persists across pages', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await page.goto('/apps/quickpad');
  const root = page.locator('html');
  const toggle = page.getByRole('button', { name: 'Dark mode' });
  const icon = page.locator('main .app-icon img:visible');
  await expect(root).toHaveCSS('color-scheme', 'dark');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(icon).toHaveAttribute('src', '/apps/quickpad/icon-dark.png');
  await expect(page.locator('#site-icon')).toHaveAttribute('href', '/favicon-111.png?v=2');

  await page.emulateMedia({ colorScheme: 'light' });
  await expect(root).toHaveCSS('color-scheme', 'light');
  await expect(icon).toHaveAttribute('src', '/apps/quickpad/icon-light.png');
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(root).toHaveCSS('color-scheme', 'dark');
  await toggle.focus();
  await page.keyboard.press('Space');
  await expect(root).toHaveCSS('color-scheme', 'light');
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('#site-icon')).toHaveAttribute('href', '/favicon-111.png?v=2');

  await page.goto('/fr/apps/iridescence-pdf-reader');
  await expect(root).toHaveCSS('color-scheme', 'light');
  await expect(page.locator('main .app-icon img:visible')).toHaveAttribute('src', '/apps/iridescence-pdf-reader/icon-light.png');
  await expect(page.locator('#site-icon')).toHaveAttribute('href', '/favicon-111.png?v=2');
  await page.getByRole('button', { name: 'Mode sombre' }).click();
  await page.reload();
  await expect(root).toHaveCSS('color-scheme', 'dark');
  await expect(page.locator('main .app-icon img:visible')).toHaveAttribute('src', '/apps/iridescence-pdf-reader/icon-dark.png');
  await expect(page.locator('#site-icon')).toHaveAttribute('href', '/favicon-111.png?v=2');
});

test('native app screenshots follow the theme on the home, catalog and product pages', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.route('**/api/releases/**', (route) => route.fulfill({ json: { available: false } }));

  async function expectScreenshots(dark: boolean, count: number) {
    const images = page.locator('.app-shot img:visible');
    await expect(images).toHaveCount(count);
    for (const image of await images.all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((img: HTMLImageElement, dark) => {
        const selected = img.closest('picture')?.querySelector('source')?.getAttribute('srcset');
        const expected = dark ? selected : img.getAttribute('src');
        const candidates = expected?.split(',').map((entry) => entry.trim().split(' ')[0]) ?? [];
        if (!dark && img.srcset) candidates.push(...img.srcset.split(',').map((entry) => entry.trim().split(' ')[0]));
        return Boolean(candidates.some((src) => img.currentSrc.endsWith(src)) && img.complete && img.naturalWidth);
      }, dark)).toBe(true);
    }
  }

  for (const [path, count] of [['/fr/', 2], ['/fr/apps', 2], ['/fr/apps/iridescence-pdf-reader', 5], ['/fr/apps/quickpad', 3]] as const) {
    await page.goto(path);
    await expectScreenshots(false, count);
    await page.getByRole('button', { name: 'Mode sombre' }).click();
    await expectScreenshots(true, count);
    await page.getByRole('button', { name: 'Mode sombre' }).click();
    await expectScreenshots(false, count);
  }
});
