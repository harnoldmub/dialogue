/*
 * Assistant : répond aux questions à partir de src/contenu/assistant.js, sources à l'appui.
 * Tout se passe dans le navigateur : la question n'est ni envoyée ni conservée.
 */
import { REPONSES, SUGGESTIONS, trouver } from './contenu/assistant.js';

const creer = (balise, attributs = {}, ...enfants) => {
  const element = document.createElement(balise);
  Object.entries(attributs).forEach(([nom, valeur]) => {
    if (nom === 'class') element.className = valeur;
    else if (nom.startsWith('on')) element.addEventListener(nom.slice(2), valeur);
    else element.setAttribute(nom, valeur);
  });
  element.append(...enfants);
  return element;
};

const insecable = texte => texte.replace(/ ([:;?!»])/g, '\u00a0$1');
const parId = id => REPONSES.find(item => item.id === id);
const fil = creer('div', { class: 'chatbot-messages', role: 'log', 'aria-label': 'Conversation', tabindex: '0' });
const champ = creer('input', { id: 'chatbot-champ', type: 'text', maxlength: '200', autocomplete: 'off', placeholder: 'Écrivez votre question', enterkeyhint: 'send' });
const fermer = creer('button', { class: 'chatbot-close', type: 'button', 'aria-label': 'Fermer l’assistant' }, '×');
const formulaire = creer('form', { class: 'chatbot-form' },
  creer('label', { class: 'sr-only', for: 'chatbot-champ' }, 'Votre question'), champ,
  creer('button', { type: 'submit' }, 'Envoyer'));
const panneau = creer('section', { class: 'chatbot', id: 'dialogue-assistant', 'aria-label': 'Assistant du Dialogue national' },
  creer('div', { class: 'chatbot-head' },
    creer('div', {}, creer('b', {}, 'Questions sur le Dialogue'), creer('span', {}, 'Réponses automatiques, avec leurs sources')), fermer),
  fil, formulaire);
const lanceur = creer('button', { class: 'chatbot-launch', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'dialogue-assistant' }, 'Poser une question');
panneau.hidden = true;

const lienSource = ({ nom, url }) => {
  const externe = url.startsWith('http') || url.endsWith('.pdf');
  const lien = creer('a', externe ? { href: url, target: '_blank', rel: 'noopener' } : { href: url }, nom);
  if (externe) lien.append(creer('span', { class: 'sr-only' }, ' (nouvel onglet)'));
  else lien.addEventListener('click', () => basculer(false));
  return lien;
};
const boutons = ids => creer('div', { class: 'chatbot-options' }, ...ids.map(id =>
  creer('button', { type: 'button', onclick: () => demander(parId(id).question) }, parId(id).question)));

function ajouter(element) {
  fil.append(element);
  // Le début de la réponse reste visible, même quand elle est longue.
  fil.scrollTop = element.offsetTop - 12;
}

function demander(texte) {
  const question = texte.trim();
  if (!question) return;
  const echange = creer('div', { class: 'chatbot-echange' }, creer('p', { class: 'chatbot-moi' }, creer('span', { class: 'sr-only' }, 'Vous : '), question));
  const trouvee = trouver(question);
  if (trouvee) {
    echange.append(creer('div', { class: 'chatbot-reponse' },
      creer('p', {}, insecable(trouvee.reponse)),
      creer('p', { class: 'chatbot-sources' }, trouvee.sources.length > 1 ? 'Sources : ' : 'Source : ',
        ...trouvee.sources.flatMap((item, index) => index ? [', ', lienSource(item)] : [lienSource(item)]))));
  } else {
    echange.append(creer('div', { class: 'chatbot-reponse' },
      creer('p', {}, 'Je n’ai pas cette information dans les documents publiés ici. Reformulez votre question, ou choisissez l’une de celles-ci.')),
      boutons(SUGGESTIONS));
  }
  ajouter(echange);
}

function basculer(ouvrir) {
  panneau.hidden = !ouvrir;
  lanceur.setAttribute('aria-expanded', String(ouvrir));
  if (ouvrir) champ.focus({ preventScroll: true });
  else lanceur.focus({ preventScroll: true });
}

fil.append(creer('div', { class: 'chatbot-reponse' },
  creer('p', {}, 'Posez une question sur le Dialogue national ou sur votre dépôt. Je réponds uniquement à partir des documents publiés sur ce site et des articles cités.')),
  boutons(SUGGESTIONS));
formulaire.addEventListener('submit', event => {
  event.preventDefault();
  demander(champ.value);
  champ.value = '';
});
lanceur.addEventListener('click', () => basculer(panneau.hidden));
fermer.addEventListener('click', () => basculer(false));
panneau.addEventListener('keydown', event => { if (event.key === 'Escape') basculer(false); });
document.body.append(panneau, lanceur);
