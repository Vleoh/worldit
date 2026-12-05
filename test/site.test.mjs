import assert from 'node:assert/strict';
import { access, readdir, readFile } from 'node:fs/promises';
import { join, resolve, dirname } from 'node:path';
import test from 'node:test';
import { archives, categories, posts } from '../src/content.mjs';

const dist = resolve('dist');
const html = (file) => readFile(join(dist, file), 'utf8');

test('the original service, category and archive routes have complete static pages', async () => {
  for (const post of posts) {
    const page = await html(`${post.slug}/index.html`);
    assert.ok(page.includes(`<title>${post.title} – WORLD IT</title>`));
    const assets = post.blocks.filter(Array.isArray).flat();
    for (const { file } of assets) assert.ok(page.includes(`/assets/${file}`));
  }
  for (const archive of archives) await access(join(dist, archive.path, 'index.html'));
  for (const slug of Object.keys(categories)) await access(join(dist, 'category', slug, 'index.html'));
  assert.match(await html('404.html'), /Página no encontrada/);
});

test('the home keeps all five entries and real contact methods', async () => {
  const home = await html('index.html');
  assert.match(home, /¿Quiénes somos\?/);
  assert.match(home, /Quiero una cotización/);
  assert.match(home, /https:\/\/wa\.me\/541155990107/);
  assert.match(home, /mailto:info@worldit.com.ar/);
  for (const post of posts) assert.ok(home.includes(`href="/${post.slug}/"`));
});

test('every page has a no-index directive and all local links resolve', async () => {
  const files = (await readdir(dist, { recursive: true })).filter((file) => file.endsWith('.html'));
  for (const file of files) {
    const source = await html(file);
    assert.match(source, /<meta name="robots" content="noindex, nofollow">/);
    assert.doesNotMatch(source, /wp-content|wp-includes|jquery|owl\.carousel/i);
    const links = [...source.matchAll(/\b(?:href|src|action)="(\/[^"?]*)"/g)];
    for (const [, url] of links) {
      const path = url.endsWith('/') ? `${url}index.html` : url;
      try { await access(join(dist, path)); }
      catch { assert.fail(`${file} references missing ${url}`); }
    }
  }
  const cssPath = 'assets/site.css';
  for (const [, url] of (await html(cssPath)).matchAll(/url\(([^)]+)\)/g)) {
    await access(join(dist, dirname(cssPath), url));
  }
});
