import { describe, expect, it } from 'vitest';
import type { EvolvingBook } from '../src/utils/library-model';
import {
  genreMatchKind,
  matchesLength,
  normalizeRecommendationText,
  recommendBooks,
  type DiscoverPreferences,
} from '../src/utils/recommendations';

// Fixtures entièrement synthétiques : aucun titre, nom, identifiant ou slug réel.
let counter = 0;
function makeBook(overrides: Partial<EvolvingBook> = {}): EvolvingBook {
  counter += 1;
  const n = counter;
  const { meta, ...rest } = overrides;
  return {
    id: `synthetic-book-${n}`,
    title: `Livre synthétique ${n}`,
    slug: `livre-synthetique-${n}`,
    author: `Autrice fictive ${n}`,
    summary: 'Résumé purement synthétique pour tests unitaires.',
    genres: ['Fantasy'],
    status: 'wishlist',
    featured: false,
    ...rest,
    meta: { inOwnerLibrary: true, ...(meta ?? {}) },
  };
}

describe('normalizeRecommendationText', () => {
  it('normalise accents, casse et ponctuation', () => {
    expect(normalizeRecommendationText('  Hiver & Âme! ')).toBe('hiver ame');
    expect(normalizeRecommendationText('Science-Fiction')).toBe('science fiction');
  });
});

describe('genreMatchKind', () => {
  it('distingue correspondance directe, famille et absence de correspondance', () => {
    expect(genreMatchKind(['Fantasy'], 'Fantasy')).toBe('direct');
    expect(genreMatchKind(['fantasy'], 'Fantasy')).toBe('direct');
    expect(genreMatchKind(['Fantastique'], 'Fantasy')).toBe('family');
    expect(genreMatchKind(['Feel-good'], 'Romance')).toBe('family');
    expect(genreMatchKind(['Horreur'], 'Fantasy')).toBeUndefined();
    expect(genreMatchKind([], 'Fantasy')).toBeUndefined();
  });

  it('ne confond pas « Roman » et « Romance »', () => {
    expect(genreMatchKind(['Roman'], 'Romance')).toBeUndefined();
  });
});

describe('matchesLength', () => {
  it('accepte tout sans filtre de longueur', () => {
    expect(matchesLength(undefined, '')).toBe(true);
    expect(matchesLength(300, '')).toBe(true);
  });

  it('applique les bornes court / moyen / long', () => {
    expect(matchesLength(undefined, 'court')).toBe(false);
    expect(matchesLength(0, 'court')).toBe(false);
    expect(matchesLength(249, 'court')).toBe(true);
    expect(matchesLength(250, 'court')).toBe(false);
    expect(matchesLength(249, 'moyen')).toBe(false);
    expect(matchesLength(250, 'moyen')).toBe(true);
    expect(matchesLength(450, 'moyen')).toBe(true);
    expect(matchesLength(451, 'moyen')).toBe(false);
    expect(matchesLength(450, 'long')).toBe(false);
    expect(matchesLength(451, 'long')).toBe(true);
  });
});

describe('recommendBooks', () => {
  // Bibliothèque lue : un livre « Fantasy » avec le thème « Amitié ».
  const readBook = makeBook({
    id: 'synthetic-read-1',
    title: 'Livre synthèse lu',
    genres: ['Fantasy'],
    info: { themes: ['Amitié'] },
    meta: { inOwnerLibrary: true, status: 'read' },
  });
  const candDirect = makeBook({
    id: 'synthetic-cand-direct',
    title: 'Livre candidat direct',
    genres: ['Fantasy'],
    pages: 300,
    info: { themes: ['amitié'] },
    meta: { inOwnerLibrary: false },
  });
  const candFamily = makeBook({
    id: 'synthetic-cand-family',
    title: 'Livre candidat famille',
    genres: ['Fantastique'],
    pages: 300,
    meta: { inOwnerLibrary: false },
  });
  const candHorror = makeBook({
    id: 'synthetic-cand-horror',
    title: 'Livre candidat horreur',
    genres: ['Horreur'],
    pages: 300,
    meta: { inOwnerLibrary: false },
  });
  const candNoPages = makeBook({
    id: 'synthetic-cand-nopages',
    title: 'Livre candidat sans pages',
    genres: ['Fantasy'],
    meta: { inOwnerLibrary: false },
  });
  const allBooks = [readBook, candDirect, candFamily, candHorror, candNoPages];

  const preferences: DiscoverPreferences = { genres: ['Fantasy'], length: 'moyen' };

  it('exclut la bibliothèque et filtre les genres en mémoire', () => {
    const result = recommendBooks(allBooks, preferences);
    const ids = result.map((recommendation) => recommendation.book.id);

    expect(ids).toEqual(['synthetic-cand-direct', 'synthetic-cand-family', 'synthetic-cand-nopages']);
    expect(ids).not.toContain('synthetic-read-1');
    expect(ids).not.toContain('synthetic-cand-horror');
  });

  it('score les correspondences directes, familles, longueur, genres et thèmes', () => {
    const result = recommendBooks(allBooks, preferences);
    const [direct, family, noPages] = result;

    expect(direct.book.id).toBe('synthetic-cand-direct');
    expect(direct.score).toBe(80);
    expect(direct.directGenre).toBe(true);
    expect(direct.reasons).toEqual([
      'Genre choisi : Fantasy',
      'Longueur demandée (300 pages)',
      'Proche des genres de tes lectures',
      'Thèmes déjà présents dans tes lectures',
    ]);

    expect(family.book.id).toBe('synthetic-cand-family');
    expect(family.score).toBe(55);
    expect(family.directGenre).toBe(false);
    expect(family.reasons).toContain('Famille de genre proche : Fantasy');

    expect(noPages.book.id).toBe('synthetic-cand-nopages');
    expect(noPages.score).toBe(55);
    expect(noPages.directGenre).toBe(true);
    expect(noPages.reasons).toContain('Longueur non renseignée');
  });

  it('applique la limite demandée', () => {
    expect(recommendBooks(allBooks, preferences, 2).map((r) => r.book.id)).toEqual([
      'synthetic-cand-direct',
      'synthetic-cand-family',
    ]);
    expect(recommendBooks(allBooks, preferences, 0)).toEqual([]);
  });

  it('sans préférence, propose tout le hors-bibliothèque avec un repli honnête', () => {
    const result = recommendBooks(allBooks, { genres: [], length: '' });

    expect(result).toHaveLength(4);
    expect(result[0].book.id).toBe('synthetic-cand-direct');
    expect(result[0].score).toBe(10);
    const last = result[result.length - 1];
    expect(last.book.id).toBe('synthetic-cand-horror');
    expect(last.score).toBe(0);
    expect(last.reasons).toEqual(['À découvrir sans affinité suffisamment documentée']);
    expect(result.map((r) => r.book.id)).not.toContain('synthetic-read-1');
  });

  it('ignore les genres de préférence inconnus du référentiel', () => {
    const result = recommendBooks(allBooks, { genres: ['Genre totalement inconnu'], length: '' });
    expect(result).toHaveLength(4);
  });

  it('plafonne le score à 100 et les raisons à 4', () => {
    const readMax = makeBook({
      id: 'synthetic-read-max',
      genres: ['Fantasy', 'Horreur', 'Poésie'],
      info: { themes: ['theme-un', 'theme-deux', 'theme-trois'] },
      meta: { inOwnerLibrary: true, status: 'read' },
    });
    const candMax = makeBook({
      id: 'synthetic-cand-max',
      title: 'Livre candidat maximal',
      genres: ['Fantasy', 'Horreur', 'Poésie'],
      pages: 300,
      info: { themes: ['theme-un', 'theme-deux', 'theme-trois'] },
      meta: { inOwnerLibrary: false },
    });

    const result = recommendBooks([readMax, candMax], { genres: ['Fantasy'], length: 'moyen' });

    expect(result).toHaveLength(1);
    expect(result[0].score).toBe(100);
    expect(result[0].reasons).toHaveLength(4);
    expect(result[0].directGenre).toBe(true);
  });
});
