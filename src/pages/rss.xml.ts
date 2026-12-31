import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getContentMaps } from '../utils/collections';
import { reviewTitle } from '../utils/content';
import { toDate } from '../utils/dates';
import { excerpt, plainText } from '../utils/text';
import { siteConfig } from '../site';

export const GET: APIRoute = async (context) => {
  const { reviews, booksById } = await getContentMaps();
  const site = context.site ?? new URL('https://cahierlecture.netlify.app');

  return rss({
    title: siteConfig.name,
    description: siteConfig.description,
    site,
    items: reviews.map((review) => {
      const book = booksById.get(review.data.bookId);
      const pubDate = toDate(review.data.publishedAt);
      return {
        title: reviewTitle(review, book),
        link: `/avis/${review.data.slug}`,
        description: excerpt(plainText(review.body), 500),
        categories: book?.data.genres ?? [],
        ...(pubDate ? { pubDate } : {}),
      };
    }),
    customData: '<language>fr-FR</language>',
  });
};
