/*
 * Actualités et étapes du Dialogue national — source unique de la page d'accueil,
 * de /actualites et de l'assistant.
 *
 * Règles de mise à jour :
 *  - un fait n'entre ici que s'il a été lu dans la source citée, jamais de mémoire ;
 *  - résumé avec nos mots, date du fait (pas de l'article), lien vers la source ;
 *  - une date non publiée reste « non publiée » : on ne l'estime pas ;
 *  - VERIFIE_LE change à chaque relecture des sources.
 */
export const VERIFIE_LE = '2026-12-22';

const ALLOCUTION = { nom: 'Allocution du 27 août 2026 (PDF)', url: '/assets/allocution-ouverture-dialogue-national.pdf' };

/* Du plus récent au plus ancien. */
export const ACTUALITES = [
  {
    id: 'discours-congres',
    date: '2026-12-14',
    titre: 'Le Président renouvelle son invitation aux partis restés en retrait',
    resume: 'Devant le Congrès, le Chef de l’État a demandé que le Dialogue parte des 26 provinces et respecte l’ordre constitutionnel. Il en écarte tout partage du pouvoir et attend un Pacte national assorti d’un calendrier d’exécution et d’un suivi accessible aux citoyens.',
    sources: [
      { nom: 'ACTUALITE.CD, 15 décembre 2026', url: 'https://actualite.cd/2026/12/15/leurs-critiques-et-leurs-propositions-ont-toute-leur-place-dans-ce-dialogue-felix' },
      { nom: 'RTNC', url: 'https://rtnc.cd/dialogue-national-en-rdc-le-president-tshisekedi-renouvelle-linvitation-aux-formations-politiques-encore-en-hesitation/' }
    ]
  },
  {
    id: 'position-ecide',
    date: '2026-12-07',
    titre: 'L’ECiDé demande un dialogue inclusif sous facilitation de l’Union africaine',
    resume: 'À l’issue de son Conseil national, le parti de Martin Fayulu plaide pour des assises en RDC, avec la médiation de la CENCO et de l’ECC. Il met aussi en garde contre toute modification de la Constitution destinée à prolonger des mandats.',
    sources: [{ nom: 'Radio Okapi, 8 décembre 2026', url: 'https://www.radiookapi.net/2026/12/08/actualite/politique/lecide-appelle-un-dialogue-national-inclusif-et-met-en-garde-contre' }]
  },
  {
    id: 'comite-reorganise',
    date: '2026-12-04',
    titre: 'Le Comité d’organisation est élargi aux provinces',
    resume: 'Une ordonnance modifie le texte de septembre. Elle prévoit des coordonnateurs adjoints, des points focaux provinciaux, sept superviseurs de grands espaces et un secrétariat technique de quinze experts, chargé notamment d’exploiter les contributions issues des consultations.',
    sources: [{ nom: 'ACTUALITE.CD, 5 décembre 2026', url: 'https://actualite.cd/2026/12/05/dialogue-national-felix-tshisekedi-reorganise-le-comite-dorganisation-et-renforce-le' }]
  },
  {
    id: 'coordonnateur',
    date: '2026-12-04',
    titre: 'Florentin Mokonda Bonza est nommé coordonnateur du Comité',
    resume: 'L’ordonnance de nomination a été lue à la télévision nationale. Le coordonnateur convoque les réunions du Comité, en fixe l’ordre du jour et les préside.',
    sources: [
      { nom: 'Radio Okapi, 5 décembre 2026', url: 'https://www.radiookapi.net/2026/12/05/actualite/politique/felix-tshisekedi-nomme-florentin-mokonda-coordonnateur-du-comite' },
      { nom: 'ACTUALITE.CD, 5 décembre 2026', url: 'https://actualite.cd/2026/12/05/dialogue-national-florentin-mokonda-bonza-nomme-coordonnateur-du-comite-dorganisation' }
    ]
  },
  {
    id: 'comite-institue',
    date: '2026-09-11',
    titre: 'Une ordonnance institue le Comité d’organisation',
    resume: 'Le Comité prépare le Dialogue sur les plans administratif, matériel et logistique. Il doit remettre un rapport préliminaire au Président, avant une seconde ordonnance qui convoquera formellement le Dialogue.',
    sources: [{ nom: 'ACTUALITE.CD, 13 septembre 2026', url: 'https://actualite.cd/index.php/2026/09/13/rdc-felix-tshisekedi-signe-lordonnance-creant-le-comite-dorganisation-du-dialogue' }]
  },
  {
    id: 'annonce',
    date: '2026-08-27',
    titre: 'Le Chef de l’État annonce le Dialogue national',
    resume: 'Dans une adresse à la Nation, il lance le processus pour la paix, la cohésion et la refondation de l’État : des consultations dans chaque province, puis des assises nationales à Kinshasa, sur trois mois au maximum.',
    sources: [ALLOCUTION]
  }
];

/* etat : fait | cours | attente. Le déroulé est celui de l'allocution du 27 août 2026. */
export const ETAPES = [
  { titre: 'Annonce du Dialogue', etat: 'fait', repere: '27 août 2026', texte: 'Le processus est lancé par une adresse à la Nation.' },
  { titre: 'Comité d’organisation', etat: 'cours', repere: 'Institué le 11 septembre, réorganisé en décembre 2026', texte: 'Il réunit les conditions du Dialogue et prépare un rapport préliminaire.' },
  { titre: 'Convocation et Commission préparatoire', etat: 'attente', repere: 'Date non publiée', texte: 'Une ordonnance fixera les principes, les étapes et la représentation. La Commission proposera la feuille de route.' },
  { titre: 'Consultations dans les 26 provinces', etat: 'attente', repere: 'Date non publiée', texte: 'Des forums au chef-lieu de chaque province établiront un diagnostic et des propositions.' },
  { titre: 'Assises nationales à Kinshasa', etat: 'attente', repere: 'Date non publiée', texte: 'Des délégués travailleront à partir de la synthèse nationale des contributions.' },
  { titre: 'Pacte national et suivi public', etat: 'attente', repere: 'À l’issue des assises', texte: 'Chaque engagement aura une institution responsable, un calendrier et des résultats attendus.' }
];
export const ETATS = { fait: 'Terminé', cours: 'En cours', attente: 'À venir' };

export const dateLongue = iso => new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`)).replace(/^1 /, '1er ');
export { ALLOCUTION };
