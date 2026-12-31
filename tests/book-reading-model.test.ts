import { describe, expect, it } from 'vitest';
import type { ReadingSaga } from '../src/generated/reading-meta';
import type { EvolvingBook, LibraryEntry } from '../src/utils/library-model';
import {
  averageRating,
  bookPath,
  describeSagaLine,
  formatHalfRating,
  ongoingLabel,
  recurringLabel,
  renderLevelHtml,
  renderPersonalHeaderHtml,
  renderPersonalRecapHtml,
  renderSagaBooksHtml,
  renderStarsHtml,
  sagaTypeLabel,
  universLabel,
} from '../src/utils/book-reading-model';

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

function makeEntry(overrides: Partial<LibraryEntry> = {}): LibraryEntry {
  return { status: 'read', progress: 100, rediscover: false, ...overrides };
}

describe('formatHalfRating', () => {
  it('formate les notes au format français', () => {
    expect(formatHalfRating(4.5)).toBe('4,5');
    expect(formatHalfRating(4)).toBe('4');
    expect(formatHalfRating(3.25)).toBe('3,25');
  });
});

describe('averageRating', () => {
  it('ignore les notes absentes ou invalides', () => {
    expect(averageRating([])).toEqual({ average: null, ratedCount: 0 });
    expect(averageRating([undefined, Number.NaN])).toEqual({ average: null, ratedCount: 0 });
    expect(averageRating([4, undefined, 5, Number.NaN])).toEqual({ average: 4.5, ratedCount: 2 });
    expect(averageRating([3, 4])).toEqual({ average: 3.5, ratedCount: 2 });
  });
});

describe('libellés de fiche', () => {
  it('sagaTypeLabel traduit les types connus et laisse les autres tels quels', () => {
    expect(sagaTypeLabel(undefined)).toBe('tome');
    expect(sagaTypeLabel('tome')).toBe('tome');
    expect(sagaTypeLabel('hors-serie')).toBe('hors-série');
    expect(sagaTypeLabel('nouvelle')).toBe('nouvelle');
    expect(sagaTypeLabel('derive')).toBe('roman dérivé');
    expect(sagaTypeLabel('type-synthetique')).toBe('type-synthetique');
  });

  it('ongoingLabel traduit oui/non', () => {
    expect(ongoingLabel('oui')).toBe('en cours');
    expect(ongoingLabel('non')).toBe('terminée');
    expect(ongoingLabel(undefined)).toBe('');
    expect(ongoingLabel('valeur-synthetique')).toBe('');
  });

  it('universLabel et recurringLabel retournent la clé si inconnue', () => {
    expect(universLabel('forest')).toBe('Forêts');
    expect(universLabel('cle-synthetique')).toBe('cle-synthetique');
    expect(recurringLabel('crown')).toBe('Les héroïnes');
    expect(recurringLabel('cle-synthetique')).toBe('cle-synthetique');
  });
});

describe('describeSagaLine', () => {
  it('décrit une saga complète en échappant le HTML', () => {
    const saga: ReadingSaga = {
      name: 'Saga <Synthétique> & Co',
      tome: '2',
      total: '5',
      type: 'hors-serie',
      ongoing: 'oui',
      announcedTotal: '7',
    };
    const line = describeSagaLine(saga);

    expect(line).toContain('Saga « Saga &lt;Synthétique&gt; &amp; Co »');
    expect(line).toContain('— hors-série 2/5');
    expect(line).toContain('(sur 7 annoncés)');
    expect(line).toContain('· en cours');
    expect(line).not.toContain('<Synthétique>');
  });

  it('gère tome seul, total seul et saga terminée', () => {
    expect(describeSagaLine({ name: 'Saga Simple', tome: '3' })).toBe('Saga « Saga Simple » — tome 3');
    expect(describeSagaLine({ name: 'Saga Simple', total: '9' })).toBe('Saga « Saga Simple » — tome / 9');
    expect(describeSagaLine({ name: 'Saga Simple', ongoing: 'non' })).toContain('· terminée');
  });
});

describe('renderStarsHtml', () => {
  it('ne rend rien pour une note absente ou invalide', () => {
    expect(renderStarsHtml(null)).toBe('');
    expect(renderStarsHtml(undefined)).toBe('');
    expect(renderStarsHtml(Number.NaN)).toBe('');
  });

  it('rend une note avec largeur proportionnelle et libellé accessible', () => {
    const html = renderStarsHtml(4.5);
    expect(html).toContain('role="img"');
    expect(html).toContain('aria-label="Note : 4,5 sur 5"');
    expect(html).toContain('style="width:90%"');
  });

  it('borne la note entre 0 et 5', () => {
    expect(renderStarsHtml(7)).toContain('style="width:100%"');
    expect(renderStarsHtml(7)).toContain('aria-label="Note : 5 sur 5"');
    expect(renderStarsHtml(-2)).toContain('style="width:0%"');
    expect(renderStarsHtml(0)).toContain('style="width:0%"');
  });
});

describe('renderLevelHtml', () => {
  it('échappe le libellé et rend une valeur proportionnelle', () => {
    const html = renderLevelHtml('Rythme <b>synthétique</b>', 2.5);
    expect(html).toContain('Rythme &lt;b&gt;synthétique&lt;/b&gt;');
    expect(html).not.toContain('<b>synthétique</b>');
    expect(html).toContain('style="width:50%"');
    expect(html).toContain('2,5/5');
  });

  it('affiche un tiret pour une valeur absente et borne la largeur', () => {
    expect(renderLevelHtml('Rythme', null)).toContain('—');
    expect(renderLevelHtml('Rythme', null)).toContain('style="width:0%"');
    expect(renderLevelHtml('Rythme', undefined)).toContain('—');
    expect(renderLevelHtml('Rythme', 9)).toContain('style="width:100%"');
  });
});

describe('renderPersonalHeaderHtml', () => {
  it('distingue un livre hors bibliothèque', () => {
    expect(renderPersonalHeaderHtml(makeEntry(), false)).toBe(
      '<p class="book-personal-empty">Ce livre n’est pas dans la bibliothèque documentée.</p>',
    );
  });

  it('signale l’absence d’éléments personnels', () => {
    expect(renderPersonalHeaderHtml(makeEntry(), true)).toBe(
      '<p class="book-personal-empty">Aucun élément personnel renseigné dans la source pour ce livre.</p>',
    );
  });

  it('échappe les éléments personnels dans le HTML', () => {
    const gift = renderPersonalHeaderHtml(makeEntry({ origine: 'Cadeau', giftFrom: 'Ami <script>' }), true);
    expect(gift).toContain('🎁 Offert par Ami &lt;script&gt;');
    expect(gift).not.toContain('<script>');

    const discovered = renderPersonalHeaderHtml(makeEntry({ discoveredBy: 'Club & Co' }), true);
    expect(discovered).toContain('🔎 Découvert via Club &amp; Co');

    const rediscover = renderPersonalHeaderHtml(makeEntry({ rediscover: true, rediscoverNote: 'Note <b>' }), true);
    expect(rediscover).toContain('🔁 À redécouvrir — Note &lt;b&gt;');
  });

  it('traduit le format de lecture en icône et libellé', () => {
    expect(renderPersonalHeaderHtml(makeEntry({ formatLu: 'Papier' }), true)).toContain('📄 Lu en version papier');
    expect(renderPersonalHeaderHtml(makeEntry({ formatLu: 'Numérique' }), true)).toContain('📱 Lu en version numérique');
    expect(renderPersonalHeaderHtml(makeEntry({ formatLu: 'Audio' }), true)).toContain('🎧 Lu en version audio');
  });

  it('affiche la note personnelle avec ses étoiles', () => {
    const html = renderPersonalHeaderHtml(makeEntry({ myRating: 4.5 }), true);
    expect(html).toContain('⭐ Ma note personnelle :');
    expect(html).toContain('book-stars');
    expect(html).toContain('4,5/5');
  });

  it('empile une ligne par élément renseigné', () => {
    const html = renderPersonalHeaderHtml(makeEntry({ origine: 'Cadeau', formatLu: 'Papier' }), true);
    expect(html.match(/<p class="book-personal-line">/g)).toHaveLength(2);
  });
});

describe('renderPersonalRecapHtml', () => {
  it('distingue un livre hors bibliothèque', () => {
    expect(renderPersonalRecapHtml(makeEntry(), false)).toBe(
      '<p class="book-personal-empty">Pas de suivi personnel : ce livre est hors de la bibliothèque documentée.</p>',
    );
  });

  it('rend le statut et la progression avec pagination', () => {
    const html = renderPersonalRecapHtml(makeEntry({ status: 'reading', progress: 40, currentPage: 120 }), true, 300);
    expect(html).toContain('<dt>Statut</dt><dd>En cours</dd>');
    expect(html).toContain('<dt>Progression</dt><dd>40 % (page 120 sur 300)</dd>');
  });

  it('borne la progression entre 0 et 100', () => {
    expect(renderPersonalRecapHtml(makeEntry({ progress: 150 }), true)).toContain('<dd>100 %</dd>');
    expect(renderPersonalRecapHtml(makeEntry({ progress: -5 }), true)).toContain('<dd>0 %</dd>');
  });

  it('formate les dates de lecture en français', () => {
    const html = renderPersonalRecapHtml(makeEntry({ dateDebut: '2025-01-15', dateLecture: '2025-02-20' }), true);
    expect(html).toContain('<dt>Début de lecture</dt>');
    expect(html).toContain('15 janvier 2025');
    expect(html).toContain('<dt>Fin de lecture</dt>');
    expect(html).toContain('20 février 2025');
  });

  it('préserve une date invalide telle quelle, échappée', () => {
    const html = renderPersonalRecapHtml(makeEntry({ dateDebut: 'pas-une-date<b>' }), true);
    expect(html).toContain('pas-une-date&lt;b&gt;');
    expect(html).not.toContain('pas-une-date<b>');
  });

  it('affiche note, relecture et historique archivé', () => {
    const html = renderPersonalRecapHtml(
      makeEntry({ myRating: 5, relecture: true, readingHistory: [{ date: '2024-01-01', rating: 4 }, { date: null, rating: null }] }),
      true,
    );
    expect(html).toContain('<dt>Ma note personnelle</dt>');
    expect(html).toContain('book-stars');
    expect(html).toContain('5/5');
    expect(html).toContain('<dt>Relecture</dt><dd>Oui</dd>');
    expect(html).toContain('<dt>Lectures archivées</dt><dd>2</dd>');
  });
});

describe('bookPath', () => {
  it('construit le chemin public de la fiche', () => {
    expect(bookPath('mon-slug-synthetique')).toBe('/livres/mon-slug-synthetique');
  });
});

describe('renderSagaBooksHtml', () => {
  it('signale un groupe vide', () => {
    expect(renderSagaBooksHtml([], 'synthetic-current')).toBe(
      '<p class="book-personal-empty">Aucun livre de ce groupe dans le catalogue.</p>',
    );
  });

  it('rend les livres du groupe avec liens, statuts et avertissements échappés', () => {
    const current = makeBook({
      id: 'synthetic-current',
      title: 'Livre <i>synthétique</i>',
      slug: 'livre-"courant"',
      meta: { inOwnerLibrary: true, status: 'read' },
      saga: { name: 'Saga Synthétique', tome: '2' },
      info: { triggers: ['Violence <graphique>'] },
    });
    const other = makeBook({ meta: { inOwnerLibrary: false } });

    const html = renderSagaBooksHtml([current, other], 'synthetic-current');

    // Lien de consultation échappé.
    expect(html).toContain('href="/livres/livre-&quot;courant&quot;"');
    // Titre échappé.
    expect(html).toContain('&lt;i&gt;synthétique&lt;/i&gt;');
    expect(html).not.toContain('<i>synthétique</i>');
    // Tome et statut du livre courant.
    expect(html).toContain('<span class="book-saga-tome">tome 2</span>');
    expect(html).toContain('<span class="book-status-badge">Lu</span>');
    expect(html).toContain('is-current');
    expect(html).toContain('(cette fiche)');
    // Livre hors bibliothèque.
    expect(html).toContain('<span class="book-status-badge">Hors de ma bibliothèque</span>');
    // Avertissements échappés.
    expect(html).toContain('⚠ Violence &lt;graphique&gt;');
    expect(html).not.toContain('<graphique>');
  });
});
