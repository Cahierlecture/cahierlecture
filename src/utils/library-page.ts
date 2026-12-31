import { byTitle, getContentMaps, paginate } from './collections';
import {
  filterLibraryBooks,
  libraryFilterCounts,
  libraryFilterLabel,
  type LibraryFilterId,
} from './library-filters';

export async function getLibraryPage(filter: LibraryFilterId, pageNumber = 1, pageSize = 12) {
  const maps = await getContentMaps();
  const filteredBooks = byTitle(filterLibraryBooks(maps.books, maps.reviewsByBookId, filter));
  const page = paginate(filteredBooks, pageNumber, pageSize);
  return {
    ...maps,
    allBooks: maps.books,
    books: page.items,
    page,
    totalItems: filteredBooks.length,
    activeFilter: filter,
    filterLabel: libraryFilterLabel(filter),
    counts: libraryFilterCounts(maps.books, maps.reviewsByBookId),
  };
}

export type LibraryPageData = Awaited<ReturnType<typeof getLibraryPage>>;
