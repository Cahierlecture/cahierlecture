import type { LegacyIconName } from '../generated/legacy-icons';
import type {
  ReadingBookDetails,
  ReadingBookInfo,
  ReadingEntryDetails,
} from '../generated/reading-meta';

export const SHELF_STATUSES = ['reading', 'pal', 'wishlist', 'read', 'abandoned'] as const;
export type ShelfStatus = (typeof SHELF_STATUSES)[number];
export type ShelfFilter = ShelfStatus | 'rediscover';
export type ShelfSort = 'default' | 'alpha' | 'added' | 'rating';
export type ShelfView = 'shelf' | 'grid';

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

export interface EvolvingBook {
  id: string;
  title: string;
  slug: string;
  author: string;
  cover?: string;
  summary: string;
  genres: string[];
  pages?: number;
  year?: number;
  publisher?: string;
  saga?: { name: string; tome?: string; total?: string; status?: string; note?: string };
  status: string;
  featured: boolean;
  info?: ReadingBookInfo;
  entryDetails?: ReadingEntryDetails;
  readingDetails?: ReadingBookDetails;
  local?: boolean;
  meta: LibraryBookMeta;
}

export interface EvolvingReview {
  id: string;
  bookId: string;
  rating?: number;
  order?: number;
  createdAt?: number;
}

export interface EvolvingSource {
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
}

export interface EvolvingLibraryProps {
  instanceId: string;
  defaultTab: ShelfFilter;
  books: EvolvingBook[];
  reviews: EvolvingReview[];
  source: EvolvingSource;
}

export type LibraryEntry = ReadingEntryDetails & {
  status: ShelfStatus;
  addedAt?: number;
  dateLecture?: string;
  progress: number;
  currentPage?: number;
  myRating?: number;
  palRank?: number;
  lastProgressUpdate?: number;
  rediscover: boolean;
};

export type LibraryOverridePatch = Omit<{
  [Key in keyof ReadingEntryDetails]?: ReadingEntryDetails[Key] | null;
}, 'subRatings'> & {
  /** Patch partiel : null efface uniquement la sous-clé concernée. */
  subRatings?: { [Key in (typeof SUBRATING_KEYS)[number]]?: number | null } | null;
  status?: ShelfStatus;
  addedAt?: number | null;
  dateLecture?: string | null;
  progress?: number;
  currentPage?: number | null;
  myRating?: number | null;
  palRank?: number | null;
  lastProgressUpdate?: number | null;
  rediscover?: boolean;
  /** Indique qu’un événement PAL local doit exister pour addedAt. */
  palEventRequired?: boolean;
};

export type LibraryOverrides = Record<string, LibraryOverridePatch>;

export const READING_ENTRY_DETAIL_KEYS = [
  'emotions', 'boisson', 'origine', 'formatLu', 'dateDebut', 'rythme', 'reco',
  'ambiance', 'lieuLecture', 'musiqueLecture', 'langue', 'humeur', 'discoveredBy',
  'luEnUnJour', 'enLC', 'servicePresse', 'nuitBlanche', 'relecture', 'adaptationSeen',
  'editionIndex', 'giftFrom', 'jureFor', 'triggers', 'characters', 'subRatings',
  'rediscoverNote', 'rediscoverAt', 'readingHistory', 'personalNote',
] as const satisfies readonly (keyof ReadingEntryDetails)[];

export const SUBRATING_KEYS = ['rythme', 'ecriture', 'personnages', 'fin', 'intrigue', 'originalite'] as const;

export interface ShelfBook extends EvolvingBook {
  entry: LibraryEntry;
}

export interface DecorItem {
  key: LegacyIconName;
  label: string;
  date?: number | string;
  /** Distingue une date de lecture, d’ajout à la bibliothèque ou de chronique. */
  dateKind?: 'reading' | 'added' | 'review';
  book?: string;
  context?: string;
}

export interface HomeLibrary {
  key: ShelfFilter;
  label: string;
  wood: string;
  wash: string;
  flag?: 'rediscover';
}

export const HOME_LIBRARIES: HomeLibrary[] = [
  { key: 'reading', label: '📖 En cours de lecture', wood: '#8a5f3b,#6b4527', wash: 'rgba(216,184,118,.16)' },
  { key: 'pal', label: '📚 À lire (PAL)', wood: '#a3703f,#7a5230', wash: 'rgba(216,184,118,.18)' },
  { key: 'wishlist', label: '🔖 Wishlist', wood: '#9c7a5a,#71583f', wash: 'rgba(216,184,118,.15)' },
  { key: 'read', label: '✅ Livres lus & souvenirs', wood: '#7a5230,#573a20', wash: 'rgba(216,184,118,.2)' },
  { key: 'abandoned', label: '⏸️ Abandonnés', wood: '#6b6154,#4a4238', wash: 'rgba(200,190,175,.14)' },
  { key: 'rediscover', flag: 'rediscover', label: '🔁 À redécouvrir', wood: '#8a6a4a,#5f4630', wash: 'rgba(214,168,110,.18)' },
];

export const OLD_BOOK_TONES = ['#3a2a1d', '#2c1f15', '#3d1f1f', '#241f2e', '#1f2e28', '#2e2418'];
export const OLD_BOOK_GOLD = ['#c9a24a', '#b8923f', '#a9863f'];
const COLORS = ['#3a4d3c', '#5c4632', '#6b3f45', '#3d4f66', '#4a4130', '#54424f'];

export function hashCode(value: string): number {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(index);
    hash |= 0;
  }
  return hash;
}

export function colorFor(seed: string): string {
  let hash = 0;
  for (const character of seed) hash = (hash * 31 + character.charCodeAt(0)) | 0;
  return COLORS[Math.abs(hash) % COLORS.length];
}

export function parseLeadingInt(value: unknown): number {
  if (typeof value === 'number' && Number.isFinite(value)) return Math.trunc(value);
  const match = String(value ?? '').match(/^\s*([+-]?\d+)/);
  return match ? Number.parseInt(match[1], 10) : 0;
}

export function parseLeadingFloat(value: unknown): number {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  const match = String(value ?? '').match(/^\s*([+-]?(?:\d+\.?\d*|\.\d+))/);
  return match ? Number.parseFloat(match[1]) : 0;
}

export function todayKey(now = new Date()): string {
  // Date calendaire locale : à minuit, UTC peut être la veille ou le lendemain.
  if (Number.isNaN(now.getTime())) return '';
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function seededShuffle<T>(items: T[], seedText: string): T[] {
  let seed = [...seedText].reduce((total, character) => total + character.charCodeAt(0), 0) || 1;
  const random = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  const result = items.slice();
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(random() * (index + 1));
    [result[index], result[target]] = [result[target], result[index]];
  }
  return result;
}

export function isShelfStatus(value: unknown): value is ShelfStatus {
  return typeof value === 'string' && SHELF_STATUSES.includes(value as ShelfStatus);
}

export function defaultEntry(book: EvolvingBook): LibraryEntry {
  const meta = book.meta ?? {};
  const details = book.entryDetails
    ? JSON.parse(JSON.stringify(book.entryDetails)) as Partial<ReadingEntryDetails>
    : {};
  return {
    ...details,
    status: isShelfStatus(meta.status) ? meta.status : isShelfStatus(book.status) ? book.status : 'wishlist',
    addedAt: meta.addedAt,
    dateLecture: meta.dateLecture,
    progress: Math.max(0, Math.min(100, Number(meta.progress ?? 0) || 0)),
    currentPage: meta.currentPage,
    myRating: meta.myRating,
    palRank: meta.palRank,
    lastProgressUpdate: meta.lastProgressUpdate,
    rediscover: Boolean(meta.rediscover),
  };
}

export function mergeLibraryBooks(books: EvolvingBook[], overrides: LibraryOverrides = {}): ShelfBook[] {
  return books.flatMap((book) => {
    const override = overrides[book.id];
    if (!book.meta?.inOwnerLibrary && !override) return [];
    const entry = defaultEntry(book);
    if (override) {
      if (override.status !== undefined) entry.status = override.status;
      if (override.progress !== undefined) entry.progress = Math.max(0, Math.min(100, override.progress));
      if (override.rediscover !== undefined) entry.rediscover = override.rediscover;
      for (const key of ['addedAt', 'dateLecture', 'currentPage', 'myRating', 'palRank', 'lastProgressUpdate'] as const) {
        const value = override[key];
        if (value === null) delete entry[key];
        else if (value !== undefined) Object.assign(entry, { [key]: value });
      }
      for (const key of READING_ENTRY_DETAIL_KEYS) {
        const value = override[key];
        if (key === 'subRatings') {
          const subRatings = value as LibraryOverridePatch['subRatings'];
          if (subRatings === null) {
            delete entry.subRatings;
          } else if (subRatings !== undefined) {
            const merged: NonNullable<ReadingEntryDetails['subRatings']> = { ...entry.subRatings };
            for (const subKey of SUBRATING_KEYS) {
              const subValue = subRatings[subKey];
              if (subValue === undefined) continue;
              if (subValue === null) delete merged[subKey];
              else merged[subKey] = subValue;
            }
            if (Object.keys(merged).length) entry.subRatings = merged;
            else delete entry.subRatings;
          }
          continue;
        }
        if (value === null) delete entry[key];
        else if (value !== undefined) Object.assign(entry, { [key]: JSON.parse(JSON.stringify(value)) });
      }
    }
    return [{ ...book, entry }];
  });
}

export function libShelfMatch(book: ShelfBook, library: HomeLibrary): boolean {
  return library.flag ? Boolean(book.entry[library.flag]) : book.entry.status === library.key;
}

export function computeLibraryCounts(books: ShelfBook[]) {
  const counts = { total: books.length, read: 0, reading: 0, pal: 0, wishlist: 0, abandoned: 0, rediscover: 0, polarRead: 0 };
  for (const book of books) {
    if (book.entry.status === 'read') {
      counts.read += 1;
      if (book.genres.some((genre) => /thriller|policier|polar|suspense/i.test(genre))) counts.polarRead += 1;
    } else if (book.entry.status === 'reading') counts.reading += 1;
    else if (book.entry.status === 'pal') counts.pal += 1;
    else if (book.entry.status === 'wishlist') counts.wishlist += 1;
    else if (book.entry.status === 'abandoned') counts.abandoned += 1;
    if (book.entry.rediscover) counts.rediscover += 1;
  }
  return counts;
}

const GENRE_BADGES: Array<{ match: string[]; key: LegacyIconName; label: string }> = [
  { match: ['fantasy', 'fantastique'], key: 'sword', label: 'Fantasy' },
  { match: ['romance', 'feel-good', 'feelgood', 'feel good'], key: 'rose', label: 'Romance' },
  { match: ['thriller', 'policier', 'polar', 'suspense'], key: 'magnifier', label: 'Thriller / Policier' },
  { match: ['historique', 'histoire'], key: 'scroll', label: 'Historique' },
  { match: ['science-fiction', 'sf', 'anticipation'], key: 'rocket', label: 'Science-fiction' },
  { match: ['horreur', 'épouvante', 'epouvante'], key: 'bat', label: 'Horreur' },
  { match: ['poésie', 'poesie'], key: 'feather', label: 'Poésie' },
  { match: ['développement personnel', 'developpement personnel', 'self-help'], key: 'blossom', label: 'Développement personnel' },
  { match: ['young adult', 'ya '], key: 'crown', label: 'Young Adult' },
  { match: ['biographie', 'autobiographie'], key: 'medal', label: 'Biographie' },
];

function matchGenre(genres: string[], keywords: string[]): boolean {
  return genres.some((genre) => {
    const value = genre.toLowerCase();
    return keywords.some((keyword) => value.includes(keyword));
  });
}

function entryTime(book: ShelfBook): number {
  if (book.entry.dateLecture) {
    const timestamp = new Date(book.entry.dateLecture).getTime();
    if (!Number.isNaN(timestamp)) return timestamp;
  }
  return book.entry.addedAt ?? book.meta.catalogAddedAt ?? 0;
}

function decorReadingDate(book: ShelfBook): Pick<DecorItem, 'date' | 'dateKind'> {
  if (book.entry.dateLecture) return { date: book.entry.dateLecture, dateKind: 'reading' };
  if (book.entry.addedAt !== undefined) return { date: book.entry.addedAt, dateKind: 'added' };
  return { dateKind: 'reading' };
}

export function computeShelfData(books: ShelfBook[], reviews: EvolvingReview[]) {
  const readEntries = books
    .filter((book) => book.entry.status === 'read')
    .sort((a, b) => entryTime(a) - entryTime(b));
  const decor: DecorItem[] = [];
  const ruleCounts = { classics: 0, genreBadges: 0, notebooks: 0, bookmarks: 0, trophies: 0, clubPlants: 0, commonReadMugs: 0, authorFrames: 0 };

  for (const book of readEntries.filter((entry) => matchGenre(entry.genres, ['classique']))) {
    decor.push({ key: 'oldbook', label: 'Classique terminé', ...decorReadingDate(book), book: book.title });
    ruleCounts.classics += 1;
  }

  for (const badge of GENRE_BADGES) {
    const matched = readEntries.filter((book) => matchGenre(book.genres, badge.match));
    const count = Math.floor(matched.length / 50);
    for (let index = 0; index < count; index += 1) {
      const unlock = matched[(index + 1) * 50 - 1];
      decor.push({
        key: badge.key,
        label: `Badge ${badge.label} (${(index + 1) * 50} livres)`,
        ...decorReadingDate(unlock),
        book: unlock.title,
      });
      ruleCounts.genreBadges += 1;
    }
  }

  const sortedReviews = reviews.slice().sort((a, b) => (a.createdAt ?? a.order ?? 0) - (b.createdAt ?? b.order ?? 0));
  const notebooks = Math.floor(sortedReviews.length / 50);
  for (let index = 0; index < notebooks; index += 1) {
    const review = sortedReviews[(index + 1) * 50 - 1];
    const book = books.find((candidate) => candidate.id === review.bookId);
    decor.push({ key: 'notebook', label: `${(index + 1) * 50} chroniques rédigées`, date: review.createdAt, dateKind: 'review', book: book?.title });
    ruleCounts.notebooks += 1;
  }

  const fiveStars = sortedReviews.filter((review) => review.rating === 5);
  const bookmarks = Math.floor(fiveStars.length / 10);
  for (let index = 0; index < bookmarks; index += 1) {
    const review = fiveStars[(index + 1) * 10 - 1];
    const book = books.find((candidate) => candidate.id === review.bookId);
    decor.push({ key: 'bookmark', label: `${(index + 1) * 10} coups de cœur (5★)`, date: review.createdAt, dateKind: 'review', book: book?.title });
    ruleCounts.bookmarks += 1;
  }

  const sagaGroups = new Map<string, ShelfBook[]>();
  for (const book of readEntries) {
    const saga = book.saga;
    // La migration ne conserve que de vraies sagas ; son champ `status` éditorial
    // ne doit pas exclure un tome, contrairement à l'ancien champ technique `type`.
    if (!saga?.name) continue;
    const entries = sagaGroups.get(saga.name) ?? [];
    entries.push(book);
    sagaGroups.set(saga.name, entries);
  }
  for (const [name, entries] of sagaGroups) {
    const total = parseLeadingInt(entries[0].saga?.total);
    if (total && entries.length >= total) {
      const last = entries[entries.length - 1];
      decor.push({ key: 'trophy', label: `Saga terminée : ${name}`, ...decorReadingDate(last), book: last.title });
      ruleCounts.trophies += 1;
    }
  }

  // Les lectures communes, clubs et abonnements sont absents de la sauvegarde fournie.
  // Les compteurs restent donc explicitement à zéro plutôt que d'inventer des déblocages.
  return { decor, totalRead: readEntries.length, ruleCounts };
}

export const SEASONAL_SHELF_DECOR: Record<number, { key: LegacyIconName; label: string }> = {
  11: { key: 'gift', label: 'Esprit de décembre' },
  0: { key: 'snowflake', label: 'Cœur de l’hiver' },
  1: { key: 'snowflake', label: 'Cœur de l’hiver' },
  2: { key: 'blossom', label: 'Renouveau du printemps' },
  3: { key: 'blossom', label: 'Renouveau du printemps' },
  4: { key: 'leaf', label: 'Douceur de mai' },
  5: { key: 'beach', label: 'Envie d’été' },
  6: { key: 'sun', label: 'Plein soleil' },
  7: { key: 'beach', label: 'Envie d’été' },
  8: { key: 'leaf', label: 'Rentrée automnale' },
  9: { key: 'leaf', label: 'Feuilles d’automne' },
  10: { key: 'candle', label: 'Veillées de novembre' },
};

export function ambientDecor(now: Date): DecorItem[] {
  const items: DecorItem[] = [
    { key: 'plant3', label: 'Un peu de verdure' },
    { key: 'mug2', label: 'Une pause thé' },
  ];
  const seasonal = SEASONAL_SHELF_DECOR[now.getUTCMonth()];
  if (seasonal) items.push(seasonal);
  return items;
}

export type ShelfItem = { type: 'book'; book: ShelfBook } | { type: 'decor'; decor: DecorItem };

export function interleaveItems(bookItems: ShelfItem[], decorList: ShelfItem[]): ShelfItem[] {
  if (!decorList.length) return bookItems;
  if (!bookItems.length) return decorList;
  const result: ShelfItem[] = [];
  const ratio = bookItems.length / decorList.length;
  let decorIndex = 0;
  let nextDecorAt = ratio / 2;
  for (let index = 0; index < bookItems.length; index += 1) {
    result.push(bookItems[index]);
    if (decorIndex < decorList.length && index + 1 >= nextDecorAt) {
      result.push(decorList[decorIndex]);
      decorIndex += 1;
      nextDecorAt += ratio;
    }
  }
  while (decorIndex < decorList.length) {
    result.push(decorList[decorIndex]);
    decorIndex += 1;
  }
  return result;
}

export function bookshelfItems(books: ShelfBook[], unlockDecor: DecorItem[], now: Date, searchActive: boolean): ShelfItem[] {
  const bookItems: ShelfItem[] = books.map((book) => ({ type: 'book', book }));
  const decorList: ShelfItem[] = searchActive
    ? []
    : [...unlockDecor, ...ambientDecor(now)].map((decor) => ({ type: 'decor', decor }));
  return interleaveItems(bookItems, decorList);
}

export function itemsPerShelfForWidth(width: number): number {
  if (width < 480) return 4;
  if (width < 700) return 6;
  if (width < 1000) return 7;
  return 9;
}

export function filterShelfBooks(books: ShelfBook[], query: string): ShelfBook[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return books;
  return books.filter((book) => book.title.toLowerCase().includes(normalized) || book.author.toLowerCase().includes(normalized));
}

export function sortShelfBooks(books: ShelfBook[], sort: ShelfSort): ShelfBook[] {
  const result = books.slice();
  if (sort === 'alpha') return result.sort((a, b) => a.title.localeCompare(b.title, 'fr'));
  if (sort === 'added') return result.sort((a, b) => (b.entry.addedAt ?? 0) - (a.entry.addedAt ?? 0));
  if (sort === 'rating') return result.sort((a, b) => (b.entry.myRating ?? 0) - (a.entry.myRating ?? 0));

  const sagaFirstSeen = new Map<string, number>();
  for (const book of result) {
    const name = book.saga?.name;
    if (!name) continue;
    const addedAt = book.entry.addedAt ?? 0;
    if (!sagaFirstSeen.has(name) || addedAt < sagaFirstSeen.get(name)!) sagaFirstSeen.set(name, addedAt);
  }
  return result.sort((a, b) => {
    const aKey = a.saga?.name ? sagaFirstSeen.get(a.saga.name) ?? 0 : a.entry.addedAt ?? 0;
    const bKey = b.saga?.name ? sagaFirstSeen.get(b.saga.name) ?? 0 : b.entry.addedAt ?? 0;
    if (aKey !== bKey) return aKey - bKey;
    if (a.saga && b.saga && a.saga.name === b.saga.name) {
      return parseLeadingFloat(a.saga.tome) - parseLeadingFloat(b.saga.tome);
    }
    return 0;
  });
}

export function bookOfTheDay(books: ShelfBook[], libraryKey: string, now: Date): string | undefined {
  if (!books.length) return undefined;
  return seededShuffle(books, `${libraryKey}${todayKey(now)}`)[0].id;
}

export function formatDecorDate(value: number | string | undefined): string {
  if (value === undefined) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
}
