// Fichier généré par tests/generate_library_meta.py — ne pas modifier à la main.
// Métadonnées de la bibliothèque évolutive : identifiants techniques, compteurs,
// dates et statuts uniquement. Aucun titre, résumé, nom ou texte d'avis.
// Source brute : empreinte SHA-256 dans LIBRARY_SOURCE.rawSha256.

export interface LibraryBookMeta {
  inOwnerLibrary: boolean;
  addedAt?: number;
  catalogAddedAt?: number;
  dateLecture?: string;
  progress?: number;
  currentPage?: number;
  myRating?: number;
  palRank?: number;
  lastProgressUpdate?: number;
  rediscover?: boolean;
  pages?: number;
  publisher?: string;
  status?: string;
}

export interface LibraryReviewMeta {
  bookId: string;
  rating?: number;
  order?: number;
  createdAt?: number;
}

export interface LibrarySourceMeta {
  rawSha256: string;
  ownerLibraryEntries: number;
  matchedPersonalBooks: number;
  catalogBooks: number;
  outsideCatalogBooks: number;
  missingOwnerBookReferences: number;
  commonReads: number;
  clubs: number;
  following: number;
  reviews: number;
  fiveStarReviews: number;
  pagesMissing: number;
  publisherMissing: number;
  invalidDates: number;
  rawCatalogBooks: number;
  rawMatchedPersonalBooks: number;
  rawOutsideCatalogBooks: number;
  mergedDuplicateBooks: number;
  mergedOwnerDuplicateEntries: number;
  mergedOutsideDuplicateEntries: number;
}

export type LibraryMetaMap = Record<string, LibraryBookMeta>;
export type LibraryReviewMetaMap = Record<string, LibraryReviewMeta>;

export const LIBRARY_META: LibraryMetaMap = {
  "msd0su2vtqdkv": {
    "inOwnerLibrary": false,
    "catalogAddedAt": 1785748921160,
    "pages": 418,
    "publisher": "Belladone",
    "status": "unknown"
  },
  "msd5zhjpmjk16": {
    "inOwnerLibrary": true,
    "addedAt": 1786437274717,
    "catalogAddedAt": 1785757629589,
    "dateLecture": "2026-07-10",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3,
    "lastProgressUpdate": 1787157494708,
    "rediscover": false,
    "pages": 416,
    "publisher": "Sonatine",
    "status": "read"
  },
  "msd66cofhk8fq": {
    "inOwnerLibrary": true,
    "addedAt": 1786437588795,
    "catalogAddedAt": 1785757949871,
    "dateLecture": "2026-07-29",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787157480605,
    "rediscover": false,
    "pages": 380,
    "publisher": "Mera",
    "status": "read"
  },
  "msd6kwdmivlln": {
    "inOwnerLibrary": true,
    "addedAt": 1786437172849,
    "catalogAddedAt": 1785758628586,
    "dateLecture": "2026-08-04",
    "progress": 100,
    "currentPage": 0,
    "myRating": 5,
    "lastProgressUpdate": 1787157510711,
    "rediscover": false,
    "pages": 432,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "msd6qtmt1m9rl": {
    "inOwnerLibrary": true,
    "addedAt": 1786437689109,
    "catalogAddedAt": 1785758904965,
    "dateLecture": "2026-07-27",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3,
    "lastProgressUpdate": 1787157464764,
    "rediscover": false,
    "pages": 278,
    "publisher": "Maison Pop",
    "status": "read"
  },
  "msd72zexxdmtn": {
    "inOwnerLibrary": true,
    "addedAt": 1786438713102,
    "catalogAddedAt": 1785759472329,
    "dateLecture": "2026-07-24",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787157431882,
    "rediscover": false,
    "pages": 230,
    "publisher": "Librinova",
    "status": "read"
  },
  "msd7simqlzya9": {
    "inOwnerLibrary": true,
    "addedAt": 1786438783736,
    "catalogAddedAt": 1785760663634,
    "dateLecture": "2026-07-22",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1787157414521,
    "rediscover": false,
    "pages": 472,
    "publisher": "Charleston",
    "status": "read"
  },
  "msd7ybggzf82h": {
    "inOwnerLibrary": true,
    "addedAt": 1786439217388,
    "catalogAddedAt": 1785760934272,
    "dateLecture": "2026-07-19",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787157393496,
    "rediscover": false,
    "pages": 320,
    "publisher": "Les presses de la cité",
    "status": "read"
  },
  "msd87007zquvc": {
    "inOwnerLibrary": true,
    "addedAt": 1786439371574,
    "catalogAddedAt": 1785761339335,
    "dateLecture": "2026-07-16",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787157376571,
    "rediscover": false,
    "pages": 354,
    "publisher": "Hauteville",
    "status": "read"
  },
  "msd9zvtlh3tj3": {
    "inOwnerLibrary": true,
    "addedAt": 1786439419915,
    "catalogAddedAt": 1785764366553,
    "dateLecture": "2026-07-15",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3,
    "lastProgressUpdate": 1787157357838,
    "rediscover": false,
    "pages": 400,
    "publisher": "Maison Pop",
    "status": "read"
  },
  "msdagfghf4s0v": {
    "inOwnerLibrary": true,
    "addedAt": 1786439476039,
    "catalogAddedAt": 1785765138497,
    "dateLecture": "2026-07-13",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787157338286,
    "rediscover": false,
    "pages": 624,
    "publisher": "Charleston",
    "status": "read"
  },
  "mshmunb4h86do": {
    "inOwnerLibrary": true,
    "addedAt": 1786436724611,
    "catalogAddedAt": 1786027821952,
    "dateLecture": "2026-08-07",
    "progress": 100,
    "currentPage": 0,
    "myRating": 5,
    "lastProgressUpdate": 1797587940434,
    "rediscover": false,
    "pages": 416,
    "publisher": "Les Escales",
    "status": "read"
  },
  "mshmy5fy8sx6p": {
    "inOwnerLibrary": true,
    "addedAt": 1787157581620,
    "catalogAddedAt": 1786027985422,
    "dateLecture": "2026-08-09",
    "progress": 100,
    "currentPage": 0,
    "myRating": 2.5,
    "lastProgressUpdate": 1787157581620,
    "rediscover": false,
    "pages": 399,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "msmzeew73fcnw": {
    "inOwnerLibrary": true,
    "addedAt": 1786386687502,
    "catalogAddedAt": 1786351230439,
    "dateLecture": "2026-08-10",
    "progress": 100,
    "currentPage": 240,
    "myRating": 4,
    "lastProgressUpdate": 1792590140603,
    "rediscover": false,
    "pages": 240,
    "publisher": "Fleuve",
    "status": "read"
  },
  "msmzgbi62lf01": {
    "inOwnerLibrary": true,
    "addedAt": 1786435897294,
    "catalogAddedAt": 1786351319358,
    "dateLecture": "2026-08-11",
    "progress": 100,
    "currentPage": 272,
    "myRating": 2.5,
    "lastProgressUpdate": 1792590304401,
    "rediscover": false,
    "pages": 272,
    "publisher": "Seuil",
    "status": "read"
  },
  "msoe4g2978p36": {
    "inOwnerLibrary": true,
    "addedAt": 1786436498491,
    "catalogAddedAt": 1786436425809,
    "dateLecture": "2026-08-16",
    "progress": 100,
    "currentPage": 417,
    "myRating": 4,
    "lastProgressUpdate": 1792590509550,
    "rediscover": false,
    "pages": 587,
    "publisher": "Impact",
    "status": "read"
  },
  "msoeztppw09hx": {
    "inOwnerLibrary": true,
    "addedAt": 1786437969975,
    "catalogAddedAt": 1786437889837,
    "dateLecture": "2026-07-25",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787157449575,
    "rediscover": false,
    "pages": 394,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "msogg3ihmkyqv": {
    "inOwnerLibrary": true,
    "addedAt": 1786440387247,
    "catalogAddedAt": 1786440328650,
    "dateLecture": "2026-07-10",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3.5,
    "lastProgressUpdate": 1787157314242,
    "rediscover": false,
    "pages": 348,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "msogolo8rjf0y": {
    "inOwnerLibrary": true,
    "addedAt": 1786440820910,
    "catalogAddedAt": 1786440725432,
    "dateLecture": "2026-07-08",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787157292652,
    "rediscover": false,
    "pages": 352,
    "publisher": "Charleston",
    "status": "read"
  },
  "msoimq60j1hue": {
    "inOwnerLibrary": true,
    "addedAt": 1786623338351,
    "catalogAddedAt": 1786443997176,
    "dateLecture": "2026-07-05",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3,
    "lastProgressUpdate": 1787157277006,
    "rediscover": false,
    "pages": 361,
    "publisher": "City",
    "status": "read"
  },
  "msoio1kswuv08": {
    "inOwnerLibrary": true,
    "addedAt": 1786623596992,
    "catalogAddedAt": 1786444058620,
    "dateLecture": "2026-07-03",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3,
    "lastProgressUpdate": 1787157271009,
    "rediscover": false,
    "pages": 288,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "msoiqvvmjciq7": {
    "inOwnerLibrary": true,
    "addedAt": 1786624259119,
    "catalogAddedAt": 1786444191202,
    "dateLecture": "2026-07-02",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787157257431,
    "rediscover": false,
    "pages": 399,
    "publisher": "Les presses de la cité",
    "status": "read"
  },
  "msoitpfdrl5bo": {
    "inOwnerLibrary": true,
    "addedAt": 1787054124186,
    "catalogAddedAt": 1786444322810,
    "dateLecture": "2026-06-29",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787157250079,
    "rediscover": false,
    "pages": 336,
    "publisher": "Marabout",
    "status": "read"
  },
  "msoiw9djyo5go": {
    "inOwnerLibrary": true,
    "addedAt": 1787128710631,
    "catalogAddedAt": 1786444441975,
    "dateLecture": "2026-06-26",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1787157242163,
    "rediscover": false,
    "pages": 432,
    "publisher": "Belfond",
    "status": "read"
  },
  "msoiztvb8lxjt": {
    "inOwnerLibrary": true,
    "addedAt": 1786446941260,
    "catalogAddedAt": 1786444608503,
    "progress": 0,
    "currentPage": 0,
    "myRating": 0,
    "palRank": 9,
    "rediscover": false,
    "pages": 496,
    "publisher": "HarperCollins",
    "status": "pal"
  },
  "msoj398cktx4u": {
    "inOwnerLibrary": true,
    "addedAt": 1786446936873,
    "catalogAddedAt": 1786444768380,
    "progress": 0,
    "currentPage": 0,
    "myRating": 0,
    "palRank": 8,
    "rediscover": false,
    "pages": 378,
    "publisher": "La Martinière",
    "status": "pal"
  },
  "msoj896ly93ch": {
    "inOwnerLibrary": true,
    "addedAt": 1786446932789,
    "catalogAddedAt": 1786445001597,
    "progress": 0,
    "currentPage": 0,
    "myRating": 0,
    "palRank": 7,
    "rediscover": false,
    "pages": 442,
    "publisher": "Mirobole",
    "status": "pal"
  },
  "msojak7pzwk4j": {
    "inOwnerLibrary": true,
    "addedAt": 1786446925686,
    "catalogAddedAt": 1786445109205,
    "dateLecture": "2026-09-11",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "palRank": 7,
    "lastProgressUpdate": 1792591277974,
    "rediscover": false,
    "pages": 395,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "msok2pdrb3gr6": {
    "inOwnerLibrary": true,
    "addedAt": 1786446921668,
    "catalogAddedAt": 1786446422271,
    "progress": 0,
    "currentPage": 0,
    "myRating": 0,
    "palRank": 2,
    "rediscover": false,
    "pages": 366,
    "publisher": "L'Oiseau noir",
    "status": "pal"
  },
  "msok4960w939v": {
    "inOwnerLibrary": true,
    "addedAt": 1786446918299,
    "catalogAddedAt": 1786446494568,
    "progress": 0,
    "currentPage": 0,
    "myRating": 0,
    "palRank": 6,
    "rediscover": false,
    "pages": 450,
    "publisher": "L'Archipel",
    "status": "pal"
  },
  "msok6li7qy856": {
    "inOwnerLibrary": true,
    "addedAt": 1786446913821,
    "catalogAddedAt": 1786446603871,
    "dateLecture": "2026-08-22",
    "progress": 100,
    "currentPage": 401,
    "myRating": 3.5,
    "palRank": 3,
    "lastProgressUpdate": 1792590703860,
    "rediscover": false,
    "pages": 477,
    "publisher": "Actes sud",
    "status": "read"
  },
  "msok7uohr2dm2": {
    "inOwnerLibrary": true,
    "addedAt": 1786446907643,
    "catalogAddedAt": 1786446662417,
    "progress": 0,
    "currentPage": 0,
    "myRating": 0,
    "palRank": 5,
    "rediscover": false,
    "pages": 304,
    "publisher": "Charleston",
    "status": "pal"
  },
  "msokabj2mtld8": {
    "inOwnerLibrary": true,
    "addedAt": 1786446902893,
    "catalogAddedAt": 1786446777566,
    "progress": 0,
    "currentPage": 0,
    "myRating": 0,
    "palRank": 3,
    "rediscover": false,
    "pages": 600,
    "publisher": "L'Archipel",
    "status": "pal"
  },
  "msokbj6w6jett": {
    "inOwnerLibrary": true,
    "addedAt": 1786446895522,
    "catalogAddedAt": 1786446834152,
    "dateLecture": "2026-09-18",
    "progress": 100,
    "currentPage": 241,
    "myRating": 4.5,
    "palRank": 1,
    "lastProgressUpdate": 1792658136580,
    "rediscover": false,
    "pages": 415,
    "publisher": "Charleston",
    "status": "read"
  },
  "msoknrkqwdj2j": {
    "inOwnerLibrary": true,
    "addedAt": 1787054479456,
    "catalogAddedAt": 1786447404890,
    "dateLecture": "2026-06-24",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787157226449,
    "rediscover": false,
    "pages": 288,
    "publisher": "Marabout",
    "status": "read"
  },
  "msokpmj3pst80": {
    "inOwnerLibrary": true,
    "addedAt": 1787128987088,
    "catalogAddedAt": 1786447491663,
    "dateLecture": "2026-06-23",
    "progress": 100,
    "currentPage": 0,
    "myRating": 5,
    "lastProgressUpdate": 1787157216512,
    "rediscover": false,
    "pages": 363,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "msokrpmqd6bpa": {
    "inOwnerLibrary": true,
    "addedAt": 1787129199527,
    "catalogAddedAt": 1786447588994,
    "dateLecture": "2026-06-17",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1787157197091,
    "rediscover": false,
    "pages": 426,
    "publisher": "City",
    "status": "read"
  },
  "msoktz6bj21ax": {
    "inOwnerLibrary": true,
    "addedAt": 1787129428060,
    "catalogAddedAt": 1786447694675,
    "dateLecture": "2026-06-11",
    "progress": 100,
    "currentPage": 0,
    "myRating": 2.5,
    "lastProgressUpdate": 1787157179029,
    "rediscover": false,
    "pages": 416,
    "publisher": "J'ai lu",
    "status": "read"
  },
  "msokw74jg42nf": {
    "inOwnerLibrary": true,
    "addedAt": 1787129642050,
    "catalogAddedAt": 1786447798291,
    "dateLecture": "2026-06-13",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1787157159195,
    "rediscover": false,
    "pages": 413,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "msoldqc54fog5": {
    "inOwnerLibrary": true,
    "addedAt": 1787141173296,
    "catalogAddedAt": 1786448616341,
    "dateLecture": "2026-06-11",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3,
    "lastProgressUpdate": 1792588946611,
    "rediscover": false,
    "pages": 378,
    "publisher": "Belladone",
    "status": "read"
  },
  "msolf8oluf8qt": {
    "inOwnerLibrary": true,
    "addedAt": 1787157119556,
    "catalogAddedAt": 1786448686773,
    "dateLecture": "2026-06-10",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1792589686471,
    "rediscover": false,
    "pages": 416,
    "publisher": "Maison Pop",
    "status": "read"
  },
  "msolgst2srw8h": {
    "inOwnerLibrary": true,
    "addedAt": 1787157066235,
    "catalogAddedAt": 1786448759510,
    "dateLecture": "2026-06-06",
    "progress": 100,
    "currentPage": 0,
    "myRating": 2.5,
    "lastProgressUpdate": 1788007366973,
    "rediscover": false,
    "pages": 232,
    "publisher": "Styx",
    "status": "read"
  },
  "msoljssdzkebe": {
    "inOwnerLibrary": true,
    "addedAt": 1787142675267,
    "catalogAddedAt": 1786448899453,
    "dateLecture": "2026-06-05",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787157020206,
    "rediscover": false,
    "pages": 582,
    "publisher": "HarperCollins",
    "status": "read"
  },
  "msolmincnec07": {
    "inOwnerLibrary": true,
    "addedAt": 1787157001118,
    "catalogAddedAt": 1786449026280,
    "dateLecture": "2026-06-03",
    "progress": 100,
    "currentPage": 0,
    "myRating": 5,
    "lastProgressUpdate": 1788007028868,
    "rediscover": false,
    "pages": 359,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "msolo8doauwob": {
    "inOwnerLibrary": true,
    "addedAt": 1787142495682,
    "catalogAddedAt": 1786449106285,
    "dateLecture": "2026-05-30",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3,
    "lastProgressUpdate": 1787156951299,
    "rediscover": false,
    "pages": 380,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "msolpu6ndd7e9": {
    "inOwnerLibrary": true,
    "addedAt": 1787142223148,
    "catalogAddedAt": 1786449181199,
    "dateLecture": "2026-05-28",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787156924779,
    "rediscover": false,
    "pages": 432,
    "publisher": "Verso",
    "status": "read"
  },
  "msolsm9tnix1w": {
    "inOwnerLibrary": true,
    "addedAt": 1787142042434,
    "catalogAddedAt": 1786449310913,
    "dateLecture": "2026-05-26",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3,
    "lastProgressUpdate": 1787156903757,
    "rediscover": false,
    "pages": 250,
    "publisher": "Charleston",
    "status": "read"
  },
  "msolv14v7uux5": {
    "inOwnerLibrary": true,
    "addedAt": 1787138697725,
    "catalogAddedAt": 1786449423487,
    "dateLecture": "2026-05-25",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3,
    "lastProgressUpdate": 1787156869680,
    "rediscover": false,
    "pages": 347,
    "publisher": "Eyrolles",
    "status": "read"
  },
  "msolxuvp7cgxw": {
    "inOwnerLibrary": true,
    "addedAt": 1787138231733,
    "catalogAddedAt": 1786449555349,
    "dateLecture": "2026-05-23",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1787298480296,
    "rediscover": false,
    "pages": 549,
    "publisher": "Charleston",
    "status": "read"
  },
  "msoo4stya96dw": {
    "inOwnerLibrary": true,
    "addedAt": 1786453320490,
    "catalogAddedAt": 1786453238518,
    "dateLecture": "2026-05-01",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787156670443,
    "rediscover": false,
    "pages": 506,
    "publisher": "Faubourg Marigny",
    "status": "read"
  },
  "mspv5twt9oxy8": {
    "inOwnerLibrary": true,
    "addedAt": 1787138096391,
    "catalogAddedAt": 1786525510062,
    "dateLecture": "2026-05-19",
    "progress": 100,
    "currentPage": 0,
    "myRating": 0,
    "lastProgressUpdate": 1787138096390,
    "rediscover": false,
    "pages": 146,
    "publisher": "Auto-édition",
    "status": "read"
  },
  "msq0zlysqj3u4": {
    "inOwnerLibrary": true,
    "addedAt": 1786610211336,
    "catalogAddedAt": 1786535297524,
    "dateLecture": "2026-05-25",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3.5,
    "lastProgressUpdate": 1787156821816,
    "rediscover": false,
    "pages": 487,
    "publisher": "Charleston",
    "status": "read"
  },
  "msq129nb3ru8y": {
    "inOwnerLibrary": true,
    "addedAt": 1787141407076,
    "catalogAddedAt": 1786535421527,
    "dateLecture": "2026-05-16",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1787156796004,
    "rediscover": false,
    "pages": 358,
    "publisher": "City",
    "status": "read"
  },
  "msq19naammd2x": {
    "inOwnerLibrary": true,
    "addedAt": 1787141627643,
    "catalogAddedAt": 1786535765795,
    "dateLecture": "2026-05-14",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3.5,
    "lastProgressUpdate": 1787156773311,
    "rediscover": false,
    "pages": 575,
    "publisher": "Actes Sud",
    "status": "read"
  },
  "msq1dnduazcym": {
    "inOwnerLibrary": true,
    "addedAt": 1787057095931,
    "catalogAddedAt": 1786535952547,
    "dateLecture": "2026-05-10",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3,
    "lastProgressUpdate": 1787156750814,
    "rediscover": false,
    "pages": 320,
    "publisher": "JC Lattès",
    "status": "read"
  },
  "msq1jcisrkhpt": {
    "inOwnerLibrary": true,
    "addedAt": 1786609320057,
    "catalogAddedAt": 1786536218404,
    "dateLecture": "2026-05-07",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1787156739818,
    "rediscover": false,
    "pages": 352,
    "publisher": "City",
    "status": "read"
  },
  "msq1nuv6ef024": {
    "inOwnerLibrary": true,
    "addedAt": 1787056783293,
    "catalogAddedAt": 1786536428802,
    "dateLecture": "2026-05-04",
    "progress": 100,
    "currentPage": 0,
    "myRating": 2,
    "lastProgressUpdate": 1787156712113,
    "rediscover": false,
    "pages": 384,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "msq1pj386k4m1": {
    "inOwnerLibrary": true,
    "addedAt": 1786609850861,
    "catalogAddedAt": 1786536506852,
    "dateLecture": "2026-05-02",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1787156700276,
    "rediscover": false,
    "pages": 416,
    "publisher": "Hauteville",
    "status": "read"
  },
  "msq1u5470o8n4": {
    "inOwnerLibrary": true,
    "addedAt": 1787054707581,
    "catalogAddedAt": 1786536722023,
    "dateLecture": "2026-04-26",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787156636528,
    "rediscover": false,
    "pages": 313,
    "publisher": "Incartade(s)",
    "status": "read"
  },
  "msr9vdl93tak0": {
    "inOwnerLibrary": false,
    "catalogAddedAt": 1786610682765,
    "pages": 300,
    "publisher": "Auto-édition",
    "status": "unknown"
  },
  "msra4650fpd24": {
    "inOwnerLibrary": false,
    "catalogAddedAt": 1786611093013,
    "pages": 402,
    "publisher": "Auto-édition",
    "status": "unknown"
  },
  "mswxzoe83dbry": {
    "inOwnerLibrary": true,
    "addedAt": 1786953548974,
    "catalogAddedAt": 1786953525056,
    "dateLecture": "2026-08-17",
    "progress": 0,
    "currentPage": 30,
    "myRating": 0,
    "lastProgressUpdate": 1786992204797,
    "rediscover": false,
    "pages": 275,
    "publisher": "Charleston",
    "status": "abandoned"
  },
  "msx6m72x5b2qg": {
    "inOwnerLibrary": true,
    "addedAt": 1786969193034,
    "catalogAddedAt": 1786968012633,
    "progress": 0,
    "currentPage": 0,
    "myRating": 0,
    "palRank": 3,
    "lastProgressUpdate": 1793091000375,
    "rediscover": false,
    "pages": 400,
    "publisher": "Robert Laffont",
    "status": "abandoned"
  },
  "msx6obsj3lv9q": {
    "inOwnerLibrary": true,
    "addedAt": 1786969200736,
    "catalogAddedAt": 1786968112051,
    "progress": 0,
    "currentPage": 0,
    "myRating": 0,
    "palRank": 4,
    "lastProgressUpdate": 1786969200736,
    "rediscover": false,
    "pages": 490,
    "publisher": "Albin Michel",
    "status": "pal"
  },
  "msx6qoiitl2jm": {
    "inOwnerLibrary": true,
    "addedAt": 1786969214216,
    "catalogAddedAt": 1786968221850,
    "dateLecture": "2026-08-29",
    "progress": 100,
    "currentPage": 180,
    "myRating": 3,
    "palRank": 11,
    "lastProgressUpdate": 1792590756346,
    "rediscover": false,
    "pages": 440,
    "publisher": "Sonatine",
    "status": "read"
  },
  "msx6ttaqkahfi": {
    "inOwnerLibrary": true,
    "addedAt": 1786969225228,
    "catalogAddedAt": 1786968368018,
    "progress": 0,
    "currentPage": 0,
    "myRating": 0,
    "palRank": 10,
    "lastProgressUpdate": 1786969225228,
    "rediscover": false,
    "pages": 414,
    "publisher": "Sonatine",
    "status": "pal"
  },
  "msx70tzcrcjji": {
    "inOwnerLibrary": true,
    "addedAt": 1786969239103,
    "catalogAddedAt": 1786968695496,
    "progress": 0,
    "currentPage": 0,
    "myRating": 0,
    "palRank": 12,
    "lastProgressUpdate": 1791893978023,
    "rediscover": false,
    "pages": 490,
    "publisher": "Styx",
    "status": "abandoned"
  },
  "msx738xp7juke": {
    "inOwnerLibrary": true,
    "addedAt": 1786969244194,
    "catalogAddedAt": 1786968808189,
    "progress": 0,
    "currentPage": 0,
    "myRating": 0,
    "palRank": 11,
    "lastProgressUpdate": 1786969244194,
    "rediscover": false,
    "pages": 412,
    "publisher": "Slatkine & Cie",
    "status": "pal"
  },
  "msx75362sjxgv": {
    "inOwnerLibrary": true,
    "addedAt": 1786969250429,
    "catalogAddedAt": 1786968894026,
    "dateLecture": "2026-08-27",
    "progress": 100,
    "currentPage": 272,
    "myRating": 2,
    "palRank": 0,
    "lastProgressUpdate": 1787838606455,
    "rediscover": false,
    "pages": 544,
    "publisher": "Fleuve",
    "status": "read"
  },
  "msztx6fdg6jnh": {
    "inOwnerLibrary": true,
    "addedAt": 1787128566756,
    "catalogAddedAt": 1787128088521,
    "dateLecture": "2026-04-25",
    "progress": 100,
    "currentPage": 0,
    "myRating": 2.5,
    "lastProgressUpdate": 1788007135418,
    "rediscover": false,
    "pages": 336,
    "publisher": "Le livre de poche",
    "status": "read"
  },
  "msztz9frvj1z5": {
    "inOwnerLibrary": true,
    "addedAt": 1787156594892,
    "catalogAddedAt": 1787128185735,
    "dateLecture": "2026-04-24",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1788006828833,
    "rediscover": false,
    "pages": 501,
    "publisher": "Charleston",
    "status": "read"
  },
  "mszu1v4scv2gg": {
    "inOwnerLibrary": true,
    "addedAt": 1787156517677,
    "catalogAddedAt": 1787128307164,
    "dateLecture": "2026-04-21",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1788006921695,
    "rediscover": false,
    "pages": 480,
    "publisher": "Hauteville",
    "status": "read"
  },
  "mszu40phm7kxu": {
    "inOwnerLibrary": true,
    "addedAt": 1787156453004,
    "catalogAddedAt": 1787128407701,
    "dateLecture": "2026-04-19",
    "progress": 100,
    "currentPage": 0,
    "myRating": 2.5,
    "lastProgressUpdate": 1788006596597,
    "rediscover": false,
    "pages": 424,
    "publisher": "Robert Laffont",
    "status": "read"
  },
  "mszu58yqzhgcf": {
    "inOwnerLibrary": true,
    "addedAt": 1787156404873,
    "catalogAddedAt": 1787128465059,
    "dateLecture": "2026-04-16",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3.5,
    "lastProgressUpdate": 1788006698367,
    "rediscover": false,
    "pages": 320,
    "publisher": "HarperCollins",
    "status": "read"
  },
  "mszvq6jdnrn00": {
    "inOwnerLibrary": true,
    "addedAt": 1787156362341,
    "catalogAddedAt": 1787131121306,
    "dateLecture": "2026-04-14",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787748395038,
    "rediscover": false,
    "pages": 400,
    "publisher": "Impact",
    "status": "read"
  },
  "mszvt4h1tj1hy": {
    "inOwnerLibrary": true,
    "addedAt": 1787156293468,
    "catalogAddedAt": 1787131258597,
    "dateLecture": "2026-04-11",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1787748902887,
    "rediscover": false,
    "pages": 436,
    "publisher": "Les escales",
    "status": "read"
  },
  "mszvwjgookxob": {
    "inOwnerLibrary": true,
    "addedAt": 1787153746868,
    "catalogAddedAt": 1787131417992,
    "dateLecture": "2026-04-09",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3.5,
    "lastProgressUpdate": 1787748130098,
    "rediscover": false,
    "pages": 394,
    "publisher": "Récamier",
    "status": "read"
  },
  "mszw11scia6ot": {
    "inOwnerLibrary": true,
    "addedAt": 1787153643638,
    "catalogAddedAt": 1787131628364,
    "dateLecture": "2026-04-07",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1787748269103,
    "rediscover": false,
    "pages": 632,
    "publisher": "Albin Michel",
    "status": "read"
  },
  "mszw8b7pavizr": {
    "inOwnerLibrary": true,
    "addedAt": 1787153496034,
    "catalogAddedAt": 1787131967173,
    "dateLecture": "2026-04-03",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787747976878,
    "rediscover": false,
    "pages": 496,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mszwbo128sa1u": {
    "inOwnerLibrary": true,
    "addedAt": 1787153380122,
    "catalogAddedAt": 1787132123750,
    "dateLecture": "2026-03-31",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1787747863623,
    "rediscover": false,
    "pages": 304,
    "publisher": "Maison Pop",
    "status": "read"
  },
  "mszwewsgaww8n": {
    "inOwnerLibrary": true,
    "addedAt": 1787153071942,
    "catalogAddedAt": 1787132275072,
    "dateLecture": "2026-03-29",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3,
    "lastProgressUpdate": 1787747497474,
    "rediscover": false,
    "pages": 463,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "mszwksunq1ena": {
    "inOwnerLibrary": true,
    "addedAt": 1787152936656,
    "catalogAddedAt": 1787132549904,
    "dateLecture": "2026-03-26",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787747671451,
    "rediscover": false,
    "pages": 432,
    "publisher": "Flammarion",
    "status": "read"
  },
  "mszwnn6rziq7y": {
    "inOwnerLibrary": true,
    "addedAt": 1787152149444,
    "catalogAddedAt": 1787132682531,
    "dateLecture": "2026-03-24",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787661162147,
    "rediscover": false,
    "pages": 280,
    "publisher": "Bookouture",
    "status": "read"
  },
  "mszwp97xcbkp9": {
    "inOwnerLibrary": true,
    "addedAt": 1787152064320,
    "catalogAddedAt": 1787132757741,
    "dateLecture": "2026-03-20",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787661049565,
    "rediscover": false,
    "pages": 501,
    "publisher": "Faubourg Marigny",
    "status": "read"
  },
  "mszwrbt7kasju": {
    "inOwnerLibrary": true,
    "addedAt": 1787151912951,
    "catalogAddedAt": 1787132854411,
    "dateLecture": "2026-03-17",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3.5,
    "lastProgressUpdate": 1787660913401,
    "rediscover": false,
    "pages": 359,
    "publisher": "Albin Michel",
    "status": "read"
  },
  "mszwu6i1197ok": {
    "inOwnerLibrary": true,
    "addedAt": 1787151855260,
    "catalogAddedAt": 1787132987497,
    "dateLecture": "2026-03-15",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787660776855,
    "rediscover": false,
    "pages": 512,
    "publisher": "Robert Laffont",
    "status": "read"
  },
  "mt02yocu7gkfk": {
    "inOwnerLibrary": true,
    "addedAt": 1787151786972,
    "catalogAddedAt": 1787143274958,
    "dateLecture": "2026-03-11",
    "progress": 100,
    "currentPage": 0,
    "myRating": 5,
    "lastProgressUpdate": 1787660640787,
    "rediscover": false,
    "pages": 480,
    "publisher": "Milady",
    "status": "read"
  },
  "mt031wvbsgnqp": {
    "inOwnerLibrary": true,
    "addedAt": 1787151718844,
    "catalogAddedAt": 1787143425959,
    "dateLecture": "2026-03-10",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787660380416,
    "rediscover": false,
    "pages": 264,
    "publisher": "Incartade(s)",
    "status": "read"
  },
  "mt035i5vh00mm": {
    "inOwnerLibrary": true,
    "addedAt": 1787151669811,
    "catalogAddedAt": 1787143593523,
    "dateLecture": "2026-03-07",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1787660191156,
    "rediscover": false,
    "pages": 352,
    "publisher": "Les presses de la cité",
    "status": "read"
  },
  "mt03kiaw1kdyx": {
    "inOwnerLibrary": true,
    "addedAt": 1787151221370,
    "catalogAddedAt": 1787144293544,
    "dateLecture": "2026-03-07",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3,
    "lastProgressUpdate": 1787660069110,
    "rediscover": false,
    "pages": 304,
    "publisher": "Albin Michel",
    "status": "read"
  },
  "mt03nnb1jwyam": {
    "inOwnerLibrary": true,
    "addedAt": 1787151042394,
    "catalogAddedAt": 1787144439997,
    "dateLecture": "2026-03-05",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787659964442,
    "rediscover": false,
    "pages": 311,
    "publisher": "Albin Michel",
    "status": "read"
  },
  "mt04cnaeyw9co": {
    "inOwnerLibrary": true,
    "addedAt": 1787150713692,
    "catalogAddedAt": 1787145606374,
    "dateLecture": "2026-03-01",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787150713691,
    "rediscover": false,
    "pages": 490,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mt04dyv48aoyn": {
    "inOwnerLibrary": true,
    "addedAt": 1787150598622,
    "catalogAddedAt": 1787145668032,
    "dateLecture": "2026-03-02",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3.5,
    "lastProgressUpdate": 1787150598622,
    "rediscover": false,
    "pages": 345,
    "publisher": "Le livre de poche",
    "status": "read"
  },
  "mt04g51htij79": {
    "inOwnerLibrary": true,
    "addedAt": 1787150519989,
    "catalogAddedAt": 1787145769349,
    "dateLecture": "2026-02-26",
    "progress": 100,
    "currentPage": 0,
    "myRating": 2,
    "lastProgressUpdate": 1787150519989,
    "rediscover": false,
    "pages": 288,
    "publisher": "Fayard",
    "status": "read"
  },
  "mt04i67z795lq": {
    "inOwnerLibrary": true,
    "addedAt": 1787150458898,
    "catalogAddedAt": 1787145864191,
    "dateLecture": "2026-02-26",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787150458898,
    "rediscover": false,
    "pages": 484,
    "publisher": "Charleston",
    "status": "read"
  },
  "mt04khylf1aje": {
    "inOwnerLibrary": true,
    "addedAt": 1787150382241,
    "catalogAddedAt": 1787145972717,
    "dateLecture": "2026-02-22",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3.5,
    "lastProgressUpdate": 1787150382241,
    "rediscover": false,
    "pages": 496,
    "publisher": "Charleston",
    "status": "read"
  },
  "mt04p020vfv3t": {
    "inOwnerLibrary": true,
    "addedAt": 1787150300202,
    "catalogAddedAt": 1787146182792,
    "dateLecture": "2026-02-19",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1787150300202,
    "rediscover": false,
    "pages": 489,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mt04rrgxanj4o": {
    "inOwnerLibrary": true,
    "addedAt": 1787150228522,
    "catalogAddedAt": 1787146311633,
    "dateLecture": "2026-02-15",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3,
    "lastProgressUpdate": 1787150228521,
    "rediscover": false,
    "pages": 365,
    "publisher": "Gallimard",
    "status": "read"
  },
  "mt04wpufc70th": {
    "inOwnerLibrary": true,
    "addedAt": 1787150168378,
    "catalogAddedAt": 1787146542807,
    "dateLecture": "2026-02-12",
    "progress": 100,
    "currentPage": 0,
    "myRating": 2,
    "lastProgressUpdate": 1787150168377,
    "rediscover": false,
    "pages": 253,
    "publisher": "Matin Calme",
    "status": "read"
  },
  "mt04zx2bwhbxu": {
    "inOwnerLibrary": true,
    "addedAt": 1787150099156,
    "catalogAddedAt": 1787146692131,
    "dateLecture": "2026-02-11",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787150099156,
    "rediscover": false,
    "pages": 368,
    "publisher": "Les Escales",
    "status": "read"
  },
  "mt05224la38ub": {
    "inOwnerLibrary": true,
    "addedAt": 1787149909602,
    "catalogAddedAt": 1787146792005,
    "dateLecture": "2026-02-08",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1787149909602,
    "rediscover": false,
    "pages": 384,
    "publisher": "Sonatine",
    "status": "read"
  },
  "mt057qasqlz3b": {
    "inOwnerLibrary": true,
    "addedAt": 1787149804123,
    "catalogAddedAt": 1787147056612,
    "dateLecture": "2026-02-04",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1787149804123,
    "rediscover": false,
    "pages": 510,
    "publisher": "Faubourg Marigny",
    "status": "read"
  },
  "mt059xya3m55z": {
    "inOwnerLibrary": true,
    "addedAt": 1787149573045,
    "catalogAddedAt": 1787147159842,
    "dateLecture": "2026-02-04",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1787149573045,
    "rediscover": false,
    "pages": 384,
    "publisher": "Hugo & Cie",
    "status": "read"
  },
  "mt05c5d4rem2j": {
    "inOwnerLibrary": true,
    "addedAt": 1787149481427,
    "catalogAddedAt": 1787147262761,
    "dateLecture": "2026-02-01",
    "progress": 100,
    "currentPage": 0,
    "myRating": 1.5,
    "lastProgressUpdate": 1787149481426,
    "rediscover": false,
    "pages": 378,
    "publisher": "L'Oiseau noir",
    "status": "read"
  },
  "mt05de0rbq4os": {
    "inOwnerLibrary": true,
    "addedAt": 1787149428615,
    "catalogAddedAt": 1787147320636,
    "dateLecture": "2026-01-31",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3,
    "lastProgressUpdate": 1787149428615,
    "rediscover": false,
    "pages": 576,
    "publisher": "Sonatine",
    "status": "read"
  },
  "mt05ffr60k5l3": {
    "inOwnerLibrary": true,
    "addedAt": 1787149368818,
    "catalogAddedAt": 1787147416194,
    "dateLecture": "2026-01-29",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3.5,
    "lastProgressUpdate": 1787149368818,
    "rediscover": false,
    "pages": 400,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "mt05i6yu3uphl": {
    "inOwnerLibrary": true,
    "addedAt": 1787149277286,
    "catalogAddedAt": 1787147544774,
    "dateLecture": "2026-01-28",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1787149277286,
    "rediscover": false,
    "pages": 216,
    "publisher": "Incartade(s)",
    "status": "read"
  },
  "mt05jgujgh2o6": {
    "inOwnerLibrary": true,
    "addedAt": 1787149198906,
    "catalogAddedAt": 1787147604235,
    "dateLecture": "2026-01-25",
    "progress": 100,
    "currentPage": 0,
    "myRating": 2.5,
    "lastProgressUpdate": 1787149198905,
    "rediscover": false,
    "pages": 400,
    "publisher": "Méra",
    "status": "read"
  },
  "mt05npym3uhjf": {
    "inOwnerLibrary": true,
    "addedAt": 1787149148468,
    "catalogAddedAt": 1787147802670,
    "dateLecture": "2026-01-22",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3,
    "lastProgressUpdate": 1787233795570,
    "rediscover": false,
    "pages": 316,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "mt05pp52nj3in": {
    "inOwnerLibrary": true,
    "addedAt": 1787149085304,
    "catalogAddedAt": 1787147894918,
    "dateLecture": "2026-06-21",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787232925466,
    "rediscover": false,
    "pages": 368,
    "publisher": "Récamier",
    "status": "read"
  },
  "mt05rlwbqxdb5": {
    "inOwnerLibrary": true,
    "addedAt": 1787148764605,
    "catalogAddedAt": 1787147984027,
    "dateLecture": "2026-01-17",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787561325289,
    "rediscover": false,
    "pages": 320,
    "publisher": "City",
    "status": "read"
  },
  "mt05tqi3exm72": {
    "inOwnerLibrary": true,
    "addedAt": 1787148679765,
    "catalogAddedAt": 1787148083307,
    "dateLecture": "2026-01-18",
    "progress": 100,
    "currentPage": 0,
    "myRating": 2,
    "lastProgressUpdate": 1787229567042,
    "rediscover": false,
    "pages": 332,
    "publisher": "Masque",
    "status": "read"
  },
  "mt05vu1me9bbv": {
    "inOwnerLibrary": true,
    "addedAt": 1787148622605,
    "catalogAddedAt": 1787148181211,
    "dateLecture": "2026-01-13",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3,
    "lastProgressUpdate": 1787229017867,
    "rediscover": false,
    "pages": 480,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mt05xn6xuu4h2": {
    "inOwnerLibrary": true,
    "addedAt": 1787148558993,
    "catalogAddedAt": 1787148265641,
    "dateLecture": "2026-01-12",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787228448435,
    "rediscover": false,
    "pages": 320,
    "publisher": "XO",
    "status": "read"
  },
  "mt05zplerb7nv": {
    "inOwnerLibrary": true,
    "addedAt": 1787148479257,
    "catalogAddedAt": 1787148362066,
    "dateLecture": "2026-01-08",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787227986319,
    "rediscover": false,
    "pages": 485,
    "publisher": "Gallimard",
    "status": "read"
  },
  "mt1arnrs1mjdz": {
    "inOwnerLibrary": true,
    "addedAt": 1787217252599,
    "catalogAddedAt": 1787216850712,
    "progress": 0,
    "currentPage": 0,
    "myRating": 0,
    "palRank": 12,
    "lastProgressUpdate": 1787217252599,
    "rediscover": false,
    "pages": 480,
    "publisher": "Fleuve",
    "status": "pal"
  },
  "mt1mrs2rj64j9": {
    "inOwnerLibrary": true,
    "addedAt": 1787237162848,
    "catalogAddedAt": 1787237011683,
    "progress": 100,
    "currentPage": 0,
    "myRating": 3.5,
    "lastProgressUpdate": 1787666286509,
    "rediscover": false,
    "pages": 224,
    "publisher": "Grasset",
    "status": "read"
  },
  "mt1my2izyooxg": {
    "inOwnerLibrary": true,
    "addedAt": 1787238530983,
    "catalogAddedAt": 1787237305163,
    "progress": 100,
    "currentPage": 0,
    "myRating": 3.5,
    "lastProgressUpdate": 1787666257182,
    "rediscover": false,
    "pages": 135,
    "publisher": "Auto-édité",
    "status": "read"
  },
  "mt1n3djexa2l3": {
    "inOwnerLibrary": true,
    "addedAt": 1787238689819,
    "catalogAddedAt": 1787237552714,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787731201934,
    "rediscover": false,
    "pages": 416,
    "publisher": "Hauteville",
    "status": "read"
  },
  "mt1n7ck2lhjva": {
    "inOwnerLibrary": true,
    "addedAt": 1787238881717,
    "catalogAddedAt": 1787237738066,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787731222289,
    "rediscover": false,
    "pages": 370,
    "publisher": "Mera",
    "status": "read"
  },
  "mt1namrtxfecy": {
    "inOwnerLibrary": true,
    "addedAt": 1787239120263,
    "catalogAddedAt": 1787237891273,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787731244556,
    "rediscover": false,
    "pages": 389,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "mt1nh6ae8zd2q": {
    "inOwnerLibrary": true,
    "addedAt": 1787239269701,
    "catalogAddedAt": 1787238196502,
    "progress": 100,
    "currentPage": 0,
    "myRating": 2,
    "lastProgressUpdate": 1787731259615,
    "rediscover": false,
    "pages": 360,
    "publisher": "10/18",
    "status": "read"
  },
  "mt1nk0c98o44d": {
    "inOwnerLibrary": true,
    "addedAt": 1787239347632,
    "catalogAddedAt": 1787238328761,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787731369914,
    "rediscover": false,
    "pages": 99,
    "publisher": "Auto-édité",
    "status": "read"
  },
  "mt7119yp4cxn5": {
    "inOwnerLibrary": true,
    "addedAt": 1787731400817,
    "catalogAddedAt": 1787563300273,
    "progress": 0,
    "currentPage": 0,
    "myRating": 0,
    "palRank": 20,
    "lastProgressUpdate": 1787731400817,
    "rediscover": false,
    "pages": 523,
    "publisher": "Le cherche midi",
    "status": "pal"
  },
  "mt715aq14d12u": {
    "inOwnerLibrary": true,
    "addedAt": 1787644367062,
    "catalogAddedAt": 1787563487881,
    "progress": 0,
    "currentPage": 0,
    "myRating": 0,
    "palRank": 16,
    "lastProgressUpdate": 1787644367062,
    "rediscover": false,
    "pages": 442,
    "publisher": "Sonatine",
    "status": "pal"
  },
  "mt718x0ckds0h": {
    "inOwnerLibrary": true,
    "addedAt": 1787644373814,
    "catalogAddedAt": 1787563656732,
    "dateLecture": "2026-12-19",
    "progress": 100,
    "currentPage": 196,
    "myRating": 0,
    "palRank": 0,
    "lastProgressUpdate": 1797683083099,
    "rediscover": false,
    "pages": 445,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "mt71cwslh5tce": {
    "inOwnerLibrary": true,
    "addedAt": 1787644336588,
    "catalogAddedAt": 1787563843077,
    "progress": 0,
    "currentPage": 0,
    "myRating": 0,
    "palRank": 14,
    "lastProgressUpdate": 1787644336588,
    "rediscover": false,
    "pages": 576,
    "publisher": "Albin Michel",
    "status": "pal"
  },
  "mt71fvv8zrt3y": {
    "inOwnerLibrary": true,
    "addedAt": 1787644328745,
    "catalogAddedAt": 1787563981844,
    "progress": 0,
    "currentPage": 0,
    "myRating": 0,
    "palRank": 13,
    "lastProgressUpdate": 1787644328745,
    "rediscover": false,
    "pages": 510,
    "publisher": "Actes Sud",
    "status": "pal"
  },
  "mt71jisi29epg": {
    "inOwnerLibrary": true,
    "addedAt": 1787644346985,
    "catalogAddedAt": 1787564151522,
    "progress": 0,
    "currentPage": 0,
    "myRating": 0,
    "palRank": 1,
    "lastProgressUpdate": 1787644346984,
    "rediscover": false,
    "pages": 272,
    "publisher": "Fleuve",
    "status": "pal"
  },
  "mt71mskrealg4": {
    "inOwnerLibrary": true,
    "addedAt": 1787644356006,
    "catalogAddedAt": 1787564304171,
    "progress": 0,
    "currentPage": 0,
    "myRating": 0,
    "palRank": 15,
    "lastProgressUpdate": 1787644356006,
    "rediscover": false,
    "pages": 464,
    "publisher": "Charleston",
    "status": "pal"
  },
  "mt71s2yaowdt5": {
    "inOwnerLibrary": true,
    "addedAt": 1787731408033,
    "catalogAddedAt": 1787564550898,
    "dateLecture": "2026-11-13",
    "progress": 100,
    "currentPage": 342,
    "myRating": 0,
    "lastProgressUpdate": 1794648212481,
    "rediscover": false,
    "pages": 495,
    "publisher": "Faubourg Marigny",
    "status": "read"
  },
  "mt71va2xchsh6": {
    "inOwnerLibrary": true,
    "addedAt": 1787731417370,
    "catalogAddedAt": 1787564700105,
    "progress": 0,
    "currentPage": 0,
    "myRating": 0,
    "palRank": 21,
    "lastProgressUpdate": 1787731417370,
    "rediscover": false,
    "pages": 368,
    "publisher": "Le cherche midi",
    "status": "pal"
  },
  "mt78r5d2g305i": {
    "inOwnerLibrary": true,
    "addedAt": 1787577408879,
    "catalogAddedAt": 1787576264678,
    "progress": 100,
    "currentPage": 0,
    "myRating": 2,
    "lastProgressUpdate": 1787731455519,
    "rediscover": false,
    "pages": 394,
    "publisher": "Albin Michel",
    "status": "read"
  },
  "mt78ux1j4nvmv": {
    "inOwnerLibrary": true,
    "addedAt": 1787577477477,
    "catalogAddedAt": 1787576440519,
    "progress": 100,
    "currentPage": 0,
    "myRating": 3,
    "lastProgressUpdate": 1787577477477,
    "rediscover": false,
    "pages": 484,
    "publisher": "Faubourg Marigny",
    "status": "read"
  },
  "mt793tgarw66d": {
    "inOwnerLibrary": true,
    "addedAt": 1787577553826,
    "catalogAddedAt": 1787576855770,
    "progress": 100,
    "currentPage": 0,
    "myRating": 2,
    "lastProgressUpdate": 1787577553826,
    "rediscover": false,
    "pages": 460,
    "publisher": "Les presses de la cité",
    "status": "read"
  },
  "mt798cyty5bri": {
    "inOwnerLibrary": true,
    "addedAt": 1787577663025,
    "catalogAddedAt": 1787577067685,
    "progress": 100,
    "currentPage": 0,
    "myRating": 3.5,
    "lastProgressUpdate": 1787577663024,
    "rediscover": false,
    "pages": 330,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "mt79ap54w0hba": {
    "inOwnerLibrary": true,
    "addedAt": 1787577794435,
    "catalogAddedAt": 1787577176776,
    "progress": 100,
    "currentPage": 0,
    "myRating": 3,
    "lastProgressUpdate": 1787577794435,
    "rediscover": false,
    "pages": 416,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "mt79wh0xe5sv9": {
    "inOwnerLibrary": true,
    "addedAt": 1787579806025,
    "catalogAddedAt": 1787578192689,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787579806023,
    "rediscover": false,
    "pages": 336,
    "publisher": "Albin Michel",
    "status": "read"
  },
  "mt7a0u0gvp6cp": {
    "inOwnerLibrary": true,
    "addedAt": 1787579889925,
    "catalogAddedAt": 1787578396144,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1787579889924,
    "rediscover": false,
    "pages": 544,
    "publisher": "Charleston",
    "status": "read"
  },
  "mt7a44t0tghk5": {
    "inOwnerLibrary": true,
    "addedAt": 1787579956191,
    "catalogAddedAt": 1787578550101,
    "progress": 100,
    "currentPage": 0,
    "myRating": 3,
    "lastProgressUpdate": 1787579956189,
    "rediscover": false,
    "pages": 262,
    "publisher": "Charleston",
    "status": "read"
  },
  "mt7a7etui48fb": {
    "inOwnerLibrary": true,
    "addedAt": 1787580005214,
    "catalogAddedAt": 1787578703058,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1787580005214,
    "rediscover": false,
    "pages": 359,
    "publisher": "Charleston",
    "status": "read"
  },
  "mt7afoifzj7zl": {
    "inOwnerLibrary": true,
    "addedAt": 1787580069906,
    "catalogAddedAt": 1787579088855,
    "progress": 100,
    "currentPage": 0,
    "myRating": 5,
    "lastProgressUpdate": 1787580072132,
    "rediscover": false,
    "pages": 512,
    "publisher": "Le livre de poche",
    "status": "read"
  },
  "mt7athdwxhy2w": {
    "inOwnerLibrary": true,
    "addedAt": 1787580121594,
    "catalogAddedAt": 1787579732804,
    "progress": 100,
    "currentPage": 0,
    "myRating": 2,
    "lastProgressUpdate": 1787580121594,
    "rediscover": false,
    "pages": 374,
    "publisher": "Héliotrope",
    "status": "read"
  },
  "mt8dh2quv0dka": {
    "inOwnerLibrary": false,
    "catalogAddedAt": 1787644658982,
    "pages": 464,
    "publisher": "XO",
    "status": "unknown"
  },
  "mt8dj1d5slaeb": {
    "inOwnerLibrary": false,
    "catalogAddedAt": 1787644750505,
    "pages": 340,
    "publisher": "L'Archipel",
    "status": "unknown"
  },
  "mt8dwxcsxe4le": {
    "inOwnerLibrary": false,
    "catalogAddedAt": 1787645398492,
    "pages": 420,
    "publisher": "Plon",
    "status": "unknown"
  },
  "mt8e2fpkq1us0": {
    "inOwnerLibrary": false,
    "catalogAddedAt": 1787645655560,
    "pages": 227,
    "publisher": "Gallimard",
    "status": "unknown"
  },
  "mt8e5gnb2kdm4": {
    "inOwnerLibrary": false,
    "catalogAddedAt": 1787645796743,
    "pages": 448,
    "publisher": "Black Lab",
    "status": "unknown"
  },
  "mt8e7cgeqa6en": {
    "inOwnerLibrary": false,
    "catalogAddedAt": 1787645884622,
    "pages": 320,
    "publisher": "Albin Michel",
    "status": "unknown"
  },
  "mt8eg2jt8ewi9": {
    "inOwnerLibrary": false,
    "catalogAddedAt": 1787646291689,
    "pages": 557,
    "publisher": "Fayard",
    "status": "unknown"
  },
  "mt8ehjaf6eklj": {
    "inOwnerLibrary": false,
    "catalogAddedAt": 1787646360039,
    "pages": 341,
    "publisher": "Auto-édité",
    "status": "unknown"
  },
  "mt8ek7wxcwr71": {
    "inOwnerLibrary": false,
    "catalogAddedAt": 1787646485265,
    "pages": 496,
    "publisher": "Charleston",
    "status": "unknown"
  },
  "mt8em08qba5ig": {
    "inOwnerLibrary": false,
    "catalogAddedAt": 1787646568634,
    "pages": 480,
    "publisher": "Charleston",
    "status": "unknown"
  },
  "mt8ep1v1ysk82": {
    "inOwnerLibrary": false,
    "catalogAddedAt": 1787646710701,
    "pages": 407,
    "publisher": "Belfond",
    "status": "unknown"
  },
  "mt8erdq0fhe3x": {
    "inOwnerLibrary": false,
    "catalogAddedAt": 1787646819384,
    "pages": 444,
    "publisher": "Albin Michel",
    "status": "unknown"
  },
  "mt8pwty8y8bj9": {
    "inOwnerLibrary": true,
    "addedAt": 1787666214564,
    "catalogAddedAt": 1787665549472,
    "dateLecture": "2026-09-04",
    "progress": 100,
    "currentPage": 240,
    "myRating": 4,
    "lastProgressUpdate": 1792590975996,
    "rediscover": false,
    "pages": 400,
    "publisher": "Les Escales",
    "status": "read"
  },
  "mt8pz0rl1irru": {
    "inOwnerLibrary": true,
    "addedAt": 1787666205907,
    "catalogAddedAt": 1787665651617,
    "dateLecture": "2026-09-03",
    "progress": 100,
    "currentPage": 468,
    "myRating": 4,
    "lastProgressUpdate": 1788426519074,
    "rediscover": false,
    "pages": 526,
    "publisher": "Charleston",
    "status": "read"
  },
  "mt8q1qv8s93d4": {
    "inOwnerLibrary": true,
    "addedAt": 1787666198219,
    "catalogAddedAt": 1787665778756,
    "progress": 0,
    "currentPage": 0,
    "myRating": 0,
    "palRank": 19,
    "lastProgressUpdate": 1787666198219,
    "rediscover": false,
    "pages": 496,
    "publisher": "Sonatine",
    "status": "pal"
  },
  "mt8q6s0bqz8u3": {
    "inOwnerLibrary": true,
    "addedAt": 1787666190601,
    "catalogAddedAt": 1787666013515,
    "progress": 0,
    "currentPage": 0,
    "myRating": 0,
    "lastProgressUpdate": 1787666190601,
    "rediscover": false,
    "pages": 300,
    "publisher": "Maison Pop",
    "status": "pal"
  },
  "mt8q908qzxlza": {
    "inOwnerLibrary": true,
    "addedAt": 1787666182680,
    "catalogAddedAt": 1787666117498,
    "progress": 0,
    "currentPage": 0,
    "myRating": 0,
    "palRank": 17,
    "lastProgressUpdate": 1787666182680,
    "rediscover": false,
    "pages": 420,
    "publisher": "Mera",
    "status": "pal"
  },
  "mtaapmr8kn7zt": {
    "inOwnerLibrary": true,
    "addedAt": 1787760952081,
    "catalogAddedAt": 1787760951668,
    "progress": 0,
    "palRank": 22,
    "rediscover": false,
    "pages": 384,
    "publisher": "Sonatine",
    "status": "pal"
  },
  "mtaayfenqkkru": {
    "inOwnerLibrary": true,
    "addedAt": 1787761362499,
    "catalogAddedAt": 1787761362047,
    "progress": 0,
    "palRank": 23,
    "rediscover": false,
    "pages": 240,
    "publisher": "Sonatine",
    "status": "pal"
  },
  "mtaazq316cidw": {
    "inOwnerLibrary": true,
    "addedAt": 1787761422824,
    "catalogAddedAt": 1787761422542,
    "progress": 0,
    "rediscover": false,
    "pages": 448,
    "publisher": "Sonatine",
    "status": "wishlist"
  },
  "mtb92o6fpsmj8": {
    "inOwnerLibrary": true,
    "addedAt": 1787818667420,
    "catalogAddedAt": 1787818666984,
    "progress": 0,
    "rediscover": false,
    "pages": 350,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "mtb952w6vzm59": {
    "inOwnerLibrary": true,
    "addedAt": 1787818779802,
    "catalogAddedAt": 1787818779366,
    "progress": 0,
    "rediscover": false,
    "pages": 436,
    "publisher": "Flammarion",
    "status": "read"
  },
  "mtb979g7yl3gr": {
    "inOwnerLibrary": true,
    "addedAt": 1787818881530,
    "catalogAddedAt": 1787818881175,
    "progress": 0,
    "rediscover": false,
    "pages": 244,
    "publisher": "Auto-édition",
    "status": "read"
  },
  "mtb99a2bcva7m": {
    "inOwnerLibrary": true,
    "addedAt": 1787818975617,
    "catalogAddedAt": 1787818975283,
    "progress": 0,
    "rediscover": false,
    "pages": 334,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "mtb9b967zcupm": {
    "inOwnerLibrary": true,
    "addedAt": 1787819067890,
    "catalogAddedAt": 1787819067439,
    "progress": 0,
    "rediscover": false,
    "pages": 272,
    "publisher": "Albin Michel",
    "status": "read"
  },
  "mtb9ctqmazdc7": {
    "inOwnerLibrary": true,
    "addedAt": 1787819141289,
    "catalogAddedAt": 1787819140750,
    "progress": 0,
    "rediscover": false,
    "pages": 224,
    "publisher": "Dark Side",
    "status": "read"
  },
  "mtb9ebju0ttfh": {
    "inOwnerLibrary": true,
    "addedAt": 1787819210884,
    "catalogAddedAt": 1787819210490,
    "progress": 0,
    "rediscover": false,
    "pages": 251,
    "publisher": "Le soir venu",
    "status": "read"
  },
  "mtb9iz1gll2ba": {
    "inOwnerLibrary": true,
    "addedAt": 1787819428240,
    "catalogAddedAt": 1787819427556,
    "progress": 0,
    "rediscover": false,
    "pages": 496,
    "publisher": "Les Presses de la Cité",
    "status": "read"
  },
  "mtb9kgrk4tndf": {
    "inOwnerLibrary": true,
    "addedAt": 1787819497817,
    "catalogAddedAt": 1787819497184,
    "progress": 0,
    "rediscover": false,
    "pages": 116,
    "publisher": "Auto-édité",
    "status": "read"
  },
  "mtb9mbn2agfst": {
    "inOwnerLibrary": true,
    "addedAt": 1787819584239,
    "catalogAddedAt": 1787819583855,
    "progress": 0,
    "rediscover": false,
    "pages": 442,
    "publisher": "Nouveau monde",
    "status": "read"
  },
  "mtb9nxgk7cj12": {
    "inOwnerLibrary": true,
    "addedAt": 1787819659450,
    "catalogAddedAt": 1787819658788,
    "progress": 0,
    "rediscover": false,
    "pages": 82,
    "publisher": "Dargaud",
    "status": "read"
  },
  "mtb9p9kte2cee": {
    "inOwnerLibrary": true,
    "addedAt": 1787819721525,
    "catalogAddedAt": 1787819721149,
    "progress": 0,
    "rediscover": false,
    "pages": 280,
    "publisher": "Déliées",
    "status": "read"
  },
  "mtb9rcaq2vn0q": {
    "inOwnerLibrary": true,
    "addedAt": 1787819818364,
    "catalogAddedAt": 1787819817986,
    "progress": 0,
    "rediscover": false,
    "pages": 416,
    "publisher": "Le soir venu",
    "status": "read"
  },
  "mtb9tinhvpd6s": {
    "inOwnerLibrary": true,
    "addedAt": 1787819919915,
    "catalogAddedAt": 1787819919533,
    "progress": 0,
    "rediscover": false,
    "pages": 371,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "mtbgw1cntkcrg": {
    "inOwnerLibrary": true,
    "addedAt": 1787831794784,
    "catalogAddedAt": 1787831794391,
    "progress": 0,
    "rediscover": false,
    "pages": 390,
    "publisher": "Hugo & Cie",
    "status": "read"
  },
  "mtbgya4izenuu": {
    "inOwnerLibrary": true,
    "addedAt": 1787831899533,
    "catalogAddedAt": 1787831899074,
    "progress": 100,
    "currentPage": 0,
    "myRating": 0,
    "lastProgressUpdate": 1797325256135,
    "rediscover": false,
    "pages": 380,
    "publisher": "Mera",
    "status": "read"
  },
  "mtbh0soyaccp9": {
    "inOwnerLibrary": true,
    "addedAt": 1787832017119,
    "catalogAddedAt": 1787832016450,
    "progress": 0,
    "rediscover": false,
    "pages": 368,
    "publisher": "City",
    "status": "read"
  },
  "mtbh29im6p2ip": {
    "inOwnerLibrary": true,
    "addedAt": 1787832085234,
    "catalogAddedAt": 1787832084910,
    "progress": 0,
    "rediscover": false,
    "pages": 198,
    "publisher": "Auto-édité",
    "status": "read"
  },
  "mtbh3rc5rudnn": {
    "inOwnerLibrary": true,
    "addedAt": 1787832155223,
    "catalogAddedAt": 1787832154662,
    "progress": 0,
    "rediscover": false,
    "pages": 315,
    "publisher": "D'Est en ouest",
    "status": "read"
  },
  "mtbh5mfkq4w28": {
    "inOwnerLibrary": true,
    "addedAt": 1787832242078,
    "catalogAddedAt": 1787832241616,
    "progress": 0,
    "rediscover": false,
    "pages": 400,
    "publisher": "HarperCollins",
    "status": "read"
  },
  "mtbh79603n285": {
    "inOwnerLibrary": true,
    "addedAt": 1787832318127,
    "catalogAddedAt": 1787832317736,
    "progress": 0,
    "rediscover": false,
    "pages": 768,
    "publisher": "Récamier",
    "status": "read"
  },
  "mtbh98mz28gv3": {
    "inOwnerLibrary": true,
    "addedAt": 1787832410838,
    "catalogAddedAt": 1787832410364,
    "progress": 0,
    "rediscover": false,
    "pages": 315,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "mtbl1yakkox0q": {
    "inOwnerLibrary": true,
    "addedAt": 1787838789615,
    "catalogAddedAt": 1787838788829,
    "progress": 0,
    "rediscover": false,
    "pages": 430,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mtbl41deergea": {
    "inOwnerLibrary": true,
    "addedAt": 1787838886618,
    "catalogAddedAt": 1787838886130,
    "progress": 0,
    "rediscover": false,
    "pages": 304,
    "publisher": "Gallimard",
    "status": "read"
  },
  "mtblc4tx9yxon": {
    "inOwnerLibrary": true,
    "addedAt": 1787839264451,
    "catalogAddedAt": 1787839263861,
    "progress": 0,
    "rediscover": false,
    "pages": 532,
    "publisher": "Charleston",
    "status": "read"
  },
  "mtbldz9e2nxa2": {
    "inOwnerLibrary": true,
    "addedAt": 1787839350415,
    "catalogAddedAt": 1787839349954,
    "progress": 0,
    "rediscover": false,
    "pages": 408,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mtblgb5l293j7": {
    "inOwnerLibrary": true,
    "addedAt": 1787839459117,
    "catalogAddedAt": 1787839458681,
    "progress": 0,
    "rediscover": false,
    "pages": 410,
    "publisher": "Le Cherche midi",
    "status": "read"
  },
  "mtblijh6yautr": {
    "inOwnerLibrary": true,
    "addedAt": 1787839563255,
    "catalogAddedAt": 1787839562778,
    "progress": 0,
    "rediscover": false,
    "pages": 384,
    "publisher": "City",
    "status": "read"
  },
  "mtblo2nai8ogj": {
    "inOwnerLibrary": true,
    "addedAt": 1787839821330,
    "catalogAddedAt": 1787839820902,
    "progress": 0,
    "rediscover": false,
    "pages": 424,
    "publisher": "Plon",
    "status": "read"
  },
  "mtblpc6zugipy": {
    "inOwnerLibrary": true,
    "addedAt": 1787839880231,
    "catalogAddedAt": 1787839879931,
    "progress": 0,
    "rediscover": false,
    "pages": 255,
    "publisher": "Auto-édité",
    "status": "read"
  },
  "mtbls7wylirpp": {
    "inOwnerLibrary": true,
    "addedAt": 1787840014776,
    "catalogAddedAt": 1787840014354,
    "progress": 0,
    "rediscover": false,
    "pages": 360,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "mtblvi8tw4r9c": {
    "inOwnerLibrary": true,
    "addedAt": 1787840168154,
    "catalogAddedAt": 1787840167709,
    "progress": 0,
    "rediscover": false,
    "pages": 359,
    "publisher": "Charleston",
    "status": "read"
  },
  "mtblys75a137e": {
    "inOwnerLibrary": true,
    "addedAt": 1787840321454,
    "catalogAddedAt": 1787840320578,
    "progress": 0,
    "rediscover": false,
    "pages": 360,
    "publisher": "Hugo & Cie",
    "status": "read"
  },
  "mtbm4qe254pxj": {
    "inOwnerLibrary": true,
    "addedAt": 1787840598657,
    "catalogAddedAt": 1787840598171,
    "progress": 0,
    "rediscover": false,
    "pages": 393,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "mtbm7vbo0osz9": {
    "inOwnerLibrary": true,
    "addedAt": 1787840744883,
    "catalogAddedAt": 1787840744532,
    "progress": 0,
    "rediscover": false,
    "pages": 456,
    "publisher": "NiL",
    "status": "read"
  },
  "mtbm976alywhh": {
    "inOwnerLibrary": true,
    "addedAt": 1787840807047,
    "catalogAddedAt": 1787840806546,
    "progress": 0,
    "rediscover": false,
    "pages": 237,
    "publisher": "Auto-édité",
    "status": "read"
  },
  "mtbmeqdk4tv9u": {
    "inOwnerLibrary": true,
    "addedAt": 1787841065646,
    "catalogAddedAt": 1787841064712,
    "progress": 0,
    "rediscover": false,
    "pages": 390,
    "publisher": "Les Presses de la Cité",
    "status": "read"
  },
  "mtbmh81ywavcc": {
    "inOwnerLibrary": true,
    "addedAt": 1787841181359,
    "catalogAddedAt": 1787841180934,
    "progress": 0,
    "rediscover": false,
    "pages": 583,
    "publisher": "HarperCollins",
    "status": "read"
  },
  "mtbmjfvg4dzc6": {
    "inOwnerLibrary": true,
    "addedAt": 1787841284728,
    "catalogAddedAt": 1787841284380,
    "progress": 0,
    "rediscover": false,
    "pages": 280,
    "publisher": "Belfond",
    "status": "read"
  },
  "mtbmmc5uxz4mf": {
    "inOwnerLibrary": true,
    "addedAt": 1787841420116,
    "catalogAddedAt": 1787841419538,
    "progress": 0,
    "rediscover": false,
    "pages": 421,
    "publisher": "Les Escales",
    "status": "read"
  },
  "mtbmprc88xqgo": {
    "inOwnerLibrary": true,
    "addedAt": 1787841579640,
    "catalogAddedAt": 1787841579176,
    "progress": 0,
    "rediscover": false,
    "pages": 418,
    "publisher": "Le Cherche midi",
    "status": "read"
  },
  "mtbmr9b8kg7v1": {
    "inOwnerLibrary": true,
    "addedAt": 1787841649535,
    "catalogAddedAt": 1787841649124,
    "progress": 0,
    "rediscover": false,
    "pages": 352,
    "publisher": "Impact",
    "status": "read"
  },
  "mtbmt8fggocqt": {
    "inOwnerLibrary": true,
    "addedAt": 1787841741721,
    "catalogAddedAt": 1787841741292,
    "progress": 0,
    "rediscover": false,
    "pages": 400,
    "publisher": "Seuil",
    "status": "read"
  },
  "mtbmyhlhqct43": {
    "inOwnerLibrary": true,
    "addedAt": 1787841986845,
    "catalogAddedAt": 1787841986453,
    "progress": 0,
    "rediscover": false,
    "pages": 524,
    "publisher": "Faubourg Marigny",
    "status": "read"
  },
  "mtbn0jicasojz": {
    "inOwnerLibrary": true,
    "addedAt": 1787842082688,
    "catalogAddedAt": 1787842082244,
    "progress": 0,
    "rediscover": false,
    "pages": 432,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mtbn37ei2q87g": {
    "inOwnerLibrary": true,
    "addedAt": 1787842207305,
    "catalogAddedAt": 1787842206522,
    "progress": 0,
    "rediscover": false,
    "pages": 405,
    "publisher": "Milady",
    "status": "read"
  },
  "mtbn51x6b905j": {
    "inOwnerLibrary": true,
    "addedAt": 1787842293130,
    "catalogAddedAt": 1787842292730,
    "progress": 0,
    "rediscover": false,
    "pages": 375,
    "publisher": "XO",
    "status": "read"
  },
  "mtbn8d030e4q7": {
    "inOwnerLibrary": true,
    "addedAt": 1787842447472,
    "catalogAddedAt": 1787842447059,
    "progress": 0,
    "rediscover": false,
    "pages": 320,
    "publisher": "Black Lab",
    "status": "read"
  },
  "mtbnatfya6yzb": {
    "inOwnerLibrary": true,
    "addedAt": 1787842562213,
    "catalogAddedAt": 1787842561678,
    "progress": 0,
    "rediscover": false,
    "pages": 432,
    "publisher": "Impact",
    "status": "read"
  },
  "mtbnd93rhyrn0": {
    "inOwnerLibrary": true,
    "addedAt": 1787842675667,
    "catalogAddedAt": 1787842675287,
    "progress": 0,
    "rediscover": false,
    "pages": 576,
    "publisher": "HarperCollins",
    "status": "read"
  },
  "mtbnf3dy55ce6": {
    "inOwnerLibrary": true,
    "addedAt": 1787842761583,
    "catalogAddedAt": 1787842761190,
    "progress": 0,
    "rediscover": false,
    "pages": 266,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "mtbngviinan4h": {
    "inOwnerLibrary": true,
    "addedAt": 1787842844732,
    "catalogAddedAt": 1787842844298,
    "progress": 0,
    "rediscover": false,
    "pages": 460,
    "publisher": "Charleston",
    "status": "read"
  },
  "mtbniwehuf495": {
    "inOwnerLibrary": true,
    "addedAt": 1787842939303,
    "catalogAddedAt": 1787842938761,
    "progress": 0,
    "rediscover": false,
    "pages": 224,
    "publisher": "Robert Laffont",
    "status": "read"
  },
  "mtbnm5rmy91tf": {
    "inOwnerLibrary": true,
    "addedAt": 1787843091281,
    "catalogAddedAt": 1787843090867,
    "progress": 0,
    "rediscover": false,
    "pages": 304,
    "publisher": "Gallimard",
    "status": "read"
  },
  "mtbnobfir3dz4": {
    "inOwnerLibrary": true,
    "addedAt": 1787843192120,
    "catalogAddedAt": 1787843191518,
    "progress": 0,
    "rediscover": false,
    "pages": 380,
    "publisher": "Hauteville",
    "status": "read"
  },
  "mtbnsc3n4hsgc": {
    "inOwnerLibrary": true,
    "addedAt": 1787843379504,
    "catalogAddedAt": 1787843379011,
    "progress": 0,
    "rediscover": false,
    "pages": 292,
    "publisher": "Charleston",
    "status": "read"
  },
  "mtbnvl9nus82p": {
    "inOwnerLibrary": true,
    "addedAt": 1787843531316,
    "catalogAddedAt": 1787843530859,
    "progress": 0,
    "rediscover": false,
    "pages": 416,
    "publisher": "City",
    "status": "read"
  },
  "mtbnycf4p9wpl": {
    "inOwnerLibrary": true,
    "addedAt": 1787843659879,
    "catalogAddedAt": 1787843659360,
    "progress": 0,
    "rediscover": false,
    "pages": 599,
    "publisher": "Albin Michel",
    "status": "read"
  },
  "mtbo0hgrspn6r": {
    "inOwnerLibrary": true,
    "addedAt": 1787843759623,
    "catalogAddedAt": 1787843759211,
    "progress": 0,
    "rediscover": false,
    "pages": 416,
    "publisher": "Seuil",
    "status": "read"
  },
  "mtboa04emb6uc": {
    "inOwnerLibrary": true,
    "addedAt": 1787844203681,
    "catalogAddedAt": 1787844203294,
    "progress": 0,
    "palRank": 24,
    "rediscover": false,
    "pages": 486,
    "publisher": "Fleuve",
    "status": "pal"
  },
  "mtboeggykiedp": {
    "inOwnerLibrary": true,
    "addedAt": 1787844411570,
    "catalogAddedAt": 1787844411106,
    "progress": 0,
    "palRank": 25,
    "rediscover": false,
    "pages": 480,
    "publisher": "Le livre de poche",
    "status": "pal"
  },
  "mtboh3gr59wgb": {
    "inOwnerLibrary": true,
    "addedAt": 1787844534675,
    "catalogAddedAt": 1787844534220,
    "progress": 0,
    "palRank": 26,
    "rediscover": false,
    "pages": 600,
    "publisher": "Fleuve",
    "status": "pal"
  },
  "mtbojjltqz2lq": {
    "inOwnerLibrary": true,
    "addedAt": 1787844648810,
    "catalogAddedAt": 1787844648449,
    "progress": 0,
    "palRank": 27,
    "rediscover": false,
    "pages": 522,
    "publisher": "XO",
    "status": "pal"
  },
  "mtbol9gnhqdna": {
    "inOwnerLibrary": true,
    "addedAt": 1787844728980,
    "catalogAddedAt": 1787844728615,
    "progress": 0,
    "palRank": 28,
    "rediscover": false,
    "pages": 656,
    "publisher": "Calmann-Lévy",
    "status": "pal"
  },
  "mtbooay410lak": {
    "inOwnerLibrary": true,
    "addedAt": 1787844870948,
    "catalogAddedAt": 1787844870508,
    "progress": 0,
    "palRank": 29,
    "rediscover": false,
    "pages": 400,
    "publisher": "Calmann-Lévy",
    "status": "pal"
  },
  "mtboqdxu0jg3n": {
    "inOwnerLibrary": true,
    "addedAt": 1787844968064,
    "catalogAddedAt": 1787844967698,
    "progress": 0,
    "palRank": 30,
    "rediscover": false,
    "pages": 448,
    "publisher": "Préludes",
    "status": "pal"
  },
  "mtbosti7dtp13": {
    "inOwnerLibrary": true,
    "addedAt": 1787845081616,
    "catalogAddedAt": 1787845081183,
    "progress": 0,
    "palRank": 31,
    "rediscover": false,
    "pages": 569,
    "publisher": "Albin Michel",
    "status": "pal"
  },
  "mtboue0v3r8jw": {
    "inOwnerLibrary": true,
    "addedAt": 1787845154812,
    "catalogAddedAt": 1787845154432,
    "dateLecture": "2026-09-13",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3,
    "lastProgressUpdate": 1792657624312,
    "rediscover": false,
    "pages": 144,
    "publisher": "Masque",
    "status": "read"
  },
  "mtbovrqlldf8s": {
    "inOwnerLibrary": true,
    "addedAt": 1787845219234,
    "catalogAddedAt": 1787845218861,
    "progress": 0,
    "palRank": 32,
    "rediscover": false,
    "pages": 488,
    "publisher": "Charleston",
    "status": "pal"
  },
  "mtboxbu09y0ts": {
    "inOwnerLibrary": true,
    "addedAt": 1787845292060,
    "catalogAddedAt": 1787845291560,
    "progress": 100,
    "currentPage": 0,
    "myRating": 0,
    "palRank": 0,
    "lastProgressUpdate": 1798563953681,
    "rediscover": false,
    "pages": 153,
    "publisher": "J'ai lu",
    "status": "read"
  },
  "mtbozgm338373": {
    "inOwnerLibrary": true,
    "addedAt": 1787845391536,
    "catalogAddedAt": 1787845391067,
    "progress": 0,
    "palRank": 33,
    "rediscover": false,
    "pages": 350,
    "publisher": "Sonatine",
    "status": "pal"
  },
  "mtbp2gbfby7x4": {
    "inOwnerLibrary": true,
    "addedAt": 1787845531145,
    "catalogAddedAt": 1787845530651,
    "progress": 0,
    "palRank": 34,
    "rediscover": false,
    "pages": 195,
    "publisher": "JC Lattès",
    "status": "pal"
  },
  "mtbp4418jnce6": {
    "inOwnerLibrary": true,
    "addedAt": 1787845608382,
    "catalogAddedAt": 1787845608044,
    "progress": 0,
    "palRank": 35,
    "rediscover": false,
    "pages": 464,
    "publisher": "Michel Lafon",
    "status": "pal"
  },
  "mtbp5v0cr3omx": {
    "inOwnerLibrary": true,
    "addedAt": 1787845689993,
    "catalogAddedAt": 1787845689660,
    "progress": 0,
    "rediscover": false,
    "pages": 448,
    "publisher": "La Martinière",
    "status": "pal"
  },
  "mtbpagf2rruej": {
    "inOwnerLibrary": true,
    "addedAt": 1787845904458,
    "catalogAddedAt": 1787845904030,
    "progress": 0,
    "rediscover": false,
    "pages": 409,
    "publisher": "HarperCollins",
    "status": "pal"
  },
  "mtbpdzkmpk9sh": {
    "inOwnerLibrary": true,
    "addedAt": 1787846069247,
    "catalogAddedAt": 1787846068822,
    "progress": 0,
    "rediscover": false,
    "pages": 336,
    "publisher": "City",
    "status": "pal"
  },
  "mtbpgz2nwckxl": {
    "inOwnerLibrary": true,
    "addedAt": 1787846208544,
    "catalogAddedAt": 1787846208143,
    "progress": 0,
    "rediscover": false,
    "pages": 478,
    "publisher": "Folio",
    "status": "pal"
  },
  "mtbpleswtelvj": {
    "inOwnerLibrary": true,
    "addedAt": 1787846415643,
    "catalogAddedAt": 1787846415152,
    "progress": 0,
    "rediscover": false,
    "pages": 608,
    "publisher": "Les Presses de la Cité",
    "status": "pal"
  },
  "mtbpojvcutwft": {
    "inOwnerLibrary": true,
    "addedAt": 1787846562133,
    "catalogAddedAt": 1787846561688,
    "progress": 0,
    "rediscover": false,
    "pages": 282,
    "publisher": "Fleuve",
    "status": "pal"
  },
  "mtbprzukcz82q": {
    "inOwnerLibrary": true,
    "addedAt": 1787846722811,
    "catalogAddedAt": 1787846722364,
    "progress": 0,
    "rediscover": false,
    "pages": 596,
    "publisher": "Fleuve",
    "status": "pal"
  },
  "mtbpua2ysqymk": {
    "inOwnerLibrary": true,
    "addedAt": 1787846829313,
    "catalogAddedAt": 1787846828938,
    "progress": 0,
    "rediscover": false,
    "pages": 478,
    "publisher": "Cosmopolis",
    "status": "pal"
  },
  "mtbpx9ffaf621": {
    "inOwnerLibrary": true,
    "addedAt": 1787846968434,
    "catalogAddedAt": 1787846968059,
    "progress": 0,
    "rediscover": false,
    "pages": 480,
    "publisher": "Gallimard",
    "status": "pal"
  },
  "mtbpzk6w3hit2": {
    "inOwnerLibrary": true,
    "addedAt": 1787847075699,
    "catalogAddedAt": 1787847075320,
    "progress": 0,
    "currentPage": 0,
    "myRating": 0,
    "lastProgressUpdate": 1797790415301,
    "rediscover": false,
    "pages": 240,
    "publisher": "Philippe Picquier",
    "status": "abandoned"
  },
  "mtbqhugip480o": {
    "inOwnerLibrary": true,
    "addedAt": 1787847928840,
    "catalogAddedAt": 1787847928434,
    "progress": 0,
    "rediscover": false,
    "pages": 378,
    "publisher": "Hauteville",
    "status": "pal"
  },
  "mtbqkhtsfu0ll": {
    "inOwnerLibrary": true,
    "addedAt": 1787848052483,
    "catalogAddedAt": 1787848052032,
    "progress": 0,
    "rediscover": false,
    "pages": 405,
    "publisher": "Sonatine",
    "status": "pal"
  },
  "mtbqmv4htwtko": {
    "inOwnerLibrary": true,
    "addedAt": 1787848163013,
    "catalogAddedAt": 1787848162577,
    "dateLecture": "2026-12-22",
    "progress": 100,
    "currentPage": 252,
    "myRating": 0,
    "lastProgressUpdate": 1798019185112,
    "rediscover": false,
    "pages": 393,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "mtbqpaofnha8b": {
    "inOwnerLibrary": true,
    "addedAt": 1787848276434,
    "catalogAddedAt": 1787848276047,
    "progress": 0,
    "rediscover": false,
    "pages": 517,
    "publisher": "Nouveau Monde",
    "status": "pal"
  },
  "mtbqrnyfskq3j": {
    "inOwnerLibrary": true,
    "addedAt": 1787848386995,
    "catalogAddedAt": 1787848386567,
    "progress": 0,
    "rediscover": false,
    "pages": 397,
    "publisher": "Pygmalion",
    "status": "pal"
  },
  "mtbqtnn6zzbeo": {
    "inOwnerLibrary": true,
    "addedAt": 1787848479874,
    "catalogAddedAt": 1787848479474,
    "progress": 0,
    "rediscover": false,
    "pages": 544,
    "publisher": "XO",
    "status": "pal"
  },
  "mtbqvwatl14wv": {
    "inOwnerLibrary": true,
    "addedAt": 1787848584504,
    "catalogAddedAt": 1787848584005,
    "progress": 0,
    "rediscover": false,
    "pages": 476,
    "publisher": "HarperCollins",
    "status": "pal"
  },
  "mtbqxxfmujae9": {
    "inOwnerLibrary": true,
    "addedAt": 1787848679151,
    "catalogAddedAt": 1787848678786,
    "progress": 0,
    "rediscover": false,
    "pages": 448,
    "publisher": "Charleston",
    "status": "pal"
  },
  "mtbqzynpzbjww": {
    "inOwnerLibrary": true,
    "addedAt": 1787848774180,
    "catalogAddedAt": 1787848773685,
    "progress": 0,
    "rediscover": false,
    "pages": 363,
    "publisher": "JC Lattès",
    "status": "pal"
  },
  "mtbuar2k3uf4b": {
    "inOwnerLibrary": true,
    "addedAt": 1787854316412,
    "catalogAddedAt": 1787854315916,
    "progress": 0,
    "rediscover": false,
    "pages": 352,
    "publisher": "Hauteville",
    "status": "read"
  },
  "mtbue4zoxwcp9": {
    "inOwnerLibrary": true,
    "addedAt": 1787854474478,
    "catalogAddedAt": 1787854473924,
    "progress": 0,
    "rediscover": false,
    "pages": 592,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mtbugjrrs1xsb": {
    "inOwnerLibrary": true,
    "addedAt": 1787854587092,
    "catalogAddedAt": 1787854586391,
    "progress": 0,
    "rediscover": false,
    "pages": 239,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mtbuhvezcpeyi": {
    "inOwnerLibrary": true,
    "addedAt": 1787854648532,
    "catalogAddedAt": 1787854648139,
    "progress": 0,
    "rediscover": false,
    "pages": 320,
    "publisher": "Verso",
    "status": "read"
  },
  "mtbujuztlw8dg": {
    "inOwnerLibrary": true,
    "addedAt": 1787854741350,
    "catalogAddedAt": 1787854740905,
    "progress": 100,
    "currentPage": 0,
    "myRating": 0,
    "lastProgressUpdate": 1790862365204,
    "rediscover": false,
    "pages": 336,
    "publisher": "Belfond",
    "status": "read"
  },
  "mtbumaj1roy7b": {
    "inOwnerLibrary": true,
    "addedAt": 1787854854763,
    "catalogAddedAt": 1787854854349,
    "progress": 0,
    "rediscover": false,
    "pages": 368,
    "publisher": "Récamier",
    "status": "read"
  },
  "mtbuoi41qrum2": {
    "inOwnerLibrary": true,
    "addedAt": 1787854957977,
    "catalogAddedAt": 1787854957489,
    "progress": 0,
    "rediscover": false,
    "pages": 431,
    "publisher": "Les Escales",
    "status": "read"
  },
  "mtbuqsw46y1tg": {
    "inOwnerLibrary": true,
    "addedAt": 1787855065236,
    "catalogAddedAt": 1787855064772,
    "progress": 0,
    "rediscover": false,
    "pages": 269,
    "publisher": "Récamier",
    "status": "read"
  },
  "mte5ekmwlhcri": {
    "inOwnerLibrary": true,
    "addedAt": 1787993902751,
    "catalogAddedAt": 1787993902328,
    "progress": 0,
    "rediscover": false,
    "pages": 480,
    "publisher": "Faubourg Marigny",
    "status": "read"
  },
  "mte5gwlj8f9ih": {
    "inOwnerLibrary": true,
    "addedAt": 1787994011564,
    "catalogAddedAt": 1787994011143,
    "progress": 0,
    "rediscover": false,
    "pages": 192,
    "publisher": "Métailié",
    "status": "read"
  },
  "mte5j1yl9lxpi": {
    "inOwnerLibrary": true,
    "addedAt": 1787994111791,
    "catalogAddedAt": 1787994111405,
    "progress": 0,
    "rediscover": false,
    "pages": 368,
    "publisher": "HarperCollins",
    "status": "read"
  },
  "mte5lbsgky55z": {
    "inOwnerLibrary": true,
    "addedAt": 1787994217829,
    "catalogAddedAt": 1787994217456,
    "progress": 0,
    "rediscover": false,
    "pages": 350,
    "publisher": "Mera",
    "status": "read"
  },
  "mte5njluhw2j8": {
    "inOwnerLibrary": true,
    "addedAt": 1787994321264,
    "catalogAddedAt": 1787994320898,
    "progress": 0,
    "rediscover": false,
    "pages": 256,
    "publisher": "Le Cherche midi",
    "status": "read"
  },
  "mte5q05ktpcza": {
    "inOwnerLibrary": true,
    "addedAt": 1787994436039,
    "catalogAddedAt": 1787994435656,
    "progress": 0,
    "rediscover": false,
    "pages": 240,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "mte5sd9y7wt1f": {
    "inOwnerLibrary": true,
    "addedAt": 1787994546792,
    "catalogAddedAt": 1787994545974,
    "progress": 0,
    "rediscover": false,
    "pages": 533,
    "publisher": "Sonatine",
    "status": "read"
  },
  "mte5ulufd170l": {
    "inOwnerLibrary": true,
    "addedAt": 1787994650723,
    "catalogAddedAt": 1787994650391,
    "progress": 0,
    "rediscover": false,
    "pages": 443,
    "publisher": "Faubourg Marigny",
    "status": "read"
  },
  "mtzq5j24vtikp": {
    "inOwnerLibrary": true,
    "addedAt": 1789298542472,
    "catalogAddedAt": 1789298542012,
    "dateLecture": "2026-09-14",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1792657796974,
    "rediscover": false,
    "pages": 357,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "mu2efj48a7kn9": {
    "inOwnerLibrary": true,
    "addedAt": 1789460252302,
    "catalogAddedAt": 1789460251784,
    "dateLecture": "2026-09-16",
    "progress": 100,
    "currentPage": 50,
    "myRating": 3.5,
    "lastProgressUpdate": 1792657956131,
    "rediscover": false,
    "pages": 335,
    "publisher": "La Martinière",
    "status": "read"
  },
  "mu2egvaqn4san": {
    "inOwnerLibrary": true,
    "addedAt": 1789460314694,
    "catalogAddedAt": 1789460314226,
    "progress": 0,
    "rediscover": false,
    "pages": 312,
    "publisher": "La Martinière",
    "status": "pal"
  },
  "mub018px62qb1": {
    "inOwnerLibrary": true,
    "addedAt": 1789980266535,
    "catalogAddedAt": 1789980266085,
    "dateLecture": "2026-09-23",
    "progress": 100,
    "currentPage": 80,
    "myRating": 5,
    "lastProgressUpdate": 1792658355749,
    "rediscover": false,
    "pages": 448,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mub5qxf9eimb7": {
    "inOwnerLibrary": true,
    "addedAt": 1789989863066,
    "catalogAddedAt": 1789989862581,
    "progress": 0,
    "rediscover": false,
    "pages": 464,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "mub5sg6rfrx06": {
    "inOwnerLibrary": true,
    "addedAt": 1789989934207,
    "catalogAddedAt": 1789989933555,
    "progress": 0,
    "rediscover": false,
    "pages": 302,
    "publisher": "IFS",
    "status": "read"
  },
  "mub5uqtficdtg": {
    "inOwnerLibrary": true,
    "addedAt": 1789990041420,
    "catalogAddedAt": 1789990040643,
    "progress": 0,
    "rediscover": false,
    "pages": 410,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "mub5wqbx5vlxq": {
    "inOwnerLibrary": true,
    "addedAt": 1789990133758,
    "catalogAddedAt": 1789990133325,
    "progress": 0,
    "rediscover": false,
    "pages": 315,
    "publisher": "Charleston",
    "status": "read"
  },
  "mub66sg86yfzq": {
    "inOwnerLibrary": true,
    "addedAt": 1789990603113,
    "catalogAddedAt": 1789990602632,
    "progress": 0,
    "rediscover": false,
    "pages": 352,
    "publisher": "XO",
    "status": "read"
  },
  "mub68x1u95t8h": {
    "inOwnerLibrary": true,
    "addedAt": 1789990702313,
    "catalogAddedAt": 1789990701906,
    "progress": 0,
    "rediscover": false,
    "pages": 352,
    "publisher": "Hauteville",
    "status": "read"
  },
  "mub6azcjw6kw1": {
    "inOwnerLibrary": true,
    "addedAt": 1789990798571,
    "catalogAddedAt": 1789990798195,
    "progress": 0,
    "rediscover": false,
    "pages": 437,
    "publisher": "Seuil",
    "status": "read"
  },
  "mub6c6a4zufw8": {
    "inOwnerLibrary": true,
    "addedAt": 1789990854210,
    "catalogAddedAt": 1789990853837,
    "progress": 0,
    "rediscover": false,
    "pages": 271,
    "publisher": "Hugo Poche",
    "status": "read"
  },
  "mub6qghvvvyv9": {
    "inOwnerLibrary": true,
    "addedAt": 1789991520715,
    "catalogAddedAt": 1789991520259,
    "progress": 0,
    "rediscover": false,
    "pages": 400,
    "publisher": "Hugo & Cie",
    "status": "read"
  },
  "mub6sngkahuga": {
    "inOwnerLibrary": true,
    "addedAt": 1789991622953,
    "catalogAddedAt": 1789991622596,
    "progress": 0,
    "rediscover": false,
    "pages": 368,
    "publisher": "Seuil",
    "status": "read"
  },
  "mub6x3s7rz229": {
    "inOwnerLibrary": true,
    "addedAt": 1789991831022,
    "catalogAddedAt": 1789991830375,
    "progress": 0,
    "rediscover": false,
    "pages": 392,
    "publisher": "Guy Saint-Jean",
    "status": "read"
  },
  "mub6zlnh5wey7": {
    "inOwnerLibrary": true,
    "addedAt": 1789991947231,
    "catalogAddedAt": 1789991946845,
    "progress": 0,
    "rediscover": false,
    "pages": 432,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "mub7163h4rjhz": {
    "inOwnerLibrary": true,
    "addedAt": 1789992020569,
    "catalogAddedAt": 1789992019997,
    "progress": 0,
    "rediscover": false,
    "pages": 308,
    "publisher": "Charleston",
    "status": "read"
  },
  "mub72hpa9dg1l": {
    "inOwnerLibrary": true,
    "addedAt": 1789992082096,
    "catalogAddedAt": 1789992081694,
    "progress": 0,
    "rediscover": false,
    "pages": 336,
    "publisher": "HarperCollins",
    "status": "read"
  },
  "mub74iwtmsc80": {
    "inOwnerLibrary": true,
    "addedAt": 1789992176981,
    "catalogAddedAt": 1789992176573,
    "progress": 0,
    "rediscover": false,
    "pages": 448,
    "publisher": "Charleston",
    "status": "read"
  },
  "mub78dw0s1kr3": {
    "inOwnerLibrary": true,
    "addedAt": 1789992357618,
    "catalogAddedAt": 1789992356688,
    "progress": 0,
    "rediscover": false,
    "pages": 324,
    "publisher": "Hauteville",
    "status": "read"
  },
  "mub7b5ty4bxzo": {
    "inOwnerLibrary": true,
    "addedAt": 1789992486662,
    "catalogAddedAt": 1789992486214,
    "progress": 0,
    "rediscover": false,
    "pages": 315,
    "publisher": "Istya & Cie",
    "status": "read"
  },
  "mub7dgn06uphg": {
    "inOwnerLibrary": true,
    "addedAt": 1789992593932,
    "catalogAddedAt": 1789992593532,
    "progress": 0,
    "rediscover": false,
    "pages": 600,
    "publisher": "Faubourg Marigny",
    "status": "read"
  },
  "mub7em4nstdd0": {
    "inOwnerLibrary": true,
    "addedAt": 1789992647541,
    "catalogAddedAt": 1789992647303,
    "progress": 0,
    "rediscover": false,
    "pages": 448,
    "publisher": "Hauteville",
    "status": "read"
  },
  "mub7fykvvjlez": {
    "inOwnerLibrary": true,
    "addedAt": 1789992710414,
    "catalogAddedAt": 1789992710095,
    "progress": 0,
    "rediscover": false,
    "pages": 245,
    "publisher": "Babel",
    "status": "read"
  },
  "mub7hz3o5zdm1": {
    "inOwnerLibrary": true,
    "addedAt": 1789992804531,
    "catalogAddedAt": 1789992804085,
    "progress": 0,
    "rediscover": false,
    "pages": 300,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "mub7jhe3cv38p": {
    "inOwnerLibrary": true,
    "addedAt": 1789992874861,
    "catalogAddedAt": 1789992874444,
    "progress": 0,
    "rediscover": false,
    "pages": 388,
    "publisher": "Auzou",
    "status": "read"
  },
  "mub7kq96q2uv5": {
    "inOwnerLibrary": true,
    "addedAt": 1789992932948,
    "catalogAddedAt": 1789992932586,
    "progress": 0,
    "rediscover": false,
    "pages": 385,
    "publisher": "Auzou",
    "status": "read"
  },
  "mub7mrvp4lnxm": {
    "inOwnerLibrary": true,
    "addedAt": 1789993028487,
    "catalogAddedAt": 1789993028005,
    "progress": 0,
    "rediscover": false,
    "pages": 458,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "mub7qb4stie48": {
    "inOwnerLibrary": true,
    "addedAt": 1789993193538,
    "catalogAddedAt": 1789993192924,
    "progress": 0,
    "rediscover": false,
    "pages": 416,
    "publisher": "Hauteville",
    "status": "read"
  },
  "mub7sabmqt2oc": {
    "inOwnerLibrary": true,
    "addedAt": 1789993285939,
    "catalogAddedAt": 1789993285186,
    "progress": 0,
    "rediscover": false,
    "pages": 407,
    "publisher": "Milady",
    "status": "read"
  },
  "mub7tl5y6u8nk": {
    "inOwnerLibrary": true,
    "addedAt": 1789993346258,
    "catalogAddedAt": 1789993345894,
    "progress": 0,
    "rediscover": false,
    "pages": 362,
    "publisher": "Belfond",
    "status": "read"
  },
  "mub7wu8yl0uce": {
    "inOwnerLibrary": true,
    "addedAt": 1789993498293,
    "catalogAddedAt": 1789993497634,
    "progress": 0,
    "rediscover": false,
    "pages": 402,
    "publisher": "Héloïse d'Ormesson",
    "status": "read"
  },
  "mub7ylloryzvd": {
    "inOwnerLibrary": true,
    "addedAt": 1789993580378,
    "catalogAddedAt": 1789993579740,
    "progress": 0,
    "rediscover": false,
    "pages": 294,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "mub8082ns2p0w": {
    "inOwnerLibrary": true,
    "addedAt": 1789993656181,
    "catalogAddedAt": 1789993655519,
    "progress": 0,
    "rediscover": false,
    "pages": 496,
    "publisher": "Sonatine",
    "status": "read"
  },
  "muba9ocppc6gc": {
    "inOwnerLibrary": true,
    "addedAt": 1789997456154,
    "catalogAddedAt": 1789997455753,
    "progress": 0,
    "rediscover": false,
    "pages": 532,
    "publisher": "Les presses de la cité",
    "status": "read"
  },
  "mubacq1d53r9j": {
    "inOwnerLibrary": true,
    "addedAt": 1789997598551,
    "catalogAddedAt": 1789997597905,
    "progress": 0,
    "rediscover": false,
    "pages": 541,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "mubaf0qi73u5w": {
    "inOwnerLibrary": true,
    "addedAt": 1789997705487,
    "catalogAddedAt": 1789997705082,
    "progress": 0,
    "rediscover": false,
    "pages": 173,
    "publisher": "JC Lattès",
    "status": "read"
  },
  "mubalff1yp5pb": {
    "inOwnerLibrary": true,
    "addedAt": 1789998004697,
    "catalogAddedAt": 1789998004045,
    "progress": 0,
    "rediscover": false,
    "pages": 528,
    "publisher": "XO",
    "status": "read"
  },
  "mubanizd8dyrv": {
    "inOwnerLibrary": true,
    "addedAt": 1789998102451,
    "catalogAddedAt": 1789998101977,
    "progress": 0,
    "rediscover": false,
    "pages": 430,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mubaq4387no8h": {
    "inOwnerLibrary": true,
    "addedAt": 1789998223120,
    "catalogAddedAt": 1789998222644,
    "progress": 0,
    "rediscover": false,
    "pages": 315,
    "publisher": "City",
    "status": "read"
  },
  "mubatky4p0zt2": {
    "inOwnerLibrary": true,
    "addedAt": 1789998384976,
    "catalogAddedAt": 1789998384460,
    "progress": 0,
    "rediscover": false,
    "pages": 336,
    "publisher": "La Martinière",
    "status": "read"
  },
  "mubaz8h9xtjdi": {
    "inOwnerLibrary": true,
    "addedAt": 1789998648898,
    "catalogAddedAt": 1789998648237,
    "progress": 0,
    "rediscover": false,
    "pages": 448,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "mubb45phab8lt": {
    "inOwnerLibrary": true,
    "addedAt": 1789998878413,
    "catalogAddedAt": 1789998877925,
    "progress": 0,
    "rediscover": false,
    "pages": 528,
    "publisher": "Seuil",
    "status": "read"
  },
  "mubb7ihy965gu": {
    "inOwnerLibrary": true,
    "addedAt": 1789999034886,
    "catalogAddedAt": 1789999034470,
    "progress": 0,
    "rediscover": false,
    "pages": 384,
    "publisher": "Charleston",
    "status": "read"
  },
  "mubbalp4pqi6n": {
    "inOwnerLibrary": true,
    "addedAt": 1789999178956,
    "catalogAddedAt": 1789999178584,
    "progress": 0,
    "rediscover": false,
    "pages": 486,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "mubbddb25otug": {
    "inOwnerLibrary": true,
    "addedAt": 1789999308159,
    "catalogAddedAt": 1789999307678,
    "progress": 0,
    "rediscover": false,
    "pages": 432,
    "publisher": "Flammarion",
    "status": "read"
  },
  "mubbh637niyph": {
    "inOwnerLibrary": true,
    "addedAt": 1789999485385,
    "catalogAddedAt": 1789999484947,
    "progress": 0,
    "rediscover": false,
    "pages": 456,
    "publisher": "Pocket",
    "status": "read"
  },
  "mubbl08pa1giq": {
    "inOwnerLibrary": true,
    "addedAt": 1789999664426,
    "catalogAddedAt": 1789999663993,
    "progress": 0,
    "rediscover": false,
    "pages": 270,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "mue1ya0fesueu": {
    "inOwnerLibrary": true,
    "addedAt": 1790164886027,
    "catalogAddedAt": 1790164885551,
    "progress": 0,
    "rediscover": false,
    "pages": 349,
    "publisher": "Fayard",
    "status": "read"
  },
  "mue2028909kgu": {
    "inOwnerLibrary": true,
    "addedAt": 1790164969098,
    "catalogAddedAt": 1790164968777,
    "progress": 0,
    "rediscover": false,
    "pages": 352,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "mue22n70n4vy4": {
    "inOwnerLibrary": true,
    "addedAt": 1790165089672,
    "catalogAddedAt": 1790165089261,
    "progress": 0,
    "rediscover": false,
    "pages": 412,
    "publisher": "Denoël",
    "status": "read"
  },
  "mue25q2989swc": {
    "inOwnerLibrary": true,
    "addedAt": 1790165233438,
    "catalogAddedAt": 1790165232945,
    "progress": 0,
    "rediscover": false,
    "pages": 368,
    "publisher": "Belfond",
    "status": "read"
  },
  "mue27hztu0erf": {
    "inOwnerLibrary": true,
    "addedAt": 1790165316183,
    "catalogAddedAt": 1790165315801,
    "progress": 0,
    "rediscover": false,
    "pages": 295,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mue29dw26lox5": {
    "inOwnerLibrary": true,
    "addedAt": 1790165404180,
    "catalogAddedAt": 1790165403794,
    "progress": 0,
    "rediscover": false,
    "pages": 302,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mue2e4v25t3v8": {
    "inOwnerLibrary": true,
    "addedAt": 1790165627103,
    "catalogAddedAt": 1790165625375,
    "progress": 0,
    "rediscover": false,
    "pages": 416,
    "publisher": "Nouvelle plume",
    "status": "read"
  },
  "mue2gqvyoofnl": {
    "inOwnerLibrary": true,
    "addedAt": 1790165747616,
    "catalogAddedAt": 1790165747230,
    "progress": 0,
    "rediscover": false,
    "pages": 336,
    "publisher": "Sonatine",
    "status": "read"
  },
  "mue2ig70amkae": {
    "inOwnerLibrary": true,
    "addedAt": 1790165827064,
    "catalogAddedAt": 1790165826684,
    "progress": 0,
    "rediscover": false,
    "pages": 359,
    "publisher": "Gallmeister",
    "status": "read"
  },
  "mue2l33e8jw2t": {
    "inOwnerLibrary": true,
    "addedAt": 1790165950098,
    "catalogAddedAt": 1790165949674,
    "progress": 0,
    "rediscover": false,
    "pages": 278,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "mue2noezg5rxh": {
    "inOwnerLibrary": true,
    "addedAt": 1790166071164,
    "catalogAddedAt": 1790166070619,
    "progress": 0,
    "rediscover": false,
    "pages": 588,
    "publisher": "Charleston",
    "status": "read"
  },
  "mue2vbr93lv0n": {
    "inOwnerLibrary": true,
    "addedAt": 1790166428362,
    "catalogAddedAt": 1790166427461,
    "progress": 0,
    "rediscover": false,
    "pages": 449,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mue2z9i30xli7": {
    "inOwnerLibrary": true,
    "addedAt": 1790166611689,
    "catalogAddedAt": 1790166611163,
    "progress": 0,
    "rediscover": false,
    "pages": 330,
    "publisher": "Albin Michel",
    "status": "read"
  },
  "mue31mo74z3yd": {
    "inOwnerLibrary": true,
    "addedAt": 1790166721979,
    "catalogAddedAt": 1790166721543,
    "progress": 0,
    "rediscover": false,
    "pages": 283,
    "publisher": "HarperCollins",
    "status": "read"
  },
  "mue33avy80vaq": {
    "inOwnerLibrary": true,
    "addedAt": 1790166799967,
    "catalogAddedAt": 1790166799582,
    "progress": 0,
    "rediscover": false,
    "pages": 395,
    "publisher": "City",
    "status": "read"
  },
  "mue371g11yplf": {
    "inOwnerLibrary": true,
    "addedAt": 1790166974486,
    "catalogAddedAt": 1790166973969,
    "progress": 0,
    "rediscover": false,
    "pages": 358,
    "publisher": "Marabout",
    "status": "read"
  },
  "mue393f6oarpy": {
    "inOwnerLibrary": true,
    "addedAt": 1790167070155,
    "catalogAddedAt": 1790167069842,
    "progress": 0,
    "rediscover": false,
    "pages": 176,
    "publisher": "NiL",
    "status": "read"
  },
  "mugxins4r2shx": {
    "inOwnerLibrary": true,
    "addedAt": 1790338837595,
    "catalogAddedAt": 1790338836964,
    "progress": 0,
    "rediscover": false,
    "pages": 400,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "mugxksu2u05ar": {
    "inOwnerLibrary": true,
    "addedAt": 1790338937205,
    "catalogAddedAt": 1790338936826,
    "progress": 0,
    "rediscover": false,
    "pages": 464,
    "publisher": "Albin Michel",
    "status": "read"
  },
  "mugxmct1qlra7": {
    "inOwnerLibrary": true,
    "addedAt": 1790339009737,
    "catalogAddedAt": 1790339009365,
    "progress": 0,
    "rediscover": false,
    "pages": 39,
    "publisher": "Les Presses de la Cité",
    "status": "read"
  },
  "mugxru4e3opwc": {
    "inOwnerLibrary": true,
    "addedAt": 1790339265510,
    "catalogAddedAt": 1790339265086,
    "progress": 0,
    "rediscover": false,
    "pages": 414,
    "publisher": "La Martinière",
    "status": "read"
  },
  "mugxtxjd6arqe": {
    "inOwnerLibrary": true,
    "addedAt": 1790339363146,
    "catalogAddedAt": 1790339362825,
    "progress": 0,
    "rediscover": false,
    "pages": 410,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mugxyn7dm0p1i": {
    "inOwnerLibrary": true,
    "addedAt": 1790339583182,
    "catalogAddedAt": 1790339582713,
    "progress": 0,
    "rediscover": false,
    "pages": 147,
    "publisher": "Le livre de poche",
    "status": "read"
  },
  "mugy0vo4jkpzc": {
    "inOwnerLibrary": true,
    "addedAt": 1790339687360,
    "catalogAddedAt": 1790339686996,
    "progress": 0,
    "rediscover": false,
    "pages": 317,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "mugy439iwq21k": {
    "inOwnerLibrary": true,
    "addedAt": 1790339837182,
    "catalogAddedAt": 1790339836807,
    "progress": 0,
    "rediscover": false,
    "pages": 410,
    "publisher": "XO",
    "status": "read"
  },
  "mugy7bio63rvm": {
    "inOwnerLibrary": true,
    "addedAt": 1790339987989,
    "catalogAddedAt": 1790339987472,
    "progress": 0,
    "rediscover": false,
    "pages": 360,
    "publisher": "Faubourg Marigny",
    "status": "read"
  },
  "mugy92bbuhcba": {
    "inOwnerLibrary": true,
    "addedAt": 1790340069249,
    "catalogAddedAt": 1790340068856,
    "progress": 0,
    "rediscover": false,
    "pages": 448,
    "publisher": "Préludes",
    "status": "read"
  },
  "mugyb3d9p2s2l": {
    "inOwnerLibrary": true,
    "addedAt": 1790340164058,
    "catalogAddedAt": 1790340163533,
    "progress": 0,
    "rediscover": false,
    "pages": 323,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "mugyffqk12bup": {
    "inOwnerLibrary": true,
    "addedAt": 1790340366557,
    "catalogAddedAt": 1790340366188,
    "progress": 0,
    "rediscover": false,
    "pages": 330,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "mugyh77zon3dw": {
    "inOwnerLibrary": true,
    "addedAt": 1790340448762,
    "catalogAddedAt": 1790340448463,
    "progress": 0,
    "rediscover": false,
    "pages": 457,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mugyjmnrzabhw": {
    "inOwnerLibrary": true,
    "addedAt": 1790340562178,
    "catalogAddedAt": 1790340561783,
    "progress": 0,
    "rediscover": false,
    "pages": 297,
    "publisher": "HarperCollins",
    "status": "read"
  },
  "mugylgtw7p50k": {
    "inOwnerLibrary": true,
    "addedAt": 1790340647964,
    "catalogAddedAt": 1790340647540,
    "progress": 0,
    "rediscover": false,
    "pages": 427,
    "publisher": "Seuil",
    "status": "read"
  },
  "mugyoyc70abml": {
    "inOwnerLibrary": true,
    "addedAt": 1790340810682,
    "catalogAddedAt": 1790340810199,
    "progress": 0,
    "rediscover": false,
    "pages": 471,
    "publisher": "XO",
    "status": "read"
  },
  "mugywhsfrk7an": {
    "inOwnerLibrary": true,
    "addedAt": 1790341162386,
    "catalogAddedAt": 1790341161999,
    "progress": 0,
    "rediscover": false,
    "pages": 448,
    "publisher": "Robert Laffont",
    "status": "read"
  },
  "mugyy77mydqpp": {
    "inOwnerLibrary": true,
    "addedAt": 1790341242023,
    "catalogAddedAt": 1790341241602,
    "progress": 0,
    "rediscover": false,
    "pages": 283,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mugz0csw5pidv": {
    "inOwnerLibrary": true,
    "addedAt": 1790341342526,
    "catalogAddedAt": 1790341342160,
    "progress": 0,
    "rediscover": false,
    "pages": 378,
    "publisher": "Belfond",
    "status": "read"
  },
  "mugz2qsju2ytp": {
    "inOwnerLibrary": true,
    "addedAt": 1790341454053,
    "catalogAddedAt": 1790341453603,
    "progress": 0,
    "rediscover": false,
    "pages": 380,
    "publisher": "Les Presses de la Cité",
    "status": "read"
  },
  "mugz47mp6rhak": {
    "inOwnerLibrary": true,
    "addedAt": 1790341522515,
    "catalogAddedAt": 1790341522081,
    "progress": 0,
    "rediscover": false,
    "pages": 480,
    "publisher": "Les Presses de la Cité",
    "status": "read"
  },
  "mugz7uqh2iqm0": {
    "inOwnerLibrary": true,
    "addedAt": 1790341692587,
    "catalogAddedAt": 1790341691993,
    "progress": 0,
    "rediscover": false,
    "pages": 361,
    "publisher": "XO",
    "status": "read"
  },
  "mupfn0ydwawo4": {
    "inOwnerLibrary": true,
    "addedAt": 1790853003705,
    "catalogAddedAt": 1790853003157,
    "progress": 0,
    "rediscover": false,
    "pages": 240,
    "publisher": "Emmanuelle Collas",
    "status": "read"
  },
  "mupfpctxbcn90": {
    "inOwnerLibrary": true,
    "addedAt": 1790853112272,
    "catalogAddedAt": 1790853111861,
    "progress": 0,
    "rediscover": false,
    "pages": 351,
    "publisher": "L'Iconoclaste",
    "status": "read"
  },
  "mupfrp3ofggh7": {
    "inOwnerLibrary": true,
    "addedAt": 1790853221527,
    "catalogAddedAt": 1790853221076,
    "progress": 0,
    "rediscover": false,
    "pages": 208,
    "publisher": "Gallimard",
    "status": "read"
  },
  "mupftzyi88h9i": {
    "inOwnerLibrary": true,
    "addedAt": 1790853328819,
    "catalogAddedAt": 1790853328458,
    "progress": 0,
    "rediscover": false,
    "pages": 315,
    "publisher": "Charleston",
    "status": "read"
  },
  "mupfwey6h40p6": {
    "inOwnerLibrary": true,
    "addedAt": 1790853441521,
    "catalogAddedAt": 1790853441198,
    "progress": 0,
    "rediscover": false,
    "pages": 375,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mupfyq1s4dl78": {
    "inOwnerLibrary": true,
    "addedAt": 1790853549247,
    "catalogAddedAt": 1790853548896,
    "progress": 0,
    "rediscover": false,
    "pages": 394,
    "publisher": "XO",
    "status": "read"
  },
  "mupg485swxlqf": {
    "inOwnerLibrary": true,
    "addedAt": 1790853806070,
    "catalogAddedAt": 1790853805648,
    "progress": 0,
    "rediscover": false,
    "pages": 264,
    "publisher": "La Martinière",
    "status": "read"
  },
  "mupg5yagv8odb": {
    "inOwnerLibrary": true,
    "addedAt": 1790853886542,
    "catalogAddedAt": 1790853886168,
    "progress": 0,
    "rediscover": false,
    "pages": 378,
    "publisher": "Hauteville",
    "status": "read"
  },
  "mupg7t0gb5e5y": {
    "inOwnerLibrary": true,
    "addedAt": 1790853972973,
    "catalogAddedAt": 1790853972640,
    "progress": 0,
    "rediscover": false,
    "pages": 363,
    "publisher": "Belfond",
    "status": "read"
  },
  "mupgawqafuiqy": {
    "inOwnerLibrary": true,
    "addedAt": 1790854117866,
    "catalogAddedAt": 1790854117426,
    "progress": 0,
    "rediscover": false,
    "pages": 423,
    "publisher": "Charleston",
    "status": "read"
  },
  "mupghpaszekro": {
    "inOwnerLibrary": true,
    "addedAt": 1790854434823,
    "catalogAddedAt": 1790854434388,
    "progress": 0,
    "rediscover": false,
    "pages": 363,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mupgl7q2jh7ab": {
    "inOwnerLibrary": true,
    "addedAt": 1790854598720,
    "catalogAddedAt": 1790854598234,
    "progress": 0,
    "rediscover": false,
    "pages": 304,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "mupgomyv0xwf1": {
    "inOwnerLibrary": true,
    "addedAt": 1790854758352,
    "catalogAddedAt": 1790854757959,
    "progress": 0,
    "rediscover": false,
    "pages": 464,
    "publisher": "HarperCollins",
    "status": "read"
  },
  "mupgq0oyjo4lo": {
    "inOwnerLibrary": true,
    "addedAt": 1790854822812,
    "catalogAddedAt": 1790854822402,
    "progress": 0,
    "rediscover": false,
    "pages": 137,
    "publisher": "Slatkine",
    "status": "read"
  },
  "mupgxb2mr6kol": {
    "inOwnerLibrary": true,
    "addedAt": 1790855163021,
    "catalogAddedAt": 1790855162446,
    "progress": 0,
    "rediscover": false,
    "pages": 471,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mupgzyflatg0t": {
    "inOwnerLibrary": true,
    "addedAt": 1790855286450,
    "catalogAddedAt": 1790855286033,
    "progress": 0,
    "rediscover": false,
    "pages": 374,
    "publisher": "L'Oiseau noir",
    "status": "read"
  },
  "muph2auio5vpk": {
    "inOwnerLibrary": true,
    "addedAt": 1790855395809,
    "catalogAddedAt": 1790855395434,
    "progress": 0,
    "rediscover": false,
    "pages": 364,
    "publisher": "City",
    "status": "read"
  },
  "muph4ctkofwb6": {
    "inOwnerLibrary": true,
    "addedAt": 1790855491697,
    "catalogAddedAt": 1790855491304,
    "progress": 0,
    "rediscover": false,
    "pages": 416,
    "publisher": "Pocket",
    "status": "read"
  },
  "muphkoxe0ij4i": {
    "inOwnerLibrary": true,
    "addedAt": 1790856253929,
    "catalogAddedAt": 1790856253490,
    "progress": 0,
    "rediscover": false,
    "pages": 379,
    "publisher": "Pygmalion",
    "status": "read"
  },
  "muphnpzjzis35": {
    "inOwnerLibrary": true,
    "addedAt": 1790856395205,
    "catalogAddedAt": 1790856394831,
    "progress": 0,
    "rediscover": false,
    "pages": 443,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "muphqcdgl1j3y": {
    "inOwnerLibrary": true,
    "addedAt": 1790856517578,
    "catalogAddedAt": 1790856517156,
    "progress": 0,
    "rediscover": false,
    "pages": 304,
    "publisher": "Auto-édition",
    "status": "read"
  },
  "muphs3th74psa": {
    "inOwnerLibrary": true,
    "addedAt": 1790856599772,
    "catalogAddedAt": 1790856599381,
    "progress": 0,
    "rediscover": false,
    "pages": 324,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "muphxovnhxejs": {
    "inOwnerLibrary": true,
    "addedAt": 1790856860385,
    "catalogAddedAt": 1790856859955,
    "progress": 0,
    "rediscover": false,
    "pages": 480,
    "publisher": "Bragelonne",
    "status": "read"
  },
  "mupi0i1e79k7p": {
    "inOwnerLibrary": true,
    "addedAt": 1790856991410,
    "catalogAddedAt": 1790856991058,
    "progress": 0,
    "rediscover": false,
    "pages": 400,
    "publisher": "Marabout",
    "status": "read"
  },
  "mupi2pqdypnoj": {
    "inOwnerLibrary": true,
    "addedAt": 1790857094795,
    "catalogAddedAt": 1790857094341,
    "progress": 0,
    "rediscover": false,
    "pages": 443,
    "publisher": "Faubourg Marigny",
    "status": "read"
  },
  "mupi5800bd1mc": {
    "inOwnerLibrary": true,
    "addedAt": 1790857211669,
    "catalogAddedAt": 1790857211328,
    "progress": 0,
    "rediscover": false,
    "pages": 352,
    "publisher": "Robert Laffont",
    "status": "read"
  },
  "muv17dckpo8nx": {
    "inOwnerLibrary": true,
    "addedAt": 1791191555541,
    "catalogAddedAt": 1791191555156,
    "progress": 0,
    "rediscover": false,
    "pages": 222,
    "publisher": "Matin Calme",
    "status": "read"
  },
  "muv19l8i6xq4e": {
    "inOwnerLibrary": true,
    "addedAt": 1791191659089,
    "catalogAddedAt": 1791191658691,
    "progress": 0,
    "rediscover": false,
    "pages": 392,
    "publisher": "Le cherche midi",
    "status": "read"
  },
  "muv1bnyyg710n": {
    "inOwnerLibrary": true,
    "addedAt": 1791191755952,
    "catalogAddedAt": 1791191755546,
    "progress": 0,
    "rediscover": false,
    "pages": 480,
    "publisher": "Les Escales",
    "status": "read"
  },
  "muv1dexqxvuup": {
    "inOwnerLibrary": true,
    "addedAt": 1791191837580,
    "catalogAddedAt": 1791191837150,
    "progress": 0,
    "rediscover": false,
    "pages": 200,
    "publisher": "10/18",
    "status": "read"
  },
  "muv1fj7yk25ja": {
    "inOwnerLibrary": true,
    "addedAt": 1791191936412,
    "catalogAddedAt": 1791191936014,
    "progress": 0,
    "rediscover": false,
    "pages": 448,
    "publisher": "Nouvelles plumes",
    "status": "read"
  },
  "muv1hsgl42e6n": {
    "inOwnerLibrary": true,
    "addedAt": 1791192041830,
    "catalogAddedAt": 1791192041301,
    "progress": 0,
    "rediscover": false,
    "pages": 400,
    "publisher": "Denoël",
    "status": "read"
  },
  "muv1k05hr61kx": {
    "inOwnerLibrary": true,
    "addedAt": 1791192144949,
    "catalogAddedAt": 1791192144581,
    "progress": 0,
    "rediscover": false,
    "pages": 278,
    "publisher": "Bookmark",
    "status": "read"
  },
  "muv1m6e79fd4e": {
    "inOwnerLibrary": true,
    "addedAt": 1791192246383,
    "catalogAddedAt": 1791192245983,
    "progress": 0,
    "rediscover": false,
    "pages": 432,
    "publisher": "Actes sud",
    "status": "read"
  },
  "muv1oavmo0y91": {
    "inOwnerLibrary": true,
    "addedAt": 1791192345548,
    "catalogAddedAt": 1791192345106,
    "progress": 0,
    "rediscover": false,
    "pages": 443,
    "publisher": "Charleston",
    "status": "read"
  },
  "muv1rdrqm818a": {
    "inOwnerLibrary": true,
    "addedAt": 1791192489197,
    "catalogAddedAt": 1791192488822,
    "progress": 0,
    "rediscover": false,
    "pages": 409,
    "publisher": "HarperCollins",
    "status": "read"
  },
  "muv1t4ye89rxe": {
    "inOwnerLibrary": true,
    "addedAt": 1791192571190,
    "catalogAddedAt": 1791192570711,
    "progress": 0,
    "rediscover": false,
    "pages": 384,
    "publisher": "Prisma",
    "status": "read"
  },
  "muv1w8am5iqso": {
    "inOwnerLibrary": true,
    "addedAt": 1791192715393,
    "catalogAddedAt": 1791192715006,
    "progress": 0,
    "rediscover": false,
    "pages": 480,
    "publisher": "Récamier",
    "status": "read"
  },
  "muv1y417zjq1l": {
    "inOwnerLibrary": true,
    "addedAt": 1791192803394,
    "catalogAddedAt": 1791192802795,
    "progress": 0,
    "rediscover": false,
    "pages": 464,
    "publisher": "Charleston",
    "status": "read"
  },
  "muv1z4lvnhazu": {
    "inOwnerLibrary": true,
    "addedAt": 1791192850457,
    "catalogAddedAt": 1791192850195,
    "progress": 0,
    "rediscover": false,
    "pages": 480,
    "publisher": "Milady",
    "status": "read"
  },
  "muv23rdanac7u": {
    "inOwnerLibrary": true,
    "addedAt": 1791193066834,
    "catalogAddedAt": 1791193066318,
    "progress": 0,
    "rediscover": false,
    "pages": 320,
    "publisher": "Charleston",
    "status": "read"
  },
  "muv25calerbxd": {
    "inOwnerLibrary": true,
    "addedAt": 1791193140542,
    "catalogAddedAt": 1791193140093,
    "progress": 0,
    "rediscover": false,
    "pages": 552,
    "publisher": "Albin Michel",
    "status": "read"
  },
  "muv291ouko00z": {
    "inOwnerLibrary": true,
    "addedAt": 1791193313380,
    "catalogAddedAt": 1791193312974,
    "progress": 0,
    "rediscover": false,
    "pages": 480,
    "publisher": "Hauteville",
    "status": "read"
  },
  "muv2ft55szj4q": {
    "inOwnerLibrary": true,
    "addedAt": 1791193628876,
    "catalogAddedAt": 1791193628489,
    "progress": 0,
    "rediscover": false,
    "pages": 432,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "muv2hy6y5ncoi": {
    "inOwnerLibrary": true,
    "addedAt": 1791193728854,
    "catalogAddedAt": 1791193728346,
    "progress": 0,
    "rediscover": false,
    "pages": 288,
    "publisher": "Fleuve",
    "status": "read"
  },
  "muv2lnuixcsit": {
    "inOwnerLibrary": true,
    "addedAt": 1791193902007,
    "catalogAddedAt": 1791193901562,
    "progress": 0,
    "rediscover": false,
    "pages": 474,
    "publisher": "Les Presses de la Cité",
    "status": "read"
  },
  "muv2ng714stp8": {
    "inOwnerLibrary": true,
    "addedAt": 1791193985380,
    "catalogAddedAt": 1791193984957,
    "progress": 0,
    "rediscover": false,
    "pages": 379,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "muv2pn4f8wmfp": {
    "inOwnerLibrary": true,
    "addedAt": 1791194087698,
    "catalogAddedAt": 1791194087247,
    "progress": 0,
    "rediscover": false,
    "pages": 304,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "muv2s5j4dh0pm": {
    "inOwnerLibrary": true,
    "addedAt": 1791194206112,
    "catalogAddedAt": 1791194204416,
    "progress": 0,
    "rediscover": false,
    "pages": 468,
    "publisher": "Les Escales",
    "status": "read"
  },
  "muv2ut6imb0o2": {
    "inOwnerLibrary": true,
    "addedAt": 1791194328709,
    "catalogAddedAt": 1791194328378,
    "progress": 0,
    "rediscover": false,
    "pages": 384,
    "publisher": "Hugo & Cie",
    "status": "read"
  },
  "muv2wo3tf7f14": {
    "inOwnerLibrary": true,
    "addedAt": 1791194415705,
    "catalogAddedAt": 1791194415113,
    "progress": 0,
    "rediscover": false,
    "pages": 427,
    "publisher": "Charleston",
    "status": "read"
  },
  "muv2yo7fjlyr5": {
    "inOwnerLibrary": true,
    "addedAt": 1791194509062,
    "catalogAddedAt": 1791194508555,
    "progress": 0,
    "rediscover": false,
    "pages": 320,
    "publisher": "Seuil",
    "status": "read"
  },
  "muv311a54wh4g": {
    "inOwnerLibrary": true,
    "addedAt": 1791194619194,
    "catalogAddedAt": 1791194618813,
    "progress": 0,
    "rediscover": false,
    "pages": 459,
    "publisher": "Métailié",
    "status": "read"
  },
  "muv362n9cpas1": {
    "inOwnerLibrary": true,
    "addedAt": 1791194854282,
    "catalogAddedAt": 1791194853862,
    "progress": 0,
    "rediscover": false,
    "pages": 340,
    "publisher": "Fleuve",
    "status": "read"
  },
  "muv3ckkcyx67u": {
    "inOwnerLibrary": true,
    "addedAt": 1791195157455,
    "catalogAddedAt": 1791195157020,
    "progress": 0,
    "rediscover": false,
    "pages": 448,
    "publisher": "Métailié",
    "status": "read"
  },
  "muv3eq5g7mgp6": {
    "inOwnerLibrary": true,
    "addedAt": 1791195257917,
    "catalogAddedAt": 1791195257572,
    "progress": 0,
    "rediscover": false,
    "pages": 552,
    "publisher": "Belfond",
    "status": "read"
  },
  "muv3gln4m4aiu": {
    "inOwnerLibrary": true,
    "addedAt": 1791195345413,
    "catalogAddedAt": 1791195345040,
    "progress": 0,
    "rediscover": false,
    "pages": 471,
    "publisher": "Charleston",
    "status": "read"
  },
  "muv3hnh76d6h0": {
    "inOwnerLibrary": true,
    "addedAt": 1791195394336,
    "catalogAddedAt": 1791195394075,
    "progress": 0,
    "rediscover": false,
    "pages": 28,
    "publisher": "XO",
    "status": "read"
  },
  "muv3jbgkdh5x8": {
    "inOwnerLibrary": true,
    "addedAt": 1791195472205,
    "catalogAddedAt": 1791195471812,
    "progress": 0,
    "rediscover": false,
    "pages": 391,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "muv3li1ag11qx": {
    "inOwnerLibrary": true,
    "addedAt": 1791195574034,
    "catalogAddedAt": 1791195573646,
    "progress": 0,
    "rediscover": false,
    "pages": 318,
    "publisher": "Fleuve",
    "status": "read"
  },
  "muv7aft0rgmpe": {
    "inOwnerLibrary": true,
    "addedAt": 1791201776548,
    "catalogAddedAt": 1791201776004,
    "dateLecture": "2026-10-04",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3.5,
    "lastProgressUpdate": 1792658975086,
    "rediscover": false,
    "pages": 368,
    "publisher": "Maison Pop",
    "status": "read"
  },
  "muv7curjsvbja": {
    "inOwnerLibrary": true,
    "addedAt": 1791201889053,
    "catalogAddedAt": 1791201888703,
    "dateLecture": "2026-10-02",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3.5,
    "lastProgressUpdate": 1791893269744,
    "rediscover": false,
    "pages": 315,
    "publisher": "La Martinière",
    "status": "read"
  },
  "muv7fyat1c2yt": {
    "inOwnerLibrary": true,
    "addedAt": 1791202034382,
    "catalogAddedAt": 1791202033253,
    "dateLecture": "2026-09-30",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1792658769760,
    "rediscover": false,
    "pages": 348,
    "publisher": "XO",
    "status": "read"
  },
  "muv7gxv30b12z": {
    "inOwnerLibrary": true,
    "addedAt": 1791202079765,
    "catalogAddedAt": 1791202079343,
    "dateLecture": "2026-09-27",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3.5,
    "lastProgressUpdate": 1792658604729,
    "rediscover": false,
    "pages": 304,
    "publisher": "Seuil",
    "status": "read"
  },
  "muv7jrmh83fii": {
    "inOwnerLibrary": true,
    "addedAt": 1791202211745,
    "catalogAddedAt": 1791202211225,
    "dateLecture": "2026-10-07",
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1792659140365,
    "rediscover": false,
    "pages": 368,
    "publisher": "Les Escales",
    "status": "read"
  },
  "muv9qv98d5i5c": {
    "inOwnerLibrary": true,
    "addedAt": 1791205902429,
    "catalogAddedAt": 1791205901756,
    "progress": 0,
    "rediscover": false,
    "pages": 160,
    "publisher": "La Croisée",
    "status": "wishlist"
  },
  "muv9sfo8vutq8": {
    "inOwnerLibrary": true,
    "addedAt": 1791205975566,
    "catalogAddedAt": 1791205974872,
    "progress": 0,
    "rediscover": false,
    "pages": 238,
    "publisher": "123",
    "status": "wishlist"
  },
  "muv9wv5s5unb3": {
    "inOwnerLibrary": true,
    "addedAt": 1791206182062,
    "catalogAddedAt": 1791206181568,
    "progress": 0,
    "rediscover": false,
    "pages": 224,
    "publisher": "Styx",
    "status": "wishlist"
  },
  "muv9zjirmaev1": {
    "inOwnerLibrary": true,
    "addedAt": 1791206306985,
    "catalogAddedAt": 1791206306451,
    "progress": 0,
    "rediscover": false,
    "pages": 384,
    "publisher": "Fleuve",
    "status": "wishlist"
  },
  "mv6n3yq4khemw": {
    "inOwnerLibrary": true,
    "addedAt": 1791893476140,
    "catalogAddedAt": 1791893475724,
    "dateLecture": "2026-10-10",
    "progress": 100,
    "currentPage": 0,
    "myRating": 3,
    "lastProgressUpdate": 1792659340056,
    "rediscover": false,
    "pages": 368,
    "publisher": "HarperCollins",
    "status": "read"
  },
  "mv6n57qax88vm": {
    "inOwnerLibrary": true,
    "addedAt": 1791893534624,
    "catalogAddedAt": 1791893534050,
    "dateLecture": "2026-10-12",
    "progress": 100,
    "currentPage": 0,
    "myRating": 5,
    "lastProgressUpdate": 1792659503997,
    "rediscover": false,
    "pages": 432,
    "publisher": "Les presses de la cité",
    "status": "read"
  },
  "mv6n7o7jjnzn8": {
    "inOwnerLibrary": true,
    "addedAt": 1791893649087,
    "catalogAddedAt": 1791893648720,
    "dateLecture": "2026-10-12",
    "progress": 100,
    "currentPage": 0,
    "myRating": 2,
    "lastProgressUpdate": 1791902461830,
    "rediscover": false,
    "pages": 190,
    "publisher": "Le soir venu",
    "status": "read"
  },
  "mv6ndhzp2k7w8": {
    "inOwnerLibrary": true,
    "addedAt": 1791893921538,
    "catalogAddedAt": 1791893920597,
    "dateLecture": "2026-10-15",
    "progress": 100,
    "currentPage": 304,
    "myRating": 4,
    "lastProgressUpdate": 1792659881600,
    "rediscover": false,
    "pages": 460,
    "publisher": "Faubourg Marigny",
    "status": "read"
  },
  "mvapbw0q5ue92": {
    "inOwnerLibrary": true,
    "addedAt": 1792139069806,
    "catalogAddedAt": 1792139069402,
    "dateLecture": "2025-10-18",
    "progress": 100,
    "currentPage": 104,
    "myRating": 4,
    "lastProgressUpdate": 1792660052488,
    "rediscover": false,
    "pages": 416,
    "publisher": "Hauteville",
    "status": "read"
  },
  "mvfjml062cqm7": {
    "inOwnerLibrary": true,
    "addedAt": 1792431822177,
    "catalogAddedAt": 1792431821526,
    "dateLecture": "2026-10-20",
    "progress": 100,
    "currentPage": 120,
    "myRating": 3,
    "lastProgressUpdate": 1792660216464,
    "rediscover": false,
    "pages": 240,
    "publisher": "Nami",
    "status": "read"
  },
  "mvi54b7bzd1sq": {
    "inOwnerLibrary": true,
    "addedAt": 1792588853499,
    "catalogAddedAt": 1792588852919,
    "dateLecture": "2026-10-23",
    "progress": 100,
    "currentPage": 300,
    "myRating": 4,
    "lastProgressUpdate": 1792778083949,
    "rediscover": false,
    "pages": 416,
    "publisher": "Hauteville",
    "status": "read"
  },
  "mvm4yyvvhnrj1": {
    "inOwnerLibrary": true,
    "addedAt": 1792830468867,
    "catalogAddedAt": 1792830468380,
    "dateLecture": "2026-10-26",
    "progress": 100,
    "currentPage": 360,
    "myRating": 0,
    "lastProgressUpdate": 1793045219866,
    "rediscover": false,
    "pages": 462,
    "publisher": "Marabout",
    "status": "read"
  },
  "mvpag0bsmv6np": {
    "inOwnerLibrary": true,
    "addedAt": 1793021060419,
    "catalogAddedAt": 1793021060008,
    "progress": 0,
    "rediscover": false,
    "pages": 329,
    "publisher": "Robert Laffont",
    "status": "read"
  },
  "mvpaiedvqtti7": {
    "inOwnerLibrary": true,
    "addedAt": 1793021171977,
    "catalogAddedAt": 1793021171539,
    "progress": 0,
    "rediscover": false,
    "pages": 416,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mvpal4wvtme69": {
    "inOwnerLibrary": true,
    "addedAt": 1793021299681,
    "catalogAddedAt": 1793021299231,
    "progress": 0,
    "rediscover": false,
    "pages": 383,
    "publisher": "French pulp",
    "status": "read"
  },
  "mvpap3cxjo6rg": {
    "inOwnerLibrary": true,
    "addedAt": 1793021484571,
    "catalogAddedAt": 1793021483842,
    "progress": 0,
    "rediscover": false,
    "pages": 448,
    "publisher": "Le cherche midi",
    "status": "read"
  },
  "mvpasr2b8rtje": {
    "inOwnerLibrary": true,
    "addedAt": 1793021655199,
    "catalogAddedAt": 1793021654531,
    "progress": 0,
    "rediscover": false,
    "pages": 496,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "mvpax98obaog5": {
    "inOwnerLibrary": true,
    "addedAt": 1793021865266,
    "catalogAddedAt": 1793021864712,
    "progress": 0,
    "rediscover": false,
    "pages": 352,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "mvpb2la881996": {
    "inOwnerLibrary": true,
    "addedAt": 1793022114174,
    "catalogAddedAt": 1793022113600,
    "progress": 0,
    "rediscover": false,
    "pages": 416,
    "publisher": "Hugo Thriller",
    "status": "read"
  },
  "mvpb52zgi1h4x": {
    "inOwnerLibrary": true,
    "addedAt": 1793022231613,
    "catalogAddedAt": 1793022229852,
    "progress": 0,
    "rediscover": false,
    "pages": 407,
    "publisher": "Faubourg Marigny",
    "status": "read"
  },
  "mvpb7za90ec3f": {
    "inOwnerLibrary": true,
    "addedAt": 1793022365742,
    "catalogAddedAt": 1793022365025,
    "progress": 0,
    "rediscover": false,
    "pages": 304,
    "publisher": "Seuil",
    "status": "read"
  },
  "mvpbatftyhdq7": {
    "inOwnerLibrary": true,
    "addedAt": 1793022498178,
    "catalogAddedAt": 1793022497417,
    "progress": 0,
    "rediscover": false,
    "pages": 355,
    "publisher": "Plon",
    "status": "read"
  },
  "mvpbdgt9zxtt2": {
    "inOwnerLibrary": true,
    "addedAt": 1793022621687,
    "catalogAddedAt": 1793022621021,
    "progress": 0,
    "rediscover": false,
    "pages": 464,
    "publisher": "Robert Laffont",
    "status": "read"
  },
  "mvpbfstnm5jq6": {
    "inOwnerLibrary": true,
    "addedAt": 1793022731109,
    "catalogAddedAt": 1793022729900,
    "progress": 0,
    "rediscover": false,
    "pages": 336,
    "publisher": "Albin Michel",
    "status": "read"
  },
  "mvpbjbxj4amsl": {
    "inOwnerLibrary": true,
    "addedAt": 1793022895336,
    "catalogAddedAt": 1793022894631,
    "progress": 0,
    "rediscover": false,
    "pages": 424,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "mvpbm4rsf3dch": {
    "inOwnerLibrary": true,
    "addedAt": 1793023025919,
    "catalogAddedAt": 1793023025320,
    "progress": 0,
    "rediscover": false,
    "pages": 360,
    "publisher": "Albin Michel",
    "status": "read"
  },
  "mvpbp8sg9f2ic": {
    "inOwnerLibrary": true,
    "addedAt": 1793023171178,
    "catalogAddedAt": 1793023170496,
    "progress": 0,
    "rediscover": false,
    "pages": 320,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mvpbs7jmb32yr": {
    "inOwnerLibrary": true,
    "addedAt": 1793023309475,
    "catalogAddedAt": 1793023308850,
    "progress": 0,
    "rediscover": false,
    "pages": 496,
    "publisher": "Flammarion",
    "status": "read"
  },
  "mvpeygjvh1b3f": {
    "inOwnerLibrary": true,
    "addedAt": 1793028640458,
    "catalogAddedAt": 1793028639307,
    "progress": 0,
    "rediscover": false,
    "pages": 336,
    "publisher": "Charleston",
    "status": "read"
  },
  "mvpf2xtemjw5q": {
    "inOwnerLibrary": true,
    "addedAt": 1793028848831,
    "catalogAddedAt": 1793028848306,
    "progress": 0,
    "rediscover": false,
    "pages": 144,
    "publisher": "Flammarion",
    "status": "read"
  },
  "mvpf7hggjbvol": {
    "inOwnerLibrary": true,
    "addedAt": 1793029061036,
    "catalogAddedAt": 1793029060384,
    "progress": 0,
    "rediscover": false,
    "pages": 12,
    "publisher": "Ska",
    "status": "read"
  },
  "mvpfa78l77r6w": {
    "inOwnerLibrary": true,
    "addedAt": 1793029187601,
    "catalogAddedAt": 1793029187109,
    "progress": 0,
    "rediscover": false,
    "pages": 576,
    "publisher": "Albin Michel",
    "status": "read"
  },
  "mvpfctz0ezugr": {
    "inOwnerLibrary": true,
    "addedAt": 1793029310321,
    "catalogAddedAt": 1793029309884,
    "progress": 0,
    "rediscover": false,
    "pages": 395,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mvqhby9yjr9pl": {
    "inOwnerLibrary": true,
    "addedAt": 1793093094744,
    "catalogAddedAt": 1793093094214,
    "progress": 0,
    "rediscover": false,
    "pages": 333,
    "publisher": "L'Iconoclaste",
    "status": "read"
  },
  "mvqhdx4u9vlgc": {
    "inOwnerLibrary": true,
    "addedAt": 1793093186472,
    "catalogAddedAt": 1793093186046,
    "progress": 100,
    "currentPage": 0,
    "myRating": 2,
    "lastProgressUpdate": 1794489904230,
    "rediscover": false,
    "pages": 216,
    "publisher": "Editions du Rocher",
    "status": "read"
  },
  "mvqhhk4yc0spi": {
    "inOwnerLibrary": true,
    "addedAt": 1793093356278,
    "catalogAddedAt": 1793093355826,
    "progress": 0,
    "rediscover": false,
    "pages": 378,
    "publisher": "HarperCollins",
    "status": "read"
  },
  "mvqhm7us4djd9": {
    "inOwnerLibrary": true,
    "addedAt": 1793093573688,
    "catalogAddedAt": 1793093573189,
    "progress": 100,
    "currentPage": 0,
    "myRating": 2,
    "lastProgressUpdate": 1794489725943,
    "rediscover": false,
    "pages": 312,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mvqhs4voqtjvd": {
    "inOwnerLibrary": true,
    "addedAt": 1793093849740,
    "catalogAddedAt": 1793093849268,
    "progress": 100,
    "currentPage": 0,
    "myRating": 2.5,
    "lastProgressUpdate": 1794489510226,
    "rediscover": false,
    "pages": 200,
    "publisher": "Albin Michel",
    "status": "read"
  },
  "mvqhvezcbw03p": {
    "inOwnerLibrary": true,
    "addedAt": 1793094003035,
    "catalogAddedAt": 1793094002328,
    "progress": 0,
    "rediscover": false,
    "pages": 320,
    "publisher": "Albin Michel",
    "status": "read"
  },
  "mvqhzoljr3cam": {
    "inOwnerLibrary": true,
    "addedAt": 1793094201929,
    "catalogAddedAt": 1793094201415,
    "progress": 0,
    "rediscover": false,
    "pages": 385,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "mvqi2fflb1hf9": {
    "inOwnerLibrary": true,
    "addedAt": 1793094329958,
    "catalogAddedAt": 1793094329505,
    "progress": 0,
    "rediscover": false,
    "pages": 360,
    "publisher": "Robert Laffont",
    "status": "read"
  },
  "mvqi7ams4670n": {
    "inOwnerLibrary": true,
    "addedAt": 1793094556979,
    "catalogAddedAt": 1793094556564,
    "progress": 100,
    "currentPage": 0,
    "myRating": 3.5,
    "lastProgressUpdate": 1794489686525,
    "rediscover": false,
    "pages": 350,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "mvqiaxgs9navm": {
    "inOwnerLibrary": true,
    "addedAt": 1793094726670,
    "catalogAddedAt": 1793094726124,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1794489359334,
    "rediscover": false,
    "pages": 350,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "mvqn2pbfdhkqu": {
    "inOwnerLibrary": true,
    "addedAt": 1793102740889,
    "catalogAddedAt": 1793102740395,
    "dateLecture": "2026-10-31",
    "progress": 100,
    "currentPage": 384,
    "myRating": 2.5,
    "lastProgressUpdate": 1796823072961,
    "rediscover": false,
    "pages": 480,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "mvz1yq71c43nl": {
    "inOwnerLibrary": true,
    "addedAt": 1793611479017,
    "catalogAddedAt": 1793611478557,
    "progress": 0,
    "currentPage": 303,
    "myRating": 0,
    "lastProgressUpdate": 1794217087871,
    "rediscover": false,
    "pages": 496,
    "publisher": "Albin Michel",
    "status": "abandoned"
  },
  "mw0kad0ykcdfs": {
    "inOwnerLibrary": true,
    "addedAt": 1793702721050,
    "catalogAddedAt": 1793702720626,
    "progress": 0,
    "rediscover": false,
    "pages": 288,
    "publisher": "City",
    "status": "read"
  },
  "mw0kcv1ib0a6i": {
    "inOwnerLibrary": true,
    "addedAt": 1793702837806,
    "catalogAddedAt": 1793702837286,
    "progress": 0,
    "rediscover": false,
    "pages": 324,
    "publisher": "Masque",
    "status": "read"
  },
  "mw0kf3e9q9nxf": {
    "inOwnerLibrary": true,
    "addedAt": 1793702941885,
    "catalogAddedAt": 1793702941426,
    "progress": 0,
    "rediscover": false,
    "pages": 322,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "mw0kh5ywildep": {
    "inOwnerLibrary": true,
    "addedAt": 1793703038445,
    "catalogAddedAt": 1793703038072,
    "progress": 100,
    "currentPage": 0,
    "myRating": 2,
    "lastProgressUpdate": 1794489216599,
    "rediscover": false,
    "pages": 576,
    "publisher": "Milady",
    "status": "read"
  },
  "mw0kj37u2imka": {
    "inOwnerLibrary": true,
    "addedAt": 1793703128242,
    "catalogAddedAt": 1793703127818,
    "progress": 0,
    "rediscover": false,
    "pages": 336,
    "publisher": "Prisma",
    "status": "read"
  },
  "mw0kkilmw9wee": {
    "inOwnerLibrary": true,
    "addedAt": 1793703194819,
    "catalogAddedAt": 1793703194410,
    "progress": 100,
    "currentPage": 0,
    "myRating": 2,
    "lastProgressUpdate": 1794489185036,
    "rediscover": false,
    "pages": 304,
    "publisher": "Rouergue",
    "status": "read"
  },
  "mw0ko59njp1lu": {
    "inOwnerLibrary": true,
    "addedAt": 1793703364266,
    "catalogAddedAt": 1793703363755,
    "progress": 0,
    "rediscover": false,
    "pages": 462,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "mw0kr9gk92t3g": {
    "inOwnerLibrary": true,
    "addedAt": 1793703509689,
    "catalogAddedAt": 1793703509156,
    "progress": 100,
    "currentPage": 0,
    "myRating": 3,
    "lastProgressUpdate": 1794488987058,
    "rediscover": false,
    "pages": 299,
    "publisher": "Harlequin",
    "status": "read"
  },
  "mw0ksyxlhit41": {
    "inOwnerLibrary": true,
    "addedAt": 1793703589358,
    "catalogAddedAt": 1793703588825,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1794488880165,
    "rediscover": false,
    "pages": 384,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "mw0kuuj60vy1e": {
    "inOwnerLibrary": true,
    "addedAt": 1793703676853,
    "catalogAddedAt": 1793703676434,
    "progress": 0,
    "rediscover": false,
    "pages": 288,
    "publisher": "Slatkine & Cie",
    "status": "read"
  },
  "mw0mm9ndx2fux": {
    "inOwnerLibrary": true,
    "addedAt": 1793706635823,
    "catalogAddedAt": 1793706635353,
    "progress": 0,
    "rediscover": false,
    "pages": 224,
    "publisher": "Le livre de poche",
    "status": "read"
  },
  "mw0mq100kal8i": {
    "inOwnerLibrary": true,
    "addedAt": 1793706811165,
    "catalogAddedAt": 1793706810769,
    "progress": 0,
    "rediscover": false,
    "pages": 480,
    "publisher": "Robert Laffont",
    "status": "read"
  },
  "mw0mridp3ja1m": {
    "inOwnerLibrary": true,
    "addedAt": 1793706880503,
    "catalogAddedAt": 1793706879949,
    "progress": 0,
    "rediscover": false,
    "pages": 372,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "mw0mu2arc6qgj": {
    "inOwnerLibrary": true,
    "addedAt": 1793706999403,
    "catalogAddedAt": 1793706999075,
    "progress": 0,
    "rediscover": false,
    "pages": 407,
    "publisher": "Albin Michel",
    "status": "read"
  },
  "mw0mwcaz0dwz8": {
    "inOwnerLibrary": true,
    "addedAt": 1793707105718,
    "catalogAddedAt": 1793707105355,
    "progress": 0,
    "rediscover": false,
    "pages": 256,
    "publisher": "Pygmalion",
    "status": "read"
  },
  "mw25zalk8ush6": {
    "inOwnerLibrary": true,
    "addedAt": 1793799622539,
    "catalogAddedAt": 1793799621992,
    "progress": 0,
    "rediscover": false,
    "pages": 338,
    "publisher": "Cherry Publishing",
    "status": "read"
  },
  "mw260t0s4bfqr": {
    "inOwnerLibrary": true,
    "addedAt": 1793799692943,
    "catalogAddedAt": 1793799692524,
    "progress": 100,
    "currentPage": 0,
    "myRating": 2,
    "lastProgressUpdate": 1794488594319,
    "rediscover": false,
    "pages": 378,
    "publisher": "Charleston",
    "status": "read"
  },
  "mw263fuugtnyl": {
    "inOwnerLibrary": true,
    "addedAt": 1793799815932,
    "catalogAddedAt": 1793799815430,
    "progress": 100,
    "currentPage": 0,
    "myRating": 2.5,
    "lastProgressUpdate": 1794488452829,
    "rediscover": false,
    "pages": 576,
    "publisher": "Albin Michel",
    "status": "read"
  },
  "mw267zft5lr5g": {
    "inOwnerLibrary": true,
    "addedAt": 1793800027941,
    "catalogAddedAt": 1793800027433,
    "progress": 0,
    "rediscover": false,
    "pages": 456,
    "publisher": "JC Lattès",
    "status": "read"
  },
  "mw26aank2x68t": {
    "inOwnerLibrary": true,
    "addedAt": 1793800135669,
    "catalogAddedAt": 1793800135280,
    "progress": 0,
    "rediscover": false,
    "pages": 571,
    "publisher": "La Table ronde",
    "status": "read"
  },
  "mw2ft8ptif0oe": {
    "inOwnerLibrary": true,
    "addedAt": 1793816136319,
    "catalogAddedAt": 1793816135777,
    "progress": 0,
    "rediscover": false,
    "pages": 640,
    "publisher": "Flammarion",
    "status": "read"
  },
  "mw2fvlhrqtmpd": {
    "inOwnerLibrary": true,
    "addedAt": 1793816246119,
    "catalogAddedAt": 1793816245647,
    "progress": 100,
    "currentPage": 0,
    "myRating": 3,
    "lastProgressUpdate": 1794488235767,
    "rediscover": false,
    "pages": 459,
    "publisher": "Gros Caillou",
    "status": "read"
  },
  "mw2fx802e4bn6": {
    "inOwnerLibrary": true,
    "addedAt": 1793816321931,
    "catalogAddedAt": 1793816321474,
    "progress": 0,
    "rediscover": false,
    "pages": 384,
    "publisher": "Belfond",
    "status": "read"
  },
  "mw2fzlfkc4vra": {
    "inOwnerLibrary": true,
    "addedAt": 1793816432595,
    "catalogAddedAt": 1793816432192,
    "progress": 100,
    "currentPage": 0,
    "myRating": 3.5,
    "lastProgressUpdate": 1794488161883,
    "rediscover": false,
    "pages": 384,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "mw2g23yguafyd": {
    "inOwnerLibrary": true,
    "addedAt": 1793816549957,
    "catalogAddedAt": 1793816549513,
    "progress": 0,
    "rediscover": false,
    "pages": 288,
    "publisher": "Robert Laffont",
    "status": "read"
  },
  "mw661laoou35e": {
    "inOwnerLibrary": true,
    "addedAt": 1794041595039,
    "catalogAddedAt": 1794041593872,
    "dateLecture": "2026-11-08",
    "progress": 100,
    "currentPage": 128,
    "myRating": 0,
    "lastProgressUpdate": 1794148448691,
    "rediscover": false,
    "pages": 320,
    "publisher": "Récamier",
    "status": "read"
  },
  "mw92jxr0nlkej": {
    "inOwnerLibrary": true,
    "addedAt": 1794217130127,
    "catalogAddedAt": 1794217129884,
    "dateLecture": "2026-10-09",
    "progress": 100,
    "currentPage": 104,
    "myRating": 0,
    "lastProgressUpdate": 1794408092286,
    "rediscover": false,
    "pages": 307,
    "publisher": "Belladone",
    "status": "read"
  },
  "mw92t6i5nvzih": {
    "inOwnerLibrary": true,
    "addedAt": 1794217561730,
    "catalogAddedAt": 1794217561133,
    "progress": 100,
    "currentPage": 0,
    "myRating": 3.5,
    "lastProgressUpdate": 1794488108406,
    "rediscover": false,
    "pages": 296,
    "publisher": "La Martinière",
    "status": "read"
  },
  "mw92uzkmi5msq": {
    "inOwnerLibrary": true,
    "addedAt": 1794217645853,
    "catalogAddedAt": 1794217645462,
    "progress": 100,
    "currentPage": 0,
    "myRating": 1,
    "lastProgressUpdate": 1794488057434,
    "rediscover": false,
    "pages": 556,
    "publisher": "Le cherche midi",
    "status": "read"
  },
  "mw92wn8zg9yss": {
    "inOwnerLibrary": true,
    "addedAt": 1794217723168,
    "catalogAddedAt": 1794217722803,
    "progress": 0,
    "rediscover": false,
    "pages": 416,
    "publisher": "J'ai lu",
    "status": "read"
  },
  "mw92ylp3drq0y": {
    "inOwnerLibrary": true,
    "addedAt": 1794217814465,
    "catalogAddedAt": 1794217814103,
    "progress": 0,
    "rediscover": false,
    "pages": 438,
    "publisher": "Belfond",
    "status": "read"
  },
  "mw93140vsuo82": {
    "inOwnerLibrary": true,
    "addedAt": 1794217931745,
    "catalogAddedAt": 1794217931167,
    "progress": 0,
    "rediscover": false,
    "pages": 341,
    "publisher": "Pocket",
    "status": "read"
  },
  "mw934090g1j9i": {
    "inOwnerLibrary": true,
    "addedAt": 1794218066680,
    "catalogAddedAt": 1794218066244,
    "progress": 0,
    "rediscover": false,
    "pages": 190,
    "publisher": "Masque",
    "status": "read"
  },
  "mw935epji9l9o": {
    "inOwnerLibrary": true,
    "addedAt": 1794218132067,
    "catalogAddedAt": 1794218131639,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1794487984818,
    "rediscover": false,
    "pages": 587,
    "publisher": "Archipoche",
    "status": "read"
  },
  "mw9377gho05x1": {
    "inOwnerLibrary": true,
    "addedAt": 1794218215983,
    "catalogAddedAt": 1794218215554,
    "progress": 0,
    "rediscover": false,
    "pages": 379,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "mw93camoqw6vs": {
    "inOwnerLibrary": true,
    "addedAt": 1794218453691,
    "catalogAddedAt": 1794218452944,
    "progress": 0,
    "rediscover": false,
    "pages": 331,
    "publisher": "Belfond",
    "status": "read"
  },
  "mw93dek2ilx28": {
    "inOwnerLibrary": true,
    "addedAt": 1794218505018,
    "catalogAddedAt": 1794218504690,
    "progress": 100,
    "currentPage": 0,
    "myRating": 1.5,
    "lastProgressUpdate": 1794487751071,
    "rediscover": false,
    "pages": 176,
    "publisher": "Rocher",
    "status": "read"
  },
  "mw93ga0epvi4k": {
    "inOwnerLibrary": true,
    "addedAt": 1794218639256,
    "catalogAddedAt": 1794218638766,
    "progress": 100,
    "currentPage": 0,
    "myRating": 3,
    "lastProgressUpdate": 1794487796018,
    "rediscover": false,
    "pages": 445,
    "publisher": "Denoël",
    "status": "read"
  },
  "mw93imc1zduy0": {
    "inOwnerLibrary": true,
    "addedAt": 1794218748478,
    "catalogAddedAt": 1794218748049,
    "progress": 0,
    "rediscover": false,
    "pages": 330,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "mw93msn1zok65": {
    "inOwnerLibrary": true,
    "addedAt": 1794218943409,
    "catalogAddedAt": 1794218942845,
    "progress": 0,
    "rediscover": false,
    "pages": 271,
    "publisher": "L'Iconoclaste",
    "status": "read"
  },
  "mw93pm1vb2k9d": {
    "inOwnerLibrary": true,
    "addedAt": 1794219074699,
    "catalogAddedAt": 1794219074275,
    "progress": 0,
    "rediscover": false,
    "pages": 396,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "mw93rt9ap2dkz": {
    "inOwnerLibrary": true,
    "addedAt": 1794219177429,
    "catalogAddedAt": 1794219176926,
    "progress": 0,
    "rediscover": false,
    "pages": 306,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mw93tcipenq57": {
    "inOwnerLibrary": true,
    "addedAt": 1794219249061,
    "catalogAddedAt": 1794219248545,
    "progress": 0,
    "rediscover": false,
    "pages": 192,
    "publisher": "Galmeister",
    "status": "read"
  },
  "mw93yu5pf9ck6": {
    "inOwnerLibrary": true,
    "addedAt": 1794219505219,
    "catalogAddedAt": 1794219504685,
    "progress": 100,
    "currentPage": 0,
    "myRating": 2,
    "lastProgressUpdate": 1794487625723,
    "rediscover": false,
    "pages": 399,
    "publisher": "City",
    "status": "read"
  },
  "mw9409rkpekio": {
    "inOwnerLibrary": false,
    "catalogAddedAt": 1794219571568,
    "pages": 224,
    "publisher": "J'ai lu",
    "status": "unknown"
  },
  "mw9431dl0xb4v": {
    "inOwnerLibrary": true,
    "addedAt": 1794219701086,
    "catalogAddedAt": 1794219700665,
    "progress": 0,
    "rediscover": false,
    "pages": 431,
    "publisher": "Robert Laffont",
    "status": "read"
  },
  "mw945hhsn2tv9": {
    "inOwnerLibrary": true,
    "addedAt": 1794219815270,
    "catalogAddedAt": 1794219814864,
    "progress": 0,
    "rediscover": false,
    "pages": 488,
    "publisher": "Au diable Vauvert",
    "status": "read"
  },
  "mw94bw4mvl2lc": {
    "inOwnerLibrary": true,
    "addedAt": 1794220114183,
    "catalogAddedAt": 1794220113766,
    "progress": 0,
    "rediscover": false,
    "pages": 348,
    "publisher": "Hugo & Cie",
    "status": "read"
  },
  "mw94hcezju42d": {
    "inOwnerLibrary": true,
    "addedAt": 1794220368669,
    "catalogAddedAt": 1794220368155,
    "progress": 0,
    "rediscover": false,
    "pages": 492,
    "publisher": "La Martinière",
    "status": "read"
  },
  "mw94k4h7vi6y6": {
    "inOwnerLibrary": true,
    "addedAt": 1794220498252,
    "catalogAddedAt": 1794220497836,
    "progress": 0,
    "rediscover": false,
    "pages": 298,
    "publisher": "Hugo & Cie",
    "status": "read"
  },
  "mw94mj7dbdi5k": {
    "inOwnerLibrary": true,
    "addedAt": 1794220610649,
    "catalogAddedAt": 1794220610233,
    "progress": 100,
    "currentPage": 0,
    "myRating": 2,
    "lastProgressUpdate": 1794487445614,
    "rediscover": false,
    "pages": 480,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "mw94od3rn855g": {
    "inOwnerLibrary": true,
    "addedAt": 1794220696051,
    "catalogAddedAt": 1794220695639,
    "progress": 0,
    "rediscover": false,
    "pages": 256,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "mw94pqz2weadx": {
    "inOwnerLibrary": true,
    "addedAt": 1794220760648,
    "catalogAddedAt": 1794220760270,
    "progress": 0,
    "rediscover": false,
    "pages": 253,
    "publisher": "Anne Carrière",
    "status": "read"
  },
  "mw94saitvwtww": {
    "inOwnerLibrary": true,
    "addedAt": 1794220879365,
    "catalogAddedAt": 1794220878917,
    "progress": 0,
    "rediscover": false,
    "pages": 175,
    "publisher": "Albin Michel",
    "status": "read"
  },
  "mw94uo1v0bz2g": {
    "inOwnerLibrary": true,
    "addedAt": 1794220990167,
    "catalogAddedAt": 1794220989763,
    "progress": 0,
    "rediscover": false,
    "pages": 386,
    "publisher": "Nouvelles plumes",
    "status": "read"
  },
  "mw950wk3obyg4": {
    "inOwnerLibrary": true,
    "addedAt": 1794221281201,
    "catalogAddedAt": 1794221280723,
    "progress": 0,
    "rediscover": false,
    "pages": 366,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "mw953nap28y1g": {
    "inOwnerLibrary": true,
    "addedAt": 1794221409230,
    "catalogAddedAt": 1794221408689,
    "progress": 0,
    "rediscover": false,
    "pages": 508,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "mw955vy8ur6k0": {
    "inOwnerLibrary": true,
    "addedAt": 1794221513679,
    "catalogAddedAt": 1794221513216,
    "progress": 0,
    "rediscover": false,
    "pages": 416,
    "publisher": "Milady",
    "status": "read"
  },
  "mw99svqykr6xq": {
    "inOwnerLibrary": true,
    "addedAt": 1794229305540,
    "catalogAddedAt": 1794229304506,
    "progress": 0,
    "rediscover": false,
    "pages": 162,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "mw99u6qi484zk": {
    "inOwnerLibrary": true,
    "addedAt": 1794229365853,
    "catalogAddedAt": 1794229365402,
    "progress": 100,
    "currentPage": 0,
    "myRating": 2,
    "lastProgressUpdate": 1794485870702,
    "rediscover": false,
    "pages": 360,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "mw99vz1m005f0": {
    "inOwnerLibrary": true,
    "addedAt": 1794229449601,
    "catalogAddedAt": 1794229448746,
    "progress": 0,
    "rediscover": false,
    "pages": 381,
    "publisher": "Hauteville",
    "status": "read"
  },
  "mw99y8wi3qh5b": {
    "inOwnerLibrary": true,
    "addedAt": 1794229555558,
    "catalogAddedAt": 1794229554834,
    "progress": 100,
    "currentPage": 0,
    "myRating": 3,
    "lastProgressUpdate": 1794485779861,
    "rediscover": false,
    "pages": 372,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "mw9a01wlx7piu": {
    "inOwnerLibrary": true,
    "addedAt": 1794229639796,
    "catalogAddedAt": 1794229639077,
    "progress": 0,
    "rediscover": false,
    "pages": 232,
    "publisher": "HLab",
    "status": "read"
  },
  "mw9a2apwg9z9g": {
    "inOwnerLibrary": true,
    "addedAt": 1794229744518,
    "catalogAddedAt": 1794229743812,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1794485634979,
    "rediscover": false,
    "pages": 483,
    "publisher": "Robert Laffont",
    "status": "read"
  },
  "mw9a4yoynlyc7": {
    "inOwnerLibrary": true,
    "addedAt": 1794229869409,
    "catalogAddedAt": 1794229868194,
    "progress": 0,
    "rediscover": false,
    "pages": 307,
    "publisher": "Sonatine",
    "status": "read"
  },
  "mw9a6zn3xet3x": {
    "inOwnerLibrary": true,
    "addedAt": 1794229963404,
    "catalogAddedAt": 1794229962735,
    "progress": 100,
    "currentPage": 0,
    "myRating": 3,
    "lastProgressUpdate": 1794485445481,
    "rediscover": false,
    "pages": 336,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "mw9a9sq6ugarw": {
    "inOwnerLibrary": true,
    "addedAt": 1794230094634,
    "catalogAddedAt": 1794230093742,
    "progress": 0,
    "rediscover": false,
    "pages": 396,
    "publisher": "Masque",
    "status": "read"
  },
  "mw9abv46njm5c": {
    "inOwnerLibrary": true,
    "addedAt": 1794230191124,
    "catalogAddedAt": 1794230190150,
    "progress": 0,
    "rediscover": false,
    "pages": 604,
    "publisher": "Pocket",
    "status": "read"
  },
  "mw9aekmo3n392": {
    "inOwnerLibrary": true,
    "addedAt": 1794230317442,
    "catalogAddedAt": 1794230316528,
    "progress": 0,
    "rediscover": false,
    "pages": 340,
    "publisher": "Pocket",
    "status": "read"
  },
  "mw9aiq9y224hf": {
    "inOwnerLibrary": true,
    "addedAt": 1794230511249,
    "catalogAddedAt": 1794230510470,
    "progress": 0,
    "rediscover": false,
    "pages": 482,
    "publisher": "Charleston",
    "status": "read"
  },
  "mw9akegrev3r2": {
    "inOwnerLibrary": true,
    "addedAt": 1794230589440,
    "catalogAddedAt": 1794230588475,
    "progress": 0,
    "rediscover": false,
    "pages": 320,
    "publisher": "Belfond",
    "status": "read"
  },
  "mw9amqk9zzdb7": {
    "inOwnerLibrary": true,
    "addedAt": 1794230698259,
    "catalogAddedAt": 1794230697465,
    "progress": 0,
    "rediscover": false,
    "pages": 282,
    "publisher": "Charleston",
    "status": "read"
  },
  "mw9aoiahqzs48": {
    "inOwnerLibrary": true,
    "addedAt": 1794230780840,
    "catalogAddedAt": 1794230780057,
    "progress": 0,
    "rediscover": false,
    "pages": 398,
    "publisher": "Au diable Vauvert",
    "status": "read"
  },
  "mw9aru1e1woh6": {
    "inOwnerLibrary": true,
    "addedAt": 1794230936042,
    "catalogAddedAt": 1794230935250,
    "progress": 0,
    "rediscover": false,
    "pages": 398,
    "publisher": "XO",
    "status": "read"
  },
  "mw9atq8vhbw61": {
    "inOwnerLibrary": true,
    "addedAt": 1794231024686,
    "catalogAddedAt": 1794231023647,
    "progress": 0,
    "rediscover": false,
    "pages": 320,
    "publisher": "J'ai lu",
    "status": "read"
  },
  "mw9awq4x2anfy": {
    "inOwnerLibrary": true,
    "addedAt": 1794231164289,
    "catalogAddedAt": 1794231163473,
    "progress": 0,
    "rediscover": false,
    "pages": 568,
    "publisher": "Charleston",
    "status": "read"
  },
  "mw9aza55si93c": {
    "inOwnerLibrary": true,
    "addedAt": 1794231283738,
    "catalogAddedAt": 1794231282713,
    "progress": 0,
    "rediscover": false,
    "pages": 430,
    "publisher": "Denoël",
    "status": "read"
  },
  "mw9b1ekcl8qyv": {
    "inOwnerLibrary": true,
    "addedAt": 1794231382646,
    "catalogAddedAt": 1794231381756,
    "progress": 0,
    "rediscover": false,
    "pages": 224,
    "publisher": "Olni",
    "status": "read"
  },
  "mw9b3bi80se25": {
    "inOwnerLibrary": true,
    "addedAt": 1794231472038,
    "catalogAddedAt": 1794231471104,
    "progress": 0,
    "rediscover": false,
    "pages": 347,
    "publisher": "Sonatine",
    "status": "read"
  },
  "mw9b4vr1jhb8k": {
    "inOwnerLibrary": true,
    "addedAt": 1794231544870,
    "catalogAddedAt": 1794231543997,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1794489855421,
    "rediscover": false,
    "pages": 360,
    "publisher": "Fayard",
    "status": "read"
  },
  "mw9b9q1r213qr": {
    "inOwnerLibrary": true,
    "addedAt": 1794231770687,
    "catalogAddedAt": 1794231769887,
    "progress": 100,
    "currentPage": 0,
    "myRating": 3,
    "lastProgressUpdate": 1794489953292,
    "rediscover": false,
    "pages": 410,
    "publisher": "Milady",
    "status": "read"
  },
  "mw9bbv62qravp": {
    "inOwnerLibrary": true,
    "addedAt": 1794231870814,
    "catalogAddedAt": 1794231869834,
    "progress": 0,
    "rediscover": false,
    "pages": 616,
    "publisher": "XO",
    "status": "read"
  },
  "mw9be6moh7i64": {
    "inOwnerLibrary": true,
    "addedAt": 1794231978831,
    "catalogAddedAt": 1794231978000,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1794489550309,
    "rediscover": false,
    "pages": 400,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "mw9bfco4f0tum": {
    "inOwnerLibrary": true,
    "addedAt": 1794232032960,
    "catalogAddedAt": 1794232032484,
    "progress": 100,
    "currentPage": 0,
    "myRating": 3,
    "lastProgressUpdate": 1794489396710,
    "rediscover": false,
    "pages": 312,
    "publisher": "Hauteville",
    "status": "read"
  },
  "mw9bi21ntr0zn": {
    "inOwnerLibrary": true,
    "addedAt": 1794232159462,
    "catalogAddedAt": 1794232158683,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1794489148724,
    "rediscover": false,
    "pages": 383,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "mw9bk81f2gn0w": {
    "inOwnerLibrary": true,
    "addedAt": 1794232260515,
    "catalogAddedAt": 1794232259763,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1794488918469,
    "rediscover": false,
    "pages": 224,
    "publisher": "Albin Michel",
    "status": "read"
  },
  "mw9bnbq3aa2o8": {
    "inOwnerLibrary": true,
    "addedAt": 1794232405265,
    "catalogAddedAt": 1794232404507,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1794489065774,
    "rediscover": false,
    "pages": 286,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "mw9bq3k48oah1": {
    "inOwnerLibrary": true,
    "addedAt": 1794232534709,
    "catalogAddedAt": 1794232533892,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1794489030365,
    "rediscover": false,
    "pages": 365,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "mw9br9wg45mki": {
    "inOwnerLibrary": true,
    "addedAt": 1794232589287,
    "catalogAddedAt": 1794232588768,
    "progress": 100,
    "currentPage": 0,
    "myRating": 3,
    "lastProgressUpdate": 1794488764110,
    "rediscover": false,
    "pages": 251,
    "publisher": "HLab",
    "status": "read"
  },
  "mw9bwsw6xm5ty": {
    "inOwnerLibrary": true,
    "addedAt": 1794232847616,
    "catalogAddedAt": 1794232846662,
    "progress": 0,
    "rediscover": false,
    "pages": 416,
    "publisher": "Pocket",
    "status": "read"
  },
  "mw9bzv3wtkfcd": {
    "inOwnerLibrary": true,
    "addedAt": 1794232990322,
    "catalogAddedAt": 1794232989500,
    "progress": 0,
    "rediscover": false,
    "pages": 413,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "mwdd3jsfi3lvk": {
    "inOwnerLibrary": true,
    "addedAt": 1794476706167,
    "catalogAddedAt": 1794476705775,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1794488411748,
    "rediscover": false,
    "pages": 455,
    "publisher": "Albin Michel",
    "status": "read"
  },
  "mwdd55qki3ego": {
    "inOwnerLibrary": true,
    "addedAt": 1794476781374,
    "catalogAddedAt": 1794476780876,
    "progress": 100,
    "currentPage": 0,
    "myRating": 3.5,
    "lastProgressUpdate": 1794488279367,
    "rediscover": false,
    "pages": 352,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mwdd6vwglho7k": {
    "inOwnerLibrary": true,
    "addedAt": 1794476861926,
    "catalogAddedAt": 1794476861441,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1794488021825,
    "rediscover": false,
    "pages": 457,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "mwdd8s1v16b4k": {
    "inOwnerLibrary": true,
    "addedAt": 1794476950325,
    "catalogAddedAt": 1794476949763,
    "progress": 0,
    "rediscover": false,
    "pages": 490,
    "publisher": "Les Escales",
    "status": "read"
  },
  "mwddb2q6e8vvg": {
    "inOwnerLibrary": true,
    "addedAt": 1794477057337,
    "catalogAddedAt": 1794477056910,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1794487895579,
    "rediscover": false,
    "pages": 565,
    "publisher": "Sonatine",
    "status": "read"
  },
  "mwddcsjfposp3": {
    "inOwnerLibrary": true,
    "addedAt": 1794477137538,
    "catalogAddedAt": 1794477137019,
    "progress": 0,
    "rediscover": false,
    "pages": 342,
    "publisher": "Sonatine",
    "status": "read"
  },
  "mwddef5qm54vr": {
    "inOwnerLibrary": true,
    "addedAt": 1794477213429,
    "catalogAddedAt": 1794477212990,
    "progress": 100,
    "currentPage": 0,
    "myRating": 3.5,
    "lastProgressUpdate": 1794487842485,
    "rediscover": false,
    "pages": 455,
    "publisher": "Les Presses de la cité",
    "status": "read"
  },
  "mwddgel4qr6uq": {
    "inOwnerLibrary": true,
    "addedAt": 1794477305975,
    "catalogAddedAt": 1794477305560,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1794487590067,
    "rediscover": false,
    "pages": 390,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "mwddicipz7ae1": {
    "inOwnerLibrary": true,
    "addedAt": 1794477396750,
    "catalogAddedAt": 1794477396193,
    "progress": 0,
    "rediscover": false,
    "pages": 400,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "mwddk2vv9j17r": {
    "inOwnerLibrary": true,
    "addedAt": 1794477477379,
    "catalogAddedAt": 1794477477019,
    "progress": 0,
    "rediscover": false,
    "pages": 446,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "mwddoavr3xnqi": {
    "inOwnerLibrary": true,
    "addedAt": 1794477674589,
    "catalogAddedAt": 1794477674007,
    "progress": 0,
    "rediscover": false,
    "pages": 277,
    "publisher": "Bragelonne",
    "status": "read"
  },
  "mwddq0zu0nchu": {
    "inOwnerLibrary": true,
    "addedAt": 1794477754932,
    "catalogAddedAt": 1794477754506,
    "progress": 0,
    "rediscover": false,
    "pages": 353,
    "publisher": "HarperCollins",
    "status": "read"
  },
  "mwddr9o21up3q": {
    "inOwnerLibrary": true,
    "addedAt": 1794477812702,
    "catalogAddedAt": 1794477812402,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1794485733612,
    "rediscover": false,
    "pages": 240,
    "publisher": "Jigal",
    "status": "read"
  },
  "mwddsrzwt7cvs": {
    "inOwnerLibrary": true,
    "addedAt": 1794477883252,
    "catalogAddedAt": 1794477882812,
    "progress": 100,
    "currentPage": 0,
    "myRating": 5,
    "lastProgressUpdate": 1794485534988,
    "rediscover": false,
    "pages": 349,
    "publisher": "IFS",
    "status": "read"
  },
  "mwddufb5od2ga": {
    "inOwnerLibrary": true,
    "addedAt": 1794477960140,
    "catalogAddedAt": 1794477959681,
    "progress": 0,
    "rediscover": false,
    "pages": 432,
    "publisher": "Robert Laffont",
    "status": "read"
  },
  "mwddxeectkyau": {
    "inOwnerLibrary": true,
    "addedAt": 1794478098922,
    "catalogAddedAt": 1794478098468,
    "progress": 0,
    "rediscover": false,
    "pages": 416,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "mwde007a3j6l2": {
    "inOwnerLibrary": true,
    "addedAt": 1794478220602,
    "catalogAddedAt": 1794478220038,
    "progress": 0,
    "rediscover": false,
    "pages": 364,
    "publisher": "Cosmopolis",
    "status": "read"
  },
  "mwde1wvdhmgs3": {
    "inOwnerLibrary": true,
    "addedAt": 1794478309491,
    "catalogAddedAt": 1794478309034,
    "progress": 0,
    "rediscover": false,
    "pages": 432,
    "publisher": "Le Cherche midi",
    "status": "read"
  },
  "mwde4dtk0p3jh": {
    "inOwnerLibrary": true,
    "addedAt": 1794478424730,
    "catalogAddedAt": 1794478424312,
    "progress": 0,
    "rediscover": false,
    "pages": 289,
    "publisher": "Charleston",
    "status": "read"
  },
  "mwde9di0neg8a": {
    "inOwnerLibrary": true,
    "addedAt": 1794478657525,
    "catalogAddedAt": 1794478657176,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1794489807701,
    "rediscover": false,
    "pages": 436,
    "publisher": "Albin Michel",
    "status": "read"
  },
  "mwdebac2stoa2": {
    "inOwnerLibrary": true,
    "addedAt": 1794478746790,
    "catalogAddedAt": 1794478746386,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1794489766397,
    "rediscover": false,
    "pages": 422,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "mwdee3amk5rab": {
    "inOwnerLibrary": true,
    "addedAt": 1794478877850,
    "catalogAddedAt": 1794478877230,
    "progress": 0,
    "rediscover": false,
    "pages": 360,
    "publisher": "Bragelonne",
    "status": "read"
  },
  "mwdej5uf1k2c7": {
    "inOwnerLibrary": true,
    "addedAt": 1794479114268,
    "catalogAddedAt": 1794479113815,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1794488951972,
    "rediscover": false,
    "pages": 250,
    "publisher": "Charleston",
    "status": "read"
  },
  "mwden867qp368": {
    "inOwnerLibrary": true,
    "addedAt": 1794479303934,
    "catalogAddedAt": 1794479303455,
    "progress": 100,
    "currentPage": 0,
    "myRating": 5,
    "lastProgressUpdate": 1794489101977,
    "rediscover": false,
    "pages": 365,
    "publisher": "Charleston",
    "status": "read"
  },
  "mwdeqexfjsrq8": {
    "inOwnerLibrary": true,
    "addedAt": 1794479452696,
    "catalogAddedAt": 1794479452179,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1794488843723,
    "rediscover": false,
    "pages": 275,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mwdet2cdiv9fv": {
    "inOwnerLibrary": true,
    "addedAt": 1794479576267,
    "catalogAddedAt": 1794479575837,
    "progress": 0,
    "rediscover": false,
    "pages": 205,
    "publisher": "Robert Laffont",
    "status": "read"
  },
  "mwdeviiecnfc8": {
    "inOwnerLibrary": true,
    "addedAt": 1794479690607,
    "catalogAddedAt": 1794479690102,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1794488800762,
    "rediscover": false,
    "pages": 393,
    "publisher": "Mazarine",
    "status": "read"
  },
  "mwdey1s822l89": {
    "inOwnerLibrary": true,
    "addedAt": 1794479808753,
    "catalogAddedAt": 1794479808392,
    "progress": 100,
    "currentPage": 0,
    "myRating": 5,
    "lastProgressUpdate": 1794488728970,
    "rediscover": false,
    "pages": 409,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "mwdf1751bb5z1": {
    "inOwnerLibrary": true,
    "addedAt": 1794479955749,
    "catalogAddedAt": 1794479955301,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1794488688708,
    "rediscover": false,
    "pages": 2021,
    "publisher": "Charleston",
    "status": "read"
  },
  "mwdf4r5rvk6ok": {
    "inOwnerLibrary": true,
    "addedAt": 1794480121660,
    "catalogAddedAt": 1794480121215,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1794488634437,
    "rediscover": false,
    "pages": 378,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "mwdf8wqrdraet": {
    "inOwnerLibrary": true,
    "addedAt": 1794480315536,
    "catalogAddedAt": 1794480315075,
    "progress": 100,
    "currentPage": 0,
    "myRating": 5,
    "lastProgressUpdate": 1794488500105,
    "rediscover": false,
    "pages": 360,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "mwdfcqdamrndg": {
    "inOwnerLibrary": true,
    "addedAt": 1794480493935,
    "catalogAddedAt": 1794480493438,
    "progress": 100,
    "currentPage": 0,
    "myRating": 5,
    "lastProgressUpdate": 1794487942272,
    "rediscover": false,
    "pages": 464,
    "publisher": "Charleston",
    "status": "read"
  },
  "mwdfgjim748tl": {
    "inOwnerLibrary": true,
    "addedAt": 1794480671717,
    "catalogAddedAt": 1794480671182,
    "progress": 0,
    "rediscover": false,
    "pages": 496,
    "publisher": "Les Presses de la cité",
    "status": "read"
  },
  "mwdfkfk3i0wnq": {
    "inOwnerLibrary": true,
    "addedAt": 1794480853144,
    "catalogAddedAt": 1794480852675,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4,
    "lastProgressUpdate": 1794487662086,
    "rediscover": false,
    "pages": 330,
    "publisher": "Philippe Rey",
    "status": "read"
  },
  "mwdfnq02g3kc8": {
    "inOwnerLibrary": true,
    "addedAt": 1794481006656,
    "catalogAddedAt": 1794481006178,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1794487704367,
    "rediscover": false,
    "pages": 576,
    "publisher": "Robert Laffont",
    "status": "read"
  },
  "mwdfsic2dd8ug": {
    "inOwnerLibrary": true,
    "addedAt": 1794481229968,
    "catalogAddedAt": 1794481229522,
    "progress": 100,
    "currentPage": 0,
    "myRating": 4.5,
    "lastProgressUpdate": 1794487548563,
    "rediscover": false,
    "pages": 363,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "mwdfwu1boltep": {
    "inOwnerLibrary": true,
    "addedAt": 1794481431762,
    "catalogAddedAt": 1794481431311,
    "progress": 0,
    "rediscover": false,
    "pages": 222,
    "publisher": "Grasset",
    "status": "read"
  },
  "mwdg06g42hpxd": {
    "inOwnerLibrary": true,
    "addedAt": 1794481588055,
    "catalogAddedAt": 1794481587364,
    "progress": 100,
    "currentPage": 0,
    "myRating": 0,
    "lastProgressUpdate": 1794487500089,
    "rediscover": false,
    "pages": 408,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "mwdg2kxfy1p06": {
    "inOwnerLibrary": true,
    "addedAt": 1794481699910,
    "catalogAddedAt": 1794481699443,
    "progress": 100,
    "currentPage": 0,
    "myRating": 5,
    "lastProgressUpdate": 1794487397185,
    "rediscover": false,
    "pages": 400,
    "publisher": "L'Archipel",
    "status": "read"
  },
  "mwdg7k6ja4lyv": {
    "inOwnerLibrary": true,
    "addedAt": 1794481932286,
    "catalogAddedAt": 1794481931755,
    "progress": 100,
    "currentPage": 0,
    "myRating": 5,
    "lastProgressUpdate": 1794485826266,
    "rediscover": false,
    "pages": 528,
    "publisher": "Belfond",
    "status": "read"
  },
  "mwdg9xpaqzorx": {
    "inOwnerLibrary": true,
    "addedAt": 1794482042958,
    "catalogAddedAt": 1794482042591,
    "progress": 100,
    "currentPage": 0,
    "myRating": 5,
    "lastProgressUpdate": 1794485676503,
    "rediscover": false,
    "pages": 317,
    "publisher": "Calmann-Lévy",
    "status": "read"
  },
  "mwdgc6froe7ut": {
    "inOwnerLibrary": true,
    "addedAt": 1794482147608,
    "catalogAddedAt": 1794482147223,
    "progress": 100,
    "currentPage": 0,
    "myRating": 5,
    "lastProgressUpdate": 1794485590224,
    "rediscover": false,
    "pages": 577,
    "publisher": "Métropolis",
    "status": "read"
  },
  "mwdh59an2xvqx": {
    "inOwnerLibrary": true,
    "addedAt": 1794483504403,
    "catalogAddedAt": 1794483503952,
    "progress": 100,
    "currentPage": 0,
    "myRating": 5,
    "lastProgressUpdate": 1794485483524,
    "rediscover": false,
    "pages": 362,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "mwdh7hmxm5fjs": {
    "inOwnerLibrary": true,
    "addedAt": 1794483608469,
    "catalogAddedAt": 1794483608074,
    "progress": 100,
    "currentPage": 0,
    "myRating": 5,
    "lastProgressUpdate": 1794485380403,
    "rediscover": false,
    "pages": 463,
    "publisher": "Hugo & Cie",
    "status": "read"
  },
  "mwhwix4onv9p9": {
    "inOwnerLibrary": true,
    "addedAt": 1794751201285,
    "catalogAddedAt": 1794751200312,
    "dateLecture": "2026-11-20",
    "progress": 100,
    "currentPage": 382,
    "myRating": 0,
    "lastProgressUpdate": 1795339067250,
    "rediscover": false,
    "pages": 509,
    "publisher": "Charleston",
    "status": "read"
  },
  "mwrmhud2ayaup": {
    "inOwnerLibrary": true,
    "addedAt": 1795339016556,
    "catalogAddedAt": 1795339015670,
    "dateLecture": "2026-11-24",
    "progress": 100,
    "currentPage": 216,
    "myRating": 0,
    "lastProgressUpdate": 1795595832341,
    "rediscover": false,
    "pages": 416,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mwxcg2v3pzch0": {
    "inOwnerLibrary": true,
    "addedAt": 1795684937488,
    "catalogAddedAt": 1795684934271,
    "dateLecture": "2026-11-28",
    "progress": 100,
    "currentPage": 60,
    "myRating": 0,
    "lastProgressUpdate": 1796460376554,
    "rediscover": false,
    "pages": 336,
    "publisher": "Les Presses de la cité",
    "status": "read"
  },
  "mxdart70e4co2": {
    "inOwnerLibrary": true,
    "addedAt": 1796649581833,
    "catalogAddedAt": 1796649581197,
    "progress": 0,
    "rediscover": false,
    "pages": 450,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "mxdau4jhkl8lp": {
    "inOwnerLibrary": true,
    "addedAt": 1796649689931,
    "catalogAddedAt": 1796649689213,
    "dateLecture": "2026-12-11",
    "progress": 100,
    "currentPage": 320,
    "myRating": 3,
    "lastProgressUpdate": 1797065771631,
    "rediscover": false,
    "pages": 400,
    "publisher": "Robert Laffont",
    "status": "read"
  },
  "mxdb1cxqdgshn": {
    "inOwnerLibrary": true,
    "addedAt": 1796650027859,
    "catalogAddedAt": 1796650026686,
    "progress": 0,
    "rediscover": false,
    "pages": 310,
    "publisher": "J'ai lu",
    "status": "read"
  },
  "mxdb5a7hwjpqb": {
    "inOwnerLibrary": true,
    "addedAt": 1796650210407,
    "catalogAddedAt": 1796650209773,
    "progress": 0,
    "rediscover": false,
    "pages": 281,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mxdb68y97dso4": {
    "inOwnerLibrary": true,
    "addedAt": 1796650255177,
    "catalogAddedAt": 1796650254801,
    "progress": 0,
    "rediscover": false,
    "pages": 540,
    "publisher": "Pocket",
    "status": "read"
  },
  "mxdb92kcm3utr": {
    "inOwnerLibrary": true,
    "addedAt": 1796650386912,
    "catalogAddedAt": 1796650386492,
    "progress": 0,
    "rediscover": false,
    "pages": 380,
    "publisher": "Michel Lafon",
    "status": "read"
  },
  "mxdbbndh4rg04": {
    "inOwnerLibrary": true,
    "addedAt": 1796650507297,
    "catalogAddedAt": 1796650506773,
    "progress": 0,
    "rediscover": false,
    "pages": 423,
    "publisher": "Sonatine",
    "status": "read"
  },
  "mxdbiwon45ztc": {
    "inOwnerLibrary": true,
    "addedAt": 1796650845923,
    "catalogAddedAt": 1796650845431,
    "progress": 0,
    "rediscover": false,
    "pages": 384,
    "publisher": "Les Escales",
    "status": "read"
  },
  "mxdbnczcqo598": {
    "inOwnerLibrary": true,
    "addedAt": 1796651053719,
    "catalogAddedAt": 1796651053177,
    "progress": 0,
    "rediscover": false,
    "pages": 293,
    "publisher": "Les Presses de la cité",
    "status": "read"
  },
  "mxdbovhgp0s0a": {
    "inOwnerLibrary": true,
    "addedAt": 1796651124344,
    "catalogAddedAt": 1796651123812,
    "progress": 0,
    "rediscover": false,
    "pages": 60,
    "publisher": "Albin Michel",
    "status": "read"
  },
  "mxdbqrn9v1t5s": {
    "inOwnerLibrary": true,
    "addedAt": 1796651212718,
    "catalogAddedAt": 1796651212149,
    "progress": 0,
    "rediscover": false,
    "pages": 380,
    "publisher": "Masque",
    "status": "read"
  },
  "mxdbsps927hj5": {
    "inOwnerLibrary": true,
    "addedAt": 1796651303483,
    "catalogAddedAt": 1796651303049,
    "progress": 0,
    "rediscover": false,
    "pages": 354,
    "publisher": "Fleuve",
    "status": "read"
  },
  "mxdbwfxo8myhd": {
    "inOwnerLibrary": true,
    "addedAt": 1796651477360,
    "catalogAddedAt": 1796651476908,
    "progress": 0,
    "rediscover": false,
    "pages": 320,
    "publisher": "Belfond",
    "status": "read"
  },
  "mxdc2dtndg4s9": {
    "inOwnerLibrary": true,
    "addedAt": 1796651754794,
    "catalogAddedAt": 1796651754107,
    "progress": 0,
    "rediscover": false,
    "pages": 315,
    "publisher": "Charleston",
    "status": "read"
  },
  "mxdc5ib9m8ur4": {
    "inOwnerLibrary": true,
    "addedAt": 1796651900484,
    "catalogAddedAt": 1796651899893,
    "progress": 0,
    "rediscover": false,
    "pages": 336,
    "publisher": "Le livre de poche",
    "status": "read"
  },
  "mxdc9k196qb4t": {
    "inOwnerLibrary": true,
    "addedAt": 1796652089468,
    "catalogAddedAt": 1796652088749,
    "progress": 0,
    "rediscover": false,
    "pages": 350,
    "publisher": "Le livre de poche",
    "status": "read"
  },
  "mxdcc7reyvg6t": {
    "inOwnerLibrary": true,
    "addedAt": 1796652213500,
    "catalogAddedAt": 1796652212810,
    "progress": 0,
    "rediscover": false,
    "pages": 283,
    "publisher": "City",
    "status": "read"
  },
  "mxdcfd5omp1ra": {
    "inOwnerLibrary": true,
    "addedAt": 1796652360414,
    "catalogAddedAt": 1796652359772,
    "progress": 0,
    "rediscover": false,
    "pages": 556,
    "publisher": "Les presses de la cité",
    "status": "read"
  },
  "mxdci3g8q5bus": {
    "inOwnerLibrary": true,
    "addedAt": 1796652487775,
    "catalogAddedAt": 1796652487160,
    "progress": 0,
    "rediscover": false,
    "pages": 352,
    "publisher": "Philippe Rey",
    "status": "read"
  },
  "mxhnrd11rfp0c": {
    "inOwnerLibrary": true,
    "addedAt": 1796913261130,
    "catalogAddedAt": 1796913259957,
    "dateLecture": "2026-12-11",
    "progress": 0,
    "currentPage": 0,
    "myRating": 0,
    "lastProgressUpdate": 1797065715582,
    "rediscover": false,
    "pages": 272,
    "publisher": "City",
    "status": "abandoned"
  },
  "mxk6lvtbaek6p": {
    "inOwnerLibrary": true,
    "addedAt": 1797065850372,
    "catalogAddedAt": 1797065849423,
    "dateLecture": "2026-12-15",
    "progress": 100,
    "currentPage": 277,
    "myRating": 0,
    "lastProgressUpdate": 1797426759260,
    "rediscover": false,
    "pages": 365,
    "publisher": "Mera",
    "status": "read"
  },
  "mxoioi0bcywys": {
    "inOwnerLibrary": true,
    "addedAt": 1797327992122,
    "catalogAddedAt": 1797327991595,
    "dateLecture": "2026-12-17",
    "progress": 100,
    "currentPage": 202,
    "myRating": 0,
    "lastProgressUpdate": 1797506962636,
    "rediscover": false,
    "pages": 576,
    "publisher": "Impact",
    "status": "read"
  },
  "mxyi28t8tx6dx": {
    "inOwnerLibrary": true,
    "addedAt": 1797931615848,
    "catalogAddedAt": 1797931615004,
    "progress": 0,
    "rediscover": false,
    "pages": 397,
    "publisher": "Michel Lafon",
    "status": "pal"
  },
  "mxyi4zmva1o3x": {
    "inOwnerLibrary": true,
    "addedAt": 1797931744065,
    "catalogAddedAt": 1797931743079,
    "progress": 0,
    "rediscover": false,
    "pages": 404,
    "publisher": "Michel Lafon",
    "status": "pal"
  },
  "mxyi6xyq0hozw": {
    "inOwnerLibrary": true,
    "addedAt": 1797931835193,
    "catalogAddedAt": 1797931834226,
    "progress": 0,
    "rediscover": false,
    "pages": 23,
    "publisher": "Michel Lafon",
    "status": "pal"
  },
  "mxyib2sjhndpw": {
    "inOwnerLibrary": true,
    "addedAt": 1797932028041,
    "catalogAddedAt": 1797932027107,
    "progress": 0,
    "rediscover": false,
    "pages": 352,
    "publisher": "HarperCollins",
    "status": "pal"
  },
  "mxyid18ow3ufx": {
    "inOwnerLibrary": true,
    "addedAt": 1797932119146,
    "catalogAddedAt": 1797932118408,
    "dateLecture": "2026-12-27",
    "progress": 100,
    "currentPage": 170,
    "myRating": 0,
    "lastProgressUpdate": 1798393053135,
    "rediscover": false,
    "pages": 304,
    "publisher": "HarperCollins",
    "status": "read"
  },
  "mxyiev6pcp4e0": {
    "inOwnerLibrary": true,
    "addedAt": 1797932204715,
    "catalogAddedAt": 1797932203873,
    "progress": 0,
    "rediscover": false,
    "pages": 448,
    "publisher": "Fleuve",
    "status": "pal"
  },
  "my7918zlrww56": {
    "inOwnerLibrary": true,
    "addedAt": 1798460648623,
    "catalogAddedAt": 1798460647617,
    "progress": 0,
    "rediscover": false,
    "pages": 240,
    "publisher": "123",
    "status": "wishlist"
  },
  "my8yj50lp16zm": {
    "inOwnerLibrary": true,
    "addedAt": 1798563940383,
    "catalogAddedAt": 1798563938854,
    "progress": 15,
    "currentPage": 64,
    "myRating": 0,
    "lastProgressUpdate": 1798563981573,
    "rediscover": false,
    "pages": 426,
    "publisher": "Michel Lafon",
    "status": "reading"
  }
};

export const LIBRARY_REVIEW_META: LibraryReviewMetaMap = {
  "msoo7j3t12knq": {
    "bookId": "msoo4stya96dw",
    "rating": 4,
    "order": 1,
    "createdAt": 1786453365882
  },
  "msr930ioqj350": {
    "bookId": "msq1jcisrkhpt",
    "rating": 3,
    "order": 2,
    "createdAt": 1786609359456
  },
  "msr9cdzjbq2i4": {
    "bookId": "msq1pj386k4m1",
    "rating": 4,
    "order": 3,
    "createdAt": 1786609796815
  },
  "msr9k9dwlkt5l": {
    "bookId": "msq0zlysqj3u4",
    "rating": 3,
    "order": 4,
    "createdAt": 1786610164100
  },
  "msylqlzpxivw0": {
    "bookId": "msoiqvvmjciq7",
    "rating": 3,
    "order": 5,
    "createdAt": 1787053878997
  },
  "msyn70bsb5pt5": {
    "bookId": "msd72zexxdmtn",
    "rating": 4,
    "order": 6,
    "createdAt": 1787056323688
  },
  "msynhsx2h8ncq": {
    "bookId": "msq1nuv6ef024",
    "rating": 2,
    "order": 7,
    "createdAt": 1787056827302
  },
  "mszzw561xtsiv": {
    "bookId": "mspv5twt9oxy8",
    "rating": 4,
    "order": 8,
    "createdAt": 1787138117929
  },
  "mszzyz2nvv6qb": {
    "bookId": "msolxuvp7cgxw",
    "rating": 5,
    "order": 9,
    "createdAt": 1787138249999
  },
  "mt008x7ifwakq": {
    "bookId": "msolv14v7uux5",
    "rating": 3,
    "order": 10,
    "createdAt": 1787138714142
  },
  "mt063uoqdjbn5": {
    "bookId": "mt05xn6xuu4h2",
    "rating": 4,
    "order": 11,
    "createdAt": 1787148555290
  },
  "mt067crqfofpr": {
    "bookId": "mt05rlwbqxdb5",
    "rating": 4,
    "order": 12,
    "createdAt": 1787148718695
  },
  "mt06eaxgb19xt": {
    "bookId": "mt05pp52nj3in",
    "rating": 4,
    "order": 13,
    "createdAt": 1787149042901
  },
  "mt06k0jnd2bp4": {
    "bookId": "mt05ffr60k5l3",
    "rating": 3.5,
    "order": 14,
    "createdAt": 1787149309379
  },
  "mt06plha52brn": {
    "bookId": "mt059xya3m55z",
    "rating": 4.5,
    "order": 15,
    "createdAt": 1787149569790
  },
  "mt06t3ne3juot": {
    "bookId": "mt057qasqlz3b",
    "rating": 4.5,
    "order": 16,
    "createdAt": 1787149733306
  },
  "mt06w4zvbdvwi": {
    "bookId": "mt05224la38ub",
    "rating": 4.5,
    "order": 17,
    "createdAt": 1787149875019
  },
  "mt0703j2dg7ok": {
    "bookId": "mt04zx2bwhbxu",
    "rating": 4,
    "order": 18,
    "createdAt": 1787150059742
  },
  "mt077m1a1582p": {
    "bookId": "mt04i67z795lq",
    "rating": 4,
    "order": 19,
    "createdAt": 1787150410318
  },
  "mt07clvqhdd70": {
    "bookId": "mt04cnaeyw9co",
    "rating": 4,
    "order": 20,
    "createdAt": 1787150643398
  },
  "mt07k9zfu4mux": {
    "bookId": "mt03nnb1jwyam",
    "rating": 4,
    "order": 21,
    "createdAt": 1787151001227
  },
  "mt081qcmxe14p": {
    "bookId": "mszwu6i1197ok",
    "rating": 4,
    "order": 22,
    "createdAt": 1787151815590
  },
  "mt08qek8mgxia": {
    "bookId": "mszwksunq1ena",
    "rating": 4,
    "order": 23,
    "createdAt": 1787152966712
  },
  "mt08yh5vfwj04": {
    "bookId": "mszwbo128sa1u",
    "rating": 4.5,
    "order": 24,
    "createdAt": 1787153343331
  },
  "mt0936tq2rwxe": {
    "bookId": "mszw11scia6ot",
    "rating": 4.5,
    "order": 25,
    "createdAt": 1787153563214
  },
  "mt0aqey452m28": {
    "bookId": "mszvq6jdnrn00",
    "rating": 4,
    "order": 26,
    "createdAt": 1787156326444
  },
  "mt1auk2swf6q1": {
    "bookId": "mt03kiaw1kdyx",
    "rating": 3,
    "order": 27,
    "createdAt": 1787216985892
  },
  "mt1awtduqk065": {
    "bookId": "mt02yocu7gkfk",
    "rating": 5,
    "order": 28,
    "createdAt": 1787217091266
  },
  "mt1gxvhrl5o0n": {
    "bookId": "msmzgbi62lf01",
    "rating": 2,
    "order": 29,
    "createdAt": 1787227229954
  },
  "mt1nprpaqekn1": {
    "bookId": "mt1my2izyooxg",
    "rating": 3.5,
    "order": 30,
    "createdAt": 1787238597502
  },
  "mt1nsg1if4qfw": {
    "bookId": "mt1n3djexa2l3",
    "rating": 4,
    "order": 31,
    "createdAt": 1787238722359
  },
  "mt1nwlnpgl1zc": {
    "bookId": "mt1n7ck2lhjva",
    "rating": 4,
    "order": 32,
    "createdAt": 1787238916261
  },
  "mt1o1a7wigd42": {
    "bookId": "mt1namrtxfecy",
    "rating": 4,
    "order": 33,
    "createdAt": 1787239206122
  },
  "mt9t37szvry76": {
    "bookId": "mt1nk0c98o44d",
    "rating": 4,
    "order": 34,
    "createdAt": 1787731352388
  },
  "mupl7bfh3ij4n": {
    "bookId": "mtbujuztlw8dg",
    "rating": 4,
    "order": 35,
    "createdAt": 1790862347933
  },
  "mupl8byexmwl5": {
    "bookId": "mub5uqtficdtg",
    "rating": 3.5,
    "order": 36,
    "createdAt": 1790862395270
  },
  "mupl978spp8ai": {
    "bookId": "mte5lbsgky55z",
    "rating": 3,
    "order": 37,
    "createdAt": 1790862435820
  },
  "mupl9vcp7b1ti": {
    "bookId": "mte5q05ktpcza",
    "rating": 4,
    "order": 38,
    "createdAt": 1790862467065
  },
  "muplad91hta0c": {
    "bookId": "mte5sd9y7wt1f",
    "rating": 2,
    "order": 39,
    "createdAt": 1790862490261
  },
  "muplauu6oygp7": {
    "bookId": "mtbuoi41qrum2",
    "rating": 4,
    "order": 40,
    "createdAt": 1790862513054
  },
  "muplbb9z1qqt8": {
    "bookId": "mte5njluhw2j8",
    "rating": 3,
    "order": 41,
    "createdAt": 1790862534359
  },
  "muplc1q327iwr": {
    "bookId": "mtbue4zoxwcp9",
    "rating": 4.5,
    "order": 42,
    "createdAt": 1790862568635
  },
  "muplck8sv0ngp": {
    "bookId": "mtbnycf4p9wpl",
    "rating": 3.5,
    "order": 43,
    "createdAt": 1790862592636
  },
  "mupld3hv2emvc": {
    "bookId": "mtbnd93rhyrn0",
    "rating": 4.5,
    "order": 44,
    "createdAt": 1790862617587
  },
  "mupldm2i7gjo9": {
    "bookId": "mtbnsc3n4hsgc",
    "rating": 3,
    "order": 45,
    "createdAt": 1790862641658
  },
  "muple4amvfbyv": {
    "bookId": "mtbnvl9nus82p",
    "rating": 3,
    "order": 46,
    "createdAt": 1790862665278
  },
  "muplekriq4j8h": {
    "bookId": "mtbniwehuf495",
    "rating": 3,
    "order": 47,
    "createdAt": 1790862686622
  },
  "muplixqbytgtg": {
    "bookId": "mtbnobfir3dz4",
    "rating": 4.5,
    "order": 48,
    "createdAt": 1790862890051
  },
  "mupljg9mxt054": {
    "bookId": "mtbnm5rmy91tf",
    "rating": 4.5,
    "order": 49,
    "createdAt": 1790862914074
  },
  "muplkp5pslu4z": {
    "bookId": "mtbn37ei2q87g",
    "rating": 4,
    "order": 50,
    "createdAt": 1790862972253
  },
  "muplnfv43lr5d": {
    "bookId": "mtbn51x6b905j",
    "rating": 4.5,
    "order": 51,
    "createdAt": 1790863100177
  },
  "muploditexosf": {
    "bookId": "mtbn0jicasojz",
    "rating": 4.5,
    "order": 52,
    "createdAt": 1790863143797
  },
  "muplpan3s6ky5": {
    "bookId": "mtbmt8fggocqt",
    "rating": 4.5,
    "order": 53,
    "createdAt": 1790863186719
  },
  "muplpsh40uca7": {
    "bookId": "mtbmr9b8kg7v1",
    "rating": 4,
    "order": 54,
    "createdAt": 1790863209832
  },
  "muplqf2x9z6np": {
    "bookId": "mtbmprc88xqgo",
    "rating": 3,
    "order": 55,
    "createdAt": 1790863239130
  },
  "muplqz4zsa3lp": {
    "bookId": "mtbmeqdk4tv9u",
    "rating": 4,
    "order": 56,
    "createdAt": 1790863265123
  },
  "muplrnp6qelgt": {
    "bookId": "mtbm7vbo0osz9",
    "rating": 3.5,
    "order": 57,
    "createdAt": 1790863296954
  },
  "muplshnwt9z54": {
    "bookId": "mtblys75a137e",
    "rating": 3.5,
    "order": 58,
    "createdAt": 1790863335788
  },
  "muplt3tfue8fc": {
    "bookId": "mtblvi8tw4r9c",
    "rating": 5,
    "order": 59,
    "createdAt": 1790863364499
  },
  "mupltl9xck8av": {
    "bookId": "mtblijh6yautr",
    "rating": 4,
    "order": 60,
    "createdAt": 1790863387125
  },
  "muplu9x0byod2": {
    "bookId": "mtblc4tx9yxon",
    "rating": 5,
    "order": 61,
    "createdAt": 1790863419060
  },
  "muplvaicfjyz8": {
    "bookId": "mtblgb5l293j7",
    "rating": 3,
    "order": 62,
    "createdAt": 1790863466484
  },
  "muplwv8g79v49": {
    "bookId": "mtbl41deergea",
    "rating": 3.5,
    "order": 63,
    "createdAt": 1790863540000
  },
  "muplxzhp2fhz1": {
    "bookId": "mtbh5mfkq4w28",
    "rating": 3.5,
    "order": 64,
    "createdAt": 1790863592173
  },
  "muplz1x8d15c7": {
    "bookId": "mtbh3rc5rudnn",
    "rating": 4,
    "order": 65,
    "createdAt": 1790863641980
  },
  "mupm0ab9q3vvu": {
    "bookId": "mtbgya4izenuu",
    "rating": 4.5,
    "order": 66,
    "createdAt": 1790863699509
  },
  "mupm0xwnbrlxk": {
    "bookId": "mtb9rcaq2vn0q",
    "rating": 4,
    "order": 67,
    "createdAt": 1790863730088
  },
  "mupm23yryllhe": {
    "bookId": "mtb9mbn2agfst",
    "rating": 3.5,
    "order": 68,
    "createdAt": 1790863784595
  },
  "mupm3mvlbcjsi": {
    "bookId": "mtb9ebju0ttfh",
    "rating": 3.5,
    "order": 69,
    "createdAt": 1790863855761
  },
  "mupm696w5ifls": {
    "bookId": "mtb99a2bcva7m",
    "rating": 5,
    "order": 70,
    "createdAt": 1790863977992
  },
  "mupm7imrk4sgv": {
    "bookId": "mtb9b967zcupm",
    "rating": 4.5,
    "order": 71,
    "createdAt": 1790864036883
  },
  "mupm7zng59gnr": {
    "bookId": "mtb92o6fpsmj8",
    "rating": 3,
    "order": 72,
    "createdAt": 1790864058940
  },
  "mupm93vdyod1h": {
    "bookId": "mt8eg2jt8ewi9",
    "rating": 4.5,
    "order": 73,
    "createdAt": 1790864111065
  },
  "mupma4rtcri9x": {
    "bookId": "mt8ep1v1ysk82",
    "rating": 3.5,
    "order": 74,
    "createdAt": 1790864158889
  },
  "mupmaoacspmrv": {
    "bookId": "mt8em08qba5ig",
    "rating": 4.5,
    "order": 75,
    "createdAt": 1790864184180
  },
  "mupmbd5peort6": {
    "bookId": "mt8e7cgeqa6en",
    "rating": 5,
    "order": 76,
    "createdAt": 1790864216413
  },
  "mupmbvdjt7dvy": {
    "bookId": "mt8ehjaf6eklj",
    "rating": 5,
    "order": 77,
    "createdAt": 1790864240023
  },
  "mupmck2yn5pf2": {
    "bookId": "mt7afoifzj7zl",
    "rating": 4.5,
    "order": 78,
    "createdAt": 1790864272042
  },
  "mupmdgtpe9ix2": {
    "bookId": "mt7a7etui48fb",
    "rating": 4,
    "order": 79,
    "createdAt": 1790864314477
  },
  "mupmdxbxgqnsf": {
    "bookId": "mt7a0u0gvp6cp",
    "rating": 4.5,
    "order": 80,
    "createdAt": 1790864335869
  },
  "mupmei4t9bw70": {
    "bookId": "mt79wh0xe5sv9",
    "rating": 3.5,
    "order": 81,
    "createdAt": 1790864362829
  },
  "muv6yh97y2sjb": {
    "bookId": "muv25calerbxd",
    "rating": 4.5,
    "order": 82,
    "createdAt": 1791201218011
  },
  "muv6z4jil9e4q": {
    "bookId": "muv23rdanac7u",
    "rating": 5,
    "order": 83,
    "createdAt": 1791201248190
  },
  "muv6zp8s3q30h": {
    "bookId": "muv1z4lvnhazu",
    "rating": 3.5,
    "order": 84,
    "createdAt": 1791201275021
  },
  "muv708q19slai": {
    "bookId": "muv1rdrqm818a",
    "rating": 4,
    "order": 85,
    "createdAt": 1791201300265
  },
  "muv70qn82r39t": {
    "bookId": "muv1y417zjq1l",
    "rating": 5,
    "order": 86,
    "createdAt": 1791201323493
  },
  "muv71dsx3bb8s": {
    "bookId": "muv1t4ye89rxe",
    "rating": 2,
    "order": 87,
    "createdAt": 1791201353505
  },
  "muv71wptv8c5e": {
    "bookId": "muv1w8am5iqso",
    "rating": 4.5,
    "order": 88,
    "createdAt": 1791201378017
  },
  "muv72cpivk9zi": {
    "bookId": "muv1oavmo0y91",
    "rating": 3.5,
    "order": 89,
    "createdAt": 1791201398742
  },
  "muv72sd8e8m6s": {
    "bookId": "muv1m6e79fd4e",
    "rating": 4.5,
    "order": 90,
    "createdAt": 1791201419036
  },
  "muv73dsm1jce0": {
    "bookId": "mupi2pqdypnoj",
    "rating": 4,
    "order": 91,
    "createdAt": 1791201446806
  },
  "muv73z2nayynn": {
    "bookId": "muph2auio5vpk",
    "rating": 3,
    "order": 92,
    "createdAt": 1791201474383
  },
  "muv93fj130qhj": {
    "bookId": "muv7curjsvbja",
    "rating": 3.5,
    "order": 93,
    "createdAt": 1791204808285
  },
  "mv6sevce7469z": {
    "bookId": "mv6n7o7jjnzn8",
    "rating": 2,
    "order": 94,
    "createdAt": 1791902382638
  },
  "mv841sbn0mjif": {
    "bookId": "msokrpmqd6bpa",
    "rating": 4.5,
    "order": 95,
    "createdAt": 1791982393763
  },
  "mvi56x79msh88": {
    "bookId": "msoldqc54fog5",
    "rating": 3.5,
    "order": 96,
    "createdAt": 1792588974741
  },
  "mvjcv79yki87d": {
    "bookId": "mub7em4nstdd0",
    "rating": 5,
    "order": 97,
    "createdAt": 1792662331030
  },
  "mvjcx6w2xlx3h": {
    "bookId": "mte5ulufd170l",
    "rating": 3.5,
    "order": 98,
    "createdAt": 1792662423842
  },
  "mvjcy16w2jqv8": {
    "bookId": "mub7dgn06uphg",
    "rating": 4.5,
    "order": 99,
    "createdAt": 1792662463112
  },
  "mvjcye55aniga": {
    "bookId": "mub7mrvp4lnxm",
    "rating": 4.5,
    "order": 100,
    "createdAt": 1792662479897
  },
  "mvjcysbvy5sfc": {
    "bookId": "mtbuqsw46y1tg",
    "rating": 3.5,
    "order": 101,
    "createdAt": 1792662498283
  },
  "mvjcz459lv9od": {
    "bookId": "mub6x3s7rz229",
    "rating": 3,
    "order": 102,
    "createdAt": 1792662513597
  },
  "mvjczfsnsl3qr": {
    "bookId": "mub7b5ty4bxzo",
    "rating": 4.5,
    "order": 103,
    "createdAt": 1792662528695
  },
  "mvjczprftkwoz": {
    "bookId": "mub72hpa9dg1l",
    "rating": 4,
    "order": 104,
    "createdAt": 1792662541611
  },
  "mvjd01zwue2zw": {
    "bookId": "mub78dw0s1kr3",
    "rating": 4,
    "order": 105,
    "createdAt": 1792662557468
  },
  "mvjd0fye9osyx": {
    "bookId": "mub74iwtmsc80",
    "rating": 3,
    "order": 106,
    "createdAt": 1792662575558
  },
  "mvjd0t9vtmb2t": {
    "bookId": "mub6zlnh5wey7",
    "rating": 3.5,
    "order": 107,
    "createdAt": 1792662592819
  },
  "mvjd15z86yjl2": {
    "bookId": "mub6qghvvvyv9",
    "rating": 4,
    "order": 108,
    "createdAt": 1792662609284
  },
  "mvjd1hcl0slvr": {
    "bookId": "mub66sg86yfzq",
    "rating": 3,
    "order": 109,
    "createdAt": 1792662624021
  },
  "mvjd1ss5x9dy5": {
    "bookId": "mub5sg6rfrx06",
    "rating": 4.5,
    "order": 110,
    "createdAt": 1792662638838
  },
  "mvjd27drk1cpf": {
    "bookId": "mte5ekmwlhcri",
    "rating": 5,
    "order": 111,
    "createdAt": 1792662657759
  },
  "mvjd2mhv8d8zm": {
    "bookId": "mub6azcjw6kw1",
    "rating": 4,
    "order": 112,
    "createdAt": 1792662677347
  },
  "mvjd2xhqeb7br": {
    "bookId": "mub68x1u95t8h",
    "rating": 4,
    "order": 113,
    "createdAt": 1792662691598
  },
  "mvjd37nmrcdqs": {
    "bookId": "mub6c6a4zufw8",
    "rating": 3,
    "order": 114,
    "createdAt": 1792662704770
  },
  "mvjd3jvn78lwc": {
    "bookId": "mub5qxf9eimb7",
    "rating": 3,
    "order": 115,
    "createdAt": 1792662720611
  },
  "mvjd3uyi1ku37": {
    "bookId": "mub5wqbx5vlxq",
    "rating": 4.5,
    "order": 116,
    "createdAt": 1792662734971
  },
  "mvpfij90dlwge": {
    "bookId": "mvpfctz0ezugr",
    "rating": 4.5,
    "order": 117,
    "createdAt": 1793029575924
  },
  "mvpfj168j18s2": {
    "bookId": "mvpb52zgi1h4x",
    "rating": 4,
    "order": 118,
    "createdAt": 1793029599152
  },
  "mvpfjji0w2xdg": {
    "bookId": "mvpb7za90ec3f",
    "rating": 4,
    "order": 119,
    "createdAt": 1793029622904
  },
  "mvpfk24eofh0o": {
    "bookId": "mupghpaszekro",
    "rating": 4,
    "order": 120,
    "createdAt": 1793029647038
  },
  "mvpfkjmfwoa2j": {
    "bookId": "mupgawqafuiqy",
    "rating": 4,
    "order": 121,
    "createdAt": 1793029669719
  },
  "mvpfkx4y73ybl": {
    "bookId": "mvpb2la881996",
    "rating": 4,
    "order": 122,
    "createdAt": 1793029687235
  },
  "mvpfli7io22oy": {
    "bookId": "mupftzyi88h9i",
    "rating": 3.5,
    "order": 123,
    "createdAt": 1793029714542
  },
  "mvpflye6z67ln": {
    "bookId": "mvpfa78l77r6w",
    "rating": 4.5,
    "order": 124,
    "createdAt": 1793029735518
  },
  "mvpfmhxobzxgh": {
    "bookId": "mugz47mp6rhak",
    "rating": 3.5,
    "order": 125,
    "createdAt": 1793029760845
  },
  "mvpfn42s9fw2y": {
    "bookId": "mvpeygjvh1b3f",
    "rating": 5,
    "order": 126,
    "createdAt": 1793029789540
  },
  "mvpfnkl3zc9wa": {
    "bookId": "mvpbs7jmb32yr",
    "rating": 4.5,
    "order": 127,
    "createdAt": 1793029810935
  },
  "mvpfo0cliqaw7": {
    "bookId": "mugy92bbuhcba",
    "rating": 4,
    "order": 128,
    "createdAt": 1793029831365
  },
  "mvpfoe1da6mxq": {
    "bookId": "mugxksu2u05ar",
    "rating": 3,
    "order": 129,
    "createdAt": 1793029849105
  },
  "mvpfp2sfpez8f": {
    "bookId": "mue393f6oarpy",
    "rating": 3,
    "order": 130,
    "createdAt": 1793029881183
  },
  "mvpfpiyl1ri6z": {
    "bookId": "mue371g11yplf",
    "rating": 4,
    "order": 131,
    "createdAt": 1793029902141
  },
  "mvpfq0ds7tnzl": {
    "bookId": "mue33avy80vaq",
    "rating": 3.5,
    "order": 132,
    "createdAt": 1793029924720
  },
  "mvpfqj5j7d9q7": {
    "bookId": "mue31mo74z3yd",
    "rating": 4,
    "order": 133,
    "createdAt": 1793029949047
  },
  "mvpfr14jdeh13": {
    "bookId": "muv3jbgkdh5x8",
    "rating": 4,
    "order": 134,
    "createdAt": 1793029972340
  },
  "mvpfrhxzlye6z": {
    "bookId": "mvpbp8sg9f2ic",
    "rating": 5,
    "order": 135,
    "createdAt": 1793029994135
  },
  "mvpfrygmptkjd": {
    "bookId": "mue29dw26lox5",
    "rating": 3.5,
    "order": 136,
    "createdAt": 1793030015543
  },
  "mvpfslr1j0ooj": {
    "bookId": "mvpbm4rsf3dch",
    "rating": 4,
    "order": 137,
    "createdAt": 1793030045725
  },
  "mvpft0dp1iw0d": {
    "bookId": "muv3gln4m4aiu",
    "rating": 3,
    "order": 138,
    "createdAt": 1793030064685
  },
  "mvpftgfr0rc98": {
    "bookId": "mue27hztu0erf",
    "rating": 3.5,
    "order": 139,
    "createdAt": 1793030085495
  },
  "mvpfu1hi63mpl": {
    "bookId": "muv3eq5g7mgp6",
    "rating": 3.5,
    "order": 140,
    "createdAt": 1793030112774
  },
  "mvpfugu6wy9lc": {
    "bookId": "mvpbjbxj4amsl",
    "rating": 4.5,
    "order": 141,
    "createdAt": 1793030132670
  },
  "mvpfv0b8k8lhp": {
    "bookId": "mue1ya0fesueu",
    "rating": 3,
    "order": 142,
    "createdAt": 1793030157908
  },
  "mvpfvrvk2o954": {
    "bookId": "muv311a54wh4g",
    "rating": 4.5,
    "order": 143,
    "createdAt": 1793030193632
  },
  "mvpfw0gq3s7wf": {
    "bookId": "muv3ckkcyx67u",
    "rating": 4.5,
    "order": 144,
    "createdAt": 1793030204762
  },
  "mvpfwh3zjiok2": {
    "bookId": "mubbl08pa1giq",
    "rating": 3,
    "order": 145,
    "createdAt": 1793030226335
  },
  "mvpfwxm7565nx": {
    "bookId": "muv362n9cpas1",
    "rating": 4,
    "order": 146,
    "createdAt": 1793030247727
  },
  "mvpfxe51w2tkv": {
    "bookId": "muv2yo7fjlyr5",
    "rating": 4.5,
    "order": 147,
    "createdAt": 1793030269141
  },
  "mvpfxryp7xkoc": {
    "bookId": "muv2wo3tf7f14",
    "rating": 5,
    "order": 148,
    "createdAt": 1793030287057
  },
  "mvpfy6yc3w3fn": {
    "bookId": "mubb7ihy965gu",
    "rating": 4,
    "order": 149,
    "createdAt": 1793030306484
  },
  "mvpfyq40ga5bm": {
    "bookId": "mvpbfstnm5jq6",
    "rating": 4.5,
    "order": 150,
    "createdAt": 1793030331312
  },
  "mvpfz56cyuqwl": {
    "bookId": "muv2ut6imb0o2",
    "rating": 4,
    "order": 151,
    "createdAt": 1793030350836
  },
  "mvpfzn4fzmixy": {
    "bookId": "mubaf0qi73u5w",
    "rating": 4.5,
    "order": 152,
    "createdAt": 1793030374095
  },
  "mvpg05dwtc7s2": {
    "bookId": "muba9ocppc6gc",
    "rating": 3,
    "order": 153,
    "createdAt": 1793030397764
  },
  "mvpg0l8vaqqc1": {
    "bookId": "mvpbdgt9zxtt2",
    "rating": 4,
    "order": 154,
    "createdAt": 1793030418319
  },
  "mvpg1d4zqsg18": {
    "bookId": "muv2lnuixcsit",
    "rating": 4.5,
    "order": 155,
    "createdAt": 1793030454467
  },
  "mvpg1su3bxy90": {
    "bookId": "mub7tl5y6u8nk",
    "rating": 3,
    "order": 156,
    "createdAt": 1793030474811
  },
  "mvpg2f130nzvx": {
    "bookId": "mub7sabmqt2oc",
    "rating": 4,
    "order": 157,
    "createdAt": 1793030503575
  },
  "mvpg39flglzod": {
    "bookId": "mub7qb4stie48",
    "rating": 4,
    "order": 158,
    "createdAt": 1793030542978
  },
  "mwdi9t9j3564z": {
    "bookId": "mwdh7hmxm5fjs",
    "rating": 5,
    "order": 159,
    "createdAt": 1794485396071
  },
  "mwdib3uemqmnd": {
    "bookId": "mw9a6zn3xet3x",
    "rating": 3,
    "order": 160,
    "createdAt": 1794485456439
  },
  "mwdibzx7su5r6": {
    "bookId": "mwdh59an2xvqx",
    "rating": 5,
    "order": 161,
    "createdAt": 1794485498011
  },
  "mwdid1qyw46zn": {
    "bookId": "mwddsrzwt7cvs",
    "rating": 5,
    "order": 162,
    "createdAt": 1794485547034
  },
  "mwdie7674l4am": {
    "bookId": "mwdgc6froe7ut",
    "rating": 5,
    "order": 163,
    "createdAt": 1794485600719
  },
  "mwdif5d3pf0sc": {
    "bookId": "mw9a2apwg9z9g",
    "rating": 4,
    "order": 164,
    "createdAt": 1794485645031
  },
  "mwdig3ps2vd0p": {
    "bookId": "mwdg9xpaqzorx",
    "rating": 5,
    "order": 165,
    "createdAt": 1794485689552
  },
  "mwdih92k7asng": {
    "bookId": "mwddr9o21up3q",
    "rating": 4,
    "order": 166,
    "createdAt": 1794485743148
  },
  "mwdii90daitim": {
    "bookId": "mw99y8wi3qh5b",
    "rating": 3,
    "order": 167,
    "createdAt": 1794485789725
  },
  "mwdija5auxyyz": {
    "bookId": "mwdg7k6ja4lyv",
    "rating": 5,
    "order": 168,
    "createdAt": 1794485837854
  },
  "mwdik6k17cq2n": {
    "bookId": "mw99u6qi484zk",
    "rating": 2,
    "order": 169,
    "createdAt": 1794485879857
  },
  "mwdjgyvgqshq0": {
    "bookId": "mwdg2kxfy1p06",
    "rating": 5,
    "order": 170,
    "createdAt": 1794487409548
  },
  "mwdji36ky0pxx": {
    "bookId": "mw94mj7dbdi5k",
    "rating": 2,
    "order": 171,
    "createdAt": 1794487461789
  },
  "mwdjj88j3a0uh": {
    "bookId": "mwdg06g42hpxd",
    "rating": 5,
    "order": 172,
    "createdAt": 1794487514995
  },
  "mwdjk9bi2ache": {
    "bookId": "mwdfsic2dd8ug",
    "rating": 4.5,
    "order": 173,
    "createdAt": 1794487563054
  },
  "mwdjl3osheui8": {
    "bookId": "mwddgel4qr6uq",
    "rating": 4.5,
    "order": 174,
    "createdAt": 1794487602412
  },
  "mwdjlueijin5d": {
    "bookId": "mw93yu5pf9ck6",
    "rating": 2,
    "order": 175,
    "createdAt": 1794487637034
  },
  "mwdjmku46ol3w": {
    "bookId": "mwdfkfk3i0wnq",
    "rating": 4,
    "order": 176,
    "createdAt": 1794487671292
  },
  "mwdjnjsfvip8u": {
    "bookId": "mwdfnq02g3kc8",
    "rating": 4.5,
    "order": 177,
    "createdAt": 1794487716591
  },
  "mwdjoi9lyiw2q": {
    "bookId": "mw93dek2ilx28",
    "rating": 1.5,
    "order": 178,
    "createdAt": 1794487761273
  },
  "mwdjpi2ldz6gj": {
    "bookId": "mw93ga0epvi4k",
    "rating": 3,
    "order": 179,
    "createdAt": 1794487807677
  },
  "mwdjqjjegjv9c": {
    "bookId": "mwddef5qm54vr",
    "rating": 3.5,
    "order": 180,
    "createdAt": 1794487856234
  },
  "mwdjrqkykrvw2": {
    "bookId": "mwddb2q6e8vvg",
    "rating": 4,
    "order": 181,
    "createdAt": 1794487912018
  },
  "mwdjsmo25zg1r": {
    "bookId": "mwdfcqdamrndg",
    "rating": 5,
    "order": 182,
    "createdAt": 1794487953602
  },
  "mwdjtj4msh8s0": {
    "bookId": "mw935epji9l9o",
    "rating": 4,
    "order": 183,
    "createdAt": 1794487995670
  },
  "mwdjudxeqr46k": {
    "bookId": "mwdd6vwglho7k",
    "rating": 4.5,
    "order": 184,
    "createdAt": 1794488035586
  },
  "mwdjvab7u453m": {
    "bookId": "mw92uzkmi5msq",
    "rating": 1,
    "order": 185,
    "createdAt": 1794488077555
  },
  "mwdjwbg1gm71f": {
    "bookId": "mw92t6i5nvzih",
    "rating": 3.5,
    "order": 186,
    "createdAt": 1794488125681
  },
  "mwdjxbba16wfv": {
    "bookId": "mw2fzlfkc4vra",
    "rating": 3.5,
    "order": 187,
    "createdAt": 1794488172166
  },
  "mwdjyx0su1qms": {
    "bookId": "mw2fvlhrqtmpd",
    "rating": 3,
    "order": 188,
    "createdAt": 1794488246956
  },
  "mwdjzwzu3h9ys": {
    "bookId": "mwdd55qki3ego",
    "rating": 3.5,
    "order": 189,
    "createdAt": 1794488388321
  },
  "mwdk2npk0lroi": {
    "bookId": "mwdd3jsfi3lvk",
    "rating": 4.5,
    "order": 190,
    "createdAt": 1794488421512
  },
  "mwdk3lqfpxce5": {
    "bookId": "mw263fuugtnyl",
    "rating": 2.5,
    "order": 191,
    "createdAt": 1794488465607
  },
  "mwdk4kjydpqlr": {
    "bookId": "mwdf8wqrdraet",
    "rating": 5,
    "order": 192,
    "createdAt": 1794488510734
  },
  "mwdk6m8qz5rcg": {
    "bookId": "mw260t0s4bfqr",
    "rating": 2,
    "order": 193,
    "createdAt": 1794488606234
  },
  "mwdk7pifj5dfn": {
    "bookId": "mwdf4r5rvk6ok",
    "rating": 4,
    "order": 194,
    "createdAt": 1794488657127
  },
  "mwdk8lca58d0p": {
    "bookId": "mwdf1751bb5z1",
    "rating": 4.5,
    "order": 195,
    "createdAt": 1794488698378
  },
  "mwdk9h12fknvp": {
    "bookId": "mwdey1s822l89",
    "rating": 5,
    "order": 196,
    "createdAt": 1794488739446
  },
  "mwdka6swm27st": {
    "bookId": "mw9br9wg45mki",
    "rating": 3,
    "order": 197,
    "createdAt": 1794488772848
  },
  "mwdkb4jbpc8lf": {
    "bookId": "mwdeviiecnfc8",
    "rating": 4.5,
    "order": 198,
    "createdAt": 1794488816567
  },
  "mwdkbx1axsstd": {
    "bookId": "mwdeqexfjsrq8",
    "rating": 4.5,
    "order": 199,
    "createdAt": 1794488853502
  },
  "mwdkco0hdla96": {
    "bookId": "mw0ksyxlhit41",
    "rating": 4.5,
    "order": 200,
    "createdAt": 1794488888465
  },
  "mwdkdh5m0dvx6": {
    "bookId": "mw9bk81f2gn0w",
    "rating": 4.5,
    "order": 201,
    "createdAt": 1794488926234
  },
  "mwdke83lw3lc2": {
    "bookId": "mwdej5uf1k2c7",
    "rating": 4,
    "order": 202,
    "createdAt": 1794488961153
  },
  "mwdkeyxmtqu94": {
    "bookId": "mw0kr9gk92t3g",
    "rating": 3,
    "order": 203,
    "createdAt": 1794488995930
  },
  "mwdkfwi8qymhm": {
    "bookId": "mw9bq3k48oah1",
    "rating": 4.5,
    "order": 204,
    "createdAt": 1794489039440
  },
  "mwdkgnvwui5xz": {
    "bookId": "mw9bnbq3aa2o8",
    "rating": 4,
    "order": 205,
    "createdAt": 1794489074924
  },
  "mwdkhh06wy0x6": {
    "bookId": "mwden867qp368",
    "rating": 5,
    "order": 206,
    "createdAt": 1794489112662
  },
  "mwdkij8vy0a3b": {
    "bookId": "mw9bi21ntr0zn",
    "rating": 4,
    "order": 207,
    "createdAt": 1794489162223
  },
  "mwdkj8en0hg5g": {
    "bookId": "mw0kkilmw9wee",
    "rating": 2,
    "order": 208,
    "createdAt": 1794489194831
  },
  "mwdkjwlv2fj8t": {
    "bookId": "mw0kh5ywildep",
    "rating": 2,
    "order": 209,
    "createdAt": 1794489226195
  },
  "mwdkkhj51w8nt": {
    "bookId": "mw0kj37u2imka",
    "rating": 2.5,
    "order": 210,
    "createdAt": 1794489253313
  },
  "mwdkn0e84y81x": {
    "bookId": "mvqiaxgs9navm",
    "rating": 4.5,
    "order": 211,
    "createdAt": 1794489371072
  },
  "mwdknt9gx56qw": {
    "bookId": "mw9bfco4f0tum",
    "rating": 3,
    "order": 212,
    "createdAt": 1794489408485
  },
  "mwdkq63z605hs": {
    "bookId": "mvqhs4voqtjvd",
    "rating": 2.5,
    "order": 213,
    "createdAt": 1794489518447
  },
  "mwdkr1dx8dx91": {
    "bookId": "mw9be6moh7i64",
    "rating": 4.5,
    "order": 214,
    "createdAt": 1794489558981
  },
  "mwdktyxyswqeh": {
    "bookId": "mvqi7ams4670n",
    "rating": 3.5,
    "order": 215,
    "createdAt": 1794489695782
  },
  "mwdkutrtav7jm": {
    "bookId": "mvqhm7us4djd9",
    "rating": 2,
    "order": 216,
    "createdAt": 1794489735737
  },
  "mwdkvq4gfupbc": {
    "bookId": "mwdebac2stoa2",
    "rating": 4.5,
    "order": 217,
    "createdAt": 1794489777664
  },
  "mwdkwntbtlp1x": {
    "bookId": "mwde9di0neg8a",
    "rating": 4.5,
    "order": 218,
    "createdAt": 1794489821327
  },
  "mwdkxkwbp9tmr": {
    "bookId": "mw9b4vr1jhb8k",
    "rating": 4,
    "order": 219,
    "createdAt": 1794489864203
  },
  "mwdkympojga0g": {
    "bookId": "mvqhdx4u9vlgc",
    "rating": 2,
    "order": 220,
    "createdAt": 1794489913212
  },
  "mwdkzwyktp4nv": {
    "bookId": "mw9b9q1r213qr",
    "rating": 3.5,
    "order": 221,
    "createdAt": 1794489973148
  },
  "mwjbf1wp6vi8s": {
    "bookId": "msoiw9djyo5go",
    "rating": 4.5,
    "order": 222,
    "createdAt": 1794836680297
  },
  "mwjd26dzb4wkz": {
    "bookId": "msok6li7qy856",
    "rating": 3.5,
    "order": 223,
    "createdAt": 1794839438807
  },
  "mww49f9w9at6h": {
    "bookId": "mt8pz0rl1irru",
    "rating": 4,
    "order": 224,
    "createdAt": 1795610720660
  },
  "mxg5za5i414u6": {
    "bookId": "mvqn2pbfdhkqu",
    "rating": 2.5,
    "order": 225,
    "createdAt": 1796822930215
  },
  "mxstft7qcu268": {
    "bookId": "mshmunb4h86do",
    "rating": 5,
    "order": 226,
    "createdAt": 1797587933321
  },
  "mxu828z6sgr2e": {
    "bookId": "msd6kwdmivlln",
    "rating": 5,
    "order": 227,
    "createdAt": 1797672954895
  },
  "mxyj0yyscg9v8": {
    "bookId": "mub7fykvvjlez",
    "rating": 5,
    "order": 228,
    "createdAt": 1797933235204
  }
};

export const LIBRARY_SOURCE: LibrarySourceMeta = {
  "rawSha256": "f91edeabe7c7b64a21137081f2aefe2479099f92fa6d7f81f00fdbb234ea294b",
  "ownerLibraryEntries": 622,
  "matchedPersonalBooks": 620,
  "catalogBooks": 636,
  "outsideCatalogBooks": 16,
  "missingOwnerBookReferences": 1,
  "commonReads": 0,
  "clubs": 0,
  "following": 0,
  "reviews": 228,
  "fiveStarReviews": 29,
  "pagesMissing": 0,
  "publisherMissing": 1,
  "invalidDates": 0,
  "rawCatalogBooks": 642,
  "rawMatchedPersonalBooks": 621,
  "rawOutsideCatalogBooks": 21,
  "mergedDuplicateBooks": 6,
  "mergedOwnerDuplicateEntries": 1,
  "mergedOutsideDuplicateEntries": 5
};
