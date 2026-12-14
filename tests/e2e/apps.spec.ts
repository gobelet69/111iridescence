import { expect, test } from '@playwright/test';

test('catalog lists only the two published apps and links to their technical pages', async ({ page }) => {
  await page.goto('/apps');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Applications');
  await expect(page.getByRole('article')).toHaveCount(2);
  await expect(page.getByRole('link', { name: 'Product page Iridescence PDF Reader' })).toHaveAttribute('href', '/apps/iridescence-pdf-reader');
  await expect(page.getByRole('link', { name: 'Product page QuickPad' })).toHaveAttribute('href', '/apps/quickpad');
});

for (const app of [
  { slug: 'iridescence-pdf-reader', name: 'Iridescence PDF Reader', repo: 'iridecence-pdf-reader', minimum: 14, chapters: ['workspaces', 'analysis'], headline: 'A workspace for everything you read.', screenshot: 'workspace-light.webp' },
  { slug: 'quickpad', name: 'QuickPad', repo: 'quickpad', minimum: 13, chapters: ['inspectors', 'specifications'], headline: 'Plain text. More possibilities.', screenshot: 'json-light.webp' },
]) {
  test(`${app.name} shows its workflows and a real release fallback`, async ({ page }) => {
    await page.route('**/api/releases/**', (route) => route.fulfill({ json: { available: false } }));
    await page.goto(`/apps/${app.slug}`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(app.headline);
    for (const id of app.chapters) await expect(page.locator(`#${id}`)).toBeVisible();
    await expect(page.locator('.product-hero .app-shot img')).toHaveAttribute('src', `/apps/${app.slug}/product/${app.screenshot}`);
    await expect(page.getByText(`macOS ${app.minimum} or later`, { exact: true }).first()).toBeVisible();
    await expect(page.locator('[data-release-role="link"]')).toHaveAttribute('href', `https://github.com/gobelet69/${app.repo}/releases`);
  });
}

test('release discovery times out, can retry, and exposes the verified asset and its notes', async ({ page }) => {
  // Advance the request deadline with a virtual clock rather than waiting ten seconds.
  await page.clock.install();
  let requests = 0;
  await page.route('**/api/releases/quickpad', (route) => {
    requests++;
    if (requests === 1) return;
    return route.fulfill({ json: {
      available: true, version: '1.0.0', format: 'DMG', notes: 'Synthetic QA release',
      downloadUrl: 'https://github.com/gobelet69/quickpad/releases/download/v1.0.0/QuickPad.dmg',
    } });
  });
  await page.goto('/apps/quickpad');
  const status = page.locator('[data-release-role="status"]');
  await expect(status).toHaveAttribute('data-release-state', 'loading');
  await page.clock.fastForward(10_001);
  await expect(status).toHaveAttribute('data-release-state', 'error');
  const link = page.locator('[data-release-role="link"]');
  await expect(link).toHaveAttribute('href', 'https://github.com/gobelet69/quickpad/releases');
  await page.locator('[data-release-role="retry"]').click();
  await expect(link).toHaveAttribute('href', /QuickPad\.dmg$/);
  await expect(page.locator('[data-release-role="version"]')).toHaveText('Version 1.0.0');
  await expect(status).toHaveAttribute('data-release-state', 'available');
  const notes = page.locator('.release-notes');
  await expect(notes.getByText('Synthetic QA release')).toBeHidden();
  await notes.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(notes.getByText('Synthetic QA release')).toBeVisible();
  expect(requests).toBe(2);
});
