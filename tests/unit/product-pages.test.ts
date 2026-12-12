import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import ProductPage from '../../src/components/pages/ProductPage.astro';
import { getApp } from '../../src/data/apps';

describe('product page compositions', () => {
  it.each([
    ['iridescence-pdf-reader', 'Document workspaces and tabs', 'Annotations, inspector, and local OCR', 'annotations.png'],
    ['quickpad', 'Markdown, JSON, and CSV', 'Large files and encoding safety', 'quickpad-json.png'],
  ])('renders technical chapters, a real screenshot and a release link for %s', async (slug, first, second, screenshot) => {
    const app = getApp(slug, 'en');
    const container = await AstroContainer.create();
    const html = await container.renderToString(ProductPage, { props: { app, locale: 'en' } });

    expect(html).toContain(first);
    expect(html).toContain(second);
    expect(html).toContain(screenshot);
    expect(html).toContain(`href="https://github.com/${app.repository}/releases"`);
    expect(html).toContain(`data-release-slug="${slug}"`);
    expect(html).toContain('SoftwareApplication');
  });
});
