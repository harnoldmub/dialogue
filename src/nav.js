/* En-tête commun à toutes les pages publiques : menu mobile et repérage de la page ou de la section courante. */
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

menu?.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('open', !open);
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menu?.setAttribute('aria-expanded', 'false');
}));
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !nav?.classList.contains('open')) return;
  nav.classList.remove('open');
  menu?.setAttribute('aria-expanded', 'false');
  menu?.focus();
});

/* Page courante : « Participer » est marqué sur /participer. */
const path = location.pathname.replace(/\/$/, '') || '/';
nav?.querySelectorAll('a').forEach(link => {
  if (new URL(link.href).pathname === path && !link.hash) link.setAttribute('aria-current', 'page');
});

/* Sur l'accueil, la section visible est marquée dans le menu. */
if (path === '/') {
  const links = [...(nav?.querySelectorAll('a[href^="/#"]') || [])];
  const sections = links.map(link => document.getElementById(link.hash.slice(1))).filter(Boolean);
  if (sections.length) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(link => link.removeAttribute('aria-current'));
        links.find(link => link.hash === `#${entry.target.id}`)?.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(section => spy.observe(section));
  }
}
