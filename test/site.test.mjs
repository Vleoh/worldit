import assert from 'node:assert/strict';
import { access, readdir, readFile } from 'node:fs/promises';
import { join, resolve, dirname } from 'node:path';
import test from 'node:test';
import { archives, categories, posts } from '../src/content.mjs';
import { canonicalFor, crawlerFiles, siteOrigin } from '../src/deployment.mjs';
import { matchesSearch, searchTerms } from '../public/assets/search.js';

const dist = resolve('dist');
const html = (file) => readFile(join(dist, file), 'utf8');

test('the original service, category and archive routes have complete static pages', async () => {
  for (const post of posts) {
    const page = await html(`${post.slug}/index.html`);
    assert.ok(page.includes(`<title>${post.name} | World IT</title>`));
    assert.ok(page.includes(post.detailTitle));
    assert.ok(page.includes(`/assets/${post.cover.file}`));
    assert.match(page, /https:\/\/wa\.me\/5491122743626\?text=/);
    const assets = post.blocks.filter(Array.isArray).flat();
    for (const { file } of assets) assert.ok(page.includes(`/assets/${file}`));
  }
  for (const archive of archives) await access(join(dist, archive.path, 'index.html'));
  for (const slug of Object.keys(categories)) await access(join(dist, 'category', slug, 'index.html'));
  assert.match(await html('404.html'), /Página no encontrada/);
});

test('the redesigned home and catalog expose all five services and verified contact methods', async () => {
  const home = await html('index.html');
  const catalog = await html('servicios/index.html');
  assert.match(home, /Infraestructura que <span>conecta\.<\/span>/);
  assert.match(home, /id="nosotros"/);
  assert.match(home, /id="contacto"/);
  assert.match(home, /Solicitar cotización/);
  assert.match(home, /https:\/\/wa\.me\/5491122743626/);
  assert.match(home, /mailto:info@worldit.com.ar/);
  assert.doesNotMatch(home, /541155990107/);
  for (const post of posts) {
    assert.ok(home.includes(`href="/${post.slug}/"`));
    assert.ok(catalog.includes(`href="/${post.slug}/"`));
  }
  assert.doesNotMatch(home, /data-hero-step|owl-carousel|toolkit-hover/);
});

test('the live contact form and the shared legacy contact links are preserved', async () => {
  const home = await html('index.html');
  assert.match(home, /id="contact"/);
  assert.match(home, /id="formulario"/);
  assert.match(home, /action="https:\/\/formspree\.io\/f\/xrbgpljq" method="post"/);
  for (const field of ['name', 'email', 'company', 'message']) {
    assert.ok(home.includes(`name="${field}"`));
  }
});

test('search supports accents, Wi-Fi variants and multi-term matches', async () => {
  const search = await html('buscar/index.html');
  assert.match(search, /action="\/buscar\/" method="get"/);
  assert.equal([...search.matchAll(/data-service-item/g)].length, posts.length);
  assert.deepEqual(searchTerms('  FIBRA óptica  '), ['fibra', 'optica']);
  assert.ok(matchesSearch('Instalación de Wi-Fi interior y exterior', searchTerms('wifi exterior')));
  assert.ok(matchesSearch('Fibra óptica', searchTerms('fibra optica')));
  assert.equal(matchesSearch('Centro de datos', searchTerms('datos videovigilancia')), false);
});

test('production alone publishes canonical URLs and a sitemap for public routes', () => {
  assert.equal(canonicalFor('/servicios/', 'production'), `${siteOrigin}/servicios/`);
  assert.equal(canonicalFor('/servicios/', 'preview'), null);
  assert.equal(canonicalFor(undefined, 'production'), null);
  assert.equal(canonicalFor('/', 'development'), null);
  assert.deepEqual(crawlerFiles(['/'], 'preview'), { 'robots.txt': 'User-agent: *\nDisallow: /\n' });
  const files = crawlerFiles(['/', '/servicios/'], 'production');
  assert.match(files['robots.txt'], /Sitemap: https:\/\/worldit\.ar\/sitemap\.xml/);
  assert.match(files['sitemap.xml'], /<loc>https:\/\/worldit\.ar\/servicios\/<\/loc>/);
});

test('each page has one H1, appropriate indexing, unique IDs and valid local navigation', async () => {
  const publicFiles = new Set(['index.html', 'servicios/index.html', ...posts.map((post) => `${post.slug}/index.html`)]);
  const files = (await readdir(dist, { recursive: true })).filter((file) => file.endsWith('.html'));
  for (const file of files) {
    const source = await html(file);
    const normalized = file.replaceAll('\\', '/');
    if (process.env.VERCEL_ENV === 'production' && publicFiles.has(normalized)) {
      assert.match(source, /<link rel="canonical" href="https:\/\/worldit\.ar\//);
      assert.doesNotMatch(source, /noindex/);
    } else {
      assert.match(source, /<meta name="robots" content="noindex, nofollow">/);
    }
    assert.doesNotMatch(source, /wp-content|wp-includes|jquery|owl\.carousel/i);
    assert.equal([...source.matchAll(/<h1(?:\s|>)/g)].length, 1, file);
    const ids = [...source.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
    assert.equal(new Set(ids).size, ids.length, file);
    const links = [...source.matchAll(/\b(?:href|src|action)="([/#][^"?]*)"/g)];
    for (const [, link] of links) {
      const [url, anchor] = link.split('#');
      const path = !url ? file : url.endsWith('/') ? `${url}index.html` : url;
      try { await access(join(dist, path)); }
      catch { assert.fail(`${file} references missing ${link}`); }
      if (anchor) assert.ok((await html(path)).includes(`id="${anchor}"`), `${file} references missing ${link}`);
    }
  }
  const cssPath = 'assets/site.css';
  for (const [, url] of (await html(cssPath)).matchAll(/url\(([^)]+)\)/g)) {
    await access(join(dist, dirname(cssPath), url));
  }
});
