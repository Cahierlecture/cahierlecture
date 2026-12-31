import { describe, expect, it } from 'vitest';
import { defaultEntry, type EvolvingBook, type ShelfBook } from '../src/utils/library-model';
import {
  bookFicheHref,
  groupPublisherBooks,
  groupSagaBooks,
  pauseDays,
  publisherForBook,
  sagaForBook,
  selectNextPal,
  selectResumeReading,
} from '../src/utils/reading-selectors';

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

function makeShelfBook(overrides: Partial<EvolvingBook> = {}): ShelfBook {
  const book = makeBook(overrides);
  return { ...book, entry: defaultEntry(book) };
}

const NOW = new Date('2025-06-15T12:00:00Z').getTime();
const DAY_MS = 86_400_000;

describe('bookFicheHref (sélecteurs)', () => {
  it('construit le lien de consultation encodé', () => {
    expect(bookFicheHref(makeBook({ slug: 'livre synthétique' }))).toBe('/livres/livre%20synth%C3%A9tique');
  });
});

describe('selectResumeReading', () => {
  it('ne conserve que les lectures en cours', () => {
    const reading = makeShelfBook({ meta: { inOwnerLibrary: true, status: 'reading' } });
    const read = makeShelfBook({ meta: { inOwnerLibrary: true, status: 'read' } });
    const pal = makeShelfBook({ meta: { inOwnerLibrary: true, status: 'pal' } });

    expect(selectResumeReading([reading, read, pal]).map((book) => book.id)).toEqual([reading.id]);
  });
});

describe('selectNextPal', () => {
  it('choisit le rang PAL le plus petit', () => {
    const rank2 = makeShelfBook({ meta: { inOwnerLibrary: true, status: 'pal', palRank: 2, addedAt: 100 } });
    const rank1 = makeShelfBook({ meta: { inOwnerLibrary: true, status: 'pal', palRank: 1, addedAt: 200 } });
    const unranked = makeShelfBook({ meta: { inOwnerLibrary: true, status: 'pal', addedAt: 50 } });

    expect(selectNextPal([rank2, rank1, unranked])?.id).toBe(rank1.id);
  });

  it('départage les rangs égaux par date d’ajout puis ignore les non-PAL', () => {
    const older = makeShelfBook({ meta: { inOwnerLibrary: true, status: 'pal', palRank: 1, addedAt: 100 } });
    const newer = makeShelfBook({ meta: { inOwnerLibrary: true, status: 'pal', palRank: 1, addedAt: 200 } });
    const read = makeShelfBook({ meta: { inOwnerLibrary: true, status: 'read', palRank: 0 } });

    expect(selectNextPal([newer, older, read])?.id).toBe(older.id);
    expect(selectNextPal([read])).toBeUndefined();
    expect(selectNextPal([])).toBeUndefined();
  });
});

describe('publisherForBook', () => {
  it('privilégie l’éditeur de l’édition indexée, nettoyé', () => {
    const book = makeShelfBook({
      entryDetails: { editionIndex: 0 },
      readingDetails: { editions: [{ label: 'Édition synthétique A', editor: '  Éditions Synthétiques  ', pages: '300 pages' }] },
    });
    expect(publisherForBook(book)).toBe('Éditions Synthétiques');
  });

  it('revient à l’éditeur du livre si l’index est invalide ou l’éditeur vide', () => {
    const outOfBounds = makeShelfBook({
      publisher: 'Maison Fictive',
      entryDetails: { editionIndex: 5 },
      readingDetails: { editions: [{ label: 'Édition synthétique A', editor: 'Éditions Synthétiques', pages: '300 pages' }] },
    });
    expect(publisherForBook(outOfBounds)).toBe('Maison Fictive');

    const nonInteger = makeShelfBook({
      publisher: 'Maison Fictive',
      entryDetails: { editionIndex: 1.5 },
      readingDetails: { editions: [{ label: 'A', editor: 'Éditions Synthétiques', pages: '1' }, { label: 'B', editor: 'Autre', pages: '2' }] },
    });
    expect(publisherForBook(nonInteger)).toBe('Maison Fictive');

    const blankEditor = makeShelfBook({
      publisher: '  Maison Fictive  ',
      entryDetails: { editionIndex: 0 },
      readingDetails: { editions: [{ label: 'A', editor: '   ', pages: '1' }] },
    });
    expect(publisherForBook(blankEditor)).toBe('Maison Fictive');
  });

  it('signale l’éditeur non renseigné sans en inventer', () => {
    expect(publisherForBook(makeShelfBook())).toBe('Maison d’édition non renseignée');
  });
});

describe('groupPublisherBooks', () => {
  const books = [
    makeShelfBook({ title: 'Livre fictif B', publisher: 'Éditions Alpha', meta: { inOwnerLibrary: true, status: 'read' } }),
    makeShelfBook({ title: 'Livre fictif A', publisher: 'Éditions Alpha', meta: { inOwnerLibrary: true, status: 'read' } }),
    makeShelfBook({ title: 'Livre fictif C', publisher: 'Éditions Beta', meta: { inOwnerLibrary: true, status: 'read' } }),
    makeShelfBook({ title: 'Livre fictif D', meta: { inOwnerLibrary: true, status: 'read' } }),
    makeShelfBook({ title: 'Livre fictif E', publisher: 'Éditions Alpha', meta: { inOwnerLibrary: true, status: 'reading' } }),
    makeShelfBook({ title: 'Livre fictif F', publisher: 'Éditions Beta', meta: { inOwnerLibrary: true, status: 'pal' } }),
  ];

  it('groupe seulement les livres lus, triés par volume puis nom', () => {
    const groups = groupPublisherBooks(books);

    expect(groups.map((group) => group.name)).toEqual([
      'Éditions Alpha',
      'Éditions Beta',
      'Maison d’édition non renseignée',
    ]);
    expect(groups[0].books.map((book) => book.title)).toEqual(['Livre fictif A', 'Livre fictif B']);
    expect(groups[1].books).toHaveLength(1);
    expect(groups[2].books).toHaveLength(1);
  });

  it('filtre les groupes par requête insensible à la casse', () => {
    expect(groupPublisherBooks(books, 'alpha').map((group) => group.name)).toEqual(['Éditions Alpha']);
    expect(groupPublisherBooks(books, 'BETA').map((group) => group.name)).toEqual(['Éditions Beta']);
    expect(groupPublisherBooks(books, '   ')).toHaveLength(3);
    expect(groupPublisherBooks(books, 'introuvable')).toEqual([]);
  });
});

describe('sagaForBook', () => {
  it('privilégie la saga détaillée puis la saga simple', () => {
    const detailed = makeBook({
      saga: { name: 'Saga Simple' },
      readingDetails: { saga: { name: 'Saga Détaillée', tome: '1', total: '4' } },
    });
    expect(sagaForBook(detailed)).toEqual({ name: 'Saga Détaillée', tome: '1', total: '4' });

    const simple = makeBook({ saga: { name: 'Saga Simple', tome: '2', total: '5' }, readingDetails: { saga: {} } });
    expect(sagaForBook(simple)).toEqual({ name: 'Saga Simple', tome: '2', total: '5' });
  });

  it('omet les champs vides et retourne undefined sans saga', () => {
    expect(sagaForBook(makeBook({ saga: { name: 'Saga Simple' } }))).toEqual({ name: 'Saga Simple' });
    expect(sagaForBook(makeBook({ saga: { name: 'Saga Simple', tome: '' } }))).toEqual({ name: 'Saga Simple' });
    expect(sagaForBook(makeBook())).toBeUndefined();
  });
});

describe('groupSagaBooks', () => {
  const books = [
    makeBook({ saga: { name: 'Saga Synthétique', tome: '1', total: '3' }, meta: { inOwnerLibrary: true, status: 'read' } }),
    makeBook({ saga: { name: 'Saga Synthétique', tome: '2', total: '3' }, meta: { inOwnerLibrary: true, status: 'read' } }),
    makeBook({ saga: { name: 'Saga Synthétique', tome: '3', total: '3' }, meta: { inOwnerLibrary: false } }),
    makeBook({ saga: { name: 'Saga Inconnue', tome: '1' }, meta: { inOwnerLibrary: true, status: 'read' } }),
    makeBook({ readingDetails: { saga: { name: 'Saga Hors-Série', type: 'hors-serie' } } }),
    makeBook({ saga: { name: 'Saga Doublon', tome: '1', total: '2' }, meta: { inOwnerLibrary: true, status: 'read' } }),
    makeBook({ saga: { name: 'Saga Doublon', tome: '1', total: '2' }, meta: { inOwnerLibrary: true, status: 'read' } }),
    makeBook({ saga: { name: 'Saga Tri', tome: '10' }, meta: { inOwnerLibrary: true, status: 'read' } }),
    makeBook({ saga: { name: 'Saga Tri', tome: '2' }, meta: { inOwnerLibrary: true, status: 'read' } }),
  ];

  it('groupe par saga, exclut les hors-série et trie les groupes par nom', () => {
    const groups = groupSagaBooks(books);

    expect(groups.map((group) => group.name)).toEqual([
      'Saga Doublon',
      'Saga Inconnue',
      'Saga Synthétique',
      'Saga Tri',
    ]);
    expect(groups.some((group) => group.name === 'Saga Hors-Série')).toBe(false);
  });

  it('calcule total déclaré, lus distincts, progression et manquants', () => {
    const groups = groupSagaBooks(books);
    const synthetique = groups.find((group) => group.name === 'Saga Synthétique');
    const inconnue = groups.find((group) => group.name === 'Saga Inconnue');
    const doublon = groups.find((group) => group.name === 'Saga Doublon');

    expect(synthetique).toMatchObject({ totalDeclared: 3, readCount: 2, progress: 67, missingFromCatalog: 0 });
    expect(synthetique?.books.map((entry) => entry.book.saga?.tome)).toEqual(['1', '2', '3']);
    expect(synthetique?.books.map((entry) => entry.status)).toEqual(['read', 'read', undefined]);

    // Aucun total exploitable : rien n’est inféré.
    expect(inconnue).toMatchObject({ totalDeclared: null, readCount: 1, progress: null, missingFromCatalog: null });

    // Deux livres lus du même tome ne comptent qu’une fois.
    expect(doublon).toMatchObject({ totalDeclared: 2, readCount: 1, progress: 50, missingFromCatalog: 0 });
  });

  it('trie les tomes numériquement et ne déduit rien sans total', () => {
    const tri = groupSagaBooks(books).find((group) => group.name === 'Saga Tri');

    expect(tri?.books.map((entry) => entry.book.saga?.tome)).toEqual(['2', '10']);
    expect(tri).toMatchObject({ totalDeclared: null, progress: null, missingFromCatalog: null, readCount: 2 });
  });
});

describe('pauseDays', () => {
  it('calcule les jours depuis la dernière progression ou l’ajout', () => {
    const byProgress = makeShelfBook({ meta: { inOwnerLibrary: true, lastProgressUpdate: NOW - 3 * DAY_MS, addedAt: NOW - 10 * DAY_MS } });
    expect(pauseDays(byProgress, NOW)).toBe(3);

    const byAdded = makeShelfBook({ meta: { inOwnerLibrary: true, addedAt: NOW - 5 * DAY_MS } });
    expect(pauseDays(byAdded, NOW)).toBe(5);

    const partial = makeShelfBook({ meta: { inOwnerLibrary: true, lastProgressUpdate: NOW - 1.5 * DAY_MS } });
    expect(pauseDays(partial, NOW)).toBe(1);
  });

  it('borne à zéro les dates futures ou absentes', () => {
    const future = makeShelfBook({ meta: { inOwnerLibrary: true, lastProgressUpdate: NOW + DAY_MS } });
    expect(pauseDays(future, NOW)).toBe(0);

    expect(pauseDays(makeShelfBook(), NOW)).toBe(0);
  });
});
