import { expect, test } from '@playwright/test';

test('site worker keeps admin standalone and legacy roots removed', async ({ request, baseURL }) => {
  const admin = await request.get('/admin', { maxRedirects: 0 });
  expect(admin.status()).toBe(302);
  expect(admin.headers().location).toBe('https://portail.111iridescence.org/auth/login?redirect=https%3A%2F%2F111iridescence.org%2Fadmin');

  const client = await request.get('/admin/client.js');
  expect(client.status()).toBe(200);
  expect(await client.text()).toContain('/admin/api');

  for (const path of ['/todo', '/vault', '/auth', '/editor', '/pdf', '/converter', '/_portal/vault/static/app.js']) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(404);
    expect(response.headers().location, path).toBeUndefined();
  }

  const moved = await request.get('/portail/vault?folder=work', { maxRedirects: 0 });
  expect(moved.status()).toBe(308);
  expect(moved.headers().location).toBe('https://portail.111iridescence.org/vault?folder=work');

  const about = await request.get('/a-propos?source=legacy', { maxRedirects: 0 });
  expect(about.status()).toBe(308);
  expect(about.headers().location).toBe(new URL('/fr/a-propos?source=legacy', baseURL).href);
});

test('site worker exposes the current public QuickPad DMG release', async ({ request }) => {
  const response = await request.get('/api/releases/quickpad');
  const release = await response.json();

  expect(response.status()).toBe(200);
  expect(response.headers()['cache-control']).toBe('public, max-age=300, s-maxage=300');
  expect(release).toMatchObject({
    available: true,
    format: 'DMG universel',
    architecture: 'Apple Silicon et Intel',
    compatibility: 'macOS 13 ou version ultérieure',
  });
  expect(release.version).toMatch(/^\d+\.\d+\.\d+/);
  expect(release.downloadUrl).toMatch(/^https:\/\/github\.com\/gobelet69\/quickpad\/releases\/download\//);
});

test('site worker exposes the current public PDF Reader release', async ({ request }) => {
  const response = await request.get('/api/releases/iridescence-pdf-reader');
  const release = await response.json();

  expect(response.status()).toBe(200);
  expect(release).toMatchObject({
    available: true,
    compatibility: 'macOS 14 ou version ultérieure',
    architecture: 'Apple Silicon',
  });
  expect(release.version).toMatch(/^\d+\.\d+\.\d+/);
  expect(release.downloadUrl).toMatch(/^https:\/\/github\.com\/gobelet69\/iridecence-pdf-reader\/releases\/download\//);
  expect(['DMG', 'ZIP macOS']).toContain(release.format);
});

test('retired product routes redirect and both 404 pages return the right status', async ({ request }) => {
  for (const prefix of ['', '/fr']) {
    for (const slug of ['iridescence-installer', 'mass-print', 'resource-guard']) {
      const response = await request.get(`${prefix}/apps/${slug}?source=legacy`, { maxRedirects: 0 });
      expect(response.status()).toBe(308);
      expect(new URL(response.headers().location).pathname).toBe(`${prefix}/apps`);
      expect(new URL(response.headers().location).search).toBe('?source=legacy');
      expect((await request.get(`/api/releases/${slug}`)).status()).toBe(404);
    }
    for (const path of [`${prefix}/example-missing`, `${prefix}/404`]) {
      const response = await request.get(path, { maxRedirects: 0 });
      expect(response.status(), path).toBe(404);
      const html = await response.text();
      expect(html).toContain(`<html lang="${prefix ? 'fr' : 'en'}"`);
      expect(html).toContain(prefix ? 'Page introuvable' : 'Page not found');
      expect((await request.head(path, { maxRedirects: 0 })).status()).toBe(404);
    }
  }
});
