import { describe, expect, it } from 'vitest';
import type { BookEntry, ReviewEntry } from '../src/utils/content';
import { selectDuoBooks, selectIndieBook, selectRitualReviews } from '../src/utils/editorial';
import {
  firstMondayOfMonth,
  getEditorialPeriod,
  rotateForPeriod,
} from '../src/utils/editorial-period';

// Toutes les fixtures sont synthétiques et les dates sont explicitement fixées.
function makeBook(id: string, genres: string[], options: { featured?: boolean; autoEdited?: boolean } = {}): BookEntry {
  return {
    data: {
      id,
      title: id,
      slug: id,
      authorId: 'synthetic-author',
      genres,
      featured: options.featured ?? false,
      autoEdited: options.autoEdited ?? false,
      aliases: [],
      mergedIds: [],
    },
  } as unknown as BookEntry;
}

function makeReview(id: string): ReviewEntry {
  return { data: { id, bookId: id, slug: id, title: id, draft: false } } as unknown as ReviewEntry;
}

describe('calendrier éditorial au premier lundi', () => {
  it('calcule le premier lundi et conserve la période précédente avant ce jour', () => {
    expect(firstMondayOfMonth(2026, 11).toISOString().slice(0, 10)).toBe('2026-12-07');
    expect(getEditorialPeriod(new Date('2026-12-06T23:59:59Z'))).toEqual({ key: '2026-11', label: 'novembre 2026' });
    expect(getEditorialPeriod(new Date('2026-12-07T00:00:00Z'))).toEqual({ key: '2026-12', label: 'décembre 2026' });
  });

  it('gère le changement d’année sans utiliser la date du jour', () => {
    expect(getEditorialPeriod(new Date('2027-01-03T23:59:59Z')).key).toBe('2026-12');
    expect(getEditorialPeriod(new Date('2027-01-04T00:00:00Z')).key).toBe('2027-01');
  });

  it('produit une rotation reproductible, sans perte ni doublon', () => {
    const items = ['a', 'b', 'c', 'd', 'e', 'f'];
    const december = rotateForPeriod(items, '2026-12', 3);
    expect(rotateForPeriod(items, '2026-12', 3)).toEqual(december);
    expect(december).toHaveLength(items.length);
    expect(new Set(december).size).toBe(items.length);
    expect(rotateForPeriod(items, '2027-01', 3)).not.toEqual(december);
    expect(() => rotateForPeriod(items, 'date-invalide')).toThrow(/Période/);
  });
});

describe('sélections mensuelles déterministes', () => {
  it('fait tourner trois chroniques sans en inventer', () => {
    const reviews = ['r1', 'r2', 'r3', 'r4', 'r5', 'r6'].map(makeReview);
    const december = selectRitualReviews(reviews, '2026-12');
    const january = selectRitualReviews(reviews, '2027-01');
    expect(december).toHaveLength(3);
    expect(january).toHaveLength(3);
    expect(december.map((review) => review.data.id)).not.toEqual(january.map((review) => review.data.id));
    expect(selectRitualReviews(reviews)).toEqual(reviews.slice(0, 3));
  });

  it('fait tourner le duo tout en gardant un polar et un contemporain distincts', () => {
    const books = [
      makeBook('polar-1', ['Thriller']),
      makeBook('polar-2', ['Polar']),
      makeBook('contemporain-1', ['Roman contemporain']),
      makeBook('contemporain-2', ['Feel-good']),
    ];
    const december = selectDuoBooks(books, '2026-12');
    const january = selectDuoBooks(books, '2027-01');
    expect(december).toHaveLength(2);
    expect(january).toHaveLength(2);
    expect(december[0].data.id).not.toBe(december[1].data.id);
    expect(december.map((book) => book.data.id)).not.toEqual(january.map((book) => book.data.id));
    expect(selectDuoBooks(books, '2026-12')).toEqual(december);
  });

  it('fait tourner le Mois de l’Indé et conserve l’ancienne priorité sans période', () => {
    const books = [
      makeBook('indie-1', ['Thriller'], { autoEdited: true }),
      makeBook('indie-2', ['Roman contemporain'], { autoEdited: true, featured: true }),
      makeBook('indie-3', ['Polar'], { autoEdited: true }),
      makeBook('hors-selection', ['Thriller']),
    ];
    expect(selectIndieBook(books)?.data.id).toBe('indie-2');
    expect(selectIndieBook(books, '2026-12')?.data.id).not.toBe(selectIndieBook(books, '2027-01')?.data.id);
    expect(selectIndieBook(books, '2026-12')?.data.id).toBe(selectIndieBook(books, '2026-12')?.data.id);
  });
});
