import type { APIRoute } from 'astro';
import { getContentMaps } from '../utils/collections';
import { buildLegacyRedirects } from '../utils/legacy-redirects';

export const GET: APIRoute = async () => {
  const { books, reviews, authors } = await getContentMaps();
  return new Response(JSON.stringify(buildLegacyRedirects(books, reviews, authors)), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
