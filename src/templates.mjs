import { archiveFor, categories, contactEndpoint, displayPhone, email, services, whatsapp } from './content.mjs';
import { archiveLinks, breadcrumbs, button, escapeHtml, eyebrow, icon, layout, photo, searchForm, serviceGrid, whatsappFor } from './ui.mjs';

const heroImage = {
  file: 'hero-cabling.webp',
  alt: '',
  width: 1573,
  height: 1077,
};

function hero() {
  return `<section class="hero" aria-labelledby="home-title">
  <div class="hero-media">${photo(heroImage, { priority: true })}</div>
  <div class="hero-grid-texture" aria-hidden="true"></div>
  <div class="container hero-inner">
    <div class="hero-content">
      ${eyebrow('Instalaciones tecnológicas para empresas')}
      <h1 id="home-title">Infraestructura que <span>conecta.</span></h1>
      <p class="hero-description">Instalamos y mantenemos redes, cableado y equipos para que tu empresa esté conectada, desde la oficina hasta la sala técnica.</p>
      <div class="actions">
        ${button('Solicitar cotización', '#contacto', { variant: 'accent' })}
        ${button('Explorar servicios', '#servicios', { variant: 'outline' })}
      </div>
    </div>
    <div class="hero-caption" aria-hidden="true"><span class="hero-caption-line"></span>REDES E INFRAESTRUCTURA</div>
  </div>
</section>`;
}

function shortcuts() {
  const items = [
    ['network', 'Redes y conectividad', 'Cableado, fibra óptica y Wi-Fi'],
    ['server', 'Salas y centros de datos', 'Infraestructura para equipos'],
    ['camera', 'Seguridad y control', 'Sistemas de videovigilancia'],
  ];
  return `<nav class="specialties" aria-label="Áreas de servicio">
  <div class="container specialty-grid">${items.map(([key, heading, note]) => `<a href="#servicio-${key}" class="specialty">
    <span class="specialty-mark">${icon(key)}</span><span><strong>${heading}</strong><span class="specialty-description">${note}</span></span>
  </a>`).join('')}</div>
</nav>`;
}

function about() {
  const image = {
    file: 'data-center-2.webp',
    alt: 'Equipos y canalizaciones instalados en una sala técnica',
    width: 1200,
    height: 1600,
  };
  const topics = [
    ['Oficinas y espacios de trabajo', 'Conectividad y equipamiento para el uso diario.'],
    ['Salas técnicas y centros de datos', 'Organización de equipos, racks y cableado.'],
    ['Redes interiores y exteriores', 'Puntos de acceso y fibra para distintos espacios.'],
  ];
  return `<section class="section about-section" id="nosotros" aria-labelledby="about-title">
  <div class="container about-grid">
    <figure class="about-media">${photo(image)}<figcaption><span>WORLD IT</span> Equipamiento de red</figcaption></figure>
    <div class="about-content">
      ${eyebrow('Sobre World IT')}
      <h2 id="about-title">Conectamos los espacios donde trabaja tu empresa.</h2>
      <p>World IT nace para ayudar a las empresas a organizar su infraestructura y conectar sus telecomunicaciones. Instalamos desde el cableado hasta los equipos que hacen funcionar la red.</p>
      <ul class="about-points">${topics.map(([name, copy]) => `<li><span class="check-icon">${icon('check')}</span><div><strong>${name}</strong><p>${copy}</p></div></li>`).join('')}</ul>
    </div>
  </div>
</section>`;
}

function requestForm() {
  return `<div class="container quote-section">
  <div class="quote-panel" id="formulario">
    <div class="quote-intro">
      ${eyebrow('Solicitud de cotización')}
      <h3 id="quote-title">Cuéntanos sobre tu proyecto</h3>
      <p>Los campos marcados con asterisco son obligatorios.</p>
    </div>
    <form class="quote-form" action="${contactEndpoint}" method="post" aria-labelledby="quote-title" data-quote-form>
      <div class="quote-fields">
        <label>Nombre <span aria-hidden="true">*</span><input name="name" type="text" autocomplete="name" maxlength="120" required></label>
        <label>Correo electrónico <span aria-hidden="true">*</span><input name="email" type="email" autocomplete="email" maxlength="254" required></label>
        <label class="field-wide">Empresa<input name="company" type="text" autocomplete="organization" maxlength="160"></label>
        <label class="field-wide">Detalles del proyecto <span aria-hidden="true">*</span><textarea name="message" rows="5" maxlength="4000" required></textarea></label>
      </div>
      <button class="button button--primary" type="submit">Enviar solicitud</button>
      <p class="quote-status" role="status" data-quote-status></p>
    </form>
  </div>
</div>`;
}

function contact({ showForm = false } = {}) {
  return `<section class="section contact-section" id="contacto" aria-labelledby="contact-title">
  <span class="legacy-anchor" id="contact" aria-hidden="true"></span>
  <div class="container contact-panel">
    <div class="contact-copy">
      ${eyebrow('Contacto')}
      <h2 id="contact-title">Hablemos de tu próxima instalación.</h2>
      <p>Para preparar una cotización, nos ayuda conocer el tipo de instalación, la ubicación y el alcance del trabajo.</p>
    </div>
    <div class="contact-methods">
      <a href="${whatsapp}" class="contact-method contact-method--accent"><span class="contact-method-icon">${icon('whatsapp')}</span><span><strong>Escribir por WhatsApp</strong><span>${displayPhone}</span></span></a>
      <a href="mailto:${email}" class="contact-method"><span class="contact-method-icon">${icon('mail')}</span><span><strong>Enviar un correo</strong><span>${email}</span></span></a>
      <a class="quote-link" href="${showForm ? '#formulario' : '/#formulario'}">Completar el formulario</a>
    </div>
  </div>
  ${showForm ? requestForm() : ''}
</section>`;
}

function sectionIntro(label, title, supporting, id) {
  return `<div class="section-intro"><div>${eyebrow(label)}<h2 id="${id}">${title}</h2></div><p>${supporting}</p></div>`;
}

export function homePage() {
  return layout('World IT | Infraestructura tecnológica y telecomunicaciones', `${hero()}
${shortcuts()}
<section class="section services-section" id="servicios" aria-labelledby="services-title">
  <span class="legacy-anchor" id="services" aria-hidden="true"></span>
  <div class="container">
    ${sectionIntro('Nuestros servicios', 'Soluciones para cada parte de tu red', 'Desde el cableado inicial hasta el equipamiento y el mantenimiento, cubrimos la infraestructura que conecta tu empresa.', 'services-title')}
    ${serviceGrid(services)}
  </div>
</section>
${about()}
${contact({ showForm: true })}`, { page: 'home', publicPath: '/' });
}

function pageIntro(label, heading, copy, trail) {
  return `<section class="page-intro">
  <div class="container">
    ${breadcrumbs(trail)}
    ${eyebrow(label)}
    <h1>${escapeHtml(heading)}</h1>
    ${copy ? `<p class="page-summary">${escapeHtml(copy)}</p>` : ''}
  </div>
</section>`;
}

export function servicesPage() {
  return layout('Servicios | World IT', `
${pageIntro('Nuestros servicios', 'Soluciones de infraestructura y conectividad', 'Instalación y mantenimiento de las redes, los espacios técnicos y los equipos de tu empresa.', [['Servicios']])}
<div class="container catalog">${serviceGrid(services, { topLevel: true })}</div>
${contact()}`, { page: 'services', publicPath: '/servicios/' });
}

function serviceContent(post) {
  return post.blocks.map((block) => {
    if (typeof block === 'string') return `<p>${escapeHtml(block).replaceAll('\n', '<br>')}</p>`;
    const images = block.filter(({ file }) => file !== post.cover.file);
    if (!images.length) return '';
    return `<div class="service-gallery">${images.map((image) => `<a href="/assets/${image.file}">${photo(image)}</a>`).join('')}</div>`;
  }).join('\n');
}

export function postPage(post) {
  const archive = archiveFor(post.date);
  const others = services.filter(({ slug }) => slug !== post.slug).slice(0, 3);
  return layout(`${post.name} | World IT`, `
<section class="service-hero service-hero--${post.icon}" aria-labelledby="service-title">
  <div class="container">
    ${breadcrumbs([['Servicios', '/servicios/'], [post.name]], { dark: true })}
    <div class="service-hero-grid">
      <div class="service-hero-copy">
        <div class="service-icon">${icon(post.icon)}</div>
        ${eyebrow(post.eyebrow)}
        <h1 id="service-title">${escapeHtml(post.name)}</h1>
        <p>${escapeHtml(post.summary)}</p>
        ${button('Consultar por este servicio', whatsappFor(post.name), { variant: 'accent', symbol: 'whatsapp' })}
      </div>
      <div class="service-hero-image">${photo(post.cover, { priority: true })}</div>
    </div>
  </div>
</section>
<section class="section service-body" aria-labelledby="scope-title">
  <div class="container service-article">
    <article>
      ${eyebrow('El servicio')}
      <h2 id="scope-title">${escapeHtml(post.detailTitle)}</h2>
      ${post.detail ? `<p>${escapeHtml(post.detail)}</p>` : ''}
      ${serviceContent(post)}
      <p class="service-archive"><a href="${archive.path}">${archive.label}</a> <span>·</span> <a href="/category/${post.category}/">${escapeHtml(categories[post.category])}</a></p>
    </article>
    <aside class="service-aside" aria-labelledby="includes-title">
      <h2 id="includes-title">Áreas del servicio</h2>
      <ul>${post.tags.map((tag) => `<li>${icon('check')}${escapeHtml(tag)}</li>`).join('')}</ul>
    </aside>
  </div>
</section>
<section class="section related-section" aria-labelledby="related-title"><div class="container">
  <div class="related-intro"><div>${eyebrow('También te puede interesar')}<h2 id="related-title">Otros servicios</h2></div>${button('Ver todos los servicios', '/servicios/', { variant: 'neutral' })}</div>
  ${serviceGrid(others)}
</div></section>
${contact()}`, { page: 'services', description: post.summary, publicPath: `/${post.slug}/` });
}

export function searchPage() {
  return layout('Buscar servicios | World IT', `
${pageIntro('Servicios', 'Buscador de servicios', 'Encuentra un servicio por nombre, equipo o tipo de instalación.', [['Buscar']])}
<section class="container catalog search-section" aria-labelledby="result-heading">
  ${searchForm()}
  <h2 id="result-heading">Todos los servicios</h2>
  <p class="search-count" role="status" data-search-count></p>
  <p class="search-empty" data-search-empty hidden>No encontramos coincidencias. Puedes intentar con una palabra más general o consultar el catálogo completo.</p>
  ${serviceGrid(services)}
  <noscript><p>El filtro necesita JavaScript. El listado de arriba muestra todos los servicios.</p></noscript>
</section>`, { page: 'search' });
}

export function listingPage(title, trail, entries) {
  return layout(`${title} | World IT`, `
${pageIntro('Archivo de publicaciones', title, 'Publicaciones del sitio sobre instalaciones y servicios de World IT.', trail)}
<div class="container catalog archive-catalog">${archiveLinks()}${serviceGrid(entries, { topLevel: true })}</div>`);
}

export function notFoundPage() {
  return layout('Página no encontrada | World IT', `
${pageIntro('Error 404', 'Página no encontrada', 'La dirección puede haber cambiado. Vuelve al inicio o explora nuestros servicios.', [['Página no encontrada']])}
<div class="container catalog"><div class="actions">${button('Volver al inicio', '/') }${button('Ver servicios', '/servicios/', { variant: 'neutral' })}</div></div>`);
}
