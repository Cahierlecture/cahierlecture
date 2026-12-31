import { getCollection } from 'astro:content';
import { LIBRARY_META } from '../generated/library-meta';
import { siteConfig } from '../site';
import { publishedReviews, sortReviews, type AuthorEntry, type BookEntry, type PageEntry, type ReviewEntry } from './content';

export async function getContentMaps() {
  const [authors, rawBooks, allReviews, pages] = await Promise.all([
    getCollection('authors') as Promise<AuthorEntry[]>,
    getCollection('books') as Promise<BookEntry[]>,
    getCollection('reviews') as Promise<ReviewEntry[]>,
    getCollection('pages') as Promise<PageEntry[]>,
  ]);
  // Les maisons d’édition existent dans la sauvegarde brute mais pas dans le
  // frontmatter migré. On les fusionne à la lecture, sans réécrire les textes.
  const books = rawBooks.map((book) => {
    const publisher = book.data.publisher ?? LIBRARY_META[book.data.id]?.publisher;
    return publisher && publisher !== book.data.publisher
      ? { ...book, data: { ...book.data, publisher } }
      : book;
  });
  if (!siteConfig.demoMode) {
    const demoEntry = [...authors, ...books, ...allReviews, ...pages]
      .find((entry) => entry.data.demo);
    if (demoEntry) throw new Error(`Contenu de démonstration dans un build de production : ${demoEntry.id}`);
  }
  const reviews = sortReviews(publishedReviews(allReviews));

  const authorsById = new Map(authors.map((author) => [author.data.id, author]));
  const booksById = new Map(books.map((book) => [book.data.id, book]));
  const reviewsByBookId = new Map<string, typeof reviews>();
  for (const review of reviews) {
    const entries = reviewsByBookId.get(review.data.bookId) ?? [];
    entries.push(review);
    reviewsByBookId.set(review.data.bookId, entries);
  }

  return {
    authors,
    books,
    reviews,
    pages,
    authorsById,
    booksById,
    reviewsByBookId,
    authorForBook: (bookId: string) => {
      const book = booksById.get(bookId);
      return book ? authorsById.get(book.data.authorId) : undefined;
    },
  };
}

export function byTitle<T extends { data: { title: string } }>(entries: T[]): T[] {
  return [...entries].sort((a, b) => a.data.title.localeCompare(b.data.title, 'fr'));
}

export function paginate<T>(entries: T[], page: number, pageSize = 12) {
  const totalPages = Math.max(1, Math.ceil(entries.length / pageSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  return {
    currentPage,
    totalPages,
    items: entries.slice((currentPage - 1) * pageSize, currentPage * pageSize),
  };
}
