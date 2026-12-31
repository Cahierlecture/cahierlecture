import { describe, expect, it } from 'vitest';
import type { AuthorEntry, BookEntry, ReviewEntry } from '../src/utils/content';
import {
  createBadgeSocialSvg,
  createBookSocialSvg,
  createEditorialSocialSvg,
  escapeXml,
  svgText,
  wrapText,
} from '../src/utils/social-image';
import { bookBadgePath, bookSocialPath, editorialSocialPath } from '../src/utils/social-paths';

// Fixtures entièrement synthétiques : aucun titre, nom, identifiant ou slug réel.
function makeSocialBook(overrides: Record<string, unknown> = {}): BookEntry {
  return {
    id: 'synthetic-social-book',
    data: {
      id: 'synthetic-social-book',
      title: 'Livre synthétique Alpha',
      slug: 'livre-synthetique-alpha',
      authorId: 'synthetic-author-1',
      genres: ['Fantasy', 'Aventure'],
      summary: 'Résumé purement synthétique pour tests unitaires.',
      status: 'read',
      featured: false,
      demo: false,
      autoEdited: false,
      adaptation: false,
      aliases: [],
      ...overrides,
    },
  } as unknown as BookEntry;
}

const syntheticAuthor = {
  id: 'synthetic-author-1',
  data: { id: 'synthetic-author-1', name: 'Autrice Fictive Social', slug: 'autrice-fictive-social' },
} as unknown as AuthorEntry;

const syntheticReview = {
  id: 'synthetic-review-1',
  data: {
    id: 'synthetic-review-1',
    bookId: 'synthetic-social-book',
    title: 'Chronique synthétique Bêta',
    slug: 'chronique-synthetique-beta',
    demo: false,
  },
} as unknown as ReviewEntry;

// Hôte réservé aux tests, aucune donnée réelle.
const SITE_HOST = 'exemple.invalid';

describe('escapeXml', () => {
  it('échappe les cinq entités XML', () => {
    expect(escapeXml('<&>"\'')).toBe('&lt;&amp;&gt;&quot;&apos;');
  });
});

describe('wrapText', () => {
  it('replit par mots dans la limite de caractères', () => {
    expect(wrapText('un deux trois quatre', 20)).toEqual(['un deux trois quatre']);
    expect(wrapText('un deux trois', 7)).toEqual(['un deux', 'trois']);
  });

  it('tronque au nombre de lignes avec une ellipse', () => {
    expect(wrapText('Bonjour tout le monde', 10, 2)).toEqual(['Bonjour', 'tout le…']);
    expect(wrapText('un deux trois quatre', 7, 2)).toEqual(['un deux', 'trois…']);
  });

  it('coupe les mots trop longs et gère le vide', () => {
    expect(wrapText('abcdefghij', 4, 5)).toEqual(['abcd', 'efgh', 'ij']);
    expect(wrapText('   ', 10)).toEqual([]);
  });
});

describe('svgText', () => {
  it('produit un texte SVG échappé avec ses options', () => {
    const html = svgText('Livre <synthétique>', { x: 10, y: 20, maxCharacters: 50 });
    expect(html).toContain('<text x="10" y="20"');
    expect(html).toContain('text-anchor="start"');
    expect(html).toContain('font-size="28"');
    expect(html).toContain('>Livre &lt;synthétique&gt;</tspan>');
    expect(html).not.toContain('<synthétique>');
  });

  it('émet un tspan par ligne et applique anchor, graisse et italique', () => {
    const multiline = svgText('un deux trois', { x: 0, y: 0, maxCharacters: 7, maxLines: 2 });
    expect(multiline.match(/<tspan/g)).toHaveLength(2);
    expect(multiline).toContain('>un deux</tspan>');
    expect(multiline).toContain('>trois</tspan>');

    const styled = svgText('Test', { x: 1, y: 2, maxCharacters: 10, anchor: 'middle', weight: 700, italic: true });
    expect(styled).toContain('text-anchor="middle"');
    expect(styled).toContain('font-weight="700"');
    expect(styled).toContain('font-style="italic"');
  });
});

describe('chemins des visuels de partage', () => {
  it('construit les chemins publics par format', () => {
    expect(bookSocialPath('livre-synthetique-alpha', 'story')).toBe('/social/story/livre-synthetique-alpha.png');
    expect(bookSocialPath('livre-synthetique-alpha', 'square')).toBe('/social/square/livre-synthetique-alpha.png');
    expect(bookBadgePath('livre-synthetique-alpha')).toBe('/social/badge/livre-synthetique-alpha.png');
    expect(editorialSocialPath('duo', 'story')).toBe('/social/editorial/duo-story.png');
    expect(editorialSocialPath('rituel', 'square')).toBe('/social/editorial/rituel-square.png');
  });
});

describe('createBookSocialSvg', () => {
  it('rend le format story 1080×1920 avec les textes de partage', async () => {
    const svg = await createBookSocialSvg({
      book: makeSocialBook(),
      author: syntheticAuthor,
      format: 'story',
      siteHost: SITE_HOST,
    });

    expect(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"')).toBe(true);
    expect(svg).toContain('width="1080" height="1920"');
    expect(svg).toContain('viewBox="0 0 1080 1920"');
    expect(svg).toContain('FICHE LECTURE');
    expect(svg).toContain('Livre synthétique Alpha');
    expect(svg).toContain('Autrice Fictive Social');
    expect(svg).toContain('Fantasy · Aventure');
    expect(svg).toContain('Enregistre cette image ou partage-la');
    expect(svg).toContain(SITE_HOST);
  });

  it('rend le format square 1080×1080', async () => {
    const svg = await createBookSocialSvg({
      book: makeSocialBook(),
      author: syntheticAuthor,
      format: 'square',
      siteHost: SITE_HOST,
    });

    expect(svg).toContain('width="1080" height="1080"');
    expect(svg).toContain('viewBox="0 0 1080 1080"');
    expect(svg).toContain('FICHE LECTURE');
    expect(svg).toContain('À découvrir dans le cahier');
  });

  it('utilise le titre de la chronique et le sur-titre « AVIS DE LECTURE » avec un avis', async () => {
    const svg = await createBookSocialSvg({
      book: makeSocialBook(),
      author: syntheticAuthor,
      review: syntheticReview,
      format: 'story',
      siteHost: SITE_HOST,
    });

    expect(svg).toContain('AVIS DE LECTURE');
    expect(svg).toContain('Chronique synthétique Bêta');
  });

  it('échappe le HTML dans les textes du visuel', async () => {
    const svg = await createBookSocialSvg({
      book: makeSocialBook({ title: 'Livre <b> & "Côtes"' }),
      author: syntheticAuthor,
      format: 'story',
      siteHost: SITE_HOST,
    });

    expect(svg).toContain('Livre &lt;b&gt; &amp; &quot;Côtes&quot;');
    expect(svg).not.toContain('<b>');
  });

  it('n’affiche le badge Démo que pour les contenus de démonstration', async () => {
    const forced = await createBookSocialSvg({
      book: makeSocialBook(),
      author: syntheticAuthor,
      format: 'story',
      siteHost: SITE_HOST,
      forceDemo: true,
    });
    expect(forced).toContain('DÉMO');

    const demoBook = await createBookSocialSvg({
      book: makeSocialBook({ demo: true }),
      author: syntheticAuthor,
      format: 'story',
      siteHost: SITE_HOST,
    });
    expect(demoBook).toContain('DÉMO');

    const standard = await createBookSocialSvg({
      book: makeSocialBook(),
      author: syntheticAuthor,
      format: 'story',
      siteHost: SITE_HOST,
    });
    expect(standard).not.toContain('DÉMO');
  });
});

describe('createBadgeSocialSvg', () => {
  it('rend un badge 1080×1080 avec les textes selon la mise en avant', async () => {
    const standard = await createBadgeSocialSvg({ book: makeSocialBook(), author: syntheticAuthor, siteHost: SITE_HOST });
    expect(standard).toContain('width="1080" height="1080"');
    expect(standard).toContain('CHRONIQUE DE LECTURE');
    expect(standard).toContain('Livre synthétique Alpha');
    expect(standard).toContain('Autrice Fictive Social');

    const featured = await createBadgeSocialSvg({
      book: makeSocialBook({ featured: true }),
      author: syntheticAuthor,
      siteHost: SITE_HOST,
    });
    expect(featured).toContain('CHRONIQUE &amp; COUP DE CŒUR');
  });
});

describe('createEditorialSocialSvg', () => {
  it('retombe sur un visuel de remplacement aux formats 1080×1920 et 1080×1080 sans livre éligible', async () => {
    const base = {
      siteHost: SITE_HOST,
      books: [],
      reviews: [],
      authorsById: new Map(),
      booksById: new Map(),
    };

    const story = await createEditorialSocialSvg({ ...base, subject: 'carte-noire', format: 'story' });
    expect(story).toContain('width="1080" height="1920"');
    expect(story).toContain('viewBox="0 0 1080 1920"');
    expect(story).toContain('DÉMO');
    expect(story).toContain('carte-noire');

    const square = await createEditorialSocialSvg({ ...base, subject: 'carte-noire', format: 'square' });
    expect(square).toContain('width="1080" height="1080"');
    expect(square).toContain('viewBox="0 0 1080 1080"');
  });
});
