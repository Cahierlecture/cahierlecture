import type { ReadingSaga } from '../generated/reading-meta';
import {
  mergeLibraryBooks,
  parseLeadingFloat,
  parseLeadingInt,
  type EvolvingBook,
  type LibraryOverrides,
  type ShelfBook,
  type ShelfStatus,
} from './library-model';

export interface PublisherGroup {
  name: string;
  books: ShelfBook[];
}

export interface SagaBookStatus {
  book: EvolvingBook;
  status?: ShelfStatus;
}

export interface SagaGroup {
  name: string;
  saga: ReadingSaga;
  books: SagaBookStatus[];
  /** Null when the source does not declare a usable total: nothing is inferred. */
  totalDeclared: number | null;
  readCount: number;
  progress: number | null;
  missingFromCatalog: number | null;
}

export function selectResumeReading(books: ShelfBook[]): ShelfBook[] {
  return books.filter((book) => book.entry.status === 'reading');
}

export function selectNextPal(books: ShelfBook[]): ShelfBook | undefined {
  return books
    .filter((book) => book.entry.status === 'pal')
    .sort((a, b) => (a.entry.palRank ?? 9999) - (b.entry.palRank ?? 9999) || (a.entry.addedAt ?? 0) - (b.entry.addedAt ?? 0))[0];
}

export function publisherForBook(book: ShelfBook): string {
  const editionIndex = book.entry.editionIndex;
  const edition = typeof editionIndex === 'number' && Number.isInteger(editionIndex)
    ? book.readingDetails?.editions?.[editionIndex]
    : undefined;
  const editionPublisher = edition?.editor?.trim();
  return editionPublisher || book.publisher?.trim() || 'Maison d’édition non renseignée';
}

export function groupPublisherBooks(books: ShelfBook[], query = ''): PublisherGroup[] {
  const groups = new Map<string, ShelfBook[]>();
  for (const book of books.filter((candidate) => candidate.entry.status === 'read')) {
    const name = publisherForBook(book);
    const entries = groups.get(name) ?? [];
    entries.push(book);
    groups.set(name, entries);
  }
  const normalizedQuery = query.trim().toLocaleLowerCase('fr');
  return [...groups.entries()]
    .filter(([name]) => !normalizedQuery || name.toLocaleLowerCase('fr').includes(normalizedQuery))
    .map(([name, entries]) => ({
      name,
      books: entries.sort((a, b) => a.title.localeCompare(b.title, 'fr')),
    }))
    .sort((a, b) => b.books.length - a.books.length || a.name.localeCompare(b.name, 'fr'));
}

export function sagaForBook(book: EvolvingBook): ReadingSaga | undefined {
  const detailed = book.readingDetails?.saga;
  if (detailed?.name) return detailed;
  if (!book.saga?.name) return undefined;
  return {
    name: book.saga.name,
    ...(book.saga.tome ? { tome: book.saga.tome } : {}),
    ...(book.saga.total ? { total: book.saga.total } : {}),
  };
}

export function groupSagaBooks(books: EvolvingBook[], overrides: LibraryOverrides = {}): SagaGroup[] {
  const mergedById = new Map(mergeLibraryBooks(books, overrides).map((book) => [book.id, book]));
  const groups = new Map<string, { saga: ReadingSaga; books: SagaBookStatus[] }>();
  for (const book of books) {
    const saga = sagaForBook(book);
    if (!saga?.name || (saga.type && saga.type !== 'tome')) continue;
    const group = groups.get(saga.name) ?? { saga, books: [] };
    group.books.push({ book, status: mergedById.get(book.id)?.entry.status });
    groups.set(saga.name, group);
  }
  return [...groups.entries()].map(([name, group]) => {
    const books = group.books.sort((a, b) => parseLeadingFloat(a.book.readingDetails?.saga?.tome ?? a.book.saga?.tome) - parseLeadingFloat(b.book.readingDetails?.saga?.tome ?? b.book.saga?.tome));
    const parsedTotal = parseLeadingInt(group.saga.total);
    const totalDeclared = parsedTotal > 0 ? parsedTotal : null;
    const readCount = new Set(books
      .filter((entry) => entry.status === 'read')
      .map((entry) => {
        const tome = parseLeadingFloat(entry.book.readingDetails?.saga?.tome ?? entry.book.saga?.tome);
        return tome > 0 ? `tome:${tome}` : `id:${entry.book.id}`;
      })).size;
    return {
      name,
      saga: group.saga,
      books,
      totalDeclared,
      readCount,
      progress: totalDeclared === null ? null : Math.max(0, Math.min(100, Math.round(readCount / totalDeclared * 100))),
      missingFromCatalog: totalDeclared === null ? null : Math.max(0, totalDeclared - books.length),
    };
  }).sort((a, b) => a.name.localeCompare(b.name, 'fr'));
}

export function pauseDays(book: ShelfBook, now = Date.now()): number {
  const lastUpdate = book.entry.lastProgressUpdate ?? book.entry.addedAt ?? 0;
  return lastUpdate ? Math.max(0, Math.floor((now - lastUpdate) / 86_400_000)) : 0;
}
