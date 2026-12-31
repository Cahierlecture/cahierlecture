import type { CollectionEntry } from 'astro:content';
import type { Author, Book, EditorialPage, Review } from '../schemas/content';
import { timestamp } from './dates';

// Astro 7.5.4 élargit actuellement les schémas importés à `unknown` dans ses types générés.
// Les données restent validées par Zod au chargement ; ces types leur redonnent leur contrat exact.
type TypedEntry<C extends 'authors' | 'books' | 'reviews' | 'pages', T> =
  Omit<CollectionEntry<C>, 'data'> & { data: T };

export type ReviewEntry = TypedEntry<'reviews', Review>;
export type BookEntry = TypedEntry<'books', Book>;
export type AuthorEntry = TypedEntry<'authors', Author>;
export type PageEntry = TypedEntry<'pages', EditorialPage>;

export function publishedReviews(reviews: ReviewEntry[]): ReviewEntry[] {
  return reviews.filter((review) => !review.data.draft);
}

export function sortReviews(reviews: ReviewEntry[]): ReviewEntry[] {
  return [...reviews].sort((a, b) => {
    const dateDifference = timestamp(b.data.publishedAt) - timestamp(a.data.publishedAt);
    if (dateDifference) return dateDifference;
    // Les migrations conservent un ordre chronologique croissant dans `order`.
    // Pour l’affichage « plus récents d’abord », on l’inverse ; les avis sans
    // ordre restent à la fin et aucune date n’est déduite de cette position.
    const orderDifference = (b.data.order ?? -1) - (a.data.order ?? -1);
    if (orderDifference) return orderDifference;
    return a.id.localeCompare(b.id, 'fr');
  });
}

export function reviewTitle(review: ReviewEntry, book?: BookEntry): string {
  return review.data.title || book?.data.title || 'Avis de lecture';
}

export function bookUrl(slug: string): string {
  return `/livres/${slug}`;
}

export function reviewUrl(slug: string): string {
  return `/avis/${slug}`;
}

export function authorUrl(slug: string): string {
  return `/auteurs/${slug}`;
}

// --- Éditeurs (maisons d'édition) ---

/** Génère un slug URL-safe à partir d'un nom d'éditeur. */
export function publisherSlug(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80);
}

export function publisherUrl(slug: string): string {
  return `/editeurs/${slug}`;
}

/**
 * Clé de regroupement normalisée pour les éditeurs.
 * Évite les doublons dus à la casse ou aux accents
 * (ex. "Les Presses de la Cité" et "Les presses de la cité" → même clé).
 */
export function publisherKey(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
