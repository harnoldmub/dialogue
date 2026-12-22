import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { REPONSES, SUGGESTIONS, trouver } from '../src/contenu/assistant.js';
import { ACTUALITES, ETAPES, ETATS, VERIFIE_LE } from '../src/contenu/actualites.js';

const CAS = {
  'C’est quand le dialogue ?': 'calendrier',
  'quelle est la date des assises': 'calendrier',
  'Qui est Mokonda Bonza': 'coordonnateur',
  'est ce que je peux parler en lingala ?': 'vocal',
  'je veux envoyer un audio': 'vocal',
  'faut-il payer ?': 'gratuit',
  'Est-ce que mon nom sera publié ?': 'donnees',
  'je vis en Belgique, je peux participer ?': 'diaspora',
  'Le M23 est invité ?': 'm23',
  'y aura-t-il un référendum sur la constitution': 'mandats',
  'que pense la CENCO': 'critiques',
  'ou en est le dialogue': 'avancement',
  'comment participer': 'deposer',
  'combien de temps ça dure': 'duree',
  'est-ce un site officiel ?': 'statut',
  'j’ai perdu ma référence': 'reference'
};
for (const [question, attendu] of Object.entries(CAS)) {
  test(`« ${question} » → ${attendu}`, () => assert.equal(trouver(question)?.id, attendu));
}
test('avoue ne pas savoir plutôt que répondre à côté', () => {
  for (const question of ['', '   ', 'quel temps fait-il à Butembo ?', 'recette du pondu', 'qui va gagner le match', 'asdfgh']) {
    assert.equal(trouver(question), null, question);
  }
});
test('chaque question proposée retrouve sa propre réponse et cite une source', () => {
  for (const item of REPONSES) {
    assert.equal(trouver(item.question).id, item.id);
    assert.ok(item.sources.length && item.sources.every(source => source?.url && source?.nom), item.id);
  }
  assert.ok(SUGGESTIONS.every(id => REPONSES.some(item => item.id === id)));
});
test('les actualités sont datées, sourcées, triées et jamais futures', () => {
  ACTUALITES.forEach((item, index) => {
    assert.match(item.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(item.date <= VERIFIE_LE, item.id);
    assert.ok(item.sources.length > 0);
    if (index) assert.ok(item.date <= ACTUALITES[index - 1].date, 'du plus récent au plus ancien');
  });
  assert.ok(ETAPES.every(etape => etape.etat in ETATS));
});
test('les liens internes des sources existent', () => {
  const pages = { '/': 'index.html', '/actualites': 'actualites.html', '/participer': 'participer.html', '/mentions': 'mentions.html' };
  for (const { url } of [...REPONSES, ...ACTUALITES].flatMap(item => item.sources)) {
    if (url.startsWith('http') || url.startsWith('/assets/')) continue;
    const [page, ancre] = url.split('#');
    assert.ok(pages[page], url);
    if (ancre) assert.ok(readFileSync(new URL(`../${pages[page]}`, import.meta.url), 'utf8').includes(`id="${ancre}"`), url);
  }
});
