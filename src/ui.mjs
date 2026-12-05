import { archives, displayPhone, email, generalDescription, whatsapp } from './content.mjs';
import { canonicalFor } from './deployment.mjs';

const icons = {
  network: '<rect x="8" y="3" width="8" height="5" rx="1"/><rect x="3" y="16" width="5" height="5" rx="1"/><rect x="16" y="16" width="5" height="5" rx="1"/><path d="M12 8v4m-6.5 4v-4h13v4"/>',
  fiber: '<path d="M4 20v-3a6 6 0 0 1 6-6h4a4 4 0 0 0 4-4V3M8 20v-2a3 3 0 0 1 3-3h3a8 8 0 0 0 8-8V5M14 3v4"/>',
  wifi: '<path d="M3 8a14 14 0 0 1 18 0M6 12a9 9 0 0 1 12 0m-9 4a4 4 0 0 1 6 0"/><circle cx="12" cy="20" r=".75"/>',
  server: '<rect x="3" y="3" width="18" height="8" rx="2"/><rect x="3" y="13" width="18" height="8" rx="2"/><path d="M7 7h.01M7 17h.01M12 7h5m-5 10h5"/>',
  camera: '<rect x="3" y="6" width="12" height="12" rx="2"/><path d="m15 10 6-3v10l-6-3"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  whatsapp: '<path d="M7 19 3.5 20l1-3.5a8 8 0 1 1 2.5 2.5Z"/><path d="M9 8c0 4 3 7 7 7m-7-7 1 2-1 1m7 4-2-1-1 1"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  search: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
};

export const icon = (name) => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
export const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

export function photo({ file, alt, width, height }, { priority = false, className = '' } = {}) {
  return `<img src="/assets/${file}" alt="${escapeHtml(alt)}" width="${width}" height="${height}"${className ? ` class="${className}"` : ''} ${priority ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
}

export function button(label, href, { variant = 'primary', symbol } = {}) {
  return `<a class="button button--${variant}" href="${escapeHtml(href)}">${symbol ? icon(symbol) : ''}<span>${escapeHtml(label)}</span></a>`;
}

export const whatsappFor = (service) => `${whatsapp}?text=${encodeURIComponent(`Hola, quisiera consultar por el servicio de ${service.toLocaleLowerCase('es-AR')}.`)}`;

function brand(footer = false) {
  return `<a class="brand${footer ? ' brand--footer' : ''}" href="/" aria-label="World IT — Inicio">
  <img src="/assets/${footer ? 'logo-white.png' : 'logo.jpg'}" width="${footer ? '445' : '1723'}" height="${footer ? '175' : '688'}" alt="World IT · Instalaciones Tecnológicas">
</a>`;
}

const nav = (current) => [
  ['Servicios', '/servicios/', current === 'services'],
  ['Nosotros', '/#nosotros', false],
  ['Contacto', '/#contacto', false],
].map(([label, href, active]) => `<a href="${href}"${active ? ' aria-current="page"' : ''}>${label}</a>`).join('');

function header(current) {
  return `<a class="skip-link" href="#content">Saltar al contenido</a>
<header class="site-header">
  <div class="container header-inner">
    ${brand()}
    <nav class="main-nav" aria-label="Navegación principal">${nav(current)}</nav>
    <div class="header-actions">
      <a class="icon-link search-link" href="/buscar/" aria-label="Buscar" title="Buscar"${current === 'search' ? ' aria-current="page"' : ''}>${icon('search')}</a>
      ${button('Solicitar cotización', '/#contacto', { variant: 'header' })}
      <details class="mobile-nav">
        <summary class="icon-link" aria-label="Menú"><span class="menu-open">${icon('menu')}</span><span class="menu-close">${icon('close')}</span></summary>
        <nav aria-label="Navegación móvil">${nav(current)}<a href="/buscar/">Buscar</a></nav>
      </details>
    </div>
  </div>
</header>`;
}

function footer() {
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-main">
      <div class="footer-brand">${brand(true)}<p>Infraestructura tecnológica y telecomunicaciones para empresas.</p></div>
      <nav aria-label="Enlaces del sitio"><h2>Explorar</h2>${nav()}<a href="/buscar/">Buscar</a></nav>
      <div class="footer-links"><h2>Contacto</h2><a href="mailto:${email}">${email}</a><a href="${whatsapp}">${displayPhone} · WhatsApp</a></div>
    </div>
    <div class="footer-bottom">
      <small>© ${new Date().getFullYear()} World IT</small>
      <a href="/2022/">Archivo de publicaciones</a>
    </div>
  </div>
</footer>`;
}

export function layout(title, content, { page = '', description = generalDescription, publicPath } = {}) {
  const canonical = canonicalFor(publicPath);
  return `<!doctype html>
<html lang="es-AR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  ${canonical ? `<link rel="canonical" href="${escapeHtml(canonical)}">` : '<meta name="robots" content="noindex, nofollow">'}
  <meta name="theme-color" content="#151619">
  <meta name="description" content="${escapeHtml(description)}">
  <title>${escapeHtml(title)}</title>
  <link rel="icon" href="/assets/logo.jpg">
  <link rel="preload" href="/assets/poppins-700.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/site.css">
  <script type="module" src="/assets/site.js"></script>
</head>
<body${page ? ` data-page="${page}"` : ''}>
${header(page)}
<main id="content" tabindex="-1">${content}</main>
${footer()}
</body>
</html>
`;
}

export function breadcrumbs(trail, { dark = false } = {}) {
  return `<nav class="breadcrumbs${dark ? ' breadcrumbs--dark' : ''}" aria-label="Ruta de navegación">
  <ol><li><a href="/">Inicio</a></li>${trail.map(([label, href]) => `<li>${icon('chevron')}${href ? `<a href="${href}">${escapeHtml(label)}</a>` : `<span aria-current="page">${escapeHtml(label)}</span>`}</li>`).join('')}</ol>
</nav>`;
}

export const eyebrow = (text) => `<p class="eyebrow">${escapeHtml(text)}</p>`;

function serviceCard(service, heading) {
  return `<article class="service-card service-card--${service.icon}" id="servicio-${service.icon}" data-service-item>
  <div class="service-card-media">${photo(service.cover)}</div>
  <div class="service-card-body">
    <div class="service-icon">${icon(service.icon)}</div>
    <${heading}><a href="/${service.slug}/" data-service-title>${escapeHtml(service.name)}</a></${heading}>
    <p data-service-summary>${escapeHtml(service.summary)}</p>
    <span class="service-details" aria-hidden="true">Ver servicio</span>
    <span hidden data-search-terms>${escapeHtml([service.title, ...service.tags].join(' '))}</span>
  </div>
</article>`;
}

export const serviceGrid = (entries, { topLevel = false } = {}) => `<div class="service-grid">${entries.map((entry) => serviceCard(entry, topLevel ? 'h2' : 'h3')).join('\n')}</div>`;

export function searchForm() {
  return `<form class="search-form" action="/buscar/" method="get" role="search">
  <label for="query">Buscar servicios</label>
  <div class="search-row">
    <input id="query" type="search" name="s" placeholder="Ej.: fibra óptica, Wi-Fi o cableado" maxlength="120" required>
    <button class="button button--primary" type="submit">${icon('search')}<span>Buscar</span></button>
  </div>
</form>`;
}

export function archiveLinks() {
  return `<nav class="archive-nav" aria-label="Archivo por mes"><a href="/2022/">Todo 2022</a>${archives.map(({ path, label }) => `<a href="${path}">${label}</a>`).join('')}</nav>`;
}
