import { matchesSearch, searchTerms } from './search.js';

const mobileNav = document.querySelector('.mobile-nav');
if (mobileNav) {
  mobileNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) mobileNav.open = false;
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !mobileNav.open) return;
    mobileNav.open = false;
    mobileNav.querySelector('summary').focus();
  });
}

const quoteForm = document.querySelector('[data-quote-form]');
if (quoteForm) {
  const submit = quoteForm.querySelector('button[type="submit"]');
  const status = quoteForm.querySelector('[data-quote-status]');
  quoteForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submit.disabled) return;
    submit.disabled = true;
    status.dataset.state = 'pending';
    status.textContent = 'Enviando solicitud…';
    try {
      const response = await fetch(quoteForm.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(quoteForm),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error('Form submission failed');
      quoteForm.reset();
      status.dataset.state = 'success';
      status.textContent = 'Solicitud enviada. Gracias por contactarte con World IT.';
    } catch {
      status.dataset.state = 'error';
      status.textContent = 'No pudimos confirmar el envío. Puedes intentarlo más tarde o escribirnos por WhatsApp o correo.';
    } finally {
      submit.disabled = false;
    }
  });
}

const query = (new URLSearchParams(location.search).get('s') ?? '').slice(0, 120).trim();
const page = document.body.dataset.page;
const terms = searchTerms(query);

if (page === 'home' && terms.length) {
  const searchUrl = new URL('/buscar/', location.origin);
  searchUrl.searchParams.set('s', query);
  location.replace(searchUrl.href);
} else if (page === 'search') {
  const cards = [...document.querySelectorAll('[data-service-item]')];
  const count = document.querySelector('[data-search-count]');
  const empty = document.querySelector('[data-search-empty]');
  if (terms.length) {
    document.getElementById('query').value = query;
    document.getElementById('result-heading').textContent = 'Resultados para “' + query + '”';
    let matches = 0;
    for (const card of cards) {
      const text = ['title', 'summary'].map((part) => card.querySelector('[data-service-' + part + ']').textContent);
      text.push(card.querySelector('[data-search-terms]').textContent);
      card.hidden = !matchesSearch(text.join(' '), terms);
      if (!card.hidden) matches++;
    }
    count.textContent = matches === 1 ? '1 servicio encontrado' : matches + ' servicios encontrados';
    empty.hidden = matches !== 0;
  } else {
    count.textContent = cards.length + ' servicios disponibles';
  }
}
