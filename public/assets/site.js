const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const scrollBehavior = () => reducedMotion.matches ? 'instant' : 'smooth';

const dialog = document.querySelector('.search-dialog');
for (const button of document.querySelectorAll('[data-search-open]')) {
  button.addEventListener('click', () => {
    if (dialog.open) return;
    dialog.showModal();
    dialog.querySelector('input').focus();
  });
}
dialog.querySelector('[data-search-close]').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

const menuButtons = [...document.querySelectorAll('[data-menu-button]')];
function togglePanel(button, expanded) {
  button.setAttribute('aria-expanded', String(expanded));
  document.getElementById(button.getAttribute('aria-controls')).hidden = !expanded;
}
for (const button of menuButtons) {
  button.addEventListener('click', () => {
    const expanded = button.getAttribute('aria-expanded') === 'false';
    menuButtons.forEach((item) => togglePanel(item, item === button && expanded));
  });
}
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || dialog.open) return;
  const openMenu = menuButtons.find((button) => button.getAttribute('aria-expanded') === 'true');
  if (openMenu) {
    togglePanel(openMenu, false);
    openMenu.focus();
  }
});

function setupHero(hero) {
  const slides = [...hero.querySelectorAll('.hero-slide')];
  const buttons = [...hero.querySelectorAll('[data-hero-step]')];
  const pause = hero.querySelector('[data-hero-pause]');
  let current = 0;
  let timer;
  let touchStart;
  let userControlled = false;

  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== current; });
  }

  function schedule() {
    clearTimeout(timer);
    pause.hidden = reducedMotion.matches;
    pause.textContent = userControlled ? 'Reproducir carrusel' : 'Pausar carrusel';
    if (!userControlled && !reducedMotion.matches && !document.hidden && !hero.matches(':hover, :focus-within')) {
      timer = setTimeout(() => { show(current + 1); schedule(); }, 9000);
    }
  }

  function step(direction) {
    userControlled = true;
    show(current + direction);
    schedule();
  }

  for (const button of buttons) {
    button.hidden = false;
    button.addEventListener('click', () => step(Number(button.dataset.heroStep)));
  }
  pause.addEventListener('click', () => { userControlled = !userControlled; schedule(); });
  for (const name of ['mouseenter', 'mouseleave', 'focusin', 'focusout']) hero.addEventListener(name, () => queueMicrotask(schedule));
  document.addEventListener('visibilitychange', schedule);
  reducedMotion.addEventListener('change', schedule);
  hero.addEventListener('touchstart', (event) => { touchStart = event.changedTouches[0]; }, { passive: true });
  hero.addEventListener('touchend', (event) => {
    if (!touchStart) return;
    const { clientX, clientY } = event.changedTouches[0];
    const dx = clientX - touchStart.clientX;
    const dy = clientY - touchStart.clientY;
    touchStart = undefined;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) step(-Math.sign(dx));
  }, { passive: true });
  schedule();
}

function setupPostCarousel(carousel) {
  const track = carousel.querySelector('.post-track');
  const cards = [...track.children];
  let requested = null;
  carousel.querySelector('.post-controls').hidden = false;

  function step(direction) {
    const spacing = cards[1].offsetLeft - cards[0].offsetLeft;
    const max = Math.round((track.scrollWidth - track.clientWidth) / spacing);
    const visible = requested ?? Math.round(track.scrollLeft / spacing);
    requested = (visible + direction + max + 1) % (max + 1);
    track.scrollTo({ left: requested * spacing, behavior: scrollBehavior() });
  }

  for (const button of carousel.querySelectorAll('[data-post-step]')) {
    button.addEventListener('click', () => step(Number(button.dataset.postStep)));
  }
  track.addEventListener('scrollend', () => { requested = null; });
  track.addEventListener('pointerdown', () => { requested = null; });
  window.addEventListener('resize', () => { requested = null; });
}

const query = new URLSearchParams(location.search).get('s')?.trim();
const results = document.querySelector('[data-search-results]');
const hero = document.querySelector('[data-hero]');
if (query && results) {
  const normalize = (text) => text.toLocaleLowerCase('es').normalize('NFD').replace(/\p{Diacritic}/gu, '');
  const terms = normalize(query).split(/\s+/);
  let matches = 0;
  for (const entry of results.querySelectorAll('[data-post-search]')) {
    const content = normalize(entry.querySelector('.post-title').textContent + ' ' + entry.querySelector('.post-content').textContent);
    entry.hidden = !terms.every((term) => content.includes(term));
    if (!entry.hidden) matches++;
  }
  results.querySelector('[data-search-empty]').hidden = matches > 0;
  results.querySelector('[data-search-title]').textContent = `Resultados de búsqueda: ${query}`;
  for (const input of document.querySelectorAll('.search-form input')) input.value = query;
  hero.hidden = true;
  document.querySelector('[data-home-about]').hidden = true;
  results.hidden = false;
  document.title = `Buscar: ${query} – WORLD IT`;
} else if (hero) {
  setupHero(hero);
  setupPostCarousel(document.querySelector('[data-post-carousel]'));
}

document.querySelector('[data-year]').textContent = new Date().getFullYear();
const backToTop = document.querySelector('.back-to-top');
function showBackToTop() { backToTop.hidden = window.scrollY < 500; }
window.addEventListener('scroll', showBackToTop, { passive: true });
showBackToTop();
