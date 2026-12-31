// Fichier généré par tests/generate_reading_meta.py — ne pas modifier à la main.
// Socle de données statiques pour la consultation publique en lecture seule.
// Source brute : empreinte SHA-256 dans READING_SOURCE.rawSha256.
// Règles : valeurs non vides préservées à l'identique (aucune normalisation
// d'espaces) ; valeurs vides omises ; editionIndex converti en number quand
// c'est un entier valide ; les champs de library-meta ne sont pas dupliqués.
// Aucun build, aucun Firebase, aucun déploiement.

import type { OwnerBookInfo, OwnerEntryDetails } from "./owner-meta";

export interface ReadingBookInfo extends OwnerBookInfo {
  autoEdite?: boolean;
  difficulte?: number;
  formatPhysique?: string;
  recurring?: string[];
  triggers?: string[];
  frise?: Array<{ date?: string; event?: string }>;
  /** Conservé uniquement si non vide dans la source (aucun dans cette sauvegarde). */
  bioAuteur?: string;
}

export interface ReadingEdition {
  label: string;
  editor: string;
  /** Chaîne source préservée à l'identique (ex. « 380 pages »). */
  pages: string;
}

export interface ReadingSaga {
  name?: string;
  tome?: string;
  total?: string;
  type?: string;
  ongoing?: string;
  announcedTotal?: string;
  nextDate?: string;
}

export interface ReadingAdaptation {
  title?: string;
  type?: string;
  year?: string;
}

export interface ReadingBookDetails {
  info?: ReadingBookInfo;
  editions?: ReadingEdition[];
  saga?: ReadingSaga;
  adaptation?: ReadingAdaptation;
}

export interface ReadingEntryDetails extends OwnerEntryDetails {
  giftFrom?: string;
  jureFor?: string;
  triggers?: string[];
  characters?: string[];
  subRatings?: {
    rythme?: number;
    ecriture?: number;
    personnages?: number;
    fin?: number;
    intrigue?: number;
    originalite?: number;
  };
  rediscoverNote?: string;
  rediscoverAt?: number;
  readingHistory?: Array<{ date?: string | null; rating?: number | null }>;
}

export interface ReadingPost {
  id: string;
  bookId?: string;
  createdAt: number;
  type: string;
  /** Texte source préservé à l'identique (espaces et sauts de ligne inclus). */
  text: string;
  emotions: string[];
  music?: { title?: string; artist?: string; url?: string };
  photo?: string;
}

export interface ReadingOwnerProfile {
  id: string;
  name: string;
  bio: string;
  createdAt: number;
  isAuthor: boolean;
}

export interface ReadingAbandonedWish {
  bookId: string;
  addedAt: number;
  removedAt: number;
}

export interface ReadingSourceMeta {
  rawSha256: string;
  books: number;
  libraryEntries: number;
  matchedLibraryEntries: number;
  posts: number;
  reviews: number;
  editions: number;
  booksWithEditions: number;
  sagas: number;
  adaptations: number;
  detailedEntries: number;
  nonEmptySubRatings: number;
  abandonedWishes: number;
  abandonedStatusBooks: number;
  readingLogs: number;
  goals: number;
  challenges: number;
  bingoCards: number;
  commonReads: number;
  clubs: number;
  following: number;
  dedications: number;
  chapters: number;
  bookDetailsEntries: number;
  entryDetailsEntries: number;
  booksWithInfo: number;
  booksWithFrise: number;
  friseEntries: number;
  postsWithBookId: number;
  textPosts: number;
  postsWithNonEmptyText: number;
  postsWithNonEmptyEmotions: number;
  postsWithMusic: number;
  postsWithPhoto: number;
  postBookIdsOutsideCatalog: number;
  editionIndexConverted: number;
  editionIndexBlankOmitted: number;
  editionIndexOtherOmitted: number;
  subRatingsEntries: number;
  subRatingsValues: number;
  bioAuteurNonEmptySource: number;
  bioAuteurExported: number;
  invalidStartDates: number;
  publicBooks: number;
  publicBookDetailsEntries: number;
  publicEntryDetailsEntries: number;
  mergedDuplicateBooks: number;
  mergedOwnerDuplicateEntries: number;
  mergedOutsideDuplicateEntries: number;
}

export const READING_BOOK_DETAILS: Record<string, ReadingBookDetails> = {
  "msd0su2vtqdkv": {
    "info": {
      "difficulte": 2,
      "epoque": "Contemporain",
      "nationaliteAuteur": "Coréenne",
      "pays": [
        "Corée du sud"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Modéré",
      "smut": 0,
      "triggers": [
        "Violence"
      ],
      "univers": [
        "house"
      ],
      "violence": 3
    }
  },
  "msd5zhjpmjk16": {
    "editions": [
      {
        "editor": "Sonatine",
        "label": "Broché",
        "pages": "416"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "480"
      }
    ],
    "info": {
      "difficulte": 2,
      "epoque": "Contemporain",
      "lieux": "Acacia Pi,es",
      "nationaliteAuteur": "Autre",
      "pays": [
        "Etats-Unis"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Lent et contemplatif",
      "smut": 0,
      "triggers": [
        "Violence"
      ],
      "univers": [
        "forest"
      ],
      "violence": 3
    }
  },
  "msd66cofhk8fq": {
    "editions": [
      {
        "editor": "Mera",
        "label": "Broché",
        "pages": "380 pages"
      },
      {
        "editor": "Points",
        "label": "Poche",
        "pages": "432 pages"
      }
    ],
    "info": {
      "difficulte": 1,
      "epoque": "Contemporain",
      "lieux": "Londres",
      "pays": [
        "Angleterre"
      ],
      "prixLitteraire": "Aucun",
      "recurring": [
        "magnifier",
        "people"
      ],
      "romance": 0,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Récit choral (multi-POV)"
      ],
      "themes": [
        "Kidnapping"
      ],
      "violence": 1
    }
  },
  "msd6kwdmivlln": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "432 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "416 pages"
      }
    ],
    "info": {
      "ambiance": "Cosy, Saga familiale",
      "autoEdite": false,
      "difficulte": 0,
      "epoque": "1888",
      "lieux": "Hambourg, Cameroun",
      "nationaliteAuteur": "Allemande",
      "pays": [
        "Allemagne",
        "Cameroun"
      ],
      "prixLitteraire": "Aucun",
      "recurring": [
        "house"
      ],
      "romance": 1,
      "rythmeNiveau": "Modéré",
      "smut": 0,
      "structure": [
        "Récit choral (multi-POV)"
      ],
      "themes": [
        "Famille"
      ],
      "violence": 0
    },
    "saga": {
      "name": "La villa des Hansen",
      "ongoing": "oui",
      "tome": "1",
      "total": "1",
      "type": "tome"
    }
  },
  "msd6qtmt1m9rl": {
    "info": {
      "difficulte": 2,
      "epoque": "Contemporain, seconde guerre mondiale",
      "lieux": "Naples",
      "nationaliteAuteur": "Française",
      "pays": [
        "Italie"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Lent et contemplatif",
      "smut": 0,
      "structure": [
        "Voyage initiatique",
        "Double temporalité"
      ],
      "themes": [
        "Famille",
        "guerre"
      ],
      "univers": [
        "beach"
      ],
      "violence": 0
    }
  },
  "msd72zexxdmtn": {
    "info": {
      "autoEdite": true,
      "difficulte": 0,
      "prixLitteraire": "Aucun",
      "romance": 0,
      "smut": 0,
      "violence": 0
    }
  },
  "msd7simqlzya9": {
    "info": {
      "difficulte": 2,
      "epoque": "1988",
      "lieux": "Roland-Garros, Wimbledon",
      "nationaliteAuteur": "Américaine",
      "pays": [
        "Etats-Unis",
        "France",
        "Angleterre",
        "Australie"
      ],
      "prixLitteraire": "Aucun",
      "recurring": [
        "rose"
      ],
      "romance": 3,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "themes": [
        "Sport",
        "résilience"
      ],
      "traits": [
        "Héroïne forte"
      ],
      "violence": 0
    }
  },
  "msd7ybggzf82h": {
    "info": {
      "ambiance": "Sombre",
      "difficulte": 1,
      "epoque": "Contemporain",
      "lieux": "Seoul",
      "nationaliteAuteur": "Coréenne",
      "pays": [
        "Corée du sud"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Modéré",
      "smut": 0,
      "violence": 2
    }
  },
  "msd87007zquvc": {
    "info": {
      "ambiance": "Sombre",
      "difficulte": 1,
      "epoque": "Contemporain",
      "lieux": "Sur une île écossaise",
      "nationaliteAuteur": "Britannique",
      "pays": [
        "Angleterre"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Modéré",
      "smut": 0,
      "structure": [
        "Huis clos"
      ],
      "themes": [
        "Deuil"
      ],
      "traits": [
        "Anti-héros"
      ],
      "univers": [
        "forest"
      ],
      "violence": 1
    }
  },
  "msd9zvtlh3tj3": {
    "info": {
      "ambiance": "Atmosphère contemplative, mélancolique et émouvante",
      "difficulte": 0,
      "epoque": "Contemporain et 1900",
      "frise": [
        {
          "date": "Vers 1900",
          "event": "histoire de Juan Carmen Vilá, architecte fictif évoluant au début du modernisme catalan, dans l'ombre d'Antoni Gaudí."
        },
        {
          "date": "Époque contemporaine",
          "event": "Bianca découvre une signature ancienne, mène une enquête historique et part à Barcelone sur les traces de Vilá, tout en renouant avec ses racines espagnoles."
        }
      ],
      "lieux": "Paris, Barcelone",
      "nationaliteAuteur": "Française",
      "pays": [
        "France",
        "Espagne"
      ],
      "prixLitteraire": "Aucun",
      "recurring": [
        "house",
        "people"
      ],
      "romance": 1,
      "rythmeNiveau": "Modéré",
      "smut": 0,
      "structure": [
        "Double temporalité"
      ],
      "themes": [
        "Quête des origines",
        "héritage familial",
        "mémoire",
        "architecture",
        "transmission"
      ],
      "violence": 0
    }
  },
  "msdagfghf4s0v": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "624 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "696 pages"
      }
    ],
    "info": {
      "ambiance": "Intense, émouvante, immersive",
      "difficulte": 3,
      "epoque": "De 1966 à 1985",
      "lieux": "Californie, Saïgon",
      "nationaliteAuteur": "Américaine",
      "pays": [
        "Etats-Unis",
        "Vietnam"
      ],
      "prixLitteraire": "Aucun",
      "recurring": [
        "crown"
      ],
      "romance": 3,
      "rythmeNiveau": "Soutenu",
      "smut": 1,
      "themes": [
        "Guerre du Vitenam"
      ],
      "traits": [
        "Héroïne forte"
      ],
      "triggers": [
        "Violence",
        "Guerre"
      ],
      "violence": 4
    }
  },
  "mshmunb4h86do": {
    "adaptation": {
      "title": "Un couple parfait",
      "type": "Série",
      "year": "2024"
    },
    "editions": [
      {
        "editor": "Les Escales",
        "label": "Broché",
        "pages": "416 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "528 pages"
      }
    ],
    "info": {
      "ambiance": "Estivale",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "lieux": "Nantucket",
      "nationaliteAuteur": "Américaine",
      "pays": [
        "Etats-Unis"
      ],
      "prixLitteraire": "Aucun",
      "recurring": [
        "house",
        "scroll"
      ],
      "romance": 3,
      "rythmeNiveau": "Soutenu",
      "smut": 1,
      "structure": [
        "Récit choral (multi-POV)"
      ],
      "themes": [
        "Couple",
        "secrets",
        "richesse",
        "privilèges",
        "famille",
        "infidélité"
      ],
      "traits": [
        "Famille complexe"
      ],
      "univers": [
        "beach"
      ],
      "violence": 2
    }
  },
  "mshmy5fy8sx6p": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "399 pages"
      },
      {
        "editor": "Michel Lafon poche",
        "label": "Poche",
        "pages": "478"
      }
    ]
  },
  "msmzeew73fcnw": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "240 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "261 pages"
      }
    ],
    "info": {
      "ambiance": "Lumineuse",
      "autoEdite": false,
      "difficulte": 0,
      "epoque": "Contemporain",
      "lieux": "New-York, Broadway",
      "nationaliteAuteur": "Française",
      "pays": [
        "Etats-Unis",
        "France"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Modéré",
      "smut": 0,
      "structure": [
        "Narration à la troisième personne"
      ],
      "themes": [
        "Amitié",
        "maladie",
        "réalisation des rêves",
        "courage"
      ],
      "traits": [
        "Héroïne forte"
      ],
      "triggers": [
        "Maladie / cancer"
      ],
      "univers": [
        "city"
      ],
      "violence": 0
    }
  },
  "msmzgbi62lf01": {
    "info": {
      "ambiance": "Oppressante",
      "autoEdite": false,
      "difficulte": 3,
      "formatPhysique": "Grand format",
      "nationaliteAuteur": "Française",
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Lent et contemplatif",
      "smut": 0,
      "structure": [
        "Voyage initiatique",
        "Narration à la première personne"
      ],
      "themes": [
        "Monde post-apocalyptique",
        "écologie",
        "intelligence artificielle",
        "humanité",
        "survie"
      ],
      "univers": [
        "forest"
      ],
      "violence": 2
    }
  },
  "msoe4g2978p36": {
    "editions": [
      {
        "editor": "Impact",
        "label": "Broché",
        "pages": "587 pages"
      },
      {
        "editor": "Impact",
        "label": "Poche",
        "pages": "528 pages"
      }
    ],
    "info": {
      "ambiance": "Sombre",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "nationaliteAuteur": "Anglaise",
      "pays": [
        "Angleterre"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Enquête / mystère",
        "Double temporalité"
      ],
      "themes": [
        "Injustice",
        "maternité",
        "secrets",
        "mensonges"
      ],
      "traits": [
        "Héroïne forte"
      ],
      "univers": [
        "house",
        "scale"
      ],
      "violence": 2
    }
  },
  "msoeztppw09hx": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "394 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "432 pages [ 2023"
      }
    ],
    "info": {
      "ambiance": "Sombre",
      "autoEdite": false,
      "difficulte": 2,
      "epoque": "Contemporaine",
      "lieux": "Provence",
      "nationaliteAuteur": "Français",
      "pays": [
        "France"
      ],
      "prixLitteraire": "Autre prix",
      "recurring": [
        "magnifier",
        "dagger",
        "moon"
      ],
      "romance": 0,
      "rythmeNiveau": "Haletant",
      "smut": 0,
      "structure": [
        "Enquête / mystère"
      ],
      "themes": [
        "Meurtre en série",
        "psychologie criminelle",
        "manipulation",
        "enquête criminelle"
      ],
      "traits": [
        "Personnages moralement gris"
      ],
      "triggers": [
        "Violence"
      ],
      "univers": [
        "house",
        "scale"
      ],
      "violence": 4
    },
    "saga": {
      "name": "Victor Venturi et Olivia Montalvert",
      "ongoing": "non",
      "tome": "1",
      "total": "4",
      "type": "tome"
    }
  },
  "msogg3ihmkyqv": {
    "info": {
      "ambiance": "Angoissante",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "lieux": "Crowmont Hospital, région du Yorkshire",
      "nationaliteAuteur": "Anglaise",
      "pays": [
        "Angleterre"
      ],
      "prixLitteraire": "Autre prix",
      "recurring": [
        "magnifier",
        "scale"
      ],
      "romance": 0,
      "rythmeNiveau": "Modéré",
      "smut": 0,
      "structure": [
        "Enquête / mystère"
      ],
      "themes": [
        "Culpabilité",
        "santé mentale",
        "manipulation"
      ],
      "traits": [
        "Héroïne forte"
      ],
      "univers": [
        "hospital"
      ],
      "violence": 3
    },
    "saga": {
      "name": "Isabel Fielding",
      "ongoing": "non",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "msogolo8rjf0y": {
    "info": {
      "ambiance": "Lumineuse",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "De 1905 à 2010",
      "lieux": "Cefalù, Palerme, La Ciotat",
      "nationaliteAuteur": "Française",
      "pays": [
        "Italie",
        "Etats-Unis",
        "France"
      ],
      "prixLitteraire": "Autre prix",
      "recurring": [
        "crown",
        "house",
        "blossom",
        "scroll"
      ],
      "romance": 2,
      "rythmeNiveau": "Modéré",
      "smut": 0,
      "structure": [
        "Récit choral (multi-POV)"
      ],
      "themes": [
        "Filiation",
        "identité",
        "transmission"
      ],
      "traits": [
        "Famille complexe"
      ],
      "univers": [
        "beach",
        "house"
      ],
      "violence": 2
    }
  },
  "msoimq60j1hue": {
    "info": {
      "ambiance": "Angoissante",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporain",
      "lieux": "New Hampshire",
      "nationaliteAuteur": "Américaine",
      "pays": [
        "Etats-Unis"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Récit choral (multi-POV)",
        "Non-linéaire / frise temporelle"
      ],
      "themes": [
        "Maltraitance",
        "famille dysfonctionnelle",
        "traumatisme"
      ],
      "univers": [
        "forest"
      ],
      "violence": 3
    }
  },
  "msoio1kswuv08": {
    "info": {
      "ambiance": "Gothique",
      "autoEdite": false,
      "difficulte": 3,
      "epoque": "Contemporaine",
      "lieux": "Environnement résidentiel américain",
      "nationaliteAuteur": "Américaine",
      "pays": [
        "Etats-Unis"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Huis clos"
      ],
      "themes": [
        "Relation belle-mère/belle-fille",
        "secrets de famille",
        "intrusion",
        "contrôle"
      ],
      "traits": [
        "Famille complexe"
      ],
      "triggers": [
        "Violence"
      ],
      "univers": [
        "house"
      ],
      "violence": 3
    }
  },
  "msoiqvvmjciq7": {
    "editions": [
      {
        "editor": "Les presses de la cité",
        "label": "Broché",
        "pages": "399 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "456 pages"
      }
    ],
    "info": {
      "ambiance": "Exotique",
      "autoEdite": false,
      "difficulte": 2,
      "epoque": "Contemporain",
      "lieux": "Guadeloupe",
      "nationaliteAuteur": "Français",
      "pays": [
        "France"
      ],
      "prixLitteraire": "Aucun",
      "romance": 1,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Enquête / mystère"
      ],
      "themes": [
        "Mémoire",
        "esclavage",
        "racisme",
        "tourisme"
      ],
      "univers": [
        "beach"
      ],
      "violence": 4
    }
  },
  "msoitpfdrl5bo": {
    "editions": [
      {
        "editor": "Marabout",
        "label": "Broché",
        "pages": "336 pages"
      },
      {
        "editor": "HarperCollins",
        "label": "Poche",
        "pages": "288 pages"
      }
    ],
    "info": {
      "ambiance": "Oppressante",
      "autoEdite": false,
      "difficulte": 0,
      "epoque": "Contemporaine",
      "lieux": "Paris",
      "nationaliteAuteur": "Française",
      "pays": [
        "France"
      ],
      "prixLitteraire": "Aucun",
      "romance": 2,
      "rythmeNiveau": "Haletant",
      "smut": 0,
      "structure": [
        "Récit choral (multi-POV)",
        "Enquête / mystère"
      ],
      "themes": [
        "Maltraitance infantile",
        "violence conjugale",
        "emprise"
      ],
      "traits": [
        "Héroïne forte",
        "Famille complexe"
      ],
      "univers": [
        "city",
        "scale",
        "briefcase"
      ],
      "violence": 4
    },
    "saga": {
      "name": "Commandant Alexane Laroche",
      "ongoing": "non",
      "tome": "4",
      "total": "5",
      "type": "tome"
    }
  },
  "msoiw9djyo5go": {
    "editions": [
      {
        "editor": "Belfond",
        "label": "Broché",
        "pages": "432 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "453 pages"
      }
    ],
    "info": {
      "ambiance": "Sombre",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "lieux": "West Midlands, Angleterre",
      "nationaliteAuteur": "Britannique",
      "pays": [
        "Royaume-Uni"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Enquête / mystère"
      ],
      "themes": [
        "Meurtre",
        "maltraitance",
        "enfance vulnérable"
      ],
      "traits": [
        "Héroïne forte"
      ],
      "triggers": [
        "Violence"
      ],
      "univers": [
        "hospital"
      ],
      "violence": 4
    },
    "saga": {
      "name": "Inspectrice Kim Stone",
      "ongoing": "oui",
      "tome": "1",
      "total": "5",
      "type": "tome"
    }
  },
  "msoiztvb8lxjt": {
    "saga": {
      "name": "Saana Havas",
      "ongoing": "oui",
      "tome": "1",
      "total": "2",
      "type": "tome"
    }
  },
  "msoj398cktx4u": {
    "editions": [
      {
        "editor": "La Martinière",
        "label": "Broché",
        "pages": "378 pages"
      },
      {
        "editor": "Points",
        "label": "Poche",
        "pages": "432 pages"
      }
    ],
    "saga": {
      "name": "Elma",
      "ongoing": "oui",
      "tome": "4",
      "total": "4",
      "type": "tome"
    }
  },
  "msoj896ly93ch": {
    "editions": [
      {
        "editor": "Mirobole",
        "label": "Broché",
        "pages": "442 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "473 pages"
      }
    ],
    "saga": {
      "name": "Teodor Szacki",
      "ongoing": "non",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "msojak7pzwk4j": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "395 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "448 pages"
      }
    ],
    "info": {
      "ambiance": "Oppressante",
      "autoEdite": false,
      "difficulte": 3,
      "epoque": "Contemporaine",
      "lieux": "Pyrénées",
      "nationaliteAuteur": "Française",
      "pays": [
        "France"
      ],
      "prixLitteraire": "Aucun",
      "romance": 1,
      "rythmeNiveau": "Haletant",
      "smut": 0,
      "structure": [
        "Enquête / mystère",
        "Narration à la troisième personne"
      ],
      "themes": [
        "Séquestration",
        "maternité",
        "traumatisme",
        "obsession"
      ],
      "traits": [
        "Héroïne forte"
      ],
      "univers": [
        "forest",
        "mountain"
      ],
      "violence": 4
    },
    "saga": {
      "name": "Louise Caumont",
      "ongoing": "oui",
      "tome": "4",
      "total": "4",
      "type": "tome"
    }
  },
  "msok2pdrb3gr6": {
    "editions": [
      {
        "editor": "L'oiseau noir",
        "label": "Broché",
        "pages": "366 pages"
      },
      {
        "editor": "L'oiseau noir",
        "label": "Poche",
        "pages": "235 pages"
      }
    ]
  },
  "msok4960w939v": {
    "saga": {
      "name": "Washington Poe",
      "ongoing": "oui",
      "tome": "4",
      "total": "4",
      "type": "tome"
    }
  },
  "msok6li7qy856": {
    "editions": [
      {
        "editor": "Actes sud",
        "label": "Broché",
        "pages": "477 pages"
      },
      {
        "editor": "Babel noir",
        "label": "Poche",
        "pages": "605 pages"
      }
    ],
    "info": {
      "ambiance": "Glaçante",
      "autoEdite": false,
      "difficulte": 4,
      "epoque": "Contemporaine",
      "lieux": "Boston, Paris, Stoughton",
      "nationaliteAuteur": "Suédoise",
      "pays": [
        "Etats-Unis",
        "France",
        "Angleterre"
      ],
      "prixLitteraire": "Aucun",
      "romance": 2,
      "rythmeNiveau": "Soutenu",
      "smut": 1,
      "structure": [
        "Récit choral (multi-POV)",
        "Narration à la troisième personne"
      ],
      "themes": [
        "Alzheimer",
        "expérimentation médicale",
        "effets indésirables",
        "violence"
      ],
      "traits": [
        "Casting choral"
      ],
      "univers": [
        "city",
        "hospital",
        "briefcase"
      ],
      "violence": 3
    }
  },
  "msokabj2mtld8": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "600 pages"
      },
      {
        "editor": "Archipoche",
        "label": "Poche",
        "pages": "582 pages"
      }
    ],
    "saga": {
      "name": "La nostalgie des sentiments",
      "ongoing": "oui",
      "tome": "2",
      "total": "2",
      "type": "tome"
    }
  },
  "msokbj6w6jett": {
    "info": {
      "ambiance": "Douce",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "lieux": "Bourlingrin",
      "nationaliteAuteur": "Française",
      "pays": [
        "France"
      ],
      "prixLitteraire": "Aucun",
      "romance": 1,
      "rythmeNiveau": "Modéré",
      "smut": 0,
      "structure": [
        "Narration à la troisième personne"
      ],
      "themes": [
        "Secrets de famille",
        "mémoire",
        "maternité",
        "relations intergénérationnelles"
      ],
      "traits": [
        "Héroïne forte"
      ],
      "univers": [
        "house"
      ],
      "violence": 0
    }
  },
  "msoknrkqwdj2j": {
    "editions": [
      {
        "editor": "Marabout",
        "label": "Broché",
        "pages": "288 pages"
      },
      {
        "editor": "HarperCollins",
        "label": "Poche",
        "pages": "288 pages"
      }
    ],
    "info": {
      "ambiance": "Oppressante",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "lieux": "Région parisienne",
      "nationaliteAuteur": "Française",
      "pays": [
        "France"
      ],
      "prixLitteraire": "Aucun",
      "romance": 1,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Enquête / mystère"
      ],
      "themes": [
        "Justice",
        "vengeance"
      ],
      "traits": [
        "Héroïne forte"
      ],
      "univers": [
        "city",
        "briefcase"
      ],
      "violence": 4
    },
    "saga": {
      "name": "Pauline Carel",
      "ongoing": "oui",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "msokpmj3pst80": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "363 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "480 pages"
      }
    ],
    "info": {
      "ambiance": "Flamboyante",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "lieux": "Baléares",
      "nationaliteAuteur": "Britannique",
      "pays": [
        "Espagne"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Haletant",
      "smut": 0,
      "structure": [
        "Huis clos",
        "Enquête / mystère"
      ],
      "themes": [
        "Téléréalité",
        "voyeurisme",
        "argent",
        "manipulation"
      ],
      "univers": [
        "beach"
      ],
      "violence": 4
    }
  },
  "msokrpmqd6bpa": {
    "editions": [
      {
        "editor": "City",
        "label": "Broché",
        "pages": "426 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "528 pages"
      }
    ],
    "info": {
      "ambiance": "Sombre",
      "autoEdite": false,
      "difficulte": 2,
      "epoque": "Seconde guerre mondiale",
      "lieux": "Hochland",
      "nationaliteAuteur": "Américaine",
      "pays": [
        "Allemagne"
      ],
      "prixLitteraire": "Aucun",
      "romance": 2,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Narration à la troisième personne"
      ],
      "themes": [
        "Nazisme",
        "identité",
        "maternité",
        "résistance"
      ],
      "traits": [
        "Héroïne forte"
      ],
      "univers": [
        "house"
      ],
      "violence": 4
    }
  },
  "msoktz6bj21ax": {
    "info": {
      "ambiance": "Sombre",
      "autoEdite": false,
      "difficulte": 3,
      "epoque": "Contemporaine",
      "lieux": "Université d'Aarhus",
      "nationaliteAuteur": "Danoise",
      "pays": [
        "Danemark"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Lent et contemplatif",
      "smut": 0,
      "structure": [
        "Récit choral (multi-POV)"
      ],
      "themes": [
        "Science",
        "deuil",
        "éthique médicale"
      ],
      "traits": [
        "Casting choral"
      ],
      "univers": [
        "hospital",
        "briefcase"
      ],
      "violence": 1
    }
  },
  "msokw74jg42nf": {
    "editions": [
      {
        "editor": "Calmann-Lévy",
        "label": "Broché",
        "pages": "413 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "432 pages"
      }
    ],
    "info": {
      "ambiance": "Oppressante",
      "autoEdite": false,
      "difficulte": 2,
      "epoque": "Contemporaine",
      "lieux": "Gévaugnac",
      "nationaliteAuteur": "Française",
      "pays": [
        "France"
      ],
      "prixLitteraire": "Iris noir 2021",
      "romance": 0,
      "rythmeNiveau": "Haletant",
      "smut": 0,
      "structure": [
        "Enquête / mystère"
      ],
      "themes": [
        "Meurtres",
        "folie",
        "secrets"
      ],
      "univers": [
        "house"
      ],
      "violence": 5
    }
  },
  "msoldqc54fog5": {
    "info": {
      "ambiance": "Sombre",
      "autoEdite": false,
      "difficulte": 2,
      "epoque": "Contemporaine",
      "lieux": "Région parisienne",
      "nationaliteAuteur": "Française",
      "pays": [
        "France"
      ],
      "prixLitteraire": "Aucun",
      "romance": 1,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Enquête / mystère"
      ],
      "themes": [
        "Mémoire",
        "identité",
        "couple",
        "secrets",
        "jalousie"
      ],
      "univers": [
        "city"
      ],
      "violence": 3
    }
  },
  "msolf8oluf8qt": {
    "info": {
      "ambiance": "Estivale",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "De 1907 à 2024",
      "lieux": "Lisbonne",
      "nationaliteAuteur": "Française",
      "pays": [
        "Portugal"
      ],
      "prixLitteraire": "Aucun",
      "romance": 2,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Narration à la troisième personne",
        "Double temporalité"
      ],
      "themes": [
        "Deuil",
        "reconstruction",
        "héritage",
        "mémoire"
      ],
      "univers": [
        "city"
      ],
      "violence": 1
    }
  },
  "msolgst2srw8h": {
    "info": {
      "ambiance": "Angoissante",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "lieux": "Un camp biblique",
      "nationaliteAuteur": "Canadienne",
      "pays": [
        "Canada"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Modéré",
      "smut": 0,
      "structure": [
        "Narration à la troisième personne"
      ],
      "themes": [
        "Survie",
        "autorité"
      ],
      "univers": [
        "forest"
      ],
      "violence": 3
    }
  },
  "msoljssdzkebe": {
    "editions": [
      {
        "editor": "HarperCollins",
        "label": "Broché",
        "pages": "582 pages"
      },
      {
        "editor": "HaperCollins",
        "label": "Poche",
        "pages": "544 pages"
      }
    ],
    "info": {
      "ambiance": "Intimiste",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Seconde Guerre Mondiale",
      "lieux": "Stockholm",
      "nationaliteAuteur": "Suédoise",
      "pays": [
        "Suède"
      ],
      "prixLitteraire": "Aucun",
      "romance": 2,
      "rythmeNiveau": "Soutenu",
      "smut": 1,
      "structure": [
        "Narration à la troisième personne"
      ],
      "themes": [
        "Guerre",
        "couple",
        "indépendance féminine"
      ],
      "traits": [
        "Héroïne forte"
      ],
      "univers": [
        "city"
      ],
      "violence": 2
    },
    "saga": {
      "name": "Destinée suédoise",
      "ongoing": "non",
      "tome": "2",
      "total": "4",
      "type": "tome"
    }
  },
  "msolmincnec07": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "359 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "408 pages"
      }
    ],
    "info": {
      "ambiance": "Sombre",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "lieux": "Petit village anglais",
      "nationaliteAuteur": "Britannique",
      "pays": [
        "Angleterre"
      ],
      "prixLitteraire": "Aucun",
      "romance": 2,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Narration à la troisième personne",
        "Récit choral (multi-POV)",
        "Double temporalité"
      ],
      "themes": [
        "Couple",
        "manipulation",
        "secrets",
        "apparences"
      ],
      "univers": [
        "house"
      ],
      "violence": 3
    },
    "saga": {
      "name": "La famille du tueur en série",
      "ongoing": "oui",
      "tome": "1",
      "total": "2",
      "type": "tome"
    }
  },
  "msolo8doauwob": {
    "info": {
      "ambiance": "Oppressante",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "lieux": "Pyrénées",
      "nationaliteAuteur": "Française",
      "pays": [
        "France"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Modéré",
      "smut": 0,
      "structure": [
        "Enquête / mystère"
      ],
      "themes": [
        "Mémoire",
        "traumatisme",
        "manipulation mentale"
      ],
      "univers": [
        "forest"
      ],
      "violence": 2
    }
  },
  "msolpu6ndd7e9": {
    "info": {
      "ambiance": "Sombre",
      "autoEdite": false,
      "difficulte": 2,
      "epoque": "Contemporaine",
      "lieux": "Annemasse, Haute-Savoie",
      "nationaliteAuteur": "Française",
      "pays": [
        "France"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Enquête / mystère",
        "Double temporalité"
      ],
      "themes": [
        "Enlèvement",
        "traumatisme",
        "justice"
      ],
      "traits": [
        "Héroïne forte"
      ],
      "univers": [
        "briefcase",
        "house"
      ],
      "violence": 4
    }
  },
  "msolsm9tnix1w": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "250 pages"
      },
      {
        "editor": "Charleston",
        "label": "Poche",
        "pages": "245 pages"
      }
    ],
    "info": {
      "ambiance": "Tendre",
      "autoEdite": false,
      "difficulte": 0,
      "epoque": "Contemporaine",
      "lieux": "Un train Paris-Hendaye",
      "nationaliteAuteur": "Française",
      "pays": [
        "France"
      ],
      "prixLitteraire": "Aucun",
      "romance": 1,
      "rythmeNiveau": "Modéré",
      "smut": 0,
      "structure": [
        "Récit choral (multi-POV)",
        "Narration à la troisième personne"
      ],
      "themes": [
        "Sororité",
        "solitude",
        "amour",
        "deuil",
        "famille",
        "maladie"
      ],
      "traits": [
        "Casting choral"
      ],
      "univers": [
        "train"
      ],
      "violence": 0
    }
  },
  "msolv14v7uux5": {
    "editions": [
      {
        "editor": "Eyrolles",
        "label": "Broché",
        "pages": "347 pages"
      },
      {
        "editor": "J'ai lu",
        "label": "Poche",
        "pages": "380 pages"
      }
    ],
    "info": {
      "ambiance": "Tendre",
      "autoEdite": false,
      "difficulte": 0,
      "epoque": "Contemporaine",
      "lieux": "Le chemin de Saint-Jacques-de-Compostelle",
      "nationaliteAuteur": "Française",
      "pays": [
        "France"
      ],
      "prixLitteraire": "Aucun",
      "romance": 2,
      "rythmeNiveau": "Lent et contemplatif",
      "smut": 0,
      "structure": [
        "Voyage initiatique"
      ],
      "themes": [
        "Amour de soi"
      ],
      "univers": [
        "forest",
        "house"
      ],
      "violence": 0
    }
  },
  "msolxuvp7cgxw": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "549 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "650 pages"
      }
    ],
    "info": {
      "ambiance": "Douce-amère",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "1939 à 1950",
      "lieux": "Camp de concentration pour femme, New York, Paris, Pologne",
      "nationaliteAuteur": "Américaine",
      "pays": [
        "Etats-Unis",
        "Pologne",
        "Allemagne",
        "France"
      ],
      "prixLitteraire": "Aucun",
      "romance": 1,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Récit choral (multi-POV)"
      ],
      "themes": [
        "Shoah",
        "résistance",
        "survie",
        "expérimentation médicale nazie"
      ],
      "traits": [
        "Héroïne forte"
      ],
      "triggers": [
        "Guerre"
      ],
      "univers": [
        "house",
        "city"
      ],
      "violence": 4
    },
    "saga": {
      "name": "Les femmes Ferriday",
      "ongoing": "oui",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "msoo4stya96dw": {
    "editions": [
      {
        "editor": "Faubourg Marigny",
        "label": "Broché",
        "pages": "506 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "480 pages"
      }
    ],
    "info": {
      "ambiance": "Mystérieuse",
      "autoEdite": false,
      "difficulte": 2,
      "epoque": "1884 et 1985",
      "lieux": "New-York",
      "nationaliteAuteur": "Américaine",
      "pays": [
        "Etats-Unis"
      ],
      "prixLitteraire": "Aucun",
      "recurring": [
        "house",
        "crown",
        "blossom"
      ],
      "romance": 2,
      "rythmeNiveau": "Soutenu",
      "smut": 1,
      "structure": [
        "Récit choral (multi-POV)",
        "Double temporalité"
      ],
      "themes": [
        "Condition féminine",
        "Architecture et patrimoine",
        "Secrets de famille",
        "Addiction"
      ],
      "traits": [
        "Héroïne forte"
      ],
      "univers": [
        "city"
      ],
      "violence": 1
    }
  },
  "mspv5twt9oxy8": {
    "info": {
      "ambiance": "Légère",
      "autoEdite": true,
      "difficulte": 1,
      "prixLitteraire": "Aucun",
      "romance": 0,
      "smut": 0,
      "violence": 1
    }
  },
  "msq0zlysqj3u4": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "487 pages"
      },
      {
        "editor": "Charleston",
        "label": "Poche",
        "pages": "571 pages"
      }
    ],
    "info": {
      "ambiance": "Intimiste",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine et Historique (1930 - Inde sous domination Britannique)",
      "lieux": "Province du Madhya Pradesh",
      "nationaliteAuteur": "Américaine",
      "pays": [
        "Inde"
      ],
      "prixLitteraire": "Aucun",
      "romance": 3,
      "rythmeNiveau": "Lent et contemplatif",
      "smut": 0,
      "structure": [
        "Double temporalité"
      ],
      "themes": [
        "Transmission",
        "origines",
        "condition des femmes"
      ],
      "univers": [
        "house"
      ],
      "violence": 1
    }
  },
  "msq129nb3ru8y": {
    "editions": [
      {
        "editor": "City",
        "label": "Broché",
        "pages": "358 pages"
      },
      {
        "editor": "J'ai lu",
        "label": "Poche",
        "pages": "403 pages"
      }
    ],
    "info": {
      "ambiance": "Oppressante",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "lieux": "Los Angeles",
      "nationaliteAuteur": "Américaine",
      "pays": [
        "Etats-Unis"
      ],
      "prixLitteraire": "Aucun",
      "romance": 1,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Huis clos"
      ],
      "themes": [
        "Maternité",
        "santé mentale",
        "manipulation"
      ],
      "univers": [
        "city"
      ],
      "violence": 3
    }
  },
  "msq19naammd2x": {
    "adaptation": {
      "title": "Millénium",
      "type": "Film",
      "year": "2009"
    },
    "editions": [
      {
        "editor": "Actes Sud",
        "label": "Broché",
        "pages": "575 pages"
      },
      {
        "editor": "Actes Sud",
        "label": "Poche",
        "pages": "586 pages"
      }
    ],
    "info": {
      "ambiance": "Sombre",
      "autoEdite": false,
      "difficulte": 2,
      "epoque": "Contemporaine",
      "lieux": "Stockholm",
      "nationaliteAuteur": "Suédoise",
      "pays": [
        "Suède"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Soutenu",
      "smut": 1,
      "structure": [
        "Narration à la troisième personne",
        "Enquête / mystère"
      ],
      "themes": [
        "Violence faite aux femmes",
        "justice",
        "vengeance",
        "recherche de la vérité"
      ],
      "traits": [
        "Héroïne forte"
      ],
      "univers": [
        "city",
        "briefcase"
      ],
      "violence": 3
    },
    "saga": {
      "name": "Millénium",
      "ongoing": "oui",
      "tome": "1",
      "total": "8",
      "type": "tome"
    }
  },
  "msq1dnduazcym": {
    "editions": [
      {
        "editor": "JC Lattès",
        "label": "Broché",
        "pages": "320 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "288 pages"
      }
    ],
    "info": {
      "ambiance": "Estivale",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "lieux": "Biarritz",
      "nationaliteAuteur": "Française",
      "pays": [
        "France"
      ],
      "prixLitteraire": "Aucun",
      "romance": 2,
      "rythmeNiveau": "Modéré",
      "smut": 0,
      "structure": [
        "Récit choral (multi-POV)"
      ],
      "themes": [
        "Amitié",
        "seconde chance",
        "famille"
      ],
      "traits": [
        "Casting choral"
      ],
      "univers": [
        "beach"
      ],
      "violence": 0
    }
  },
  "msq1jcisrkhpt": {
    "editions": [
      {
        "editor": "City",
        "label": "Broché",
        "pages": "352 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "375 pages"
      }
    ],
    "info": {
      "ambiance": "Malsaine",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporain",
      "lieux": "Yorkshire",
      "nationaliteAuteur": "Irlandaise",
      "pays": [
        "Angleterre"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "themes": [
        "Maternité",
        "santé mentale",
        "disparition"
      ],
      "univers": [
        "house"
      ],
      "violence": 2
    }
  },
  "msq1nuv6ef024": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "384 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "480 pages"
      }
    ],
    "info": {
      "ambiance": "Cosy",
      "autoEdite": false,
      "difficulte": 0,
      "epoque": "Contemporaine",
      "lieux": "Londres",
      "nationaliteAuteur": "Britannique",
      "pays": [
        "Royaume-Uni"
      ],
      "prixLitteraire": "Aucun",
      "romance": 2,
      "rythmeNiveau": "Lent et contemplatif",
      "smut": 0,
      "structure": [
        "Narration à la troisième personne"
      ],
      "themes": [
        "Rupture",
        "amitié",
        "liens intergénérationnels"
      ],
      "traits": [
        "Réservé"
      ],
      "univers": [
        "city"
      ],
      "violence": 0
    }
  },
  "msq1pj386k4m1": {
    "info": {
      "ambiance": "Angoissante",
      "autoEdite": false,
      "difficulte": 2,
      "epoque": "Contemporain",
      "lieux": "Whitstable, Kent",
      "nationaliteAuteur": "Anglaise",
      "pays": [
        "Angleterre"
      ],
      "prixLitteraire": "Aucun",
      "romance": 2,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Récit choral (multi-POV)"
      ],
      "themes": [
        "Manipulation",
        "relations toxiques",
        "vulnérabilité"
      ],
      "traits": [
        "Héroïne forte"
      ],
      "univers": [
        "house"
      ],
      "violence": 3
    }
  },
  "msq1u5470o8n4": {
    "editions": [
      {
        "editor": "Incartade(s)",
        "label": "Broché",
        "pages": "313 pages"
      },
      {
        "editor": "123",
        "label": "Poche",
        "pages": "296 pages"
      }
    ],
    "info": {
      "ambiance": "Angoissante",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "lieux": "Paris",
      "nationaliteAuteur": "Française",
      "pays": [
        "France"
      ],
      "prixLitteraire": "Aucun",
      "romance": 1,
      "rythmeNiveau": "Soutenu",
      "smut": 1,
      "structure": [
        "Enquête / mystère"
      ],
      "themes": [
        "Confiance",
        "trahison",
        "secrets",
        "justice"
      ],
      "traits": [
        "Héroïne forte"
      ],
      "univers": [
        "city",
        "scale"
      ],
      "violence": 3
    },
    "saga": {
      "name": "Alexane Laroche",
      "ongoing": "oui",
      "tome": "3",
      "total": "5",
      "type": "tome"
    }
  },
  "msr9vdl93tak0": {
    "info": {
      "ambiance": "Mystérieuse",
      "autoEdite": true,
      "difficulte": 4,
      "epoque": "Moyen Âge",
      "lieux": "Royaume Argalh",
      "nationaliteAuteur": "Française",
      "pays": [
        "Royaume Argalh"
      ],
      "prixLitteraire": "Aucun",
      "romance": 3,
      "rythmeNiveau": "Soutenu",
      "smut": 4,
      "themes": [
        "Récit initiatique"
      ],
      "traits": [
        "Héroïne forte"
      ],
      "triggers": [
        "Contenu sexuel"
      ],
      "univers": [
        "castle"
      ],
      "violence": 2
    },
    "saga": {
      "name": "Les chroniques d'Argalh",
      "ongoing": "oui",
      "tome": "1",
      "total": "1",
      "type": "tome"
    }
  },
  "msra4650fpd24": {
    "info": {
      "ambiance": "Vibrante",
      "autoEdite": true,
      "difficulte": 2,
      "epoque": "Contemporain",
      "lieux": "Île de Jeju, Seoul",
      "nationaliteAuteur": "Française",
      "pays": [
        "Corée du Sud"
      ],
      "prixLitteraire": "Aucun",
      "romance": 5,
      "rythmeNiveau": "Soutenu",
      "smut": 2,
      "structure": [
        "Récit choral (multi-POV)",
        "Romance principale"
      ],
      "themes": [
        "Amour",
        "sororité",
        "amitié",
        "traumas du passé",
        "famille",
        "résilience",
        "écologie",
        "traditions VS Modernité."
      ],
      "traits": [
        "Héroïne forte"
      ],
      "triggers": [
        "Deuil"
      ],
      "univers": [
        "beach"
      ],
      "violence": 1
    }
  },
  "msx6m72x5b2qg": {
    "editions": [
      {
        "editor": "Robert Laffont",
        "label": "Broché",
        "pages": "400 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "416 pages"
      }
    ]
  },
  "msx6obsj3lv9q": {
    "editions": [
      {
        "editor": "Albin Michel",
        "label": "Broché",
        "pages": "490 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "576 pages"
      }
    ]
  },
  "msx6qoiitl2jm": {
    "editions": [
      {
        "editor": "Sonatine",
        "label": "Broché",
        "pages": "440 pages"
      },
      {
        "editor": "10/18",
        "label": "Poche",
        "pages": "470 pages"
      }
    ],
    "info": {
      "autoEdite": false,
      "difficulte": 0,
      "prixLitteraire": "Aucun",
      "romance": 0,
      "smut": 0,
      "structure": [
        "Huis clos",
        "Enquête / mystère",
        "Confession / récit à la première personne"
      ],
      "traits": [
        "Anti-héros",
        "Famille complexe"
      ],
      "univers": [
        "mountain"
      ],
      "violence": 0
    },
    "saga": {
      "announcedTotal": "4",
      "name": "Ernest Cunningham",
      "ongoing": "oui",
      "tome": "1",
      "total": "4",
      "type": "tome"
    }
  },
  "msx6ttaqkahfi": {
    "editions": [
      {
        "editor": "Sonatine",
        "label": "Broché",
        "pages": "414 pages"
      },
      {
        "editor": "Points",
        "label": "Poche",
        "pages": "438 pages"
      }
    ],
    "saga": {
      "announcedTotal": "2",
      "name": "Inspecteur Nelson",
      "ongoing": "non",
      "tome": "1",
      "total": "2",
      "type": "tome"
    }
  },
  "msx738xp7juke": {
    "editions": [
      {
        "editor": "Slatkine & Cie",
        "label": "Broché",
        "pages": "412 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "480 pages"
      }
    ],
    "saga": {
      "name": "Le collectionneur",
      "ongoing": "non",
      "tome": "2",
      "total": "2",
      "type": "tome"
    }
  },
  "msx75362sjxgv": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "544 pages"
      },
      {
        "editor": "Folio",
        "label": "Poche",
        "pages": "608 pages"
      }
    ]
  },
  "msztx6fdg6jnh": {
    "info": {
      "ambiance": "Angoissante",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "lieux": "Nord de Londres",
      "nationaliteAuteur": "Britannique",
      "pays": [
        "Angleterre"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Modéré",
      "smut": 0,
      "structure": [
        "Narration à la troisième personne"
      ],
      "themes": [
        "Maternité",
        "deuil",
        "secrets",
        "couple"
      ],
      "univers": [
        "house"
      ],
      "violence": 2
    }
  },
  "msztz9frvj1z5": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "501 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "608 pages"
      }
    ],
    "info": {
      "ambiance": "Rurale / champêtre",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Des années 1930 à aujourd'hui",
      "lieux": "Normandie",
      "nationaliteAuteur": "Française",
      "pays": [
        "France"
      ],
      "prixLitteraire": "Aucun",
      "romance": 2,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Narration à la troisième personne",
        "Fresque historique multi-générationnelle"
      ],
      "themes": [
        "Famille",
        "transmission",
        "secrets",
        "identité"
      ],
      "traits": [
        "Héroïne forte"
      ],
      "univers": [
        "house"
      ],
      "violence": 1
    },
    "saga": {
      "announcedTotal": "4",
      "name": "Le secret des Agapanthes",
      "ongoing": "oui",
      "tome": "2",
      "total": "3",
      "type": "tome"
    }
  },
  "mszu1v4scv2gg": {
    "editions": [
      {
        "editor": "Hauteville",
        "label": "Broché",
        "pages": "480 pages"
      },
      {
        "editor": "Hauteville",
        "label": "Poche",
        "pages": "456 pages"
      }
    ],
    "info": {
      "ambiance": "Sombre",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "lieux": "Maypole",
      "nationaliteAuteur": "Britannique",
      "pays": [
        "Angleterre"
      ],
      "prixLitteraire": "Aucun",
      "romance": 2,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Narration à la troisième personne",
        "Récit choral (multi-POV)"
      ],
      "themes": [
        "Disparition",
        "manipulation",
        "secrets",
        "mensonges"
      ],
      "univers": [
        "house"
      ],
      "violence": 3
    }
  },
  "mszu40phm7kxu": {
    "editions": [
      {
        "editor": "Robert Laffont",
        "label": "Broché",
        "pages": "424 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "240 pages"
      }
    ],
    "info": {
      "ambiance": "Oppressante",
      "autoEdite": false,
      "difficulte": 2,
      "epoque": "Contemporain",
      "lieux": "Londres",
      "nationaliteAuteur": "Britannique",
      "pays": [
        "Angleterre"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Modéré",
      "smut": 0,
      "structure": [
        "Narration à la troisième personne"
      ],
      "themes": [
        "Maternité",
        "mensonge",
        "manipulation",
        "harcèlement"
      ],
      "univers": [
        "city"
      ],
      "violence": 3
    }
  },
  "mszu58yqzhgcf": {
    "info": {
      "ambiance": "Sombre",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "lieux": "Normandie",
      "nationaliteAuteur": "Français",
      "pays": [
        "France"
      ],
      "prixLitteraire": "Aucun",
      "romance": 1,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Enquête / mystère",
        "Narration à la troisième personne",
        "Double temporalité"
      ],
      "themes": [
        "Enfance",
        "culpabilité",
        "secrets",
        "meurtre"
      ],
      "univers": [
        "house"
      ],
      "violence": 4
    }
  },
  "mszvq6jdnrn00": {
    "info": {
      "ambiance": "Légère",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "lieux": "Eastbourne",
      "nationaliteAuteur": "Britannique",
      "pays": [
        "Royaume-Uni"
      ],
      "prixLitteraire": "Aucun",
      "romance": 1,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Enquête / mystère",
        "Narration à la troisième personne"
      ],
      "themes": [
        "Applications rencontre",
        "célibat",
        "pression sociale",
        "meurtre"
      ],
      "traits": [
        "Héroïne forte"
      ],
      "univers": [
        "beach"
      ],
      "violence": 2
    }
  },
  "mszvt4h1tj1hy": {
    "info": {
      "ambiance": "Sombre",
      "autoEdite": false,
      "difficulte": 2,
      "epoque": "Contemporaine",
      "lieux": "Southampton",
      "nationaliteAuteur": "Britannique",
      "pays": [
        "Angleterre"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Haletant",
      "smut": 0,
      "structure": [
        "Enquête / mystère",
        "Narration à la troisième personne"
      ],
      "themes": [
        "Esclavage moderne",
        "violence",
        "exploitation",
        "vengeance"
      ],
      "traits": [
        "Héroïne forte"
      ],
      "triggers": [
        "Violence"
      ],
      "univers": [
        "city"
      ],
      "violence": 4
    },
    "saga": {
      "name": "Helen Grace",
      "ongoing": "oui",
      "tome": "13",
      "total": "13",
      "type": "tome"
    }
  },
  "mszvwjgookxob": {
    "editions": [
      {
        "editor": "Récamier",
        "label": "Broché",
        "pages": "394 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "448 pages"
      }
    ],
    "info": {
      "ambiance": "Glaçante",
      "autoEdite": false,
      "difficulte": 2,
      "epoque": "Contemporaine",
      "lieux": "Savoie",
      "nationaliteAuteur": "Française",
      "pays": [
        "France"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Modéré",
      "smut": 0,
      "structure": [
        "Huis clos",
        "Enquête / mystère"
      ],
      "themes": [
        "Psychologie",
        "fascination pour le danger",
        "prédation"
      ],
      "univers": [
        "briefcase",
        "scale",
        "mountain"
      ],
      "violence": 4
    }
  },
  "mszw11scia6ot": {
    "editions": [
      {
        "editor": "Albin Michel",
        "label": "Broché",
        "pages": "632 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "768 pages"
      }
    ],
    "info": {
      "ambiance": "Tendre",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Des années 1930 à aujourd'hui",
      "formatPhysique": "Poche",
      "lieux": "Gueugnon, Bourgogne",
      "nationaliteAuteur": "Française",
      "pays": [
        "France"
      ],
      "prixLitteraire": "Aucun",
      "romance": 2,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Double temporalité",
        "Narration à la troisième personne"
      ],
      "themes": [
        "Famille",
        "secrets",
        "mémoire",
        "violences"
      ],
      "traits": [
        "Héroïne forte",
        "Famille complexe"
      ],
      "univers": [
        "house"
      ],
      "violence": 3
    }
  },
  "mszw8b7pavizr": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "496 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "560 pages"
      }
    ],
    "info": {
      "ambiance": "Sombre",
      "autoEdite": false,
      "difficulte": 2,
      "epoque": "Contemporaine",
      "lieux": "Madrid",
      "nationaliteAuteur": "Espagnole",
      "pays": [
        "Espagne"
      ],
      "prixLitteraire": "Aucun",
      "romance": 1,
      "rythmeNiveau": "Haletant",
      "smut": 0,
      "structure": [
        "Récit choral (multi-POV)",
        "Enquête / mystère"
      ],
      "themes": [
        "Crime",
        "traumatisme",
        "justice",
        "corruption"
      ],
      "traits": [
        "Casting choral"
      ],
      "univers": [
        "city"
      ],
      "violence": 4
    },
    "saga": {
      "name": "Antonia Scott",
      "ongoing": "non",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "mszwbo128sa1u": {
    "info": {
      "ambiance": "Estivale",
      "autoEdite": false,
      "difficulte": 0,
      "epoque": "Contemporaine",
      "lieux": "Palerme",
      "nationaliteAuteur": "Française",
      "pays": [
        "Italie"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Double temporalité"
      ],
      "themes": [
        "Famille",
        "mémoire",
        "transmission",
        "identité"
      ],
      "traits": [
        "Héroïne forte",
        "En quête de ses origines"
      ],
      "univers": [
        "beach"
      ],
      "violence": 0
    }
  },
  "mszwewsgaww8n": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "463 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "544 pages"
      }
    ],
    "info": {
      "ambiance": "Glaçante",
      "autoEdite": false,
      "difficulte": 2,
      "epoque": "Contemporaine",
      "formatPhysique": "Poche",
      "lieux": "Crans-Montana",
      "nationaliteAuteur": "Britannique",
      "pays": [
        "Suisse"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Modéré",
      "smut": 0,
      "structure": [
        "Huis clos"
      ],
      "themes": [
        "Traumatisme",
        "secrets",
        "maladie mentale",
        "isolement"
      ],
      "univers": [
        "mountain"
      ],
      "violence": 3
    },
    "saga": {
      "name": "Elin Warner",
      "ongoing": "non",
      "tome": "1",
      "total": "2",
      "type": "tome"
    }
  },
  "mszwksunq1ena": {
    "info": {
      "ambiance": "Tendre",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "1920 à aujourd'hui",
      "lieux": "Corrèze",
      "nationaliteAuteur": "Française",
      "pays": [
        "France"
      ],
      "prixLitteraire": "Prix Maison de la Presse 2026",
      "romance": 1,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Narration à la troisième personne",
        "Récit choral (multi-POV)",
        "Fresque historique multi-générationnelle"
      ],
      "themes": [
        "Condition féminine",
        "liberté",
        "famille",
        "secrets"
      ],
      "traits": [
        "Héroïne forte",
        "Famille complexe"
      ],
      "univers": [
        "house"
      ],
      "violence": 2
    }
  },
  "mszwnn6rziq7y": {
    "editions": [
      {
        "editor": "Bookouture",
        "label": "Broché",
        "pages": "280 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "338 pages"
      }
    ],
    "info": {
      "ambiance": "Malsaine",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "lieux": "Quartier résidentiel australien",
      "nationaliteAuteur": "Australienne",
      "pays": [
        "Australie"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Récit choral (multi-POV)"
      ],
      "themes": [
        "Maternité",
        "apparences",
        "mensonges",
        "manipulation"
      ],
      "univers": [
        "house"
      ],
      "violence": 2
    }
  },
  "mszwp97xcbkp9": {
    "info": {
      "ambiance": "Sombre",
      "autoEdite": false,
      "difficulte": 2,
      "epoque": "Années 1970",
      "lieux": "Staten Island",
      "nationaliteAuteur": "Américaine",
      "pays": [
        "Etats-Unis"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Huis clos"
      ],
      "themes": [
        "Handicap",
        "maladie mentale",
        "famille",
        "secrets"
      ],
      "traits": [
        "Héroïne forte"
      ],
      "univers": [
        "house"
      ],
      "violence": 3
    }
  },
  "mszwrbt7kasju": {
    "info": {
      "ambiance": "Épique",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "lieux": "En pleine mer",
      "nationaliteAuteur": "Française",
      "prixLitteraire": "Aucun",
      "romance": 1,
      "rythmeNiveau": "Modéré",
      "smut": 0,
      "structure": [
        "Huis clos"
      ],
      "themes": [
        "Famille",
        "héritage",
        "secrets",
        "manipulation"
      ],
      "univers": [
        "beach"
      ],
      "violence": 2
    }
  },
  "mszwu6i1197ok": {
    "editions": [
      {
        "editor": "Robert Laffont",
        "label": "Broché",
        "pages": "512 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "480 pages"
      }
    ],
    "info": {
      "ambiance": "Intimiste",
      "autoEdite": false,
      "difficulte": 2,
      "epoque": "Années folles",
      "lieux": "Francfort-sur-le-Main",
      "nationaliteAuteur": "Allemande",
      "pays": [
        "Allemagne"
      ],
      "prixLitteraire": "Aucun",
      "romance": 3,
      "rythmeNiveau": "Modéré",
      "smut": 1,
      "structure": [
        "Récit choral (multi-POV)",
        "Narration à la troisième personne"
      ],
      "themes": [
        "Emancipation féminine",
        "ambition",
        "amitié",
        "sororité"
      ],
      "traits": [
        "Héroïne forte"
      ],
      "univers": [
        "city",
        "briefcase"
      ],
      "violence": 2
    },
    "saga": {
      "ongoing": "oui",
      "tome": "1",
      "total": "1",
      "type": "tome"
    }
  },
  "mt02yocu7gkfk": {
    "editions": [
      {
        "editor": "Milady",
        "label": "Broché",
        "pages": "480 pages"
      },
      {
        "editor": "Hauteville",
        "label": "Poche",
        "pages": "500 pages"
      }
    ],
    "info": {
      "ambiance": "Flamboyante",
      "autoEdite": false,
      "difficulte": 2,
      "epoque": "Contemporaine",
      "lieux": "Hollywood",
      "nationaliteAuteur": "Américaine",
      "pays": [
        "Etats-Unis"
      ],
      "prixLitteraire": "Aucun",
      "romance": 3,
      "rythmeNiveau": "Soutenu",
      "smut": 1,
      "structure": [
        "Narration à la troisième personne"
      ],
      "themes": [
        "Amour",
        "identité",
        "célébrité",
        "ambition"
      ],
      "traits": [
        "Héroïne forte"
      ],
      "univers": [
        "city"
      ],
      "violence": 1
    }
  },
  "mt031wvbsgnqp": {
    "editions": [
      {
        "editor": "Incartade(s)",
        "label": "Broché",
        "pages": "264 pages"
      },
      {
        "editor": "123",
        "label": "Poche",
        "pages": "320 pages"
      }
    ],
    "info": {
      "ambiance": "Oppressante",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "lieux": "Paris",
      "nationaliteAuteur": "Française",
      "pays": [
        "France"
      ],
      "prixLitteraire": "Aucun",
      "romance": 1,
      "rythmeNiveau": "Haletant",
      "smut": 0,
      "structure": [
        "Narration à la troisième personne",
        "Enquête / mystère"
      ],
      "themes": [
        "Meurtre",
        "vengeance",
        "traumatisme",
        "justice"
      ],
      "traits": [
        "Héroïne forte"
      ],
      "univers": [
        "scale",
        "briefcase"
      ],
      "violence": 4
    },
    "saga": {
      "name": "Commandant Alexane Laroche",
      "ongoing": "non",
      "tome": "2",
      "total": "5",
      "type": "tome"
    }
  },
  "mt035i5vh00mm": {
    "editions": [
      {
        "editor": "Les presses de la cité",
        "label": "Broché",
        "pages": "352 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "432 pages"
      }
    ],
    "info": {
      "ambiance": "Sombre",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "lieux": "Nord de l'Etat de New York",
      "nationaliteAuteur": "Canadienne",
      "pays": [
        "Etats-Unis"
      ],
      "prixLitteraire": "Aucun",
      "romance": 1,
      "rythmeNiveau": "Haletant",
      "smut": 0,
      "structure": [
        "Narration à la troisième personne"
      ],
      "themes": [
        "Famille toxique",
        "héritage",
        "manipulation",
        "jalousie"
      ],
      "violence": 3
    }
  },
  "mt03kiaw1kdyx": {
    "editions": [
      {
        "editor": "Albin Michel",
        "label": "Broché",
        "pages": "304 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "278 pages"
      }
    ],
    "info": {
      "ambiance": "Poétique",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "formatPhysique": "Poche",
      "lieux": "Baie de Somme",
      "nationaliteAuteur": "Française",
      "pays": [
        "France"
      ],
      "prixLitteraire": "Aucun",
      "romance": 1,
      "rythmeNiveau": "Lent et contemplatif",
      "smut": 0,
      "structure": [
        "Double temporalité"
      ],
      "themes": [
        "Enfance",
        "amitié",
        "rivalité",
        "nature"
      ],
      "univers": [
        "beach"
      ],
      "violence": 1
    }
  },
  "mt03nnb1jwyam": {
    "editions": [
      {
        "editor": "Albin Michel",
        "label": "Broché",
        "pages": "311 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "352 pages"
      }
    ],
    "info": {
      "ambiance": "Malsaine",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "formatPhysique": "Poche",
      "lieux": "Banlieue londonienne",
      "nationaliteAuteur": "Française",
      "pays": [
        "Angleterre"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Modéré",
      "smut": 0,
      "structure": [
        "Narration à la troisième personne"
      ],
      "themes": [
        "Isolement",
        "emprise",
        "apparences",
        "vulnérabilité"
      ],
      "univers": [
        "city"
      ],
      "violence": 2
    }
  },
  "mt04g51htij79": {
    "editions": [
      {
        "editor": "Fayard",
        "label": "Broché",
        "pages": "388 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "264 pages"
      }
    ]
  },
  "mt04i67z795lq": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "484 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "484 pages"
      }
    ],
    "saga": {
      "name": "Le parfum des fleurs sauvages",
      "ongoing": "oui",
      "tome": "1",
      "total": "2",
      "type": "tome"
    }
  },
  "mt04khylf1aje": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "496 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "528 pages"
      }
    ]
  },
  "mt04p020vfv3t": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "489 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "607 pages"
      }
    ]
  },
  "mt04rrgxanj4o": {
    "editions": [
      {
        "editor": "Gallimard",
        "label": "Broché",
        "pages": "365 pages"
      },
      {
        "editor": "Folio",
        "label": "Poche",
        "pages": "435 pages"
      }
    ],
    "saga": {
      "name": "William Wisting",
      "ongoing": "oui",
      "tome": "1",
      "total": "9",
      "type": "tome"
    }
  },
  "mt04wpufc70th": {
    "editions": [
      {
        "editor": "Matin Calme",
        "label": "Broché",
        "pages": "253 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "308 pages"
      }
    ]
  },
  "mt04zx2bwhbxu": {
    "editions": [
      {
        "editor": "Les Escales",
        "label": "Broché",
        "pages": "368 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "416 pages"
      }
    ]
  },
  "mt05224la38ub": {
    "adaptation": {
      "title": "Little fires everywhere",
      "type": "Série",
      "year": "2025"
    },
    "editions": [
      {
        "editor": "Sonatine",
        "label": "Broché",
        "pages": "384 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "480 pages"
      }
    ]
  },
  "mt057qasqlz3b": {
    "editions": [
      {
        "editor": "Faubourg Marigny",
        "label": "Broché",
        "pages": "510 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "492 pages"
      }
    ]
  },
  "mt059xya3m55z": {
    "editions": [
      {
        "editor": "Hugo & Cie",
        "label": "Broché",
        "pages": "384 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "384 pages"
      }
    ]
  },
  "mt05ffr60k5l3": {
    "editions": [
      {
        "editor": "Calmann-Lévy",
        "label": "Broché",
        "pages": "400 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "408 pages"
      }
    ]
  },
  "mt05i6yu3uphl": {
    "editions": [
      {
        "editor": "Incartade(s)",
        "label": "Broché",
        "pages": "216 pages"
      },
      {
        "editor": "123",
        "label": "Poche",
        "pages": "315 pages"
      }
    ],
    "saga": {
      "name": "Alexane Laroche",
      "ongoing": "oui",
      "tome": "1",
      "total": "5",
      "type": "tome"
    }
  },
  "mt05npym3uhjf": {
    "editions": [
      {
        "editor": "Calmann-Lévy",
        "label": "Broché",
        "pages": "316 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "299 pages"
      }
    ],
    "info": {
      "ambiance": "Sombre",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "formatPhysique": "Grand format",
      "lieux": "Bretagne",
      "nationaliteAuteur": "Français",
      "pays": [
        "France"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Modéré",
      "smut": 0,
      "structure": [
        "Enquête / mystère",
        "Narration à la troisième personne"
      ],
      "themes": [
        "Disparition",
        "traumatisme"
      ],
      "univers": [
        "house"
      ],
      "violence": 3
    }
  },
  "mt05pp52nj3in": {
    "editions": [
      {
        "editor": "Récamier",
        "label": "Broché",
        "pages": "368 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "360 pages"
      }
    ],
    "info": {
      "ambiance": "Malsaine",
      "autoEdite": false,
      "difficulte": 2,
      "epoque": "Contemporaine",
      "lieux": "Belgique",
      "nationaliteAuteur": "Belgique",
      "pays": [
        "Belgique"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "themes": [
        "Emprise",
        "identité",
        "secrets"
      ],
      "univers": [
        "city"
      ],
      "violence": 3
    }
  },
  "mt05rlwbqxdb5": {
    "editions": [
      {
        "editor": "City",
        "label": "Broché",
        "pages": "320 pages"
      },
      {
        "editor": "J'ai lu",
        "label": "Poche",
        "pages": "448 pages"
      }
    ],
    "info": {
      "ambiance": "Mystérieuse",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "formatPhysique": "Poche",
      "lieux": "Los Angeles",
      "nationaliteAuteur": "Américaine",
      "pays": [
        "Etats-Unis"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Récit choral (multi-POV)"
      ],
      "themes": [
        "Deuil",
        "secrets",
        "manipulation",
        "obsession"
      ],
      "univers": [
        "city"
      ],
      "violence": 1
    }
  },
  "mt05tqi3exm72": {
    "editions": [
      {
        "editor": "Editions du Masque",
        "label": "Broché",
        "pages": "332 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "352 pages"
      }
    ],
    "info": {
      "ambiance": "Oppressante",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "formatPhysique": "Poche",
      "lieux": "France",
      "nationaliteAuteur": "Française",
      "pays": [
        "France"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Modéré",
      "smut": 0,
      "structure": [
        "Huis clos"
      ],
      "themes": [
        "Emprise",
        "violence conjugale"
      ],
      "violence": 4
    }
  },
  "mt05vu1me9bbv": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "480 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "528 pages"
      }
    ],
    "info": {
      "ambiance": "Oppressante",
      "autoEdite": false,
      "difficulte": 2,
      "epoque": "Contemporaine",
      "formatPhysique": "Poche",
      "lieux": "Campagne française",
      "nationaliteAuteur": "Française",
      "pays": [
        "France"
      ],
      "prixLitteraire": "Aucun",
      "romance": 1,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Enquête / mystère"
      ],
      "themes": [
        "Maltraitance infantile",
        "abandon",
        "protection de l'enfance"
      ],
      "triggers": [
        "Violence"
      ],
      "univers": [
        "scale",
        "briefcase"
      ],
      "violence": 5
    },
    "saga": {
      "name": "Virginie Sevran",
      "ongoing": "oui",
      "tome": "3",
      "total": "3",
      "type": "tome"
    }
  },
  "mt05xn6xuu4h2": {
    "editions": [
      {
        "editor": "XO",
        "label": "Broché",
        "pages": "320 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "336 pages"
      }
    ],
    "info": {
      "ambiance": "Sombre",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "lieux": "Wisconsin",
      "nationaliteAuteur": "Américaine",
      "pays": [
        "Etats-Unis"
      ],
      "prixLitteraire": "Aucun",
      "romance": 1,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Narration à la troisième personne"
      ],
      "themes": [
        "Famille",
        "secrets",
        "mensonges"
      ],
      "traits": [
        "Famille complexe"
      ],
      "univers": [
        "house"
      ],
      "violence": 3
    }
  },
  "mt05zplerb7nv": {
    "editions": [
      {
        "editor": "Gallimard",
        "label": "Broché",
        "pages": "485 pages"
      },
      {
        "editor": "Folio",
        "label": "Poche",
        "pages": "592 pages"
      }
    ],
    "info": {
      "ambiance": "Mélancolique",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "De 1914 à 2022",
      "lieux": "Morvan",
      "nationaliteAuteur": "Française",
      "pays": [
        "France"
      ],
      "prixLitteraire": "Aucun",
      "romance": 2,
      "rythmeNiveau": "Modéré",
      "smut": 0,
      "structure": [
        "Récit choral (multi-POV)",
        "Fresque historique multi-générationnelle"
      ],
      "themes": [
        "Guerre",
        "violence",
        "transmission",
        "secrets"
      ],
      "traits": [
        "Famille complexe"
      ],
      "triggers": [
        "Violence",
        "Guerre"
      ],
      "univers": [
        "house"
      ],
      "violence": 4
    }
  },
  "mt1arnrs1mjdz": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "480 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "512 pages"
      }
    ],
    "saga": {
      "name": "Kate Waters",
      "ongoing": "oui",
      "tome": "2",
      "total": "3",
      "type": "tome"
    }
  },
  "mt1mrs2rj64j9": {
    "editions": [
      {
        "editor": "Grasset",
        "label": "Broché",
        "pages": "224 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "234 pages"
      }
    ]
  },
  "mt1my2izyooxg": {
    "info": {
      "autoEdite": true,
      "difficulte": 0,
      "prixLitteraire": "Aucun",
      "romance": 0,
      "smut": 0,
      "violence": 0
    }
  },
  "mt1n3djexa2l3": {
    "editions": [
      {
        "editor": "Hauteville",
        "label": "Broché",
        "pages": "416 pages"
      },
      {
        "editor": "Hauteville",
        "label": "Poche",
        "pages": "382 pages"
      }
    ]
  },
  "mt1n7ck2lhjva": {
    "editions": [
      {
        "editor": "Mera",
        "label": "Broché",
        "pages": "370 pages"
      },
      {
        "editor": "Points",
        "label": "Poche",
        "pages": "384 pages"
      }
    ]
  },
  "mt1namrtxfecy": {
    "editions": [
      {
        "editor": "Calmann-Lévy",
        "label": "Broché",
        "pages": "389 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "403 pages"
      }
    ]
  },
  "mt1nh6ae8zd2q": {
    "saga": {
      "name": "Campbell et Carter",
      "ongoing": "non",
      "tome": "1",
      "total": "7",
      "type": "tome"
    }
  },
  "mt1nk0c98o44d": {
    "info": {
      "autoEdite": true,
      "difficulte": 0,
      "prixLitteraire": "Aucun",
      "romance": 0,
      "smut": 0,
      "violence": 0
    }
  },
  "mt7119yp4cxn5": {
    "editions": [
      {
        "editor": "Le cherche midi",
        "label": "Broché",
        "pages": "523 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "576 pages"
      }
    ]
  },
  "mt715aq14d12u": {
    "editions": [
      {
        "editor": "Sonatine",
        "label": "Broché",
        "pages": "442 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "528 pages"
      }
    ],
    "saga": {
      "name": "1793",
      "ongoing": "oui",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "mt718x0ckds0h": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "445 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "480 pages"
      }
    ]
  },
  "mt71cwslh5tce": {
    "editions": [
      {
        "editor": "Albin Michel",
        "label": "Broché",
        "pages": "576 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "641 pages"
      }
    ],
    "saga": {
      "name": "Fabian Risk",
      "ongoing": "oui",
      "tome": "3",
      "total": "6",
      "type": "tome"
    }
  },
  "mt71fvv8zrt3y": {
    "editions": [
      {
        "editor": "Actes Sud",
        "label": "Broché",
        "pages": "510 pages"
      },
      {
        "editor": "Babel",
        "label": "Poche",
        "pages": "628 pages"
      }
    ],
    "saga": {
      "name": "Joona Linna",
      "ongoing": "oui",
      "tome": "1",
      "total": "9",
      "type": "tome"
    }
  },
  "mt71jisi29epg": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "272 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "288 pages"
      }
    ]
  },
  "mt71mskrealg4": {
    "saga": {
      "name": "Finlay Donovan est mortelle",
      "ongoing": "oui",
      "tome": "1",
      "total": "6",
      "type": "tome"
    }
  },
  "mt71s2yaowdt5": {
    "editions": [
      {
        "editor": "Faubourg Marigny",
        "label": "Broché",
        "pages": "495 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "496 pages"
      }
    ]
  },
  "mt71va2xchsh6": {
    "editions": [
      {
        "editor": "Le cherche midi",
        "label": "Broché",
        "pages": "368 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "336 pages"
      }
    ],
    "saga": {
      "name": "Le club des amateurs de romans policiers",
      "ongoing": "oui",
      "tome": "1",
      "total": "7",
      "type": "tome"
    }
  },
  "mt78r5d2g305i": {
    "editions": [
      {
        "editor": "Albin Michel",
        "label": "Broché",
        "pages": "394 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "400 pages"
      }
    ]
  },
  "mt78ux1j4nvmv": {
    "editions": [
      {
        "editor": "Faubourg Marigny",
        "label": "Broché",
        "pages": "484 pages"
      },
      {
        "editor": "J'ai lu",
        "label": "Poche",
        "pages": "512 pages"
      }
    ]
  },
  "mt793tgarw66d": {
    "editions": [
      {
        "editor": "Les presses de la cité",
        "label": "Broché",
        "pages": "360 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "336 pages"
      }
    ]
  },
  "mt798cyty5bri": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "332 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "320 pages"
      }
    ]
  },
  "mt79wh0xe5sv9": {
    "editions": [
      {
        "editor": "Albin Michel",
        "label": "Broché",
        "pages": "336 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "352 pages"
      }
    ]
  },
  "mt7a0u0gvp6cp": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "544 pages"
      },
      {
        "editor": "Charleston",
        "label": "Poche",
        "pages": "608 pages"
      }
    ]
  },
  "mt7a44t0tghk5": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "262 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "312 pages"
      }
    ]
  },
  "mt7a7etui48fb": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "359 pages"
      },
      {
        "editor": "10/18",
        "label": "Poche",
        "pages": "360 pages"
      }
    ]
  },
  "mt7athdwxhy2w": {
    "editions": [
      {
        "editor": "Héliotrope",
        "label": "Broché",
        "pages": "374 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "360 pages"
      }
    ]
  },
  "mt8dh2quv0dka": {
    "editions": [
      {
        "editor": "XO",
        "label": "Broché",
        "pages": "464 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "515 pages"
      }
    ],
    "saga": {
      "name": "Martin Servaz",
      "ongoing": "oui",
      "tome": "5",
      "total": "9",
      "type": "tome"
    }
  },
  "mt8dj1d5slaeb": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "340 pages"
      },
      {
        "editor": "Archipoche",
        "label": "Poche",
        "pages": "432 pages"
      }
    ]
  },
  "mt8dwxcsxe4le": {
    "editions": [
      {
        "editor": "Plon",
        "label": "Broché",
        "pages": "420 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "480 pages"
      }
    ]
  },
  "mt8e2fpkq1us0": {
    "adaptation": {
      "title": "Chanson douce",
      "type": "Film"
    },
    "editions": [
      {
        "editor": "Gallimard",
        "label": "Broché",
        "pages": "227 pages"
      },
      {
        "editor": "Folio",
        "label": "Poche",
        "pages": "245 pages"
      }
    ]
  },
  "mt8e7cgeqa6en": {
    "editions": [
      {
        "editor": "Albin Michel",
        "label": "Broché",
        "pages": "320 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "312 pages"
      }
    ]
  },
  "mt8eg2jt8ewi9": {
    "editions": [
      {
        "editor": "Fayard",
        "label": "Broché",
        "pages": "557 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "662 pages"
      }
    ]
  },
  "mt8ek7wxcwr71": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "496 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "504 pages"
      }
    ],
    "saga": {
      "name": "Finlay Donovan est mortelle",
      "ongoing": "oui",
      "tome": "2",
      "total": "6",
      "type": "tome"
    }
  },
  "mt8em08qba5ig": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "480 pages"
      },
      {
        "editor": "Charleston",
        "label": "Poche",
        "pages": "483 pages"
      }
    ]
  },
  "mt8ep1v1ysk82": {
    "editions": [
      {
        "editor": "Belfond",
        "label": "Broché",
        "pages": "407 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "544 pages"
      }
    ]
  },
  "mt8erdq0fhe3x": {
    "editions": [
      {
        "editor": "Albin Michel",
        "label": "Broché",
        "pages": "444 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "478 pages"
      }
    ],
    "saga": {
      "name": "Frankie Elkin",
      "ongoing": "oui",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "mt8pwty8y8bj9": {
    "editions": [
      {
        "editor": "Les Escales",
        "label": "Broché",
        "pages": "400 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "443 pages"
      }
    ],
    "info": {
      "ambiance": "Angoissante",
      "autoEdite": false,
      "difficulte": 2,
      "epoque": "Contemporaine",
      "lieux": "Brooklyn",
      "nationaliteAuteur": "Américaine",
      "pays": [
        "Etats-Unis"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Récit choral (multi-POV)",
        "Enquête / mystère",
        "Double temporalité",
        "Narration à la troisième personne"
      ],
      "themes": [
        "Maternité",
        "enlèvement",
        "culpabilité",
        "secrets"
      ],
      "traits": [
        "Héroïne forte",
        "Casting choral"
      ],
      "univers": [
        "city"
      ],
      "violence": 1
    }
  },
  "mt8pz0rl1irru": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "526 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "561 pages"
      }
    ],
    "info": {
      "ambiance": "Envoûtante",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "1895",
      "formatPhysique": "Poche",
      "lieux": "Hampstead",
      "nationaliteAuteur": "Anglaise",
      "pays": [
        "Angleterre"
      ],
      "prixLitteraire": "Aucun",
      "romance": 2,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Récit choral (multi-POV)",
        "Narration à la première personne"
      ],
      "themes": [
        "Secrets de famille",
        "condition féminine",
        "sororité",
        "inégalités sociales"
      ],
      "traits": [
        "Héroïne forte"
      ],
      "univers": [
        "house"
      ],
      "violence": 1
    }
  },
  "mt8q1qv8s93d4": {
    "editions": [
      {
        "editor": "Sonatine",
        "label": "Broché",
        "pages": "496 pages"
      },
      {
        "editor": "10/18",
        "label": "Poche",
        "pages": "576 pages"
      }
    ],
    "saga": {
      "name": "La main noire",
      "ongoing": "non",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "mtaapmr8kn7zt": {
    "editions": [
      {
        "editor": "Sonatine",
        "label": "Broché",
        "pages": "384 pages"
      },
      {
        "editor": "10/18",
        "label": "Poche",
        "pages": "408 pages"
      }
    ],
    "saga": {
      "name": "Ernest Cunningham",
      "ongoing": "oui",
      "tome": "2",
      "total": "4",
      "type": "tome"
    }
  },
  "mtaayfenqkkru": {
    "editions": [
      {
        "editor": "Sonatine",
        "label": "Broché",
        "pages": "240 pages"
      },
      {
        "editor": "10/18",
        "label": "Poche",
        "pages": "288 pages"
      }
    ],
    "saga": {
      "name": "Ernest Cunningham",
      "ongoing": "oui",
      "tome": "1",
      "total": "4",
      "type": "tome"
    }
  },
  "mtaazq316cidw": {
    "saga": {
      "name": "Ernest Cunningham",
      "ongoing": "oui",
      "tome": "1",
      "total": "4",
      "type": "tome"
    }
  },
  "mtb92o6fpsmj8": {
    "editions": [
      {
        "editor": "Calmann-Lévy",
        "label": "Broché",
        "pages": "350 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "360 pages"
      }
    ]
  },
  "mtb952w6vzm59": {
    "editions": [
      {
        "editor": "Flammarion",
        "label": "Broché",
        "pages": "436 pages"
      },
      {
        "editor": "Charleston",
        "label": "Poche",
        "pages": "556 pages"
      }
    ]
  },
  "mtb99a2bcva7m": {
    "editions": [
      {
        "editor": "Calmann-Lévy",
        "label": "Broché",
        "pages": "334 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "312 pages"
      }
    ]
  },
  "mtb9b967zcupm": {
    "editions": [
      {
        "editor": "Albin Michel",
        "label": "Broché",
        "pages": "272 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "288 pages"
      }
    ]
  },
  "mtb9iz1gll2ba": {
    "saga": {
      "name": "Céleste Ibar",
      "ongoing": "oui",
      "tome": "3",
      "total": "3",
      "type": "tome"
    }
  },
  "mtb9mbn2agfst": {
    "editions": [
      {
        "editor": "Nouveau monde",
        "label": "Broché",
        "pages": "442 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "544 pages"
      }
    ]
  },
  "mtb9rcaq2vn0q": {
    "adaptation": {
      "title": "Margo a des problèmes d'argent",
      "type": "Série",
      "year": "2026"
    },
    "editions": [
      {
        "editor": "Le soir venu",
        "label": "Broché",
        "pages": "416 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "440 pages"
      }
    ]
  },
  "mtb9tinhvpd6s": {
    "editions": [
      {
        "editor": "Calmann-Lévy",
        "label": "Broché",
        "pages": "371 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "360 pages"
      }
    ]
  },
  "mtbgw1cntkcrg": {
    "editions": [
      {
        "editor": "Hugo & Cie",
        "label": "Broché",
        "pages": "390 pages"
      },
      {
        "editor": "J'ai lu",
        "label": "Poche",
        "pages": "473 pages"
      }
    ]
  },
  "mtbgya4izenuu": {
    "adaptation": {
      "title": "All her faults",
      "type": "Série",
      "year": "2025"
    },
    "editions": [
      {
        "editor": "Mera",
        "label": "Broché",
        "pages": "380 pages"
      },
      {
        "editor": "Points",
        "label": "Poche",
        "pages": "480 pages"
      }
    ]
  },
  "mtbh0soyaccp9": {
    "editions": [
      {
        "editor": "City",
        "label": "Broché",
        "pages": "368 pages"
      },
      {
        "editor": "J'ai lu",
        "label": "Poche",
        "pages": "416 pages"
      }
    ],
    "saga": {
      "name": "La femme de ménage",
      "ongoing": "non",
      "tome": "2",
      "total": "3",
      "type": "tome"
    }
  },
  "mtbh5mfkq4w28": {
    "editions": [
      {
        "editor": "HarperCollins",
        "label": "Broché",
        "pages": "400 pages"
      },
      {
        "editor": "HarperCollins",
        "label": "Poche",
        "pages": "382 pages"
      }
    ]
  },
  "mtbh79603n285": {
    "saga": {
      "name": "Et chaque fois, mourir un peu",
      "ongoing": "non",
      "tome": "2",
      "total": "2",
      "type": "tome"
    }
  },
  "mtbh98mz28gv3": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "315 pages"
      },
      {
        "editor": "Archipoche",
        "label": "Poche",
        "pages": "360 pages"
      }
    ]
  },
  "mtbl1yakkox0q": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "430 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "512 pages"
      }
    ],
    "saga": {
      "name": "Franck Sharko & Lucie Henebelle",
      "ongoing": "oui",
      "tome": "5",
      "total": "13",
      "type": "tome"
    }
  },
  "mtbl41deergea": {
    "editions": [
      {
        "editor": "Gallimard",
        "label": "Broché",
        "pages": "304 pages"
      },
      {
        "editor": "J'ai lu",
        "label": "Poche",
        "pages": "350 pages"
      }
    ]
  },
  "mtblc4tx9yxon": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "532 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "600 pages"
      }
    ],
    "saga": {
      "name": "Le secret des Agapanthes",
      "ongoing": "oui",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "mtblgb5l293j7": {
    "editions": [
      {
        "editor": "Le Cherche midi",
        "label": "Broché",
        "pages": "410 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "331 pages"
      }
    ],
    "saga": {
      "name": "Le club des amateurs de romans policiers",
      "ongoing": "oui",
      "tome": "1",
      "total": "7",
      "type": "tome"
    }
  },
  "mtblijh6yautr": {
    "editions": [
      {
        "editor": "City",
        "label": "Broché",
        "pages": "384 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "407 pages"
      }
    ]
  },
  "mtblo2nai8ogj": {
    "editions": [
      {
        "editor": "Plon",
        "label": "Broché",
        "pages": "424 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "448 pages"
      }
    ],
    "saga": {
      "name": "Commissaire Jourdain & Inspectrice Bunevial",
      "ongoing": "non",
      "tome": "2",
      "total": "3",
      "type": "tome"
    }
  },
  "mtbls7wylirpp": {
    "editions": [
      {
        "editor": "Calmann-Lévy",
        "label": "Broché",
        "pages": "360 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "360 pages"
      }
    ]
  },
  "mtblvi8tw4r9c": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "359 pages"
      },
      {
        "editor": "Charleston",
        "label": "Poche",
        "pages": "375 pages"
      }
    ]
  },
  "mtblys75a137e": {
    "editions": [
      {
        "editor": "Hugo & Cie",
        "label": "Broché",
        "pages": "360 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "344 pages"
      }
    ]
  },
  "mtbm4qe254pxj": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "393 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "512 pages"
      }
    ],
    "saga": {
      "name": "Louise Caumont",
      "ongoing": "oui",
      "tome": "3",
      "total": "4",
      "type": "tome"
    }
  },
  "mtbm7vbo0osz9": {
    "editions": [
      {
        "editor": "NiL",
        "label": "Broché",
        "pages": "456 pages"
      },
      {
        "editor": "10/18",
        "label": "Poche",
        "pages": "430 pages"
      }
    ]
  },
  "mtbmeqdk4tv9u": {
    "editions": [
      {
        "editor": "Les Presses de la Cité",
        "label": "Broché",
        "pages": "390 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "480 pages"
      }
    ]
  },
  "mtbmh81ywavcc": {
    "editions": [
      {
        "editor": "HarperCollins",
        "label": "Broché",
        "pages": "583 pages"
      },
      {
        "editor": "HarperCollins",
        "label": "Poche",
        "pages": "560 pages"
      }
    ],
    "saga": {
      "name": "Saana Havas",
      "ongoing": "oui",
      "tome": "1",
      "total": "2",
      "type": "tome"
    }
  },
  "mtbmjfvg4dzc6": {
    "editions": [
      {
        "editor": "Belfond",
        "label": "Broché",
        "pages": "280 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "256 pages"
      }
    ]
  },
  "mtbmmc5uxz4mf": {
    "editions": [
      {
        "editor": "Les Escales",
        "label": "Broché",
        "pages": "421 pages"
      },
      {
        "editor": "10/18",
        "label": "Poche",
        "pages": "480 pages"
      }
    ],
    "saga": {
      "name": "Helen Grace",
      "ongoing": "oui",
      "tome": "1",
      "total": "12",
      "type": "tome"
    }
  },
  "mtbmprc88xqgo": {
    "editions": [
      {
        "editor": "Le Cherche midi",
        "label": "Broché",
        "pages": "418 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "452 pages"
      }
    ],
    "saga": {
      "name": "The vacation mysteries",
      "ongoing": "oui",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "mtbmt8fggocqt": {
    "editions": [
      {
        "editor": "Seuil",
        "label": "Broché",
        "pages": "400 pages"
      },
      {
        "editor": "Points",
        "label": "Poche",
        "pages": "418 pages"
      }
    ],
    "saga": {
      "name": "Victor Caranne",
      "ongoing": "oui",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "mtbmyhlhqct43": {
    "editions": [
      {
        "editor": "Faubourg Marigny",
        "label": "Broché",
        "pages": "524 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "560 pages"
      }
    ]
  },
  "mtbn0jicasojz": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "432 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "496 pages"
      }
    ],
    "saga": {
      "name": "Paul Kessler",
      "ongoing": "oui",
      "tome": "1",
      "total": "2",
      "type": "tome"
    }
  },
  "mtbn37ei2q87g": {
    "editions": [
      {
        "editor": "Milady",
        "label": "Broché",
        "pages": "405 pages"
      },
      {
        "editor": "Hauteville",
        "label": "Poche",
        "pages": "375 pages"
      }
    ]
  },
  "mtbn51x6b905j": {
    "editions": [
      {
        "editor": "XO",
        "label": "Broché",
        "pages": "375 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "432 pages"
      }
    ]
  },
  "mtbn8d030e4q7": {
    "editions": [
      {
        "editor": "Black Lab",
        "label": "Broché",
        "pages": "320 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "407 pages"
      }
    ],
    "saga": {
      "name": "Charlie Lager",
      "ongoing": "oui",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "mtbnatfya6yzb": {
    "editions": [
      {
        "editor": "Impact",
        "label": "Broché",
        "pages": "432 pages"
      },
      {
        "editor": "Impact",
        "label": "Poche",
        "pages": "492 pages"
      }
    ],
    "saga": {
      "name": "Joy Morel",
      "ongoing": "oui",
      "tome": "5",
      "total": "5",
      "type": "tome"
    }
  },
  "mtbnd93rhyrn0": {
    "editions": [
      {
        "editor": "HarperCollins",
        "label": "Broché",
        "pages": "576 pages"
      },
      {
        "editor": "HarperCollins",
        "label": "Poche",
        "pages": "496 pages"
      }
    ],
    "saga": {
      "name": "Destinée suédoise",
      "ongoing": "non",
      "tome": "1",
      "total": "4",
      "type": "tome"
    }
  },
  "mtbnf3dy55ce6": {
    "editions": [
      {
        "editor": "Calmann-Lévy",
        "label": "Broché",
        "pages": "266 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "281 pages"
      }
    ]
  },
  "mtbngviinan4h": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "460 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "544 pages"
      }
    ]
  },
  "mtbniwehuf495": {
    "editions": [
      {
        "editor": "Robert Laffont",
        "label": "Broché",
        "pages": "224 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "249 pages"
      }
    ]
  },
  "mtbnm5rmy91tf": {
    "editions": [
      {
        "editor": "Gallimard",
        "label": "Broché",
        "pages": "304 pages"
      },
      {
        "editor": "Folio",
        "label": "Poche",
        "pages": "337 pages"
      }
    ]
  },
  "mtbnobfir3dz4": {
    "adaptation": {
      "title": "Lui & moi",
      "type": "Série",
      "year": "2025"
    },
    "editions": [
      {
        "editor": "Hauteville",
        "label": "Broché",
        "pages": "380 pages"
      },
      {
        "editor": "Hauteville",
        "label": "Poche",
        "pages": "384 pages"
      }
    ]
  },
  "mtbnsc3n4hsgc": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "292 pages"
      },
      {
        "editor": "Charleston",
        "label": "Poche",
        "pages": "304 pages"
      }
    ]
  },
  "mtbnvl9nus82p": {
    "editions": [
      {
        "editor": "City",
        "label": "Broché",
        "pages": "416 pages"
      },
      {
        "editor": "City",
        "label": "Poche",
        "pages": "416 pages"
      }
    ]
  },
  "mtbnycf4p9wpl": {
    "editions": [
      {
        "editor": "Albin Michel",
        "label": "Broché",
        "pages": "599 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "758 pages"
      }
    ]
  },
  "mtbo0hgrspn6r": {
    "editions": [
      {
        "editor": "Seuil",
        "label": "Broché",
        "pages": "416 pages"
      },
      {
        "editor": "Points",
        "label": "Poche",
        "pages": "408 pages"
      }
    ]
  },
  "mtboa04emb6uc": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "486 pages"
      },
      {
        "editor": "Poche",
        "label": "Poche",
        "pages": "544 pages"
      }
    ],
    "saga": {
      "name": "Kate Waters",
      "ongoing": "non",
      "tome": "3",
      "total": "3",
      "type": "tome"
    }
  },
  "mtboeggykiedp": {
    "saga": {
      "name": "Charlie Lager",
      "ongoing": "oui",
      "tome": "2",
      "total": "3",
      "type": "tome"
    }
  },
  "mtboh3gr59wgb": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "503 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "600 pages"
      }
    ],
    "saga": {
      "name": "Franck Sharko & Lucie Hennebelle",
      "ongoing": "oui",
      "tome": "6",
      "total": "13",
      "type": "tome"
    }
  },
  "mtbojjltqz2lq": {
    "editions": [
      {
        "editor": "XO",
        "label": "Broché",
        "pages": "522 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "576 pages"
      }
    ],
    "saga": {
      "name": "Martin Servaz",
      "ongoing": "oui",
      "tome": "6",
      "total": "9",
      "type": "tome"
    }
  },
  "mtbooay410lak": {
    "editions": [
      {
        "editor": "Calmann-Lévy",
        "label": "Broché",
        "pages": "400 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "416 pages"
      }
    ]
  },
  "mtboqdxu0jg3n": {
    "editions": [
      {
        "editor": "Préludes",
        "label": "Broché",
        "pages": "448 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "544 pages"
      }
    ]
  },
  "mtbosti7dtp13": {
    "editions": [
      {
        "editor": "Albin Michel",
        "label": "Broché",
        "pages": "569 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "640 pages"
      }
    ],
    "saga": {
      "name": "Fabian Risk",
      "ongoing": "oui",
      "tome": "4",
      "total": "6",
      "type": "tome"
    }
  },
  "mtboue0v3r8jw": {
    "info": {
      "ambiance": "Oppressante",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "lieux": "Un appartement",
      "nationaliteAuteur": "Française",
      "pays": [
        "France"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Huis clos",
        "Narration à la troisième personne"
      ],
      "themes": [
        "Violences conjugales",
        "emprise",
        "peur",
        "survie"
      ],
      "triggers": [
        "Violence"
      ],
      "violence": 4
    }
  },
  "mtbozgm338373": {
    "editions": [
      {
        "editor": "Sonatine",
        "label": "Broché",
        "pages": "350 pages"
      },
      {
        "editor": "10/18",
        "label": "Poche",
        "pages": "408 pages"
      }
    ]
  },
  "mtbp2gbfby7x4": {
    "editions": [
      {
        "editor": "JC Lattès",
        "label": "Broché",
        "pages": "195 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "192 pages"
      }
    ]
  },
  "mtbpagf2rruej": {
    "editions": [
      {
        "editor": "HarperCollins",
        "label": "Broché",
        "pages": "409 pages"
      },
      {
        "editor": "HarperCollins",
        "label": "Poche",
        "pages": "380 pages"
      }
    ],
    "saga": {
      "name": "Jana Berzelius",
      "ongoing": "oui",
      "tome": "2",
      "total": "7",
      "type": "tome"
    }
  },
  "mtbpdzkmpk9sh": {
    "editions": [
      {
        "editor": "City",
        "label": "Broché",
        "pages": "336 pages"
      },
      {
        "editor": "Eyrolles",
        "label": "Poche",
        "pages": "384 pages"
      }
    ]
  },
  "mtbpgz2nwckxl": {
    "saga": {
      "name": "Harry Hole",
      "ongoing": "oui",
      "tome": "1",
      "total": "13",
      "type": "tome"
    }
  },
  "mtbpleswtelvj": {
    "editions": [
      {
        "editor": "Les Presses de la Cité",
        "label": "Broché",
        "pages": "608 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "672 pages"
      }
    ]
  },
  "mtbpojvcutwft": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "282 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "253 pages"
      }
    ]
  },
  "mtbprzukcz82q": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "596 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "604 pages"
      }
    ],
    "saga": {
      "name": "Franck Sharko & Lucie Henebelle",
      "ongoing": "oui",
      "tome": "7",
      "total": "13",
      "type": "tome"
    }
  },
  "mtbpua2ysqymk": {
    "editions": [
      {
        "editor": "Cosmopolis",
        "label": "Broché",
        "pages": "478 pages"
      },
      {
        "editor": "L'Oiseau Noir",
        "label": "Poche",
        "pages": "300 pages"
      }
    ]
  },
  "mtbpx9ffaf621": {
    "editions": [
      {
        "editor": "Gallimard",
        "label": "Broché",
        "pages": "480 pages"
      },
      {
        "editor": "Folio",
        "label": "Poche",
        "pages": "460 pages"
      }
    ],
    "saga": {
      "name": "William Wisting",
      "ongoing": "oui",
      "tome": "2",
      "total": "9",
      "type": "tome"
    }
  },
  "mtbqkhtsfu0ll": {
    "editions": [
      {
        "editor": "Sonatine",
        "label": "Broché",
        "pages": "405 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "485 pages"
      }
    ]
  },
  "mtbqmv4htwtko": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "393 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "432 pages"
      }
    ],
    "saga": {
      "name": "Victor Venturi",
      "ongoing": "oui",
      "tome": "2",
      "total": "4",
      "type": "tome"
    }
  },
  "mtbqpaofnha8b": {
    "editions": [
      {
        "editor": "Nouveau monde",
        "label": "Broché",
        "pages": "517 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "624 pages"
      }
    ]
  },
  "mtbqrnyfskq3j": {
    "editions": [
      {
        "editor": "Pygmalion",
        "label": "Broché",
        "pages": "397 pages"
      },
      {
        "editor": "J'ai lu",
        "label": "Poche",
        "pages": "444 pages"
      }
    ]
  },
  "mtbqtnn6zzbeo": {
    "saga": {
      "name": "Lucia Guerrero",
      "ongoing": "oui",
      "tome": "3",
      "total": "3",
      "type": "tome"
    }
  },
  "mtbqvwatl14wv": {
    "editions": [
      {
        "editor": "HarperCollins",
        "label": "Broché",
        "pages": "476 pages"
      },
      {
        "editor": "HarperCollins",
        "label": "Poche",
        "pages": "416 pages"
      }
    ],
    "saga": {
      "name": "Rekke & Vargas",
      "ongoing": "oui",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "mtbqxxfmujae9": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "448 pages"
      },
      {
        "editor": "J'ai lu",
        "label": "Poche",
        "pages": "416 pages"
      }
    ]
  },
  "mtbqzynpzbjww": {
    "editions": [
      {
        "editor": "JC Lattès",
        "label": "Broché",
        "pages": "363 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "416 pages"
      }
    ]
  },
  "mtbuar2k3uf4b": {
    "editions": [
      {
        "editor": "Hauteville",
        "label": "Broché",
        "pages": "352 pages"
      },
      {
        "editor": "Hauteville",
        "label": "Poche",
        "pages": "384 pages"
      }
    ]
  },
  "mtbue4zoxwcp9": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "592 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "640 pages"
      }
    ]
  },
  "mtbugjrrs1xsb": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "239 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "264 pages"
      }
    ]
  },
  "mtbujuztlw8dg": {
    "editions": [
      {
        "editor": "Belfond",
        "label": "Broché",
        "pages": "336 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "343 pages"
      }
    ]
  },
  "mtbumaj1roy7b": {
    "editions": [
      {
        "editor": "Récamier",
        "label": "Broché",
        "pages": "368 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "368 pages"
      }
    ],
    "saga": {
      "name": "Commissaire Jourdain & Inspectrice Bunevial",
      "ongoing": "oui",
      "tome": "3",
      "total": "3",
      "type": "tome"
    }
  },
  "mtbuoi41qrum2": {
    "editions": [
      {
        "editor": "Les Escales",
        "label": "Broché",
        "pages": "431 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "504 pages"
      }
    ]
  },
  "mtbuqsw46y1tg": {
    "editions": [
      {
        "editor": "Récamier",
        "label": "Broché",
        "pages": "269 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "288 pages"
      }
    ]
  },
  "mte5ekmwlhcri": {
    "editions": [
      {
        "editor": "Faubourg Marigny",
        "label": "Broché",
        "pages": "480 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "476 pages"
      }
    ]
  },
  "mte5gwlj8f9ih": {
    "editions": [
      {
        "editor": "Métailié",
        "label": "Broché",
        "pages": "192 pages"
      },
      {
        "editor": "Points",
        "label": "Poche",
        "pages": "216 pages"
      }
    ]
  },
  "mte5j1yl9lxpi": {
    "editions": [
      {
        "editor": "HarperCollins",
        "label": "Broché",
        "pages": "368 pages"
      },
      {
        "editor": "HarperCollins",
        "label": "Poche",
        "pages": "313 pages"
      }
    ]
  },
  "mte5lbsgky55z": {
    "editions": [
      {
        "editor": "Mera",
        "label": "Broché",
        "pages": "350 pages"
      },
      {
        "editor": "Folio",
        "label": "Poche",
        "pages": "360 pages"
      }
    ]
  },
  "mte5q05ktpcza": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "240 pages"
      },
      {
        "editor": "Points",
        "label": "Poche",
        "pages": "284 pages"
      }
    ]
  },
  "mtzq5j24vtikp": {
    "editions": [
      {
        "editor": "Calmann-Lévy",
        "label": "Broché",
        "pages": "357 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "384 pages"
      }
    ],
    "info": {
      "ambiance": "Malsaine",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "formatPhysique": "Poche",
      "nationaliteAuteur": "Française",
      "pays": [
        "France"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Narration à la troisième personne",
        "Faux-semblants / twist final"
      ],
      "themes": [
        "Secrets de famille",
        "héritage",
        "manipulation",
        "mensonge"
      ],
      "traits": [
        "Famille complexe"
      ],
      "univers": [
        "city"
      ],
      "violence": 1
    }
  },
  "mu2efj48a7kn9": {
    "editions": [
      {
        "editor": "La Martinière",
        "label": "Broché",
        "pages": "335 pages"
      },
      {
        "editor": "Points",
        "label": "Poche",
        "pages": "296 pages"
      }
    ],
    "info": {
      "ambiance": "Glaçante",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "lieux": "Akureyri",
      "nationaliteAuteur": "Islandaise",
      "pays": [
        "Islande"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Modéré",
      "smut": 0,
      "structure": [
        "Enquête / mystère",
        "Narration à la troisième personne"
      ],
      "themes": [
        "Meurtres",
        "secrets",
        "mémoire",
        "culpabilité"
      ],
      "univers": [
        "hospital",
        "house"
      ],
      "violence": 2
    },
    "saga": {
      "name": "La trilogie blanche",
      "ongoing": "non",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "mu2egvaqn4san": {
    "saga": {
      "name": "La trilogie blanche",
      "ongoing": "non",
      "tome": "2",
      "total": "3",
      "type": "tome"
    }
  },
  "mub018px62qb1": {
    "info": {
      "ambiance": "Oppressante",
      "autoEdite": false,
      "difficulte": 2,
      "epoque": "Contemporaine",
      "lieux": "Savoie, aires d'autoroutes européennes",
      "nationaliteAuteur": "Française",
      "pays": [
        "France"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Haletant",
      "smut": 0,
      "structure": [
        "Enquête / mystère",
        "Narration à la troisième personne",
        "Récit choral (multi-POV)"
      ],
      "themes": [
        "Tueur en série",
        "enquête",
        "prédation",
        "justice"
      ],
      "traits": [
        "Casting choral"
      ],
      "univers": [
        "briefcase"
      ],
      "violence": 5
    },
    "saga": {
      "name": "Alice Pernelle",
      "ongoing": "oui",
      "tome": "2",
      "total": "2",
      "type": "tome"
    }
  },
  "mub5qxf9eimb7": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "464 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "496 pages"
      }
    ]
  },
  "mub5uqtficdtg": {
    "editions": [
      {
        "editor": "Calmann-Lévy",
        "label": "Broché",
        "pages": "410 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "456 pages"
      }
    ]
  },
  "mub5wqbx5vlxq": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "315 pages"
      },
      {
        "editor": "Charleston",
        "label": "Poche",
        "pages": "384 pages"
      }
    ]
  },
  "mub66sg86yfzq": {
    "editions": [
      {
        "editor": "XO",
        "label": "Broché",
        "pages": "352 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "368 pages"
      }
    ]
  },
  "mub68x1u95t8h": {
    "editions": [
      {
        "editor": "Hauteville",
        "label": "Broché",
        "pages": "352 pages"
      },
      {
        "editor": "Hauteville",
        "label": "Poche",
        "pages": "384 pages"
      }
    ]
  },
  "mub6azcjw6kw1": {
    "editions": [
      {
        "editor": "Seuil",
        "label": "Broché",
        "pages": "437 pages"
      },
      {
        "editor": "Points",
        "label": "Poche",
        "pages": "402 pages"
      }
    ],
    "saga": {
      "name": "Hildur",
      "ongoing": "non",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "mub6qghvvvyv9": {
    "editions": [
      {
        "editor": "Hugo & Cie",
        "label": "Broché",
        "pages": "400 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "480 pages"
      }
    ]
  },
  "mub6sngkahuga": {
    "editions": [
      {
        "editor": "Seuil",
        "label": "Broché",
        "pages": "368 pages"
      },
      {
        "editor": "Points",
        "label": "Poche",
        "pages": "354 pages"
      }
    ],
    "saga": {
      "name": "Victor Caranne",
      "ongoing": "oui",
      "tome": "3",
      "total": "3",
      "type": "tome"
    }
  },
  "mub6x3s7rz229": {
    "editions": [
      {
        "editor": "Guy Saint-Jean",
        "label": "Broché",
        "pages": "392 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "368 pages"
      }
    ]
  },
  "mub6zlnh5wey7": {
    "editions": [
      {
        "editor": "Calmann-Lévy",
        "label": "Broché",
        "pages": "432 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "448 pages"
      }
    ],
    "saga": {
      "name": "Molly the Maid",
      "ongoing": "oui",
      "tome": "1",
      "total": "4",
      "type": "tome"
    }
  },
  "mub74iwtmsc80": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "448 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "401 pages"
      }
    ]
  },
  "mub78dw0s1kr3": {
    "editions": [
      {
        "editor": "Hauteville",
        "label": "Broché",
        "pages": "324 pages"
      },
      {
        "editor": "Hauteville",
        "label": "Poche",
        "pages": "312 pages"
      }
    ]
  },
  "mub7b5ty4bxzo": {
    "editions": [
      {
        "editor": "Istya & Cie",
        "label": "Broché",
        "pages": "315 pages"
      },
      {
        "editor": "Points",
        "label": "Poche",
        "pages": "357 pages"
      }
    ]
  },
  "mub7dgn06uphg": {
    "editions": [
      {
        "editor": "Faubourg Marigny",
        "label": "Broché",
        "pages": "600 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "600 pages"
      }
    ]
  },
  "mub7hz3o5zdm1": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "300 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "247 pages"
      }
    ]
  },
  "mub7mrvp4lnxm": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "458 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "576 pages"
      }
    ]
  },
  "mub7qb4stie48": {
    "saga": {
      "name": "Adam Fawley",
      "ongoing": "oui",
      "tome": "3",
      "total": "6",
      "type": "tome"
    }
  },
  "mub7sabmqt2oc": {
    "editions": [
      {
        "editor": "Milady",
        "label": "Broché",
        "pages": "407 pages"
      },
      {
        "editor": "Milady",
        "label": "Poche",
        "pages": "372 pages"
      }
    ]
  },
  "mub7wu8yl0uce": {
    "adaptation": {
      "title": "Elle s'appelait Sarah",
      "type": "Film"
    },
    "editions": [
      {
        "editor": "Héloïse d'Ormesson",
        "label": "Broché",
        "pages": "357 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Pocket",
        "pages": "402 pages"
      }
    ]
  },
  "mub7ylloryzvd": {
    "editions": [
      {
        "editor": "Calmann-Lévy",
        "label": "Broché",
        "pages": "294 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "375 pages"
      }
    ]
  },
  "mub8082ns2p0w": {
    "editions": [
      {
        "editor": "Sonatine",
        "label": "Broché",
        "pages": "496 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "592 pages"
      }
    ]
  },
  "muba9ocppc6gc": {
    "adaptation": {
      "title": "Le temps est assassin",
      "type": "Série"
    },
    "editions": [
      {
        "editor": "Les presses de la cité",
        "label": "Broché",
        "pages": "532 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "624 pages"
      }
    ]
  },
  "mubacq1d53r9j": {
    "editions": [
      {
        "editor": "Calmann-Lévy",
        "label": "Broché",
        "pages": "541 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "666 pages"
      }
    ],
    "saga": {
      "name": "Nuit noires à Seattle",
      "ongoing": "non",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "mubaf0qi73u5w": {
    "editions": [
      {
        "editor": "JC Lattès",
        "label": "Broché",
        "pages": "173 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "192 pages"
      }
    ]
  },
  "mubalff1yp5pb": {
    "editions": [
      {
        "editor": "XO",
        "label": "Broché",
        "pages": "528 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "609 pages"
      }
    ],
    "saga": {
      "name": "Martin Servaz",
      "ongoing": "oui",
      "tome": "4",
      "total": "9",
      "type": "tome"
    }
  },
  "mubanizd8dyrv": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "430 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "512 pages"
      }
    ]
  },
  "mubaq4387no8h": {
    "editions": [
      {
        "editor": "City",
        "label": "Broché",
        "pages": "315 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "365  pages"
      }
    ]
  },
  "mubatky4p0zt2": {
    "editions": [
      {
        "editor": "La Martinière",
        "label": "Broché",
        "pages": "336 pages"
      },
      {
        "editor": "Points",
        "label": "Poche",
        "pages": "288 pages"
      }
    ],
    "saga": {
      "name": "Les enquêtes de Siglufjördur",
      "ongoing": "oui",
      "tome": "6",
      "total": "7",
      "type": "tome"
    }
  },
  "mubaz8h9xtjdi": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "448 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "528 pages"
      }
    ]
  },
  "mubb45phab8lt": {
    "editions": [
      {
        "editor": "Seuil",
        "label": "Broché",
        "pages": "528 pages"
      },
      {
        "editor": "Points",
        "label": "Poche",
        "pages": "600 pages"
      }
    ],
    "saga": {
      "name": "Anjelica Henley",
      "ongoing": "oui",
      "tome": "1",
      "total": "2",
      "type": "tome"
    }
  },
  "mubb7ihy965gu": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "384 pages"
      },
      {
        "editor": "Charleston",
        "label": "Poche",
        "pages": "445 pages"
      }
    ]
  },
  "mubbalp4pqi6n": {
    "editions": [
      {
        "editor": "Calmann-Lévy",
        "label": "Broché",
        "pages": "486 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "471 pages"
      }
    ],
    "saga": {
      "name": "Jack McEvoy",
      "ongoing": "oui",
      "tome": "3",
      "total": "3",
      "type": "tome"
    }
  },
  "mubbddb25otug": {
    "editions": [
      {
        "editor": "Flammarion",
        "label": "Broché",
        "pages": "432 pages"
      },
      {
        "editor": "J'ai lu",
        "label": "Poche",
        "pages": "576 pages"
      }
    ]
  },
  "mubbh637niyph": {
    "saga": {
      "name": "Franck Sharko et Lucie Hennebelle",
      "ongoing": "oui",
      "tome": "4",
      "total": "13",
      "type": "tome"
    }
  },
  "mubbl08pa1giq": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "270 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "247 pages"
      }
    ]
  },
  "mue1ya0fesueu": {
    "editions": [
      {
        "editor": "Fayard",
        "label": "Broché",
        "pages": "349 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "352 pages"
      }
    ]
  },
  "mue2028909kgu": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "352 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "448 pages"
      }
    ]
  },
  "mue22n70n4vy4": {
    "editions": [
      {
        "editor": "Denoël",
        "label": "Broché",
        "pages": "412 pages"
      },
      {
        "editor": "Folio",
        "label": "Poche",
        "pages": "480 pages"
      }
    ],
    "saga": {
      "name": "Hanah Baxter",
      "ongoing": "non",
      "tome": "3",
      "total": "4",
      "type": "tome"
    }
  },
  "mue25q2989swc": {
    "editions": [
      {
        "editor": "Belfond",
        "label": "Broché",
        "pages": "368 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "361 pages"
      }
    ]
  },
  "mue27hztu0erf": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "295 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "288 pages"
      }
    ]
  },
  "mue29dw26lox5": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "302 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "336 pages"
      }
    ]
  },
  "mue2e4v25t3v8": {
    "editions": [
      {
        "editor": "Nouvelle plume",
        "label": "Broché",
        "pages": "416 pages"
      },
      {
        "editor": "Hugo Poche",
        "label": "Poche",
        "pages": "480 pages"
      }
    ],
    "saga": {
      "name": "Joy Morel",
      "ongoing": "oui",
      "tome": "3",
      "total": "5",
      "type": "tome"
    }
  },
  "mue2gqvyoofnl": {
    "adaptation": {
      "type": "Série"
    },
    "editions": [
      {
        "editor": "Sonatine",
        "label": "Broché",
        "pages": "336 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "379 pages"
      }
    ]
  },
  "mue2ig70amkae": {
    "saga": {
      "name": "Wayward Pines",
      "ongoing": "non",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "mue2l33e8jw2t": {
    "editions": [
      {
        "editor": "Calmann-Lévy",
        "label": "Broché",
        "pages": "278 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "313 pages"
      }
    ]
  },
  "mue2noezg5rxh": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "588 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "616 pages"
      }
    ],
    "saga": {
      "name": "Les rêves de nos mères",
      "ongoing": "non",
      "tome": "2",
      "total": "3",
      "type": "tome"
    }
  },
  "mue2vbr93lv0n": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "449 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "460 pages"
      }
    ]
  },
  "mue2z9i30xli7": {
    "editions": [
      {
        "editor": "Albin Michel",
        "label": "Broché",
        "pages": "330 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "343 pages"
      }
    ]
  },
  "mue31mo74z3yd": {
    "editions": [
      {
        "editor": "HarperCollins",
        "label": "Broché",
        "pages": "283 pages"
      },
      {
        "editor": "HarperCollins",
        "label": "Poche",
        "pages": "288 pages"
      }
    ]
  },
  "mue33avy80vaq": {
    "editions": [
      {
        "editor": "City",
        "label": "Broché",
        "pages": "395 pages"
      },
      {
        "editor": "City",
        "label": "Poche",
        "pages": "472 pages"
      }
    ]
  },
  "mue371g11yplf": {
    "editions": [
      {
        "editor": "Marabout",
        "label": "Broché",
        "pages": "358 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "490 pages"
      }
    ],
    "saga": {
      "name": "Louise Caumont",
      "ongoing": "oui",
      "tome": "1",
      "total": "4",
      "type": "tome"
    }
  },
  "mugxins4r2shx": {
    "editions": [
      {
        "editor": "Calmann-Lévy",
        "label": "Broché",
        "pages": "400 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "352 pages"
      }
    ]
  },
  "mugxksu2u05ar": {
    "editions": [
      {
        "editor": "Albin Michel",
        "label": "Broché",
        "pages": "464 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "544 pages"
      }
    ]
  },
  "mugxru4e3opwc": {
    "editions": [
      {
        "editor": "La Martinière",
        "label": "Broché",
        "pages": "414 pages"
      },
      {
        "editor": "Points",
        "label": "Poche",
        "pages": "427 pages"
      }
    ],
    "saga": {
      "name": "Elma",
      "ongoing": "oui",
      "tome": "2",
      "total": "4",
      "type": "tome"
    }
  },
  "mugxtxjd6arqe": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "410 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "446 pages"
      }
    ],
    "saga": {
      "name": "Kate Waters",
      "ongoing": "oui",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "mugy0vo4jkpzc": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "317 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "280 pages"
      }
    ],
    "saga": {
      "name": "Commandant Philippe Valmy",
      "ongoing": "oui",
      "tome": "2",
      "total": "3",
      "type": "tome"
    }
  },
  "mugy439iwq21k": {
    "editions": [
      {
        "editor": "XO",
        "label": "Broché",
        "pages": "410 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "456 pages"
      }
    ],
    "saga": {
      "name": "Lucia Guerrero",
      "ongoing": "oui",
      "tome": "2",
      "total": "3",
      "type": "tome"
    }
  },
  "mugy92bbuhcba": {
    "editions": [
      {
        "editor": "Préludes",
        "label": "Broché",
        "pages": "448 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "448 pages"
      }
    ]
  },
  "mugyb3d9p2s2l": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "332 pages"
      },
      {
        "editor": "Archipoche",
        "label": "Poche",
        "pages": "323 pages"
      }
    ],
    "saga": {
      "name": "Stillhouse Lake",
      "ongoing": "oui",
      "tome": "1",
      "total": "5",
      "type": "tome"
    }
  },
  "mugyffqk12bup": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "330 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "384 pages"
      }
    ]
  },
  "mugyh77zon3dw": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "457 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "528 pages"
      }
    ]
  },
  "mugyjmnrzabhw": {
    "editions": [
      {
        "editor": "HarperCollins",
        "label": "Broché",
        "pages": "297 pages"
      },
      {
        "editor": "HarperCollins",
        "label": "Poche",
        "pages": "236 pages"
      }
    ]
  },
  "mugylgtw7p50k": {
    "editions": [
      {
        "editor": "Seuil",
        "label": "Broché",
        "pages": "427 pages"
      },
      {
        "editor": "Points",
        "label": "Poche",
        "pages": "504 pages"
      }
    ]
  },
  "mugyoyc70abml": {
    "editions": [
      {
        "editor": "XO",
        "label": "Broché",
        "pages": "471 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "528 pages"
      }
    ]
  },
  "mugywhsfrk7an": {
    "editions": [
      {
        "editor": "Robert Laffont",
        "label": "Broché",
        "pages": "448 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "470 pages"
      }
    ],
    "saga": {
      "name": "L'empathie",
      "ongoing": "oui",
      "tome": "2",
      "total": "2",
      "type": "tome"
    }
  },
  "mugyy77mydqpp": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "283 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "304 pages"
      }
    ]
  },
  "mugz0csw5pidv": {
    "editions": [
      {
        "editor": "Belfond",
        "label": "Broché",
        "pages": "378 pages"
      },
      {
        "editor": "Charleston",
        "label": "Poche",
        "pages": "496 pages"
      }
    ],
    "saga": {
      "name": "Tom Douglas",
      "ongoing": "oui",
      "tome": "1",
      "total": "10",
      "type": "tome"
    }
  },
  "mugz2qsju2ytp": {
    "editions": [
      {
        "editor": "Les Presses de la Cité",
        "label": "Broché",
        "pages": "380 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "384 pages"
      }
    ]
  },
  "mugz47mp6rhak": {
    "editions": [
      {
        "editor": "Les Presses de la Cité",
        "label": "Broché",
        "pages": "480 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "541 pages"
      }
    ]
  },
  "mugz7uqh2iqm0": {
    "editions": [
      {
        "editor": "XO",
        "label": "Broché",
        "pages": "361 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "378 pages"
      }
    ],
    "saga": {
      "name": "Grace Campbell",
      "ongoing": "oui",
      "tome": "2",
      "total": "3",
      "type": "tome"
    }
  },
  "mupfpctxbcn90": {
    "editions": [
      {
        "editor": "L'Iconoclaste",
        "label": "Broché",
        "pages": "351 pages"
      },
      {
        "editor": "Collection Proche",
        "label": "Poche",
        "pages": "268 pages"
      }
    ]
  },
  "mupfrp3ofggh7": {
    "editions": [
      {
        "editor": "Gallimard",
        "label": "Broché",
        "pages": "208 pages"
      },
      {
        "editor": "Folio",
        "label": "Poche",
        "pages": "256 pages"
      }
    ]
  },
  "mupftzyi88h9i": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "315 pages"
      },
      {
        "editor": "Charleston",
        "label": "Poche",
        "pages": "311 pages"
      }
    ]
  },
  "mupfwey6h40p6": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "375 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "397 pages"
      }
    ]
  },
  "mupfyq1s4dl78": {
    "editions": [
      {
        "editor": "XO",
        "label": "Broché",
        "pages": "394 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "400 pages"
      }
    ]
  },
  "mupg485swxlqf": {
    "editions": [
      {
        "editor": "La Martinière",
        "label": "Broché",
        "pages": "264 pages"
      },
      {
        "editor": "Points",
        "label": "Poche",
        "pages": "260 pages"
      }
    ],
    "saga": {
      "name": "Les enquêtes de Sigulfjördur",
      "ongoing": "oui",
      "tome": "7",
      "total": "7",
      "type": "tome"
    }
  },
  "mupg7t0gb5e5y": {
    "editions": [
      {
        "editor": "Belfond",
        "label": "Broché",
        "pages": "363 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "384 pages"
      }
    ]
  },
  "mupgawqafuiqy": {
    "adaptation": {
      "title": "Daisy Jones & The Six",
      "type": "Série"
    },
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "423 pages"
      },
      {
        "editor": "10/18",
        "label": "Poche",
        "pages": "480 pages"
      }
    ]
  },
  "mupghpaszekro": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "363 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "416 pages"
      }
    ]
  },
  "mupgl7q2jh7ab": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "304 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "250 pages"
      }
    ],
    "saga": {
      "name": "Commandant Philippe Valmy",
      "ongoing": "oui",
      "tome": "3",
      "total": "3",
      "type": "tome"
    }
  },
  "mupgomyv0xwf1": {
    "editions": [
      {
        "editor": "HarperCollins",
        "label": "Broché",
        "pages": "464 pages"
      },
      {
        "editor": "HarperCollins",
        "label": "Poche",
        "pages": "448 pages"
      }
    ]
  },
  "mupgxb2mr6kol": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "471 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "401 pages"
      }
    ],
    "saga": {
      "name": "Virginie Sevran",
      "ongoing": "oui",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "mupgzyflatg0t": {
    "editions": [
      {
        "editor": "L'Oiseau noir",
        "label": "Broché",
        "pages": "374 pages"
      },
      {
        "editor": "L'Oiseau noir",
        "label": "Poche",
        "pages": "385 pages"
      }
    ]
  },
  "muph2auio5vpk": {
    "adaptation": {
      "title": "La femme de ménage",
      "type": "Film",
      "year": "2025"
    },
    "editions": [
      {
        "editor": "City",
        "label": "Broché",
        "pages": "364 pages"
      },
      {
        "editor": "J'ai lu",
        "label": "Poche",
        "pages": "412 pages"
      }
    ],
    "saga": {
      "name": "La femme de ménage",
      "ongoing": "non",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "muphkoxe0ij4i": {
    "editions": [
      {
        "editor": "Pygmalion",
        "label": "Broché",
        "pages": "379 pages"
      },
      {
        "editor": "J'ai lu",
        "label": "Poche",
        "pages": "442 pages"
      }
    ]
  },
  "muphnpzjzis35": {
    "editions": [
      {
        "editor": "Calmann-Lévy",
        "label": "Broché",
        "pages": "443 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "416 pages"
      }
    ]
  },
  "muphs3th74psa": {
    "editions": [
      {
        "editor": "Calmann-Lévy",
        "label": "Broché",
        "pages": "324 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "343 pages"
      }
    ]
  },
  "mupi0i1e79k7p": {
    "editions": [
      {
        "editor": "Marabout",
        "label": "Broché",
        "pages": "400 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "480 pages"
      }
    ]
  },
  "mupi2pqdypnoj": {
    "editions": [
      {
        "editor": "Faubourg Marigny",
        "label": "Broché",
        "pages": "443 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "464 pages"
      }
    ]
  },
  "mupi5800bd1mc": {
    "editions": [
      {
        "editor": "Robert Laffont",
        "label": "Broché",
        "pages": "352 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "368 pages"
      }
    ],
    "saga": {
      "name": "Lieutenant Esperanza Doloria",
      "ongoing": "non",
      "tome": "3",
      "total": "3",
      "type": "tome"
    }
  },
  "muv19l8i6xq4e": {
    "editions": [
      {
        "editor": "Le cherche midi",
        "label": "Broché",
        "pages": "392 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "442 pages"
      }
    ],
    "saga": {
      "name": "Sayer Altair",
      "ongoing": "oui",
      "tome": "3",
      "total": "3",
      "type": "tome"
    }
  },
  "muv1bnyyg710n": {
    "editions": [
      {
        "editor": "Les Escales",
        "label": "Broché",
        "pages": "480 pages"
      },
      {
        "editor": "10/18",
        "label": "Poche",
        "pages": "552 pages"
      }
    ],
    "saga": {
      "name": "Helen Grace",
      "ongoing": "oui",
      "tome": "11",
      "total": "13",
      "type": "tome"
    }
  },
  "muv1fj7yk25ja": {
    "editions": [
      {
        "editor": "Nouvelles plumes",
        "label": "Broché",
        "pages": "448 pages"
      },
      {
        "editor": "Hugo & Cie",
        "label": "Poche",
        "pages": "560 pages"
      }
    ],
    "saga": {
      "name": "Joy Morel",
      "ongoing": "oui",
      "tome": "4",
      "total": "5",
      "type": "tome"
    }
  },
  "muv1hsgl42e6n": {
    "editions": [
      {
        "editor": "Denoël",
        "label": "Broché",
        "pages": "400 pages"
      },
      {
        "editor": "Folio",
        "label": "Poche",
        "pages": "448 pages"
      }
    ],
    "saga": {
      "name": "Hanah Baxter",
      "ongoing": "non",
      "tome": "4",
      "total": "4",
      "type": "tome"
    }
  },
  "muv1m6e79fd4e": {
    "editions": [
      {
        "editor": "Actes sud",
        "label": "Broché",
        "pages": "432 pages"
      },
      {
        "editor": "Babel",
        "label": "Poche",
        "pages": "528 pages"
      }
    ]
  },
  "muv1oavmo0y91": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "443 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "441 pages"
      }
    ]
  },
  "muv1rdrqm818a": {
    "editions": [
      {
        "editor": "HarperCollins",
        "label": "Broché",
        "pages": "409 pages"
      },
      {
        "editor": "HarperCollins",
        "label": "Poche",
        "pages": "378 pages"
      }
    ],
    "saga": {
      "name": "Jana Berzelius",
      "ongoing": "oui",
      "tome": "1",
      "total": "8",
      "type": "tome"
    }
  },
  "muv1t4ye89rxe": {
    "editions": [
      {
        "editor": "Prisma",
        "label": "Broché",
        "pages": "384 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "360 pages"
      }
    ]
  },
  "muv1w8am5iqso": {
    "editions": [
      {
        "editor": "Récamier",
        "label": "Broché",
        "pages": "480 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "560 pages"
      }
    ]
  },
  "muv1y417zjq1l": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "464 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "469 pages"
      }
    ]
  },
  "muv23rdanac7u": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "320 pages"
      },
      {
        "editor": "Charleston",
        "label": "Poche",
        "pages": "384 pages"
      }
    ],
    "saga": {
      "name": "La vie est belle et drôle à la fois",
      "ongoing": "oui",
      "tome": "5",
      "total": "5",
      "type": "tome"
    }
  },
  "muv25calerbxd": {
    "editions": [
      {
        "editor": "Albin Michel",
        "label": "Broché",
        "pages": "552 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "672 pages"
      }
    ]
  },
  "muv291ouko00z": {
    "saga": {
      "name": "Adam Fawley",
      "ongoing": "oui",
      "tome": "4",
      "total": "6",
      "type": "tome"
    }
  },
  "muv2ft55szj4q": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "432 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "475 pages"
      }
    ],
    "saga": {
      "name": "Washington Poe",
      "ongoing": "oui",
      "tome": "3",
      "total": "4",
      "type": "tome"
    }
  },
  "muv2hy6y5ncoi": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "288 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "300 pages"
      }
    ]
  },
  "muv2lnuixcsit": {
    "editions": [
      {
        "editor": "Les presses de la cité",
        "label": "Broché",
        "pages": "474 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "480 pages"
      }
    ],
    "saga": {
      "name": "Une enquête de Céleste Ibar",
      "ongoing": "oui",
      "tome": "2",
      "total": "3",
      "type": "tome"
    }
  },
  "muv2ng714stp8": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "379 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "336 pages"
      }
    ]
  },
  "muv2pn4f8wmfp": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "304 pages"
      },
      {
        "editor": "Archipoche",
        "label": "Poche",
        "pages": "384 pages"
      }
    ]
  },
  "muv2s5j4dh0pm": {
    "editions": [
      {
        "editor": "Les Escales",
        "label": "Broché",
        "pages": "468 pages"
      },
      {
        "editor": "10/18",
        "label": "Poche",
        "pages": "504 pages"
      }
    ],
    "saga": {
      "name": "Helen Grace",
      "ongoing": "oui",
      "tome": "10",
      "total": "13",
      "type": "tome"
    }
  },
  "muv2ut6imb0o2": {
    "editions": [
      {
        "editor": "Hugo & Cie",
        "label": "Broché",
        "pages": "384 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "384 pages"
      }
    ]
  },
  "muv2wo3tf7f14": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "427 pages"
      },
      {
        "editor": "Charleston",
        "label": "Poche",
        "pages": "528 pages"
      }
    ]
  },
  "muv2yo7fjlyr5": {
    "editions": [
      {
        "editor": "Seuil",
        "label": "Broché",
        "pages": "320 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "325 pages"
      }
    ]
  },
  "muv311a54wh4g": {
    "editions": [
      {
        "editor": "Métailié",
        "label": "Broché",
        "pages": "459 pages"
      },
      {
        "editor": "Points",
        "label": "Poche",
        "pages": "456 pages"
      }
    ],
    "saga": {
      "name": "Trilogie du Dark Net",
      "ongoing": "non",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "muv362n9cpas1": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "340 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "392 pages"
      }
    ]
  },
  "muv3ckkcyx67u": {
    "saga": {
      "name": "Trilogie du Dark Net",
      "ongoing": "non",
      "tome": "2",
      "total": "3",
      "type": "tome"
    }
  },
  "muv3eq5g7mgp6": {
    "editions": [
      {
        "editor": "Belfond",
        "label": "Broché",
        "pages": "552 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "648 pages"
      }
    ]
  },
  "muv3gln4m4aiu": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "471 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "512 pages"
      }
    ]
  },
  "muv3jbgkdh5x8": {
    "editions": [
      {
        "editor": "Calmann-Lévy",
        "label": "Broché",
        "pages": "391 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "423 pages"
      }
    ]
  },
  "muv3li1ag11qx": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "318 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "360 pages"
      }
    ],
    "saga": {
      "name": "Derrière la haine",
      "ongoing": "non",
      "tome": "2",
      "total": "2",
      "type": "tome"
    }
  },
  "muv7aft0rgmpe": {
    "info": {
      "ambiance": "Mystérieuse",
      "autoEdite": false,
      "difficulte": 2,
      "epoque": "Contemporaine, début XXe siècle",
      "lieux": "Reykjavik",
      "nationaliteAuteur": "Française",
      "pays": [
        "Islande"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Lent et contemplatif",
      "smut": 0,
      "structure": [
        "Récit choral (multi-POV)",
        "Narration à la troisième personne",
        "Fresque historique multi-générationnelle"
      ],
      "themes": [
        "Secrets",
        "nauvrage",
        "mémoire",
        "silence"
      ],
      "traits": [
        "Casting choral"
      ],
      "univers": [
        "house"
      ],
      "violence": 1
    }
  },
  "muv7curjsvbja": {
    "info": {
      "ambiance": "Glaçante",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporain",
      "formatPhysique": "Grand format",
      "lieux": "Reykjavik",
      "nationaliteAuteur": "Islandais",
      "pays": [
        "Islande"
      ],
      "prixLitteraire": "Aucun",
      "romance": 1,
      "rythmeNiveau": "Lent et contemplatif",
      "smut": 0,
      "structure": [
        "Enquête / mystère",
        "Double temporalité"
      ],
      "themes": [
        "Deuil",
        "jalousie",
        "vengeance"
      ],
      "univers": [
        "mountain",
        "house"
      ],
      "violence": 2
    },
    "saga": {
      "name": "La trilogie blanche",
      "ongoing": "non",
      "tome": "3",
      "total": "3",
      "type": "tome"
    }
  },
  "muv7fyat1c2yt": {
    "info": {
      "ambiance": "Malsaine",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "lieux": "Washington DC",
      "nationaliteAuteur": "Américaine",
      "pays": [
        "Etats-Unis"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Récit choral (multi-POV)",
        "Narration à la première personne"
      ],
      "themes": [
        "Infidélité",
        "divorce",
        "vengeance",
        "manipulation"
      ],
      "traits": [
        "Casting choral"
      ],
      "univers": [
        "city"
      ],
      "violence": 2
    }
  },
  "muv7gxv30b12z": {
    "info": {
      "ambiance": "Sombre",
      "autoEdite": false,
      "difficulte": 2,
      "epoque": "Contemporaine",
      "lieux": "Milan",
      "nationaliteAuteur": "Italienne",
      "pays": [
        "Italie"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Modéré",
      "smut": 0,
      "structure": [
        "Narration à la troisième personne"
      ],
      "themes": [
        "Harcèlement scolaire",
        "disparition",
        "emprise numérique",
        "cruauté collective"
      ],
      "univers": [
        "city"
      ],
      "violence": 3
    }
  },
  "muv7jrmh83fii": {
    "editions": [
      {
        "editor": "Les Escales",
        "label": "Broché",
        "pages": "368 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "432 pages"
      }
    ],
    "info": {
      "ambiance": "Malsaine",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "lieux": "New-York",
      "nationaliteAuteur": "Américaine",
      "pays": [
        "Etats-Unis"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Soutenu",
      "smut": 0,
      "structure": [
        "Récit choral (multi-POV)",
        "Narration à la première personne"
      ],
      "themes": [
        "Mensonge",
        "identité",
        "manipulation",
        "jalousie sociale"
      ],
      "traits": [
        "Casting choral"
      ],
      "univers": [
        "city"
      ],
      "violence": 3
    }
  },
  "mv6n3yq4khemw": {
    "info": {
      "ambiance": "Oppressante",
      "autoEdite": false,
      "difficulte": 2,
      "epoque": "Contemporaine",
      "lieux": "Village fictif",
      "nationaliteAuteur": "Française",
      "pays": [
        "France"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Modéré",
      "smut": 1,
      "structure": [
        "Récit choral (multi-POV)",
        "Huis clos",
        "Narration à la troisième personne"
      ],
      "themes": [
        "Tradwives",
        "emprise",
        "contrôle social",
        "apparences"
      ],
      "traits": [
        "Casting choral"
      ],
      "univers": [
        "house"
      ],
      "violence": 3
    }
  },
  "mv6n57qax88vm": {
    "info": {
      "ambiance": "Étouffante",
      "autoEdite": false,
      "difficulte": 2,
      "epoque": "Contemporaine",
      "nationaliteAuteur": "Américaine",
      "pays": [
        "Etats-Unis"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Haletant",
      "smut": 0,
      "structure": [
        "Récit choral (multi-POV)",
        "Narration à la première personne"
      ],
      "themes": [
        "Désir d'enfant",
        "adoption",
        "traumatisme infantile",
        "manipulation"
      ],
      "traits": [
        "Casting choral"
      ],
      "univers": [
        "city",
        "hospital"
      ],
      "violence": 5
    }
  },
  "mv6ndhzp2k7w8": {
    "info": {
      "ambiance": "Flamboyante",
      "autoEdite": false,
      "difficulte": 2,
      "epoque": "De 1967 à 2017",
      "lieux": "Iowa",
      "nationaliteAuteur": "Américaine",
      "pays": [
        "Etats-Unis"
      ],
      "prixLitteraire": "Aucun",
      "romance": 1,
      "rythmeNiveau": "Modéré",
      "smut": 1,
      "structure": [
        "Récit choral (multi-POV)",
        "Double temporalité"
      ],
      "themes": [
        "Amitié féminine",
        "secrets de famille",
        "ambition",
        "maternité"
      ],
      "traits": [
        "Héroïne forte",
        "En quête de ses origines",
        "Casting choral"
      ],
      "univers": [
        "city"
      ],
      "violence": 3
    }
  },
  "mvapbw0q5ue92": {
    "editions": [
      {
        "editor": "Hauteville",
        "label": "Broché",
        "pages": "416 pages"
      },
      {
        "editor": "Hauteville",
        "label": "Poche",
        "pages": "456 pages"
      }
    ],
    "info": {
      "ambiance": "Angoissante",
      "autoEdite": false,
      "difficulte": 2,
      "epoque": "Contemporaine",
      "nationaliteAuteur": "Suédoise",
      "pays": [
        "Suède"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Soutenu",
      "smut": 1,
      "structure": [
        "Récit choral (multi-POV)",
        "Narration à la troisième personne"
      ],
      "themes": [
        "Disparition",
        "secrets",
        "culpabilité",
        "apparences sociales"
      ],
      "traits": [
        "Casting choral"
      ],
      "univers": [
        "house"
      ],
      "violence": 3
    }
  },
  "mvfjml062cqm7": {
    "info": {
      "ambiance": "Tendre",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "lieux": "Hwawoldong",
      "nationaliteAuteur": "Sud-Coréenne",
      "pays": [
        "Corée du sud"
      ],
      "prixLitteraire": "Aucun",
      "romance": 2,
      "rythmeNiveau": "Lent et contemplatif",
      "smut": 0,
      "structure": [
        "Récit choral (multi-POV)",
        "Double temporalité",
        "Narration à la troisième personne"
      ],
      "themes": [
        "Deuil",
        "mémoire",
        "transmission",
        "regrets"
      ],
      "traits": [
        "Casting choral"
      ],
      "univers": [
        "house"
      ],
      "violence": 0
    }
  },
  "mvi54b7bzd1sq": {
    "editions": [
      {
        "editor": "Hauteville",
        "label": "Broché",
        "pages": "416 pages"
      },
      {
        "editor": "Hauteville",
        "label": "Poche",
        "pages": "2023"
      }
    ],
    "info": {
      "ambiance": "Angoissante",
      "autoEdite": false,
      "difficulte": 0,
      "epoque": "Contemporaine",
      "lieux": "Atlanta",
      "nationaliteAuteur": "Américaine",
      "pays": [
        "Etats-Unis"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "smut": 0,
      "structure": [
        "Récit choral (multi-POV)",
        "Narration à la première personne"
      ],
      "themes": [
        "Séquestration"
      ],
      "traits": [
        "Casting choral"
      ],
      "univers": [
        "city"
      ],
      "violence": 0
    }
  },
  "mvm4yyvvhnrj1": {
    "editions": [
      {
        "editor": "Marabout",
        "label": "Broché",
        "pages": "462 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "544 pages"
      }
    ],
    "info": {
      "ambiance": "Angoissante",
      "autoEdite": false,
      "difficulte": 0,
      "epoque": "Contemporaine",
      "formatPhysique": "Poche",
      "lieux": "Londres",
      "pays": [
        "Angleterre"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "smut": 0,
      "structure": [
        "Récit choral (multi-POV)",
        "Narration à la première personne"
      ],
      "traits": [
        "Casting choral"
      ],
      "univers": [
        "city"
      ],
      "violence": 0
    }
  },
  "mvpag0bsmv6np": {
    "editions": [
      {
        "editor": "Robert Laffont",
        "label": "Broché",
        "pages": "329 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "368 pages"
      }
    ],
    "saga": {
      "name": "La trilogie du démon",
      "ongoing": "non",
      "tome": "2",
      "total": "3",
      "type": "tome"
    }
  },
  "mvpaiedvqtti7": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "416 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "464 pages"
      }
    ],
    "saga": {
      "name": "Korner & Werner",
      "ongoing": "non",
      "tome": "1",
      "total": "4",
      "type": "tome"
    }
  },
  "mvpal4wvtme69": {
    "editions": [
      {
        "editor": "French pulp",
        "label": "Broché",
        "pages": "383 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "408 pages"
      }
    ]
  },
  "mvpap3cxjo6rg": {
    "editions": [
      {
        "editor": "Le cherche midi",
        "label": "Broché",
        "pages": "448 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "504 pages"
      }
    ],
    "saga": {
      "name": "Sayer Altair",
      "ongoing": "non",
      "tome": "2",
      "total": "3",
      "type": "tome"
    }
  },
  "mvpasr2b8rtje": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "496 pages"
      },
      {
        "editor": "Pocket [ 672 pages",
        "label": "Poche",
        "pages": "2024"
      }
    ],
    "saga": {
      "name": "Louise Caumont",
      "ongoing": "oui",
      "tome": "2",
      "total": "4",
      "type": "tome"
    }
  },
  "mvpax98obaog5": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "352 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "368 pages"
      }
    ]
  },
  "mvpb2la881996": {
    "editions": [
      {
        "editor": "Hugo Thriller",
        "label": "Broché",
        "pages": "416 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "416 pages"
      }
    ]
  },
  "mvpb52zgi1h4x": {
    "editions": [
      {
        "editor": "Faubourg Marigny",
        "label": "Broché",
        "pages": "407 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "416 pages"
      }
    ]
  },
  "mvpb7za90ec3f": {
    "editions": [
      {
        "editor": "Seuil",
        "label": "Broché",
        "pages": "304 pages"
      },
      {
        "editor": "Points",
        "label": "Poche",
        "pages": "312 pages"
      }
    ],
    "saga": {
      "name": "Victor Caranne",
      "ongoing": "oui",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "mvpbatftyhdq7": {
    "editions": [
      {
        "editor": "Plon",
        "label": "Broché",
        "pages": "355 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "360 pages"
      }
    ],
    "saga": {
      "name": "Commissaire Jourdain & Inspectrice Bunevial",
      "ongoing": "non",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "mvpbdgt9zxtt2": {
    "editions": [
      {
        "editor": "Robert Laffont",
        "label": "Broché",
        "pages": "464 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "480 pages"
      }
    ]
  },
  "mvpbfstnm5jq6": {
    "editions": [
      {
        "editor": "Albin Michel",
        "label": "Broché",
        "pages": "336 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "384 pages"
      }
    ]
  },
  "mvpbjbxj4amsl": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "424 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "400 pages"
      }
    ]
  },
  "mvpbm4rsf3dch": {
    "editions": [
      {
        "editor": "Albin Michel",
        "label": "Broché",
        "pages": "360 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "384 pages"
      }
    ]
  },
  "mvpbp8sg9f2ic": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "320 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "352 pages"
      }
    ],
    "saga": {
      "name": "Derrière la haine",
      "ongoing": "non",
      "tome": "1",
      "total": "2",
      "type": "tome"
    }
  },
  "mvpbs7jmb32yr": {
    "editions": [
      {
        "editor": "Flammarion",
        "label": "Broché",
        "pages": "496 pages"
      },
      {
        "editor": "J'ai lu",
        "label": "Poche",
        "pages": "448 pages"
      }
    ]
  },
  "mvpeygjvh1b3f": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "336 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "336 pages"
      }
    ]
  },
  "mvpfa78l77r6w": {
    "editions": [
      {
        "editor": "Albin Michel",
        "label": "Broché",
        "pages": "576 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "698 pages"
      }
    ]
  },
  "mvpfctz0ezugr": {
    "saga": {
      "name": "Alice Pernelle",
      "ongoing": "oui",
      "tome": "1",
      "total": "2",
      "type": "tome"
    }
  },
  "mvqhby9yjr9pl": {
    "editions": [
      {
        "editor": "L'Iconoclaste",
        "label": "Broché",
        "pages": "333 pages"
      },
      {
        "editor": "Proche",
        "label": "Poche",
        "pages": "299 pages"
      }
    ]
  },
  "mvqhhk4yc0spi": {
    "editions": [
      {
        "editor": "HarperCollins",
        "label": "Broché",
        "pages": "378 pages"
      },
      {
        "editor": "HaperCollins",
        "label": "Poche",
        "pages": "320 pages"
      }
    ]
  },
  "mvqhm7us4djd9": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "312 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "405 pages"
      }
    ],
    "saga": {
      "name": "Myron Bolitar",
      "ongoing": "oui",
      "tome": "2",
      "total": "12",
      "type": "tome"
    }
  },
  "mvqhs4voqtjvd": {
    "editions": [
      {
        "editor": "Albin Michel",
        "label": "Broché",
        "pages": "200 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "410 pages"
      }
    ]
  },
  "mvqhvezcbw03p": {
    "editions": [
      {
        "editor": "Albin Michel",
        "label": "Broché",
        "pages": "320 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "352 pages"
      }
    ]
  },
  "mvqhzoljr3cam": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "385 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "369 pages"
      }
    ],
    "saga": {
      "name": "FBI Profiler",
      "ongoing": "non",
      "tome": "2",
      "total": "7",
      "type": "tome"
    }
  },
  "mvqi2fflb1hf9": {
    "editions": [
      {
        "editor": "Robert Laffont",
        "label": "Broché",
        "pages": "360 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "336 pages"
      }
    ]
  },
  "mvqi7ams4670n": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "350 pages"
      },
      {
        "editor": "Archipoche",
        "label": "Poche",
        "pages": "300 pages"
      }
    ]
  },
  "mvqiaxgs9navm": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "350 pages"
      },
      {
        "editor": "Archipoche",
        "label": "Poche",
        "pages": "400 pages"
      }
    ]
  },
  "mvqn2pbfdhkqu": {
    "info": {
      "ambiance": "Malsaine",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporain",
      "lieux": "Ohio",
      "nationaliteAuteur": "Américaine",
      "pays": [
        "Etats-Unis"
      ],
      "prixLitteraire": "Aucun",
      "romance": 5,
      "rythmeNiveau": "Modéré",
      "smut": 3,
      "structure": [
        "Narration à la troisième personne",
        "Romance principale"
      ],
      "themes": [
        "Harcèlement",
        "reconstruction"
      ],
      "traits": [
        "Héroïne forte"
      ],
      "triggers": [
        "Violence"
      ],
      "univers": [
        "house"
      ],
      "violence": 2
    }
  },
  "mw0kcv1ib0a6i": {
    "editions": [
      {
        "editor": "Masque",
        "label": "Broché",
        "pages": "324 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "315 pages"
      }
    ]
  },
  "mw0kf3e9q9nxf": {
    "editions": [
      {
        "editor": "Calmann-Lévy",
        "label": "Broché",
        "pages": "322 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "288 pages"
      }
    ]
  },
  "mw0kh5ywildep": {
    "editions": [
      {
        "editor": "Milady",
        "label": "Broché",
        "pages": "576 pages"
      },
      {
        "editor": "Hauteville",
        "label": "Poche",
        "pages": "469 pages"
      }
    ]
  },
  "mw0kj37u2imka": {
    "editions": [
      {
        "editor": "Prisma",
        "label": "Broché",
        "pages": "336 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "348 pages"
      }
    ]
  },
  "mw0ko59njp1lu": {
    "editions": [
      {
        "editor": "Calmann-Lévy",
        "label": "Broché",
        "pages": "462 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "525 pages"
      }
    ],
    "saga": {
      "name": "River Falls",
      "ongoing": "non",
      "tome": "2",
      "total": "7",
      "type": "tome"
    }
  },
  "mw0kr9gk92t3g": {
    "editions": [
      {
        "editor": "Harlequin",
        "label": "Broché",
        "pages": "299 pages"
      },
      {
        "editor": "HarperCollins",
        "label": "Poche",
        "pages": "237 pages"
      }
    ]
  },
  "mw0ksyxlhit41": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "384 pages"
      },
      {
        "editor": "Archipoche",
        "label": "Poche",
        "pages": "384 pages"
      }
    ]
  },
  "mw0kuuj60vy1e": {
    "editions": [
      {
        "editor": "Slatkine & Cie",
        "label": "Broché",
        "pages": "288 pages"
      },
      {
        "editor": "M+",
        "label": "Poche",
        "pages": "260 pages"
      }
    ]
  },
  "mw0mq100kal8i": {
    "editions": [
      {
        "editor": "Robert Laffont",
        "label": "Broché",
        "pages": "480 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "512 pages"
      }
    ],
    "saga": {
      "name": "William Fawkes",
      "ongoing": "non",
      "tome": "2",
      "total": "3",
      "type": "tome"
    }
  },
  "mw0mridp3ja1m": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "372 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "384 pages"
      }
    ]
  },
  "mw0mu2arc6qgj": {
    "adaptation": {
      "title": "PS I love you",
      "type": "Film"
    },
    "editions": [
      {
        "editor": "Albin Michel",
        "label": "Broché",
        "pages": "407 pages"
      },
      {
        "editor": "J'ai lu",
        "label": "Poche",
        "pages": "415 pages"
      }
    ],
    "saga": {
      "name": "PS I love you",
      "ongoing": "non",
      "tome": "1",
      "total": "2",
      "type": "tome"
    }
  },
  "mw263fuugtnyl": {
    "editions": [
      {
        "editor": "Albin Michel",
        "label": "Broché",
        "pages": "576 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "672 pages"
      }
    ],
    "saga": {
      "name": "Fabian Risk",
      "ongoing": "oui",
      "tome": "1",
      "total": "6",
      "type": "tome"
    }
  },
  "mw267zft5lr5g": {
    "editions": [
      {
        "editor": "JC Lattès",
        "label": "Broché",
        "pages": "456 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "542 pages"
      }
    ],
    "saga": {
      "name": "Le cycle du soleil noir",
      "ongoing": "non",
      "tome": "1",
      "total": "8",
      "type": "tome"
    }
  },
  "mw26aank2x68t": {
    "editions": [
      {
        "editor": "La Table ronde",
        "label": "Broché",
        "pages": "571 pages"
      },
      {
        "editor": "Folio",
        "label": "Poche",
        "pages": "720 pages"
      }
    ],
    "saga": {
      "name": "La saga des Cazalet",
      "ongoing": "non",
      "tome": "1",
      "total": "5",
      "type": "tome"
    }
  },
  "mw2ft8ptif0oe": {
    "editions": [
      {
        "editor": "Flammarion",
        "label": "Broché",
        "pages": "640 pages"
      },
      {
        "editor": "J'ai lu",
        "label": "Poche",
        "pages": "826 pages"
      }
    ]
  },
  "mw2fvlhrqtmpd": {
    "editions": [
      {
        "editor": "Gros Caillou",
        "label": "Broché",
        "pages": "459 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "576 pages"
      }
    ]
  },
  "mw2fx802e4bn6": {
    "editions": [
      {
        "editor": "Belfond",
        "label": "Broché",
        "pages": "384 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "480 pages"
      }
    ]
  },
  "mw2fzlfkc4vra": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "384 pages"
      },
      {
        "editor": "Archipoche",
        "label": "Poche",
        "pages": "391 pages"
      }
    ]
  },
  "mw2g23yguafyd": {
    "editions": [
      {
        "editor": "Robert Laffont",
        "label": "Broché",
        "pages": "288 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "304 pages"
      }
    ],
    "saga": {
      "name": "Kouplan",
      "ongoing": "non",
      "tome": "1",
      "total": "4",
      "type": "tome"
    }
  },
  "mw92t6i5nvzih": {
    "editions": [
      {
        "editor": "La Martinière",
        "label": "Broché",
        "pages": "296 pages"
      },
      {
        "editor": "Points",
        "label": "Poche",
        "pages": "283 pages"
      }
    ],
    "saga": {
      "name": "Les enquêtes de Siglufjördur",
      "ongoing": "non",
      "tome": "5",
      "total": "7",
      "type": "tome"
    }
  },
  "mw92uzkmi5msq": {
    "editions": [
      {
        "editor": "Le cherche midi",
        "label": "Broché",
        "pages": "556 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "608 pages"
      }
    ]
  },
  "mw92wn8zg9yss": {
    "adaptation": {
      "title": "Virgin River",
      "type": "Série"
    },
    "saga": {
      "name": "Les chroniques de Virgin River",
      "ongoing": "non",
      "tome": "3",
      "total": "14",
      "type": "tome"
    }
  },
  "mw92ylp3drq0y": {
    "editions": [
      {
        "editor": "Belfond",
        "label": "Broché",
        "pages": "438 pages"
      },
      {
        "editor": "J'ai lu",
        "label": "Poche",
        "pages": "520 pages"
      }
    ]
  },
  "mw93140vsuo82": {
    "saga": {
      "name": "Franck Sharko & Lucie Hennebelle",
      "ongoing": "oui",
      "tome": "2",
      "total": "13",
      "type": "tome"
    }
  },
  "mw934090g1j9i": {
    "editions": [
      {
        "editor": "Masque",
        "label": "Broché",
        "pages": "190 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "126 pages"
      }
    ]
  },
  "mw9377gho05x1": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "379 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "404 pages"
      }
    ]
  },
  "mw93camoqw6vs": {
    "editions": [
      {
        "editor": "Belfond",
        "label": "Broché",
        "pages": "331 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "384 pages"
      }
    ],
    "saga": {
      "name": "Delpha Wade",
      "ongoing": "oui",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "mw93ga0epvi4k": {
    "editions": [
      {
        "editor": "Denoël",
        "label": "Broché",
        "pages": "445 pages"
      },
      {
        "editor": "Folio",
        "label": "Poche",
        "pages": "487 pages"
      }
    ]
  },
  "mw93imc1zduy0": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "330 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "408 pages"
      }
    ],
    "saga": {
      "name": "L'instinct",
      "ongoing": "non",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "mw93msn1zok65": {
    "editions": [
      {
        "editor": "L'Iconoclaste",
        "label": "Broché",
        "pages": "271 pages"
      },
      {
        "editor": "Folio",
        "label": "Poche",
        "pages": "240 pages"
      }
    ]
  },
  "mw93pm1vb2k9d": {
    "editions": [
      {
        "editor": "Calmann-Lévy",
        "label": "Broché",
        "pages": "396 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "416pages"
      }
    ]
  },
  "mw93rt9ap2dkz": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "306 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "408 pages"
      }
    ],
    "saga": {
      "name": "Myron Bolitar",
      "ongoing": "non",
      "tome": "3",
      "total": "12",
      "type": "tome"
    }
  },
  "mw93yu5pf9ck6": {
    "editions": [
      {
        "editor": "City",
        "label": "Broché",
        "pages": "399 pages"
      },
      {
        "editor": "City",
        "label": "Poche",
        "pages": "480 pages"
      }
    ]
  },
  "mw9431dl0xb4v": {
    "editions": [
      {
        "editor": "Robert Laffont",
        "label": "Broché",
        "pages": "431 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "469 pages"
      }
    ],
    "saga": {
      "name": "William Fawkes",
      "ongoing": "non",
      "tome": "3",
      "total": "3",
      "type": "tome"
    }
  },
  "mw945hhsn2tv9": {
    "saga": {
      "name": "John Rickey & G-man Stubbs",
      "ongoing": "non",
      "tome": "2",
      "total": "3",
      "type": "tome"
    }
  },
  "mw94bw4mvl2lc": {
    "editions": [
      {
        "editor": "Hugo & Cie",
        "label": "Broché",
        "pages": "348 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "366 pages"
      }
    ]
  },
  "mw94hcezju42d": {
    "editions": [
      {
        "editor": "La Martinière",
        "label": "Broché",
        "pages": "492 pages"
      },
      {
        "editor": "Points",
        "label": "Poche",
        "pages": "552 pages"
      }
    ],
    "saga": {
      "name": "Qaanaaq Adriensen",
      "ongoing": "non",
      "tome": "1",
      "total": "4",
      "type": "tome"
    }
  },
  "mw94k4h7vi6y6": {
    "editions": [
      {
        "editor": "Hugo & Cie",
        "label": "Broché",
        "pages": "298 pages"
      },
      {
        "editor": "J'ai lu",
        "label": "Poche",
        "pages": "320 pages"
      }
    ],
    "saga": {
      "name": "Hugo Boloren",
      "ongoing": "non",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "mw94mj7dbdi5k": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "480 pages"
      },
      {
        "editor": "Archipoche",
        "label": "Poche",
        "pages": "576 pages"
      }
    ]
  },
  "mw94saitvwtww": {
    "editions": [
      {
        "editor": "Albin Michel",
        "label": "Broché",
        "pages": "175 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "186 pages"
      }
    ]
  },
  "mw94uo1v0bz2g": {
    "editions": [
      {
        "editor": "Nouvelles plumes",
        "label": "Broché",
        "pages": "386 pages"
      },
      {
        "editor": "Hugo & Cie",
        "label": "Poche",
        "pages": "528 pages"
      }
    ],
    "saga": {
      "name": "Joy Morel",
      "ongoing": "oui",
      "tome": "2",
      "total": "5",
      "type": "tome"
    }
  },
  "mw950wk3obyg4": {
    "editions": [
      {
        "editor": "Calmann-Lévy",
        "label": "Broché",
        "pages": "366 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "352 pages"
      }
    ],
    "saga": {
      "name": "Bretzel & beurre salé",
      "ongoing": "oui",
      "tome": "3",
      "total": "7",
      "type": "tome"
    }
  },
  "mw953nap28y1g": {
    "editions": [
      {
        "editor": "Calmann-Lévy",
        "label": "Broché",
        "pages": "508 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "573 pages"
      }
    ],
    "saga": {
      "name": "River Falls",
      "ongoing": "non",
      "tome": "3",
      "total": "7",
      "type": "tome"
    }
  },
  "mw955vy8ur6k0": {
    "editions": [
      {
        "editor": "Milady",
        "label": "Broché",
        "pages": "416 pages"
      },
      {
        "editor": "Hauteville",
        "label": "Poche",
        "pages": "378 pages"
      }
    ],
    "saga": {
      "name": "PS : I love you",
      "ongoing": "non",
      "tome": "2",
      "total": "2",
      "type": "tome"
    }
  },
  "mw99vz1m005f0": {
    "editions": [
      {
        "editor": "Hauteville",
        "label": "Broché",
        "pages": "381 pages"
      },
      {
        "editor": "Hauteville",
        "label": "Poche",
        "pages": "416 pages"
      }
    ]
  },
  "mw99y8wi3qh5b": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "372 pages"
      },
      {
        "editor": "Archipoche",
        "label": "Poche",
        "pages": "380 pages"
      }
    ]
  },
  "mw9a01wlx7piu": {
    "adaptation": {
      "title": "Killing Eve",
      "type": "Série"
    },
    "saga": {
      "name": "Killing Eve",
      "ongoing": "non",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "mw9a2apwg9z9g": {
    "editions": [
      {
        "editor": "Robert Laffont",
        "label": "Broché",
        "pages": "483 pages"
      },
      {
        "editor": "10/18",
        "label": "Poche",
        "pages": "613 pages"
      }
    ]
  },
  "mw9a4yoynlyc7": {
    "adaptation": {
      "title": "Un clown dans un champ de maïs",
      "type": "Film"
    },
    "editions": [
      {
        "editor": "Sonatine",
        "label": "Broché",
        "pages": "307 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "368 pages"
      }
    ],
    "saga": {
      "name": "Un clown dans un champ de maïs",
      "ongoing": "non",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "mw9a6zn3xet3x": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "336 pages"
      },
      {
        "editor": "Archipoche",
        "label": "Poche",
        "pages": "377 pages"
      }
    ]
  },
  "mw9a9sq6ugarw": {
    "editions": [
      {
        "editor": "Masque",
        "label": "Broché",
        "pages": "396 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "449 pages"
      }
    ],
    "saga": {
      "name": "Yvonne Chen",
      "ongoing": "non",
      "tome": "1",
      "total": "4",
      "type": "tome"
    }
  },
  "mw9abv46njm5c": {
    "saga": {
      "name": "Hunger Games",
      "ongoing": "oui",
      "tome": "4",
      "total": "5",
      "type": "tome"
    }
  },
  "mw9aekmo3n392": {
    "saga": {
      "name": "Franck Sharko & Lucie Hennebelle",
      "ongoing": "oui",
      "tome": "3",
      "total": "13",
      "type": "tome"
    }
  },
  "mw9aiq9y224hf": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "482 pages"
      },
      {
        "editor": "J'ai lu",
        "label": "Poche",
        "pages": "504 pages"
      }
    ],
    "saga": {
      "name": "Le tatoueur d'Auschwitz",
      "ongoing": "non",
      "tome": "3",
      "total": "3",
      "type": "tome"
    }
  },
  "mw9akegrev3r2": {
    "editions": [
      {
        "editor": "Belfond",
        "label": "Broché",
        "pages": "320 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "313 pages"
      }
    ]
  },
  "mw9amqk9zzdb7": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "282 pages"
      },
      {
        "editor": "Charleston",
        "label": "Poche",
        "pages": "301 pages"
      }
    ]
  },
  "mw9aoiahqzs48": {
    "saga": {
      "name": "John Rickey & G-man Stubbs",
      "ongoing": "non",
      "tome": "3",
      "total": "3",
      "type": "tome"
    }
  },
  "mw9aru1e1woh6": {
    "editions": [
      {
        "editor": "XO",
        "label": "Broché",
        "pages": "398 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "409 pages"
      }
    ],
    "saga": {
      "name": "Grace Campbell",
      "ongoing": "non",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "mw9awq4x2anfy": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "568 pages"
      },
      {
        "editor": "10/18",
        "label": "Poche",
        "pages": "648 pages"
      }
    ],
    "saga": {
      "name": "La Villa aux étoffes",
      "ongoing": "non",
      "tome": "3",
      "total": "6",
      "type": "tome"
    }
  },
  "mw9aza55si93c": {
    "editions": [
      {
        "editor": "Denoël",
        "label": "Broché",
        "pages": "430 pages"
      },
      {
        "editor": "Folio",
        "label": "Poche",
        "pages": "486 pages"
      }
    ],
    "saga": {
      "name": "Hanah Baxter",
      "ongoing": "non",
      "tome": "2",
      "total": "4",
      "type": "tome"
    }
  },
  "mw9b3bi80se25": {
    "editions": [
      {
        "editor": "Sonatine",
        "label": "Broché",
        "pages": "347 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "416 pages"
      }
    ]
  },
  "mw9b4vr1jhb8k": {
    "saga": {
      "name": "Philippe Valmy",
      "ongoing": "non",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "mw9b9q1r213qr": {
    "editions": [
      {
        "editor": "Milady",
        "label": "Broché",
        "pages": "410 pages"
      },
      {
        "editor": "Hauteville",
        "label": "Poche",
        "pages": "402 pages"
      }
    ]
  },
  "mw9bbv62qravp": {
    "editions": [
      {
        "editor": "XO",
        "label": "Broché",
        "pages": "616 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "700 pages"
      }
    ],
    "saga": {
      "name": "Martin Servaz",
      "ongoing": "oui",
      "tome": "3",
      "total": "9",
      "type": "tome"
    }
  },
  "mw9be6moh7i64": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "400 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "512 pages"
      }
    ]
  },
  "mw9bi21ntr0zn": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "383 pages"
      },
      {
        "editor": "Archipoche",
        "label": "Poche",
        "pages": "400 pages"
      }
    ]
  },
  "mw9bk81f2gn0w": {
    "editions": [
      {
        "editor": "Albin Michel",
        "label": "Broché",
        "pages": "224 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "192 pages"
      }
    ]
  },
  "mw9bnbq3aa2o8": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "286 pages"
      },
      {
        "editor": "Archipoche",
        "label": "Poche",
        "pages": "302 pages"
      }
    ]
  },
  "mw9bq3k48oah1": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "365 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "427 pages"
      }
    ],
    "saga": {
      "name": "Alexander Zorbach",
      "ongoing": "non",
      "tome": "3",
      "total": "3",
      "type": "tome"
    }
  },
  "mw9bwsw6xm5ty": {
    "saga": {
      "name": "Hunger Games",
      "ongoing": "non",
      "tome": "3",
      "total": "3",
      "type": "tome"
    }
  },
  "mw9bzv3wtkfcd": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "413 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "462 pages"
      }
    ]
  },
  "mwdd3jsfi3lvk": {
    "editions": [
      {
        "editor": "Albin Michel",
        "label": "Broché",
        "pages": "455 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "504 pages"
      }
    ]
  },
  "mwdd55qki3ego": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "352 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "369 pages"
      }
    ]
  },
  "mwdd6vwglho7k": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "457 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "528 pages"
      }
    ]
  },
  "mwdd8s1v16b4k": {
    "editions": [
      {
        "editor": "Les Escales",
        "label": "Broché",
        "pages": "490 pages"
      },
      {
        "editor": "10/18",
        "label": "Poche",
        "pages": "552 pages"
      }
    ],
    "saga": {
      "name": "Helen Grace",
      "ongoing": "oui",
      "tome": "9",
      "total": "13",
      "type": "tome"
    }
  },
  "mwddb2q6e8vvg": {
    "editions": [
      {
        "editor": "Sonatine",
        "label": "Broché",
        "pages": "565 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "648 pages"
      }
    ],
    "saga": {
      "name": "Joe Middleton",
      "ongoing": "non",
      "tome": "2",
      "total": "2",
      "type": "tome"
    }
  },
  "mwddcsjfposp3": {
    "editions": [
      {
        "editor": "Sonatine",
        "label": "Broché",
        "pages": "342 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "368 pages"
      }
    ]
  },
  "mwddef5qm54vr": {
    "editions": [
      {
        "editor": "Les Presses de la cité",
        "label": "Broché",
        "pages": "455 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "528 pages"
      }
    ]
  },
  "mwddgel4qr6uq": {
    "editions": [
      {
        "editor": "Calmann-Lévy",
        "label": "Broché",
        "pages": "390 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "336 pages"
      }
    ]
  },
  "mwddicipz7ae1": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "400 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "416 pages"
      }
    ],
    "saga": {
      "name": "Washington Poe",
      "ongoing": "oui",
      "tome": "1",
      "total": "4",
      "type": "tome"
    }
  },
  "mwddk2vv9j17r": {
    "editions": [
      {
        "editor": "Calmann-Lévy",
        "label": "Broché",
        "pages": "446 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "505 pages"
      }
    ]
  },
  "mwddoavr3xnqi": {
    "editions": [
      {
        "editor": "Bragelonne",
        "label": "Broché",
        "pages": "277 pages"
      },
      {
        "editor": "Hauteville",
        "label": "Poche",
        "pages": "336 pages"
      }
    ],
    "saga": {
      "name": "Emily Roy & Alexis Castells",
      "ongoing": "non",
      "tome": "3",
      "total": "3",
      "type": "tome"
    }
  },
  "mwddq0zu0nchu": {
    "editions": [
      {
        "editor": "Harpercollins",
        "label": "Broché",
        "pages": "353 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "390 pages"
      }
    ]
  },
  "mwddsrzwt7cvs": {
    "editions": [
      {
        "editor": "IFS",
        "label": "Broché",
        "pages": "349 pages"
      },
      {
        "editor": "HarperCollins",
        "label": "Poche",
        "pages": "304 pages"
      }
    ]
  },
  "mwddufb5od2ga": {
    "editions": [
      {
        "editor": "Robert Laffont",
        "label": "Broché",
        "pages": "432 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "452 pages"
      }
    ],
    "saga": {
      "name": "Esperanza Doloria",
      "ongoing": "non",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "mwddxeectkyau": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "416 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "484 pages"
      }
    ]
  },
  "mwde007a3j6l2": {
    "editions": [
      {
        "editor": "Cosmopolis",
        "label": "Broché",
        "pages": "364 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "480 pages"
      }
    ]
  },
  "mwde1wvdhmgs3": {
    "editions": [
      {
        "editor": "Le Cherche midi",
        "label": "Broché",
        "pages": "432 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "504 pages"
      }
    ],
    "saga": {
      "name": "Sayer Altair",
      "ongoing": "non",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "mwde4dtk0p3jh": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "289 pages"
      },
      {
        "editor": "Charleston",
        "label": "Poche",
        "pages": "303 pages"
      }
    ],
    "saga": {
      "name": "La vie est belle et drôle à la fois",
      "ongoing": "non",
      "tome": "4",
      "total": "5",
      "type": "tome"
    }
  },
  "mwde9di0neg8a": {
    "editions": [
      {
        "editor": "Albin Michel",
        "label": "Broché",
        "pages": "436 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "489 pages"
      }
    ]
  },
  "mwdebac2stoa2": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "422 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "459 pages"
      }
    ],
    "saga": {
      "name": "Victor Coste",
      "ongoing": "non",
      "tome": "1",
      "total": "4",
      "type": "tome"
    }
  },
  "mwdee3amk5rab": {
    "editions": [
      {
        "editor": "Bragelonne",
        "label": "Broché",
        "pages": "360 pages"
      },
      {
        "editor": "Hauteville",
        "label": "Poche",
        "pages": "426 pages"
      }
    ],
    "saga": {
      "name": "Adam Fawley",
      "ongoing": "oui",
      "tome": "2",
      "total": "6",
      "type": "tome"
    }
  },
  "mwdej5uf1k2c7": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "250 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "261 pages"
      }
    ],
    "saga": {
      "name": "Les rêves de nos mères",
      "ongoing": "non",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "mwden867qp368": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "365 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "425 pages"
      }
    ]
  },
  "mwdeqexfjsrq8": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "275 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "295 pages"
      }
    ]
  },
  "mwdet2cdiv9fv": {
    "editions": [
      {
        "editor": "Robert Laffont",
        "label": "Broché",
        "pages": "205 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "235 pages"
      }
    ]
  },
  "mwdeviiecnfc8": {
    "editions": [
      {
        "editor": "Mazarine",
        "label": "Broché",
        "pages": "393 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "474 pages"
      }
    ]
  },
  "mwdey1s822l89": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "409 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "371 pages"
      }
    ]
  },
  "mwdf1751bb5z1": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "349 pages"
      },
      {
        "editor": "J'ai lu",
        "label": "Poche",
        "pages": "442 pages"
      }
    ],
    "saga": {
      "name": "Le tatoueur d'Auschwitz",
      "ongoing": "non",
      "tome": "2",
      "total": "3",
      "type": "tome"
    }
  },
  "mwdf4r5rvk6ok": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "378 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "448 pages"
      }
    ]
  },
  "mwdfcqdamrndg": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "464 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "448 pages"
      }
    ]
  },
  "mwdfgjim748tl": {
    "editions": [
      {
        "editor": "Les Presses de la cité",
        "label": "Broché",
        "pages": "496 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "552 pages"
      }
    ],
    "saga": {
      "name": "Une enquête de Céleste Ibar",
      "ongoing": "oui",
      "tome": "1",
      "total": "3",
      "type": "tome"
    }
  },
  "mwdfkfk3i0wnq": {
    "editions": [
      {
        "editor": "Philippe Rey",
        "label": "Broché",
        "pages": "330 pages"
      },
      {
        "editor": "10/18",
        "label": "Poche",
        "pages": "360 pages"
      }
    ]
  },
  "mwdfnq02g3kc8": {
    "editions": [
      {
        "editor": "Robert Laffont",
        "label": "Broché",
        "pages": "576 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "640 pages"
      }
    ]
  },
  "mwdfsic2dd8ug": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "363 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "448 pages"
      }
    ]
  },
  "mwdfwu1boltep": {
    "editions": [
      {
        "editor": "Grasset",
        "label": "Broché",
        "pages": "222 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "2018"
      }
    ]
  },
  "mwdg06g42hpxd": {
    "editions": [
      {
        "editor": "L'Archipel",
        "label": "Broché",
        "pages": "408 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "456 pages"
      }
    ],
    "saga": {
      "name": "Washington Poe",
      "ongoing": "oui",
      "tome": "2",
      "total": "4",
      "type": "tome"
    }
  },
  "mwdg7k6ja4lyv": {
    "editions": [
      {
        "editor": "Belfond",
        "label": "Broché",
        "pages": "528 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "576 pages"
      }
    ]
  },
  "mwdg9xpaqzorx": {
    "editions": [
      {
        "editor": "Calmann-Lévy",
        "label": "Broché",
        "pages": "317 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "320 pages"
      }
    ]
  },
  "mwdgc6froe7ut": {
    "editions": [
      {
        "editor": "Métropolis",
        "label": "Broché",
        "pages": "577 pages"
      },
      {
        "editor": "HarperCollins",
        "label": "Poche",
        "pages": "789 pages"
      }
    ]
  },
  "mwdh59an2xvqx": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "362 pages"
      },
      {
        "editor": "J'ai lu",
        "label": "Poche",
        "pages": "374 pages"
      }
    ]
  },
  "mwdh7hmxm5fjs": {
    "editions": [
      {
        "editor": "Hugo & Cie",
        "label": "Broché",
        "pages": "463 pages"
      },
      {
        "editor": "Hugo & Cie",
        "label": "Poche",
        "pages": "603 pages"
      }
    ]
  },
  "mwhwix4onv9p9": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "509 pages"
      },
      {
        "editor": "Charleston",
        "label": "Poche",
        "pages": "544 pages"
      }
    ],
    "info": {
      "ambiance": "Réconfortante",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Entre deux guerres",
      "lieux": "Berlin, Paris, New York",
      "pays": [
        "Allemagne",
        "France",
        "Etats-Unis"
      ],
      "prixLitteraire": "Aucun",
      "romance": 2,
      "rythmeNiveau": "Modéré",
      "smut": 0,
      "structure": [
        "Narration à la troisième personne"
      ],
      "themes": [
        "Deuil",
        "résilience",
        "chimie"
      ],
      "traits": [
        "Héroïne forte"
      ],
      "univers": [
        "city"
      ],
      "violence": 1
    },
    "saga": {
      "name": "A la recherche de la beauté",
      "ongoing": "oui",
      "tome": "1",
      "total": "2",
      "type": "tome"
    }
  },
  "mxdau4jhkl8lp": {
    "editions": [
      {
        "editor": "Robert Laffont",
        "label": "Broché",
        "pages": "400 pages"
      },
      {
        "editor": "New horror",
        "label": "Poche",
        "pages": "352 pages"
      }
    ],
    "info": {
      "ambiance": "Oppressante",
      "autoEdite": false,
      "difficulte": 1,
      "epoque": "Contemporaine",
      "lieux": "Los Angeles",
      "nationaliteAuteur": "Américaine",
      "pays": [
        "Etats-Unis"
      ],
      "prixLitteraire": "Aucun",
      "romance": 0,
      "rythmeNiveau": "Modéré",
      "smut": 0,
      "structure": [
        "Narration à la première personne"
      ],
      "univers": [
        "city"
      ],
      "violence": 3
    }
  },
  "mxdb5a7hwjpqb": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "281 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "311 pages"
      }
    ]
  },
  "mxdb92kcm3utr": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "380 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "408 pages"
      }
    ]
  },
  "mxdbbndh4rg04": {
    "editions": [
      {
        "editor": "Sonatine",
        "label": "Broché",
        "pages": "423 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "476 pages"
      }
    ],
    "saga": {
      "name": "Joe Middleton",
      "ongoing": "non",
      "tome": "1",
      "total": "2",
      "type": "tome"
    }
  },
  "mxdbiwon45ztc": {
    "editions": [
      {
        "editor": "Les Escales",
        "label": "Broché",
        "pages": "384 pages"
      },
      {
        "editor": "10/18",
        "label": "Poche",
        "pages": "408 pages"
      }
    ]
  },
  "mxdbnczcqo598": {
    "editions": [
      {
        "editor": "Les Presses de la cité",
        "label": "Broché",
        "pages": "293 pages"
      },
      {
        "editor": "J'ai lu",
        "label": "Poche",
        "pages": "344 pages"
      }
    ]
  },
  "mxdbsps927hj5": {
    "editions": [
      {
        "editor": "Fleuve",
        "label": "Broché",
        "pages": "354 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "391 pages"
      }
    ]
  },
  "mxdbwfxo8myhd": {
    "editions": [
      {
        "editor": "Belfond",
        "label": "Broché",
        "pages": "320 pages"
      },
      {
        "editor": "J'ai lu",
        "label": "Poche",
        "pages": "317 pages"
      }
    ]
  },
  "mxdc2dtndg4s9": {
    "editions": [
      {
        "editor": "Charleston",
        "label": "Broché",
        "pages": "315 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "384 pages"
      }
    ]
  },
  "mxdcc7reyvg6t": {
    "editions": [
      {
        "editor": "City",
        "label": "Broché",
        "pages": "283 pages"
      },
      {
        "editor": "Le livre de poche",
        "label": "Poche",
        "pages": "330 pages"
      }
    ]
  },
  "mxdcfd5omp1ra": {
    "editions": [
      {
        "editor": "Les Presses de la cité",
        "label": "Broché",
        "pages": "556 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "657 pages"
      }
    ]
  },
  "mxdci3g8q5bus": {
    "editions": [
      {
        "editor": "Philippe Rey",
        "label": "Broché",
        "pages": "352 pages"
      },
      {
        "editor": "Points",
        "label": "Poche",
        "pages": "408 pages"
      }
    ]
  },
  "mxk6lvtbaek6p": {
    "editions": [
      {
        "editor": "Mera",
        "label": "Broché",
        "pages": "365 pages"
      },
      {
        "editor": "Mera",
        "label": "Poche",
        "pages": "363 pages"
      }
    ]
  },
  "mxyi28t8tx6dx": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "397 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "432 pages"
      }
    ],
    "saga": {
      "name": "Victor Venturi & Olivia Montalvert",
      "ongoing": "non",
      "tome": "3",
      "total": "4",
      "type": "tome"
    }
  },
  "mxyi4zmva1o3x": {
    "editions": [
      {
        "editor": "Michel Lafon",
        "label": "Broché",
        "pages": "404 pages"
      },
      {
        "editor": "Pocket",
        "label": "Poche",
        "pages": "368 pages"
      }
    ],
    "saga": {
      "name": "Victor Venturi & Olivia Montalvert",
      "ongoing": "non",
      "tome": "4",
      "total": "4",
      "type": "tome"
    }
  },
  "mxyi6xyq0hozw": {
    "saga": {
      "name": "Victor Venturi & Olivia Montalvert",
      "ongoing": "non",
      "tome": "HS 1",
      "type": "nouvelle"
    }
  },
  "mxyib2sjhndpw": {
    "editions": [
      {
        "editor": "HarperCollins",
        "label": "Broché",
        "pages": "352 pages"
      },
      {
        "editor": "HarperCollins",
        "label": "Poche",
        "pages": "304 pages"
      }
    ],
    "saga": {
      "name": "Alexane Laroche",
      "ongoing": "oui",
      "tome": "5",
      "total": "5",
      "type": "tome"
    }
  },
  "mxyid18ow3ufx": {
    "editions": [
      {
        "editor": "HarperCollins",
        "label": "Broché",
        "pages": "304 pages"
      },
      {
        "editor": "HarperCollins",
        "label": "Poche",
        "pages": "286 pages"
      }
    ],
    "saga": {
      "name": "Pauline Carel",
      "ongoing": "oui",
      "tome": "3",
      "total": "3",
      "type": "tome"
    }
  },
  "mxyiev6pcp4e0": {
    "saga": {
      "name": "Alice Pernelle",
      "ongoing": "oui",
      "tome": "3",
      "total": "3",
      "type": "tome"
    }
  }
};

export const READING_ENTRY_DETAILS: Record<string, ReadingEntryDetails> = {
  "msd5zhjpmjk16": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "cafe",
    "dateDebut": "2026-07-30",
    "editionIndex": 0,
    "emotions": [
      "Ennuyé",
      "Anxieux"
    ],
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Mélancolique",
    "langue": "français",
    "lieuLecture": "Chez moi",
    "luEnUnJour": false,
    "musiqueLecture": "Avenged Sevenfold - Nightmare",
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 3,
      "fin": 3,
      "personnages": 3,
      "rythme": 3
    }
  },
  "msd66cofhk8fq": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "cafe",
    "dateDebut": "2026-07-27",
    "editionIndex": 0,
    "emotions": [
      "Stressé",
      "Anxieux",
      "Choqué"
    ],
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "lieuLecture": "Chez moi",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 4,
      "personnages": 4,
      "rythme": 4
    }
  },
  "msd6kwdmivlln": {
    "adaptationSeen": false,
    "ambiance": "voyage",
    "boisson": "the",
    "dateDebut": "2026-08-03",
    "editionIndex": 0,
    "emotions": [
      "Surpris"
    ],
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "lieuLecture": "Chez moi",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 5,
      "personnages": 5,
      "rythme": 5
    }
  },
  "msd6qtmt1m9rl": {
    "adaptationSeen": false,
    "ambiance": "voyage",
    "boisson": "cocktail",
    "dateDebut": "2026-07-26",
    "enLC": true,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "lieuLecture": "Chez moi",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 3,
      "fin": 3,
      "personnages": 3,
      "rythme": 3
    }
  },
  "msd72zexxdmtn": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "cocktail",
    "dateDebut": "2026-07-23",
    "emotions": [
      "Ému"
    ],
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "L'auteur",
    "humeur": "Joyeuse",
    "langue": "français",
    "lieuLecture": "Chez moi",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": true,
    "subRatings": {
      "ecriture": 4,
      "fin": 4,
      "personnages": 4,
      "rythme": 4
    }
  },
  "msd7simqlzya9": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "soda",
    "dateDebut": "2026-07-21",
    "enLC": true,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "lieuLecture": "Chez moi",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 5,
      "personnages": 4.5,
      "rythme": 3.5
    }
  },
  "msd7ybggzf82h": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cocktail",
    "dateDebut": "2026-07-17",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "lieuLecture": "Chez moi",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 4,
      "personnages": 4,
      "rythme": 4
    }
  },
  "msd87007zquvc": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "cafe",
    "dateDebut": "2026-07-13",
    "enLC": true,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "lieuLecture": "Chez moi",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 4,
      "personnages": 4,
      "rythme": 4
    }
  },
  "msd9zvtlh3tj3": {
    "adaptationSeen": false,
    "ambiance": "voyage",
    "boisson": "cocktail",
    "dateDebut": "2026-07-13",
    "enLC": true,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "lieuLecture": "Chez moi",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 3,
      "fin": 3,
      "personnages": 3,
      "rythme": 3
    }
  },
  "msdagfghf4s0v": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "the",
    "dateDebut": "2026-07-09",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "Le livre de poche",
    "humeur": "Joyeuse",
    "langue": "français",
    "lieuLecture": "Chez moi",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": true,
    "subRatings": {
      "ecriture": 4,
      "fin": 4,
      "personnages": 4,
      "rythme": 4
    },
    "triggers": [
      "Guerre"
    ]
  },
  "mshmunb4h86do": {
    "adaptationSeen": true,
    "ambiance": "soleil",
    "boisson": "cocktail",
    "dateDebut": "2026-08-05",
    "editionIndex": 1,
    "emotions": [
      "Surpris"
    ],
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "Le livre de poche",
    "humeur": "Joyeuse",
    "langue": "français",
    "lieuLecture": "Chez moi",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": true,
    "subRatings": {
      "ecriture": 5,
      "fin": 5,
      "personnages": 5,
      "rythme": 5
    }
  },
  "mshmy5fy8sx6p": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-08-05",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 3,
      "fin": 2,
      "personnages": 2,
      "rythme": 2
    }
  },
  "msmzeew73fcnw": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cocktail",
    "dateDebut": "2026-08-09",
    "editionIndex": 0,
    "enLC": true,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 4,
      "intrigue": 4,
      "originalite": 3,
      "personnages": 4,
      "rythme": 4
    },
    "triggers": [
      "Maladie / cancer"
    ]
  },
  "msmzgbi62lf01": {
    "adaptationSeen": false,
    "ambiance": "nuit",
    "boisson": "eau",
    "dateDebut": "2026-08-10",
    "emotions": [
      "Déçu",
      "Ennuyé"
    ],
    "enLC": true,
    "formatLu": "Papier",
    "giftFrom": "La kube x Seuil",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "Seulement à certains lecteurs",
    "relecture": false,
    "rythme": "lent",
    "servicePresse": true,
    "subRatings": {
      "ecriture": 2,
      "fin": 2,
      "intrigue": 3,
      "originalite": 3,
      "personnages": 2,
      "rythme": 2
    }
  },
  "msoe4g2978p36": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "cafe",
    "dateDebut": "2026-08-11",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 4,
      "personnages": 4,
      "rythme": 4
    }
  },
  "msoeztppw09hx": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "cafe",
    "dateDebut": "2026-07-23",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "lieuLecture": "Chez moi",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 4,
      "personnages": 4,
      "rythme": 4
    },
    "triggers": [
      "Violence"
    ]
  },
  "msogg3ihmkyqv": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "cafe",
    "dateDebut": "2026-07-07",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "lieuLecture": "Chez moi",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 2,
      "personnages": 4,
      "rythme": 3
    }
  },
  "msogolo8rjf0y": {
    "adaptationSeen": false,
    "ambiance": "voyage",
    "boisson": "cocktail",
    "dateDebut": "2026-07-06",
    "enLC": true,
    "humeur": "Joyeuse",
    "langue": "français",
    "lieuLecture": "Chez moi",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 4,
      "personnages": 4,
      "rythme": 4
    }
  },
  "msoimq60j1hue": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "dateDebut": "2026-07-04",
    "enLC": true,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 2,
      "fin": 4,
      "personnages": 2,
      "rythme": 4
    }
  },
  "msoio1kswuv08": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "dateDebut": "2026-07-02",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 3,
      "fin": 3,
      "personnages": 3,
      "rythme": 3
    }
  },
  "msoiqvvmjciq7": {
    "adaptationSeen": false,
    "ambiance": "voyage",
    "boisson": "cocktail",
    "dateDebut": "2026-06-29",
    "editionIndex": 1,
    "emotions": [
      "Attaché",
      "Inspiré"
    ],
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté neuf",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 4,
      "personnages": 4,
      "rythme": 4
    }
  },
  "msoitpfdrl5bo": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-06-28",
    "editionIndex": 1,
    "enLC": true,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 4,
      "personnages": 5,
      "rythme": 5
    }
  },
  "msoiw9djyo5go": {
    "adaptationSeen": false,
    "ambiance": "nuit",
    "boisson": "chocolat",
    "dateDebut": "2026-06-25",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 5,
      "personnages": 4,
      "rythme": 5
    }
  },
  "msoiztvb8lxjt": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "msoj398cktx4u": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "msoj896ly93ch": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "msojak7pzwk4j": {
    "adaptationSeen": false,
    "dateDebut": "2026-09-04",
    "editionIndex": 0,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 4,
      "intrigue": 4,
      "originalite": 4,
      "personnages": 5,
      "rythme": 4
    }
  },
  "msok2pdrb3gr6": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "msok4960w939v": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "msok6li7qy856": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-08-17",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 3,
      "intrigue": 4,
      "originalite": 4,
      "personnages": 2,
      "rythme": 3
    }
  },
  "msok7uohr2dm2": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "msokabj2mtld8": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "msokbj6w6jett": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "the",
    "dateDebut": "2026-09-17",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 4,
      "intrigue": 4,
      "originalite": 4,
      "personnages": 4,
      "rythme": 5
    }
  },
  "msoknrkqwdj2j": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-06-23",
    "editionIndex": 1,
    "emotions": [
      "Choqué",
      "Révolté"
    ],
    "enLC": true,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 4,
      "personnages": 5,
      "rythme": 5
    }
  },
  "msokpmj3pst80": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cocktail",
    "dateDebut": "2026-06-18",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 5,
      "personnages": 5,
      "rythme": 5
    }
  },
  "msokrpmqd6bpa": {
    "adaptationSeen": false,
    "ambiance": "cheminee",
    "boisson": "the",
    "dateDebut": "2026-06-14",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "Le livre de poche",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": true,
    "subRatings": {
      "ecriture": 5,
      "fin": 5,
      "personnages": 4,
      "rythme": 5
    }
  },
  "msoktz6bj21ax": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "cafe",
    "dateDebut": "2026-06-11",
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "luEnUnJour": true,
    "nuitBlanche": false,
    "origine": "Acheté neuf",
    "reco": "Seulement à certains lecteurs",
    "relecture": false,
    "rythme": "lent",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 3,
      "fin": 2,
      "personnages": 2,
      "rythme": 2
    }
  },
  "msokw74jg42nf": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-06-11",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté d'occasion",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 4,
      "personnages": 4,
      "rythme": 5
    }
  },
  "msoldqc54fog5": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "cafe",
    "dateDebut": "2026-06-07",
    "enLC": true,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 2,
      "intrigue": 3.5,
      "originalite": 3,
      "personnages": 2,
      "rythme": 4
    }
  },
  "msolf8oluf8qt": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cocktail",
    "dateDebut": "2026-06-08",
    "enLC": true,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 4,
      "intrigue": 4,
      "originalite": 4.5,
      "personnages": 5,
      "rythme": 4
    }
  },
  "msolgst2srw8h": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-06-06",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": true,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 2,
      "fin": 2,
      "personnages": 2,
      "rythme": 3
    }
  },
  "msoljssdzkebe": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "vin",
    "dateDebut": "2026-06-02",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté d'occasion",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 4,
      "personnages": 4,
      "rythme": 4
    }
  },
  "msolmincnec07": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-05-31",
    "editionIndex": 0,
    "enLC": true,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 5,
      "personnages": 5,
      "rythme": 5
    }
  },
  "msolo8doauwob": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "dateDebut": "2026-05-29",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 3,
      "fin": 3,
      "personnages": 3,
      "rythme": 3
    }
  },
  "msolpu6ndd7e9": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-05-26",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 4,
      "personnages": 4,
      "rythme": 4
    }
  },
  "msolsm9tnix1w": {
    "adaptationSeen": false,
    "ambiance": "voyage",
    "boisson": "cocktail",
    "dateDebut": "2026-05-25",
    "editionIndex": 0,
    "enLC": true,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 3,
      "fin": 2.5,
      "personnages": 3,
      "rythme": 3
    }
  },
  "msolv14v7uux5": {
    "adaptationSeen": false,
    "ambiance": "voyage",
    "boisson": "eau",
    "dateDebut": "2026-05-24",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "J'ai lu",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": true,
    "subRatings": {
      "ecriture": 3,
      "fin": 3,
      "personnages": 3,
      "rythme": 3
    }
  },
  "msolxuvp7cgxw": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-05-20",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté neuf",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 5,
      "personnages": 4,
      "rythme": 4
    }
  },
  "msoo4stya96dw": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "vin",
    "dateDebut": "2026-04-28",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "lieuLecture": "Chez moi",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 4,
      "personnages": 4,
      "rythme": 4
    }
  },
  "mspv5twt9oxy8": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-05-19",
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "Par l'auteur",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": true,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": true
  },
  "msq0zlysqj3u4": {
    "adaptationSeen": false,
    "ambiance": "voyage",
    "boisson": "vin",
    "dateDebut": "2026-05-23",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté d'occasion",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 3,
      "personnages": 3,
      "rythme": 3
    }
  },
  "msq129nb3ru8y": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-05-15",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 5,
      "personnages": 4,
      "rythme": 5
    }
  },
  "msq19naammd2x": {
    "adaptationSeen": true,
    "ambiance": "pluie",
    "boisson": "cafe",
    "dateDebut": "2026-05-11",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté d'occasion",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 3,
      "fin": 4,
      "personnages": 4,
      "rythme": 3
    }
  },
  "msq1dnduazcym": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cocktail",
    "dateDebut": "2026-05-08",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 3,
      "fin": 2,
      "personnages": 2,
      "rythme": 3
    }
  },
  "msq1jcisrkhpt": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "cafe",
    "dateDebut": "2026-05-06",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 4.5,
      "personnages": 4,
      "rythme": 4
    }
  },
  "msq1nuv6ef024": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "dateDebut": "2026-05-03",
    "editionIndex": 1,
    "emotions": [
      "Ennuyé",
      "Déçu"
    ],
    "enLC": true,
    "formatLu": "Papier",
    "giftFrom": "La Kube",
    "humeur": "Mélancolique",
    "langue": "français",
    "lieuLecture": "Chez moi",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": true,
    "subRatings": {
      "ecriture": 2,
      "fin": 2,
      "personnages": 1,
      "rythme": 2
    }
  },
  "msq1pj386k4m1": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "cafe",
    "dateDebut": "2026-05-01",
    "enLC": true,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 5,
      "personnages": 4,
      "rythme": 5
    }
  },
  "msq1u5470o8n4": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-04-26",
    "editionIndex": 1,
    "emotions": [
      "Surpris",
      "Révolté"
    ],
    "enLC": true,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": true,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 4,
      "personnages": 5,
      "rythme": 5
    }
  },
  "mswxzoe83dbry": {
    "adaptationSeen": false,
    "dateDebut": "2026-08-17",
    "enLC": true,
    "formatLu": "Numérique",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "relecture": false,
    "servicePresse": false
  },
  "msx6m72x5b2qg": {
    "adaptationSeen": false,
    "editionIndex": 0,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "msx6obsj3lv9q": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "msx6qoiitl2jm": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-08-27",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 2,
      "fin": 3,
      "intrigue": 4,
      "originalite": 4,
      "personnages": 2,
      "rythme": 2
    }
  },
  "msx6ttaqkahfi": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "msx70tzcrcjji": {
    "adaptationSeen": false,
    "dateDebut": "2026-09-17",
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "msx738xp7juke": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "msx75362sjxgv": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "the",
    "dateDebut": "2026-08-24",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 3,
      "fin": 2,
      "intrigue": 3,
      "originalite": 3,
      "personnages": 2,
      "rythme": 1
    }
  },
  "msztx6fdg6jnh": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-04-25",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": true,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 2,
      "fin": 2.5,
      "personnages": 2,
      "rythme": 2
    }
  },
  "msztz9frvj1z5": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "the",
    "dateDebut": "2026-04-22",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "Le livre de poche",
    "humeur": "Contemplative",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": true,
    "subRatings": {
      "ecriture": 5,
      "fin": 4.5,
      "personnages": 4.5,
      "rythme": 5
    }
  },
  "mszu1v4scv2gg": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-04-20",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Contemplative",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 4,
      "personnages": 4,
      "rythme": 4
    }
  },
  "mszu40phm7kxu": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-04-17",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 2,
      "fin": 2,
      "personnages": 2,
      "rythme": 3
    }
  },
  "mszu58yqzhgcf": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-04-15",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 3,
      "personnages": 3,
      "rythme": 4
    }
  },
  "mszvq6jdnrn00": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-04-13",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 4,
      "personnages": 3.5,
      "rythme": 3.5
    }
  },
  "mszvt4h1tj1hy": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-04-10",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 4.5,
      "personnages": 5,
      "rythme": 5
    }
  },
  "mszvwjgookxob": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "dateDebut": "2026-04-07",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 4,
      "personnages": 3,
      "rythme": 3
    }
  },
  "mszw11scia6ot": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-04-03",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "Le livre de poche",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 4.5,
      "intrigue": 5,
      "originalite": 4,
      "personnages": 4,
      "rythme": 4.5
    }
  },
  "mszw8b7pavizr": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-04-01",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté d'occasion",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 4,
      "personnages": 4,
      "rythme": 5
    }
  },
  "mszwbo128sa1u": {
    "adaptationSeen": false,
    "ambiance": "voyage",
    "boisson": "cocktail",
    "dateDebut": "2026-03-30",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 5,
      "intrigue": 4.5,
      "originalite": 5,
      "personnages": 4,
      "rythme": 5
    }
  },
  "mszwewsgaww8n": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "chocolat",
    "dateDebut": "2026-03-27",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté neuf",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 3,
      "fin": 3,
      "intrigue": 2,
      "originalite": 3.5,
      "personnages": 3,
      "rythme": 2.5
    }
  },
  "mszwksunq1ena": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-03-24",
    "enLC": true,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 4,
      "intrigue": 4,
      "originalite": 4,
      "personnages": 4,
      "rythme": 4
    }
  },
  "mszwnn6rziq7y": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-03-21",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 3.5,
      "personnages": 4,
      "rythme": 5
    }
  },
  "mszwp97xcbkp9": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-03-18",
    "enLC": true,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4.5,
      "fin": 4,
      "personnages": 3,
      "rythme": 4
    }
  },
  "mszwrbt7kasju": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-03-16",
    "enLC": true,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 3,
      "personnages": 2,
      "rythme": 3
    }
  },
  "mszwu6i1197ok": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cocktail",
    "dateDebut": "2026-03-11",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4.5,
      "fin": 4,
      "personnages": 4,
      "rythme": 3
    }
  },
  "mt02yocu7gkfk": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cocktail",
    "dateDebut": "2026-03-08",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté neuf",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 5,
      "personnages": 5,
      "rythme": 5
    }
  },
  "mt031wvbsgnqp": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-03-08",
    "editionIndex": 0,
    "enLC": true,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4.5,
      "fin": 4,
      "personnages": 4,
      "rythme": 4
    }
  },
  "mt035i5vh00mm": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-03-05",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 5,
      "personnages": 4,
      "rythme": 5
    }
  },
  "mt03kiaw1kdyx": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "soda",
    "dateDebut": "2026-03-06",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "Le livre de poche",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": true,
    "subRatings": {
      "ecriture": 4,
      "fin": 3,
      "personnages": 2,
      "rythme": 2
    }
  },
  "mt03nnb1jwyam": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-03-02",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "Le livre de poche",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": true,
    "subRatings": {
      "ecriture": 4,
      "fin": 4,
      "intrigue": 4,
      "originalite": 4,
      "personnages": 3,
      "rythme": 4
    }
  },
  "mt04cnaeyw9co": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-02-28",
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "Gleeph x Fleuve",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": true,
    "subRatings": {
      "ecriture": 4,
      "fin": 4,
      "personnages": 3,
      "rythme": 4
    }
  },
  "mt04dyv48aoyn": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "the",
    "dateDebut": "2026-02-28",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 3,
      "personnages": 3,
      "rythme": 3
    }
  },
  "mt04g51htij79": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-02-25",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 3,
      "fin": 1,
      "personnages": 1,
      "rythme": 2
    }
  },
  "mt04i67z795lq": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cocktail",
    "dateDebut": "2026-02-23",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "Le livre de poche",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": true,
    "subRatings": {
      "ecriture": 4,
      "fin": 4,
      "personnages": 4,
      "rythme": 4
    }
  },
  "mt04khylf1aje": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cocktail",
    "dateDebut": "2026-02-16",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 3,
      "personnages": 3,
      "rythme": 3
    }
  },
  "mt04p020vfv3t": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-02-16",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté d'occasion",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 4,
      "personnages": 4,
      "rythme": 5
    }
  },
  "mt04rrgxanj4o": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-02-14",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 3,
      "fin": 3,
      "personnages": 3,
      "rythme": 3
    }
  },
  "mt04wpufc70th": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-02-11",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté d'occasion",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 2,
      "fin": 2,
      "personnages": 2,
      "rythme": 2
    }
  },
  "mt04zx2bwhbxu": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cocktail",
    "dateDebut": "2026-02-09",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 4,
      "personnages": 4,
      "rythme": 4
    }
  },
  "mt05224la38ub": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "dateDebut": "2026-02-05",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 5,
      "personnages": 3.5,
      "rythme": 4
    }
  },
  "mt057qasqlz3b": {
    "adaptationSeen": false,
    "ambiance": "voyage",
    "boisson": "the",
    "dateDebut": "2026-02-01",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4.5,
      "fin": 4,
      "personnages": 4,
      "rythme": 4.5
    }
  },
  "mt059xya3m55z": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-02-02",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "Le lire de poche",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": true,
    "subRatings": {
      "ecriture": 5,
      "fin": 5,
      "personnages": 4,
      "rythme": 5
    }
  },
  "mt05c5d4rem2j": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "the",
    "dateDebut": "2026-01-31",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 2,
      "fin": 1,
      "personnages": 1,
      "rythme": 1
    }
  },
  "mt05de0rbq4os": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-01-28",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 2,
      "fin": 3,
      "personnages": 2,
      "rythme": 3
    }
  },
  "mt05ffr60k5l3": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "dateDebut": "2026-01-26",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "Le livre de poche",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": true,
    "subRatings": {
      "ecriture": 4,
      "fin": 3,
      "personnages": 2,
      "rythme": 3
    }
  },
  "mt05i6yu3uphl": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-01-26",
    "editionIndex": 0,
    "enLC": true,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 4,
      "personnages": 4,
      "rythme": 4.5
    }
  },
  "mt05jgujgh2o6": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-01-23",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 2,
      "fin": 1.5,
      "personnages": 2,
      "rythme": 1.5
    }
  },
  "mt05npym3uhjf": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "chocolat",
    "dateDebut": "2026-01-20",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté d'occasion",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 3.5,
      "fin": 3,
      "intrigue": 3,
      "originalite": 3,
      "personnages": 3,
      "rythme": 3
    }
  },
  "mt05pp52nj3in": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-01-18",
    "editionIndex": 0,
    "enLC": true,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 4,
      "intrigue": 4,
      "originalite": 4,
      "personnages": 3.5,
      "rythme": 3.5
    }
  },
  "mt05rlwbqxdb5": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "the",
    "dateDebut": "2026-01-15",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté neuf",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 4,
      "intrigue": 4,
      "originalite": 4,
      "personnages": 4,
      "rythme": 3.5
    }
  },
  "mt05tqi3exm72": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "dateDebut": "2026-01-17",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté d'occasion",
    "reco": "Seulement à certains lecteurs",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 3,
      "fin": 2,
      "intrigue": 2,
      "originalite": 1,
      "personnages": 1,
      "rythme": 1
    }
  },
  "mt05vu1me9bbv": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-01-03",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté d'occasion",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 3.5,
      "fin": 3,
      "intrigue": 3,
      "originalite": 3,
      "personnages": 3,
      "rythme": 3
    }
  },
  "mt05xn6xuu4h2": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-01-10",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 4,
      "intrigue": 4,
      "originalite": 4,
      "personnages": 4,
      "rythme": 5
    }
  },
  "mt05zplerb7nv": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "the",
    "dateDebut": "2026-01-05",
    "editionIndex": 1,
    "enLC": true,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 3,
      "intrigue": 4,
      "originalite": 4,
      "personnages": 4,
      "rythme": 3
    }
  },
  "mt1arnrs1mjdz": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mt1mrs2rj64j9": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "the",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté d'occasion",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 3,
      "intrigue": 4,
      "originalite": 5,
      "personnages": 3,
      "rythme": 3
    }
  },
  "mt1my2izyooxg": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "enLC": false,
    "formatLu": "Numérique",
    "giftFrom": "Par l'auteure",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": true,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 3,
      "intrigue": 3,
      "originalite": 3,
      "personnages": 3,
      "rythme": 4
    }
  },
  "mt1n3djexa2l3": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "cafe",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 4,
      "intrigue": 4,
      "originalite": 4,
      "personnages": 4,
      "rythme": 4
    }
  },
  "mt1n7ck2lhjva": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cocktail",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 4,
      "intrigue": 4,
      "originalite": 4,
      "personnages": 4,
      "rythme": 4
    }
  },
  "mt1namrtxfecy": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "Le livre de poche",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": true,
    "subRatings": {
      "ecriture": 4,
      "fin": 4,
      "intrigue": 4,
      "originalite": 4,
      "personnages": 4,
      "rythme": 4
    }
  },
  "mt1nh6ae8zd2q": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 2,
      "fin": 2,
      "intrigue": 2,
      "originalite": 2,
      "personnages": 2,
      "rythme": 2
    }
  },
  "mt1nk0c98o44d": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "emotions": [
      "Ému"
    ],
    "enLC": false,
    "formatLu": "Numérique",
    "giftFrom": "Par l'auteure",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": true,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": true,
    "subRatings": {
      "ecriture": 4,
      "fin": 4,
      "intrigue": 4,
      "originalite": 4,
      "personnages": 4,
      "rythme": 4
    }
  },
  "mt7119yp4cxn5": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mt715aq14d12u": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mt718x0ckds0h": {
    "adaptationSeen": false,
    "dateDebut": "2026-12-17",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "relecture": false,
    "servicePresse": false
  },
  "mt71cwslh5tce": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mt71fvv8zrt3y": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mt71jisi29epg": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mt71mskrealg4": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mt71s2yaowdt5": {
    "adaptationSeen": false,
    "dateDebut": "2026-11-11",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "relecture": false,
    "servicePresse": false
  },
  "mt71va2xchsh6": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mt78r5d2g305i": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "Pocket",
    "humeur": "Joyeuse",
    "jureFor": "Pocket",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "lent",
    "servicePresse": true,
    "subRatings": {
      "ecriture": 2,
      "fin": 1,
      "intrigue": 2,
      "originalite": 2,
      "personnages": 1,
      "rythme": 1
    }
  },
  "mt78ux1j4nvmv": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté d'occasion",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 3,
      "fin": 2,
      "intrigue": 4,
      "originalite": 3,
      "personnages": 3,
      "rythme": 3
    }
  },
  "mt793tgarw66d": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 2,
      "fin": 2,
      "intrigue": 2,
      "originalite": 2,
      "personnages": 2,
      "rythme": 2
    }
  },
  "mt798cyty5bri": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté neuf",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 4,
      "intrigue": 3,
      "originalite": 3,
      "personnages": 4,
      "rythme": 4
    }
  },
  "mt79ap54w0hba": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté d'occasion",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 3,
      "fin": 3,
      "intrigue": 3,
      "originalite": 3,
      "personnages": 3,
      "rythme": 3
    }
  },
  "mt79wh0xe5sv9": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté d'occasion",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 4,
      "intrigue": 4,
      "originalite": 4,
      "personnages": 4,
      "rythme": 4
    }
  },
  "mt7a0u0gvp6cp": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "Charleston",
    "humeur": "Joyeuse",
    "jureFor": "Prix Charleston poche",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": true,
    "subRatings": {
      "ecriture": 4,
      "fin": 4,
      "intrigue": 4,
      "originalite": 4,
      "personnages": 4,
      "rythme": 4
    },
    "triggers": [
      "Guerre"
    ]
  },
  "mt7a44t0tghk5": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cocktail",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": true,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 3,
      "fin": 3,
      "intrigue": 3,
      "originalite": 3,
      "personnages": 3,
      "rythme": 3
    }
  },
  "mt7a7etui48fb": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cocktail",
    "editionIndex": 0,
    "enLC": true,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté d'occasion",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 4.5,
      "intrigue": 4.5,
      "originalite": 4.5,
      "personnages": 4.5,
      "rythme": 4.5
    }
  },
  "mt7afoifzj7zl": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "cafe",
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "Le livre de poche",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": true,
    "subRatings": {
      "ecriture": 5,
      "fin": 5,
      "intrigue": 5,
      "originalite": 5,
      "personnages": 5,
      "rythme": 5
    }
  },
  "mt7athdwxhy2w": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "Le livre de poche",
    "humeur": "Contemplative",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "lent",
    "servicePresse": true,
    "subRatings": {
      "ecriture": 2,
      "fin": 2,
      "intrigue": 2,
      "originalite": 2,
      "personnages": 2,
      "rythme": 2
    }
  },
  "mt8pwty8y8bj9": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "dateDebut": "2026-08-31",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 4,
      "intrigue": 4,
      "originalite": 3,
      "personnages": 4,
      "rythme": 4.5
    }
  },
  "mt8pz0rl1irru": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "dateDebut": "2026-08-29",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté d'occasion",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 3,
      "fin": 4,
      "intrigue": 3,
      "originalite": 3,
      "personnages": 5,
      "rythme": 4
    }
  },
  "mt8q1qv8s93d4": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mt8q6s0bqz8u3": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mt8q908qzxlza": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mtaapmr8kn7zt": {},
  "mtaayfenqkkru": {},
  "mtaazq316cidw": {},
  "mtb92o6fpsmj8": {},
  "mtb952w6vzm59": {},
  "mtb979g7yl3gr": {},
  "mtb99a2bcva7m": {},
  "mtb9b967zcupm": {},
  "mtb9ctqmazdc7": {},
  "mtb9ebju0ttfh": {},
  "mtb9iz1gll2ba": {},
  "mtb9kgrk4tndf": {},
  "mtb9mbn2agfst": {},
  "mtb9nxgk7cj12": {},
  "mtb9p9kte2cee": {},
  "mtb9rcaq2vn0q": {},
  "mtb9tinhvpd6s": {},
  "mtbgw1cntkcrg": {},
  "mtbgya4izenuu": {
    "adaptationSeen": true,
    "ambiance": "pluie",
    "boisson": "the",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté neuf",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false
  },
  "mtbh0soyaccp9": {},
  "mtbh29im6p2ip": {},
  "mtbh3rc5rudnn": {},
  "mtbh5mfkq4w28": {},
  "mtbh79603n285": {},
  "mtbh98mz28gv3": {},
  "mtbl1yakkox0q": {},
  "mtbl41deergea": {},
  "mtblc4tx9yxon": {},
  "mtbldz9e2nxa2": {},
  "mtblgb5l293j7": {},
  "mtblijh6yautr": {},
  "mtblo2nai8ogj": {},
  "mtblpc6zugipy": {},
  "mtbls7wylirpp": {},
  "mtblvi8tw4r9c": {},
  "mtblys75a137e": {},
  "mtbm4qe254pxj": {},
  "mtbm7vbo0osz9": {},
  "mtbm976alywhh": {},
  "mtbmeqdk4tv9u": {},
  "mtbmh81ywavcc": {},
  "mtbmjfvg4dzc6": {},
  "mtbmmc5uxz4mf": {},
  "mtbmprc88xqgo": {},
  "mtbmr9b8kg7v1": {},
  "mtbmt8fggocqt": {},
  "mtbmyhlhqct43": {},
  "mtbn0jicasojz": {},
  "mtbn37ei2q87g": {},
  "mtbn51x6b905j": {},
  "mtbn8d030e4q7": {},
  "mtbnatfya6yzb": {},
  "mtbnd93rhyrn0": {},
  "mtbnf3dy55ce6": {},
  "mtbngviinan4h": {},
  "mtbniwehuf495": {},
  "mtbnm5rmy91tf": {},
  "mtbnobfir3dz4": {},
  "mtbnsc3n4hsgc": {},
  "mtbnvl9nus82p": {},
  "mtbnycf4p9wpl": {},
  "mtbo0hgrspn6r": {},
  "mtboa04emb6uc": {},
  "mtboeggykiedp": {},
  "mtboh3gr59wgb": {},
  "mtbojjltqz2lq": {},
  "mtbol9gnhqdna": {},
  "mtbooay410lak": {},
  "mtboqdxu0jg3n": {},
  "mtbosti7dtp13": {},
  "mtboue0v3r8jw": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "dateDebut": "2026-09-12",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 3,
      "fin": 2,
      "intrigue": 3,
      "originalite": 3,
      "personnages": 3,
      "rythme": 2
    }
  },
  "mtbovrqlldf8s": {},
  "mtboxbu09y0ts": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mtbozgm338373": {},
  "mtbp2gbfby7x4": {},
  "mtbp4418jnce6": {},
  "mtbp5v0cr3omx": {},
  "mtbpagf2rruej": {},
  "mtbpdzkmpk9sh": {},
  "mtbpgz2nwckxl": {},
  "mtbpleswtelvj": {},
  "mtbpojvcutwft": {},
  "mtbprzukcz82q": {},
  "mtbpua2ysqymk": {},
  "mtbpx9ffaf621": {},
  "mtbpzk6w3hit2": {
    "adaptationSeen": false,
    "dateDebut": "2026-12-19",
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mtbqhugip480o": {},
  "mtbqkhtsfu0ll": {},
  "mtbqmv4htwtko": {
    "adaptationSeen": false,
    "dateDebut": "2026-12-20",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "relecture": false,
    "servicePresse": false
  },
  "mtbqpaofnha8b": {},
  "mtbqrnyfskq3j": {},
  "mtbqtnn6zzbeo": {},
  "mtbqvwatl14wv": {},
  "mtbqxxfmujae9": {},
  "mtbqzynpzbjww": {},
  "mtbuar2k3uf4b": {},
  "mtbue4zoxwcp9": {},
  "mtbugjrrs1xsb": {},
  "mtbuhvezcpeyi": {},
  "mtbujuztlw8dg": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "cafe",
    "editionIndex": 1,
    "emotions": [
      "Surpris",
      "Choqué"
    ],
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false
  },
  "mtbumaj1roy7b": {},
  "mtbuoi41qrum2": {},
  "mtbuqsw46y1tg": {},
  "mte5ekmwlhcri": {},
  "mte5gwlj8f9ih": {},
  "mte5j1yl9lxpi": {},
  "mte5lbsgky55z": {},
  "mte5njluhw2j8": {},
  "mte5q05ktpcza": {},
  "mte5sd9y7wt1f": {},
  "mte5ulufd170l": {},
  "mtzq5j24vtikp": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-09-13",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "Le livre de poche",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": true,
    "subRatings": {
      "ecriture": 5,
      "fin": 3.5,
      "intrigue": 4,
      "originalite": 3,
      "personnages": 3,
      "rythme": 4
    }
  },
  "mu2efj48a7kn9": {
    "adaptationSeen": false,
    "ambiance": "nuit",
    "boisson": "vin",
    "dateDebut": "2026-09-15",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 3,
      "fin": 3,
      "intrigue": 4,
      "originalite": 3,
      "personnages": 4,
      "rythme": 3
    }
  },
  "mu2egvaqn4san": {},
  "mub018px62qb1": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-09-21",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 5,
      "intrigue": 5,
      "originalite": 5,
      "personnages": 5,
      "rythme": 5
    }
  },
  "mub5qxf9eimb7": {},
  "mub5sg6rfrx06": {},
  "mub5uqtficdtg": {},
  "mub5wqbx5vlxq": {},
  "mub66sg86yfzq": {},
  "mub68x1u95t8h": {},
  "mub6azcjw6kw1": {},
  "mub6c6a4zufw8": {},
  "mub6qghvvvyv9": {},
  "mub6sngkahuga": {},
  "mub6x3s7rz229": {},
  "mub6zlnh5wey7": {},
  "mub7163h4rjhz": {},
  "mub72hpa9dg1l": {},
  "mub74iwtmsc80": {},
  "mub78dw0s1kr3": {},
  "mub7b5ty4bxzo": {},
  "mub7dgn06uphg": {},
  "mub7em4nstdd0": {},
  "mub7fykvvjlez": {},
  "mub7hz3o5zdm1": {},
  "mub7jhe3cv38p": {},
  "mub7kq96q2uv5": {},
  "mub7mrvp4lnxm": {},
  "mub7qb4stie48": {},
  "mub7sabmqt2oc": {},
  "mub7tl5y6u8nk": {},
  "mub7wu8yl0uce": {},
  "mub7ylloryzvd": {},
  "mub8082ns2p0w": {},
  "muba9ocppc6gc": {},
  "mubacq1d53r9j": {},
  "mubaf0qi73u5w": {},
  "mubalff1yp5pb": {},
  "mubanizd8dyrv": {},
  "mubaq4387no8h": {},
  "mubatky4p0zt2": {},
  "mubaz8h9xtjdi": {},
  "mubb45phab8lt": {},
  "mubb7ihy965gu": {},
  "mubbalp4pqi6n": {},
  "mubbddb25otug": {},
  "mubbh637niyph": {},
  "mubbl08pa1giq": {},
  "mue1ya0fesueu": {},
  "mue2028909kgu": {},
  "mue22n70n4vy4": {},
  "mue25q2989swc": {},
  "mue27hztu0erf": {},
  "mue29dw26lox5": {},
  "mue2e4v25t3v8": {},
  "mue2gqvyoofnl": {},
  "mue2ig70amkae": {},
  "mue2l33e8jw2t": {},
  "mue2noezg5rxh": {},
  "mue2vbr93lv0n": {},
  "mue2z9i30xli7": {},
  "mue31mo74z3yd": {},
  "mue33avy80vaq": {},
  "mue371g11yplf": {},
  "mue393f6oarpy": {},
  "mugxins4r2shx": {},
  "mugxksu2u05ar": {},
  "mugxmct1qlra7": {},
  "mugxru4e3opwc": {},
  "mugxtxjd6arqe": {},
  "mugxyn7dm0p1i": {},
  "mugy0vo4jkpzc": {},
  "mugy439iwq21k": {},
  "mugy7bio63rvm": {},
  "mugy92bbuhcba": {},
  "mugyb3d9p2s2l": {},
  "mugyffqk12bup": {},
  "mugyh77zon3dw": {},
  "mugyjmnrzabhw": {},
  "mugylgtw7p50k": {},
  "mugyoyc70abml": {},
  "mugywhsfrk7an": {},
  "mugyy77mydqpp": {},
  "mugz0csw5pidv": {},
  "mugz2qsju2ytp": {},
  "mugz47mp6rhak": {},
  "mugz7uqh2iqm0": {},
  "mupfn0ydwawo4": {},
  "mupfpctxbcn90": {},
  "mupfrp3ofggh7": {},
  "mupftzyi88h9i": {},
  "mupfwey6h40p6": {},
  "mupfyq1s4dl78": {},
  "mupg485swxlqf": {},
  "mupg5yagv8odb": {},
  "mupg7t0gb5e5y": {},
  "mupgawqafuiqy": {},
  "mupghpaszekro": {},
  "mupgl7q2jh7ab": {},
  "mupgomyv0xwf1": {},
  "mupgq0oyjo4lo": {},
  "mupgxb2mr6kol": {},
  "mupgzyflatg0t": {},
  "muph2auio5vpk": {},
  "muph4ctkofwb6": {},
  "muphkoxe0ij4i": {},
  "muphnpzjzis35": {},
  "muphqcdgl1j3y": {},
  "muphs3th74psa": {},
  "muphxovnhxejs": {},
  "mupi0i1e79k7p": {},
  "mupi2pqdypnoj": {},
  "mupi5800bd1mc": {},
  "muv17dckpo8nx": {},
  "muv19l8i6xq4e": {},
  "muv1bnyyg710n": {},
  "muv1dexqxvuup": {},
  "muv1fj7yk25ja": {},
  "muv1hsgl42e6n": {},
  "muv1k05hr61kx": {},
  "muv1m6e79fd4e": {},
  "muv1oavmo0y91": {},
  "muv1rdrqm818a": {},
  "muv1t4ye89rxe": {},
  "muv1w8am5iqso": {},
  "muv1y417zjq1l": {},
  "muv1z4lvnhazu": {},
  "muv23rdanac7u": {},
  "muv25calerbxd": {},
  "muv291ouko00z": {},
  "muv2ft55szj4q": {},
  "muv2hy6y5ncoi": {},
  "muv2j8zeiavtd": {},
  "muv2lnuixcsit": {},
  "muv2ng714stp8": {},
  "muv2pn4f8wmfp": {},
  "muv2s5j4dh0pm": {},
  "muv2ut6imb0o2": {},
  "muv2wo3tf7f14": {},
  "muv2yo7fjlyr5": {},
  "muv311a54wh4g": {},
  "muv362n9cpas1": {},
  "muv3ckkcyx67u": {},
  "muv3eq5g7mgp6": {},
  "muv3gln4m4aiu": {},
  "muv3hnh76d6h0": {},
  "muv3jbgkdh5x8": {},
  "muv3li1ag11qx": {},
  "muv7aft0rgmpe": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "dateDebut": "2026-10-02",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 3,
      "intrigue": 4,
      "originalite": 3,
      "personnages": 3,
      "rythme": 3
    }
  },
  "muv7curjsvbja": {
    "adaptationSeen": false,
    "ambiance": "cheminee",
    "boisson": "chocolat",
    "dateDebut": "2026-09-30",
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "Babelio x La Martinière",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": true,
    "subRatings": {
      "ecriture": 4,
      "fin": 2,
      "intrigue": 3,
      "originalite": 2,
      "personnages": 4,
      "rythme": 2
    }
  },
  "muv7fyat1c2yt": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cocktail",
    "dateDebut": "2026-09-28",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 4,
      "intrigue": 5,
      "originalite": 4,
      "personnages": 4.5,
      "rythme": 5
    }
  },
  "muv7gxv30b12z": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-09-25",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 3,
      "intrigue": 4,
      "originalite": 4,
      "personnages": 3,
      "rythme": 3
    }
  },
  "muv7jrmh83fii": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-10-05",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 4,
      "intrigue": 4.5,
      "originalite": 4.5,
      "personnages": 4,
      "rythme": 5
    }
  },
  "muv9qv98d5i5c": {},
  "muv9sfo8vutq8": {},
  "muv9wv5s5unb3": {},
  "muv9zjirmaev1": {},
  "mv6n3yq4khemw": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "dateDebut": "2026-10-08",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 2,
      "intrigue": 4,
      "originalite": 3.5,
      "personnages": 2.5,
      "rythme": 3
    }
  },
  "mv6n57qax88vm": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "dateDebut": "2026-10-11",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 5,
      "intrigue": 5,
      "originalite": 5,
      "personnages": 5,
      "rythme": 5
    }
  },
  "mv6n7o7jjnzn8": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "eau",
    "dateDebut": "2026-10-12",
    "emotions": [
      "Ennuyé"
    ],
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "Babelio x Le soir venu",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": true,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "Seulement à certains lecteurs",
    "relecture": true,
    "rythme": "lent",
    "servicePresse": true,
    "subRatings": {
      "ecriture": 1.5,
      "fin": 2,
      "intrigue": 2,
      "originalite": 3,
      "personnages": 1,
      "rythme": 2
    }
  },
  "mv6ndhzp2k7w8": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-10-12",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 3,
      "intrigue": 4,
      "originalite": 3,
      "personnages": 4,
      "rythme": 4
    }
  },
  "mvapbw0q5ue92": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-10-15",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "servicePresse": false,
    "subRatings": {
      "ecriture": 5,
      "fin": 3.5,
      "intrigue": 4,
      "originalite": 3,
      "personnages": 3,
      "rythme": 5
    }
  },
  "mvfjml062cqm7": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "dateDebut": "2026-10-19",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 3,
      "intrigue": 4,
      "originalite": 3,
      "personnages": 3,
      "rythme": 3
    }
  },
  "mvi54b7bzd1sq": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "dateDebut": "2026-10-21",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 4,
      "intrigue": 4,
      "originalite": 3.5,
      "personnages": 4,
      "rythme": 4
    }
  },
  "mvm4yyvvhnrj1": {
    "adaptationSeen": false,
    "dateDebut": "2026-10-23",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté neuf",
    "relecture": false,
    "servicePresse": false
  },
  "mvpag0bsmv6np": {},
  "mvpaiedvqtti7": {},
  "mvpal4wvtme69": {},
  "mvpap3cxjo6rg": {},
  "mvpasr2b8rtje": {},
  "mvpax98obaog5": {},
  "mvpb2la881996": {},
  "mvpb52zgi1h4x": {},
  "mvpb7za90ec3f": {},
  "mvpbatftyhdq7": {},
  "mvpbdgt9zxtt2": {},
  "mvpbfstnm5jq6": {},
  "mvpbjbxj4amsl": {},
  "mvpbm4rsf3dch": {},
  "mvpbp8sg9f2ic": {},
  "mvpbs7jmb32yr": {},
  "mvpeygjvh1b3f": {},
  "mvpf2xtemjw5q": {},
  "mvpf7hggjbvol": {},
  "mvpfa78l77r6w": {},
  "mvpfctz0ezugr": {},
  "mvqhby9yjr9pl": {},
  "mvqhdx4u9vlgc": {
    "adaptationSeen": false,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "Rocher",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": true
  },
  "mvqhhk4yc0spi": {},
  "mvqhm7us4djd9": {
    "adaptationSeen": false,
    "enLC": false,
    "formatLu": "Numérique",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "relecture": false,
    "servicePresse": false
  },
  "mvqhs4voqtjvd": {
    "adaptationSeen": false,
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté neuf",
    "relecture": false,
    "servicePresse": false
  },
  "mvqhvezcbw03p": {},
  "mvqhzoljr3cam": {},
  "mvqi2fflb1hf9": {},
  "mvqi7ams4670n": {
    "adaptationSeen": false,
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "L'Archipel",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": true
  },
  "mvqiaxgs9navm": {
    "adaptationSeen": false,
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "L'Archipel",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": true
  },
  "mvqn2pbfdhkqu": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "the",
    "dateDebut": "2026-10-27",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Contemplative",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 4,
      "fin": 2,
      "intrigue": 2,
      "originalite": 3,
      "personnages": 2,
      "rythme": 2
    }
  },
  "mvz1yq71c43nl": {
    "adaptationSeen": false,
    "dateDebut": "2026-11-01",
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mw0kad0ykcdfs": {},
  "mw0kcv1ib0a6i": {},
  "mw0kf3e9q9nxf": {},
  "mw0kh5ywildep": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mw0kj37u2imka": {},
  "mw0kkilmw9wee": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mw0ko59njp1lu": {},
  "mw0kr9gk92t3g": {
    "adaptationSeen": false,
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté d'occasion",
    "relecture": false,
    "servicePresse": false
  },
  "mw0ksyxlhit41": {
    "adaptationSeen": false,
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté d'occasion",
    "relecture": false,
    "servicePresse": false
  },
  "mw0kuuj60vy1e": {},
  "mw0mm9ndx2fux": {},
  "mw0mq100kal8i": {},
  "mw0mridp3ja1m": {},
  "mw0mu2arc6qgj": {},
  "mw0mwcaz0dwz8": {},
  "mw25zalk8ush6": {},
  "mw260t0s4bfqr": {
    "adaptationSeen": false,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté d'occasion",
    "relecture": false,
    "servicePresse": false
  },
  "mw263fuugtnyl": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mw267zft5lr5g": {},
  "mw26aank2x68t": {},
  "mw2ft8ptif0oe": {},
  "mw2fvlhrqtmpd": {
    "adaptationSeen": false,
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "Gros Caillou",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": true
  },
  "mw2fx802e4bn6": {},
  "mw2fzlfkc4vra": {
    "adaptationSeen": false,
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "L'Archipel",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": true
  },
  "mw2g23yguafyd": {},
  "mw661laoou35e": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "cafe",
    "dateDebut": "2026-11-05",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false
  },
  "mw92jxr0nlkej": {
    "adaptationSeen": false,
    "dateDebut": "2026-11-08",
    "enLC": false,
    "formatLu": "Numérique",
    "luEnUnJour": true,
    "nuitBlanche": false,
    "origine": "Ebook",
    "relecture": false,
    "servicePresse": false
  },
  "mw92t6i5nvzih": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mw92uzkmi5msq": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mw92wn8zg9yss": {},
  "mw92ylp3drq0y": {},
  "mw93140vsuo82": {},
  "mw934090g1j9i": {},
  "mw935epji9l9o": {
    "adaptationSeen": false,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "L'Archipel",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": true
  },
  "mw9377gho05x1": {},
  "mw93camoqw6vs": {},
  "mw93dek2ilx28": {
    "adaptationSeen": false,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "Rocher",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": true
  },
  "mw93ga0epvi4k": {
    "adaptationSeen": false,
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Numérique",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "relecture": false,
    "servicePresse": false
  },
  "mw93imc1zduy0": {},
  "mw93msn1zok65": {},
  "mw93pm1vb2k9d": {},
  "mw93rt9ap2dkz": {},
  "mw93tcipenq57": {},
  "mw93yu5pf9ck6": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mw9431dl0xb4v": {},
  "mw945hhsn2tv9": {},
  "mw94bw4mvl2lc": {},
  "mw94hcezju42d": {},
  "mw94k4h7vi6y6": {},
  "mw94mj7dbdi5k": {
    "adaptationSeen": false,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "L'archipel",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": true
  },
  "mw94od3rn855g": {},
  "mw94pqz2weadx": {},
  "mw94saitvwtww": {},
  "mw94uo1v0bz2g": {},
  "mw950wk3obyg4": {},
  "mw953nap28y1g": {},
  "mw955vy8ur6k0": {},
  "mw99svqykr6xq": {},
  "mw99u6qi484zk": {
    "adaptationSeen": false,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "L'Archipel",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": true
  },
  "mw99vz1m005f0": {},
  "mw99y8wi3qh5b": {
    "adaptationSeen": false,
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "L'Archipel",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": true
  },
  "mw9a01wlx7piu": {},
  "mw9a2apwg9z9g": {
    "adaptationSeen": false,
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté neuf",
    "relecture": false,
    "servicePresse": false
  },
  "mw9a4yoynlyc7": {},
  "mw9a6zn3xet3x": {
    "adaptationSeen": false,
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "L'Archipel",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": true
  },
  "mw9a9sq6ugarw": {},
  "mw9abv46njm5c": {},
  "mw9aekmo3n392": {},
  "mw9aiq9y224hf": {},
  "mw9akegrev3r2": {},
  "mw9amqk9zzdb7": {},
  "mw9aoiahqzs48": {},
  "mw9aru1e1woh6": {},
  "mw9atq8vhbw61": {},
  "mw9awq4x2anfy": {},
  "mw9aza55si93c": {},
  "mw9b1ekcl8qyv": {},
  "mw9b3bi80se25": {},
  "mw9b4vr1jhb8k": {
    "adaptationSeen": false,
    "enLC": false,
    "formatLu": "Numérique",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "relecture": false,
    "servicePresse": false
  },
  "mw9b9q1r213qr": {
    "adaptationSeen": false,
    "enLC": false,
    "formatLu": "Numérique",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "relecture": false,
    "servicePresse": false
  },
  "mw9bbv62qravp": {},
  "mw9be6moh7i64": {
    "adaptationSeen": false,
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "L'Archipel",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": true
  },
  "mw9bfco4f0tum": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mw9bi21ntr0zn": {
    "adaptationSeen": false,
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "L'Archipel",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": true
  },
  "mw9bk81f2gn0w": {
    "adaptationSeen": false,
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté d'occasion",
    "relecture": false,
    "servicePresse": false
  },
  "mw9bnbq3aa2o8": {
    "adaptationSeen": false,
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté d'occasion",
    "relecture": false,
    "servicePresse": false
  },
  "mw9bq3k48oah1": {
    "adaptationSeen": false,
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "L'Archipel",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": true
  },
  "mw9br9wg45mki": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mw9bwsw6xm5ty": {},
  "mw9bzv3wtkfcd": {},
  "mwdd3jsfi3lvk": {
    "adaptationSeen": false,
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Salon du livre",
    "relecture": false,
    "servicePresse": false
  },
  "mwdd55qki3ego": {
    "adaptationSeen": false,
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté d'occasion",
    "relecture": false,
    "servicePresse": false
  },
  "mwdd6vwglho7k": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mwdd8s1v16b4k": {},
  "mwddb2q6e8vvg": {
    "adaptationSeen": false,
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté d'occasion",
    "relecture": false,
    "servicePresse": false
  },
  "mwddcsjfposp3": {},
  "mwddef5qm54vr": {
    "adaptationSeen": false,
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté d'occasion",
    "relecture": false,
    "servicePresse": false
  },
  "mwddgel4qr6uq": {
    "adaptationSeen": false,
    "editionIndex": 1,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mwddicipz7ae1": {},
  "mwddk2vv9j17r": {},
  "mwddoavr3xnqi": {},
  "mwddq0zu0nchu": {},
  "mwddr9o21up3q": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mwddsrzwt7cvs": {
    "adaptationSeen": false,
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Salon du livre",
    "relecture": false,
    "servicePresse": false
  },
  "mwddufb5od2ga": {},
  "mwddxeectkyau": {},
  "mwde007a3j6l2": {},
  "mwde1wvdhmgs3": {},
  "mwde4dtk0p3jh": {},
  "mwde9di0neg8a": {
    "adaptationSeen": false,
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté neuf",
    "relecture": false,
    "servicePresse": false
  },
  "mwdebac2stoa2": {
    "adaptationSeen": false,
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté neuf",
    "relecture": false,
    "servicePresse": false
  },
  "mwdee3amk5rab": {},
  "mwdej5uf1k2c7": {
    "adaptationSeen": false,
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté d'occasion",
    "relecture": false,
    "servicePresse": false
  },
  "mwden867qp368": {
    "adaptationSeen": false,
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté neuf",
    "relecture": false,
    "servicePresse": false
  },
  "mwdeqexfjsrq8": {
    "adaptationSeen": false,
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Salon du livre",
    "relecture": false,
    "servicePresse": false
  },
  "mwdet2cdiv9fv": {},
  "mwdeviiecnfc8": {
    "adaptationSeen": false,
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté neuf",
    "relecture": false,
    "servicePresse": false
  },
  "mwdey1s822l89": {
    "adaptationSeen": false,
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté neuf",
    "relecture": false,
    "servicePresse": false
  },
  "mwdf1751bb5z1": {
    "adaptationSeen": false,
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté d'occasion",
    "relecture": false,
    "servicePresse": false
  },
  "mwdf4r5rvk6ok": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mwdf8wqrdraet": {
    "adaptationSeen": false,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "L'Archipel",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": true
  },
  "mwdfcqdamrndg": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mwdfgjim748tl": {},
  "mwdfkfk3i0wnq": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mwdfnq02g3kc8": {
    "adaptationSeen": false,
    "editionIndex": 1,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mwdfsic2dd8ug": {
    "adaptationSeen": false,
    "editionIndex": 0,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mwdfwu1boltep": {},
  "mwdg06g42hpxd": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mwdg2kxfy1p06": {
    "adaptationSeen": false,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "L'Archipel",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": true
  },
  "mwdg7k6ja4lyv": {
    "adaptationSeen": false,
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté neuf",
    "relecture": false,
    "servicePresse": false
  },
  "mwdg9xpaqzorx": {
    "adaptationSeen": false,
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Salon du livre",
    "relecture": false,
    "servicePresse": false
  },
  "mwdgc6froe7ut": {
    "adaptationSeen": false,
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté neuf",
    "relecture": false,
    "servicePresse": false
  },
  "mwdh59an2xvqx": {
    "adaptationSeen": false,
    "enLC": false,
    "formatLu": "Numérique",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "relecture": false,
    "servicePresse": false
  },
  "mwdh7hmxm5fjs": {
    "adaptationSeen": false,
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Papier",
    "giftFrom": "Hugo Thriller",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": false
  },
  "mwhwix4onv9p9": {
    "adaptationSeen": false,
    "dateDebut": "2026-11-15",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "relecture": false,
    "servicePresse": false
  },
  "mwrmhud2ayaup": {
    "adaptationSeen": false,
    "dateDebut": "2026-11-21",
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mwxcg2v3pzch0": {
    "adaptationSeen": false,
    "dateDebut": "2026-11-25",
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mxdart70e4co2": {},
  "mxdau4jhkl8lp": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "dateDebut": "2026-12-06",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": true,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false,
    "subRatings": {
      "ecriture": 3,
      "fin": 2,
      "intrigue": 4,
      "originalite": 4,
      "personnages": 3,
      "rythme": 3
    }
  },
  "mxdb1cxqdgshn": {},
  "mxdb5a7hwjpqb": {},
  "mxdb68y97dso4": {},
  "mxdb92kcm3utr": {},
  "mxdbbndh4rg04": {},
  "mxdbiwon45ztc": {},
  "mxdbnczcqo598": {},
  "mxdbovhgp0s0a": {},
  "mxdbqrn9v1t5s": {},
  "mxdbsps927hj5": {},
  "mxdbwfxo8myhd": {},
  "mxdc2dtndg4s9": {},
  "mxdc5ib9m8ur4": {},
  "mxdc9k196qb4t": {},
  "mxdcc7reyvg6t": {},
  "mxdcfd5omp1ra": {},
  "mxdci3g8q5bus": {},
  "mxhnrd11rfp0c": {
    "adaptationSeen": false,
    "dateDebut": "2026-12-10",
    "enLC": false,
    "formatLu": "Numérique",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "relecture": false,
    "servicePresse": false
  },
  "mxk6lvtbaek6p": {
    "adaptationSeen": false,
    "dateDebut": "2026-12-12",
    "editionIndex": 1,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté neuf",
    "relecture": false,
    "servicePresse": false
  },
  "mxoioi0bcywys": {
    "adaptationSeen": false,
    "dateDebut": "2026-12-15",
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mxyi28t8tx6dx": {},
  "mxyi4zmva1o3x": {},
  "mxyi6xyq0hozw": {},
  "mxyib2sjhndpw": {},
  "mxyid18ow3ufx": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-12-25",
    "editionIndex": 0,
    "enLC": false,
    "formatLu": "Numérique",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false
  },
  "mxyiev6pcp4e0": {},
  "my7918zlrww56": {},
  "my8yj50lp16zm": {
    "adaptationSeen": false,
    "dateDebut": "2026-12-28",
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  }
};

export const READING_POSTS: ReadingPost[] = [
  {
    "createdAt": 1786611326418,
    "emotions": [],
    "id": "msra968if5h83",
    "text": "Avis aux auteurs auto-édités, si vous souhaitez partager les informations sur votre roman, merci de me contacter à leblogdecahierlecture@gmail.com. Vous recevrez un formulaire à compléter et j'ajouterai vos romans à la vitrine !",
    "type": "texte"
  },
  {
    "bookId": "msoimq60j1hue",
    "createdAt": 1786623338560,
    "emotions": [],
    "id": "msrhemv4mpes5",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoimq60j1hue",
    "createdAt": 1786623526194,
    "emotions": [],
    "id": "msrhinn6demth",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoio1kswuv08",
    "createdAt": 1786623597171,
    "emotions": [],
    "id": "msrhk6ernfacz",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoiqvvmjciq7",
    "createdAt": 1786624259241,
    "emotions": [],
    "id": "msrhyd9lsvw5n",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoe4g2978p36",
    "createdAt": 1786696097034,
    "emotions": [],
    "id": "mssoq3nuwrtk1",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoe4g2978p36",
    "createdAt": 1786953431497,
    "emotions": [],
    "id": "mswxxo7dl6s1m",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mswxzoe83dbry",
    "createdAt": 1786953549065,
    "emotions": [],
    "id": "mswy06x5d9owf",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mswxzoe83dbry",
    "createdAt": 1786964831038,
    "emotions": [],
    "id": "msx4q05a7p2xf",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msx6m72x5b2qg",
    "createdAt": 1786969193124,
    "emotions": [],
    "id": "msx7bhycs9p8y",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msx6obsj3lv9q",
    "createdAt": 1786969200820,
    "emotions": [],
    "id": "msx7bnw4goqs5",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msx6qoiitl2jm",
    "createdAt": 1786969214287,
    "emotions": [],
    "id": "msx7bya778h5x",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msx6ttaqkahfi",
    "createdAt": 1786969225307,
    "emotions": [],
    "id": "msx7c6sby877a",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt1arnrs1mjdz",
    "createdAt": 1786969231947,
    "emotions": [],
    "id": "msx7cbwredee7",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msx70tzcrcjji",
    "createdAt": 1786969239207,
    "emotions": [],
    "id": "msx7chifvupgi",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msx738xp7juke",
    "createdAt": 1786969244274,
    "emotions": [],
    "id": "msx7clf6of5ya",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msx75362sjxgv",
    "createdAt": 1786969250495,
    "emotions": [],
    "id": "msx7cq7z5wklm",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mswxzoe83dbry",
    "createdAt": 1786992204901,
    "emotions": [],
    "id": "msxl0pyd3wc3g",
    "text": "Abandon car je n'accroche pas à l'écriture, qui fait trop penser à un conte",
    "type": "lecture"
  },
  {
    "bookId": "msok6li7qy856",
    "createdAt": 1786992225109,
    "emotions": [],
    "id": "msxl15jpe2k2q",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msok6li7qy856",
    "createdAt": 1787040247343,
    "emotions": [],
    "id": "msydmfqn8b8fw",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoitpfdrl5bo",
    "createdAt": 1787054124578,
    "emotions": [],
    "id": "msylvvhe50ez2",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoitpfdrl5bo",
    "createdAt": 1787054396318,
    "emotions": [],
    "id": "msym1p5q4tynq",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoknrkqwdj2j",
    "createdAt": 1787054479619,
    "emotions": [],
    "id": "msym3hfmt5x8f",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoknrkqwdj2j",
    "createdAt": 1787054608138,
    "emotions": [
      "Choqué",
      "Révolté"
    ],
    "id": "msym68lmt8e1h",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msq1u5470o8n4",
    "createdAt": 1787054707839,
    "emotions": [],
    "id": "msym8dj3w1svl",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msq1u5470o8n4",
    "createdAt": 1787054889557,
    "emotions": [
      "Surpris",
      "Révolté"
    ],
    "id": "msymc9qtak42d",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msd72zexxdmtn",
    "createdAt": 1787056280446,
    "emotions": [],
    "id": "msyn62ymkvw9r",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msd72zexxdmtn",
    "createdAt": 1787056386572,
    "emotions": [
      "Ému"
    ],
    "id": "msyn8cuk7nx65",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msq1nuv6ef024",
    "createdAt": 1787056783491,
    "emotions": [],
    "id": "msyngv43g0q9e",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msq1nuv6ef024",
    "createdAt": 1787057021856,
    "emotions": [
      "Ennuyé",
      "Déçu"
    ],
    "id": "msynlz1c4yh3b",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msd72zexxdmtn",
    "createdAt": 1787057033868,
    "emotions": [
      "Ému"
    ],
    "id": "msynm8b0kcjia",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msq1dnduazcym",
    "createdAt": 1787057096023,
    "emotions": [],
    "id": "msynnk9j17zro",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msq1dnduazcym",
    "createdAt": 1787057256269,
    "emotions": [],
    "id": "msynqzwtikykm",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msok6li7qy856",
    "createdAt": 1787126868800,
    "emotions": [],
    "id": "mszt71a8ifl3l",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msztx6fdg6jnh",
    "createdAt": 1787128567045,
    "emotions": [],
    "id": "mszu7fnpxh935",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoiw9djyo5go",
    "createdAt": 1787128710814,
    "emotions": [],
    "id": "mszuailasm0fp",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoiw9djyo5go",
    "createdAt": 1787128920739,
    "emotions": [],
    "id": "mszuf0kj4rmqr",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msokpmj3pst80",
    "createdAt": 1787128987203,
    "emotions": [],
    "id": "mszugfureo5zw",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msokpmj3pst80",
    "createdAt": 1787129133389,
    "emotions": [],
    "id": "mszujknh420x2",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msokrpmqd6bpa",
    "createdAt": 1787129199631,
    "emotions": [],
    "id": "mszukzrjomux3",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msokrpmqd6bpa",
    "createdAt": 1787129363651,
    "emotions": [],
    "id": "mszuoibniudtp",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoktz6bj21ax",
    "createdAt": 1787129428159,
    "emotions": [],
    "id": "mszupw3jxn3va",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoktz6bj21ax",
    "createdAt": 1787129551729,
    "emotions": [],
    "id": "mszusjg1cc4sz",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msokw74jg42nf",
    "createdAt": 1787129642128,
    "emotions": [],
    "id": "mszuuh747ltdm",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msokw74jg42nf",
    "createdAt": 1787129750565,
    "emotions": [],
    "id": "mszuwsv9llmz6",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mspv5twt9oxy8",
    "createdAt": 1787138096514,
    "emotions": [],
    "id": "mszzvon635et2",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msolxuvp7cgxw",
    "createdAt": 1787138231869,
    "emotions": [],
    "id": "mszzyl30jlqb6",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msolxuvp7cgxw",
    "createdAt": 1787138572248,
    "emotions": [],
    "id": "mt005vq0mz1nf",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msolv14v7uux5",
    "createdAt": 1787138697837,
    "emotions": [],
    "id": "mt008kmlqhaz7",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msolv14v7uux5",
    "createdAt": 1787138825343,
    "emotions": [],
    "id": "mt00bb0frtioj",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoldqc54fog5",
    "createdAt": 1787141173466,
    "emotions": [],
    "id": "mt01pmu2br5eo",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoldqc54fog5",
    "createdAt": 1787141282425,
    "emotions": [],
    "id": "mt01rywpugtni",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msq129nb3ru8y",
    "createdAt": 1787141407400,
    "emotions": [],
    "id": "mt01unc8jz6kx",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msq129nb3ru8y",
    "createdAt": 1787141556401,
    "emotions": [],
    "id": "mt01xub5tt3ji",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msq19naammd2x",
    "createdAt": 1787141627735,
    "emotions": [],
    "id": "mt01zdcnnudsr",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msq19naammd2x",
    "createdAt": 1787141793413,
    "emotions": [],
    "id": "mt022x6tjrmgv",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msolsm9tnix1w",
    "createdAt": 1787142042636,
    "emotions": [],
    "id": "mt0289hofsn07",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msolsm9tnix1w",
    "createdAt": 1787142149697,
    "emotions": [],
    "id": "mt02ak3l4m2dx",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msolpu6ndd7e9",
    "createdAt": 1787142223319,
    "emotions": [],
    "id": "mt02c4wn65dwa",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msolpu6ndd7e9",
    "createdAt": 1787142347615,
    "emotions": [],
    "id": "mt02estbslk9h",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msolo8doauwob",
    "createdAt": 1787142495908,
    "emotions": [],
    "id": "mt02hz8kytf12",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msolo8doauwob",
    "createdAt": 1787142620173,
    "emotions": [],
    "id": "mt02kn4dszomy",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoljssdzkebe",
    "createdAt": 1787142675374,
    "emotions": [],
    "id": "mt02ltpqdoal0",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoljssdzkebe",
    "createdAt": 1787142880642,
    "emotions": [],
    "id": "mt02q83mico11",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt05zplerb7nv",
    "createdAt": 1787148479498,
    "emotions": [],
    "id": "mt06287ejxa4c",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt05xn6xuu4h2",
    "createdAt": 1787148559082,
    "emotions": [],
    "id": "mt063xm2jr1q6",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt05vu1me9bbv",
    "createdAt": 1787148622861,
    "emotions": [],
    "id": "mt065atpc9j7p",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt05tqi3exm72",
    "createdAt": 1787148679850,
    "emotions": [],
    "id": "mt066ispdcanw",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt05rlwbqxdb5",
    "createdAt": 1787148764725,
    "emotions": [],
    "id": "mt068cadubui8",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt05pp52nj3in",
    "createdAt": 1787149085430,
    "emotions": [],
    "id": "mt06f7qu3h8z2",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt05npym3uhjf",
    "createdAt": 1787149148602,
    "emotions": [],
    "id": "mt06gkhmyxbqw",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt05jgujgh2o6",
    "createdAt": 1787149199008,
    "emotions": [],
    "id": "mt06hndsa3cur",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt05i6yu3uphl",
    "createdAt": 1787149277503,
    "emotions": [],
    "id": "mt06jby7q5kgq",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt05ffr60k5l3",
    "createdAt": 1787149368939,
    "emotions": [],
    "id": "mt06lai33w77h",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt05de0rbq4os",
    "createdAt": 1787149428738,
    "emotions": [],
    "id": "mt06mkn6zso14",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt05c5d4rem2j",
    "createdAt": 1787149481532,
    "emotions": [],
    "id": "mt06npdolhdcz",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt059xya3m55z",
    "createdAt": 1787149573160,
    "emotions": [],
    "id": "mt06po2wp2b8u",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt057qasqlz3b",
    "createdAt": 1787149805333,
    "emotions": [],
    "id": "mt06un85sopmu",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt05224la38ub",
    "createdAt": 1787149909717,
    "emotions": [],
    "id": "mt06wvrpes7yv",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt04zx2bwhbxu",
    "createdAt": 1787150099274,
    "emotions": [],
    "id": "mt070y167sbw1",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt04wpufc70th",
    "createdAt": 1787150168505,
    "emotions": [],
    "id": "mt072fg9wntbj",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt04rrgxanj4o",
    "createdAt": 1787150228636,
    "emotions": [],
    "id": "mt073puk6ewuq",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt04p020vfv3t",
    "createdAt": 1787150300395,
    "emotions": [],
    "id": "mt07597vh4byg",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt04khylf1aje",
    "createdAt": 1787150382409,
    "emotions": [],
    "id": "mt0770i1rprci",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt04i67z795lq",
    "createdAt": 1787150459021,
    "emotions": [],
    "id": "mt078nm5hc89t",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt04g51htij79",
    "createdAt": 1787150520126,
    "emotions": [],
    "id": "mt079yriyqhju",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt04dyv48aoyn",
    "createdAt": 1787150598807,
    "emotions": [],
    "id": "mt07bnh3p77ih",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt04cnaeyw9co",
    "createdAt": 1787150713892,
    "emotions": [],
    "id": "mt07e49wl8awa",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt03nnb1jwyam",
    "createdAt": 1787151042559,
    "emotions": [],
    "id": "mt07l5vj6izy6",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt03kiaw1kdyx",
    "createdAt": 1787151221485,
    "emotions": [],
    "id": "mt07ozxpas6cg",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt035i5vh00mm",
    "createdAt": 1787151670083,
    "emotions": [],
    "id": "mt07ym2r64tis",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt031wvbsgnqp",
    "createdAt": 1787151718964,
    "emotions": [],
    "id": "mt07znskw4ikr",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt02yocu7gkfk",
    "createdAt": 1787151787109,
    "emotions": [],
    "id": "mt0814dh1izr6",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszwu6i1197ok",
    "createdAt": 1787151855396,
    "emotions": [],
    "id": "mt082l2ccbynr",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszwrbt7kasju",
    "createdAt": 1787151913083,
    "emotions": [],
    "id": "mt083tkrsc245",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszwp97xcbkp9",
    "createdAt": 1787152064547,
    "emotions": [],
    "id": "mt0872g3q0yco",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszwnn6rziq7y",
    "createdAt": 1787152149593,
    "emotions": [],
    "id": "mt088w2hxh1rz",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszwksunq1ena",
    "createdAt": 1787152936801,
    "emotions": [],
    "id": "mt08prhdtm8fd",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszwksunq1ena",
    "createdAt": 1787152970298,
    "emotions": [],
    "id": "mt08qhbumuxd7",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszwewsgaww8n",
    "createdAt": 1787153072067,
    "emotions": [],
    "id": "mt08snuri93dm",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszwbo128sa1u",
    "createdAt": 1787153380292,
    "emotions": [],
    "id": "mt08z9oka7pv0",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszw8b7pavizr",
    "createdAt": 1787153496165,
    "emotions": [],
    "id": "mt091r39h4lna",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszw11scia6ot",
    "createdAt": 1787153643869,
    "emotions": [],
    "id": "mt094x25nekdc",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszvwjgookxob",
    "createdAt": 1787153747059,
    "emotions": [],
    "id": "mt0974oj1qhos",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszvt4h1tj1hy",
    "createdAt": 1787156293579,
    "emotions": [],
    "id": "mt0appl7427i2",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszvq6jdnrn00",
    "createdAt": 1787156362459,
    "emotions": [],
    "id": "mt0ar6qjtqwyr",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszu58yqzhgcf",
    "createdAt": 1787156404993,
    "emotions": [],
    "id": "mt0as3k1fbfse",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszu40phm7kxu",
    "createdAt": 1787156453109,
    "emotions": [],
    "id": "mt0at4olkdw7f",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszu1v4scv2gg",
    "createdAt": 1787156517790,
    "emotions": [],
    "id": "mt0auiladx3z8",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msztz9frvj1z5",
    "createdAt": 1787156595142,
    "emotions": [],
    "id": "mt0aw69yjjpuh",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msztx6fdg6jnh",
    "createdAt": 1787156622716,
    "emotions": [],
    "id": "mt0awrjw5ewpd",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msq1u5470o8n4",
    "createdAt": 1787156636645,
    "emotions": [
      "Surpris",
      "Révolté"
    ],
    "id": "mt0ax2at2ofph",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoo4stya96dw",
    "createdAt": 1787156670558,
    "emotions": [],
    "id": "mt0axsgubsg89",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msq1pj386k4m1",
    "createdAt": 1787156700439,
    "emotions": [],
    "id": "mt0ayfivf9pb8",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msq1nuv6ef024",
    "createdAt": 1787156712221,
    "emotions": [
      "Ennuyé",
      "Déçu"
    ],
    "id": "mt0ayom5cx9wl",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msq1jcisrkhpt",
    "createdAt": 1787156739983,
    "emotions": [],
    "id": "mt0aza1b06hjv",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msq1dnduazcym",
    "createdAt": 1787156750895,
    "emotions": [],
    "id": "mt0azigfm7w3j",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msq19naammd2x",
    "createdAt": 1787156773406,
    "emotions": [],
    "id": "mt0azztq73ubj",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msq129nb3ru8y",
    "createdAt": 1787156796116,
    "emotions": [],
    "id": "mt0b0hcki894s",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msq0zlysqj3u4",
    "createdAt": 1787156821911,
    "emotions": [],
    "id": "mt0b1193bjspd",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msolxuvp7cgxw",
    "createdAt": 1787156852928,
    "emotions": [],
    "id": "mt0b1p6ol29t7",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msolv14v7uux5",
    "createdAt": 1787156869789,
    "emotions": [],
    "id": "mt0b2271pzcjm",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msolsm9tnix1w",
    "createdAt": 1787156903889,
    "emotions": [],
    "id": "mt0b2si9xfoc1",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msolpu6ndd7e9",
    "createdAt": 1787156924896,
    "emotions": [],
    "id": "mt0b38psq37tg",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msolo8doauwob",
    "createdAt": 1787156951422,
    "emotions": [],
    "id": "mt0b3t6mvvxdv",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msolmincnec07",
    "createdAt": 1787157001322,
    "emotions": [],
    "id": "mt0b4voqetvi0",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoljssdzkebe",
    "createdAt": 1787157020348,
    "emotions": [],
    "id": "mt0b5ad8e31gj",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msolgst2srw8h",
    "createdAt": 1787157066358,
    "emotions": [],
    "id": "mt0b69vanx53l",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msolf8oluf8qt",
    "createdAt": 1787157119657,
    "emotions": [],
    "id": "mt0b7ezt8gbxv",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoldqc54fog5",
    "createdAt": 1787157141677,
    "emotions": [],
    "id": "mt0b7vzhk7wax",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msokw74jg42nf",
    "createdAt": 1787157159305,
    "emotions": [],
    "id": "mt0b89l5jqb0n",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoktz6bj21ax",
    "createdAt": 1787157179125,
    "emotions": [],
    "id": "mt0b8ovpylwe4",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msokrpmqd6bpa",
    "createdAt": 1787157197203,
    "emotions": [],
    "id": "mt0b92tvfzwpf",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msokpmj3pst80",
    "createdAt": 1787157216626,
    "emotions": [],
    "id": "mt0b9htemjvtb",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoknrkqwdj2j",
    "createdAt": 1787157226546,
    "emotions": [
      "Choqué",
      "Révolté"
    ],
    "id": "mt0b9pgyfa0h5",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoiw9djyo5go",
    "createdAt": 1787157242283,
    "emotions": [],
    "id": "mt0ba1m3cqjf9",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoitpfdrl5bo",
    "createdAt": 1787157250172,
    "emotions": [],
    "id": "mt0ba7p8z2xsf",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoiqvvmjciq7",
    "createdAt": 1787157257530,
    "emotions": [
      "Attaché",
      "Inspiré"
    ],
    "id": "mt0baddmjm5cx",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoio1kswuv08",
    "createdAt": 1787157271108,
    "emotions": [],
    "id": "mt0banusjp1z8",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoimq60j1hue",
    "createdAt": 1787157277087,
    "emotions": [],
    "id": "mt0basgvpc2w6",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msogolo8rjf0y",
    "createdAt": 1787157292745,
    "emotions": [],
    "id": "mt0bb4jtjjq0f",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msogg3ihmkyqv",
    "createdAt": 1787157314345,
    "emotions": [],
    "id": "mt0bbl7twp9i3",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msdagfghf4s0v",
    "createdAt": 1787157338386,
    "emotions": [],
    "id": "mt0bc3rmxs35s",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msd9zvtlh3tj3",
    "createdAt": 1787157357941,
    "emotions": [],
    "id": "mt0bciutvq7q2",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msd87007zquvc",
    "createdAt": 1787157376683,
    "emotions": [],
    "id": "mt0bcxbftqdb8",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msd7ybggzf82h",
    "createdAt": 1787157393587,
    "emotions": [],
    "id": "mt0bdaczkvl5k",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msd7simqlzya9",
    "createdAt": 1787157414636,
    "emotions": [],
    "id": "mt0bdqlo04avl",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msd72zexxdmtn",
    "createdAt": 1787157432012,
    "emotions": [
      "Ému"
    ],
    "id": "mt0be40chjzax",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoeztppw09hx",
    "createdAt": 1787157449681,
    "emotions": [],
    "id": "mt0behn52ddj0",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msd6qtmt1m9rl",
    "createdAt": 1787157464864,
    "emotions": [],
    "id": "mt0betcwm2c0p",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msd66cofhk8fq",
    "createdAt": 1787157480727,
    "emotions": [
      "Stressé",
      "Anxieux",
      "Choqué"
    ],
    "id": "mt0bf5lj5i3k0",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msd5zhjpmjk16",
    "createdAt": 1787157494811,
    "emotions": [
      "Ennuyé",
      "Anxieux"
    ],
    "id": "mt0bfggrtilfl",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msd6kwdmivlln",
    "createdAt": 1787157510831,
    "emotions": [
      "Surpris"
    ],
    "id": "mt0bfstrwppl1",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mshmunb4h86do",
    "createdAt": 1787157530124,
    "emotions": [
      "Surpris"
    ],
    "id": "mt0bg7pobbpov",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mshmy5fy8sx6p",
    "createdAt": 1787157581732,
    "emotions": [],
    "id": "mt0bhbj804va8",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msmzeew73fcnw",
    "createdAt": 1787157627138,
    "emotions": [],
    "id": "mt0biakirz4s4",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msmzgbi62lf01",
    "createdAt": 1787157660979,
    "emotions": [],
    "id": "mt0bj0oj2q80c",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoe4g2978p36",
    "createdAt": 1787157679846,
    "emotions": [],
    "id": "mt0bjf8mnn6yt",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msx6obsj3lv9q",
    "createdAt": 1787217227164,
    "emotions": [],
    "id": "mt1azq8sn4ebc",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt1adzmeeyij6",
    "createdAt": 1787217237332,
    "emotions": [],
    "id": "mt1azy38vbumr",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msx6ttaqkahfi",
    "createdAt": 1787217245135,
    "emotions": [],
    "id": "mt1b043z8r25v",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt1arnrs1mjdz",
    "createdAt": 1787217252706,
    "emotions": [],
    "id": "mt1b09yaxvxwm",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msmzgbi62lf01",
    "createdAt": 1787227258627,
    "emotions": [
      "Déçu",
      "Ennuyé"
    ],
    "id": "mt1gyqkjvp9ge",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt05zplerb7nv",
    "createdAt": 1787227680509,
    "emotions": [],
    "id": "mt1h7s3hb659u",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt05zplerb7nv",
    "createdAt": 1787227986443,
    "emotions": [],
    "id": "mt1hec5n9z0c8",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt05xn6xuu4h2",
    "createdAt": 1787228068421,
    "emotions": [],
    "id": "mt1hg3etwcewp",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt05xn6xuu4h2",
    "createdAt": 1787228448552,
    "emotions": [],
    "id": "mt1ho8q0qbe2a",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt05vu1me9bbv",
    "createdAt": 1787228525873,
    "emotions": [],
    "id": "mt1hpwdte5ntr",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt05vu1me9bbv",
    "createdAt": 1787229018004,
    "emotions": [],
    "id": "mt1i0g44okb0d",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt05tqi3exm72",
    "createdAt": 1787229142545,
    "emotions": [],
    "id": "mt1i347lytn13",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt05tqi3exm72",
    "createdAt": 1787229567149,
    "emotions": [],
    "id": "mt1ic7u5b13ji",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt05rlwbqxdb5",
    "createdAt": 1787229821072,
    "emotions": [],
    "id": "mt1ihnrjowv43",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt05rlwbqxdb5",
    "createdAt": 1787230741673,
    "emotions": [],
    "id": "mt1j1e3tj1941",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt05pp52nj3in",
    "createdAt": 1787230777413,
    "emotions": [],
    "id": "mt1j25olv0enu",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt05pp52nj3in",
    "createdAt": 1787232925593,
    "emotions": [],
    "id": "mt1kc7892r3qj",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt05npym3uhjf",
    "createdAt": 1787233187532,
    "emotions": [],
    "id": "mt1khtccuru03",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt05npym3uhjf",
    "createdAt": 1787233795686,
    "emotions": [],
    "id": "mt1kuulisbm8t",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt1mrs2rj64j9",
    "createdAt": 1787237163395,
    "emotions": [],
    "id": "mt1mv14zhtdy9",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt1my2izyooxg",
    "createdAt": 1787238531129,
    "emotions": [],
    "id": "mt1nochlr528w",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt1my2izyooxg",
    "createdAt": 1787238545056,
    "emotions": [],
    "id": "mt1non8g0x98e",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt1n3djexa2l3",
    "createdAt": 1787238690220,
    "emotions": [],
    "id": "mt1nrr8s63i2d",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt1n7ck2lhjva",
    "createdAt": 1787238881929,
    "emotions": [],
    "id": "mt1nvv61xlbz0",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt1namrtxfecy",
    "createdAt": 1787239120578,
    "emotions": [],
    "id": "mt1o0zb645uuy",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt1nh6ae8zd2q",
    "createdAt": 1787239269845,
    "emotions": [],
    "id": "mt1o46hh4xz43",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt1nk0c98o44d",
    "createdAt": 1787239347812,
    "emotions": [],
    "id": "mt1o5un8la6s4",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msok6li7qy856",
    "createdAt": 1787298392202,
    "emotions": [],
    "id": "mt2nbdl6ytw45",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msolxuvp7cgxw",
    "createdAt": 1787298480554,
    "emotions": [],
    "id": "mt2nd9reauwys",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msok6li7qy856",
    "createdAt": 1787392285483,
    "emotions": [],
    "id": "mt477u3v7fk1s",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msok6li7qy856",
    "createdAt": 1787516615148,
    "emotions": [],
    "id": "mt698nhozlyar",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msok6li7qy856",
    "createdAt": 1787561239309,
    "emotions": [],
    "id": "mt6zt3ppcwxno",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msx75362sjxgv",
    "createdAt": 1787561261928,
    "emotions": [],
    "id": "mt6ztl602vokb",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt05rlwbqxdb5",
    "createdAt": 1787561325402,
    "emotions": [],
    "id": "mt6zuy56iyg2f",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt78r5d2g305i",
    "createdAt": 1787577409238,
    "emotions": [],
    "id": "mt79foieja2x9",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt78ux1j4nvmv",
    "createdAt": 1787577477682,
    "emotions": [],
    "id": "mt79h5bmqe928",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt793tgarw66d",
    "createdAt": 1787577554029,
    "emotions": [],
    "id": "mt79is8djnazi",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt798cyty5bri",
    "createdAt": 1787577663744,
    "emotions": [],
    "id": "mt79l4w0xubqk",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt79ap54w0hba",
    "createdAt": 1787577794643,
    "emotions": [],
    "id": "mt79nxw3qba0j",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt79wh0xe5sv9",
    "createdAt": 1787579806272,
    "emotions": [],
    "id": "mt7av22oslety",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt7a0u0gvp6cp",
    "createdAt": 1787579890159,
    "emotions": [],
    "id": "mt7awusuht0hp",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt7a44t0tghk5",
    "createdAt": 1787579956318,
    "emotions": [],
    "id": "mt7ay9umc7jvs",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt7a7etui48fb",
    "createdAt": 1787580005339,
    "emotions": [],
    "id": "mt7azbob2k4oh",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt7afoifzj7zl",
    "createdAt": 1787580073628,
    "emotions": [],
    "id": "mt7b0sd8m5fun",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt7afoifzj7zl",
    "createdAt": 1787580073678,
    "emotions": [],
    "id": "mt7b0sembwrdj",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt7athdwxhy2w",
    "createdAt": 1787580121712,
    "emotions": [],
    "id": "mt7b1tgw4pnnd",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msx75362sjxgv",
    "createdAt": 1787642774898,
    "emotions": [],
    "id": "mt8ccoz6g48yi",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt71fvv8zrt3y",
    "createdAt": 1787644328844,
    "emotions": [],
    "id": "mt8da00cacmgm",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt71cwslh5tce",
    "createdAt": 1787644336715,
    "emotions": [],
    "id": "mt8da62z9muqh",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt71jisi29epg",
    "createdAt": 1787644347120,
    "emotions": [],
    "id": "mt8dae409504q",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt71mskrealg4",
    "createdAt": 1787644356095,
    "emotions": [],
    "id": "mt8dal1bsroiv",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt715aq14d12u",
    "createdAt": 1787644367180,
    "emotions": [],
    "id": "mt8datl80h4rf",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt718x0ckds0h",
    "createdAt": 1787644373915,
    "emotions": [],
    "id": "mt8daysbgohr7",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt03nnb1jwyam",
    "createdAt": 1787659792586,
    "emotions": [],
    "id": "mt8mhfwq30kry",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt03nnb1jwyam",
    "createdAt": 1787659964571,
    "emotions": [],
    "id": "mt8ml4m3oh8cl",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt03kiaw1kdyx",
    "createdAt": 1787660069282,
    "emotions": [],
    "id": "mt8mndeq2nvk9",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt035i5vh00mm",
    "createdAt": 1787660191303,
    "emotions": [],
    "id": "mt8mpzk7hqaeb",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt031wvbsgnqp",
    "createdAt": 1787660380561,
    "emotions": [],
    "id": "mt8mu1ldrtj6a",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt02yocu7gkfk",
    "createdAt": 1787660640925,
    "emotions": [],
    "id": "mt8mzmhpmbawn",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszwu6i1197ok",
    "createdAt": 1787660776969,
    "emotions": [],
    "id": "mt8n2jgptm30i",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszwrbt7kasju",
    "createdAt": 1787660913529,
    "emotions": [],
    "id": "mt8n5gu144jyu",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszwp97xcbkp9",
    "createdAt": 1787661049719,
    "emotions": [],
    "id": "mt8n8dx3stnsw",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszwnn6rziq7y",
    "createdAt": 1787661162359,
    "emotions": [],
    "id": "mt8nastyk589u",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt8q908qzxlza",
    "createdAt": 1787666182826,
    "emotions": [],
    "id": "mt8qaenev9401",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt8q6s0bqz8u3",
    "createdAt": 1787666190737,
    "emotions": [],
    "id": "mt8qakr5i9rx1",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt8q1qv8s93d4",
    "createdAt": 1787666198317,
    "emotions": [],
    "id": "mt8qaqlprf68w",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt8pz0rl1irru",
    "createdAt": 1787666205996,
    "emotions": [],
    "id": "mt8qawj0n0emq",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt8pwty8y8bj9",
    "createdAt": 1787666214689,
    "emotions": [],
    "id": "mt8qb38hdlzcc",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt1my2izyooxg",
    "createdAt": 1787666257303,
    "emotions": [],
    "id": "mt8qc047p7dek",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt1mrs2rj64j9",
    "createdAt": 1787666286656,
    "emotions": [],
    "id": "mt8qcmrkswhmg",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msx75362sjxgv",
    "createdAt": 1787669081368,
    "emotions": [],
    "id": "mt8s0j6gm4j6r",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msx75362sjxgv",
    "createdAt": 1787730748562,
    "emotions": [],
    "id": "mt9sq9w2ung5n",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt1n3djexa2l3",
    "createdAt": 1787731202282,
    "emotions": [],
    "id": "mt9szzzehf0lt",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt1n7ck2lhjva",
    "createdAt": 1787731222401,
    "emotions": [],
    "id": "mt9t0fi9oo8yc",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt1namrtxfecy",
    "createdAt": 1787731244681,
    "emotions": [],
    "id": "mt9t0wp58q01o",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt1nh6ae8zd2q",
    "createdAt": 1787731259711,
    "emotions": [],
    "id": "mt9t18an0uv5c",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt1nk0c98o44d",
    "createdAt": 1787731370008,
    "emotions": [
      "Ému"
    ],
    "id": "mt9t3legae9dm",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt7119yp4cxn5",
    "createdAt": 1787731400918,
    "emotions": [],
    "id": "mt9t49928s743",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt71s2yaowdt5",
    "createdAt": 1787731408144,
    "emotions": [],
    "id": "mt9t4ets2b5v3",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt71va2xchsh6",
    "createdAt": 1787731417457,
    "emotions": [],
    "id": "mt9t4m0hed33u",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt78r5d2g305i",
    "createdAt": 1787731455636,
    "emotions": [],
    "id": "mt9t5fh0ht45e",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszwewsgaww8n",
    "createdAt": 1787747357851,
    "emotions": [],
    "id": "mta2m9p7vmuzb",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszwewsgaww8n",
    "createdAt": 1787747497586,
    "emotions": [],
    "id": "mta2p9iq8cvzj",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszwksunq1ena",
    "createdAt": 1787747671582,
    "emotions": [],
    "id": "mta2szryonqgy",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszwbo128sa1u",
    "createdAt": 1787747697691,
    "emotions": [],
    "id": "mta2tjx7xnkes",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszwbo128sa1u",
    "createdAt": 1787747863734,
    "emotions": [],
    "id": "mta2x41i8dxa1",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszw8b7pavizr",
    "createdAt": 1787747976988,
    "emotions": [],
    "id": "mta2zjfg73ljy",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszvwjgookxob",
    "createdAt": 1787748130221,
    "emotions": [],
    "id": "mta32tnx72iqy",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszw11scia6ot",
    "createdAt": 1787748152531,
    "emotions": [],
    "id": "mta33avnqr08d",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszw11scia6ot",
    "createdAt": 1787748269238,
    "emotions": [],
    "id": "mta35sxi820fa",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszvq6jdnrn00",
    "createdAt": 1787748395143,
    "emotions": [],
    "id": "mta38i2vk3egt",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszvt4h1tj1hy",
    "createdAt": 1787748903024,
    "emotions": [],
    "id": "mta3jdyniluuu",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msr9vdl93tak0",
    "createdAt": 1787755181679,
    "emotions": [],
    "id": "mta79ylrrb2w0",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msx75362sjxgv",
    "createdAt": 1787758003865,
    "emotions": [],
    "id": "mta8yg7tbi96c",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msx6qoiitl2jm",
    "createdAt": 1787815613449,
    "emotions": [],
    "id": "mtb798211myno",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msx75362sjxgv",
    "createdAt": 1787838606647,
    "emotions": [],
    "id": "mtbky1pyfawqa",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msx6qoiitl2jm",
    "createdAt": 1787903733251,
    "emotions": [],
    "id": "mtcnpxqblsb04",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msx6qoiitl2jm",
    "createdAt": 1787903773745,
    "emotions": [],
    "id": "mtcnqsz572in6",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszu40phm7kxu",
    "createdAt": 1788006596725,
    "emotions": [],
    "id": "mtecynp1smtg2",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszu58yqzhgcf",
    "createdAt": 1788006698474,
    "emotions": [],
    "id": "mted0u7exj5xf",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msztz9frvj1z5",
    "createdAt": 1788006828942,
    "emotions": [],
    "id": "mted3mvi8eagt",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mszu1v4scv2gg",
    "createdAt": 1788006921806,
    "emotions": [],
    "id": "mted5mj2o4ke1",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msolmincnec07",
    "createdAt": 1788007028946,
    "emotions": [],
    "id": "mted7x7627ym8",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msztx6fdg6jnh",
    "createdAt": 1788007135565,
    "emotions": [],
    "id": "mteda7gtkqsb4",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msolf8oluf8qt",
    "createdAt": 1788007247656,
    "emotions": [],
    "id": "mtedclygv5lzc",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msolgst2srw8h",
    "createdAt": 1788007367131,
    "emotions": [],
    "id": "mtedf6577rpw3",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msx6qoiitl2jm",
    "createdAt": 1788014977897,
    "emotions": [],
    "id": "mtehyandyszux",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt8pz0rl1irru",
    "createdAt": 1788015011362,
    "emotions": [],
    "id": "mtehz0gy7cm8h",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt8pwty8y8bj9",
    "createdAt": 1788165777509,
    "emotions": [],
    "id": "mtgzqgdhfevxz",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt8pwty8y8bj9",
    "createdAt": 1788185967189,
    "emotions": [],
    "id": "mthbr6tx0uoot",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt8pwty8y8bj9",
    "createdAt": 1788249305368,
    "emotions": [],
    "id": "mtidgqvsuov8o",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt8pz0rl1irru",
    "createdAt": 1788249320040,
    "emotions": [],
    "id": "mtidh27c0xl5p",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt8pz0rl1irru",
    "createdAt": 1788338504685,
    "emotions": [],
    "id": "mtjukliljsl7o",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt8pwty8y8bj9",
    "createdAt": 1788338517365,
    "emotions": [],
    "id": "mtjukvatc9rsh",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt8pz0rl1irru",
    "createdAt": 1788425187743,
    "emotions": [],
    "id": "mtla6ilbfe4eu",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt8pz0rl1irru",
    "createdAt": 1788426519322,
    "emotions": [],
    "id": "mtlaz21m6s6qa",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt8pwty8y8bj9",
    "createdAt": 1788440657763,
    "emotions": [],
    "id": "mtlje3c37undb",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt8pwty8y8bj9",
    "createdAt": 1788523975521,
    "emotions": [],
    "id": "mtmwzvq92eeil",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msojak7pzwk4j",
    "createdAt": 1788527206856,
    "emotions": [],
    "id": "mtmyx51k1654c",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msojak7pzwk4j",
    "createdAt": 1788527216012,
    "emotions": [],
    "id": "mtmyxc3wxk67q",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msojak7pzwk4j",
    "createdAt": 1788730167612,
    "emotions": [],
    "id": "mtqbrakcm81bl",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msojak7pzwk4j",
    "createdAt": 1789128028581,
    "emotions": [],
    "id": "mtwwmu1xoz9pa",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mtboue0v3r8jw",
    "createdAt": 1789242012397,
    "emotions": [],
    "id": "mtyshwj1qbkrb",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mtboue0v3r8jw",
    "createdAt": 1789288546362,
    "emotions": [],
    "id": "mtzk7ad67fri8",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mtzq5j24vtikp",
    "createdAt": 1789389893768,
    "emotions": [],
    "id": "mu18jiiw63uwd",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mtzq5j24vtikp",
    "createdAt": 1789460128688,
    "emotions": [],
    "id": "mu2ecw4waqt04",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mu2efj48a7kn9",
    "createdAt": 1789460383237,
    "emotions": [],
    "id": "mu2eicjp82gvd",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mu2efj48a7kn9",
    "createdAt": 1789585299957,
    "emotions": [],
    "id": "mu4gvqwl3lqgq",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msx70tzcrcjji",
    "createdAt": 1789634369712,
    "emotions": [],
    "id": "mu5a3hdc4e1p8",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msokbj6w6jett",
    "createdAt": 1789753814791,
    "emotions": [],
    "id": "mu797ls7jefdy",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msokbj6w6jett",
    "createdAt": 1789753836528,
    "emotions": [],
    "id": "mu7982k0hp748",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msokbj6w6jett",
    "createdAt": 1789756488071,
    "emotions": [],
    "id": "mu7aswhz8ahfp",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msokbj6w6jett",
    "createdAt": 1789891829946,
    "emotions": [],
    "id": "mu9jdqyi2huej",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mub018px62qb1",
    "createdAt": 1789980291393,
    "emotions": [],
    "id": "mub01s8x5ew07",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mtbujuztlw8dg",
    "createdAt": 1790862365350,
    "emotions": [
      "Surpris",
      "Choqué"
    ],
    "id": "mupl7ova40ci0",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mub018px62qb1",
    "createdAt": 1791202104845,
    "emotions": [],
    "id": "muv7hhjh15zvz",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "muv7curjsvbja",
    "createdAt": 1791204893537,
    "emotions": [],
    "id": "muv959b5f17bb",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "muv7aft0rgmpe",
    "createdAt": 1791893262176,
    "emotions": [],
    "id": "mv6mzdy87fh0c",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "muv7curjsvbja",
    "createdAt": 1791893269870,
    "emotions": [],
    "id": "mv6mzjvyr7iiz",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "muv7fyat1c2yt",
    "createdAt": 1791893299200,
    "emotions": [],
    "id": "mv6n06iodfow4",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "muv7gxv30b12z",
    "createdAt": 1791893324809,
    "emotions": [],
    "id": "mv6n0qa1c1hzv",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "muv7jrmh83fii",
    "createdAt": 1791893358056,
    "emotions": [],
    "id": "mv6n1fxkilsuo",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mv6ndhzp2k7w8",
    "createdAt": 1791893966789,
    "emotions": [],
    "id": "mv6nehmtr1tr6",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msx70tzcrcjji",
    "createdAt": 1791893978168,
    "emotions": [],
    "id": "mv6neqew9pum7",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mv6n7o7jjnzn8",
    "createdAt": 1791902462535,
    "emotions": [
      "Ennuyé"
    ],
    "id": "mv6sgkzraqhju",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mv6ndhzp2k7w8",
    "createdAt": 1791961969277,
    "emotions": [],
    "id": "mv7rw0otj4t1j",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mv6ndhzp2k7w8",
    "createdAt": 1791986684093,
    "emotions": [],
    "id": "mv86lqrhvvlo6",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mv6ndhzp2k7w8",
    "createdAt": 1792002425649,
    "emotions": [],
    "id": "mv8fz50xs93xe",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mv6ndhzp2k7w8",
    "createdAt": 1792051494686,
    "emotions": [],
    "id": "mv996uxqnmiy8",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mv6ndhzp2k7w8",
    "createdAt": 1792082865603,
    "emotions": [],
    "id": "mv9rv8w3y91we",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvapbw0q5ue92",
    "createdAt": 1792139107215,
    "emotions": [],
    "id": "mvapcp73gschv",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "muv7jrmh83fii",
    "createdAt": 1792139126501,
    "emotions": [],
    "id": "mvapd42tyo7xj",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvfjml062cqm7",
    "createdAt": 1792431859466,
    "emotions": [],
    "id": "mvfjnea2h3skd",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvapbw0q5ue92",
    "createdAt": 1792431876454,
    "emotions": [],
    "id": "mvfjnrdyi2b6a",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvfjml062cqm7",
    "createdAt": 1792491251068,
    "emotions": [],
    "id": "mvgj0d4stvxla",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvi54b7bzd1sq",
    "createdAt": 1792588904414,
    "emotions": [],
    "id": "mvi55exqvcud8",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoldqc54fog5",
    "createdAt": 1792588946728,
    "emotions": [],
    "id": "mvi56bl4lrzsh",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msolf8oluf8qt",
    "createdAt": 1792589686629,
    "emotions": [],
    "id": "mvi5m6hxkizbq",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msmzeew73fcnw",
    "createdAt": 1792590140763,
    "emotions": [],
    "id": "mvi5vwwrlswwb",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msmzgbi62lf01",
    "createdAt": 1792590304522,
    "emotions": [
      "Déçu",
      "Ennuyé"
    ],
    "id": "mvi5zf9mxhlup",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msoe4g2978p36",
    "createdAt": 1792590509668,
    "emotions": [],
    "id": "mvi63tk4ps76t",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msok6li7qy856",
    "createdAt": 1792590703985,
    "emotions": [],
    "id": "mvi67zhtruq0z",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msx6qoiitl2jm",
    "createdAt": 1792590731899,
    "emotions": [],
    "id": "mvi68l17vrgtf",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msx6qoiitl2jm",
    "createdAt": 1792590756475,
    "emotions": [],
    "id": "mvi693zvqo46i",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt8pwty8y8bj9",
    "createdAt": 1792590976119,
    "emotions": [],
    "id": "mvi6dth3o54hr",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msojak7pzwk4j",
    "createdAt": 1792591278145,
    "emotions": [],
    "id": "mvi6kaipzxav2",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvi54b7bzd1sq",
    "createdAt": 1792610653978,
    "emotions": [],
    "id": "mvii3l0avxlth",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvi54b7bzd1sq",
    "createdAt": 1792655297237,
    "emotions": [],
    "id": "mvj8ofytnam0r",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mtboue0v3r8jw",
    "createdAt": 1792657475339,
    "emotions": [],
    "id": "mvj9z4ln4f4dd",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mtboue0v3r8jw",
    "createdAt": 1792657624474,
    "emotions": [],
    "id": "mvja2boag6g3s",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mtzq5j24vtikp",
    "createdAt": 1792657661888,
    "emotions": [],
    "id": "mvja34jks38jp",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mtzq5j24vtikp",
    "createdAt": 1792657797098,
    "emotions": [],
    "id": "mvja60ve35m5i",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mu2efj48a7kn9",
    "createdAt": 1792657845676,
    "emotions": [],
    "id": "mvja72csi0bfy",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mu2efj48a7kn9",
    "createdAt": 1792657956290,
    "emotions": [],
    "id": "mvja9fpeytfi9",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msokbj6w6jett",
    "createdAt": 1792658014390,
    "emotions": [],
    "id": "mvjaaoja5iobm",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msokbj6w6jett",
    "createdAt": 1792658136712,
    "emotions": [],
    "id": "mvjadax4qi4uc",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mub018px62qb1",
    "createdAt": 1792658216525,
    "emotions": [],
    "id": "mvjaf0i526yso",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mub018px62qb1",
    "createdAt": 1792658355878,
    "emotions": [],
    "id": "mvjai0127m9oo",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "muv7gxv30b12z",
    "createdAt": 1792658399558,
    "emotions": [],
    "id": "mvjaixqe98cat",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "muv7gxv30b12z",
    "createdAt": 1792658605136,
    "emotions": [],
    "id": "mvjanccw5fk5z",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "muv7fyat1c2yt",
    "createdAt": 1792658685864,
    "emotions": [],
    "id": "mvjap2nclbg3t",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "muv7fyat1c2yt",
    "createdAt": 1792658770001,
    "emotions": [],
    "id": "mvjaqvkhrdgcr",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "muv7aft0rgmpe",
    "createdAt": 1792658833656,
    "emotions": [],
    "id": "mvjas8ooe68hd",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "muv7aft0rgmpe",
    "createdAt": 1792658975301,
    "emotions": [],
    "id": "mvjav9z9o0l9k",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "muv7jrmh83fii",
    "createdAt": 1792659019402,
    "emotions": [],
    "id": "mvjaw80atpwpc",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "muv7jrmh83fii",
    "createdAt": 1792659140516,
    "emotions": [],
    "id": "mvjaytgkmvqic",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mv6n3yq4khemw",
    "createdAt": 1792659239451,
    "emotions": [],
    "id": "mvjb0xsrgfk0c",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mv6n3yq4khemw",
    "createdAt": 1792659340226,
    "emotions": [],
    "id": "mvjb33k2i4xkq",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mv6n57qax88vm",
    "createdAt": 1792659403409,
    "emotions": [],
    "id": "mvjb4gb5kocew",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mv6n57qax88vm",
    "createdAt": 1792659504141,
    "emotions": [],
    "id": "mvjb6m19jh8l9",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mv6ndhzp2k7w8",
    "createdAt": 1792659552590,
    "emotions": [],
    "id": "mvjb7nf2o3uan",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mv6ndhzp2k7w8",
    "createdAt": 1792659881748,
    "emotions": [],
    "id": "mvjbepec9wguu",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvapbw0q5ue92",
    "createdAt": 1792659927933,
    "emotions": [],
    "id": "mvjbfp19zy247",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvapbw0q5ue92",
    "createdAt": 1792660052634,
    "emotions": [],
    "id": "mvjbid9633vhq",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvfjml062cqm7",
    "createdAt": 1792660111582,
    "emotions": [],
    "id": "mvjbjmqmsczbo",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvfjml062cqm7",
    "createdAt": 1792660216621,
    "emotions": [],
    "id": "mvjblvsdu9gg5",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvi54b7bzd1sq",
    "createdAt": 1792660255145,
    "emotions": [],
    "id": "mvjbmpihwwrcp",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvi54b7bzd1sq",
    "createdAt": 1792660300985,
    "emotions": [],
    "id": "mvjbnovtd7z76",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvi54b7bzd1sq",
    "createdAt": 1792744986692,
    "emotions": [],
    "id": "mvkq2sskkcyxc",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvi54b7bzd1sq",
    "createdAt": 1792768167502,
    "emotions": [],
    "id": "mvl3vn7yoid3z",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvi54b7bzd1sq",
    "createdAt": 1792778084247,
    "emotions": [],
    "id": "mvl9s713lpfwi",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvm4yyvvhnrj1",
    "createdAt": 1792830507327,
    "emotions": [],
    "id": "mvm4zsxrm4pt4",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvm4yyvvhnrj1",
    "createdAt": 1792830581739,
    "emotions": [],
    "id": "mvm51ecrag97k",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvm4yyvvhnrj1",
    "createdAt": 1792919723190,
    "emotions": [],
    "id": "mvnm40c6roa0q",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvm4yyvvhnrj1",
    "createdAt": 1793020812392,
    "emotions": [],
    "id": "mvpaap9k8i49d",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvm4yyvvhnrj1",
    "createdAt": 1793045220065,
    "emotions": [],
    "id": "mvpotucheswzh",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "msx6m72x5b2qg",
    "createdAt": 1793091001150,
    "emotions": [],
    "id": "mvqg339anncd8",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvqn2pbfdhkqu",
    "createdAt": 1793102769988,
    "emotions": [],
    "id": "mvqn3c5g41bkx",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvqn2pbfdhkqu",
    "createdAt": 1793123982304,
    "emotions": [],
    "id": "mvqzpzog8cwy8",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvqn2pbfdhkqu",
    "createdAt": 1793177063602,
    "emotions": [],
    "id": "mvrvbpgyxxoq5",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvqn2pbfdhkqu",
    "createdAt": 1793207997283,
    "emotions": [],
    "id": "mvsdqq1vw2q2j",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvqn2pbfdhkqu",
    "createdAt": 1793208016391,
    "emotions": [],
    "id": "mvsdr4snifyss",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvqn2pbfdhkqu",
    "createdAt": 1793267545247,
    "emotions": [],
    "id": "mvtd71jzm7tuc",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvqn2pbfdhkqu",
    "createdAt": 1793281869760,
    "emotions": [],
    "id": "mvtlq2f4uc6yl",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvqn2pbfdhkqu",
    "createdAt": 1793350328452,
    "emotions": [],
    "id": "mvuqhdhgfud1q",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvqn2pbfdhkqu",
    "createdAt": 1793461200340,
    "emotions": [],
    "id": "mvwkhqs4cz2t8",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvqn2pbfdhkqu",
    "createdAt": 1793461235446,
    "emotions": [],
    "id": "mvwkihvajljnb",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvz1yq71c43nl",
    "createdAt": 1793611512504,
    "emotions": [],
    "id": "mvz1zge0w72md",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvqn2pbfdhkqu",
    "createdAt": 1793611528791,
    "emotions": [],
    "id": "mvz1zsyfmavjw",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvz1yq71c43nl",
    "createdAt": 1793783292076,
    "emotions": [],
    "id": "mw1w9acsaowin",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvz1yq71c43nl",
    "createdAt": 1793886119711,
    "emotions": [],
    "id": "mw3lh8nz4r3ga",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw661laoou35e",
    "createdAt": 1794041627589,
    "emotions": [],
    "id": "mw662bb97l3zm",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw661laoou35e",
    "createdAt": 1794084230573,
    "emotions": [],
    "id": "mw6vffzhtplod",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw661laoou35e",
    "createdAt": 1794148448887,
    "emotions": [],
    "id": "mw7xnv5jy6421",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvz1yq71c43nl",
    "createdAt": 1794217088082,
    "emotions": [],
    "id": "mw92j1huufgvm",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw92jxr0nlkej",
    "createdAt": 1794217159192,
    "emotions": [],
    "id": "mw92kkd4m7hf7",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt71s2yaowdt5",
    "createdAt": 1794408071601,
    "emotions": [],
    "id": "mwc88hbltsl68",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw92jxr0nlkej",
    "createdAt": 1794408092462,
    "emotions": [],
    "id": "mwc88xf2vptmf",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt71s2yaowdt5",
    "createdAt": 1794429275522,
    "emotions": [],
    "id": "mwckuyde7xvae",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw9a6zn3xet3x",
    "createdAt": 1794485445661,
    "emotions": [],
    "id": "mwdiavj0pgjh7",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwddsrzwt7cvs",
    "createdAt": 1794485535164,
    "emotions": [],
    "id": "mwdicsl82xep7",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwdgc6froe7ut",
    "createdAt": 1794485590445,
    "emotions": [],
    "id": "mwdidz8tl2yr0",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw9a2apwg9z9g",
    "createdAt": 1794485635312,
    "emotions": [],
    "id": "mwdiexv47iogy",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwdg9xpaqzorx",
    "createdAt": 1794485676666,
    "emotions": [],
    "id": "mwdiftrugnvrq",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwddr9o21up3q",
    "createdAt": 1794485733792,
    "emotions": [],
    "id": "mwdih1uohlnmd",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw99y8wi3qh5b",
    "createdAt": 1794485780051,
    "emotions": [],
    "id": "mwdii1jn494gx",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwdg7k6ja4lyv",
    "createdAt": 1794485826548,
    "emotions": [],
    "id": "mwdij1f8isc26",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw99u6qi484zk",
    "createdAt": 1794485870874,
    "emotions": [],
    "id": "mwdijzmi1lyqa",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwdg2kxfy1p06",
    "createdAt": 1794487397540,
    "emotions": [],
    "id": "mwdjgplwotjc2",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw94mj7dbdi5k",
    "createdAt": 1794487445801,
    "emotions": [],
    "id": "mwdjhquhi1xzj",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwdg06g42hpxd",
    "createdAt": 1794487500241,
    "emotions": [],
    "id": "mwdjiwupk5okl",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwdfsic2dd8ug",
    "createdAt": 1794487544869,
    "emotions": [],
    "id": "mwdjjvadugxq9",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwdfsic2dd8ug",
    "createdAt": 1794487548849,
    "emotions": [],
    "id": "mwdjjycxo8smq",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwddgel4qr6uq",
    "createdAt": 1794487590222,
    "emotions": [],
    "id": "mwdjkua6de6ar",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw93yu5pf9ck6",
    "createdAt": 1794487625990,
    "emotions": [],
    "id": "mwdjllvql2ios",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwdfkfk3i0wnq",
    "createdAt": 1794487662247,
    "emotions": [],
    "id": "mwdjmduv2avry",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwdfnq02g3kc8",
    "createdAt": 1794487704518,
    "emotions": [],
    "id": "mwdjnah2sb3yo",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw93dek2ilx28",
    "createdAt": 1794487751268,
    "emotions": [],
    "id": "mwdjoajop9c8t",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw93ga0epvi4k",
    "createdAt": 1794487796166,
    "emotions": [],
    "id": "mwdjp96un0dou",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwddef5qm54vr",
    "createdAt": 1794487842630,
    "emotions": [],
    "id": "mwdjq91ico1xn",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwddb2q6e8vvg",
    "createdAt": 1794487895740,
    "emotions": [],
    "id": "mwdjre0sb07wq",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwdfcqdamrndg",
    "createdAt": 1794487942426,
    "emotions": [],
    "id": "mwdjse1mww2k2",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw935epji9l9o",
    "createdAt": 1794487984963,
    "emotions": [],
    "id": "mwdjtav7mypi1",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwdd6vwglho7k",
    "createdAt": 1794488021982,
    "emotions": [],
    "id": "mwdju3fi56e35",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw92uzkmi5msq",
    "createdAt": 1794488057564,
    "emotions": [],
    "id": "mwdjuuvwox7nn",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw92t6i5nvzih",
    "createdAt": 1794488108566,
    "emotions": [],
    "id": "mwdjvy8mkmaiv",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw2fzlfkc4vra",
    "createdAt": 1794488162033,
    "emotions": [],
    "id": "mwdjx3htwvwkv",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw2fvlhrqtmpd",
    "createdAt": 1794488235982,
    "emotions": [],
    "id": "mwdjyojyhymtg",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwdd55qki3ego",
    "createdAt": 1794488279542,
    "emotions": [],
    "id": "mwdjzm5yt3inx",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwdd3jsfi3lvk",
    "createdAt": 1794488411978,
    "emotions": [],
    "id": "mwdk2gcq3coqy",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw263fuugtnyl",
    "createdAt": 1794488452997,
    "emotions": [],
    "id": "mwdk3c05jyysh",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwdf8wqrdraet",
    "createdAt": 1794488500269,
    "emotions": [],
    "id": "mwdk4ch94gsc7",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw260t0s4bfqr",
    "createdAt": 1794488594480,
    "emotions": [],
    "id": "mwdk6d68kyons",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwdf4r5rvk6ok",
    "createdAt": 1794488634576,
    "emotions": [],
    "id": "mwdk78402cwve",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwdf1751bb5z1",
    "createdAt": 1794488688829,
    "emotions": [],
    "id": "mwdk8dz1d42eq",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwdey1s822l89",
    "createdAt": 1794488729130,
    "emotions": [],
    "id": "mwdk992hd6h7d",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw9br9wg45mki",
    "createdAt": 1794488764236,
    "emotions": [],
    "id": "mwdka05oawi0v",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwdeviiecnfc8",
    "createdAt": 1794488801008,
    "emotions": [],
    "id": "mwdkasj40wqto",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwdeqexfjsrq8",
    "createdAt": 1794488843862,
    "emotions": [],
    "id": "mwdkbplic2ux2",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw0ksyxlhit41",
    "createdAt": 1794488880343,
    "emotions": [],
    "id": "mwdkchqvki7gc",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw9bk81f2gn0w",
    "createdAt": 1794488918629,
    "emotions": [],
    "id": "mwdkdbademcue",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwdej5uf1k2c7",
    "createdAt": 1794488952097,
    "emotions": [],
    "id": "mwdke141qp53k",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw0kr9gk92t3g",
    "createdAt": 1794488987211,
    "emotions": [],
    "id": "mwdkes7foxajp",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw9bq3k48oah1",
    "createdAt": 1794489030506,
    "emotions": [],
    "id": "mwdkfpm2aax1g",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw9bnbq3aa2o8",
    "createdAt": 1794489065913,
    "emotions": [],
    "id": "mwdkggxl9f52b",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwden867qp368",
    "createdAt": 1794489102189,
    "emotions": [],
    "id": "mwdkh8x9otace",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw9bi21ntr0zn",
    "createdAt": 1794489148881,
    "emotions": [],
    "id": "mwdki8y98zm15",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw0kkilmw9wee",
    "createdAt": 1794489185315,
    "emotions": [],
    "id": "mwdkj12bieu48",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw0kh5ywildep",
    "createdAt": 1794489216773,
    "emotions": [],
    "id": "mwdkjpc5jputv",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvqiaxgs9navm",
    "createdAt": 1794489359668,
    "emotions": [],
    "id": "mwdkmrlglmha0",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw9bfco4f0tum",
    "createdAt": 1794489396906,
    "emotions": [],
    "id": "mwdknkbuzvm2u",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvqhs4voqtjvd",
    "createdAt": 1794489510393,
    "emotions": [],
    "id": "mwdkpzw8npci0",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw9be6moh7i64",
    "createdAt": 1794489550463,
    "emotions": [],
    "id": "mwdkqutbocwfp",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvqi7ams4670n",
    "createdAt": 1794489686906,
    "emotions": [],
    "id": "mwdkts3e84jeo",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvqhm7us4djd9",
    "createdAt": 1794489726120,
    "emotions": [],
    "id": "mwdkumcojkp4l",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwdebac2stoa2",
    "createdAt": 1794489766543,
    "emotions": [],
    "id": "mwdkvhjjow3gd",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwde9di0neg8a",
    "createdAt": 1794489808067,
    "emotions": [],
    "id": "mwdkwdkzsjtj5",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw9b4vr1jhb8k",
    "createdAt": 1794489855575,
    "emotions": [],
    "id": "mwdkxe8n8h6xh",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvqhdx4u9vlgc",
    "createdAt": 1794489904402,
    "emotions": [],
    "id": "mwdkyfwymqtu4",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mw9b9q1r213qr",
    "createdAt": 1794489953467,
    "emotions": [],
    "id": "mwdkzhrvla73z",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt71s2yaowdt5",
    "createdAt": 1794509881488,
    "emotions": [],
    "id": "mwdwumc0xci7g",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt71s2yaowdt5",
    "createdAt": 1794587808676,
    "emotions": [],
    "id": "mwf78vc4k8cdi",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt71s2yaowdt5",
    "createdAt": 1794648212917,
    "emotions": [],
    "id": "mwg77jjp7j2ye",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwhwix4onv9p9",
    "createdAt": 1794751250181,
    "emotions": [],
    "id": "mwhwjzlxen46u",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwhwix4onv9p9",
    "createdAt": 1794821271439,
    "emotions": [],
    "id": "mwj28scvv07n8",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwhwix4onv9p9",
    "createdAt": 1794929390300,
    "emotions": [],
    "id": "mwkum5ek0qcao",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwhwix4onv9p9",
    "createdAt": 1795007401291,
    "emotions": [],
    "id": "mwm5272jkcv5w",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwhwix4onv9p9",
    "createdAt": 1795086508103,
    "emotions": [],
    "id": "mwng5q9zfo79q",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwhwix4onv9p9",
    "createdAt": 1795086649461,
    "emotions": [],
    "id": "mwng8rclm8dry",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwhwix4onv9p9",
    "createdAt": 1795111712556,
    "emotions": [],
    "id": "mwnv5y5oo0sgx",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwrmhud2ayaup",
    "createdAt": 1795339048974,
    "emotions": [],
    "id": "mwrmik266jhxy",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwhwix4onv9p9",
    "createdAt": 1795339067434,
    "emotions": [],
    "id": "mwrmiyaybpi32",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwrmhud2ayaup",
    "createdAt": 1795507162789,
    "emotions": [],
    "id": "mwueltid0xe0s",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwrmhud2ayaup",
    "createdAt": 1795595832610,
    "emotions": [],
    "id": "mwvvebkyci7yz",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwxcg2v3pzch0",
    "createdAt": 1795685020416,
    "emotions": [],
    "id": "mwxchxc0qy54u",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mwxcg2v3pzch0",
    "createdAt": 1796460376845,
    "emotions": [],
    "id": "mxa64i6leg9k6",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mxdau4jhkl8lp",
    "createdAt": 1796649729316,
    "emotions": [],
    "id": "mxdauzhg93vbw",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mxdau4jhkl8lp",
    "createdAt": 1796718603463,
    "emotions": [],
    "id": "mxefv7477idve",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mxdau4jhkl8lp",
    "createdAt": 1796819518470,
    "emotions": [],
    "id": "mxg3y5mursbn8",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvqn2pbfdhkqu",
    "createdAt": 1796822976559,
    "emotions": [],
    "id": "mxg609wvkwag6",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mvqn2pbfdhkqu",
    "createdAt": 1796823073221,
    "emotions": [],
    "id": "mxg62chxqc0l0",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mxdau4jhkl8lp",
    "createdAt": 1796895365589,
    "emotions": [],
    "id": "mxhd3tn953jbq",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mxdau4jhkl8lp",
    "createdAt": 1796895492331,
    "emotions": [],
    "id": "mxhd6jfvczqb1",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mxhnrd11rfp0c",
    "createdAt": 1797065716356,
    "emotions": [],
    "id": "mxk6j1504ejss",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mxdau4jhkl8lp",
    "createdAt": 1797065771977,
    "emotions": [],
    "id": "mxk6k821xprg0",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mxk6lvtbaek6p",
    "createdAt": 1797065884226,
    "emotions": [],
    "id": "mxk6mmo2wampd",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mxk6lvtbaek6p",
    "createdAt": 1797150381435,
    "emotions": [],
    "id": "mxlkxp4r7k7lg",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mxk6lvtbaek6p",
    "createdAt": 1797281532101,
    "emotions": [],
    "id": "mxnr0pmtv79jj",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mtbgya4izenuu",
    "createdAt": 1797325256948,
    "emotions": [],
    "id": "mxoh1vxwr4mtb",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mxk6lvtbaek6p",
    "createdAt": 1797426759651,
    "emotions": [],
    "id": "mxq5hfxfkn5pj",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mxoioi0bcywys",
    "createdAt": 1797426781699,
    "emotions": [],
    "id": "mxq5hwxvgwgpk",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mxoioi0bcywys",
    "createdAt": 1797451239062,
    "emotions": [],
    "id": "mxqk24d2e69gs",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mxoioi0bcywys",
    "createdAt": 1797506963042,
    "emotions": [],
    "id": "mxrh8h9e1k4ch",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt718x0ckds0h",
    "createdAt": 1797514128549,
    "emotions": [],
    "id": "mxrli27995lwq",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt718x0ckds0h",
    "createdAt": 1797540040449,
    "emotions": [],
    "id": "mxs0xfy9uno8m",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mshmunb4h86do",
    "createdAt": 1797587940725,
    "emotions": [
      "Surpris"
    ],
    "id": "mxstg41hd9nkg",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt718x0ckds0h",
    "createdAt": 1797588810698,
    "emotions": [],
    "id": "mxstyrbe4fvbl",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt718x0ckds0h",
    "createdAt": 1797593282051,
    "emotions": [],
    "id": "mxswmlfnl9pm7",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mt718x0ckds0h",
    "createdAt": 1797683083502,
    "emotions": [],
    "id": "mxue3coesnzck",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mtbpzk6w3hit2",
    "createdAt": 1797683105764,
    "emotions": [],
    "id": "mxue3tus1mek8",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mtbqmv4htwtko",
    "createdAt": 1797790406780,
    "emotions": [],
    "id": "mxw5znuktwgtk",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mtbpzk6w3hit2",
    "createdAt": 1797790415646,
    "emotions": [],
    "id": "mxw5zuou74y84",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mtbqmv4htwtko",
    "createdAt": 1797936603976,
    "emotions": [],
    "id": "mxyl16bsu8wk6",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mtbqmv4htwtko",
    "createdAt": 1798019185930,
    "emotions": [],
    "id": "mxzy76yy6evsp",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mxyid18ow3ufx",
    "createdAt": 1798282139745,
    "emotions": [],
    "id": "my4ar7flutdj4",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mxyid18ow3ufx",
    "createdAt": 1798363525097,
    "emotions": [],
    "id": "my5n7krtyc3am",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mxyid18ow3ufx",
    "createdAt": 1798393054093,
    "emotions": [],
    "id": "my64shhpcq1fh",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "mtboxbu09y0ts",
    "createdAt": 1798563953934,
    "emotions": [],
    "id": "my8yjgniw9j8f",
    "text": "",
    "type": "lecture"
  },
  {
    "bookId": "my8yj50lp16zm",
    "createdAt": 1798563981855,
    "emotions": [],
    "id": "my8yk273grnc9",
    "text": "",
    "type": "lecture"
  }
];

export const READING_OWNER_PROFILE: ReadingOwnerProfile = {
  "bio": "",
  "createdAt": 1786384588990,
  "id": "msnj9eimdl6ij",
  "isAuthor": false,
  "name": "Marine"
};

export const READING_ABANDONED_WISHES: ReadingAbandonedWish[] = [
  {
    "addedAt": 1787126903640,
    "bookId": "msr9vdl93tak0",
    "removedAt": 1787755277248
  }
];

export const READING_SOURCE: ReadingSourceMeta = {
  "abandonedStatusBooks": 6,
  "abandonedWishes": 1,
  "adaptations": 16,
  "bingoCards": 0,
  "bioAuteurExported": 0,
  "bioAuteurNonEmptySource": 0,
  "bookDetailsEntries": 534,
  "books": 642,
  "booksWithEditions": 462,
  "booksWithFrise": 1,
  "booksWithInfo": 106,
  "challenges": 0,
  "chapters": 0,
  "clubs": 0,
  "commonReads": 0,
  "dedications": 0,
  "detailedEntries": 242,
  "editionIndexBlankOmitted": 109,
  "editionIndexConverted": 133,
  "editionIndexOtherOmitted": 0,
  "editions": 924,
  "entryDetailsEntries": 622,
  "following": 0,
  "friseEntries": 2,
  "goals": 0,
  "invalidStartDates": 0,
  "libraryEntries": 622,
  "matchedLibraryEntries": 621,
  "nonEmptySubRatings": 136,
  "postBookIdsOutsideCatalog": 1,
  "posts": 497,
  "postsWithBookId": 496,
  "postsWithMusic": 0,
  "postsWithNonEmptyEmotions": 20,
  "postsWithNonEmptyText": 2,
  "postsWithPhoto": 0,
  "rawSha256": "f91edeabe7c7b64a21137081f2aefe2479099f92fa6d7f81f00fdbb234ea294b",
  "readingLogs": 0,
  "reviews": 228,
  "sagas": 188,
  "subRatingsEntries": 136,
  "subRatingsValues": 662,
  "textPosts": 1,
  "publicBooks": 636,
  "publicBookDetailsEntries": 530,
  "publicEntryDetailsEntries": 621,
  "mergedDuplicateBooks": 6,
  "mergedOwnerDuplicateEntries": 1,
  "mergedOutsideDuplicateEntries": 5
};
