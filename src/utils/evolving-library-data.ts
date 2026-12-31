import {
  LIBRARY_META,
  LIBRARY_REVIEW_META,
  LIBRARY_SOURCE,
} from '../generated/library-meta';
import { READING_BOOK_DETAILS, READING_ENTRY_DETAILS } from '../generated/reading-meta';
import type { AuthorEntry, BookEntry, ReviewEntry } from './content';
import type {
  EvolvingBook,
  EvolvingLibraryProps,
  EvolvingReview,
  ShelfFilter,
} from './library-model';

interface EvolvingContentMaps {
  books: BookEntry[];
  reviews: ReviewEntry[];
  authorsById: Map<string, AuthorEntry>;
}

export function getEvolvingBookData(
  book: BookEntry,
  authorsById: Map<string, AuthorEntry>,
): EvolvingBook {
  // Métadonnées générées (sauvegarde d'origine) — peuvent être absentes pour
  // les livres ajoutés via le CMS : dans ce cas on part de valeurs par défaut.
  const generatedMeta = LIBRARY_META[book.data.id];
  const reading = book.data.reading;
  const author = authorsById.get(book.data.authorId);

  // Fusion : les champs saisis dans la fiche livre (via CMS) priment sur les
  // métadonnées générées. Ainsi, mettre à jour sa progression via le formulaire
  // met à jour l'affichage partout (étagères, stats, carnet).
  const meta = {
    inOwnerLibrary: reading?.inOwnerLibrary ?? generatedMeta?.inOwnerLibrary ?? true,
    addedAt: generatedMeta?.addedAt ?? Date.now(),
    catalogAddedAt: generatedMeta?.catalogAddedAt,
    dateLecture: reading?.dateLecture ?? generatedMeta?.dateLecture,
    progress: reading?.progress ?? generatedMeta?.progress,
    currentPage: reading?.currentPage ?? generatedMeta?.currentPage,
    myRating: reading?.myRating ?? generatedMeta?.myRating,
    palRank: generatedMeta?.palRank,
    lastProgressUpdate: generatedMeta?.lastProgressUpdate,
    rediscover: reading?.rediscover ?? generatedMeta?.rediscover,
    pages: generatedMeta?.pages,
    publisher: generatedMeta?.publisher,
    status: book.data.status,
  };

  return {
    id: book.data.id,
    title: book.data.title,
    slug: book.data.slug,
    author: author?.data.name ?? 'Autrice ou auteur non renseigné·e',
    cover: book.data.cover,
    summary: book.data.summary,
    genres: book.data.genres,
    pages: meta.pages,
    year: book.data.year,
    publisher: book.data.publisher ?? meta.publisher,
    saga: book.data.saga,
    status: book.data.status,
    featured: book.data.featured,
    info: READING_BOOK_DETAILS[book.data.id]?.info,
    entryDetails: {
      ...READING_ENTRY_DETAILS[book.data.id],
      dateDebut: reading?.dateDebut ?? READING_ENTRY_DETAILS[book.data.id]?.dateDebut,
    },
    readingDetails: READING_BOOK_DETAILS[book.data.id],
    meta,
  };
}

export function getEvolvingLibraryData(
  maps: EvolvingContentMaps,
  instanceId: string,
  defaultTab: ShelfFilter = 'read',
): EvolvingLibraryProps {
  const books: EvolvingBook[] = maps.books.map((book) => getEvolvingBookData(book, maps.authorsById));

  const reviews: EvolvingReview[] = maps.reviews.map((review) => {
    const meta = LIBRARY_REVIEW_META[review.data.id];
    return {
      id: review.data.id,
      bookId: review.data.bookId,
      rating: meta?.rating ?? review.data.rating,
      order: meta?.order ?? review.data.order,
      createdAt: meta?.createdAt,
    };
  });

  // Les livres/avis ajoutés via le CMS s'ajoutent aux métadonnées d'origine :
  // on ne bloque plus si le catalogue a grandi depuis la sauvegarde générée.

  return {
    instanceId,
    defaultTab,
    books,
    reviews,
    source: {
      ...LIBRARY_SOURCE,
      catalogBooks: books.length,
      reviews: reviews.length,
    },
  };
}
