import {
  parseLeadingInt,
  SHELF_STATUSES,
  type EvolvingReview,
  type ShelfBook,
  type ShelfStatus,
} from './library-model';
import { escapeHtml } from './library-renderer';

export const READING_CONDITION_FIELDS = [
  'origine',
  'rythme',
  'reco',
  'ambiance',
  'langue',
  'humeur',
  'lieuLecture',
  'musiqueLecture',
] as const;

export const READING_BOOLEAN_FIELDS = [
  'luEnUnJour',
  'enLC',
  'servicePresse',
  'nuitBlanche',
  'relecture',
  'adaptationSeen',
] as const;

export type ReadingConditionField = (typeof READING_CONDITION_FIELDS)[number];
export type ReadingBooleanField = (typeof READING_BOOLEAN_FIELDS)[number];
export type StatisticsYear = number | 'all';

export interface CountValue {
  key: string;
  label: string;
  count: number;
}

export interface TemporalCountValue extends CountValue {
  year: number;
  month: number;
}

export interface ValueCoverage {
  counts: CountValue[];
  present: number;
  total: number;
  assignments: number;
}

export interface RatingStats {
  averagePositive: number | null;
  positiveCount: number;
  presentCount: number;
  zeroCount: number;
  totalRead: number;
}

export interface SagaStats {
  name: string;
  count: number;
  total: number;
  completed: boolean;
}

export interface DurationStats {
  pairs: number;
  negative: number;
  negativeValues: number[];
  sameDay: number;
  valid: number;
  averageValidDays: number | null;
  invalidStartDates: number;
  totalRead: number;
}

export interface ReadingStats {
  status: {
    total: number;
    byStatus: Record<ShelfStatus, number>;
    rediscover: number;
  };
  readCount: number;
  pages: {
    total: number;
    withPages: number;
    totalRead: number;
    estimatedMinutes: number;
    estimatedHours: number;
  };
  ratings: RatingStats;
  reviews: {
    total: number;
    fiveStars: number;
    linkedToRead: number;
    linkedToCatalog: number;
  };
  authors: {
    /** Identités du catalogue migré, calculées depuis les ShelfBook/authorsById. */
    distinct: number;
    catalogIdentityCount: number;
    /** Anciennes chaînes brutes, uniquement si OWNER_SOURCE est fourni explicitement. */
    sourceStringCount: number | null;
    present: number;
    totalRead: number;
  };
  genres: ValueCoverage;
  publishers: ValueCoverage;
  formats: ValueCoverage & { missing: number };
  sagas: {
    entries: SagaStats[];
    booksWithSaga: number;
    totalRead: number;
    completed: number;
    inProgress: number;
  };
  temporal: {
    validDateCount: number;
    missingOrInvalidDateCount: number;
    totalRead: number;
    years: number[];
    selectedYear: StatisticsYear;
    selectedCount: number;
    activity: TemporalCountValue[];
    rhythm: TemporalCountValue[];
  };
  emotions: ValueCoverage;
  drinks: ValueCoverage;
  commonReads: number | null;
  streak: {
    available: false;
    readingLogCount: number | null;
    reason: string;
  };
  decades: {
    counts: Array<CountValue & { decade: number }>;
    withYear: number;
    missingYear: number;
    totalRead: number;
  };
  themes: ValueCoverage;
  discoveredBy: ValueCoverage;
  polar: {
    totalRead: number;
    polarRead: number;
    percentage: number;
    averagePolarPositive: number | null;
    averageOtherPositive: number | null;
    polarRatingCount: number;
    otherRatingCount: number;
    genres: CountValue[];
    ambiances: CountValue[];
    authors: CountValue[];
  };
  prizes: ValueCoverage & { excludedAucun: number };
  conditions: Record<ReadingConditionField, ValueCoverage>;
  booleans: Record<ReadingBooleanField, {
    present: number;
    true: number;
    false: number;
    totalRead: number;
  }>;
  durations: {
    global: DurationStats;
    period: DurationStats;
  };
}

export interface ReadingStatsOptions {
  year?: StatisticsYear;
  /** Valeur lue dans LIBRARY_SOURCE, jamais déduite des livres. */
  commonReads?: number;
  /** Nombre de journaux lus dans OWNER_SOURCE, sans reconstituer de série. */
  readingLogCount?: number;
  /** OWNER_SOURCE.uniqueAuthorsRead : ancien périmètre de chaînes brutes. */
  sourceAuthorCount?: number;
}

export interface LocalBookListItem {
  id: string;
  title: string;
  author: string;
  status: ShelfStatus;
}

export interface LocalStatsSummary {
  total: number;
  read: number;
  pages: number;
  validDates: number;
  byStatus: Record<ShelfStatus, number>;
}

export interface StatisticsLocalView {
  additions: LocalBookListItem[];
  additionSummary: LocalStatsSummary;
  modifiedSourceCount: number;
  modifiedSourceReadCount: number;
  overrideCount: number;
}

export interface StatisticsRenderOptions {
  local?: StatisticsLocalView;
}

const MONTHS = [
  'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre',
] as const;

const MONTHS_SHORT = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'] as const;

const CONDITION_LABELS: Record<ReadingConditionField, string> = {
  origine: 'Origine d’acquisition',
  rythme: 'Rythme de lecture ressenti',
  reco: 'À qui recommander le livre',
  ambiance: 'Ambiance de lecture',
  langue: 'Langue de lecture',
  humeur: 'Humeur pendant la lecture',
  lieuLecture: 'Lieu de lecture',
  musiqueLecture: 'Musique pendant la lecture',
};

const BOOLEAN_LABELS: Record<ReadingBooleanField, string> = {
  luEnUnJour: 'Lu en un jour',
  enLC: 'Lecture commune (LC) déclarée sur la fiche',
  servicePresse: 'Service de presse',
  nuitBlanche: 'Nuit blanche',
  relecture: 'Relecture',
  adaptationSeen: 'Adaptation vue',
};

const POLAR_GENRE_REGEX = /thriller|policier|polar|suspense/i;
const DAY_MS = 86_400_000;

function cleanText(value: unknown): string {
  return typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : '';
}

function cleanList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.map(cleanText).filter(Boolean);
}

function finiteNumber(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

function normalizedPrizeValue(value: unknown): string {
  return cleanText(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('fr');
}

function isExcludedPrize(value: unknown): boolean {
  return normalizedPrizeValue(value).startsWith('aucun');
}

function nonNegativeInteger(value: number | undefined): number | null {
  return value !== undefined && Number.isFinite(value) && value >= 0 ? Math.trunc(value) : null;
}

function emptyStatusCounts(): Record<ShelfStatus, number> {
  return { reading: 0, pal: 0, wishlist: 0, read: 0, abandoned: 0 };
}

function compareCounts(a: CountValue, b: CountValue): number {
  return b.count - a.count || a.label.localeCompare(b.label, 'fr');
}

function countLabels(labels: Iterable<string>): CountValue[] {
  const counts = new Map<string, number>();
  for (const raw of labels) {
    const label = cleanText(raw);
    if (!label) continue;
    counts.set(label, (counts.get(label) ?? 0) + 1);
  }
  return [...counts].map(([key, count]) => ({ key, label: key, count })).sort(compareCounts);
}

function collectValues(books: ShelfBook[], getValues: (book: ShelfBook) => string[]): ValueCoverage {
  const labels: string[] = [];
  let present = 0;
  for (const book of books) {
    const values = getValues(book).map(cleanText).filter(Boolean);
    if (values.length) present += 1;
    labels.push(...values);
  }
  return { counts: countLabels(labels), present, total: books.length, assignments: labels.length };
}

function bookPages(book: ShelfBook): number {
  return Math.max(0, parseLeadingInt(book.pages ?? book.meta.pages));
}

function positiveRatings(books: ShelfBook[]): { average: number | null; count: number } {
  const ratings = books.flatMap((book) => {
    const rating = finiteNumber(book.entry.myRating);
    return rating !== null && rating > 0 ? [rating] : [];
  });
  return {
    average: ratings.length ? ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length : null,
    count: ratings.length,
  };
}

function ratingStats(books: ShelfBook[]): RatingStats {
  const positive = positiveRatings(books);
  let presentCount = 0;
  let zeroCount = 0;
  for (const book of books) {
    const rating = finiteNumber(book.entry.myRating);
    if (rating === null) continue;
    presentCount += 1;
    if (rating === 0) zeroCount += 1;
  }
  return {
    averagePositive: positive.average,
    positiveCount: positive.count,
    presentCount,
    zeroCount,
    totalRead: books.length,
  };
}

/** Seule une vraie date calendaire AAAA-MM-JJ est acceptée. */
export function isValidReadingDate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const year = Number(value.slice(0, 4));
  if (year < 1) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function datedBooks(books: ShelfBook[]): ShelfBook[] {
  return books.filter((book) => isValidReadingDate(book.entry.dateLecture));
}

function selectedDatedBooks(books: ShelfBook[], year: StatisticsYear): ShelfBook[] {
  const dated = datedBooks(books);
  if (year === 'all') return dated;
  return dated.filter((book) => Number(book.entry.dateLecture!.slice(0, 4)) === year);
}

function durationStats(books: ShelfBook[]): DurationStats {
  const deltas: number[] = [];
  let invalidStartDates = 0;
  for (const book of books) {
    const start = book.entryDetails?.dateDebut;
    const end = book.entry.dateLecture;
    if (cleanText(start) && !isValidReadingDate(start)) invalidStartDates += 1;
    if (!isValidReadingDate(start) || !isValidReadingDate(end)) continue;
    const delta = (Date.parse(`${end}T00:00:00Z`) - Date.parse(`${start}T00:00:00Z`)) / DAY_MS;
    deltas.push(delta);
  }
  const validDeltas = deltas.filter((delta) => delta >= 0);
  const negativeValues = deltas.filter((delta) => delta < 0);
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
    totalRead: books.length,
  };
}

function temporalStats(books: ShelfBook[], requestedYear: StatisticsYear | undefined) {
  const dated = datedBooks(books);
  const years = [...new Set(dated.map((book) => Number(book.entry.dateLecture!.slice(0, 4))))]
    .sort((a, b) => b - a);
  const selectedYear: StatisticsYear = typeof requestedYear === 'number' && Number.isInteger(requestedYear)
    ? requestedYear
    : 'all';
  const selected = selectedDatedBooks(books, selectedYear);
  const activityMap = new Map<string, TemporalCountValue>();
  const rhythmCounts = Array.from({ length: 12 }, () => 0);

  for (const book of selected) {
    const value = book.entry.dateLecture!;
    const year = Number(value.slice(0, 4));
    const month = Number(value.slice(5, 7));
    const key = value.slice(0, 7);
    const current = activityMap.get(key) ?? {
      key,
      label: `${MONTHS[month - 1]} ${year}`,
      count: 0,
      year,
      month,
    };
    current.count += 1;
    activityMap.set(key, current);
    rhythmCounts[month - 1] += 1;
  }

  const activity = [...activityMap.values()].sort((a, b) => a.key.localeCompare(b.key));
  const rhythm = rhythmCounts.map((count, index) => ({
    key: selectedYear === 'all' ? `month-${index + 1}` : `${selectedYear}-${String(index + 1).padStart(2, '0')}`,
    label: selectedYear === 'all' ? MONTHS[index] : MONTHS_SHORT[index],
    count,
    year: selectedYear === 'all' ? 0 : selectedYear,
    month: index + 1,
  }));

  return {
    validDateCount: dated.length,
    missingOrInvalidDateCount: books.length - dated.length,
    totalRead: books.length,
    years,
    selectedYear,
    selectedCount: selected.length,
    activity,
    rhythm,
  };
}

function sagaStats(books: ShelfBook[]) {
  const groups = new Map<string, ShelfBook[]>();
  for (const book of books) {
    const name = cleanText(book.saga?.name);
    if (!name) continue;
    const group = groups.get(name) ?? [];
    group.push(book);
    groups.set(name, group);
  }
  const entries = [...groups].map(([name, group]) => {
    const total = Math.max(0, parseLeadingInt(group[0]?.saga?.total));
    return { name, count: group.length, total, completed: total > 0 && group.length >= total };
  }).sort((a, b) => Number(b.completed) - Number(a.completed) || b.count - a.count || a.name.localeCompare(b.name, 'fr'));
  return {
    entries,
    booksWithSaga: books.filter((book) => Boolean(cleanText(book.saga?.name))).length,
    totalRead: books.length,
    completed: entries.filter((entry) => entry.completed).length,
    inProgress: entries.filter((entry) => !entry.completed).length,
  };
}

export function isPolarBook(book: ShelfBook): boolean {
  return book.genres.some((genre) => POLAR_GENRE_REGEX.test(cleanText(genre)));
}

function decadeStats(books: ShelfBook[]) {
  const decades = new Map<number, number>();
  let withYear = 0;
  for (const book of books) {
    const year = finiteNumber(book.year);
    if (year === null || !Number.isInteger(year) || year < 1000 || year > 2100) continue;
    withYear += 1;
    const decade = Math.floor(year / 10) * 10;
    decades.set(decade, (decades.get(decade) ?? 0) + 1);
  }
  const counts = [...decades].map(([decade, count]) => ({
    decade,
    key: String(decade),
    label: `${decade}s`,
    count,
  })).sort((a, b) => a.decade - b.decade);
  return { counts, withYear, missingYear: books.length - withYear, totalRead: books.length };
}

function polarStats(books: ShelfBook[]) {
  const polar = books.filter(isPolarBook);
  const others = books.filter((book) => !isPolarBook(book));
  const polarRatings = positiveRatings(polar);
  const otherRatings = positiveRatings(others);
  return {
    totalRead: books.length,
    polarRead: polar.length,
    percentage: books.length ? Math.round((polar.length / books.length) * 100) : 0,
    averagePolarPositive: polarRatings.average,
    averageOtherPositive: otherRatings.average,
    polarRatingCount: polarRatings.count,
    otherRatingCount: otherRatings.count,
    genres: countLabels(polar.flatMap((book) => cleanList(book.genres))),
    ambiances: countLabels(polar.flatMap((book) => cleanText(book.info?.ambiance) ? [cleanText(book.info?.ambiance)] : [])),
    authors: countLabels(polar.flatMap((book) => cleanText(book.author) ? [cleanText(book.author)] : [])),
  };
}

/**
 * Agrège uniquement les ShelfBook fournis. Les dates addedAt/importedAt et les
 * dates des reviews ne participent jamais à l'activité ou au rythme de lecture.
 */
export function computeReadingStats(
  books: ShelfBook[],
  reviews: EvolvingReview[] = [],
  options: ReadingStatsOptions = {},
): ReadingStats {
  const statusCounts = emptyStatusCounts();
  let rediscover = 0;
  for (const book of books) {
    statusCounts[book.entry.status] += 1;
    if (book.entry.rediscover) rediscover += 1;
  }
  const readBooks = books.filter((book) => book.entry.status === 'read');
  const readIds = new Set(readBooks.map((book) => book.id));
  const catalogIds = new Set(books.map((book) => book.id));
  const pages = readBooks.reduce((sum, book) => sum + bookPages(book), 0);
  const withPages = readBooks.filter((book) => bookPages(book) > 0).length;
  const authors = new Set(readBooks.map((book) => cleanText(book.author)).filter(Boolean));
  const authorPresent = readBooks.filter((book) => Boolean(cleanText(book.author))).length;
  const selectedYear = options.year ?? 'all';
  const periodBooks = selectedDatedBooks(readBooks, typeof selectedYear === 'number' && Number.isInteger(selectedYear) ? selectedYear : 'all');
  const formats = collectValues(readBooks, (book) => {
    const format = cleanText(book.entryDetails?.formatLu);
    return [format || 'Non renseigné'];
  });
  const formatPresent = readBooks.filter((book) => Boolean(cleanText(book.entryDetails?.formatLu))).length;
  const prizes = collectValues(readBooks, (book) => {
    const prize = cleanText(book.info?.prixLitteraire);
    return prize && !isExcludedPrize(prize) ? [prize] : [];
  });
  const excludedAucun = readBooks.filter((book) => isExcludedPrize(book.info?.prixLitteraire)).length;
  const conditions = {} as Record<ReadingConditionField, ValueCoverage>;
  for (const field of READING_CONDITION_FIELDS) {
    conditions[field] = collectValues(readBooks, (book) => {
      const value = cleanText(book.entryDetails?.[field]);
      return value ? [value] : [];
    });
  }
  const booleans = {} as ReadingStats['booleans'];
  for (const field of READING_BOOLEAN_FIELDS) {
    const values = readBooks.flatMap((book) => {
      const value = book.entryDetails?.[field];
      return typeof value === 'boolean' ? [value] : [];
    });
    const trueCount = values.filter(Boolean).length;
    booleans[field] = {
      present: values.length,
      true: trueCount,
      false: values.length - trueCount,
      totalRead: readBooks.length,
    };
  }
  const readingLogCount = nonNegativeInteger(options.readingLogCount);
  const commonReads = nonNegativeInteger(options.commonReads);

  return {
    status: { total: books.length, byStatus: statusCounts, rediscover },
    readCount: readBooks.length,
    pages: {
      total: pages,
      withPages,
      totalRead: readBooks.length,
      estimatedMinutes: pages * 1.5,
      estimatedHours: (pages * 1.5) / 60,
    },
    ratings: ratingStats(readBooks),
    reviews: {
      total: reviews.length,
      fiveStars: reviews.filter((review) => review.rating === 5).length,
      linkedToRead: reviews.filter((review) => readIds.has(review.bookId)).length,
      linkedToCatalog: reviews.filter((review) => catalogIds.has(review.bookId)).length,
    },
    authors: {
      distinct: authors.size,
      catalogIdentityCount: authors.size,
      sourceStringCount: nonNegativeInteger(options.sourceAuthorCount),
      present: authorPresent,
      totalRead: readBooks.length,
    },
    genres: collectValues(readBooks, (book) => cleanList(book.genres)),
    publishers: collectValues(readBooks, (book) => {
      const publisher = cleanText(book.publisher ?? book.meta.publisher);
      return publisher ? [publisher] : [];
    }),
    formats: { ...formats, present: formatPresent, missing: readBooks.length - formatPresent },
    sagas: sagaStats(readBooks),
    temporal: temporalStats(readBooks, selectedYear),
    emotions: collectValues(readBooks, (book) => cleanList(book.entryDetails?.emotions)),
    drinks: collectValues(readBooks, (book) => {
      const drink = cleanText(book.entryDetails?.boisson);
      return drink ? [drink] : [];
    }),
    commonReads,
    streak: {
      available: false,
      readingLogCount,
      reason: readingLogCount === 0
        ? 'Série de jours indisponible : le journal de lecture source est vide (0 entrée). Les dates de fin de livre ne sont pas transformées en journal quotidien.'
        : readingLogCount === null
          ? 'Série de jours indisponible : le journal de lecture n’est pas fourni à ce module.'
          : 'Série de jours indisponible : les entrées datées du journal ne sont pas fournies à ce module ; aucune série n’est reconstituée.',
    },
    decades: decadeStats(readBooks),
    themes: collectValues(readBooks, (book) => cleanList(book.info?.themes)),
    discoveredBy: collectValues(readBooks, (book) => {
      const discoveredBy = cleanText(book.entryDetails?.discoveredBy);
      return discoveredBy ? [discoveredBy] : [];
    }),
    polar: polarStats(readBooks),
    prizes: { ...prizes, excludedAucun },
    conditions,
    booleans,
    durations: {
      global: durationStats(readBooks),
      period: durationStats(periodBooks),
    },
  };
}

export function summarizeLocalStatistics(books: ShelfBook[]): LocalStatsSummary {
  const byStatus = emptyStatusCounts();
  let pages = 0;
  let validDates = 0;
  for (const book of books) {
    byStatus[book.entry.status] += 1;
    if (book.entry.status !== 'read') continue;
    pages += bookPages(book);
    if (isValidReadingDate(book.entry.dateLecture)) validDates += 1;
  }
  return { total: books.length, read: byStatus.read, pages, validDates, byStatus };
}

export function createLocalStatisticsView(
  additions: ShelfBook[],
  modifiedSource: ShelfBook[],
  overrideCount: number,
): StatisticsLocalView {
  return {
    additions: additions.map((book) => ({
      id: book.id,
      title: book.title,
      author: book.author,
      status: book.entry.status,
    })),
    additionSummary: summarizeLocalStatistics(additions),
    modifiedSourceCount: modifiedSource.length,
    modifiedSourceReadCount: modifiedSource.filter((book) => book.entry.status === 'read').length,
    overrideCount: Math.max(0, Math.trunc(overrideCount)),
  };
}

function e(value: unknown): string {
  return escapeHtml(value);
}

function numberFormat(value: number, maximumFractionDigits = 0): string {
  return new Intl.NumberFormat('fr-FR', { maximumFractionDigits }).format(value);
}

function coverageHtml(present: number, total: number, detail = ''): string {
  const coverage = total > 0 ? `${e(numberFormat(present))} / ${e(numberFormat(total))}` : '—';
  const empty = total === 0 ? ' (périmètre vide)' : '';
  return `<p class="statistics-coverage">Couverture du champ : <strong>${coverage}</strong>${empty}${detail ? ` — ${e(detail)}` : ''}</p>`;
}

function sourceCoverageHtml(value: number, label: string): string {
  return `<p class="statistics-coverage">${e(label)} : <strong>${e(numberFormat(value))}</strong></p>`;
}

function statCard(value: string | number, label: string): string {
  return `<div class="stat"><b>${e(value)}</b><span>${e(label)}</span></div>`;
}

function cardHtml(title: string, body: string, coverage = '', className = ''): string {
  return `<article class="card statistics-card ${e(className)}"><h3 class="statcard-title">${e(title)}</h3>${coverage}${body}</article>`;
}

function countBars(counts: CountValue[], limit = 8): string {
  if (!counts.length) return '<p class="empty statistics-empty">Aucune valeur renseignée.</p>';
  const maximum = Math.max(1, ...counts.map((item) => item.count));
  const rows = (items: CountValue[]) => items.map((item) => {
    const width = Math.max(2, Math.round((item.count / maximum) * 100));
    return `<div class="emobar"><div class="lbl">${e(item.label)}</div><div class="track" aria-hidden="true"><div style="width:${e(width)}%"></div></div><div class="pct">${e(item.count)}</div></div>`;
  }).join('');
  const visible = counts.slice(0, limit);
  const rest = counts.slice(limit);
  return `${rows(visible)}${rest.length ? `<details class="statistics-more"><summary>Voir les ${e(rest.length)} autres valeurs</summary>${rows(rest)}</details>` : ''}`;
}

function temporalBars(items: TemporalCountValue[], rhythm = false): string {
  if (!items.length || items.every((item) => item.count === 0)) {
    return '<p class="empty statistics-empty">Aucune date de lecture valide pour cette période.</p>';
  }
  const maximum = Math.max(1, ...items.map((item) => item.count));
  return `<div class="barchart statistics-barchart">${items.map((item) => {
    const height = item.count ? Math.max(3, Math.round((item.count / maximum) * 100)) : 0;
    const label = rhythm ? item.label : `${item.label} : ${item.count}`;
    return `<div class="barcol"><span class="statistics-bar-value">${e(item.count || '')}</span><div class="bar" style="height:${e(height)}%" title="${e(label)}"></div><div class="barlabel">${e(item.label)}</div></div>`;
  }).join('')}</div>`;
}

function averageLabel(value: number | null): string {
  return value === null ? '—' : `${numberFormat(value, 2)} ★`;
}

function localStatusLabel(status: ShelfStatus): string {
  const labels: Record<ShelfStatus, string> = {
    read: 'Lu', reading: 'En cours', pal: 'PAL', wishlist: 'Wishlist', abandoned: 'Abandonné',
  };
  return labels[status];
}

function localHtml(local: StatisticsLocalView | undefined): string {
  const additions = local?.additions ?? [];
  const summary = local?.additionSummary ?? summarizeLocalStatistics([]);
  const modifiedCount = local?.modifiedSourceCount ?? 0;
  const modifiedReadCount = local?.modifiedSourceReadCount ?? 0;
  const overrideCount = local?.overrideCount ?? 0;
  const additionItems = additions.length
    ? `<details class="statistics-more"><summary>Voir les ${e(additions.length)} ajout${additions.length > 1 ? 's' : ''} local${additions.length > 1 ? 'aux' : ''}</summary><ul class="statistics-local-books">${additions.map((book) => `<li><strong>${e(book.title)}</strong> — ${e(book.author)} <span class="chip">${e(localStatusLabel(book.status))}</span></li>`).join('')}</ul></details>`
    : '<p>Aucun ajout local dans ce navigateur.</p>';
  return `<section class="statistics-group" aria-labelledby="statistics-local-title">
    <h2 id="statistics-local-title">Données locales, séparées de la source</h2>
    <div class="card statistics-card statistics-local-warning"><strong>Module local à ce navigateur uniquement.</strong> Ces ajouts et modifications ne sont pas synchronisés avec Firebase, Netlify ou un autre appareil. Ils ne modifient ni <code>LIBRARY_SOURCE</code> ni <code>OWNER_SOURCE</code>, et ne sont pas mélangés aux totaux source ci-dessus.</div>
    <div class="grid2">
      ${cardHtml('Ajouts locaux', `<div class="statgrid statistics-mini-stats">${statCard(summary.total, 'Livres ajoutés')}${statCard(summary.read, 'Ajouts lus')}${statCard(numberFormat(summary.pages), 'Pages des ajouts lus')}${statCard(summary.validDates, 'Dates de lecture valides')}</div>${additionItems}`, coverageHtml(summary.validDates, summary.read, 'dates valides parmi les ajouts lus'), 'statistics-local-card')}
      ${cardHtml('Suivis source modifiés localement', `<p><strong>${e(modifiedCount)}</strong> livre(s) source ont un suivi local, dont <strong>${e(modifiedReadCount)}</strong> actuellement marqué(s) comme lu(s). <strong>${e(overrideCount)}</strong> identifiant(s) possède(nt) une surcharge locale.</p><p>Ces changements sont calculés après <code>mergeLibraryBooks()</code>, mais restent présentés ici séparément pour préserver les totaux de la sauvegarde.</p>`, coverageHtml(modifiedReadCount, modifiedCount, 'livres source modifiés actuellement marqués comme lus'), 'statistics-local-card')}
    </div>
  </section>`;
}

/** Rendu partagé par le SSR Astro et le recalcul navigateur. */
export function renderStatisticsHtml(stats: ReadingStats, options: StatisticsRenderOptions = {}): string {
  const statusLabels: Record<ShelfStatus, string> = {
    read: 'Livres lus', reading: 'En cours', pal: 'PAL', wishlist: 'Wishlist', abandoned: 'Abandonnés',
  };
  const selectedYear = stats.temporal.selectedYear;
  const yearOptions = [`<option value="all" ${selectedYear === 'all' ? 'selected' : ''}>Toutes les années</option>`, ...stats.temporal.years.map((year) => `<option value="${e(year)}" ${selectedYear === year ? 'selected' : ''}>${e(year)}</option>`)].join('');
  const periodLabel = selectedYear === 'all' ? 'toutes années confondues' : `année ${selectedYear}`;
  const globalDuration = stats.durations.global;
  const periodDuration = stats.durations.period;

  const globalCards = `<section class="statistics-group" aria-labelledby="statistics-global-title">
    <h2 id="statistics-global-title">Totaux globaux de la sauvegarde fournie</h2>
    <p>Ces totaux ne sont pas filtrés par année. Ils décrivent les livres source passés à ce module ; les données locales sont isolées plus bas.</p>
    <div class="statgrid statistics-statgrid">
      ${statCard(stats.status.total, 'Livres suivis')}
      ${SHELF_STATUSES.map((status) => statCard(stats.status.byStatus[status], statusLabels[status])).join('')}
      ${statCard(stats.status.rediscover, 'À redécouvrir')}
      ${statCard(numberFormat(stats.pages.total), 'Pages lues')}
      ${statCard(averageLabel(stats.ratings.averagePositive), 'Moyenne des notes positives')}
      ${statCard(stats.authors.catalogIdentityCount, 'Identités auteur du catalogue migré')}
      ${stats.authors.sourceStringCount === null ? '' : statCard(stats.authors.sourceStringCount, 'Chaînes auteur brutes source')}
      ${statCard(stats.reviews.total, 'Avis dans les reviews')}
    </div>
    ${coverageHtml(stats.status.total, stats.status.total, 'chaque ShelfBook possède un statut dans le modèle')}
  </section>`;

  const libraryCards = `<section class="statistics-group" aria-labelledby="statistics-library-title">
    <h2 id="statistics-library-title">Livres, notes et catalogue</h2>
    <div class="statistics-card-grid">
      ${cardHtml('Pages et hypothèse de temps', `<p><strong>${e(numberFormat(stats.pages.total))}</strong> pages sur les livres lus.</p><p class="statistics-hypothesis"><strong>Hypothèse, pas une mesure :</strong> pages × 1,5 min = <strong>${e(numberFormat(stats.pages.estimatedMinutes))} min</strong>, soit environ <strong>${e(numberFormat(stats.pages.estimatedHours, 1))} h</strong>. La vitesse réelle de lecture n’est pas enregistrée.</p>`, coverageHtml(stats.pages.withPages, stats.pages.totalRead, 'livres lus avec un nombre de pages positif'))}
      ${cardHtml('Notes positives et reviews', `<p>Moyenne des notes strictement positives : <strong>${e(averageLabel(stats.ratings.averagePositive))}</strong>, calculée sur ${e(stats.ratings.positiveCount)} note(s). Les zéros ne sont pas inclus dans la moyenne.</p><p>${e(stats.reviews.total)} review(s), dont ${e(stats.reviews.fiveStars)} à cinq étoiles ; ${e(stats.reviews.linkedToRead)} sont liée(s) à un livre lu et ${e(stats.reviews.linkedToCatalog)} à un livre du catalogue fourni. Les reviews ne remplacent pas les notes des ShelfBook.</p>`, coverageHtml(stats.ratings.presentCount, stats.ratings.totalRead, `${stats.ratings.zeroCount} zéro(s) présent(s), ${stats.ratings.positiveCount} note(s) positive(s) utilisée(s)`))}
      ${cardHtml('Auteurs — deux périmètres documentés', `<p><strong>Catalogue migré : ${e(stats.authors.catalogIdentityCount)}</strong> identité(s) parmi les livres lus, calculée(s) depuis les noms portés par les ShelfBook et résolus via authorsById, après nettoyage des espaces sans fusion de casse. Les authorId absents de cet objet ne sont pas reconstitués.</p>${stats.authors.sourceStringCount === null ? '<p>Le nombre de chaînes brutes source n’est pas fourni à ce module ; aucun second périmètre n’est inventé.</p>' : `<p><strong>Sauvegarde brute : ${e(stats.authors.sourceStringCount)}</strong> chaîne(s) auteur, valeur reprise d’<code>OWNER_SOURCE.uniqueAuthorsRead</code> via <code>sourceAuthorCount</code>.</p><p class="statistics-harmonization"><strong>Note d’harmonisation :</strong> l’ancien export et le catalogue migré ne segmentent pas les identités de la même façon. L’écart (${e(stats.authors.sourceStringCount)} − ${e(stats.authors.catalogIdentityCount)} = ${e(stats.authors.sourceStringCount - stats.authors.catalogIdentityCount)}) est affiché sans fusion, correction ou choix silencieux. Les agrégats par auteur de cette page utilisent le périmètre migré.</p>`}`, coverageHtml(stats.authors.present, stats.authors.totalRead, stats.authors.sourceStringCount === null ? 'livres lus avec un nom d’auteur dans le catalogue migré' : `${stats.authors.catalogIdentityCount} identités migrées et ${stats.authors.sourceStringCount} chaînes brutes source, périmètres non interchangeables`))}
      ${cardHtml('Genres', countBars(stats.genres.counts), coverageHtml(stats.genres.present, stats.genres.total, `${stats.genres.assignments} affectation(s), un livre pouvant avoir plusieurs genres`))}
      ${cardHtml('Maisons d’édition', countBars(stats.publishers.counts), coverageHtml(stats.publishers.present, stats.publishers.total, `${stats.publishers.assignments} affectation(s) ; les éditeurs absents ne sont pas inventés`))}
      ${cardHtml('Formats déclarés', `${countBars(stats.formats.counts)}<p><strong>Non renseigné est conservé</strong> : aucun format Papier n’est déduit de l’origine ou d’une valeur absente.</p>`, coverageHtml(stats.formats.present, stats.formats.total, `${stats.formats.missing} livre(s) lu(s) sans formatLu, regroupés sous « Non renseigné »`))}
      ${cardHtml('Sagas', `<p><strong>${e(stats.sagas.entries.length)}</strong> saga(s) avec au moins un tome lu : ${e(stats.sagas.completed)} terminée(s) selon le total déclaré, ${e(stats.sagas.inProgress)} en cours ou sans total permettant de conclure.</p>${countBars(stats.sagas.entries.map((entry) => ({ key: entry.name, label: `${entry.name} — ${entry.count}/${entry.total || '?'} tome(s)${entry.completed ? ' · terminée' : ''}`, count: entry.count })), 10)}`, coverageHtml(stats.sagas.booksWithSaga, stats.sagas.totalRead, 'livres lus rattachés à une saga'))}
    </div>
  </section>`;

  const temporalCards = `<section class="statistics-group statistics-temporal" aria-labelledby="statistics-temporal-title" data-statistics-temporal-sections>
    <h2 id="statistics-temporal-title">Sections datées — ${e(periodLabel)}</h2>
    <div class="statistics-year-control"><label for="statistics-year">Année pour l’activité, le rythme et les durées</label><select id="statistics-year" data-statistics-year>${yearOptions}</select><p>Seules les valeurs <code>dateLecture</code> calendaires valides sont utilisées : ${e(stats.temporal.validDateCount)} date(s) sur ${e(stats.temporal.totalRead)} livres lus. <code>addedAt</code>, <code>importedAt</code> et les dates des reviews sont exclus. Période sélectionnée : <strong>${e(stats.temporal.selectedCount)}</strong> lecture(s).</p></div>
    <div class="statistics-card-grid">
      ${cardHtml('Activité par mois de fin de lecture', temporalBars(stats.temporal.activity), coverageHtml(stats.temporal.selectedCount, stats.temporal.totalRead, `${stats.temporal.missingOrInvalidDateCount} livre(s) lu(s) sans dateLecture valide, jamais remplacés par addedAt`))}
      ${cardHtml(selectedYear === 'all' ? 'Rythme par mois calendaire, toutes années confondues' : `Rythme mois par mois — ${selectedYear}`, temporalBars(stats.temporal.rhythm, true), coverageHtml(stats.temporal.rhythm.reduce((sum, month) => sum + month.count, 0), stats.temporal.totalRead, `somme des douze mois pour ${periodLabel}`))}
      ${cardHtml('Durées dateDebut → dateLecture', `<p>Période : <strong>${e(periodDuration.pairs)}</strong> paire(s) de dates valides, moyenne des durées non négatives <strong>${e(periodDuration.averageValidDays === null ? '—' : `${numberFormat(periodDuration.averageValidDays, 2)} jour(s)`)}</strong>, ${e(periodDuration.sameDay)} lecture(s) le jour même.</p><p class="statistics-warning"><strong>${e(globalDuration.negative)}</strong> durée(s) négative(s) dans les données globales ${globalDuration.negativeValues.length ? `(${e(globalDuration.negativeValues.join(', '))} jour(s))` : ''} : fin antérieure au début. Elles sont signalées sans correction et exclues de la moyenne des durées valides. ${e(globalDuration.invalidStartDates)} dateDebut invalide(s).</p>`, coverageHtml(globalDuration.pairs, globalDuration.totalRead, `couverture globale ; période : ${periodDuration.pairs}/${periodDuration.totalRead} lectures datées, ${periodDuration.valid} durée(s) non négative(s)`))}
    </div>
  </section>`;

  const readingLifeCards = `<section class="statistics-group" aria-labelledby="statistics-life-title">
    <h2 id="statistics-life-title">Ressenti et contexte de lecture</h2>
    <div class="statistics-card-grid">
      ${cardHtml('Émotions', countBars(stats.emotions.counts), coverageHtml(stats.emotions.present, stats.emotions.total, `${stats.emotions.assignments} émotion(s) affectée(s)`))}
      ${cardHtml('Boissons', countBars(stats.drinks.counts), coverageHtml(stats.drinks.present, stats.drinks.total, `${stats.drinks.assignments} boisson(s) renseignée(s)`))}
      ${cardHtml('Lectures communes', stats.commonReads === null ? '<p>Information non fournie par la source.</p>' : `<p><strong>${e(stats.commonReads)}</strong> lecture(s) commune(s) dans <code>LIBRARY_SOURCE</code>. Aucun historique local n’est inventé pour compléter ce compteur. Les indicateurs <code>enLC</code> des fiches sont présentés séparément dans les conditions et ne reconstituent pas des lectures communes.</p>`, stats.commonReads === null ? '' : sourceCoverageHtml(stats.commonReads, 'Compteur LIBRARY_SOURCE, non déduit des livres'))}
      ${cardHtml('Série de jours de lecture', `<p class="statistics-warning"><strong>Indisponible.</strong> ${e(stats.streak.reason)}</p>`, stats.streak.readingLogCount === null ? '' : sourceCoverageHtml(stats.streak.readingLogCount, 'Entrées du journal source ; aucun streak calculé'))}
      ${cardHtml('Décennies de publication', countBars(stats.decades.counts), coverageHtml(stats.decades.withYear, stats.decades.totalRead, `${stats.decades.missingYear} livre(s) sans année de publication valide`))}
      ${cardHtml('Thèmes', countBars(stats.themes.counts, 12), coverageHtml(stats.themes.present, stats.themes.total, `${stats.themes.assignments} thème(s) affecté(s)`))}
      ${cardHtml('Découvertes — discoveredBy', `${countBars(stats.discoveredBy.counts)}<p>Ce champ est agrégé uniquement lorsqu’une valeur <code>entryDetails.discoveredBy</code> est présente ; aucune découverte absente n’est déduite.</p>`, coverageHtml(stats.discoveredBy.present, stats.discoveredBy.total, `${stats.discoveredBy.assignments} valeur(s) discoveredBy renseignée(s)`))}
      ${cardHtml('Prix littéraires', `${countBars(stats.prizes.counts)}<p>Les valeurs commençant par « aucun », sans tenir compte de la casse ou des accents, sont exclues des prix (${e(stats.prizes.excludedAucun)} occurrence(s)).</p>`, coverageHtml(stats.prizes.present, stats.prizes.total, `${stats.prizes.assignments} prix renseigné(s) hors valeurs commençant par « aucun »`))}
      ${cardHtml('Rayon polar', `<p><strong>${e(stats.polar.polarRead)} / ${e(stats.polar.totalRead)}</strong> livres lus (${e(stats.polar.percentage)} %) ont un genre thriller, policier, polar ou suspense.</p><p>Note positive moyenne : polar <strong>${e(averageLabel(stats.polar.averagePolarPositive))}</strong> (${e(stats.polar.polarRatingCount)} notes), autres <strong>${e(averageLabel(stats.polar.averageOtherPositive))}</strong> (${e(stats.polar.otherRatingCount)} notes).</p><h4>Sous-genres</h4>${countBars(stats.polar.genres, 5)}<h4>Ambiance du livre</h4>${countBars(stats.polar.ambiances, 5)}<h4>Auteurs</h4>${countBars(stats.polar.authors, 5)}`, coverageHtml(stats.polar.polarRead, stats.polar.totalRead, 'lecture(s) identifiée(s) comme polar par les genres, sans déduction depuis addedAt'))}
    </div>
  </section>`;

  const conditionCards = READING_CONDITION_FIELDS.map((field) => {
    const condition = stats.conditions[field];
    return cardHtml(CONDITION_LABELS[field], countBars(condition.counts), coverageHtml(condition.present, condition.total, `${condition.assignments} valeur(s) renseignée(s)`));
  }).join('');
  const booleanCards = READING_BOOLEAN_FIELDS.map((field) => {
    const value = stats.booleans[field];
    return cardHtml(BOOLEAN_LABELS[field], `<p><strong>${e(value.true)}</strong> vrai(s), <strong>${e(value.false)}</strong> faux.</p><p>Les booléens faux restent des valeurs renseignées et ne sont pas comptés comme vrai.</p>`, coverageHtml(value.present, value.totalRead, `${value.true} vrai(s) parmi ${value.present} champ(s) booléen(s) présent(s)`));
  }).join('');
  const conditionsHtml = `<section class="statistics-group" aria-labelledby="statistics-conditions-title">
    <h2 id="statistics-conditions-title">Conditions de lecture déclarées</h2>
    <p>Ces cartes utilisent <code>entryDetails</code>. L’ambiance de lecture est distincte de l’ambiance éditoriale du livre.</p>
    <div class="statistics-card-grid">${conditionCards}${booleanCards}</div>
  </section>`;

  return `<div class="statistics-content">${globalCards}${libraryCards}${temporalCards}${readingLifeCards}${conditionsHtml}${localHtml(options.local)}</div>`;
}
