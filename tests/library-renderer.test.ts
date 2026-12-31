import { describe, expect, it } from 'vitest';
import {
  defaultEntry,
  type EvolvingBook,
  type EvolvingLibraryProps,
  type EvolvingReview,
  type ShelfBook,
} from '../src/utils/library-model';
import {
  bookFicheHref,
  defaultLibraryUi,
  escapeHtml,
  librarySpineHtml,
  renderEvolvingLibrary,
  serializeLibraryProps,
  type LibraryUiState,
} from '../src/utils/library-renderer';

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

function makeProps(books: EvolvingBook[], reviews: EvolvingReview[] = []): EvolvingLibraryProps {
  return {
    instanceId: 'synthetic-instance',
    defaultTab: 'read',
    readOnly: true,
    books,
    reviews,
    source: {
      rawSha256: 'synthetic-sha256',
      ownerLibraryEntries: 0,
      matchedPersonalBooks: 0,
      catalogBooks: books.length,
      outsideCatalogBooks: 0,
      missingOwnerBookReferences: 0,
      commonReads: 0,
      clubs: 0,
      following: 0,
      reviews: reviews.length,
      fiveStarReviews: 0,
      rawCatalogBooks: books.length,
      rawMatchedPersonalBooks: 0,
      rawOutsideCatalogBooks: 0,
      mergedDuplicateBooks: 0,
      mergedOwnerDuplicateEntries: 0,
      mergedOutsideDuplicateEntries: 0,
    },
  };
}

function makeUi(overrides: Partial<LibraryUiState> = {}): LibraryUiState {
  return { tabIndex: 3, page: 0, filter: '', sort: 'default', view: 'shelf', ...overrides };
}

const NOW = new Date('2025-06-15T12:00:00Z');
const DAY_MS = 86_400_000;

const FORBIDDEN_EDIT_MARKERS = [
  '<form',
  '</form',
  'contenteditable',
  '<textarea',
  'method="post"',
  'data-action="edit',
  'data-action="add',
  'data-action="delete',
  'data-action="remove',
  'data-action="save',
  'data-action="export',
  'data-action="reset',
  'data-action="update',
];

describe('escapeHtml', () => {
  it('échappe les cinq caractères spéciaux HTML', () => {
    expect(escapeHtml('<a href="x">&\'</a>')).toBe('&lt;a href=&quot;x&quot;&gt;&amp;&#39;&lt;/a&gt;');
  });

  it('gère les valeurs nulles et non textuelles', () => {
    expect(escapeHtml(null)).toBe('');
    expect(escapeHtml(undefined)).toBe('');
    expect(escapeHtml(0)).toBe('0');
    expect(escapeHtml(42)).toBe('42');
  });
});

describe('bookFicheHref', () => {
  it('construit un lien de consultation encodé vers la fiche publique', () => {
    expect(bookFicheHref(makeBook({ slug: 'livre-synthetique-simple' }))).toBe('/livres/livre-synthetique-simple');
    expect(bookFicheHref(makeBook({ slug: 'livre synthétique' }))).toBe('/livres/livre%20synth%C3%A9tique');
  });
});

describe('librarySpineHtml', () => {
  it('rend un lien de consultation vers la fiche du livre', () => {
    const book = makeShelfBook({ meta: { inOwnerLibrary: true, status: 'pal', addedAt: NOW.getTime() - 10 * DAY_MS } });
    const html = librarySpineHtml(book, false, NOW);

    expect(html).toContain(`<a class="spine" href="/livres/${book.slug}"`);
    expect(html).toContain(`data-id="${book.id}"`);
    expect(html).toContain('Voir la fiche du livre');
  });

  it('n’affiche aucun formulaire ni marqueur d’édition', () => {
    const html = librarySpineHtml(makeShelfBook(), false, NOW).toLowerCase();
    for (const marker of FORBIDDEN_EDIT_MARKERS) {
      expect(html).not.toContain(marker);
    }
    expect(html).not.toContain('<input');
    expect(html).not.toContain('<button');
    expect(html).not.toContain('<select');
  });

  it('affiche le tampon « LU » et la note pour un livre lu', () => {
    const book = makeShelfBook({ meta: { inOwnerLibrary: true, status: 'read', myRating: 5 } });
    const html = librarySpineHtml(book, false, NOW);

    expect(html).toContain('>LU</div>');
    expect(html).toContain('— Lu');
    expect(html).toContain('— 5★');
  });

  it('affiche le ruban de progression pour une lecture en cours', () => {
    const book = makeShelfBook({ meta: { inOwnerLibrary: true, status: 'reading', progress: 40 } });
    const html = librarySpineHtml(book, false, NOW);

    expect(html).toContain('title="40% lu"');
    expect(html).toContain('>40%</div>');
  });

  it('affiche une toile d’araignée pour une PAL de plus de 182 jours', () => {
    const oldPal = makeShelfBook({ meta: { inOwnerLibrary: true, status: 'pal', addedAt: NOW.getTime() - 200 * DAY_MS } });
    const freshPal = makeShelfBook({ meta: { inOwnerLibrary: true, status: 'pal', addedAt: NOW.getTime() - 10 * DAY_MS } });

    expect(librarySpineHtml(oldPal, false, NOW)).toContain('🕸️');
    expect(librarySpineHtml(freshPal, false, NOW)).not.toContain('🕸️');
  });

  it('affiche le badge « ajouté récemment » sous 2 jours', () => {
    const fresh = makeShelfBook({ meta: { inOwnerLibrary: true, status: 'wishlist', addedAt: NOW.getTime() - 1 * DAY_MS } });
    const older = makeShelfBook({ meta: { inOwnerLibrary: true, status: 'wishlist', addedAt: NOW.getTime() - 10 * DAY_MS } });

    expect(librarySpineHtml(fresh, false, NOW)).toContain('🆕');
    expect(librarySpineHtml(older, false, NOW)).not.toContain('🆕');
  });

  it('signale le livre du jour', () => {
    const html = librarySpineHtml(makeShelfBook(), true, NOW);
    expect(html).toContain('✨');
    expect(html).toContain('Livre du jour');
  });

  it('échappe le titre dans le texte et les attributs', () => {
    const book = makeShelfBook({ title: 'Livre <img> & "synthétique"' });
    const html = librarySpineHtml(book, false, NOW);

    expect(html).toContain('&lt;img&gt;');
    expect(html).toContain('&quot;');
    expect(html).not.toContain('<img>');
  });

  it('échappe le nom de saga dans l’étiquette', () => {
    const book = makeShelfBook({ saga: { name: 'Saga <Synthétique>', tome: '2' } });
    const html = librarySpineHtml(book, false, NOW);

    expect(html).toContain('Saga : Saga &lt;Synthétique&gt; — tome 2');
    expect(html).not.toContain('Saga <Synthétique>');
  });
});

describe('renderEvolvingLibrary', () => {
  it('conserve étagères, décorations, recherche, tri, vue et liens de consultation', () => {
    const books = [
      makeBook({ meta: { inOwnerLibrary: true, status: 'read' } }),
      makeBook({ meta: { inOwnerLibrary: true, status: 'read' } }),
      makeBook({ meta: { inOwnerLibrary: true, status: 'read' } }),
    ];
    const { html, currentPage, maxPage } = renderEvolvingLibrary(makeProps(books), makeUi(), NOW, 1200);

    expect(currentPage).toBe(0);
    expect(maxPage).toBe(0);
    // Étagères et décorations.
    expect(html).toContain('shelf-plank');
    expect(html).toContain('class="plank"');
    expect(html).toContain('class="decor"');
    // Recherche, tri et vue.
    expect(html).toContain('data-library-search');
    expect(html).toContain('data-library-sort');
    expect(html).toContain('data-action="toggle-view"');
    // Onglets d’étagères et pastilles de navigation.
    expect(html).toContain('aria-label="Les étagères de ma bibliothèque"');
    expect(html).toContain('bookcase-dots');
    // Liens de consultation vers les fiches publiques.
    for (const book of books) {
      expect(html).toContain(`href="/livres/${book.slug}"`);
    }
    // Mention explicite de lecture seule.
    expect(html).toContain('data-library-readonly-notice');
    expect(html).toContain('Lecture seule');
  });

  it('ne contient aucun formulaire ni marqueur d’édition', () => {
    const books = [makeBook({ meta: { inOwnerLibrary: true, status: 'read' } })];
    const { html } = renderEvolvingLibrary(makeProps(books), makeUi(), NOW, 1200);
    const lower = html.toLowerCase();

    for (const marker of FORBIDDEN_EDIT_MARKERS) {
      expect(lower).not.toContain(marker);
    }
    // Les seuls champs interactifs sont les outils de consultation (recherche, tri).
    const inputs = html.match(/<input[^>]*>/g) ?? [];
    expect(inputs.length).toBeGreaterThan(0);
    for (const tag of inputs) expect(tag).toContain('type="search"');
    const selects = html.match(/<select[^>]*>/g) ?? [];
    expect(selects.length).toBeGreaterThan(0);
    for (const tag of selects) expect(tag).toContain('data-library-sort');
  });

  it('filtre les livres par la recherche et masque alors les décorations', () => {
    const alpha = makeBook({ title: 'Livre fictif Alpha', meta: { inOwnerLibrary: true, status: 'read' } });
    const beta = makeBook({ title: 'Livre fictif Beta', meta: { inOwnerLibrary: true, status: 'read' } });
    const { html } = renderEvolvingLibrary(makeProps([alpha, beta]), makeUi({ filter: 'alpha' }), NOW, 1200);

    expect(html).toContain(`href="/livres/${alpha.slug}"`);
    expect(html).not.toContain(`href="/livres/${beta.slug}"`);
    expect(html).not.toContain('class="decor"');
  });

  it('affiche un état vide explicite quand la recherche ne donne rien', () => {
    const books = [makeBook({ meta: { inOwnerLibrary: true, status: 'read' } })];
    const { html } = renderEvolvingLibrary(makeProps(books), makeUi({ filter: 'zzz-introvable' }), NOW, 1200);

    expect(html).toContain('Aucun livre ne correspond à cette recherche.');
  });

  it('applique le tri alphabétique et marque l’option correspondante', () => {
    const beta = makeBook({ title: 'Livre fictif Beta', meta: { inOwnerLibrary: true, status: 'read' } });
    const alpha = makeBook({ title: 'Livre fictif Alpha', meta: { inOwnerLibrary: true, status: 'read' } });
    const { html } = renderEvolvingLibrary(makeProps([beta, alpha]), makeUi({ sort: 'alpha' }), NOW, 1200);

    expect(html.indexOf('Livre fictif Alpha')).toBeLessThan(html.indexOf('Livre fictif Beta'));
    expect(html).toContain('<option value="alpha" selected>');
  });

  it('applique le tri par note décroissante', () => {
    const low = makeBook({ title: 'Livre fictif Note Basse', meta: { inOwnerLibrary: true, status: 'read', myRating: 2 } });
    const high = makeBook({ title: 'Livre fictif Note Haute', meta: { inOwnerLibrary: true, status: 'read', myRating: 5 } });
    const { html } = renderEvolvingLibrary(makeProps([low, high]), makeUi({ sort: 'rating' }), NOW, 1200);

    expect(html.indexOf('Livre fictif Note Haute')).toBeLessThan(html.indexOf('Livre fictif Note Basse'));
  });

  it('rend la vue grille avec les liens de consultation et les couvertures', () => {
    const withCover = makeBook({ cover: '/covers/synthetic.png', meta: { inOwnerLibrary: true, status: 'read' } });
    const withoutCover = makeBook({ meta: { inOwnerLibrary: true, status: 'read' } });
    const { html } = renderEvolvingLibrary(makeProps([withCover, withoutCover]), makeUi({ view: 'grid' }), NOW, 1200);

    expect(html).toContain('evolving-grid');
    expect(html).toContain('evolving-grid-card');
    expect(html).toContain('<img src="/covers/synthetic.png"');
    expect(html).toContain(`href="/livres/${withCover.slug}"`);
    expect(html).toContain(`href="/livres/${withoutCover.slug}"`);
    expect(html).not.toContain('shelf-plank');
  });

  it('affiche un état vide en grille sans livre sur l’étagère', () => {
    const books = [makeBook({ meta: { inOwnerLibrary: true, status: 'pal' } })];
    const { html } = renderEvolvingLibrary(makeProps(books), makeUi({ view: 'grid' }), NOW, 1200);

    expect(html).toContain('Rien ici pour l’instant.');
  });

  it('paginate les étagères et borne la page courante', () => {
    const books = Array.from({ length: 25 }, () => makeBook({ meta: { inOwnerLibrary: true, status: 'read' } }));
    const props = makeProps(books);

    const first = renderEvolvingLibrary(props, makeUi({ page: 0 }), NOW, 400);
    expect(first.maxPage).toBe(1);
    expect(first.currentPage).toBe(0);
    expect(first.html).toContain('evolving-page-nav');
    expect(first.html).toContain('Page 1 / 2');

    const clamped = renderEvolvingLibrary(props, makeUi({ page: 99 }), NOW, 400);
    expect(clamped.currentPage).toBe(1);
    expect(clamped.html).toContain('Page 2 / 2');
  });

  it('affiche les compteurs agrégés de chaque étagère', () => {
    const books = [
      makeBook({ meta: { inOwnerLibrary: true, status: 'read' } }),
      makeBook({ meta: { inOwnerLibrary: true, status: 'read', rediscover: true } }),
      makeBook({ meta: { inOwnerLibrary: true, status: 'reading' } }),
      makeBook({ meta: { inOwnerLibrary: true, status: 'pal' } }),
      makeBook({ meta: { inOwnerLibrary: true, status: 'wishlist' } }),
      makeBook({ meta: { inOwnerLibrary: true, status: 'abandoned' } }),
    ];
    const { html } = renderEvolvingLibrary(makeProps(books), makeUi(), NOW, 1200);

    expect(html).toContain('<b>2</b><span>Livres lus</span>');
    expect(html).toContain('<b>1</b><span>En cours</span>');
    expect(html).toContain('<b>1</b><span>PAL</span>');
    expect(html).toContain('<b>1</b><span>Wishlist</span>');
    expect(html).toContain('<b>1</b><span>Abandonnés</span>');
    expect(html).toContain('<b>1</b><span>À redécouvrir</span>');
  });

  it('documente honnêtement les souvenirs absents de la source', () => {
    const books = [makeBook({ meta: { inOwnerLibrary: true, status: 'read' } })];
    const { html } = renderEvolvingLibrary(makeProps(books), makeUi(), NOW, 1200);

    expect(html).toContain('Pourquoi certains souvenirs sont-ils absents ?');
    expect(html).toContain('0 lecture(s) commune(s)');
    expect(html).toContain('aucun déblocage n’est inventé');
  });
});

describe('serializeLibraryProps', () => {
  it('échappe les caractères dangereux tout en préservant le JSON', () => {
    const props = makeProps([makeBook({ title: '<script>alert("x")</script> & co' })]);
    const serialized = serializeLibraryProps(props);

    expect(serialized).not.toContain('<');
    expect(serialized).not.toContain('>');
    expect(serialized).not.toContain('&');
    expect(serialized).toContain('u003c');
    expect(JSON.parse(serialized)).toEqual(props);
  });

  it('échappe les séparateurs de ligne Unicode', () => {
    const props = makeProps([makeBook({ title: 'Livre\u2028synthétique\u2029' })]);
    const serialized = serializeLibraryProps(props);

    expect(serialized).not.toContain('\u2028');
    expect(serialized).not.toContain('\u2029');
    expect(serialized).toContain('u2028');
    expect(serialized).toContain('u2029');
    expect(JSON.parse(serialized)).toEqual(props);
  });
});

describe('defaultLibraryUi', () => {
  it('initialise un état de consultation sans modification', () => {
    expect(defaultLibraryUi(2)).toEqual({ tabIndex: 2, page: 0, filter: '', sort: 'default', view: 'shelf' });
  });
});
