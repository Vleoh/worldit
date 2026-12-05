# World IT website redesign

A code-only redesign of [worldit.com.ar](https://worldit.com.ar/) on the `redesign` branch. It uses plain HTML, CSS and JavaScript, with a small Node.js build to generate static pages. There are no runtime or package dependencies.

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
- The saved browser snapshot is excluded from Git and Vercel. The preview is marked `noindex` and should not be promoted to the live domain.

## Keep the baseline

The `replica-v1` tag is the before-redesign reference. Keep it unchanged and use separate Vercel review deployments for design iterations without replacing the live site.

```sh
git switch redesign
git diff replica-v1...redesign
```
