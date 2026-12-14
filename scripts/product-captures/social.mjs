import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import { readFile } from 'node:fs/promises';
import { productCopy } from '../../src/i18n/products.ts';

async function source(file, mime) {
  const bytes = await readFile(new URL(`../../public/apps/${file}`, import.meta.url));
  return `data:image/${mime};base64,${bytes.toString('base64')}`;
}
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const [slug, name, shot] of [
    ['iridescence-pdf-reader', 'Iridescence PDF Reader', 'workspace'],
    ['quickpad', 'QuickPad', 'json'],
  ]) {
    for (const locale of ['en', 'fr']) {
      const copy = productCopy(locale, slug);
      const icon = await source(`${slug}/icon-dark.png`, 'png');
      const screen = await source(`${slug}/product/${shot}-dark.webp`, 'webp');
      await page.setContent(`<!doctype html><html lang="${locale}">
        <style>
          :root { color-scheme: dark; }
          body { background: #171717; color: #fafafa; margin: 0; width: 1200px; height: 630px; overflow: hidden; }
          main { display: grid; grid-template-columns: 380px 1fr; gap: 48px; align-items: center; padding: 48px; height: 534px; }
          header { display: flex; align-items: center; gap: 14px; font: 600 21px system-ui; }
          header img { width: 56px; height: 56px; }
          h1 { font: 500 55px/1.04 Georgia; letter-spacing: -0.035em; margin: 24px 0; }
          .quickpad h1 { font: 700 54px/1.02 system-ui; }
          .domain { font: 16px ui-monospace, monospace; color: #c6c6c6; }
          .screen { display: block; width: 748px; border: 1px solid #676767; border-radius: 10px; }
        </style>
        <main class="${slug}">
          <div>
            <header><img src="${icon}" alt="">${name}</header>
            <h1>${copy.headline}</h1>
            <p class="domain">111iridescence.org</p>
          </div>
          <img class="screen" src="${screen}" alt="">
        </main>
      </html>`, { waitUntil: 'load' });
      await page.locator('.screen').evaluate((image) => image.decode());
      const output = new URL(`../../public/apps/${slug}/product/social-${locale}.jpg`, import.meta.url);
      await page.screenshot({path: fileURLToPath(output), type: 'jpeg', quality: 87});
    }
  }
} finally {
  await browser.close();
}
