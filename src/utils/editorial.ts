import type { BookEntry } from './content';
import { normalizeSearch } from './search';

const hasGenre = (book: BookEntry, genres: string[]) => {
  const expected = genres.map(normalizeSearch);
  return book.data.genres.some((genre) => expected.includes(normalizeSearch(genre)));
};

const polar = (book: BookEntry) => hasGenre(book, ['polar', 'thriller']);
const contemporain = (book: BookEntry) => hasGenre(book, ['roman contemporain', 'contemporain', 'feel-good']);

export function selectBlackCardBooks(books: BookEntry[]): BookEntry[] {
  const candidates = books.filter(polar);
  return [...candidates.filter((book) => book.data.featured), ...candidates.filter((book) => !book.data.featured)].slice(0, 2);
}

export function selectDuoBooks(books: BookEntry[]): BookEntry[] {
  const polarBook = books.find((book) => book.data.featured && polar(book)) ?? books.find(polar);
  const contemporaryBook = books.find((book) => book.data.featured && contemporain(book) && book.data.id !== polarBook?.data.id)
    ?? books.find((book) => contemporain(book) && book.data.id !== polarBook?.data.id);
  return [polarBook, contemporaryBook].filter((book): book is BookEntry => Boolean(book));
}

export function selectIndieBook(books: BookEntry[]): BookEntry | undefined {
  const candidates = books.filter((book) => book.data.autoEdited);
  return candidates.find((book) => book.data.featured) ?? candidates[0];
}
