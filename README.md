# World IT website redesign

The code-only website for [worldit.ar](https://worldit.ar/). It uses plain HTML, CSS and JavaScript, with a small Node.js build to generate static pages. There are no runtime package dependencies.

## Run locally

With Node.js 22 or newer:

```sh
npm run preview         # build and serve at http://127.0.0.1:4173
npm test                # build and verify pages, paths and assets
```

Service content lives in `src/content.mjs`, page markup in `src/templates.mjs`, and shared UI in `src/ui.mjs`. Browser code and local media are in `public/assets/`. The generated site goes in `dist/` and is not committed.

## Review scope

- The new home page prioritizes service discovery and quotes without an autoplay slider. The layout extends to individual services, archives, search and the 404 page.
- `/servicios/` groups all five services. `/buscar/` searches their summaries and keywords, and old home-page search URLs still work. Existing service, category and archive URLs are unchanged.
- The live site's WhatsApp number, email address and existing Formspree receiver are preserved. The form uses native HTML and JavaScript without plugins or an SDK. There is no tracking or WordPress comment submission.
- The saved browser snapshot is excluded from Git and Vercel. Non-production builds are marked `noindex` and block crawling. The production build publishes canonical `worldit.ar` URLs and a sitemap for the home, catalog and services.

## Deploy

The official `Vleoh/worldit` repository is connected to the `worldit` Vercel project. Push a release branch and verify that preview before integrating it into `main`, which deploys to the existing domain. The release requires no DNS changes.

## Keep the baseline

The `replica-v1` tag is the before-redesign reference. Keep it unchanged and use separate Vercel previews to test changes before releasing them to the live site.

```sh
git diff replica-v1..main
```
