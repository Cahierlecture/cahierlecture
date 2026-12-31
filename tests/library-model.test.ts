import { describe, expect, it } from 'vitest';
import {
  computeLibraryCounts,
  defaultEntry,
  mergeLibraryBooks,
  type EvolvingBook,
} from '../src/utils/library-model';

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

describe('mergeLibraryBooks', () => {
  it('ne conserve que les livres statiques de la bibliothèque (inOwnerLibrary)', () => {
    const inside = makeBook({ meta: { inOwnerLibrary: true } });
    const outside = makeBook({ meta: { inOwnerLibrary: false } });
    const withoutMeta = makeBook();
    delete (withoutMeta as Partial<EvolvingBook>).meta;

    const result = mergeLibraryBooks([inside, outside, withoutMeta]);

    expect(result.map((book) => book.id)).toEqual([inside.id]);
  });

  it('retourne un tableau vide quand aucun livre n’est dans la bibliothèque', () => {
    expect(mergeLibraryBooks([])).toEqual([]);
    expect(mergeLibraryBooks([makeBook({ meta: { inOwnerLibrary: false } })])).toEqual([]);
  });

  it('construit une entrée de suivi à partir des seules métadonnées statiques', () => {
    const book = makeBook({
      status: 'read',
      meta: {
        inOwnerLibrary: true,
        status: 'pal',
        addedAt: 1_700_000_000_000,
        progress: 40,
        currentPage: 123,
        myRating: 4,
        palRank: 2,
        rediscover: true,
        dateLecture: '2024-01-15',
      },
      entryDetails: { formatLu: 'Papier', origine: 'Cadeau' },
    });

    const [shelfBook] = mergeLibraryBooks([book]);

    expect(shelfBook.entry.status).toBe('pal');
    expect(shelfBook.entry.addedAt).toBe(1_700_000_000_000);
    expect(shelfBook.entry.progress).toBe(40);
    expect(shelfBook.entry.currentPage).toBe(123);
    expect(shelfBook.entry.myRating).toBe(4);
    expect(shelfBook.entry.palRank).toBe(2);
    expect(shelfBook.entry.rediscover).toBe(true);
    expect(shelfBook.entry.dateLecture).toBe('2024-01-15');
    expect(shelfBook.entry.formatLu).toBe('Papier');
    expect(shelfBook.entry.origine).toBe('Cadeau');
  });

  it('ne modifie ni le tableau ni les livres sources', () => {
    const book = makeBook({ meta: { inOwnerLibrary: true, status: 'read' } });
    const books = [book];
    const snapshot = JSON.stringify(books);

    const result = mergeLibraryBooks(books);

    expect(JSON.stringify(books)).toBe(snapshot);
    expect(result[0]).not.toBe(book);
    expect((book as Partial<{ entry: unknown }>).entry).toBeUndefined();
  });

  it('copie en profondeur les détails d’entrée statiques', () => {
    const book = makeBook({
      meta: { inOwnerLibrary: true },
      entryDetails: { triggers: ['Synthetic trigger'] },
    });

    const [shelfBook] = mergeLibraryBooks([book]);
    shelfBook.entry.triggers?.push('Autre trigger synthétique');

    expect(book.entryDetails?.triggers).toEqual(['Synthetic trigger']);
  });
});

describe('defaultEntry', () => {
  it('utilise le statut des métadonnées puis celui du livre puis « wishlist »', () => {
    expect(defaultEntry(makeBook({ status: 'read', meta: { inOwnerLibrary: true, status: 'pal' } })).status).toBe('pal');
    expect(defaultEntry(makeBook({ status: 'read', meta: { inOwnerLibrary: true, status: 'inconnu' } })).status).toBe('read');
    expect(defaultEntry(makeBook({ status: 'inconnu', meta: { inOwnerLibrary: true } })).status).toBe('wishlist');
  });

  it('borde la progression entre 0 et 100 et gère les valeurs invalides', () => {
    expect(defaultEntry(makeBook({ meta: { inOwnerLibrary: true, progress: 150 } })).progress).toBe(100);
    expect(defaultEntry(makeBook({ meta: { inOwnerLibrary: true, progress: -5 } })).progress).toBe(0);
    expect(defaultEntry(makeBook({ meta: { inOwnerLibrary: true, progress: Number.NaN } })).progress).toBe(0);
    expect(defaultEntry(makeBook({ meta: { inOwnerLibrary: true } })).progress).toBe(0);
  });

  it('convertit rediscover en booléen', () => {
    expect(defaultEntry(makeBook({ meta: { inOwnerLibrary: true, rediscover: true } })).rediscover).toBe(true);
    expect(defaultEntry(makeBook({ meta: { inOwnerLibrary: true } })).rediscover).toBe(false);
  });
});

describe('computeLibraryCounts', () => {
  it('compte chaque étagère, les redécouvertes et les polars lus', () => {
    const books = mergeLibraryBooks([
      makeBook({ meta: { inOwnerLibrary: true, status: 'read' }, genres: ['Thriller'] }),
      makeBook({ meta: { inOwnerLibrary: true, status: 'read', rediscover: true }, genres: ['Fantasy'] }),
      makeBook({ meta: { inOwnerLibrary: true, status: 'reading' } }),
      makeBook({ meta: { inOwnerLibrary: true, status: 'pal' } }),
      makeBook({ meta: { inOwnerLibrary: true, status: 'wishlist' } }),
      makeBook({ meta: { inOwnerLibrary: true, status: 'abandoned' } }),
      makeBook({ meta: { inOwnerLibrary: false, status: 'read' } }),
    ]);

    expect(computeLibraryCounts(books)).toEqual({
      total: 6,
      read: 2,
      reading: 1,
      pal: 1,
      wishlist: 1,
      abandoned: 1,
      rediscover: 1,
      polarRead: 1,
    });
  });
});
