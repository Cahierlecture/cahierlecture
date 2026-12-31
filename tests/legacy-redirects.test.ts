import { describe, expect, it } from 'vitest';
import type { BookEntry } from '../src/utils/content';
import { buildLegacyRedirects } from '../src/utils/legacy-redirects';

// Fixtures purement synthétiques : aucun identifiant ou slug réel.
function makeBook(id: string, slug: string, legacyId = id, mergedIds: string[] = []): BookEntry {
  return {
    data: { id, legacyId, slug, aliases: [], mergedIds },
  } as unknown as BookEntry;
}

describe('buildLegacyRedirects — identifiants fusionnés', () => {
  it('redirige les identifiants actuel, historique et fusionné vers la fiche canonique', () => {
    const redirects = buildLegacyRedirects([
      makeBook('current-id', 'canonical-book', 'historical-id', ['merged-id']),
    ], [], []);

    expect(redirects).toContainEqual({ from: '#book-current-id', to: '/livres/canonical-book' });
    expect(redirects).toContainEqual({ from: '#book-historical-id', to: '/livres/canonical-book' });
    expect(redirects).toContainEqual({ from: '#book-merged-id', to: '/livres/canonical-book' });
  });

  it('refuse de choisir silencieusement en cas de conflit', () => {
    expect(() => buildLegacyRedirects([
      makeBook('shared-id', 'first-book'),
      makeBook('shared-id', 'second-book'),
    ], [], [])).toThrow(/conflictuelle/);
  });
});
