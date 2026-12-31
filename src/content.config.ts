import { defineCollection } from 'astro/content/config';
import { glob } from 'astro/loaders';
import {
  authorSchema,
  bookSchema,
  pageSchema,
  reviewSchema,
  selectionSchema,
} from './schemas/content';

const authors = defineCollection({
  loader: glob({ pattern: '**/*.{md,json}', base: './src/content/authors' }),
  schema: authorSchema,
});

const books = defineCollection({
  loader: glob({ pattern: '**/*.{md,json}', base: './src/content/books' }),
  schema: bookSchema,
});

const reviews = defineCollection({
  loader: glob({ pattern: '**/*.{md,json}', base: './src/content/reviews' }),
  schema: reviewSchema,
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.{md,json}', base: './src/content/pages' }),
  schema: pageSchema,
});

const selections = defineCollection({
  loader: glob({ pattern: '**/*.{md,json}', base: './src/content/selections' }),
  schema: selectionSchema,
});

export const collections = { authors, books, reviews, pages, selections };
