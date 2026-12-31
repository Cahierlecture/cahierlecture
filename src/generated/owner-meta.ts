// Généré par tests/generate_owner_meta.py — ne pas modifier à la main.
// Métadonnées statiques de consultation ; aucun titre, résumé, nom ou texte d’avis.

export interface OwnerBookInfo {
  pays?: string[];
  nationaliteAuteur?: string;
  themes?: string[];
  prixLitteraire?: string;
  rythmeNiveau?: string;
  structure?: string[];
  traits?: string[];
  ambiance?: string;
  univers?: string[];
  lieux?: string;
  epoque?: string;
  violence?: number;
  romance?: number;
  smut?: number;
}

export interface OwnerEntryDetails {
  emotions?: string[];
  boisson?: string;
  origine?: string;
  formatLu?: string;
  dateDebut?: string;
  rythme?: string;
  reco?: string;
  ambiance?: string;
  lieuLecture?: string;
  musiqueLecture?: string;
  langue?: string;
  humeur?: string;
  discoveredBy?: string;
  luEnUnJour?: boolean;
  enLC?: boolean;
  servicePresse?: boolean;
  nuitBlanche?: boolean;
  relecture?: boolean;
  adaptationSeen?: boolean;
  editionIndex?: number;
}

export interface OwnerSourceMeta {
  rawSha256: string;
  catalogBooks: number;
  ownerLibraryEntries: number;
  personalBooks: number;
  outsideCatalogBooks: number;
  booksWithInfo: number;
  entriesWithDetails: number;
  readBooks: number;
  readWithValidDate: number;
  readDateYears: Record<string, number>;
  readWithRatingValue: number;
  readWithPositiveRating: number;
  averagePositiveRating: number | null;
  totalPagesRead: number;
  readWithEmotions: number;
  emotionAssignments: number;
  readWithDrink: number;
  readWithFormat: number;
  formatCounts: Record<string, number>;
  readWithThemes: number;
  themeAssignments: number;
  countryAssignments: number;
  countryLabels: number;
  mappedCountries: number;
  unmatchedCountryLabels: number;
  nationalityAssignments: number;
  nationalityLabels: number;
  mappedNationalities: number;
  unmatchedNationalityLabels: number;
  uniqueAuthorsRead: number;
  uniqueAuthorsWithNationality: number;
  durationPairs: number;
  negativeDurations: number;
  sameDayDurations: number;
  validDurations: number;
  averageValidDurationDays: number | null;
  invalidStartDates: number;
  booleanStats: Record<string, { present: number; true: number }>;
  ownerPosts: number;
  ownerLecturePosts: number;
  ownerTextPosts: number;
  monthlyStatsArchive: number;
  emptyCounts: Record<string, number>;
  palCurrent: number;
  palWithAddedAt: number;
  palWithRank: number;
  worldCountryPaths: number;
  publicCatalogBooks: number;
  publicPersonalBooks: number;
  publicOutsideCatalogBooks: number;
  mergedDuplicateBooks: number;
  mergedOwnerDuplicateEntries: number;
  mergedOutsideDuplicateEntries: number;
}

export const OWNER_BOOK_META: Record<string, OwnerBookInfo> = {
  "msd0su2vtqdkv": {
    "epoque": "Contemporain",
    "nationaliteAuteur": "Coréenne",
    "pays": [
      "Corée du sud"
    ],
    "prixLitteraire": "Aucun",
    "romance": 0,
    "rythmeNiveau": "Modéré",
    "smut": 0,
    "univers": [
      "house"
    ],
    "violence": 3
  },
  "msd5zhjpmjk16": {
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
    "univers": [
      "forest"
    ],
    "violence": 3
  },
  "msd66cofhk8fq": {
    "epoque": "Contemporain",
    "lieux": "Londres",
    "pays": [
      "Angleterre"
    ],
    "prixLitteraire": "Aucun",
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
  },
  "msd6kwdmivlln": {
    "ambiance": "Cosy, Saga familiale",
    "epoque": "1888",
    "lieux": "Hambourg, Cameroun",
    "nationaliteAuteur": "Allemande",
    "pays": [
      "Allemagne",
      "Cameroun"
    ],
    "prixLitteraire": "Aucun",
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
  "msd6qtmt1m9rl": {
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
  },
  "msd72zexxdmtn": {
    "prixLitteraire": "Aucun",
    "romance": 0,
    "smut": 0,
    "violence": 0
  },
  "msd7simqlzya9": {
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
  },
  "msd7ybggzf82h": {
    "ambiance": "Sombre",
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
  },
  "msd87007zquvc": {
    "ambiance": "Sombre",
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
  },
  "msd9zvtlh3tj3": {
    "ambiance": "Atmosphère contemplative, mélancolique et émouvante",
    "epoque": "Contemporain et 1900",
    "lieux": "Paris, Barcelone",
    "nationaliteAuteur": "Française",
    "pays": [
      "France",
      "Espagne"
    ],
    "prixLitteraire": "Aucun",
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
  },
  "msdagfghf4s0v": {
    "ambiance": "Intense, émouvante, immersive",
    "epoque": "De 1966 à 1985",
    "lieux": "Californie, Saïgon",
    "nationaliteAuteur": "Américaine",
    "pays": [
      "Etats-Unis",
      "Vietnam"
    ],
    "prixLitteraire": "Aucun",
    "romance": 3,
    "rythmeNiveau": "Soutenu",
    "smut": 1,
    "themes": [
      "Guerre du Vitenam"
    ],
    "traits": [
      "Héroïne forte"
    ],
    "violence": 4
  },
  "mshmunb4h86do": {
    "ambiance": "Estivale",
    "epoque": "Contemporaine",
    "lieux": "Nantucket",
    "nationaliteAuteur": "Américaine",
    "pays": [
      "Etats-Unis"
    ],
    "prixLitteraire": "Aucun",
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
  },
  "msmzeew73fcnw": {
    "ambiance": "Lumineuse",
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
    "univers": [
      "city"
    ],
    "violence": 0
  },
  "msmzgbi62lf01": {
    "ambiance": "Oppressante",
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
  },
  "msoe4g2978p36": {
    "ambiance": "Sombre",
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
  },
  "msoeztppw09hx": {
    "ambiance": "Sombre",
    "epoque": "Contemporaine",
    "lieux": "Provence",
    "nationaliteAuteur": "Français",
    "pays": [
      "France"
    ],
    "prixLitteraire": "Autre prix",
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
    "univers": [
      "house",
      "scale"
    ],
    "violence": 4
  },
  "msogg3ihmkyqv": {
    "ambiance": "Angoissante",
    "epoque": "Contemporaine",
    "lieux": "Crowmont Hospital, région du Yorkshire",
    "nationaliteAuteur": "Anglaise",
    "pays": [
      "Angleterre"
    ],
    "prixLitteraire": "Autre prix",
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
  "msogolo8rjf0y": {
    "ambiance": "Lumineuse",
    "epoque": "De 1905 à 2010",
    "lieux": "Cefalù, Palerme, La Ciotat",
    "nationaliteAuteur": "Française",
    "pays": [
      "Italie",
      "Etats-Unis",
      "France"
    ],
    "prixLitteraire": "Autre prix",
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
  },
  "msoimq60j1hue": {
    "ambiance": "Angoissante",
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
  },
  "msoio1kswuv08": {
    "ambiance": "Gothique",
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
    "univers": [
      "house"
    ],
    "violence": 3
  },
  "msoiqvvmjciq7": {
    "ambiance": "Exotique",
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
  },
  "msoitpfdrl5bo": {
    "ambiance": "Oppressante",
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
  "msoiw9djyo5go": {
    "ambiance": "Sombre",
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
    "univers": [
      "hospital"
    ],
    "violence": 4
  },
  "msojak7pzwk4j": {
    "ambiance": "Oppressante",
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
  "msok6li7qy856": {
    "ambiance": "Glaçante",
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
  },
  "msokbj6w6jett": {
    "ambiance": "Douce",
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
  },
  "msoknrkqwdj2j": {
    "ambiance": "Oppressante",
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
  "msokpmj3pst80": {
    "ambiance": "Flamboyante",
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
  },
  "msokrpmqd6bpa": {
    "ambiance": "Sombre",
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
  },
  "msoktz6bj21ax": {
    "ambiance": "Sombre",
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
  },
  "msokw74jg42nf": {
    "ambiance": "Oppressante",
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
  },
  "msoldqc54fog5": {
    "ambiance": "Sombre",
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
  },
  "msolf8oluf8qt": {
    "ambiance": "Estivale",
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
  },
  "msolgst2srw8h": {
    "ambiance": "Angoissante",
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
  },
  "msoljssdzkebe": {
    "ambiance": "Intimiste",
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
  "msolmincnec07": {
    "ambiance": "Sombre",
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
  "msolo8doauwob": {
    "ambiance": "Oppressante",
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
  },
  "msolpu6ndd7e9": {
    "ambiance": "Sombre",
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
  },
  "msolsm9tnix1w": {
    "ambiance": "Tendre",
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
  },
  "msolv14v7uux5": {
    "ambiance": "Tendre",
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
  },
  "msolxuvp7cgxw": {
    "ambiance": "Douce-amère",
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
    "univers": [
      "house",
      "city"
    ],
    "violence": 4
  },
  "msoo4stya96dw": {
    "ambiance": "Mystérieuse",
    "epoque": "1884 et 1985",
    "lieux": "New-York",
    "nationaliteAuteur": "Américaine",
    "pays": [
      "Etats-Unis"
    ],
    "prixLitteraire": "Aucun",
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
  },
  "mspv5twt9oxy8": {
    "ambiance": "Légère",
    "prixLitteraire": "Aucun",
    "romance": 0,
    "smut": 0,
    "violence": 1
  },
  "msq0zlysqj3u4": {
    "ambiance": "Intimiste",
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
  },
  "msq129nb3ru8y": {
    "ambiance": "Oppressante",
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
  },
  "msq19naammd2x": {
    "ambiance": "Sombre",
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
  "msq1dnduazcym": {
    "ambiance": "Estivale",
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
  },
  "msq1jcisrkhpt": {
    "ambiance": "Malsaine",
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
  },
  "msq1nuv6ef024": {
    "ambiance": "Cosy",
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
  },
  "msq1pj386k4m1": {
    "ambiance": "Angoissante",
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
  },
  "msq1u5470o8n4": {
    "ambiance": "Angoissante",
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
  "msr9vdl93tak0": {
    "ambiance": "Mystérieuse",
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
    "univers": [
      "castle"
    ],
    "violence": 2
  },
  "msra4650fpd24": {
    "ambiance": "Vibrante",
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
    "univers": [
      "beach"
    ],
    "violence": 1
  },
  "msx6qoiitl2jm": {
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
  "msztx6fdg6jnh": {
    "ambiance": "Angoissante",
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
  },
  "msztz9frvj1z5": {
    "ambiance": "Rurale / champêtre",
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
  "mszu1v4scv2gg": {
    "ambiance": "Sombre",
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
  },
  "mszu40phm7kxu": {
    "ambiance": "Oppressante",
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
  },
  "mszu58yqzhgcf": {
    "ambiance": "Sombre",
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
  },
  "mszvq6jdnrn00": {
    "ambiance": "Légère",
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
  },
  "mszvt4h1tj1hy": {
    "ambiance": "Sombre",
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
    "univers": [
      "city"
    ],
    "violence": 4
  },
  "mszvwjgookxob": {
    "ambiance": "Glaçante",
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
  },
  "mszw11scia6ot": {
    "ambiance": "Tendre",
    "epoque": "Des années 1930 à aujourd'hui",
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
  },
  "mszw8b7pavizr": {
    "ambiance": "Sombre",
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
  "mszwbo128sa1u": {
    "ambiance": "Estivale",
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
  },
  "mszwewsgaww8n": {
    "ambiance": "Glaçante",
    "epoque": "Contemporaine",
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
  "mszwksunq1ena": {
    "ambiance": "Tendre",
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
  },
  "mszwnn6rziq7y": {
    "ambiance": "Malsaine",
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
  },
  "mszwp97xcbkp9": {
    "ambiance": "Sombre",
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
  },
  "mszwrbt7kasju": {
    "ambiance": "Épique",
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
  },
  "mszwu6i1197ok": {
    "ambiance": "Intimiste",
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
  "mt02yocu7gkfk": {
    "ambiance": "Flamboyante",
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
  },
  "mt031wvbsgnqp": {
    "ambiance": "Oppressante",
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
  "mt035i5vh00mm": {
    "ambiance": "Sombre",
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
  },
  "mt03kiaw1kdyx": {
    "ambiance": "Poétique",
    "epoque": "Contemporaine",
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
  },
  "mt03nnb1jwyam": {
    "ambiance": "Malsaine",
    "epoque": "Contemporaine",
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
  },
  "mt05npym3uhjf": {
    "ambiance": "Sombre",
    "epoque": "Contemporaine",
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
  },
  "mt05pp52nj3in": {
    "ambiance": "Malsaine",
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
  },
  "mt05rlwbqxdb5": {
    "ambiance": "Mystérieuse",
    "epoque": "Contemporaine",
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
  },
  "mt05tqi3exm72": {
    "ambiance": "Oppressante",
    "epoque": "Contemporaine",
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
  },
  "mt05vu1me9bbv": {
    "ambiance": "Oppressante",
    "epoque": "Contemporaine",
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
    "univers": [
      "scale",
      "briefcase"
    ],
    "violence": 5
  },
  "mt05xn6xuu4h2": {
    "ambiance": "Sombre",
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
  },
  "mt05zplerb7nv": {
    "ambiance": "Mélancolique",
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
    "univers": [
      "house"
    ],
    "violence": 4
  },
  "mt1my2izyooxg": {
    "prixLitteraire": "Aucun",
    "romance": 0,
    "smut": 0,
    "violence": 0
  },
  "mt1nk0c98o44d": {
    "prixLitteraire": "Aucun",
    "romance": 0,
    "smut": 0,
    "violence": 0
  },
  "mt8pwty8y8bj9": {
    "ambiance": "Angoissante",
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
  },
  "mt8pz0rl1irru": {
    "ambiance": "Envoûtante",
    "epoque": "1895",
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
  },
  "mtboue0v3r8jw": {
    "ambiance": "Oppressante",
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
    "violence": 4
  },
  "mtzq5j24vtikp": {
    "ambiance": "Malsaine",
    "epoque": "Contemporaine",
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
  },
  "mu2efj48a7kn9": {
    "ambiance": "Glaçante",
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
  "mub018px62qb1": {
    "ambiance": "Oppressante",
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
  "muv7aft0rgmpe": {
    "ambiance": "Mystérieuse",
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
  },
  "muv7curjsvbja": {
    "ambiance": "Glaçante",
    "epoque": "Contemporain",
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
  "muv7fyat1c2yt": {
    "ambiance": "Malsaine",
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
  },
  "muv7gxv30b12z": {
    "ambiance": "Sombre",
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
  },
  "muv7jrmh83fii": {
    "ambiance": "Malsaine",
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
  },
  "mv6n3yq4khemw": {
    "ambiance": "Oppressante",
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
  },
  "mv6n57qax88vm": {
    "ambiance": "Étouffante",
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
  },
  "mv6ndhzp2k7w8": {
    "ambiance": "Flamboyante",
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
  },
  "mvapbw0q5ue92": {
    "ambiance": "Angoissante",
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
  },
  "mvfjml062cqm7": {
    "ambiance": "Tendre",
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
  },
  "mvi54b7bzd1sq": {
    "ambiance": "Angoissante",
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
  },
  "mvm4yyvvhnrj1": {
    "ambiance": "Angoissante",
    "epoque": "Contemporaine",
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
  },
  "mvqn2pbfdhkqu": {
    "ambiance": "Malsaine",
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
    "univers": [
      "house"
    ],
    "violence": 2
  },
  "mwhwix4onv9p9": {
    "ambiance": "Réconfortante",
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
  "mxdau4jhkl8lp": {
    "ambiance": "Oppressante",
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
};

export const OWNER_ENTRY_META: Record<string, OwnerEntryDetails> = {
  "msd5zhjpmjk16": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "cafe",
    "dateDebut": "2026-07-30",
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
    "servicePresse": false
  },
  "msd66cofhk8fq": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "cafe",
    "dateDebut": "2026-07-27",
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
    "servicePresse": false
  },
  "msd6kwdmivlln": {
    "adaptationSeen": false,
    "ambiance": "voyage",
    "boisson": "the",
    "dateDebut": "2026-08-03",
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
    "servicePresse": false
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
    "servicePresse": false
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
    "humeur": "Joyeuse",
    "langue": "français",
    "lieuLecture": "Chez moi",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": true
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
    "servicePresse": false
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
    "servicePresse": false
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
    "servicePresse": false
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
    "servicePresse": false
  },
  "msdagfghf4s0v": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "the",
    "dateDebut": "2026-07-09",
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "lieuLecture": "Chez moi",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": true
  },
  "mshmunb4h86do": {
    "adaptationSeen": true,
    "ambiance": "soleil",
    "boisson": "cocktail",
    "dateDebut": "2026-08-05",
    "emotions": [
      "Surpris"
    ],
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "lieuLecture": "Chez moi",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": true
  },
  "mshmy5fy8sx6p": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-08-05",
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
    "servicePresse": false
  },
  "msmzeew73fcnw": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cocktail",
    "dateDebut": "2026-08-09",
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
    "servicePresse": false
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
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "Seulement à certains lecteurs",
    "relecture": false,
    "rythme": "lent",
    "servicePresse": true
  },
  "msoe4g2978p36": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "cafe",
    "dateDebut": "2026-08-11",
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
  "msoeztppw09hx": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "cafe",
    "dateDebut": "2026-07-23",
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
    "servicePresse": false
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
    "servicePresse": false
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
    "servicePresse": false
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
    "servicePresse": false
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
    "servicePresse": false
  },
  "msoiqvvmjciq7": {
    "adaptationSeen": false,
    "ambiance": "voyage",
    "boisson": "cocktail",
    "dateDebut": "2026-06-29",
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
    "servicePresse": false
  },
  "msoitpfdrl5bo": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-06-28",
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
    "servicePresse": false
  },
  "msoiw9djyo5go": {
    "adaptationSeen": false,
    "ambiance": "nuit",
    "boisson": "chocolat",
    "dateDebut": "2026-06-25",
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
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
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
    "servicePresse": false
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
    "servicePresse": false
  },
  "msoknrkqwdj2j": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-06-23",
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
    "servicePresse": false
  },
  "msokpmj3pst80": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cocktail",
    "dateDebut": "2026-06-18",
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
  "msokrpmqd6bpa": {
    "adaptationSeen": false,
    "ambiance": "cheminee",
    "boisson": "the",
    "dateDebut": "2026-06-14",
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": true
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
    "servicePresse": false
  },
  "msokw74jg42nf": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-06-11",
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
    "servicePresse": false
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
    "servicePresse": false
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
    "servicePresse": false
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
    "servicePresse": false
  },
  "msoljssdzkebe": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "vin",
    "dateDebut": "2026-06-02",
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
    "servicePresse": false
  },
  "msolmincnec07": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-05-31",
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
    "servicePresse": false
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
    "servicePresse": false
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
    "servicePresse": false
  },
  "msolsm9tnix1w": {
    "adaptationSeen": false,
    "ambiance": "voyage",
    "boisson": "cocktail",
    "dateDebut": "2026-05-25",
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
    "servicePresse": false
  },
  "msolv14v7uux5": {
    "adaptationSeen": false,
    "ambiance": "voyage",
    "boisson": "eau",
    "dateDebut": "2026-05-24",
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": true
  },
  "msolxuvp7cgxw": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-05-20",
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
  "msoo4stya96dw": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "vin",
    "dateDebut": "2026-04-28",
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
    "servicePresse": false
  },
  "mspv5twt9oxy8": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-05-19",
    "enLC": false,
    "formatLu": "Papier",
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
    "servicePresse": false
  },
  "msq129nb3ru8y": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-05-15",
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
  "msq19naammd2x": {
    "adaptationSeen": true,
    "ambiance": "pluie",
    "boisson": "cafe",
    "dateDebut": "2026-05-11",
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
    "servicePresse": false
  },
  "msq1dnduazcym": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cocktail",
    "dateDebut": "2026-05-08",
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
    "servicePresse": false
  },
  "msq1jcisrkhpt": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "cafe",
    "dateDebut": "2026-05-06",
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
  "msq1nuv6ef024": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "dateDebut": "2026-05-03",
    "emotions": [
      "Ennuyé",
      "Déçu"
    ],
    "enLC": true,
    "formatLu": "Papier",
    "humeur": "Mélancolique",
    "langue": "français",
    "lieuLecture": "Chez moi",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": true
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
    "servicePresse": false
  },
  "msq1u5470o8n4": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-04-26",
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
    "servicePresse": false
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
    "servicePresse": false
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
    "servicePresse": false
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
    "servicePresse": false
  },
  "msztz9frvj1z5": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "the",
    "dateDebut": "2026-04-22",
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Contemplative",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": true
  },
  "mszu1v4scv2gg": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-04-20",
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
    "servicePresse": false
  },
  "mszu40phm7kxu": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-04-17",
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
    "servicePresse": false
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
    "servicePresse": false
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
    "servicePresse": false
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
    "servicePresse": false
  },
  "mszvwjgookxob": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "dateDebut": "2026-04-07",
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
    "servicePresse": false
  },
  "mszw11scia6ot": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-04-03",
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false
  },
  "mszw8b7pavizr": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-04-01",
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
    "servicePresse": false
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
    "servicePresse": false
  },
  "mszwewsgaww8n": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "chocolat",
    "dateDebut": "2026-03-27",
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
    "servicePresse": false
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
    "servicePresse": false
  },
  "mszwnn6rziq7y": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-03-21",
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
    "servicePresse": false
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
    "servicePresse": false
  },
  "mszwu6i1197ok": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cocktail",
    "dateDebut": "2026-03-11",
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
  "mt02yocu7gkfk": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cocktail",
    "dateDebut": "2026-03-08",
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
  "mt031wvbsgnqp": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-03-08",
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
    "servicePresse": false
  },
  "mt035i5vh00mm": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-03-05",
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
  "mt03kiaw1kdyx": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "soda",
    "dateDebut": "2026-03-06",
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": true
  },
  "mt03nnb1jwyam": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-03-02",
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": true
  },
  "mt04cnaeyw9co": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-02-28",
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": true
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
    "servicePresse": false
  },
  "mt04g51htij79": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-02-25",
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
    "servicePresse": false
  },
  "mt04i67z795lq": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cocktail",
    "dateDebut": "2026-02-23",
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": true
  },
  "mt04khylf1aje": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cocktail",
    "dateDebut": "2026-02-16",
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
  "mt04p020vfv3t": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-02-16",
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
    "servicePresse": false
  },
  "mt04rrgxanj4o": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-02-14",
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
    "servicePresse": false
  },
  "mt04wpufc70th": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-02-11",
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
    "servicePresse": false
  },
  "mt04zx2bwhbxu": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cocktail",
    "dateDebut": "2026-02-09",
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
  "mt05224la38ub": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "dateDebut": "2026-02-05",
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
  "mt057qasqlz3b": {
    "adaptationSeen": false,
    "ambiance": "voyage",
    "boisson": "the",
    "dateDebut": "2026-02-01",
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
  "mt059xya3m55z": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-02-02",
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": true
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
    "servicePresse": false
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
    "servicePresse": false
  },
  "mt05ffr60k5l3": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "dateDebut": "2026-01-26",
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": true
  },
  "mt05i6yu3uphl": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-01-26",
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
    "servicePresse": false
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
    "servicePresse": false
  },
  "mt05npym3uhjf": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "chocolat",
    "dateDebut": "2026-01-20",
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
    "servicePresse": false
  },
  "mt05pp52nj3in": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-01-18",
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
    "servicePresse": false
  },
  "mt05rlwbqxdb5": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "the",
    "dateDebut": "2026-01-15",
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
  "mt05tqi3exm72": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "dateDebut": "2026-01-17",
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
    "servicePresse": false
  },
  "mt05vu1me9bbv": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-01-03",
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
    "servicePresse": false
  },
  "mt05xn6xuu4h2": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-01-10",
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
  "mt05zplerb7nv": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "the",
    "dateDebut": "2026-01-05",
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
    "servicePresse": false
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
    "servicePresse": false
  },
  "mt1my2izyooxg": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": true,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": false
  },
  "mt1n3djexa2l3": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "cafe",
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
  "mt1n7ck2lhjva": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cocktail",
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
  "mt1namrtxfecy": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": true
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
    "servicePresse": false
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
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": true,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": true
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
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "lent",
    "servicePresse": true
  },
  "mt78ux1j4nvmv": {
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
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false
  },
  "mt793tgarw66d": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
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
  "mt798cyty5bri": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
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
    "servicePresse": false
  },
  "mt79wh0xe5sv9": {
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
    "rythme": "imposs",
    "servicePresse": false
  },
  "mt7a0u0gvp6cp": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": true
  },
  "mt7a44t0tghk5": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cocktail",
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
    "servicePresse": false
  },
  "mt7a7etui48fb": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cocktail",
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
    "servicePresse": false
  },
  "mt7afoifzj7zl": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "cafe",
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": true
  },
  "mt7athdwxhy2w": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Contemplative",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "lent",
    "servicePresse": true
  },
  "mt8pwty8y8bj9": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "dateDebut": "2026-08-31",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": false
  },
  "mt8pz0rl1irru": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "dateDebut": "2026-08-29",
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
    "servicePresse": false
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
  "mtbgya4izenuu": {
    "adaptationSeen": true,
    "ambiance": "pluie",
    "boisson": "the",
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
    "servicePresse": false
  },
  "mtboxbu09y0ts": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mtbpzk6w3hit2": {
    "adaptationSeen": false,
    "dateDebut": "2026-12-19",
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mtbqmv4htwtko": {
    "adaptationSeen": false,
    "dateDebut": "2026-12-20",
    "enLC": false,
    "formatLu": "Numérique",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "relecture": false,
    "servicePresse": false
  },
  "mtbujuztlw8dg": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "cafe",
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
  "mtzq5j24vtikp": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-09-13",
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "À tout le monde",
    "relecture": false,
    "rythme": "imposs",
    "servicePresse": true
  },
  "mu2efj48a7kn9": {
    "adaptationSeen": false,
    "ambiance": "nuit",
    "boisson": "vin",
    "dateDebut": "2026-09-15",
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
    "servicePresse": false
  },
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
    "servicePresse": false
  },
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
    "servicePresse": false
  },
  "muv7curjsvbja": {
    "adaptationSeen": false,
    "ambiance": "cheminee",
    "boisson": "chocolat",
    "dateDebut": "2026-09-30",
    "enLC": false,
    "formatLu": "Papier",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "Aux amateurs du genre",
    "relecture": false,
    "rythme": "moyen",
    "servicePresse": true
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
    "servicePresse": false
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
    "servicePresse": false
  },
  "muv7jrmh83fii": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-10-05",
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
    "servicePresse": false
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
    "servicePresse": false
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
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": true,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "reco": "Seulement à certains lecteurs",
    "relecture": true,
    "rythme": "lent",
    "servicePresse": true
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
    "servicePresse": false
  },
  "mvapbw0q5ue92": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-10-15",
    "enLC": false,
    "formatLu": "Numérique",
    "humeur": "Joyeuse",
    "langue": "français",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "reco": "À tout le monde",
    "relecture": false,
    "servicePresse": false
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
    "servicePresse": false
  },
  "mvi54b7bzd1sq": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "dateDebut": "2026-10-21",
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
  "mvm4yyvvhnrj1": {
    "adaptationSeen": false,
    "dateDebut": "2026-10-23",
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté neuf",
    "relecture": false,
    "servicePresse": false
  },
  "mvqhdx4u9vlgc": {
    "adaptationSeen": false,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": true
  },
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
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté neuf",
    "relecture": false,
    "servicePresse": false
  },
  "mvqi7ams4670n": {
    "adaptationSeen": false,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": true
  },
  "mvqiaxgs9navm": {
    "adaptationSeen": false,
    "enLC": false,
    "formatLu": "Papier",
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
    "servicePresse": false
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
  "mw0kh5ywildep": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mw0kkilmw9wee": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mw0kr9gk92t3g": {
    "adaptationSeen": false,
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
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté d'occasion",
    "relecture": false,
    "servicePresse": false
  },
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
  "mw2fvlhrqtmpd": {
    "adaptationSeen": false,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": true
  },
  "mw2fzlfkc4vra": {
    "adaptationSeen": false,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": true
  },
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
  "mw935epji9l9o": {
    "adaptationSeen": false,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": true
  },
  "mw93dek2ilx28": {
    "adaptationSeen": false,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": true
  },
  "mw93ga0epvi4k": {
    "adaptationSeen": false,
    "enLC": false,
    "formatLu": "Numérique",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Ebook",
    "relecture": false,
    "servicePresse": false
  },
  "mw93yu5pf9ck6": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mw94mj7dbdi5k": {
    "adaptationSeen": false,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": true
  },
  "mw99u6qi484zk": {
    "adaptationSeen": false,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": true
  },
  "mw99y8wi3qh5b": {
    "adaptationSeen": false,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": true
  },
  "mw9a2apwg9z9g": {
    "adaptationSeen": false,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté neuf",
    "relecture": false,
    "servicePresse": false
  },
  "mw9a6zn3xet3x": {
    "adaptationSeen": false,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": true
  },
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
  "mw9be6moh7i64": {
    "adaptationSeen": false,
    "enLC": false,
    "formatLu": "Papier",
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
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": true
  },
  "mw9bk81f2gn0w": {
    "adaptationSeen": false,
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
    "enLC": false,
    "formatLu": "Papier",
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
  "mwdd3jsfi3lvk": {
    "adaptationSeen": false,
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
  "mwddb2q6e8vvg": {
    "adaptationSeen": false,
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté d'occasion",
    "relecture": false,
    "servicePresse": false
  },
  "mwddef5qm54vr": {
    "adaptationSeen": false,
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
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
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
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Salon du livre",
    "relecture": false,
    "servicePresse": false
  },
  "mwde9di0neg8a": {
    "adaptationSeen": false,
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
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Acheté neuf",
    "relecture": false,
    "servicePresse": false
  },
  "mwdej5uf1k2c7": {
    "adaptationSeen": false,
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
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Salon du livre",
    "relecture": false,
    "servicePresse": false
  },
  "mwdeviiecnfc8": {
    "adaptationSeen": false,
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
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
  "mwdfsic2dd8ug": {
    "adaptationSeen": false,
    "enLC": false,
    "luEnUnJour": false,
    "nuitBlanche": false,
    "relecture": false,
    "servicePresse": false
  },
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
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": true
  },
  "mwdg7k6ja4lyv": {
    "adaptationSeen": false,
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
    "enLC": false,
    "formatLu": "Papier",
    "luEnUnJour": false,
    "nuitBlanche": false,
    "origine": "Cadeau",
    "relecture": false,
    "servicePresse": false
  },
  "mwhwix4onv9p9": {
    "adaptationSeen": false,
    "dateDebut": "2026-11-15",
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
  "mxdau4jhkl8lp": {
    "adaptationSeen": false,
    "ambiance": "pluie",
    "boisson": "the",
    "dateDebut": "2026-12-06",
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
    "servicePresse": false
  },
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
  "mxyid18ow3ufx": {
    "adaptationSeen": false,
    "ambiance": "soleil",
    "boisson": "cafe",
    "dateDebut": "2026-12-25",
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

export const OWNER_SOURCE: OwnerSourceMeta = {
  "averagePositiveRating": 3.6777,
  "averageValidDurationDays": 3.3906,
  "booksWithInfo": 106,
  "booleanStats": {
    "adaptationSeen": {
      "present": 214,
      "true": 3
    },
    "enLC": {
      "present": 214,
      "true": 25
    },
    "luEnUnJour": {
      "present": 214,
      "true": 11
    },
    "nuitBlanche": {
      "present": 214,
      "true": 0
    },
    "relecture": {
      "present": 214,
      "true": 1
    },
    "servicePresse": {
      "present": 214,
      "true": 40
    }
  },
  "catalogBooks": 642,
  "countryAssignments": 112,
  "countryLabels": 20,
  "durationPairs": 131,
  "emotionAssignments": 22,
  "emptyCounts": {
    "affinities": 0,
    "bingoCards": 0,
    "challenges": 0,
    "goals": 0,
    "palHistoryFields": 0,
    "readingLogs": 0
  },
  "entriesWithDetails": 242,
  "formatCounts": {
    "Non renseigné": 359,
    "Numérique": 100,
    "Papier": 90
  },
  "invalidStartDates": 0,
  "mappedCountries": 19,
  "mappedNationalities": 14,
  "monthlyStatsArchive": 1,
  "nationalityAssignments": 95,
  "nationalityLabels": 19,
  "negativeDurations": 3,
  "outsideCatalogBooks": 21,
  "ownerLecturePosts": 496,
  "ownerLibraryEntries": 622,
  "ownerPosts": 497,
  "ownerTextPosts": 1,
  "palCurrent": 58,
  "palWithAddedAt": 58,
  "palWithRank": 34,
  "personalBooks": 621,
  "rawSha256": "f91edeabe7c7b64a21137081f2aefe2479099f92fa6d7f81f00fdbb234ea294b",
  "readBooks": 549,
  "readDateYears": {
    "2025": 1,
    "2026": 130
  },
  "readWithDrink": 140,
  "readWithEmotions": 13,
  "readWithFormat": 190,
  "readWithPositiveRating": 197,
  "readWithRatingValue": 214,
  "readWithThemes": 94,
  "readWithValidDate": 131,
  "sameDayDurations": 6,
  "themeAssignments": 329,
  "totalPagesRead": 208967,
  "uniqueAuthorsRead": 351,
  "uniqueAuthorsWithNationality": 84,
  "unmatchedCountryLabels": 0,
  "unmatchedNationalityLabels": 1,
  "validDurations": 128,
  "worldCountryPaths": 163,
  "publicCatalogBooks": 636,
  "publicPersonalBooks": 620,
  "publicOutsideCatalogBooks": 16,
  "mergedDuplicateBooks": 6,
  "mergedOwnerDuplicateEntries": 1,
  "mergedOutsideDuplicateEntries": 5
};
