import type { BookEntry, ReviewEntry } from './content';
import { normalizeSearch } from './search';

export const libraryFilters = [
  { id: 'tous', label: 'Tous mes livres' },
  { id: 'avis', label: 'Mes avis' },
  { id: 'maisons', label: 'Par maison d’édition' },
  { id: 'sagas', label: 'Par saga' },
  { id: 'coups-de-coeur', label: 'Mes coups de cœur' },
  { id: 'polar', label: 'Polar' },
  { id: 'ambiance-sombre', label: 'Ambiance sombre' },
] as const;

export type LibraryFilterId = (typeof libraryFilters)[number]['id'];
export type LibraryFilterCounts = Record<LibraryFilterId, number>;
export type ReviewsByBookId = Map<string, ReviewEntry[]>;

export function isLibraryFilter(value: string | undefined): value is LibraryFilterId {
  return libraryFilters.some((filter) => filter.id === value);
}

export function libraryFilterLabel(filter: LibraryFilterId): string {
  return libraryFilters.find((entry) => entry.id === filter)?.label ?? 'Bibliothèque';
}

export function filterLibraryBooks(
  books: BookEntry[],
  reviewsByBookId: ReviewsByBookId,
  filter: LibraryFilterId,
): BookEntry[] {
  switch (filter) {
    case 'avis':
      return books.filter((book) => (reviewsByBookId.get(book.data.id)?.length ?? 0) > 0);
    case 'maisons':
      return books.filter((book) => Boolean(book.data.publisher));
    case 'sagas':
      return books.filter((book) => Boolean(book.data.saga?.name));
    case 'coups-de-coeur':
      return books.filter((book) => book.data.featured);
    case 'polar':
      return books.filter((book) => book.data.genres.some((genre) => normalizeSearch(genre) === 'polar'));
    case 'ambiance-sombre':
      return books.filter((book) => book.data.ambience === 'sombre');
    case 'tous':
      return [...books];
  }
}

export function libraryFilterCounts(
  books: BookEntry[],
  reviewsByBookId: ReviewsByBookId,
): LibraryFilterCounts {
  return Object.fromEntries(
    libraryFilters.map((filter) => [filter.id, filterLibraryBooks(books, reviewsByBookId, filter.id).length]),
  ) as LibraryFilterCounts;
}

export function libraryFilterPath(filter: LibraryFilterId, page = 1): string {
  const base = filter === 'tous' ? '/bibliotheque' : `/bibliotheque/${filter}`;
  return page <= 1 ? base : `${base}/page/${page}`;
}

export interface LibraryBookGroup {
  label: string;
  books: BookEntry[];
}

export function groupLibraryBooks(
  books: BookEntry[],
  filter: LibraryFilterId,
): LibraryBookGroup[] {
  if (filter !== 'maisons' && filter !== 'sagas') return [{ label: '', books }];
  const groups = new Map<string, BookEntry[]>();
  for (const book of books) {
    const label = filter === 'maisons'
      ? book.data.publisher || 'Maison non renseignée'
      : book.data.saga?.name || 'Saga non renseignée';
    const entries = groups.get(label) ?? [];
    entries.push(book);
    groups.set(label, entries);
  }
  return [...groups.entries()]
    .map(([label, entries]) => ({ label, books: entries }))
    .sort((a, b) => a.label.localeCompare(b.label, 'fr'));
}
