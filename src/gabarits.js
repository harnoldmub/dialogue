/*
 * Fragments communs insérés dans le HTML au moment du build (voir vite.config.js) :
 * l'en-tête est écrit une seule fois, et les actualités restent lisibles sans JavaScript.
 */
import { ACTUALITES, ETAPES, ETATS, VERIFIE_LE, dateLongue } from './contenu/actualites.js';

// Espace insécable avant la ponctuation double, pour qu'un « : » ne passe jamais seul à la ligne.
const esc = texte => String(texte).replace(/ ([:;?!»])/g, '\u00a0$1').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const lien = ({ nom, url }) => url.startsWith('http') || url.endsWith('.pdf')
  ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(nom)}<span class="sr-only"> (nouvel onglet)</span></a>`
  : `<a href="${esc(url)}">${esc(nom)}</a>`;

const entete = `<div class="state-band">
      <div class="wrap">
        <p>République démocratique du Congo</p>
        <p class="devise">Justice, Paix, Travail</p>
      </div>
    </div>

    <header class="site-header">
      <div class="wrap header-inner">
        <a class="brand" href="/" aria-label="Dialogue national, accueil"><img class="brand-logo" src="/assets/logo-dialogue-national.png" width="634" height="240" alt="Dialogue national" /></a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="nav">Menu <i aria-hidden="true"></i></button>
        <nav class="main-nav" id="nav" aria-label="Navigation principale">
          <div class="nav-group">
            <button type="button" aria-expanded="false" aria-controls="nav-dialogue">Le Dialogue</button>
            <ul id="nav-dialogue">
              <li><a href="/#dialogue">Comprendre la démarche</a></li>
              <li><a href="/actualites#etapes">Étapes du processus</a></li>
              <li><a href="/#documents">Documents de référence</a></li>
            </ul>
          </div>
          <a href="/actualites">Actualités</a>
          <a href="/#thematiques">Thématiques</a>
          <div class="nav-group">
            <button type="button" aria-expanded="false" aria-controls="nav-participer">Participer</button>
            <ul id="nav-participer">
              <li><a href="/participer">Déposer une contribution</a></li>
              <li><a href="/mentions#donnees">Protection de vos données</a></li>
              <li><a href="/mentions#accessibilite">Accessibilité</a></li>
            </ul>
          </div>
        </nav>
        <a class="btn btn-primary header-action" href="/participer">Déposer une contribution</a>
      </div>
    </header>`;

const article = (item, niveau) => `<li id="${item.id}">
              <time datetime="${item.date}">${dateLongue(item.date)}</time>
              <div>
                <${niveau}>${esc(item.titre)}</${niveau}>
                <p>${esc(item.resume)}</p>
                <p class="news-source">Source : ${item.sources.map(lien).join(', ')}</p>
              </div>
            </li>`;

const fragments = {
  entete,
  'actualites-recentes': ACTUALITES.slice(0, 3).map(item => article(item, 'h3')).join('\n            ')
    // Les identifiants servent aux liens profonds de /actualites, pas à l'extrait de l'accueil.
    .replace(/<li id="[^"]+">/g, '<li>'),
  actualites: ACTUALITES.map(item => article(item, 'h3')).join('\n            '),
  etapes: ETAPES.map(etape => `<li class="etape-${etape.etat}">
              <p class="etape-etat">${ETATS[etape.etat]}</p>
              <h3>${esc(etape.titre)}</h3>
              <p class="etape-repere">${esc(etape.repere)}</p>
              <p>${esc(etape.texte)}</p>
            </li>`).join('\n            '),
  'verifie-le': `<time datetime="${VERIFIE_LE}">${dateLongue(VERIFIE_LE)}</time>`
};

export const gabarits = () => ({
  name: 'gabarits',
  transformIndexHtml: {
    order: 'pre',
    handler: html => html.replace(/<!--\s*gabarit:([\w-]+)\s*-->/g, (_, nom) => {
      if (!(nom in fragments)) throw new Error(`Gabarit inconnu : ${nom}`);
      return fragments[nom];
    })
  }
});
