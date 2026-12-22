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

/* Sous-menus : ouverts au clic (souris, clavier, écran tactile), un seul à la fois. */
const groupes = [...document.querySelectorAll('.nav-group > button')];
const fermerGroupes = (sauf = null) => groupes.forEach(bouton => bouton !== sauf && bouton.setAttribute('aria-expanded', 'false'));
groupes.forEach(bouton => bouton.addEventListener('click', () => {
  fermerGroupes(bouton);
  bouton.setAttribute('aria-expanded', String(bouton.getAttribute('aria-expanded') !== 'true'));
}));
document.addEventListener('click', event => { if (!event.target.closest('.nav-group') || event.target.closest('.nav-group a')) fermerGroupes(); });
document.addEventListener('focusin', event => { if (!event.target.closest('.nav-group')) fermerGroupes(); });
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const ouvert = groupes.find(bouton => bouton.getAttribute('aria-expanded') === 'true');
  fermerGroupes();
  if (!nav?.classList.contains('open')) ouvert?.focus();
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
