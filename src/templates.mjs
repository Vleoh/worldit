import { about, archiveFor, archives, categories, email, phone, posts, slides, whatsapp } from './content.mjs';

const symbols = {
  search: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  whatsapp: '<path d="M7 19 3.5 20l1-3.5a8 8 0 1 1 2.5 2.5Z"/><path d="M9 8c0 4 3 7 7 7m-7-7 1 2-1 1m7 4-2-1-1 1"/>',
  share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8 11 8-5m-8 7 8 5"/>',
  twitter: '<path fill="currentColor" stroke="none" d="M22 5.9a8 8 0 0 1-2.4.7 4.1 4.1 0 0 0 1.8-2.3 8.5 8.5 0 0 1-2.7 1 4.2 4.2 0 0 0-7.1 3.8A11.8 11.8 0 0 1 3 4.7a4.2 4.2 0 0 0 1.3 5.6 4.2 4.2 0 0 1-1.9-.5 4.2 4.2 0 0 0 3.4 4.2 4.2 4.2 0 0 1-1.9.1 4.2 4.2 0 0 0 3.9 2.9 8.4 8.4 0 0 1-6 1.7A11.8 11.8 0 0 0 20 8.6v-.5a8.2 8.2 0 0 0 2-2.2Z"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  more: '<circle cx="12" cy="5" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="12" cy="19" r="1.4"/>',
  left: '<path d="m14.5 6-6 6 6 6"/>',
  right: '<path d="m9.5 6 6 6-6 6"/>',
  up: '<path d="m6 15 6-6 6 6"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
};

const svg = (name) => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${symbols[name]}</svg>`;
export const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);

const contactLinks = `<a href="mailto:${email}">${svg('mail')}${email}</a><a href="${whatsapp}">${svg('whatsapp')}${phone}</a>`;
const social = `<div class="social" aria-hidden="true"><span>${svg('share')}</span><span>f</span><span>G⁺</span><span>${svg('twitter')}</span><span>in</span><span>Bē</span></div>`;

function searchForm(id) {
  return `<form class="search-form" action="/" method="get" role="search">
  <label class="visually-hidden" for="${id}">Buscar</label>
  <input id="${id}" type="search" name="s" placeholder="Buscar …" required>
  <button type="submit">Buscar</button>
</form>`;
}

function header() {
  return `<a class="skip-link" href="#content">Saltar al contenido</a>
<header class="site-header">
  <div class="top"><div class="container top-inner">${social}<div class="contact">${contactLinks}</div></div></div>
  <div class="container header-main">
    <a class="brand" href="/" aria-label="WORLD IT — Inicio"><img src="/assets/logo.jpg" alt="WORLD IT · Instalaciones Tecnológicas" width="1723" height="688"></a>
    <div class="header-actions">
      <button class="icon-button desktop-search" type="button" data-search-open aria-label="Buscar">${svg('search')}</button>
      <div class="mobile-actions">
        <button class="icon-button" data-menu-button type="button" aria-label="Menú" aria-controls="mobile-menu" aria-expanded="false">${svg('menu')}</button>
        <button class="icon-button mobile-contact-button" data-menu-button type="button" aria-label="Contacto" aria-controls="mobile-contact" aria-expanded="false">${svg('more')}</button>
      </div>
    </div>
    <nav id="mobile-menu" class="mobile-panel" aria-label="Menú principal" hidden><a href="/">Inicio</a><button type="button" data-search-open>Buscar ${svg('search')}</button></nav>
    <div id="mobile-contact" class="mobile-panel" hidden><div class="contact">${contactLinks}</div></div>
  </div>
</header>
<dialog class="search-dialog" aria-label="Buscar en el sitio">
  <button type="button" class="icon-button close-search" data-search-close aria-label="Cerrar búsqueda">${svg('close')}</button>
  ${searchForm('header-search')}
</dialog>`;
}

function footer() {
  return `<footer class="site-footer">
  <div class="container footer-main"><a class="footer-whatsapp" href="${whatsapp}" aria-label="Contactar por WhatsApp">${svg('whatsapp')}</a><div class="footer-search"><h2>Buscar</h2>${searchForm('footer-search')}</div></div>
  <div class="footer-bottom"><div class="container footer-row">
    <a href="/" class="footer-logo"><img src="/assets/logo-white.png" alt="WORLD IT — Inicio" width="445" height="175" loading="lazy"></a>
    ${social}<small>Copyright © <span data-year>2026</span> WORLD IT</small>
  </div></div>
</footer>
<a href="#content" class="back-to-top" aria-label="Volver al contenido" hidden>${svg('up')}</a>`;
}

export function layout(title, body) {
  return `<!doctype html>
<html lang="es-AR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta name="description" content="WORLD IT — Instalaciones tecnológicas y telecomunicaciones.">
  <title>${escapeHtml(title)}</title>
  <link rel="icon" href="/assets/logo.jpg">
  <link rel="stylesheet" href="/assets/site.css">
  <script type="module" src="/assets/site.js"></script>
</head>
<body>
${header()}
<main id="content" tabindex="-1">${body}</main>
${footer()}
</body>
</html>\n`;
}

function hero() {
  return `<section class="hero" data-hero aria-label="Instalaciones tecnológicas" aria-roledescription="carrusel">
${slides.map((slide, i) => `<div class="hero-slide" role="group" aria-label="${i + 1} de ${slides.length}"${i ? ' hidden' : ''}>
  <img class="hero-photo" src="/assets/${slide.image}" width="1573" height="1077" alt="" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>
  <div class="hero-overlay"><div class="container hero-inner"><div class="hero-copy">
    <p class="eyebrow">${escapeHtml(slide.eyebrow)}</p>
    <${i ? 'h2' : 'h1'} class="hero-title">${escapeHtml(slide.title)}${slide.accent ? `<br><span>${escapeHtml(slide.accent)}</span>` : ''}</${i ? 'h2' : 'h1'}>
    <p class="hero-description">${escapeHtml(slide.text)}</p>
    <a class="hero-cta" href="${whatsapp}">${escapeHtml(slide.action)}<span>${svg('right')}</span></a>
  </div></div></div>
</div>`).join('\n')}
  <button class="hero-arrow hero-prev" type="button" data-hero-step="-1" aria-label="Anterior" hidden>${svg('left')}</button>
  <button class="hero-arrow hero-next" type="button" data-hero-step="1" aria-label="Siguiente" hidden>${svg('right')}</button>
  <button class="hero-pause" type="button" data-hero-pause hidden>Pausar carrusel</button>
</section>`;
}

function bodyBlocks(blocks) {
  return blocks.map((block) => typeof block === 'string'
    ? `<p>${escapeHtml(block).replaceAll('\n', '<br>')}</p>`
    : `<div class="pictures${block.length > 1 ? ' pictures-pair' : ''}">${block.map(({ file, alt, width, height }) => `<a href="/assets/${file}"><img src="/assets/${file}" alt="${escapeHtml(alt)}" width="${width}" height="${height}" loading="lazy" decoding="async"></a>`).join('')}</div>`).join('\n');
}

function card(post, { single = false, number } = {}) {
  const day = Number(post.date.slice(-2));
  const archive = archiveFor(post.date);
  const title = escapeHtml(post.title);
  return `<article class="post-card">
  <a class="post-date" href="${archive.path}"><time datetime="${post.date}"><strong>${day}</strong><small>${archive.month}, 2022</small></time></a>
  <h2 class="post-title">${single ? title : `<a href="/${post.slug}/">${title}</a>`}</h2>
  <div class="post-content">${bodyBlocks(post.blocks)}</div>
  ${number ? `<div class="post-number" aria-hidden="true">${String(number).padStart(2, '0')}</div>` : ''}
</article>`;
}

export function homePage() {
  return layout('WORLD IT – TELECOMUNICACIONES', `${hero()}
<section class="about" data-home-about aria-labelledby="about-title">
  <div class="container">
    <div class="about-intro"><h2 id="about-title">¿Quiénes somos?</h2><div class="divider" aria-hidden="true"><b></b></div><p>${escapeHtml(about)}</p></div>
    <section class="post-carousel" data-post-carousel aria-label="Servicios" aria-roledescription="carrusel">
      <div class="post-track" tabindex="0" aria-label="Publicaciones">${posts.map((post, i) => card(post, { number: i + 1 })).join('\n')}</div>
      <div class="post-controls" hidden>
        <button type="button" data-post-step="-1" aria-label="Servicios anteriores">${svg('left')}</button>
        <button type="button" data-post-step="1" aria-label="Servicios siguientes">${svg('right')}</button>
      </div>
    </section>
  </div>
</section>
<section data-search-results hidden>
  ${banner('<span data-search-title>Buscar</span>', [])}
  <div class="container page-columns"><div id="search-results"><p data-search-empty>No se encontraron resultados.</p>${posts.map((post) => `<div data-post-search>${card(post)}</div>`).join('\n')}</div>${sidebar()}</div>
</section>`);
}

function banner(title, trail) {
  return `<div class="page-banner"><div class="container"><h1>${title}</h1>
  <nav aria-label="Ruta de navegación"><a href="/">Inicio</a>${trail.map(([label, path]) => `<span aria-hidden="true"> – </span>${path ? `<a href="${path}">${escapeHtml(label)}</a>` : `<span aria-current="page">${escapeHtml(label)}</span>`}`).join('')}</nav>
  </div></div>`;
}

function sidebar() {
  return `<aside class="sidebar" aria-label="Buscar y archivos"><section><h2>Buscar</h2>${searchForm('sidebar-search')}</section>
  <section><h2>Archives</h2><ul>${archives.map(({ path, label }) => `<li><a href="${path}">${label}</a></li>`).join('')}</ul></section></aside>`;
}

export function postPage(post) {
  return layout(`${post.title} – WORLD IT`, `${banner(escapeHtml(post.title), [[categories[post.category], `/category/${post.category}/`], [post.title]])}
<div class="container page-columns"><div class="post-list">${card(post, { single: true })}</div>${sidebar()}</div>`);
}

export function listingPage(title, trail, entries) {
  return layout(`${title} – WORLD IT`, `${banner(escapeHtml(title), trail)}
<div class="container page-columns"><div class="post-list">${entries.map((post) => card(post)).join('\n')}</div>${sidebar()}</div>`);
}

export function notFoundPage() {
  return layout('Página no encontrada – WORLD IT', `${banner('Página no encontrada', [])}<div class="container not-found"><p>La página que buscás no está disponible.</p><a href="/">Volver al inicio</a></div>`);
}
