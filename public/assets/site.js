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
