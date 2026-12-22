import './style.css';
import './identity.css';
import './nav.js';
import './assistant.js';

document.documentElement.classList.add('js');

/* Thématiques — accordéon compact sur téléphone, toutes les fiches restent visibles sur grand écran. */
const themes = document.querySelector('.themes');
const themeDetails = themes ? [...themes.querySelectorAll('details')] : [];
const compactThemes = window.matchMedia('(max-width: 760px)');
const syncThemeAccordion = () => {
  if (compactThemes.matches) themeDetails.forEach((item, index) => { item.open = index === 0; });
  else themeDetails.forEach(item => { item.open = true; });
};
if (themeDetails.length) {
  syncThemeAccordion();
  compactThemes.addEventListener('change', syncThemeAccordion);
  themeDetails.forEach(item => item.addEventListener('toggle', () => {
    if (!compactThemes.matches || !item.open) return;
    themeDetails.forEach(other => { if (other !== item) other.open = false; });
  }));
}

/* Révélations d'entrée — discrètes, une seule fois par élément. */
const reveal = new IntersectionObserver((entries, self) => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  entry.target.classList.add('shown');
  self.unobserve(entry.target);
}), { threshold: .05, rootMargin: '0px 0px -5% 0px' });
document.querySelectorAll('.reveal').forEach(el => reveal.observe(el));

/* Déclaration — chaque mot passe du gris au noir dans l'ordre de lecture. */
const statement = document.querySelector('[data-statement]');
if (statement) {
  const words = statement.textContent.trim().split(/\s+/);
  statement.textContent = '';
  words.forEach((word, index) => {
    const span = document.createElement('span');
    span.className = 'w';
    span.textContent = index === words.length - 1 ? word : `${word} `;
    statement.append(span);
  });
  const wordObserver = new IntersectionObserver((entries, self) => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const spans = [...statement.querySelectorAll('.w')];
    spans.forEach((span, index) => setTimeout(() => span.classList.add('on'), index * 45));
    self.disconnect();
  }), { threshold: .4 });
  wordObserver.observe(statement);
}

/* Aperçu du parcours en modale — la page d'accueil n'est pas quittée. */
const apercu = document.querySelector('#apercu');
// Les liens gardent une destination réelle : sans script, ils mènent au formulaire.
document.querySelectorAll('#open-apercu, [data-open-apercu]').forEach(trigger => trigger.addEventListener('click', event => {
  event.preventDefault();
  apercu.showModal();
}));
document.querySelectorAll('#close-apercu, [data-close-apercu]').forEach(button => button.addEventListener('click', () => apercu.close()));
apercu?.addEventListener('click', event => { if (event.target === apercu) apercu.close(); });

