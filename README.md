# World IT website replica

A code-only baseline of [worldit.com.ar](https://worldit.com.ar/) for review before any redesign. It uses plain HTML, CSS and JavaScript, with a small Node.js build to generate static pages. There are no runtime or package dependencies.

## Run locally

With Node.js 22 or newer:

```sh
npm run preview         # build and serve at http://127.0.0.1:4173
npm test                # build and verify pages, paths and assets
```

Service content lives in `src/content.mjs`, shared markup in `src/templates.mjs`, and browser code and local media in `public/assets/`. The generated site goes in `dist/` and is not committed.

## Review scope

- The home page, both hero slides, five service pages, archive/category pages and search are reproduced from the original site and the local browser snapshot.
- The original hero buttons and sample social links did not have destinations. The hero buttons now use the same WhatsApp number already on the site; unconfigured social icons are decorative.
- WordPress comment submission was not migrated. The footer uses a solid background because the original background was not in the snapshot. No messages, tracking or submissions run through the preview.
- The saved browser snapshot is excluded from Git and Vercel. The preview is marked `noindex` and should not be promoted to the live domain.

## Keep the baseline

The `replica-v1` tag is the before-redesign reference. Create a branch from that tag for further changes, use one Conventional Commit per reviewable change, and use Vercel Preview deployments to compare iterations without replacing the live site.

```sh
git switch -c redesign replica-v1
git diff replica-v1...HEAD
```
