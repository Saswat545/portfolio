'use strict';
document.documentElement.classList.add('js');
const toggle = document.getElementById('menu-toggle');
const nav = document.getElementById('site-nav');
function closeMenu() {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open navigation');
}
toggle.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(opened));
  toggle.setAttribute('aria-label', opened ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    closeMenu();
    toggle.focus();
  }
});
const graph = document.getElementById('github-contributions');
const fallback = document.getElementById('github-chart-fallback');
function unavailable() {
  graph.hidden = true;
  fallback.hidden = false;
}
graph.addEventListener('error', unavailable);
if (graph.complete && graph.naturalWidth === 0) unavailable();
const year = document.getElementById('year');
year.textContent = String(new Date().getFullYear());
if ('IntersectionObserver' in window) {
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      links.forEach(link => link.classList.toggle('current', link.hash === '#' + entry.target.id));
    }
  }, { rootMargin: '-20% 0px -60% 0px' });
  links.forEach(link => {
    const section = document.querySelector(link.hash);
    if (section) observer.observe(section);
  });
}
