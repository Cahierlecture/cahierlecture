import { describe, expect, it } from 'vitest';
import { defaultEntry, type EvolvingBook, type ShelfBook } from '../src/utils/library-model';
import {
  computePalBuckets,
  currentPalBooks,
  formatTimestampFr,
  palAgeBucket,
  renderPalHtml,
  type PalAgeBucket,
} from '../src/utils/challenges';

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

const NOW_MS = new Date('2025-06-15T12:00:00Z').getTime();
const NOW = new Date(NOW_MS);
const DAY_MS = 86_400_000;

describe('palAgeBucket', () => {
  it.each([
    [-5, '0-30'],
    [0, '0-30'],
    [15, '0-30'],
    [30, '0-30'],
    [30.9, '0-30'],
    [31, '31-90'],
    [90, '31-90'],
    [90.9, '31-90'],
    [91, '91-182'],
    [182, '91-182'],
    [182.9, '91-182'],
    [183, '>182'],
    [365, '>182'],
    [Number.NaN, '0-30'],
    [Number.POSITIVE_INFINITY, '0-30'],
    [Number.NEGATIVE_INFINITY, '0-30'],
  ] as Array<[number, PalAgeBucket]>)('classe %i jours dans « %s »', (days, expected) => {
    expect(palAgeBucket(days)).toBe(expected);
  });

  it('respecte les bornes exactes 30, 90 et 182', () => {
    expect(palAgeBucket(30)).toBe('0-30');
    expect(palAgeBucket(31)).toBe('31-90');
    expect(palAgeBucket(90)).toBe('31-90');
    expect(palAgeBucket(91)).toBe('91-182');
    expect(palAgeBucket(182)).toBe('91-182');
    expect(palAgeBucket(183)).toBe('>182');
  });
});

describe('computePalBuckets', () => {
  it('répartit les livres PAL par ancienneté et isole les dates inconnues', () => {
    const books = [
      makeShelfBook({ meta: { inOwnerLibrary: true, status: 'pal', addedAt: NOW_MS - 10 * DAY_MS } }),
      makeShelfBook({ meta: { inOwnerLibrary: true, status: 'pal', addedAt: NOW_MS - 30 * DAY_MS } }),
      makeShelfBook({ meta: { inOwnerLibrary: true, status: 'pal', addedAt: NOW_MS - 31 * DAY_MS } }),
      makeShelfBook({ meta: { inOwnerLibrary: true, status: 'pal', addedAt: NOW_MS - 90 * DAY_MS } }),
      makeShelfBook({ meta: { inOwnerLibrary: true, status: 'pal', addedAt: NOW_MS - 91 * DAY_MS } }),
      makeShelfBook({ meta: { inOwnerLibrary: true, status: 'pal', addedAt: NOW_MS - 182 * DAY_MS } }),
      makeShelfBook({ meta: { inOwnerLibrary: true, status: 'pal', addedAt: NOW_MS - 183 * DAY_MS } }),
      // Date future : ancienneté négative bornée à zéro, aucune date inventée.
      makeShelfBook({ meta: { inOwnerLibrary: true, status: 'pal', addedAt: NOW_MS + 5 * DAY_MS } }),
      makeShelfBook({ meta: { inOwnerLibrary: true, status: 'pal' } }),
      makeShelfBook({ meta: { inOwnerLibrary: true, status: 'pal', addedAt: Number.NaN } }),
      makeShelfBook({ meta: { inOwnerLibrary: true, status: 'pal', addedAt: 0 } }),
      makeShelfBook({ meta: { inOwnerLibrary: true, status: 'pal', addedAt: -5 } }),
      // Hors PAL : ignorés totalement, même avec une date.
      makeShelfBook({ meta: { inOwnerLibrary: true, status: 'read', addedAt: NOW_MS - 10 * DAY_MS } }),
      makeShelfBook({ meta: { inOwnerLibrary: true, status: 'wishlist' } }),
    ];

    expect(computePalBuckets(books, NOW_MS)).toEqual({
      '0-30': 3,
      '31-90': 2,
      '91-182': 2,
      '>182': 1,
      unknown: 4,
      total: 12,
    });
  });

  it('retourne des compteurs nuls pour un tableau vide', () => {
    expect(computePalBuckets([], NOW_MS)).toEqual({
      '0-30': 0,
      '31-90': 0,
      '91-182': 0,
      '>182': 0,
      unknown: 0,
      total: 0,
    });
  });
});

describe('currentPalBooks', () => {
  it('ne conserve que les livres au statut PAL', () => {
    const pal = makeShelfBook({ meta: { inOwnerLibrary: true, status: 'pal' } });
    const read = makeShelfBook({ meta: { inOwnerLibrary: true, status: 'read' } });
    const reading = makeShelfBook({ meta: { inOwnerLibrary: true, status: 'reading' } });

    expect(currentPalBooks([pal, read, reading]).map((book) => book.id)).toEqual([pal.id]);
  });
});

describe('formatTimestampFr', () => {
  it('retourne une chaîne vide pour les timestamps invalides', () => {
    expect(formatTimestampFr(Number.NaN)).toBe('');
    expect(formatTimestampFr(Number.POSITIVE_INFINITY)).toBe('');
  });

  it('formate un timestamp valide en français', () => {
    const formatted = formatTimestampFr(NOW_MS);
    expect(formatted).toContain('2025');
    expect(formatted).toContain('juin');
  });
});

describe('renderPalHtml', () => {
  it('rend le stock PAL, son ancienneté et échappe le HTML', () => {
    const palRecent = makeShelfBook({
      title: 'Livre PAL <script>Alpha</script>',
      author: 'Autrice <b>fictive</b>',
      meta: { inOwnerLibrary: true, status: 'pal', addedAt: NOW_MS - 10 * DAY_MS },
    });
    const palAncien = makeShelfBook({ meta: { inOwnerLibrary: true, status: 'pal', addedAt: NOW_MS - 200 * DAY_MS } });
    const palSansDate = makeShelfBook({ meta: { inOwnerLibrary: true, status: 'pal' } });
    const horsPal = makeShelfBook({ title: 'Livre hors PAL synthétique', meta: { inOwnerLibrary: true, status: 'read' } });

    const html = renderPalHtml([palRecent, palAncien, palSansDate, horsPal], NOW);

    expect(html).toContain('Stock PAL actuel : 3 livres');
    // Titres et auteurs échappés ; le livre hors PAL est absent.
    expect(html).toContain('Livre PAL &lt;script&gt;Alpha&lt;/script&gt;');
    expect(html).toContain('Autrice &lt;b&gt;fictive&lt;/b&gt;');
    expect(html).not.toContain('<script>');
    expect(html).not.toContain('Livre hors PAL synthétique');
    // Dates : connues formatées, inconnues explicitement signalées.
    expect(html).toContain('ajouté le');
    expect(html).toContain('date d’ajout inconnue');
    // Compartiments d’ancienneté.
    expect(html).toContain('0–30 jours : <strong>1</strong>');
    expect(html).toContain('31–90 jours : <strong>0</strong>');
    expect(html).toContain('91–182 jours : <strong>0</strong>');
    expect(html).toContain('Plus de 182 jours : <strong>1</strong>');
    expect(html).toContain('Sans date d’ajout connue : <strong>1</strong>');
  });

  it('n’invente aucun historique d’ajouts ou de lectures', () => {
    const html = renderPalHtml([makeShelfBook({ meta: { inOwnerLibrary: true, status: 'pal' } })], NOW);

    expect(html).toContain('Aucun historique des ajouts ou des lectures terminées n’est présent dans la source.');
    expect(html).toContain('Aucun événement passé n’est reconstitué ni inventé');
  });

  it('affiche un état vide explicite sans livre PAL', () => {
    const html = renderPalHtml([], NOW);

    expect(html).toContain('Stock PAL actuel : 0 livre</h3>');
    expect(html).toContain('Aucun livre dans la PAL pour le moment.');
  });

  it('ne contient aucun formulaire ni contrôle d’édition', () => {
    const html = renderPalHtml([makeShelfBook({ meta: { inOwnerLibrary: true, status: 'pal' } })], NOW).toLowerCase();

    for (const marker of ['<form', '<input', '<button', '<select', '<textarea', 'contenteditable']) {
      expect(html).not.toContain(marker);
    }
  });
});
