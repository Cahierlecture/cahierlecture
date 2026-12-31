import type { AuthorEntry, BookEntry, ReviewEntry } from './content';
import { authorUrl, bookUrl, reviewUrl } from './content';

export interface LegacyRedirect {
  from: string;
  to: string;
}

/**
 * Les fragments ne sont jamais envoyés au serveur. Cette table est donc
 * consommée par le petit script de compatibility dans BaseLayout.
 * Seuls les contenus publics sont inclus ; les brouillons n'y apparaissent pas.
 */
export function buildLegacyRedirects(
  books: BookEntry[],
  reviews: ReviewEntry[],
  authors: AuthorEntry[],
): LegacyRedirect[] {
  const redirects = new Map<string, string>();
  const add = (from: string, to: string) => {
    if (!from || !to) return;
    const existing = redirects.get(from);
    if (existing) {
      if (existing !== to) throw new Error(`Redirection legacy conflictuelle pour ${from}`);
      return;
    }
    redirects.set(from, to);
  };

  for (const book of books) {
    // L'identifiant métier est conservé lors de la migration. Les alias de
    // slug restent gérés séparément par les redirections de chemins.
    add(`#book-${book.data.legacyId ?? book.data.id}`, bookUrl(book.data.slug));
    if (book.data.legacyId && book.data.legacyId !== book.data.id) {
      add(`#book-${book.data.id}`, bookUrl(book.data.slug));
    }
  }
  for (const review of reviews) {
    if (review.data.draft) continue;
    add(`#review-${review.data.legacyId ?? review.data.id}`, reviewUrl(review.data.slug));
    if (review.data.legacyId && review.data.legacyId !== review.data.id) {
      add(`#review-${review.data.id}`, reviewUrl(review.data.slug));
    }
  }
  for (const author of authors) {
    add(`#profile-${author.data.legacyId ?? author.data.id}`, authorUrl(author.data.slug));
    if (author.data.legacyId && author.data.legacyId !== author.data.id) {
      add(`#profile-${author.data.id}`, authorUrl(author.data.slug));
    }
    add(`#autoauthor-${encodeURIComponent(author.data.name)}`, authorUrl(author.data.slug));
    add(`#autoauthor-${author.data.name}`, authorUrl(author.data.slug));
  }

  return [...redirects].map(([from, to]) => ({ from, to }));
}
