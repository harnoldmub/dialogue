/*
 * Base de réponses de l'assistant : uniquement du contenu publié sur ce site ou dans une source citée.
 * Aucune réponse n'est générée. Sans correspondance nette, l'assistant dit qu'il ne sait pas.
 *
 * `cles` : [mot ou expression, poids]. Un mot est comparé par son début (« province » couvre « provinces »).
 */
import { ACTUALITES, ALLOCUTION, VERIFIE_LE, dateLongue } from './actualites.js';

const source = id => ACTUALITES.find(item => item.id === id).sources[0];
const FORMULAIRE = { nom: 'Formulaire de contribution', url: '/participer' };
const MENTIONS = { nom: 'Traitement des données', url: '/mentions#donnees' };
const ETAPES_PAGE = { nom: 'Étapes du processus', url: '/actualites#etapes' };

export const REPONSES = [
  { id: 'definition', question: 'Qu’est-ce que le Dialogue national ?',
    cles: [['c est quoi', 2], ['qu est ce que', 2], ['definition', 3], ['objectif', 3], ['but', 2], ['pourquoi', 2], ['sert', 2], ['dialogue', 1]],
    reponse: 'Un processus annoncé par le Chef de l’État pour la paix, la cohésion et la refondation de l’État. Il prévoit des consultations dans les provinces, puis des assises nationales à Kinshasa, qui doivent aboutir à un Pacte national.',
    sources: [ALLOCUTION] },
  { id: 'calendrier', question: 'Quand le Dialogue commence-t-il ?',
    cles: [['quand', 3], ['date', 3], ['calendrier', 4], ['commence', 2], ['debut', 2], ['demarr', 2], ['ouverture', 2], ['consultation', 1], ['assise', 1]],
    reponse: `Aucune date de consultation ou d’assises ne figure dans les sources que nous avons consultées, relues le ${dateLongue(VERIFIE_LE)}. Le Dialogue doit d’abord être convoqué par une ordonnance.`,
    sources: [ETAPES_PAGE, source('comite-institue')] },
  { id: 'duree', question: 'Combien de temps durera le processus ?',
    cles: [['combien de temps', 2], ['duree', 4], ['dure', 3], ['mois', 3], ['processus', 1]],
    reponse: 'L’ensemble du processus est limité à trois mois au maximum, selon l’allocution du 27 août 2026.',
    sources: [ALLOCUTION] },
  { id: 'avancement', question: 'Où en est le processus ?',
    cles: [['ou en est', 4], ['avancement', 4], ['etape', 3], ['actualite', 3], ['nouvelle', 2], ['news', 3], ['processus', 1]],
    reponse: 'Le Comité d’organisation est en place et a un coordonnateur depuis décembre 2026. La convocation formelle, la Commission préparatoire et les consultations provinciales restent à venir.',
    sources: [ETAPES_PAGE, source('comite-reorganise')] },
  { id: 'coordonnateur', question: 'Qui organise le Dialogue ?',
    cles: [['qui organise', 4], ['qui dirige', 4], ['organis', 2], ['coordonnateur', 4], ['coordinateur', 4], ['comite', 3], ['mokonda', 5], ['bonza', 5], ['responsable', 2], ['president du comite', 3]],
    reponse: 'Un Comité d’organisation, placé sous l’autorité du Président de la République. Florentin Mokonda Bonza en a été nommé coordonnateur par une ordonnance lue le 4 décembre 2026.',
    sources: [source('coordonnateur'), source('comite-reorganise')] },
  { id: 'provinces', question: 'Comment se passeront les consultations en province ?',
    cles: [['province', 4], ['provincia', 4], ['territoire', 2], ['forum', 3], ['consultation', 2], ['local', 1]],
    reponse: 'Des forums sont prévus au chef-lieu de chacune des 26 provinces, avec les autorités locales, les élus, les partis, la société civile, les confessions religieuses et les milieux professionnels. Chaque province doit établir son diagnostic. Aucune date n’est encore publiée.',
    sources: [ALLOCUTION, ETAPES_PAGE] },
  { id: 'participants', question: 'Qui peut prendre part au Dialogue ?',
    cles: [['qui peut', 3], ['qui participe', 4], ['participant', 4], ['invite', 3], ['delegue', 3], ['exclu', 3], ['opposition', 2], ['parti politique', 3], ['partis', 2]],
    reponse: 'Les forces politiques et sociales du pays, la diaspora comprise. L’allocution du 27 août écarte ceux qui prennent les armes contre la République. Les règles de représentation doivent être fixées par l’ordonnance de convocation.',
    sources: [ALLOCUTION] },
  { id: 'm23', question: 'L’AFC/M23 participe-t-elle au Dialogue ?',
    cles: [['m23', 6], ['afc', 6], ['rebelle', 4], ['groupe arme', 4], ['doha', 5], ['rwanda', 4], ['washington', 4], ['guerre', 2]],
    reponse: 'Non, selon l’allocution du 27 août 2026 : les questions liées à l’AFC/M23 relèvent du processus de Doha, que le Dialogue national ne remplace pas.',
    sources: [ALLOCUTION] },
  { id: 'amnistie', question: 'Une amnistie est-elle prévue ?',
    cles: [['amnistie', 6], ['impunite', 4], ['crime', 4], ['victime', 3], ['justice', 1], ['partage du pouvoir', 6]],
    reponse: 'L’allocution du 27 août exclut une amnistie générale pour les crimes de guerre, les crimes contre l’humanité, les actes de génocide et les violences sexuelles graves. Le Président écarte aussi un partage du pouvoir.',
    sources: [ALLOCUTION, source('discours-congres')] },
  { id: 'mandats', question: 'Le Dialogue peut-il modifier la Constitution ou les mandats ?',
    cles: [['constitution', 5], ['mandat', 5], ['referendum', 5], ['revision', 4], ['institution', 2], ['election', 3]],
    reponse: 'Le Président a déclaré que le Dialogue respecterait l’ordre constitutionnel, la continuité des institutions et les mandats issus du suffrage universel. Des partis d’opposition, dont l’ECiDé, disent craindre une modification de la Constitution. Nous n’avons pas d’autre information à ce sujet.',
    sources: [source('discours-congres'), source('position-ecide')] },
  { id: 'critiques', question: 'Que disent les critiques du processus ?',
    cles: [['critique', 4], ['conteste', 4], ['opposant', 4], ['opposition', 4], ['cenco', 5], ['ecc', 5], ['fayulu', 5], ['ecide', 5], ['inclusi', 3], ['reserve', 2]],
    reponse: 'Une partie de l’opposition conteste le format et demande plus de garanties d’inclusivité. La CENCO et l’ECC ont émis des réserves sur l’architecture du processus. L’ECiDé souhaite une facilitation de l’Union africaine.',
    sources: [source('position-ecide'), source('comite-reorganise')] },
  { id: 'pacte', question: 'Qu’est-ce que le Pacte national ?',
    cles: [['pacte', 6], ['resultat', 2], ['engagement', 3], ['suivi du pacte', 3], ['matrice', 5], ['aboutir', 3]],
    reponse: 'C’est le texte attendu à l’issue des assises. Une matrice publique doit préciser, pour chaque engagement, l’institution responsable, le calendrier et les résultats attendus. Des rapports de suivi périodiques sont annoncés.',
    sources: [ALLOCUTION] },
  { id: 'deposer', question: 'Comment déposer une contribution ?',
    cles: [['comment depos', 4], ['comment particip', 4], ['comment contribu', 4], ['depos', 3], ['contribu', 2], ['formulaire', 3], ['envoyer', 3], ['proposition', 2], ['participer', 2], ['compte', 2]],
    reponse: 'Ouvrez le formulaire, indiquez vos coordonnées et la thématique, puis écrivez, parlez ou joignez un document. Un seul format suffit et aucun compte n’est nécessaire. Une référence s’affiche après l’envoi.',
    sources: [FORMULAIRE] },
  { id: 'vocal', question: 'Puis-je envoyer une note vocale ?',
    cles: [['vocal', 5], ['audio', 5], ['micro', 5], ['enregistr', 4], ['parler', 4], ['voix', 4], ['lingala', 3], ['swahili', 3], ['langue', 3]],
    reponse: 'Oui, jusqu’à quatre minutes. Sur téléphone, un bouton en haut du formulaire lance directement le micro. Le site ne précise pas encore quelles langues sont prises en charge à l’écoute.',
    sources: [FORMULAIRE] },
  { id: 'fichiers', question: 'Quels fichiers puis-je joindre ?',
    cles: [['fichier', 5], ['pdf', 4], ['word', 4], ['photo', 4], ['image', 3], ['joindre', 4], ['piece jointe', 5], ['format', 3], ['taille', 3]],
    reponse: 'PDF, DOC, DOCX, TXT, JPG et PNG, jusqu’à cinq fichiers de 10 Mo chacun.',
    sources: [FORMULAIRE] },
  { id: 'gratuit', question: 'Le dépôt est-il gratuit ?',
    cles: [['gratuit', 5], ['payer', 5], ['paiement', 5], ['prix', 4], ['cout', 4], ['argent', 4], ['combien coute', 5]],
    reponse: 'Oui. Aucun paiement ni aucune contrepartie n’est demandé. Si quelqu’un vous réclame de l’argent pour déposer, refusez.',
    sources: [{ nom: 'Sécurité et gratuité', url: '/mentions#securite' }] },
  { id: 'donnees', question: 'Mes données sont-elles protégées ?',
    cles: [['donnee', 5], ['confidentia', 5], ['anonym', 5], ['vie privee', 5], ['publie', 3], ['mon nom', 4], ['supprim', 4], ['rectifi', 4], ['protege', 2]],
    reponse: 'Votre contribution n’est pas publiée automatiquement, et les extraits repris dans les synthèses sont anonymisés. Vous pouvez demander l’accès, la correction ou la suppression en donnant votre référence.',
    sources: [MENTIONS] },
  { id: 'reference', question: 'À quoi sert ma référence de dépôt ?',
    cles: [['reference', 5], ['numero', 3], ['suivre', 3], ['suivi', 2], ['preuve', 4], ['recu', 3], ['perdu', 3]],
    reponse: 'Elle prouve votre dépôt et sert à toute demande le concernant. Notez-la ou imprimez le reçu : le site ne propose pas encore de suivi en ligne.',
    sources: [FORMULAIRE, MENTIONS] },
  { id: 'diaspora', question: 'La diaspora peut-elle participer ?',
    cles: [['diaspora', 6], ['etranger', 5], ['belgique', 4], ['france', 4], ['canada', 4], ['hors du pays', 4]],
    reponse: 'Oui. Le formulaire accepte tous les pays de résidence, et l’allocution du 27 août cite la diaspora parmi les publics à consulter.',
    sources: [FORMULAIRE, ALLOCUTION] },
  { id: 'themes', question: 'Quels sujets puis-je aborder ?',
    cles: [['sujet', 4], ['theme', 5], ['thematique', 5], ['aborder', 3], ['domaine', 3]],
    reponse: 'Quinze thématiques sont ouvertes, de la paix et la sécurité à l’environnement, avec une rubrique pour les autres sujets. Faites un dépôt par thématique.',
    sources: [{ nom: 'Liste des thématiques', url: '/#thematiques' }] },
  { id: 'statut', question: 'Déposer ici remplace-t-il les consultations provinciales ?',
    cles: [['officiel', 5], ['remplace', 4], ['mandat du site', 4], ['qui etes vous', 5], ['ce site', 3], ['plateforme', 3], ['fiable', 4], ['arnaque', 5]],
    reponse: 'Non. Cette plateforme recueille des contributions écrites et vocales. Les textes et articles cités sur ce site ne mentionnent pas de plateforme en ligne : un dépôt ici ne remplace pas une participation aux consultations.',
    sources: [{ nom: 'Mentions légales', url: '/mentions' }] }
];

export const SUGGESTIONS = ['avancement', 'calendrier', 'deposer', 'donnees'];

export const normaliser = texte => ` ${String(texte).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, ' ').trim()} `;

/* Renvoie la meilleure réponse, ou null quand aucune ne ressort : mieux vaut l'avouer que répondre à côté. */
export function trouver(texte) {
  const phrase = normaliser(texte);
  if (!phrase.trim()) return null;
  const exacte = REPONSES.find(item => normaliser(item.question) === phrase);
  if (exacte) return exacte;
  let meilleure = null;
  let score = 0;
  for (const item of REPONSES) {
    const total = item.cles.reduce((somme, [cle, poids]) => {
      // Les clés très courtes doivent correspondre au mot entier (« but » ne doit pas trouver « Butembo »).
      const present = cle.length <= 4 ? phrase.includes(` ${cle} `) || phrase.includes(` ${cle}s `) : phrase.includes(` ${cle}`);
      return somme + (present ? poids : 0);
    }, 0);
    if (total > score) { meilleure = item; score = total; }
  }
  return score >= 3 ? meilleure : null;
}
