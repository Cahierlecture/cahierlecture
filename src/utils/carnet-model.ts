/**
 * Carnet de lecture — modèle pur (aucune API DOM, aucun réseau, aucun JS legacy exécuté).
 *
 * Règles de fiabilité appliquées dans tout ce fichier :
 * - `dateLecture` (date calendaire AAAA-MM-JJ valide) est la SEULE date utilisée pour
 *   toute statistique temporelle ou de lecture. `addedAt`, `importedAt`, `createdAt`
 *   et `order` ne sont JAMAIS utilisés comme date de lecture.
 * - `addedAt` ne sert qu'à un tri explicitement libellé « ajout à la bibliothèque »
 *   (page service de presse). Les horodatages des envies abandonnées décrivent des
 *   événements de wishlist, pas des lectures, et sont libellés comme tels.
 * - Les formats sont lus dans `formatLu` réel (Papier / Numérique / inconnu) ;
 *   jamais déduits du champ `origine`.
 * - Les durées `dateDebut` → `dateLecture` négatives sont signalées et exclues des
 *   records/moyennes ; elles ne sont jamais transformées en 1 jour.
 * - Aucune citation n'est créée à partir des avis ou des résumés : seules les
 *   publications de type `citation` avec texte non vide comptent.
 * - readinglog, clubs, lectures communes, following, dédicaces et chapters restent
 *   vides et expliqués (compteurs source à zéro).
 * - La complétion des sagas n'est pas déduite des doublons de tomes : les tomes sont
 *   dédupliqués et un groupe avec doublons n'est jamais déclaré terminé.
 *
 * Les fonctions de rendu retournent des chaînes HTML (fonctions pures, sans DOM),
 * partagées entre le SSR d'Astro et le recalcul local du navigateur — même pattern
 * que `reading-stats.ts` / `world-map.ts`.
 */
import { COUNTRY_FLAGS } from '../generated/world-map';
import type {
  ReadingAbandonedWish,
  ReadingOwnerProfile,
  ReadingPost,
} from '../generated/reading-meta';
import {
  parseLeadingFloat,
  parseLeadingInt,
  type EvolvingBook,
  type ShelfBook,
} from './library-model';
import { escapeHtml } from './library-renderer';
import { isValidReadingDate } from './reading-stats';
import { excerpt } from './text';
import { resolveCountryKey } from './world-map';

/* ------------------------------------------------------------------ */
/* Navigation des 12 pages (correctif du bug legacy page 12 inclus)   */
/* ------------------------------------------------------------------ */

export const CARNET_PAGE_COUNT = 12;

export const CARNET_PAGE_LABELS: readonly string[] = [
  'Livre ouvert & souvenirs',
  'Météo, citations & adaptations',
  'Maisons d’édition, univers & thèmes',
  'Passeport des pays & lieux',
  'Personnages & premières fois',
  'Stickers & ligne du temps',
  'Bilans & chapitres',
  'Toutes mes entrées',
  'Carnet de dédicaces',
  'Comparaisons & records',
  'Service de presse',
  'Prix littéraires (jury)',
] as const;

export function clampCarnetPage(page: number): number {
  if (!Number.isFinite(page)) return 1;
  return Math.min(CARNET_PAGE_COUNT, Math.max(1, Math.trunc(page)));
}

export interface CarnetNavState {
  page: number;
  totalPages: number;
  label: string;
  prevDisabled: boolean;
  nextDisabled: boolean;
}

/**
 * État de navigation du carnet. Correctif du bug legacy : dans index.html,
 * `nextBtn.disabled = n===8` désactivait le bouton « suivant » à la page 8 au
 * lieu de la dernière ; ici le bouton suivant reste actif jusqu'à la page 12.
 */
export function carnetNavState(page: number): CarnetNavState {
  const current = clampCarnetPage(page);
  return {
    page: current,
    totalPages: CARNET_PAGE_COUNT,
    label: `Page ${current} / ${CARNET_PAGE_COUNT} — ${CARNET_PAGE_LABELS[current - 1]}`,
    prevDisabled: current <= 1,
    nextDisabled: current >= CARNET_PAGE_COUNT,
  };
}

/* ------------------------------------------------------------------ */
/* Pagination du journal (page 8)                                     */
/* ------------------------------------------------------------------ */

export const CARNET_JOURNAL_PAGE_SIZE = 25;

export interface CarnetJournalPage<T> {
  items: T[];
  page: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
}

export function paginateCarnetJournal<T>(
  items: readonly T[],
  requestedPage: number,
  pageSize = CARNET_JOURNAL_PAGE_SIZE,
): CarnetJournalPage<T> {
  const size = Math.max(1, Math.trunc(pageSize) || CARNET_JOURNAL_PAGE_SIZE);
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / size));
  const raw = Number.isFinite(requestedPage) ? Math.trunc(requestedPage) : 1;
  const page = Math.min(totalPages, Math.max(1, raw));
  const start = (page - 1) * size;
  return {
    items: items.slice(start, start + size),
    page,
    totalPages,
    totalItems,
    pageSize: size,
  };
}

/* ------------------------------------------------------------------ */
/* Constantes portées du legacy (formules, pas d'exécution du JS)     */
/* ------------------------------------------------------------------ */

/** Seuil legacy : un sticker se débloque dès qu'un thème revient 2 fois. */
export const STICKER_THRESHOLD = 2;

export interface StickerTheme {
  kw: readonly string[];
  key: string;
  label: string;
}

export const STICKER_THEMES: readonly StickerTheme[] = [
  { kw: ['deuil', 'perte'], key: 'candle', label: 'Deuil' },
  { kw: ['famille'], key: 'house', label: 'Famille' },
  { kw: ['résilience', 'reconstruction', 'renaissance'], key: 'blossom', label: 'Résilience' },
  { kw: ['amitié'], key: 'people', label: 'Amitié' },
  { kw: ['guerre', 'conflit'], key: 'sword', label: 'Guerre' },
  { kw: ['voyage', 'exil'], key: 'suitcase', label: 'Voyage' },
  { kw: ['quête de soi', 'identité'], key: 'compass', label: 'Quête de soi' },
  { kw: ['amour', 'romance'], key: 'rose', label: 'Amour' },
  { kw: ['nature', 'écologie'], key: 'leaf', label: 'Nature' },
  { kw: ['espoir'], key: 'sun', label: 'Espoir' },
  { kw: ['liberté'], key: 'bird', label: 'Liberté' },
  { kw: ['justice', 'injustice'], key: 'scale', label: 'Justice' },
] as const;

/** Phrases météo legacy, indexées par la valeur brute du champ `ambiance`. */
export const WEATHER_PHRASES: Readonly<Record<string, string>> = {
  pluie: 'Il pleuvait.',
  soleil: 'Il faisait soleil.',
  nuit: 'C’était la nuit.',
  voyage: 'Vous étiez en voyage.',
  cocooning: 'Une ambiance cocooning.',
  cheminee: 'Au coin du feu.',
  plage: 'Les pieds dans le sable.',
};

export interface CarnetTagDefinition {
  key: string;
  label: string;
  phrase: string;
}

/** Libellés legacy des univers (clé brute → libellé lisible). */
export const UNIVERS_TAGS: readonly CarnetTagDefinition[] = [
  { key: 'forest', label: 'Forêts', phrase: 'dans les forêts' },
  { key: 'beach', label: 'Mer / bord de mer', phrase: 'près de la mer' },
  { key: 'house', label: 'Villages', phrase: 'dans les villages' },
  { key: 'train', label: 'Trains', phrase: 'dans les trains' },
  { key: 'coffee', label: 'Cafés', phrase: 'dans les cafés' },
  { key: 'mountain', label: 'Montagnes', phrase: 'en montagne' },
  { key: 'castle', label: 'Châteaux', phrase: 'dans des châteaux' },
  { key: 'leaf', label: 'Campagnes', phrase: 'à la campagne' },
  { key: 'city', label: 'Ville / métropole', phrase: 'en pleine ville' },
  { key: 'hospital', label: 'Hôpital / clinique', phrase: 'à l’hôpital' },
  { key: 'scale', label: 'Commissariat / tribunal', phrase: 'entre commissariat et tribunal' },
  { key: 'briefcase', label: 'Bureau / lieu de travail', phrase: 'au bureau' },
  { key: 'sword', label: 'Front de guerre', phrase: 'sur le front' },
] as const;

/** Libellés legacy des thèmes récurrents (clé brute → libellé lisible). */
export const RECURRING_TAGS: readonly CarnetTagDefinition[] = [
  { key: 'crown', label: 'Les héroïnes', phrase: 'des héroïnes' },
  { key: 'house', label: 'Les familles', phrase: 'des familles' },
  { key: 'magnifier', label: 'Les enquêtes', phrase: 'des enquêtes' },
  { key: 'people', label: 'Les amitiés', phrase: 'des amitiés' },
  { key: 'rose', label: 'Les romances lentes', phrase: 'des romances lentes' },
  { key: 'swordheart', label: 'Les ennemis qui deviennent amoureux', phrase: 'des ennemis qui deviennent amoureux' },
  { key: 'scale', label: 'Les erreurs judiciaires', phrase: 'des erreurs judiciaires' },
  { key: 'blossom', label: 'Les seconds départs / nouvelles vies', phrase: 'des seconds départs' },
  { key: 'dagger', label: 'Les tueurs en série', phrase: 'des tueurs en série' },
  { key: 'moon', label: 'Les enquêteur·rices hanté·es', phrase: 'des enquêteur·rices hanté·es' },
  { key: 'scroll', label: 'Les secrets de famille', phrase: 'des secrets de famille' },
  { key: 'sword', label: 'Les rivalités fraternelles', phrase: 'des rivalités fraternelles' },
  { key: 'flag', label: 'La résistance / rébellion', phrase: 'la résistance' },
  { key: 'medal', label: 'L’ascension sociale', phrase: 'l’ascension sociale' },
  { key: 'sun', label: 'La rédemption', phrase: 'la rédemption' },
  { key: 'masks', label: 'Les doubles vies / identités secrètes', phrase: 'des doubles vies' },
] as const;

/** Détection polar legacy : regex sur les genres + ambiances livre connues. */
export const POLAR_GENRE_REGEX = /polar|thriller|policier|roman noir|\bnoir\b|crime|enqu[eê]te|suspense|whodunit/i;

export const POLAR_AMBIANCES: readonly string[] = [
  'Sombre & poétique', 'Thriller psychologique étouffant', 'Noir social français', 'Huis clos oppressant',
  'Polar nordique glacial', 'Enquête haletante', 'Thriller domestique', 'Roman noir rural',
  'Whodunit à l\'anglaise', 'Tueur en série glaçant', 'Polar historique', 'Page-turner addictif',
  'Cosy mystery', 'Noir américain', 'Twist final redoutable',
];

const MONTHS_FR = [
  'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre',
] as const;

const DAY_MS = 86_400_000;

/* ------------------------------------------------------------------ */
/* Port de parsePrizes (champ libre info.prixLitteraire)              */
/* ------------------------------------------------------------------ */

export function simNorm(value: unknown): string {
  return String(value ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9 ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function prizeKey(name: string): string {
  return simNorm(name).replace(/^(le )?prix (de la |de l |du |des |de |d )?/, '');
}

/**
 * Port de la formule legacy : « Prix Goncourt, Prix des lecteurs » → deux prix ;
 * « Aucun » et « Autre prix » ne comptent pas ; dédoublonnage par clé normalisée.
 */
export function parsePrizes(value: unknown): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  for (const raw of String(value ?? '').split(/[,;\n]+/)) {
    const name = raw.trim().replace(/\s+/g, ' ');
    const normalized = simNorm(name);
    if (!name || normalized === 'aucun' || normalized === 'autre prix') continue;
    const key = prizeKey(name);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(name);
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Types d'entrée et de sortie du modèle                              */
/* ------------------------------------------------------------------ */

export interface CarnetReviewInput {
  id: string;
  bookId: string;
  rating?: number;
  createdAt?: number;
  /** Corps Markdown complet de l'avis (optionnel côté recalcul local). */
  body?: string;
}

/** Compteurs des sources communauté restées vides dans la sauvegarde. */
export interface CarnetEmptySourceCounts {
  chapters: number;
  dedications: number;
  readingLogs: number;
  clubs: number;
  commonReads: number;
  following: number;
}

export interface CarnetModelInput {
  /** Bibliothèque fusionnée (mergeLibraryBooks) : seules les entrées owner. */
  books: ShelfBook[];
  /** Catalogue complet, pour les jointures de titres (wishes, posts hors PAL). */
  catalog: EvolvingBook[];
  reviews: CarnetReviewInput[];
  posts: ReadingPost[];
  ownerProfile: ReadingOwnerProfile;
  abandonedWishes: ReadingAbandonedWish[];
  emptySources?: Partial<CarnetEmptySourceCounts>;
  /** « Maintenant » pour les bilans/comparaisons ; date locale, comme le legacy. */
  now?: Date;
}

export interface CarnetCounters {
  readTotal: number;
  datedReadCount: number;
  souvenirsEligible: number;
  souvenirsTopCount: number;
  stickersUnlocked: number;
  stickersTotal: number;
  publisherGroups: number;
  servicePressTotal: number;
  servicePressRead: number;
  postsTotal: number;
  postsEligible: number;
  reviewsTotal: number;
  journalEntriesTotal: number;
  abandonedWishes: number;
  countryLabels: number;
  countryMappedKeys: number;
  formatPapier: number;
  formatNumerique: number;
  formatOther: number;
  formatUnknown: number;
  durationPairs: number;
  negativeDurations: number;
  sameDayDurations: number;
  citationPosts: number;
  characterAssignments: number;
  charactersDistinct: number;
  juryGroups: number;
}

export interface CarnetSouvenirItem {
  bookId: string;
  title: string;
  author: string;
  cover?: string;
  /** Date de lecture valide, ou null (jamais remplacée par addedAt). */
  dateLecture: string | null;
  emotions: string[];
  lieuLecture?: string;
  musiqueLecture?: string;
  ambiance?: string;
  ambiancePhrase?: string;
  pages: number | null;
  myRating?: number;
}

export interface CarnetEmotionCount {
  emotion: string;
  count: number;
  /** Part relative au maximum, comme la jauge legacy (0-100). */
  percent: number;
}

export interface CarnetCitationItem {
  id: string;
  text: string;
  bookId: string | null;
  bookTitle: string | null;
  createdAt: number;
}

export interface CarnetAdaptationItem {
  bookId: string;
  bookTitle: string;
  /** Titre de l'adaptation, ou null si la source ne le renseigne pas (jamais emprunté au livre). */
  adaptationTitle: string | null;
  type?: string;
  year?: string;
  seen: boolean;
}

export interface CarnetPublisherGroup {
  name: string;
  count: number;
  /** Année de la plus ancienne dateLecture valide du groupe, sinon null. */
  firstYear: number | null;
  /** Mois AAAA-MM de la plus récente dateLecture valide du groupe, sinon null. */
  lastMonth: string | null;
  topAuthor: { name: string; count: number } | null;
}

export interface CarnetTagCount {
  key: string;
  label: string;
  phrase: string;
  count: number;
}

export interface CarnetCountryLabel {
  label: string;
  count: number;
  /** Clé de tracé monde résolue (alias inclus), ou null si non mappé. */
  key: string | null;
  flag: string;
}

export interface CarnetLieuCount {
  name: string;
  count: number;
}

export interface CarnetFirstItem {
  label: string;
  done: boolean;
  bookTitle: string | null;
  /**
   * true seulement si toutes les correspondances ont une dateLecture valide et permettent l'ordre ;
   * false si l'une est non datée : le rendu devient une correspondance neutre, sans coche ni primauté.
   */
  dated: boolean;
  note?: string;
}

export interface CarnetFirstCategory {
  title: string;
  items: CarnetFirstItem[];
}

export interface CarnetStickerItem {
  key: string;
  label: string;
  count: number;
  unlocked: boolean;
}

export interface CarnetTimelineMilestone {
  label: string;
  bookId: string;
  title: string;
  dateLecture: string;
  year: number;
}

export interface CarnetBilan {
  year: number;
  month: number | null;
  count: number;
  pages: number;
  authorsCount: number;
  topGenre: { name: string; count: number } | null;
}

export interface CarnetAbandonedWishItem {
  bookId: string;
  title: string | null;
  author: string | null;
  /** Horodatage d'ajout à la wishlist (événement wishlist, pas une lecture). */
  addedAt: number;
  /** Horodatage de retrait de la wishlist. */
  removedAt: number;
}

export interface CarnetJournalEntry {
  kind: 'avis' | 'publication';
  id: string;
  /** Horodatage de publication de l'entrée (pas une date de lecture). */
  createdAt: number | null;
  bookId: string | null;
  bookTitle: string | null;
  bookAuthor: string | null;
  rating?: number;
  postType?: string;
  /** Extrait en texte brut (avis) ou texte source (publication). */
  text: string;
  /** Corps Markdown complet (avis) ou texte source intégral (publication). */
  fullText: string;
  emotions: string[];
}

export interface CarnetDurationStats {
  pairs: number;
  negative: number;
  negativeValues: number[];
  sameDay: number;
  valid: number;
  averageValidDays: number | null;
  invalidStartDates: number;
}

export interface CarnetPeriodStats {
  label: string;
  count: number;
  pages: number;
  topGenre: { name: string; count: number } | null;
}

export interface CarnetServicePressItem {
  bookId: string;
  title: string;
  author: string;
  status: string;
  /** Tri « ajout à la bibliothèque » explicitement libellé, pas une date de lecture. */
  addedAt: number | null;
  dateLecture: string | null;
}

export interface CarnetJuryBook {
  bookId: string;
  title: string;
  author: string;
  status: string;
}

export interface CarnetJuryGroup {
  name: string;
  total: number;
  readCount: number;
  books: CarnetJuryBook[];
}

export interface CarnetModel {
  counters: CarnetCounters;
  now: { year: number; month: number };
  profile: {
    name: string;
    bio: string;
    createdAt: number;
    isAuthor: boolean;
  };
  bookSpread: {
    readTotal: number;
    countryLabels: number;
    authorsCount: number;
    sagaGroups: number;
    sagaCompletedClean: number;
    sagaGroupsWithDuplicates: number;
    totalPages: number;
    estimatedHours: number;
    polarCount: number;
  };
  souvenirs: CarnetSouvenirItem[];
  weather: CarnetEmotionCount[];
  citations: CarnetCitationItem[];
  adaptations: {
    withAdaptation: number;
    seen: number;
    items: CarnetAdaptationItem[];
  };
  publishers: {
    total: number;
    top: CarnetPublisherGroup[];
  };
  univers: CarnetTagCount[];
  recurring: CarnetTagCount[];
  countries: {
    labels: CarnetCountryLabel[];
    mappedKeys: number;
    unmappedLabels: string[];
  };
  lieux: CarnetLieuCount[];
  characters: {
    distinct: string[];
    assignments: number;
  };
  firsts: CarnetFirstCategory[];
  stickers: {
    items: CarnetStickerItem[];
    unlocked: number;
    total: number;
    threshold: number;
  };
  timeline: {
    milestones: CarnetTimelineMilestone[];
    datedCount: number;
    readTotal: number;
  };
  bilans: {
    month: CarnetBilan;
    year: CarnetBilan;
  };
  chapters: { count: number };
  abandonedWishes: CarnetAbandonedWishItem[];
  journal: {
    entries: CarnetJournalEntry[];
    totalItems: number;
    pageSize: number;
    totalPages: number;
  };
  dedications: { count: number };
  comparisons: {
    yearNow: CarnetPeriodStats;
    yearBefore: CarnetPeriodStats;
    monthNow: CarnetPeriodStats;
    monthBefore: CarnetPeriodStats;
    bestMonth: { key: string; label: string; count: number } | null;
    thickest: { title: string; pages: number } | null;
    fastest: { title: string; days: number } | null;
    durations: CarnetDurationStats;
    streak: { available: boolean; reason: string };
  };
  servicePress: {
    items: CarnetServicePressItem[];
    total: number;
    readCount: number;
  };
  jury: {
    groups: CarnetJuryGroup[];
    total: number;
    /** Livres lus avec un prix réel dans info.prixLitteraire (champ distinct). */
    prixLitteraireBooks: number;
  };
  emptySources: CarnetEmptySourceCounts;
}

/* ------------------------------------------------------------------ */
/* Helpers internes                                                   */
/* ------------------------------------------------------------------ */

function cleanText(value: unknown): string {
  return typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : '';
}

function cleanList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.map(cleanText).filter(Boolean);
}

/**
 * SEULE source de date de lecture : une dateLecture calendaire valide.
 * Jamais de repli sur addedAt / importedAt / createdAt / order.
 */
function readingDateOf(book: ShelfBook): string | null {
  return isValidReadingDate(book.entry.dateLecture) ? book.entry.dateLecture : null;
}

function infoOf(book: ShelfBook | EvolvingBook) {
  return book.info ?? book.readingDetails?.info;
}

function sagaOf(book: ShelfBook | EvolvingBook) {
  const detailed = book.readingDetails?.saga;
  if (detailed?.name) return detailed;
  if (!book.saga?.name) return undefined;
  return {
    name: book.saga.name,
    ...(book.saga.tome ? { tome: book.saga.tome } : {}),
    ...(book.saga.total ? { total: book.saga.total } : {}),
  };
}

function isPolarBook(book: ShelfBook | EvolvingBook): boolean {
  const genres = book.genres ?? [];
  if (genres.some((genre) => POLAR_GENRE_REGEX.test(genre))) return true;
  return POLAR_AMBIANCES.includes(cleanText(infoOf(book)?.ambiance));
}

function hasGenre(book: ShelfBook | EvolvingBook, keyword: string): boolean {
  return (book.genres ?? []).some((genre) => genre.toLowerCase().includes(keyword));
}

function hasPays(book: ShelfBook | EvolvingBook, keyword: string): boolean {
  return cleanList(infoOf(book)?.pays).some((pays) => pays.toLowerCase().includes(keyword));
}

function yearOf(dateLecture: string): number {
  return Number(dateLecture.slice(0, 4));
}

function monthOf(dateLecture: string): number {
  return Number(dateLecture.slice(5, 7));
}

function topGenreOf(books: Array<ShelfBook | EvolvingBook>): { name: string; count: number } | null {
  const tally = new Map<string, number>();
  for (const book of books) {
    for (const genre of book.genres ?? []) {
      const name = cleanText(genre);
      if (name) tally.set(name, (tally.get(name) ?? 0) + 1);
    }
  }
  const top = [...tally.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'fr'))[0];
  return top ? { name: top[0], count: top[1] } : null;
}

interface FirstMatch {
  book: ShelfBook;
  dateLecture: string | null;
}

/**
 * « Première » occurrence : l'ordre n'est affirmé que si toutes les
 * correspondances ont une dateLecture valide. Si l'une d'elles est non datée,
 * elle peut être plus ancienne : on conserve une correspondance pour information,
 * mais on marque explicitement l'ordre comme non déterminé.
 */
function firstMatch(books: ShelfBook[], predicate: (book: ShelfBook) => boolean): FirstMatch | null {
  const matches = books.filter(predicate);
  if (!matches.length) return null;
  const dated = matches
    .filter((book) => readingDateOf(book) !== null)
    .sort((a, b) => {
      const da = readingDateOf(a)!;
      const db = readingDateOf(b)!;
      return da.localeCompare(db) || a.id.localeCompare(b.id);
    });
  // Une seule correspondance sans date suffit à rendre l’ordre indéterminé.
  if (dated.length !== matches.length) {
    return { book: dated[0] ?? matches[0], dateLecture: null };
  }
  return { book: dated[0], dateLecture: readingDateOf(dated[0]) };
}

function firstItem(label: string, match: FirstMatch | null, note?: string): CarnetFirstItem {
  return {
    label,
    done: match !== null,
    bookTitle: match ? match.book.title : null,
    dated: match ? match.dateLecture !== null : false,
    ...(note ? { note } : {}),
  };
}

function boolItem(label: string, done: boolean, note?: string): CarnetFirstItem {
  return { label, done, bookTitle: null, dated: false, ...(note ? { note } : {}) };
}

/* ------------------------------------------------------------------ */
/* Calcul du modèle                                                   */
/* ------------------------------------------------------------------ */

export function computeCarnetModel(input: CarnetModelInput): CarnetModel {
  const now = input.now ?? new Date();
  const nowYear = now.getFullYear();
  const nowMonth = now.getMonth() + 1;
  const books = input.books;
  const readBooks = books.filter((book) => book.entry.status === 'read');

  const catalogById = new Map(input.catalog.map((book) => [book.id, book]));
  const titleOf = (bookId: string | null | undefined): string | null =>
    (bookId ? catalogById.get(bookId)?.title ?? null : null);
  const authorOf = (bookId: string | null | undefined): string | null =>
    (bookId ? catalogById.get(bookId)?.author ?? null : null);

  const emptySources: CarnetEmptySourceCounts = {
    chapters: input.emptySources?.chapters ?? 0,
    dedications: input.emptySources?.dedications ?? 0,
    readingLogs: input.emptySources?.readingLogs ?? 0,
    clubs: input.emptySources?.clubs ?? 0,
    commonReads: input.emptySources?.commonReads ?? 0,
    following: input.emptySources?.following ?? 0,
  };

  /* ---- Dates de lecture (dateLecture valide uniquement) ---- */
  const datedRead = readBooks
    .filter((book) => readingDateOf(book) !== null)
    .sort((a, b) => {
      const da = readingDateOf(a)!;
      const db = readingDateOf(b)!;
      return da.localeCompare(db) || a.id.localeCompare(b.id);
    });

  /* ---- Page 1 : livre ouvert + souvenirs ---- */
  const totalPages = readBooks.reduce((sum, book) => sum + (book.pages ?? 0), 0);
  const authorsCount = new Set(readBooks.map((book) => cleanText(book.author)).filter(Boolean)).size;

  // Sagas : tomes dédupliqués ; un groupe avec doublons n'est jamais déclaré terminé.
  interface SagaAggregate {
    tomeKeys: Map<string, number>;
    totalDeclared: number;
  }
  const sagaAggregates = new Map<string, SagaAggregate>();
  for (const book of readBooks) {
    const saga = sagaOf(book);
    if (!saga?.name || (saga.type && saga.type !== 'tome')) continue;
    const aggregate = sagaAggregates.get(saga.name) ?? { tomeKeys: new Map<string, number>(), totalDeclared: 0 };
    const tome = parseLeadingFloat(saga.tome);
    const key = tome > 0 ? `tome:${tome}` : `id:${book.id}`;
    aggregate.tomeKeys.set(key, (aggregate.tomeKeys.get(key) ?? 0) + 1);
    const declared = parseLeadingInt(saga.total);
    if (declared > 0) aggregate.totalDeclared = declared;
    sagaAggregates.set(saga.name, aggregate);
  }
  let sagaCompletedClean = 0;
  let sagaGroupsWithDuplicates = 0;
  for (const aggregate of sagaAggregates.values()) {
    const hasDuplicates = [...aggregate.tomeKeys.values()].some((count) => count > 1);
    if (hasDuplicates) sagaGroupsWithDuplicates += 1;
    const distinctTomes = aggregate.tomeKeys.size;
    if (!hasDuplicates && aggregate.totalDeclared > 0 && distinctTomes >= aggregate.totalDeclared) {
      sagaCompletedClean += 1;
    }
  }

  const polarCount = readBooks.filter(isPolarBook).length;

  // Souvenirs : éligibilité legacy, tri dateLecture desc (les non datés passent après,
  // sans jamais recevoir de date empruntée), top 12. Le test truthy de myRating est
  // intentionnel : une note zéro seule ne débloque pas ce souvenir legacy (202 éligibles).
  // La note zéro reste néanmoins conservée et affichée dans les fiches/historiques.
  const souvenirEligible = readBooks.filter((book) => {
    const entry = book.entry;
    return Boolean(
      (entry.emotions && entry.emotions.length)
      || entry.myRating
      || cleanText(entry.lieuLecture)
      || cleanText(entry.musiqueLecture)
      || cleanText(entry.ambiance),
    );
  });
  const souvenirSorted = souvenirEligible.slice().sort((a, b) => {
    const da = readingDateOf(a);
    const db = readingDateOf(b);
    if (da && db) return db.localeCompare(da) || a.id.localeCompare(b.id);
    if (da) return -1;
    if (db) return 1;
    return a.id.localeCompare(b.id);
  });
  const souvenirs: CarnetSouvenirItem[] = souvenirSorted.slice(0, 12).map((book) => {
    const entry = book.entry;
    const ambiance = cleanText(entry.ambiance);
    return {
      bookId: book.id,
      title: book.title,
      author: book.author,
      ...(book.cover ? { cover: book.cover } : {}),
      dateLecture: readingDateOf(book),
      emotions: cleanList(entry.emotions).slice(0, 3),
      ...(cleanText(entry.lieuLecture) ? { lieuLecture: cleanText(entry.lieuLecture) } : {}),
      ...(cleanText(entry.musiqueLecture) ? { musiqueLecture: cleanText(entry.musiqueLecture) } : {}),
      ...(ambiance ? { ambiance, ambiancePhrase: WEATHER_PHRASES[ambiance] } : {}),
      // Jamais de repli sur currentPage : une page atteinte n'est pas un total lu.
      pages: book.pages ?? null,
      ...(typeof entry.myRating === 'number' ? { myRating: entry.myRating } : {}),
    };
  });

  /* ---- Page 2 : météo, citations, adaptations ---- */
  // Météo émotionnelle : tally legacy sur toutes les entrées de la bibliothèque.
  const emotionTally = new Map<string, number>();
  for (const book of books) {
    for (const emotion of cleanList(book.entry.emotions)) {
      emotionTally.set(emotion, (emotionTally.get(emotion) ?? 0) + 1);
    }
  }
  const weatherTop = [...emotionTally.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'fr'))
    .slice(0, 6);
  const weatherMax = Math.max(1, ...weatherTop.map(([, count]) => count));
  const weather: CarnetEmotionCount[] = weatherTop.map(([emotion, count]) => ({
    emotion,
    count,
    percent: Math.round((count / weatherMax) * 100),
  }));

  // Citations : uniquement les publications de type « citation » avec texte non vide.
  // Aucune citation n'est déduite des avis ou des résumés.
  const citations: CarnetCitationItem[] = input.posts
    .filter((post) => post.type === 'citation' && cleanText(post.text))
    .sort((a, b) => b.createdAt - a.createdAt || a.id.localeCompare(b.id))
    .slice(0, 6)
    .map((post) => ({
      id: post.id,
      text: post.text,
      bookId: post.bookId ?? null,
      bookTitle: titleOf(post.bookId),
      createdAt: post.createdAt,
    }));

  const adaptationBooks = readBooks.filter((book) => book.readingDetails?.adaptation);
  const adaptations = {
    withAdaptation: adaptationBooks.length,
    seen: adaptationBooks.filter((book) => book.entry.adaptationSeen === true).length,
    items: adaptationBooks.slice(0, 4).map((book) => {
      const adaptation = book.readingDetails!.adaptation!;
      return {
        bookId: book.id,
        bookTitle: book.title,
        // Sans titre source, on n'emprunte pas celui du livre : null → « titre non renseigné ».
        adaptationTitle: cleanText(adaptation.title) || null,
        ...(cleanText(adaptation.type) ? { type: cleanText(adaptation.type) } : {}),
        ...(cleanText(adaptation.year) ? { year: cleanText(adaptation.year) } : {}),
        seen: book.entry.adaptationSeen === true,
      };
    }),
  };

  /* ---- Page 3 : éditeurs (groupes de base), univers, récurrents ---- */
  const publisherMap = new Map<string, ShelfBook[]>();
  for (const book of readBooks) {
    // Repli identique au tracker (reading-selectors.publisherForBook) : un éditeur vide
    // reste visible dans le groupe « Maison d’édition non renseignée » au lieu d’être ignoré.
    const name = cleanText(book.publisher) || 'Maison d’édition non renseignée';
    const list = publisherMap.get(name) ?? [];
    list.push(book);
    publisherMap.set(name, list);
  }
  const publisherGroups: CarnetPublisherGroup[] = [...publisherMap.entries()]
    .map(([name, list]) => {
      const dated = list
        .map((book) => readingDateOf(book))
        .filter((date): date is string => date !== null)
        .sort();
      const authorTally = new Map<string, number>();
      for (const book of list) {
        const author = cleanText(book.author);
        if (author) authorTally.set(author, (authorTally.get(author) ?? 0) + 1);
      }
      const topAuthor = [...authorTally.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'fr'))[0];
      return {
        name,
        count: list.length,
        firstYear: dated.length ? yearOf(dated[0]) : null,
        lastMonth: dated.length ? dated[dated.length - 1].slice(0, 7) : null,
        topAuthor: topAuthor ? { name: topAuthor[0], count: topAuthor[1] } : null,
      };
    })
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'fr'));

  const tagCounts = (pick: (book: ShelfBook) => string[], definitions: readonly CarnetTagDefinition[]): CarnetTagCount[] => {
    const tally = new Map<string, number>();
    for (const book of readBooks) {
      for (const key of pick(book)) {
        tally.set(key, (tally.get(key) ?? 0) + 1);
      }
    }
    return [...tally.entries()]
      .filter(([, count]) => count >= 2)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'fr'))
      .map(([key, count]) => {
        const definition = definitions.find((tag) => tag.key === key);
        return {
          key,
          label: definition?.label ?? key,
          phrase: definition?.phrase ?? key,
          count,
        };
      });
  };
  const univers = tagCounts((book) => cleanList(infoOf(book)?.univers), UNIVERS_TAGS);
  const recurring = tagCounts((book) => cleanList(infoOf(book)?.recurring), RECURRING_TAGS);

  /* ---- Page 4 : passeport pays + lieux ---- */
  const countryTally = new Map<string, number>();
  for (const book of readBooks) {
    for (const label of cleanList(infoOf(book)?.pays)) {
      countryTally.set(label, (countryTally.get(label) ?? 0) + 1);
    }
  }
  const countryLabels: CarnetCountryLabel[] = [...countryTally.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'fr'))
    .map(([label, count]) => {
      const key = resolveCountryKey(label);
      return {
        label,
        count,
        key,
        flag: (key ? COUNTRY_FLAGS[key] : undefined) ?? '🌍',
      };
    });
  const mappedKeys = new Set(countryLabels.map((country) => country.key).filter((key): key is string => key !== null));
  const unmappedLabels = countryLabels.filter((country) => country.key === null).map((country) => country.label);

  const lieuTally = new Map<string, number>();
  for (const book of readBooks) {
    const lieux = cleanText(infoOf(book)?.lieux);
    if (!lieux) continue;
    for (const lieu of lieux.split(',').map((part) => part.trim()).filter(Boolean)) {
      lieuTally.set(lieu, (lieuTally.get(lieu) ?? 0) + 1);
    }
  }
  const lieux: CarnetLieuCount[] = [...lieuTally.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'fr'))
    .slice(0, 16)
    .map(([name, count]) => ({ name, count }));

  /* ---- Page 5 : personnages (champ brut) + premières fois ---- */
  const characterSet = new Set<string>();
  let characterAssignments = 0;
  for (const book of books) {
    for (const character of cleanList(book.entry.characters)) {
      characterSet.add(character);
      characterAssignments += 1;
    }
  }

  const firsts = computeFirsts({
    readBooks,
    books,
    reviews: input.reviews,
    sagaCompletedClean,
    sagaGroupsWithDuplicates,
    emptySources,
  });

  /* ---- Page 6 : stickers + timeline ---- */
  const stickerItems: CarnetStickerItem[] = STICKER_THEMES.map((theme) => {
    const count = readBooks.filter((book) => {
      const themes = cleanList(infoOf(book)?.themes);
      return themes.some((themeValue) => theme.kw.some((kw) => themeValue.toLowerCase().includes(kw)));
    }).length;
    return {
      key: theme.key,
      label: theme.label,
      count,
      unlocked: count >= STICKER_THRESHOLD,
    };
  });
  const stickersUnlocked = stickerItems.filter((sticker) => sticker.unlocked).length;

  const timelineSteps = [10, 25, 50, 100, 150, 200, 250, 300];
  const milestones: CarnetTimelineMilestone[] = [];
  if (datedRead.length) {
    const push = (label: string, book: ShelfBook) => {
      const dateLecture = readingDateOf(book)!;
      milestones.push({
        label,
        bookId: book.id,
        title: book.title,
        dateLecture,
        year: yearOf(dateLecture),
      });
    };
    push('Premier livre daté', datedRead[0]);
    for (const step of timelineSteps) {
      if (datedRead.length >= step) push(`${step}e livre daté`, datedRead[step - 1]);
    }
    const last = datedRead[datedRead.length - 1];
    if (milestones[milestones.length - 1]?.bookId !== last.id) push('Dernier livre daté', last);
  }

  /* ---- Page 7 : bilans mois/année (dateLecture uniquement) ---- */
  const bilanFor = (year: number, month: number | null): CarnetBilan => {
    const subset = datedRead.filter((book) => {
      const dateLecture = readingDateOf(book)!;
      if (yearOf(dateLecture) !== year) return false;
      return month === null || monthOf(dateLecture) === month;
    });
    return {
      year,
      month,
      count: subset.length,
      pages: subset.reduce((sum, book) => sum + (book.pages ?? 0), 0),
      authorsCount: new Set(subset.map((book) => cleanText(book.author)).filter(Boolean)).size,
      topGenre: topGenreOf(subset),
    };
  };
  const bilans = {
    month: bilanFor(nowYear, nowMonth),
    year: bilanFor(nowYear, null),
  };

  const abandonedWishes: CarnetAbandonedWishItem[] = input.abandonedWishes
    .slice()
    .sort((a, b) => b.removedAt - a.removedAt || a.bookId.localeCompare(b.bookId))
    .map((wish) => ({
      bookId: wish.bookId,
      title: titleOf(wish.bookId),
      author: authorOf(wish.bookId),
      addedAt: wish.addedAt,
      removedAt: wish.removedAt,
    }));

  /* ---- Page 8 : journal (avis + publications éligibles), tri createdAt desc ---- */
  const journalEntries: CarnetJournalEntry[] = [];
  for (const review of input.reviews) {
    const body = typeof review.body === 'string' ? review.body : '';
    journalEntries.push({
      kind: 'avis',
      id: review.id,
      createdAt: typeof review.createdAt === 'number' ? review.createdAt : null,
      bookId: review.bookId,
      bookTitle: titleOf(review.bookId),
      bookAuthor: authorOf(review.bookId),
      ...(typeof review.rating === 'number' ? { rating: review.rating } : {}),
      text: excerpt(body, 220),
      fullText: body,
      emotions: [],
    });
  }
  // Publications éligibles legacy : texte non vide OU bookId présent.
  const eligiblePosts = input.posts.filter((post) => cleanText(post.text) || post.bookId);
  for (const post of eligiblePosts) {
    journalEntries.push({
      kind: 'publication',
      id: post.id,
      createdAt: post.createdAt,
      bookId: post.bookId ?? null,
      bookTitle: titleOf(post.bookId),
      bookAuthor: authorOf(post.bookId),
      postType: post.type,
      text: excerpt(post.text, 220),
      fullText: post.text,
      emotions: cleanList(post.emotions),
    });
  }
  journalEntries.sort((a, b) => {
    const da = a.createdAt ?? 0;
    const db = b.createdAt ?? 0;
    return db - da || a.kind.localeCompare(b.kind) || a.id.localeCompare(b.id);
  });
  const journalTotalPages = Math.max(1, Math.ceil(journalEntries.length / CARNET_JOURNAL_PAGE_SIZE));

  /* ---- Page 10 : comparaisons & records (dateLecture uniquement) ---- */
  const durations = computeDurations(readBooks);
  const periodFor = (label: string, predicate: (dateLecture: string) => boolean): CarnetPeriodStats => {
    const subset = datedRead.filter((book) => predicate(readingDateOf(book)!));
    return {
      label,
      count: subset.length,
      pages: subset.reduce((sum, book) => sum + (book.pages ?? 0), 0),
      topGenre: topGenreOf(subset),
    };
  };
  const previousMonthDate = new Date(nowYear, nowMonth - 2, 1);
  const comparisons = {
    yearNow: periodFor(`${nowYear}`, (date) => yearOf(date) === nowYear),
    yearBefore: periodFor(`${nowYear - 1}`, (date) => yearOf(date) === nowYear - 1),
    monthNow: periodFor(
      `${MONTHS_FR[nowMonth - 1]} ${nowYear}`,
      (date) => yearOf(date) === nowYear && monthOf(date) === nowMonth,
    ),
    monthBefore: periodFor(
      `${MONTHS_FR[previousMonthDate.getMonth()]} ${previousMonthDate.getFullYear()}`,
      (date) => yearOf(date) === previousMonthDate.getFullYear() && monthOf(date) === previousMonthDate.getMonth() + 1,
    ),
    bestMonth: computeBestMonth(datedRead),
    thickest: computeThickest(readBooks),
    fastest: computeFastest(readBooks),
    durations,
    streak: emptySources.readingLogs > 0
      ? { available: false, reason: 'Le journal de lecture source existe mais n’a pas été migré dans ce périmètre.' }
      : { available: false, reason: 'Journal de lecture source vide (0 entrée) : aucune série de jours consécutifs n’est calculée.' },
  };

  /* ---- Page 11 : service de presse (tri « ajout à la bibliothèque » libellé) ---- */
  const pressBooks = books
    .filter((book) => book.entry.servicePresse === true)
    .sort((a, b) => {
      const aa = a.entry.addedAt ?? 0;
      const ab = b.entry.addedAt ?? 0;
      return ab - aa || a.id.localeCompare(b.id);
    });
  const servicePress = {
    items: pressBooks.map((book) => ({
      bookId: book.id,
      title: book.title,
      author: book.author,
      status: book.entry.status,
      addedAt: typeof book.entry.addedAt === 'number' ? book.entry.addedAt : null,
      dateLecture: readingDateOf(book),
    })),
    total: pressBooks.length,
    readCount: pressBooks.filter((book) => book.entry.status === 'read').length,
  };

  /* ---- Page 12 : jury (jureFor groupé), distinct de info.prixLitteraire ---- */
  const juryMap = new Map<string, ShelfBook[]>();
  for (const book of books) {
    const jury = cleanText(book.entry.jureFor);
    if (!jury) continue;
    const list = juryMap.get(jury) ?? [];
    list.push(book);
    juryMap.set(jury, list);
  }
  const juryGroups: CarnetJuryGroup[] = [...juryMap.entries()]
    .sort((a, b) => a[0].localeCompare(b[0], 'fr'))
    .map(([name, list]) => ({
      name,
      total: list.length,
      readCount: list.filter((book) => book.entry.status === 'read').length,
      books: list
        .slice()
        .sort((a, b) => a.title.localeCompare(b.title, 'fr'))
        .map((book) => ({
          bookId: book.id,
          title: book.title,
          author: book.author,
          status: book.entry.status,
        })),
    }));
  const prixLitteraireBooks = readBooks.filter((book) => parsePrizes(infoOf(book)?.prixLitteraire).length > 0).length;

  /* ---- Formats réels (formatLu) parmi les livres lus ---- */
  let formatPapier = 0;
  let formatNumerique = 0;
  let formatOther = 0;
  let formatUnknown = 0;
  for (const book of readBooks) {
    const format = cleanText(book.entry.formatLu).toLowerCase();
    if (!format) formatUnknown += 1;
    else if (format === 'papier') formatPapier += 1;
    else if (format === 'numérique' || format === 'numerique') formatNumerique += 1;
    else formatOther += 1;
  }

  const counters: CarnetCounters = {
    readTotal: readBooks.length,
    datedReadCount: datedRead.length,
    souvenirsEligible: souvenirEligible.length,
    souvenirsTopCount: souvenirs.length,
    stickersUnlocked,
    stickersTotal: stickerItems.length,
    publisherGroups: publisherGroups.length,
    servicePressTotal: servicePress.total,
    servicePressRead: servicePress.readCount,
    postsTotal: input.posts.length,
    postsEligible: eligiblePosts.length,
    reviewsTotal: input.reviews.length,
    journalEntriesTotal: journalEntries.length,
    abandonedWishes: abandonedWishes.length,
    countryLabels: countryLabels.length,
    countryMappedKeys: mappedKeys.size,
    formatPapier,
    formatNumerique,
    formatOther,
    formatUnknown,
    durationPairs: durations.pairs,
    negativeDurations: durations.negative,
    sameDayDurations: durations.sameDay,
    citationPosts: citations.length,
    characterAssignments,
    charactersDistinct: characterSet.size,
    juryGroups: juryGroups.length,
  };

  return {
    counters,
    now: { year: nowYear, month: nowMonth },
    profile: {
      name: input.ownerProfile.name,
      bio: input.ownerProfile.bio,
      createdAt: input.ownerProfile.createdAt,
      isAuthor: input.ownerProfile.isAuthor,
    },
    bookSpread: {
      readTotal: readBooks.length,
      countryLabels: countryLabels.length,
      authorsCount,
      sagaGroups: sagaAggregates.size,
      sagaCompletedClean,
      sagaGroupsWithDuplicates,
      totalPages,
      // Formule legacy : 1,5 minute par page, arrondie à l'heure.
      estimatedHours: Math.round((totalPages * 1.5) / 60),
      polarCount,
    },
    souvenirs,
    weather,
    citations,
    adaptations,
    publishers: { total: publisherGroups.length, top: publisherGroups.slice(0, 6) },
    univers,
    recurring,
    countries: {
      labels: countryLabels,
      mappedKeys: mappedKeys.size,
      unmappedLabels,
    },
    lieux,
    characters: {
      distinct: [...characterSet].sort((a, b) => a.localeCompare(b, 'fr')),
      assignments: characterAssignments,
    },
    firsts,
    stickers: {
      items: stickerItems,
      unlocked: stickersUnlocked,
      total: stickerItems.length,
      threshold: STICKER_THRESHOLD,
    },
    timeline: {
      milestones,
      datedCount: datedRead.length,
      readTotal: readBooks.length,
    },
    bilans,
    chapters: { count: emptySources.chapters },
    abandonedWishes,
    journal: {
      entries: journalEntries,
      totalItems: journalEntries.length,
      pageSize: CARNET_JOURNAL_PAGE_SIZE,
      totalPages: journalTotalPages,
    },
    dedications: { count: emptySources.dedications },
    comparisons,
    servicePress,
    jury: {
      groups: juryGroups,
      total: juryGroups.reduce((sum, group) => sum + group.total, 0),
      prixLitteraireBooks,
    },
    emptySources,
  };
}

/* ------------------------------------------------------------------ */
/* Durées dateDebut → dateLecture (négatives signalées, jamais corrigées) */
/* ------------------------------------------------------------------ */

export function computeDurations(readBooks: ShelfBook[]): CarnetDurationStats {
  const deltas: number[] = [];
  let invalidStartDates = 0;
  for (const book of readBooks) {
    const start = cleanText(book.entry.dateDebut);
    const end = readingDateOf(book);
    if (start && !isValidReadingDate(start)) invalidStartDates += 1;
    if (!isValidReadingDate(start) || !end) continue;
    deltas.push((Date.parse(`${end}T00:00:00Z`) - Date.parse(`${start}T00:00:00Z`)) / DAY_MS);
  }
  const negativeValues = deltas.filter((delta) => delta < 0);
  const validDeltas = deltas.filter((delta) => delta >= 0);
  return {
    pairs: deltas.length,
    negative: negativeValues.length,
    negativeValues,
    sameDay: deltas.filter((delta) => delta === 0).length,
    valid: validDeltas.length,
    averageValidDays: validDeltas.length
      ? validDeltas.reduce((sum, delta) => sum + delta, 0) / validDeltas.length
      : null,
    invalidStartDates,
  };
}

function computeBestMonth(datedRead: ShelfBook[]): { key: string; label: string; count: number } | null {
  const tally = new Map<string, number>();
  for (const book of datedRead) {
    const key = readingDateOf(book)!.slice(0, 7);
    tally.set(key, (tally.get(key) ?? 0) + 1);
  }
  const top = [...tally.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0];
  if (!top) return null;
  const year = Number(top[0].slice(0, 4));
  const month = Number(top[0].slice(5, 7));
  return {
    key: top[0],
    label: `${MONTHS_FR[month - 1]} ${year}`,
    count: top[1],
  };
}

function computeThickest(readBooks: ShelfBook[]): { title: string; pages: number } | null {
  const withPages = readBooks.filter((book) => typeof book.pages === 'number' && book.pages > 0);
  if (!withPages.length) return null;
  const thickest = withPages.slice().sort((a, b) => (b.pages ?? 0) - (a.pages ?? 0) || a.title.localeCompare(b.title, 'fr'))[0];
  return { title: thickest.title, pages: thickest.pages ?? 0 };
}

function computeFastest(readBooks: ShelfBook[]): { title: string; days: number } | null {
  // Les durées négatives sont exclues (signalées ailleurs), jamais ramenées à 1 jour.
  let best: { title: string; days: number } | null = null;
  for (const book of readBooks) {
    const start = cleanText(book.entry.dateDebut);
    const end = readingDateOf(book);
    if (!isValidReadingDate(start) || !end) continue;
    const days = (Date.parse(`${end}T00:00:00Z`) - Date.parse(`${start}T00:00:00Z`)) / DAY_MS;
    if (days < 0) continue;
    if (!best || days < best.days || (days === best.days && book.title.localeCompare(best.title, 'fr') < 0)) {
      best = { title: book.title, days };
    }
  }
  return best;
}

/* ------------------------------------------------------------------ */
/* Premières fois (page 5) — champs réels uniquement                  */
/* ------------------------------------------------------------------ */

interface FirstsContext {
  readBooks: ShelfBook[];
  books: ShelfBook[];
  reviews: CarnetReviewInput[];
  sagaCompletedClean: number;
  sagaGroupsWithDuplicates: number;
  emptySources: CarnetEmptySourceCounts;
}

function computeFirsts(ctx: FirstsContext): CarnetFirstCategory[] {
  const { readBooks, books, reviews, emptySources } = ctx;
  const categories: CarnetFirstCategory[] = [];

  // ---- Genres (genres déclarés + pays du livre) ----
  categories.push({
    title: 'Genres',
    items: [
      firstItem('Premier roman lu', firstMatch(readBooks, () => true)),
      firstItem('Premier classique', firstMatch(readBooks, (book) => hasGenre(book, 'classique'))),
      firstItem('Premier manga', firstMatch(readBooks, (book) => hasGenre(book, 'manga'))),
      firstItem('Premier manhwa', firstMatch(readBooks, (book) => hasGenre(book, 'manhwa') || (hasPays(book, 'corée') && hasGenre(book, 'manga')))),
      firstItem('Premier manhua', firstMatch(readBooks, (book) => hasGenre(book, 'manhua') || (hasPays(book, 'chine') && hasGenre(book, 'manga')))),
      firstItem('Premier roman graphique', firstMatch(readBooks, (book) => hasGenre(book, 'graphique'))),
      firstItem('Première BD', firstMatch(readBooks, (book) => hasGenre(book, 'bd') || hasGenre(book, 'bande dessinée'))),
      firstItem('Premier roman coréen', firstMatch(readBooks, (book) => hasPays(book, 'corée'))),
      firstItem('Première romance', firstMatch(readBooks, (book) => hasGenre(book, 'romance'))),
      firstItem('Première romance lente', firstMatch(readBooks, (book) => hasGenre(book, 'romance') && cleanText(infoOf(book)?.rythmeNiveau) === 'Lent et contemplatif')),
      firstItem('Premier fantasy', firstMatch(readBooks, (book) => hasGenre(book, 'fantasy') || hasGenre(book, 'fantastique'))),
      firstItem('Premier science-fiction', firstMatch(readBooks, (book) => hasGenre(book, 'science-fiction') || hasGenre(book, 'sf'))),
      firstItem('Premier polar', firstMatch(readBooks, (book) => hasGenre(book, 'polar') || hasGenre(book, 'thriller') || hasGenre(book, 'policier'))),
      firstItem('Premier roman d’horreur', firstMatch(readBooks, (book) => hasGenre(book, 'horreur'))),
      firstItem('Premier young adult', firstMatch(readBooks, (book) => hasGenre(book, 'young adult'))),
      firstItem('Premier roman historique', firstMatch(readBooks, (book) => hasGenre(book, 'historique'))),
      firstItem('Premier feel-good', firstMatch(readBooks, (book) => hasGenre(book, 'feel-good') || hasGenre(book, 'feelgood') || hasGenre(book, 'feel good'))),
      firstItem('Premier théâtre', firstMatch(readBooks, (book) => hasGenre(book, 'théâtre') || hasGenre(book, 'theatre'))),
      firstItem('Premier recueil de poésie', firstMatch(readBooks, (book) => hasGenre(book, 'poésie') || hasGenre(book, 'poesie'))),
      firstItem('Premier essai', firstMatch(readBooks, (book) => hasGenre(book, 'essai'))),
    ],
  });

  // ---- Formats & langues : formatLu réel, jamais déduit d'origine ----
  categories.push({
    title: 'Formats & langues',
    items: [
      firstItem('Premier livre lu au format Papier', firstMatch(readBooks, (book) => cleanText(book.entry.formatLu).toLowerCase() === 'papier')),
      firstItem('Premier livre lu au format Numérique', firstMatch(readBooks, (book) => ['numérique', 'numerique'].includes(cleanText(book.entry.formatLu).toLowerCase()))),
      firstItem('Première lecture en français', firstMatch(readBooks, (book) => cleanText(book.entry.langue) === 'français')),
      firstItem('Première lecture en anglais', firstMatch(readBooks, (book) => cleanText(book.entry.langue) === 'anglais')),
      firstItem('Première lecture en espagnol', firstMatch(readBooks, (book) => cleanText(book.entry.langue) === 'espagnol')),
      firstItem('Première lecture en allemand', firstMatch(readBooks, (book) => cleanText(book.entry.langue) === 'allemand')),
      firstItem('Première lecture en italien', firstMatch(readBooks, (book) => cleanText(book.entry.langue) === 'italien')),
      firstItem('Première lecture en japonais', firstMatch(readBooks, (book) => cleanText(book.entry.langue) === 'japonais')),
      firstItem('Première lecture en coréen', firstMatch(readBooks, (book) => cleanText(book.entry.langue) === 'coréen')),
    ],
  });

  // ---- Longueur ----
  categories.push({
    title: 'Longueur',
    items: [
      firstItem('Premier livre de 500 pages ou plus', firstMatch(readBooks, (book) => (book.pages ?? 0) >= 500)),
      firstItem('Premier livre de 800 pages ou plus', firstMatch(readBooks, (book) => (book.pages ?? 0) >= 800)),
      firstItem('Premier livre de 1000 pages ou plus', firstMatch(readBooks, (book) => (book.pages ?? 0) >= 1000)),
    ],
  });

  // ---- Contexte de lecture ----
  const lieuHas = (book: ShelfBook, keyword: string) => cleanText(book.entry.lieuLecture).toLowerCase().includes(keyword);
  categories.push({
    title: 'Contexte de lecture',
    items: [
      firstItem('Première lecture en train', firstMatch(readBooks, (book) => lieuHas(book, 'train'))),
      firstItem('Première lecture en avion', firstMatch(readBooks, (book) => lieuHas(book, 'avion'))),
      firstItem('Première lecture à la plage', firstMatch(readBooks, (book) => lieuHas(book, 'plage'))),
      firstItem('Première lecture sous la neige', firstMatch(readBooks, (book) => lieuHas(book, 'neige'))),
      firstItem('Première lecture dans un café', firstMatch(readBooks, (book) => lieuHas(book, 'café') || lieuHas(book, 'cafe'))),
      firstItem('Première lecture dans un parc', firstMatch(readBooks, (book) => lieuHas(book, 'parc'))),
      firstItem('Première lecture en bibliothèque', firstMatch(readBooks, (book) => lieuHas(book, 'bibliothèque') || lieuHas(book, 'bibliotheque'))),
      firstItem('Premier livre lu en une journée', firstMatch(readBooks, (book) => book.entry.luEnUnJour === true)),
      firstItem('Première nuit blanche à lire', firstMatch(readBooks, (book) => book.entry.nuitBlanche === true)),
      firstItem(
        'Première lecture pendant les vacances (juillet, août, décembre)',
        firstMatch(readBooks, (book) => {
          const date = readingDateOf(book);
          if (!date) return false;
          const month = monthOf(date);
          return month === 7 || month === 8 || month === 12;
        }),
        'Basée sur dateLecture uniquement.',
      ),
    ],
  });

  // ---- Émotions ressenties (noms exacts du champ emotions) ----
  const emotionFirst = (label: string, emotion: string) =>
    firstItem(label, firstMatch(readBooks, (book) => cleanList(book.entry.emotions).includes(emotion)));
  const fiveStar = reviews.find((review) => review.rating === 5);
  categories.push({
    title: 'Émotions ressenties',
    items: [
      emotionFirst('Premier livre qui vous a fait pleurer', 'Triste'),
      emotionFirst('Premier fou rire', 'Amusé'),
      emotionFirst('Premier livre qui vous a empêché de dormir', 'Anxieux'),
      emotionFirst('Premier plot twist inoubliable', 'Choqué'),
      emotionFirst('Premier livre qui vous a mis en colère', 'Frustré'),
      emotionFirst('Premier livre qui vous a réconforté', 'Apaisé'),
      boolItem(
        'Au moins un coup de cœur (avis 5★)',
        Boolean(fiveStar),
        fiveStar ? 'D’après les notes des avis migrés.' : 'Aucun avis 5★ dans la sauvegarde.',
      ),
    ],
  });

  // ---- Sagas & adaptations (complétion jamais déduite des doublons) ----
  const sagaWithTotal = (predicate: (total: number) => boolean) =>
    firstMatch(readBooks, (book) => {
      const saga = sagaOf(book);
      if (!saga?.name || (saga.type && saga.type !== 'tome')) return false;
      return predicate(parseLeadingInt(saga.total));
    });
  categories.push({
    title: 'Sagas & adaptations',
    items: [
      firstItem('Première trilogie suivie', sagaWithTotal((total) => total === 3)),
      firstItem('Première tétralogie suivie', sagaWithTotal((total) => total === 4)),
      firstItem('Première saga de 5 tomes ou plus', sagaWithTotal((total) => total >= 5)),
      boolItem(
        'Saga terminée (tomes dédupliqués)',
        ctx.sagaCompletedClean > 0,
        ctx.sagaGroupsWithDuplicates > 0
          ? `${ctx.sagaGroupsWithDuplicates} groupe(s) avec tomes en doublon : complétion non déduite, laissée à arbitrage.`
          : 'Tomes dédupliqués ; les incohérences de sagas ne sont pas corrigées automatiquement.',
      ),
      firstItem('Premier livre adapté (cinéma / série)', firstMatch(readBooks, (book) => Boolean(book.readingDetails?.adaptation))),
      firstItem('Première adaptation marquée comme vue', firstMatch(readBooks, (book) => book.entry.adaptationSeen === true)),
    ],
  });

  // ---- Jalons : caps de quantité, sans prétendre à un ordre de lecture ----
  categories.push({
    title: 'Jalons',
    items: [10, 25, 50, 100, 250, 500].map((step) =>
      boolItem(
        `Cap des ${step} livres lus`,
        readBooks.length >= step,
        'Cap de quantité : l’ordre de lecture exact n’est pas affirmé pour les livres sans dateLecture valide.',
      ),
    ),
  });

  // ---- Prix & auteurs (champs réels) ----
  const prized = (book: ShelfBook) => parsePrizes(infoOf(book)?.prixLitteraire);
  categories.push({
    title: 'Prix & auteurs',
    items: [
      firstItem('Premier livre primé (info.prixLitteraire)', firstMatch(readBooks, (book) => prized(book).length > 0)),
      firstItem('Premier prix Goncourt', firstMatch(readBooks, (book) => prized(book).some((name) => prizeKey(name) === 'goncourt'))),
      firstItem('Premier prix Nobel', firstMatch(readBooks, (book) => prized(book).some((name) => /nobel/.test(simNorm(name))))),
      firstItem('Premier auteur de nationalité française', firstMatch(readBooks, (book) => cleanText(infoOf(book)?.nationaliteAuteur) === 'Française')),
      firstItem('Première lecture d’un auteur britannique', firstMatch(readBooks, (book) => cleanText(infoOf(book)?.nationaliteAuteur) === 'Britannique')),
      firstItem('Première lecture d’un auteur américain', firstMatch(readBooks, (book) => cleanText(infoOf(book)?.nationaliteAuteur) === 'Américaine')),
      firstItem('Première lecture d’un auteur japonais', firstMatch(readBooks, (book) => cleanText(infoOf(book)?.nationaliteAuteur) === 'Japonaise')),
      firstItem('Première lecture d’un auteur coréen', firstMatch(readBooks, (book) => cleanText(infoOf(book)?.nationaliteAuteur) === 'Coréenne')),
    ],
  });

  // ---- Découverte & vie de lecture ----
  const origineIs = (book: ShelfBook, value: string) => cleanText(book.entry.origine) === value;
  categories.push({
    title: 'Découverte & vie de lecture',
    items: [
      firstItem('Premier livre reçu en cadeau', firstMatch(books, (book) => origineIs(book, 'Cadeau'))),
      firstItem('Premier livre trouvé en salon du livre', firstMatch(books, (book) => origineIs(book, 'Salon du livre'))),
      boolItem('Au moins un livre abandonné', books.some((book) => book.entry.status === 'abandoned')),
      boolItem('Au moins une relecture', books.some((book) => book.entry.relecture === true)),
      boolItem('Au moins un avis publié', reviews.length > 0, reviews.length ? `${reviews.length} avis migrés.` : 'Aucun avis dans la sauvegarde.'),
      boolItem('Au moins un livre reçu en service de presse', books.some((book) => book.entry.servicePresse === true)),
      boolItem(
        'Au moins un club de lecture rejoint',
        false,
        `Source clubs vide (${emptySources.clubs}) : non migré, aucun club inventé.`,
      ),
      boolItem(
        'Au moins une lecture commune',
        false,
        `Source lectures communes vide (${emptySources.commonReads}) : non migré.`,
      ),
      boolItem(
        'Au moins un abonnement (following)',
        false,
        `Source following vide (${emptySources.following}) : non migré.`,
      ),
    ],
  });

  return categories;
}

/* ------------------------------------------------------------------ */
/* Rendu HTML pur (chaînes), partagé SSR / recalcul local             */
/* ------------------------------------------------------------------ */

export type CarnetRegionKey =
  | 'bookSpread'
  | 'souvenirs'
  | 'weather'
  | 'citations'
  | 'adaptations'
  | 'publishers'
  | 'univers'
  | 'recurring'
  | 'passport'
  | 'lieux'
  | 'characters'
  | 'firsts'
  | 'stickers'
  | 'timeline'
  | 'bilans'
  | 'chapters'
  | 'abandonedWishes'
  | 'journal'
  | 'dedications'
  | 'comparisons'
  | 'press'
  | 'jury';

function e(value: unknown): string {
  return escapeHtml(value);
}

function numberFormat(value: number): string {
  return new Intl.NumberFormat('fr-FR').format(value);
}

/** Date calendaire AAAA-MM-JJ → « 12 juillet 2026 » (sans décalage de fuseau). */
export function formatCalendarDate(dateLecture: string): string {
  if (!isValidReadingDate(dateLecture)) return '';
  const [year, month, day] = dateLecture.split('-').map(Number);
  return `${day} ${MONTHS_FR[month - 1]} ${year}`;
}

/** Horodatage ms → « 12 juillet 2026 » (UTC) ; chaîne vide si absent/invalide. */
export function formatTimestampDay(value: number | null | undefined): string {
  if (typeof value !== 'number' || !Number.isFinite(value)) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

function emptyBlock(message: string): string {
  return `<p class="carnet-empty">${e(message)}</p>`;
}

function statCard(value: string, label: string): string {
  return `<div class="stat"><b>${e(value)}</b><span>${e(label)}</span></div>`;
}

function renderBookSpread(model: CarnetModel): string {
  const spread = model.bookSpread;
  const profile = model.profile;
  const bio = cleanText(profile.bio);
  return `<div class="carnet-spread">
    <div class="carnet-spread-page carnet-spread-left">
      <p class="carnet-spread-title">Le Carnet de ${e(profile.name)}</p>
      <p class="carnet-spread-sub">Depuis le ${e(formatTimestampDay(profile.createdAt) || 'date non renseignée')}</p>
      <ul class="carnet-spread-stats">
        <li>Livres lus <b>${e(numberFormat(spread.readTotal))}</b></li>
        <li>Pays explorés (libellés) <b>${e(numberFormat(spread.countryLabels))}</b></li>
        <li>Auteurs découverts <b>${e(numberFormat(spread.authorsCount))}</b></li>
        <li>Sagas suivies <b>${e(numberFormat(spread.sagaGroups))}</b></li>
        <li>Pages lues <b>${e(numberFormat(spread.totalPages))}</b></li>
        <li>Heures de lecture estimées (1,5 min/page) <b>${e(numberFormat(spread.estimatedHours))}</b></li>
        <li>Polars &amp; thrillers lus <b>${e(numberFormat(spread.polarCount))}</b></li>
      </ul>
      <p class="carnet-spread-quote">${bio ? e(bio) : 'Biographie non renseignée dans la sauvegarde.'}</p>
    </div>
    <div class="carnet-spread-page">
      <p class="carnet-note">Sagas : ${e(numberFormat(spread.sagaCompletedClean))} terminée(s) sur tomes dédupliqués ; ${e(numberFormat(spread.sagaGroupsWithDuplicates))} groupe(s) avec doublons de tomes — complétion jamais déduite des doublons. Les incohérences de sagas (totaux déclarés, doublons) ne sont pas corrigées automatiquement et restent à arbitrage humain.</p>
      <p class="carnet-note">Seules les dates <code>dateLecture</code> valides servent aux statistiques temporelles : ${e(numberFormat(model.counters.datedReadCount))} livre(s) lu(s) daté(s) sur ${e(numberFormat(model.counters.readTotal))}.</p>
    </div>
  </div>`;
}

function renderSouvenirs(model: CarnetModel): string {
  if (!model.souvenirs.length) {
    return emptyBlock('Aucun souvenir éligible : ajoutez des émotions, une note, un lieu, une musique ou une ambiance à un livre terminé.');
  }
  const cards = model.souvenirs.map((souvenir) => {
    const dateLabel = souvenir.dateLecture
      ? formatCalendarDate(souvenir.dateLecture)
      : 'Date de lecture non renseignée';
    const emotions = souvenir.emotions.length
      ? `<div class="carnet-souvenir-emotions">${souvenir.emotions.map((emotion) => `<span class="carnet-emo">${e(emotion)}</span>`).join('')}</div>`
      : '';
    return `<article class="carnet-souvenir">
      <p class="carnet-souvenir-date">${e(dateLabel)}</p>
      <h4 class="carnet-souvenir-title">« ${e(souvenir.title)} »</h4>
      <p class="carnet-souvenir-author">${e(souvenir.author)}</p>
      ${emotions}
      ${souvenir.lieuLecture ? `<p class="carnet-souvenir-line"><span>Tu étais à :</span> ${e(souvenir.lieuLecture)}</p>` : ''}
      ${souvenir.ambiancePhrase ? `<p class="carnet-souvenir-line">${e(souvenir.ambiancePhrase)}</p>` : ''}
      ${souvenir.musiqueLecture ? `<p class="carnet-souvenir-line"><span>Tu écoutais :</span> ${e(souvenir.musiqueLecture)}</p>` : ''}
      ${souvenir.pages ? `<p class="carnet-souvenir-line"><span>Tu as lu :</span> ${e(numberFormat(souvenir.pages))} pages.</p>` : ''}
      ${typeof souvenir.myRating === 'number' ? `<p class="carnet-souvenir-line"><span>Note :</span> ${e(souvenir.myRating)}/5</p>` : ''}
    </article>`;
  }).join('');
  return `<p class="carnet-note">${e(numberFormat(model.counters.souvenirsEligible))} souvenir(s) éligible(s) (émotion, note, lieu, musique ou ambiance renseigné), triés par dateLecture décroissante ; les 12 plus récents sont affichés. Les livres sans dateLecture valide n’empruntent aucune autre date.</p>
    <div class="carnet-souvenir-grid">${cards}</div>`;
}

function renderWeather(model: CarnetModel): string {
  if (!model.weather.length) {
    return emptyBlock('Pas encore de ressenti enregistré dans les entrées de la bibliothèque.');
  }
  const rows = model.weather.map((item) => `<div class="carnet-emobar">
    <div class="carnet-emobar-label">${e(item.emotion)}</div>
    <div class="carnet-emobar-track"><div style="width:${e(item.percent)}%;"></div></div>
    <div class="carnet-emobar-count">${e(item.count)}</div>
  </div>`).join('');
  return `<p class="carnet-note">Répartition des émotions déclarées sur les entrées de la bibliothèque (top 6, jauge relative au maximum).</p>${rows}`;
}

function renderCitations(model: CarnetModel): string {
  if (!model.citations.length) {
    return emptyBlock('Aucune citation enregistrée : 0 publication de type « citation » avec texte dans la sauvegarde. Aucune citation n’est déduite des avis ou des résumés.');
  }
  return model.citations.map((citation) => `<blockquote class="carnet-citation">
    <p>« ${e(citation.text)} »</p>
    <footer>${citation.bookTitle ? `${e(citation.bookTitle)} — ` : ''}enregistrée le ${e(formatTimestampDay(citation.createdAt))}</footer>
  </blockquote>`).join('');
}

function renderAdaptations(model: CarnetModel): string {
  const { withAdaptation, seen, items } = model.adaptations;
  const list = items.length
    ? `<ul class="carnet-adaptation-list">${items.map((item) => `<li>${item.seen ? '✅' : '⬜'} ${e(item.adaptationTitle ?? 'titre non renseigné')}${item.type ? ` <span class="carnet-muted">(${e(item.type)})</span>` : ''} — <span class="carnet-muted">${e(item.bookTitle)}</span></li>`).join('')}</ul>`
    : emptyBlock('Aucune adaptation enregistrée sur les livres lus.');
  return `<div class="statgrid carnet-statgrid-2">
      ${statCard(numberFormat(withAdaptation), 'Livres lus avec adaptation')}
      ${statCard(numberFormat(seen), 'Adaptations vues')}
    </div>${list}`;
}

function renderPublishers(model: CarnetModel): string {
  if (!model.publishers.top.length) {
    return emptyBlock('Aucune maison d’édition renseignée sur les livres lus.');
  }
  const maxCount = Math.max(...model.publishers.top.map((group) => group.count), 1);
  const cards = model.publishers.top.map((group) => `<div class="card carnet-publisher-card">
    <b class="carnet-publisher-name">${e(group.name)}</b>
    <div class="carnet-progress"><div style="width:${e(Math.round((group.count / maxCount) * 100))}%;"></div></div>
    <div class="carnet-publisher-lines">
      <div><b>${e(numberFormat(group.count))}</b> livre${group.count > 1 ? 's' : ''}</div>
      ${group.firstYear ? `<div>Premier en ${e(group.firstYear)} (dateLecture)</div>` : '<div>Premier : date de lecture non renseignée</div>'}
      ${group.lastMonth ? `<div>Dernier : ${e(group.lastMonth)} (dateLecture)</div>` : ''}
      ${group.topAuthor ? `<div>Auteur le plus lu : <b>${e(group.topAuthor.name)}</b> (${e(group.topAuthor.count)})</div>` : ''}
    </div>
  </div>`).join('');
  return `<p class="carnet-note">${e(numberFormat(model.publishers.total))} groupe(s) d’éditeurs de base (champ publisher des livres lus ; repli « Maison d’édition non renseignée » pour les vides, comme le tracker) ; les 6 plus fréquents sont affichés. Premiers/derniers calculés sur dateLecture valide uniquement.</p>
    <div class="carnet-publisher-grid">${cards}</div>`;
}

function renderTagCounts(items: CarnetTagCount[], emptyMessage: string, intro: string): string {
  if (!items.length) return emptyBlock(emptyMessage);
  const rows = items.map((item) => `<li><b>${e(item.label)}</b> <span class="carnet-muted">(${e(item.phrase)})</span> — ${e(numberFormat(item.count))} livre${item.count > 1 ? 's' : ''}</li>`).join('');
  return `<p class="carnet-note">${e(intro)}</p><ul class="carnet-tag-list">${rows}</ul>`;
}

function renderPassport(model: CarnetModel): string {
  const { labels, mappedKeys, unmappedLabels } = model.countries;
  if (!labels.length) {
    return emptyBlock('Aucun pays renseigné sur les livres lus (champ info.pays).');
  }
  const stamps = labels.map((country) => `<li class="carnet-stamp${country.key ? '' : ' carnet-stamp-unmapped'}">
    <span class="carnet-stamp-flag" aria-hidden="true">${e(country.flag)}</span>
    <span class="carnet-stamp-label">${e(country.label)}</span>
    <span class="carnet-stamp-count">${e(numberFormat(country.count))} livre${country.count > 1 ? 's' : ''}</span>
  </li>`).join('');
  const unmappedNote = unmappedLabels.length
    ? `<p class="carnet-note">Non localisé(s) sur la carte : ${e(unmappedLabels.join(', '))}.</p>`
    : '';
  return `<p class="carnet-note">${e(numberFormat(labels.length))} libellé(s) pays distinct(s) sur les livres lus, regroupés en ${e(numberFormat(mappedKeys))} pays mappé(s) sur la carte (alias appliqués, « Autre » jamais mappé).</p>
    <ul class="carnet-stamps">${stamps}</ul>${unmappedNote}`;
}

function renderLieux(model: CarnetModel): string {
  if (!model.lieux.length) {
    return emptyBlock('Aucun lieu renseigné sur les livres lus (champ info.lieux).');
  }
  const items = model.lieux.map((lieu) => `<li class="carnet-lieu"><b>${e(lieu.name)}</b><span>${e(numberFormat(lieu.count))} livre${lieu.count > 1 ? 's' : ''}</span></li>`).join('');
  return `<p class="carnet-note">Lieux déclarés (info.lieux, séparés par des virgules), top 16 — réels ou imaginaires.</p><ul class="carnet-lieux">${items}</ul>`;
}

function renderCharacters(model: CarnetModel): string {
  const { distinct, assignments } = model.characters;
  if (!distinct.length) {
    return emptyBlock(`Le champ « personnages » (characters) est restauré dans le modèle de données, mais la sauvegarde ne contient aucune valeur : ${e(numberFormat(assignments))} assignation. Aucun personnage n’est inventé.`);
  }
  const items = distinct.slice(0, 14).map((name) => `<li class="carnet-character"><span class="carnet-avatar" aria-hidden="true">${e(name.charAt(0).toUpperCase())}</span><span>${e(name)}</span></li>`).join('');
  return `<p class="carnet-note">${e(numberFormat(assignments))} assignation(s), ${e(numberFormat(distinct.length))} personnage(s) distinct(s) (champ brut characters).</p><ul class="carnet-characters">${items}</ul>`;
}

function neutralFirstLabel(label: string): string {
  const neutral = label.replace(/^Premi(?:er|ère)\s+/u, '');
  return neutral ? `${neutral.charAt(0).toLocaleUpperCase('fr-FR')}${neutral.slice(1)}` : label;
}

function renderFirsts(model: CarnetModel): string {
  const categories = model.firsts.map((category) => {
    const items = category.items.map((item) => {
      // Une correspondance non datée reste visible, mais sans coche, classe de
      // réussite ou libellé de primauté : seul un ordre entièrement daté est affirmé.
      const correspondence = Boolean(item.done && item.bookTitle && !item.dated);
      const className = correspondence ? ' is-correspondence' : item.done ? ' is-done' : '';
      const mark = correspondence ? '•' : item.done ? '✓' : '○';
      const label = correspondence ? neutralFirstLabel(item.label) : item.label;
      const undatedNote = correspondence
        ? ' <span class="carnet-muted">(correspondance seulement — ordre non déterminé — premier non affirmé)</span>'
        : '';
      return `<li class="carnet-first${className}">
      <span class="carnet-first-mark" aria-hidden="true">${mark}</span>
      <span>${e(label)}${item.done && item.bookTitle ? ` — <i>« ${e(item.bookTitle)} »</i>${undatedNote}` : ''}${item.note ? `<span class="carnet-first-note"> ${e(item.note)}</span>` : ''}</span>
    </li>`;
    }).join('');
    return `<section class="carnet-first-category"><h4>${e(category.title)}</h4><ul>${items}</ul></section>`;
  }).join('');
  return `<p class="carnet-note">Premières fois calculées sur les champs réels : un « premier » n’est affirmé que si une dateLecture valide permet l’ordre ; sinon l’ordre est signalé « non déterminé — premier non affirmé ». Formats lus dans formatLu, jamais déduits d’origine.</p>${categories}`;
}

function renderStickers(model: CarnetModel): string {
  const items = model.stickers.items.map((sticker) => `<li class="carnet-sticker-item${sticker.unlocked ? ' is-unlocked' : ' is-locked'}">
    <span class="carnet-sticker-label">${e(sticker.label)}</span>
    <span class="carnet-sticker-count">${e(numberFormat(sticker.count))} livre${sticker.count > 1 ? 's' : ''}</span>
    <span class="carnet-sticker-state">${sticker.unlocked ? 'Débloqué' : `Encore ${e(Math.max(0, model.stickers.threshold - sticker.count))} livre(s)`}</span>
  </li>`).join('');
  return `<p class="carnet-note">${e(numberFormat(model.stickers.unlocked))} / ${e(numberFormat(model.stickers.total))} stickers débloqués (seuil legacy : ${e(model.stickers.threshold)} livres avec le thème, thèmes déclarés info.themes des livres lus).</p>
    <ul class="carnet-sticker-grid">${items}</ul>`;
}

function renderTimeline(model: CarnetModel): string {
  const { milestones, datedCount, readTotal } = model.timeline;
  if (!milestones.length) {
    return emptyBlock('Aucune dateLecture valide : la ligne du temps ne peut pas être positionnée sans inventer de dates.');
  }
  const items = milestones.map((milestone) => `<li class="carnet-milestone">
    <span class="carnet-milestone-label">${e(milestone.label)}</span>
    <span class="carnet-milestone-book">« ${e(milestone.title)} »</span>
    <span class="carnet-milestone-year">${e(milestone.year)}</span>
  </li>`).join('');
  return `<p class="carnet-note">Ligne du temps construite sur les ${e(numberFormat(datedCount))} livre(s) lu(s) avec dateLecture valide (sur ${e(numberFormat(readTotal))} lus) ; les livres non datés ne sont pas positionnés.</p>
    <ol class="carnet-timeline">${items}</ol>`;
}

function renderBilans(model: CarnetModel): string {
  const month = model.bilans.month;
  const year = model.bilans.year;
  const monthLabel = `${MONTHS_FR[(month.month ?? 1) - 1]} ${month.year}`;
  return `<div class="carnet-bilan-grid">
    <div class="card">
      <h4>Bilan de ${e(monthLabel)}</h4>
      <div class="statgrid carnet-statgrid-2">
        ${statCard(numberFormat(month.count), 'Livres lus (dateLecture)')}
        ${statCard(numberFormat(month.pages), 'Pages lues')}
      </div>
    </div>
    <div class="card">
      <h4>Mon année ${e(year.year)}</h4>
      <div class="statgrid carnet-statgrid-2">
        ${statCard(numberFormat(year.count), 'Livres lus (dateLecture)')}
        ${statCard(numberFormat(year.authorsCount), 'Auteurs découverts')}
      </div>
      <p class="carnet-note">${year.topGenre ? `Genre dominant : <b>${e(year.topGenre.name)}</b> (${e(year.topGenre.count)})` : 'Aucun genre dominant sur la période datée.'} — ${e(numberFormat(year.pages))} pages.</p>
    </div>
  </div>
  <p class="carnet-note">Bilans calculés sur dateLecture valide uniquement (année/mois courants locaux) ; addedAt n’est jamais utilisé comme date de lecture.</p>`;
}

function renderChapters(model: CarnetModel): string {
  return emptyBlock(`Aucun chapitre dans la sauvegarde (${e(numberFormat(model.chapters.count))}). Les « chapitres de vie de lecture » sont une donnée locale non migrée : aucun chapitre n’est reconstitué.`);
}

function renderAbandonedWishes(model: CarnetModel): string {
  if (!model.abandonedWishes.length) {
    return emptyBlock('Aucune envie abandonnée dans la sauvegarde.');
  }
  const items = model.abandonedWishes.map((wish) => `<li class="carnet-wish">
    <b>${e(wish.title ?? 'Livre hors catalogue')}</b>
    ${wish.author ? `<span class="carnet-muted"> — ${e(wish.author)}</span>` : ''}
    <span class="carnet-muted">Ajouté à la wishlist le ${e(formatTimestampDay(wish.addedAt) || 'date inconnue')}, retiré le ${e(formatTimestampDay(wish.removedAt) || 'date inconnue')} (horodatages de wishlist, pas des dates de lecture).</span>
  </li>`).join('');
  return `<p class="carnet-note">${e(numberFormat(model.abandonedWishes.length))} envie(s) abandonnée(s) : livre(s) mis en wishlist puis retiré(s) sans avoir été lu(s).</p><ul class="carnet-wishes">${items}</ul>`;
}

function renderJournal(model: CarnetModel): string {
  const { entries, totalItems, pageSize, totalPages } = model.journal;
  if (!entries.length) {
    return emptyBlock('Le journal est vide : aucun avis ni publication éligible dans la sauvegarde.');
  }
  const blocks: string[] = [];
  for (let page = 1; page <= totalPages; page += 1) {
    const slice = paginateCarnetJournal(entries, page, pageSize);
    const items = slice.items.map((entry) => {
      const dateLabel = entry.createdAt !== null ? formatTimestampDay(entry.createdAt) : 'date de publication non renseignée';
      const kindLabel = entry.kind === 'avis' ? '📝 Avis' : `💬 Publication${entry.postType ? ` (${e(entry.postType)})` : ''}`;
      const rating = typeof entry.rating === 'number' ? `<span class="carnet-rating">${e(entry.rating)}/5</span>` : '';
      const emotions = entry.emotions.length
        ? `<span class="carnet-souvenir-emotions">${entry.emotions.map((emotion) => `<span class="carnet-emo">${e(emotion)}</span>`).join('')}</span>`
        : '';
      const full = entry.fullText.trim()
        ? `<details class="carnet-entry-full"><summary>Corps complet (${entry.kind === 'avis' ? 'Markdown source' : 'texte source'})</summary><pre class="carnet-entry-body">${e(entry.fullText)}</pre></details>`
        : '';
      return `<article class="carnet-journal-entry">
        <header class="carnet-journal-header">
          <span class="carnet-journal-date">${e(dateLabel)}</span>
          <span class="carnet-journal-kind">${kindLabel}</span>
        </header>
        ${entry.bookTitle ? `<p class="carnet-journal-book"><b>${e(entry.bookTitle)}</b>${entry.bookAuthor ? ` <span class="carnet-muted">— ${e(entry.bookAuthor)}</span>` : ''}</p>` : '<p class="carnet-journal-book carnet-muted">Sans livre associé</p>'}
        ${rating}${emotions}
        ${entry.text ? `<p class="carnet-journal-text">${e(entry.text)}</p>` : ''}
        ${full}
      </article>`;
    }).join('');
    blocks.push(`<div class="carnet-journal-page" data-carnet-journal-page="${e(page)}">
      <p class="carnet-journal-page-label">Page ${e(page)} / ${e(totalPages)}</p>
      ${items}
    </div>`);
  }
  return `<p class="carnet-note">${e(numberFormat(totalItems))} entrée(s) : ${e(numberFormat(model.counters.reviewsTotal))} avis + ${e(numberFormat(model.counters.postsEligible))} publication(s) éligible(s) sur ${e(numberFormat(model.counters.postsTotal))} (texte non vide ou livre associé), triées par horodatage de publication createdAt décroissant — ce tri n’est pas une date de lecture. Pagination de ${e(pageSize)} entrées par page.</p>
    <div class="carnet-journal-pager" data-carnet-journal-pager>
      <button type="button" class="btn btn-ghost btn-sm" data-carnet-journal-prev>◀ Entrées précédentes</button>
      <span class="carnet-journal-pager-label" data-carnet-journal-label>Page 1 / ${e(totalPages)}</span>
      <button type="button" class="btn btn-ghost btn-sm" data-carnet-journal-next>Entrées suivantes ▶</button>
    </div>
    <div class="carnet-journal-pages" data-carnet-journal-pages>${blocks.join('')}</div>`;
}

function renderDedications(model: CarnetModel): string {
  return emptyBlock(`Aucune dédicace dans la sauvegarde (${e(numberFormat(model.dedications.count))}). Les dédicaces reçues en rencontre ne sont pas migrées : aucune n’est inventée.`);
}

function diffLine(label: string, nowValue: number, beforeValue: number): string {
  const diff = nowValue - beforeValue;
  const arrow = diff > 0
    ? `<span class="carnet-diff-up">▲ +${e(numberFormat(diff))}</span>`
    : diff < 0
      ? `<span class="carnet-diff-down">▼ ${e(numberFormat(diff))}</span>`
      : '<span class="carnet-muted">= égalité</span>';
  return `<div class="carnet-diff-line"><span>${e(label)}</span><span>${e(numberFormat(nowValue))} vs ${e(numberFormat(beforeValue))} ${arrow}</span></div>`;
}

function renderComparisons(model: CarnetModel): string {
  const c = model.comparisons;
  const genreLine = (period: CarnetPeriodStats) => (period.topGenre ? e(period.topGenre.name) : '—');
  const negativeNote = c.durations.negative > 0
    ? `<p class="carnet-warning"><b>${e(numberFormat(c.durations.negative))} durée(s) négative(s) signalée(s)</b> (fin antérieure au début : ${e(c.durations.negativeValues.join(', '))} jour(s)). Elles sont exclues des records et de la moyenne, jamais transformées en 1 jour.</p>`
    : '';
  const fastest = c.fastest
    ? `<div>Lecture la plus rapide (durées ≥ 0) : <b>${e(c.fastest.title)}</b> — ${c.fastest.days === 0 ? 'le jour même' : `${e(numberFormat(c.fastest.days))} jour${c.fastest.days > 1 ? 's' : ''}`}</div>`
    : '<div>Lecture la plus rapide : aucune paire de dates valide.</div>';
  return `<div class="card carnet-compare-card">
      <h4>📅 ${e(c.yearNow.label)} vs ${e(c.yearBefore.label)}</h4>
      ${diffLine('Livres lus', c.yearNow.count, c.yearBefore.count)}
      ${diffLine('Pages lues', c.yearNow.pages, c.yearBefore.pages)}
      <p class="carnet-note">Genre dominant : ${genreLine(c.yearNow)} (${e(c.yearNow.label)}) · ${genreLine(c.yearBefore)} (${e(c.yearBefore.label)})</p>
    </div>
    <div class="card carnet-compare-card">
      <h4>🗓️ ${e(c.monthNow.label)} vs ${e(c.monthBefore.label)}</h4>
      ${diffLine('Livres lus', c.monthNow.count, c.monthBefore.count)}
      ${diffLine('Pages lues', c.monthNow.pages, c.monthBefore.pages)}
    </div>
    <div class="card carnet-compare-card">
      <h4>🏆 Mes records personnels</h4>
      <div class="carnet-records">
        <div>Mois le plus productif : <b>${c.bestMonth ? `${e(c.bestMonth.label)} (${e(numberFormat(c.bestMonth.count))} livre${c.bestMonth.count > 1 ? 's' : ''})` : '—'}</b></div>
        <div>Plus longue série de lecture : <b>indisponible</b> — ${e(c.streak.reason)}</div>
        ${c.thickest ? `<div>Livre le plus épais lu : <b>${e(c.thickest.title)}</b> (${e(numberFormat(c.thickest.pages))} pages)</div>` : ''}
        ${fastest}
        <div>Durées dateDebut → dateLecture : ${e(numberFormat(c.durations.pairs))} paire(s) valide(s), ${e(numberFormat(c.durations.sameDay))} le jour même, moyenne des durées ≥ 0 : <b>${c.durations.averageValidDays === null ? '—' : `${e(c.durations.averageValidDays.toFixed(2))} jour(s)`}</b>.</div>
      </div>
      ${negativeNote}
    </div>
    <p class="carnet-note">Comparaisons calculées sur dateLecture valide uniquement ; les livres sans date valide ne sont comparés à aucune période.</p>`;
}

function renderPress(model: CarnetModel): string {
  if (!model.servicePress.items.length) {
    return emptyBlock('Aucun livre reçu en service de presse (champ servicePresse) dans la sauvegarde.');
  }
  const items = model.servicePress.items.map((item) => `<li class="carnet-press-item">
    <b>${e(item.title)}</b> <span class="carnet-muted">— ${e(item.author)}</span>
    <span class="carnet-muted">Statut : ${e(item.status)} · ajout à la bibliothèque : ${e(formatTimestampDay(item.addedAt) || 'non renseigné')}${item.dateLecture ? ` · dateLecture : ${e(formatCalendarDate(item.dateLecture))}` : ' · dateLecture non renseignée'}</span>
  </li>`).join('');
  return `<p class="carnet-note">${e(numberFormat(model.servicePress.total))} livre(s) reçu(s) en service de presse, dont ${e(numberFormat(model.servicePress.readCount))} lu(s). Tri explicitement « ajout à la bibliothèque » (addedAt décroissant) — ce n’est pas un tri par date de lecture.</p>
    <ul class="carnet-press-list">${items}</ul>`;
}

function renderJury(model: CarnetModel): string {
  if (!model.jury.groups.length) {
    return emptyBlock('Aucune lecture de jury (champ jureFor) dans la sauvegarde.');
  }
  const groups = model.jury.groups.map((group) => `<section class="card carnet-jury-group">
      <h4>🏅 ${e(group.name)}</h4>
      <p class="carnet-note">${e(numberFormat(group.readCount))}/${e(numberFormat(group.total))} livre${group.total > 1 ? 's' : ''} lu${group.readCount > 1 ? 's' : ''}</p>
      <ul class="carnet-jury-books">${group.books.map((book) => `<li><b>${e(book.title)}</b> <span class="carnet-muted">— ${e(book.author)} · statut ${e(book.status)}</span></li>`).join('')}</ul>
    </section>`).join('');
  return `<p class="carnet-note">Lectures de jury groupées par la valeur brute du champ <code>jureFor</code> des entrées. Ce bloc est <b>distinct</b> du champ <code>info.prixLitteraire</code> des fiches livres (${e(numberFormat(model.jury.prixLitteraireBooks))} livre(s) lu(s) avec un prix réel dans ce champ, non utilisé ici).</p>
    ${groups}`;
}

/**
 * Rend le contenu d'une région dynamique du carnet. Fonction pure : même entrée,
 * même chaîne. Utilisée par le SSR (CarnetPanel.astro) et par le recalcul local
 * (scripts/carnet.ts). La région « journal » n'est pas recalculée côté client
 * (les avis/publications sont des contenus source fixes).
 */
export function renderCarnetRegionHtml(model: CarnetModel, region: CarnetRegionKey): string {
  switch (region) {
    case 'bookSpread': return renderBookSpread(model);
    case 'souvenirs': return renderSouvenirs(model);
    case 'weather': return renderWeather(model);
    case 'citations': return renderCitations(model);
    case 'adaptations': return renderAdaptations(model);
    case 'publishers': return renderPublishers(model);
    case 'univers': return renderTagCounts(model.univers, 'Aucun univers ne revient au moins 2 fois parmi les livres lus (info.univers).', 'Univers déclarés revenant au moins 2 fois (seuil legacy) :');
    case 'recurring': return renderTagCounts(model.recurring, 'Aucun thème récurrent ne revient au moins 2 fois parmi les livres lus (info.recurring).', 'Thèmes récurrents déclarés revenant au moins 2 fois (seuil legacy) :');
    case 'passport': return renderPassport(model);
    case 'lieux': return renderLieux(model);
    case 'characters': return renderCharacters(model);
    case 'firsts': return renderFirsts(model);
    case 'stickers': return renderStickers(model);
    case 'timeline': return renderTimeline(model);
    case 'bilans': return renderBilans(model);
    case 'chapters': return renderChapters(model);
    case 'abandonedWishes': return renderAbandonedWishes(model);
    case 'journal': return renderJournal(model);
    case 'dedications': return renderDedications(model);
    case 'comparisons': return renderComparisons(model);
    case 'press': return renderPress(model);
    case 'jury': return renderJury(model);
    default: return '';
  }
}
