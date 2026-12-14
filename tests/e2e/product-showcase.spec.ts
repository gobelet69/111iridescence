import { expect, test } from '@playwright/test';

test('QuickPad gallery works with keyboard navigation at 320px and follows site appearance', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  await page.goto('/fr/apps/quickpad');
  const tabs = page.getByRole('tablist', { name: 'Choisir un format' });
  const first = tabs.getByRole('tab', { name: 'Texte' });
  await first.focus();
  await page.keyboard.press('End');
  const html = tabs.getByRole('tab', { name: 'HTML' });
  await expect(html).toBeFocused();
  await expect(html).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tabpanel', { name: 'HTML' })).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(first).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(tabs.getByRole('tab', { name: 'Markdown' })).toBeFocused();
  await expect(page.getByRole('tabpanel', { name: 'Markdown' })).toBeVisible();
  const link = page.getByRole('tabpanel', { name: 'Markdown' }).getByRole('link', { name: 'Agrandir la capture' });
  await expect(link).toHaveAttribute('href', /markdown-light\.webp$/);
  await page.getByRole('button', { name: 'Mode sombre' }).click();
  await expect(link).toHaveAttribute('href', /markdown-dark\.webp$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('Reader fragments reveal the right workflow, and the gallery remains usable without JavaScript', async ({ page, browser, baseURL }) => {
  await page.goto('/apps/iridescence-pdf-reader#ocr');
  await expect(page.getByRole('tab', { name: 'Recognised text' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tabpanel', { name: 'Recognised text' })).toBeVisible();
  await page.getByRole('tab', { name: 'Command palette' }).click();
  await expect(page.getByRole('tabpanel', { name: 'Command palette' }).locator('kbd')).toHaveCount(4);

  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const staticPage = await context.newPage();
    await staticPage.goto('/apps/quickpad');
    await expect(staticPage.locator('#markdown')).toBeVisible();
    await expect(staticPage.locator('#csv')).toBeVisible();
    await expect(staticPage.getByRole('tablist')).toHaveCount(0);
    await expect(staticPage.locator('[data-release-role="link"]')).toHaveAttribute('href', /github\.com.*releases$/);
  } finally {
    await context.close();
  }
});
