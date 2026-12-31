import type { APIRoute } from 'astro';
import { getContentMaps } from '../utils/collections';
import { authorUrl, bookUrl, reviewTitle, reviewUrl } from '../utils/content';
import { normalizeSearch, tokenize } from '../utils/search';
import type { SearchItem, SearchItemType } from '../utils/search-index';
import { excerpt, plainText } from '../utils/text';

function years(...values: Array<string | number | null | undefined>): number[] {
  return [...new Set(values.map((value) => Number(String(value ?? '').slice(0, 4))).filter((value) => Number.isInteger(value) && value > 1000))];
}

function item(
  type: SearchItemType,
  id: string,
  title: string,
  subtitle: string,
  description: string,
  url: string,
  genres: string[],
  searchText: string,
  extra: Partial<SearchItem> = {},
): SearchItem {
  return {
    id,
    type,
    title,
    subtitle,
    description,
    url,
    genres,
    years: [],
    format: 'inconnu',
    saga: false,
    adaptation: false,
    gift: false,
    servicePress: false,
    normalizedText: normalizeSearch(searchText),
    terms: tokenize(`${title} ${subtitle} ${genres.join(' ')}`),
    ...extra,
  };
}

export const GET: APIRoute = async () => {
  const { books, authors, reviews, authorsById, booksById, reviewsByBookId } = await getContentMaps();
  const items: SearchItem[] = [];

  for (const book of books) {
    const author = authorsById.get(book.data.authorId);
    const review = reviewsByBookId.get(book.data.id)?.[0];
    items.push(item(
      'livres',
      book.data.id,
      book.data.title,
      author?.data.name ?? '',
      excerpt(book.data.summary || review?.body),
      bookUrl(book.data.slug),
      book.data.genres,
      [book.data.title, author?.data.name, author?.data.nameAliases.join(' '), book.data.genres.join(' '), book.data.summary].join(' '),
      {
        rating: review?.data.rating,
        years: years(book.data.year, review?.data.readAt, review?.data.publishedAt),
        publishedAt: review?.data.publishedAt,
        readAt: review?.data.readAt,
        order: review?.data.order,
        format: review?.data.format ?? 'inconnu',
        saga: book.data.saga !== undefined || review?.data.saga === true,
        adaptation: book.data.adaptation || review?.data.adaptation === true,
        gift: review?.data.gift === true,
        servicePress: review?.data.servicePress === true,
      },
    ));
  }

  for (const review of reviews) {
    const book = booksById.get(review.data.bookId);
    const author = book ? authorsById.get(book.data.authorId) : undefined;
    const title = reviewTitle(review, book);
    items.push(item(
      'avis',
      review.data.id,
      title,
      [book?.data.title, author?.data.name].filter(Boolean).join(' — '),
      excerpt(review.body),
      reviewUrl(review.data.slug),
      book?.data.genres ?? [],
      [title, book?.data.title, author?.data.name, author?.data.nameAliases.join(' '), book?.data.genres.join(' '), plainText(review.body)].join(' '),
      {
        rating: review.data.rating,
        years: years(book?.data.year, review.data.readAt, review.data.publishedAt),
        publishedAt: review.data.publishedAt,
        readAt: review.data.readAt,
        order: review.data.order,
        format: review.data.format,
        saga: review.data.saga || book?.data.saga !== undefined,
        adaptation: review.data.adaptation || book?.data.adaptation === true,
        gift: review.data.gift,
        servicePress: review.data.servicePress,
      },
    ));
  }

  for (const author of authors) {
    const authorBooks = books.filter((book) => book.data.authorId === author.data.id);
    const genres = [...new Set(authorBooks.flatMap((book) => book.data.genres))];
    items.push(item(
      'auteurs',
      author.data.id,
      author.data.name,
      `${authorBooks.length} livre${authorBooks.length > 1 ? 's' : ''}`,
      excerpt(author.data.bio),
      authorUrl(author.data.slug),
      genres,
      [author.data.name, author.data.nameAliases.join(' '), author.data.bio, genres.join(' ')].join(' '),
    ));
  }

  return new Response(JSON.stringify(items), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
