import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import ProductPage from '../../src/components/pages/ProductPage.astro';
import { getApp } from '../../src/data/apps';

describe('product page compositions', () => {
  it.each([
    ['iridescence-pdf-reader', 'Your whole project, in one window.', 'Keep your notes next to the page', 'annotations-light.webp'],
    ['quickpad', 'One editor. A view for each file.', 'Keep the file the way you found it.', 'json-light.webp'],
  ])('renders guided features, a real screenshot and a release link for %s', async (slug, first, second, screenshot) => {
    const app = getApp(slug, 'en');
    const container = await AstroContainer.create();
    const html = await container.renderToString(ProductPage, { props: { app, locale: 'en' } });

    expect(html).toContain(first);
    expect(html).toContain(second);
    expect(html).toContain(screenshot);
    expect(html).toContain(`href="https://github.com/${app.repository}/releases"`);
    expect(html).toContain(`data-release-slug="${slug}"`);
    expect(html).toContain('SoftwareApplication');
    expect(html).toContain('href="#performance"');
  });
});
