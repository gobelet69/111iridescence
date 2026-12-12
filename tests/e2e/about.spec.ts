import { expect, test } from '@playwright/test';

test('about presents the anonymous developer profile and AI disclosure in French', async ({ page }) => {
  await page.goto('/fr/a-propos');
  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { level: 1 })).toHaveText('À propos de 111iridescence');
  for (const name of ['Informatique et cybersécurité', 'Rust et technologies natives d’Apple', 'Pratiques de développement']) {
    await expect(main.getByRole('heading', { name })).toBeVisible();
  }
  await expect(main.locator('#ai-process')).toContainText('intelligence artificielle');
  await expect(main).toContainText('Master en cybersécurité');
  await expect(main.getByRole('link', { name: 'Voir mes projets sur GitHub' })).toHaveAttribute('href', 'https://github.com/gobelet69');
  await expect(main.getByRole('link', { name: 'Voir les applications' })).toHaveAttribute('href', '/fr/apps');
  await expect(main).not.toContainText(/Théo|Theo|Deville/i);
});
