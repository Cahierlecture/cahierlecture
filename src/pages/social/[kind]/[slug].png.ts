import type { APIRoute } from 'astro';
import { getContentMaps } from '../../../utils/collections';
import {
  createBadgeSocialSvg,
  createBookSocialSvg,
  createEditorialSocialSvg,
  renderSocialPng,
} from '../../../utils/social-image';
import type { EditorialSocialSubject, SocialFormat } from '../../../utils/social-paths';

interface SocialProps {
  bookId?: string;
  subject?: EditorialSocialSubject;
  format?: SocialFormat;
}

const subjects: EditorialSocialSubject[] = ['carte-noire', 'rituel', 'duo', 'mois-inde'];
const formats: SocialFormat[] = ['square', 'story'];

export async function getStaticPaths() {
  const { books, reviewsByBookId } = await getContentMaps();
  const paths = [];
  for (const book of books) {
    // OPTIMISATION : ne générer les visuels sociaux que pour les livres
    // qui ont une chronique (pertinents pour le partage). Les autres books
    // n'ont pas besoin d'images pré-générées.
    const hasReview = (reviewsByBookId.get(book.data.id)?.length ?? 0) > 0;
    if (!hasReview && !book.data.recommendationBadge && !book.data.autoEdited) continue;

    for (const format of formats) {
      paths.push({ params: { kind: format, slug: book.data.slug }, props: { bookId: book.data.id } satisfies SocialProps });
    }
    if (book.data.recommendationBadge) {
      paths.push({ params: { kind: 'badge', slug: book.data.slug }, props: { bookId: book.data.id } satisfies SocialProps });
    }
  }
  for (const subject of subjects) {
    for (const format of formats) {
      paths.push({
        params: { kind: 'editorial', slug: `${subject}-${format}` },
        props: { subject, format } satisfies SocialProps,
      });
    }
  }
  return paths;
}

export const prerender = true;

export const GET: APIRoute = async (context) => {
  const { bookId, subject, format } = context.props as SocialProps;
  const kind = context.params.kind;
  const maps = await getContentMaps();
  const siteHost = new URL(context.site ?? context.url.origin).host;
  let svg: string | null = null;

  if (kind === 'editorial' && subject && format) {
    svg = await createEditorialSocialSvg({
      subject,
      format,
      siteHost,
      books: maps.books,
      reviews: maps.reviews,
      authorsById: maps.authorsById,
      booksById: maps.booksById,
    });
  } else {
    const book = maps.books.find((candidate) => candidate.data.id === bookId);
    if (!book) return new Response('Visuel introuvable', { status: 404 });
    const author = maps.authorsById.get(book.data.authorId);
    if (kind === 'badge') {
      svg = await createBadgeSocialSvg({ book, author, siteHost });
    } else if (kind === 'square' || kind === 'story') {
      svg = await createBookSocialSvg({
        book,
        author,
        review: maps.reviews.find((review) => review.data.bookId === book.data.id),
        format: kind,
        siteHost,
      });
    }
  }

  if (!svg) return new Response('Visuel introuvable', { status: 404 });
  const png = await renderSocialPng(svg);
  const body = new ArrayBuffer(png.byteLength);
  new Uint8Array(body).set(png);
  return new Response(body, {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=3600',
      'X-Content-Type-Options': 'nosniff',
    },
  });
};
