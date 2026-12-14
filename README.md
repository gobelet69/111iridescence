# 111iridescence

Source for [111iridescence.org](https://111iridescence.org), the bilingual site for Iridescence PDF Reader and QuickPad. Astro builds the pages and a Cloudflare Worker serves them, looks up the latest downloads on GitHub and handles `/admin`.

## Run locally

Use Node.js 22.23.4 or newer.

```sh
npm ci
SKIP_GITHUB_SYNC=1 npm run dev
```

Open [localhost:4321](http://localhost:4321). Product copy is in `src/i18n/products.ts`, and screenshots are in `public/apps`.

## Checks

```sh
SKIP_GITHUB_SYNC=1 npm test
```

Pushes to `main` run the checks and publish to Cloudflare through the [Publish workflow](.github/workflows/publish.yml).
