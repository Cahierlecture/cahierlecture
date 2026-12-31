export const siteConfig = {
  name: 'Mon cahier lecture',
  shortName: 'Cahier lecture',
  positioning: 'Polars, thrillers, romans contemporains et feel-good — mes avis de lectrice, tout au même endroit.',
  description:
    'Les avis de Marine sur les polars, thrillers, romans contemporains et feel-good : bibliothèque, coups de cœur et livres auto-édités.',
  // Mode prévisualisation : en attendant la validation des 4 pages éditoriales
  // (FAQ, À propos, Confidentialité, Mentions légales). Passer à false pour la production.
  demoMode: true,
  social: {
    instagramCahier: 'https://www.instagram.com/cahierlecture',
    instagramChapitre: 'https://www.instagram.com/chapitrepremier_/',
    // Liens facultatifs : ne jamais en inventer une URL pour faire disparaître un blocage.
    babelio: '',
    babelioRequired: false,
    prestations: '',
    prestationsEnabled: false,
  },
  contact: {
    // La page Contact présente les canaux réels ; aucun formulaire n’envoie de données en prévisualisation.
    provider: 'links' as 'links' | 'netlify-forms',
    configured: true,
  },
  cms: {
    // À activer seulement après configuration du dépôt, de la branche et de l’authentification.
    enabled: false,
  },
  legalValidated: false,
  // Concerne les rendez-vous et trames éditoriales, pas les textes de la base validés par Marine.
  editorialValidated: false,
  editorial: {
    demoNotice: 'Les livres et les avis sont réels. Les sélections automatiques servent à vérifier le rendu ; les dates fixes, rapprochements éditoriaux et mises en avant restent à valider par Marine.',
    ritual: {
      eyebrow: 'Le rendez-vous des chroniques',
      title: 'Le rituel',
      schedule: 'Trois chroniques réelles, selon l’ordre chronologique de la base — rituel mensuel à dater',
      description: 'Cette prévisualisation présente les trois avis les plus récents sans inventer de bilan daté. La date fixe du rendez-vous mensuel reste à choisir avant publication.',
    },
    duo: {
      title: 'Le duo Polar & Contemporain du mois',
      schedule: 'Association automatique de prévisualisation — rythme mensuel à valider',
      themeLabel: 'Point de départ du rapprochement',
      theme: 'Les genres affichés sous chaque livre donnent une piste de lecture. Aucun écho thématique n’est affirmé sans validation éditoriale de Marine.',
    },
    indie: {
      title: 'Le mois de l’Indé',
      schedule: 'Livre auto-édité du catalogue — mise à la une mensuelle à valider',
      description: 'La sélection utilise uniquement les indicateurs existants : auto-édition, puis coup de cœur éventuel. Elle ne affirme aucun succès commercial ou critique.',
    },
    bingoTitle: 'Bingo de découverte',
    bingoNotice: 'Une grille pour explorer le catalogue réel. Aucune progression, aucun objectif personnel et aucune donnée de jeu ne sont enregistrés.',
    bingoItems: [
      { label: 'Un polar', href: '/bibliotheque/polar' },
      { label: 'Un thriller', href: '/decouverte?genre=Thriller' },
      { label: 'Un contemporain', href: '/decouverte?genre=Roman%20contemporain' },
      { label: 'Une ambiance sombre', href: '/bibliotheque/ambiance-sombre' },
      { label: 'Un auto-édité', href: '/decouverte#auto-editions' },
      { label: 'Un coup de cœur', href: '/bibliotheque/coups-de-coeur' },
    ],
  },
} as const;
