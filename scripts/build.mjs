import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { archives, categories, posts } from '../src/content.mjs';
import { crawlerFiles } from '../src/deployment.mjs';
import { homePage, listingPage, notFoundPage, postPage, searchPage, servicesPage } from '../src/templates.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const output = resolve(root, 'dist');
const pages = new Map([
  ['index.html', homePage()],
  ['servicios/index.html', servicesPage()],
  ['buscar/index.html', searchPage()],
  ['404.html', notFoundPage()],
]);

for (const post of posts) pages.set(`${post.slug}/index.html`, postPage(post));
for (const [slug, label] of Object.entries(categories)) {
  pages.set(`category/${slug}/index.html`, listingPage(label, [[label]], posts.filter((post) => post.category === slug)));
}
pages.set('2022/index.html', listingPage('Archivo del año: 2022', [['2022']], posts));
for (const archive of archives) {
  pages.set(`${archive.path.slice(1)}index.html`, listingPage(`Archivo del mes: ${archive.label}`, [['2022', '/2022/'], [archive.label]], posts.filter((post) => post.date.startsWith(archive.prefix))));
}

await rm(output, { recursive: true, force: true });
await mkdir(output);
await cp(join(root, 'public'), output, { recursive: true });
for (const [file, html] of pages) {
  const path = join(output, file);
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, html);
}
const publicPaths = ['/', '/servicios/', ...posts.map((post) => `/${post.slug}/`)];
for (const [filename, contents] of Object.entries(crawlerFiles(publicPaths))) {
  await writeFile(join(output, filename), contents);
}
console.log(`Built ${pages.size} pages in dist/`);
