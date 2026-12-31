import type { LegacyRedirect } from '../utils/legacy-redirects';

const supportedPrefixes = ['#book-', '#review-', '#profile-', '#autoauthor-'];

function safeInternalPath(value: string): string | null {
  if (!value.startsWith('/') || value.startsWith('//')) return null;
  try {
    const target = new URL(value, window.location.origin);
    return target.origin === window.location.origin ? `${target.pathname}${target.search}` : null;
  } catch {
    return null;
  }
}

/** Redirige les anciens liens à fragment sans jamais utiliser de HTML injecté. */
export function initLegacyRedirects(): void {
  const hash = window.location.hash;
  if (!supportedPrefixes.some((prefix) => hash.startsWith(prefix))) return;

  void fetch('/legacy-redirects.json')
    .then((response) => {
      if (!response.ok) throw new Error('Table de redirection indisponible');
      return response.json() as Promise<unknown>;
    })
    .then((value: unknown) => {
      if (!Array.isArray(value)) return;
      const redirects = value.filter((entry): entry is LegacyRedirect => (
        Boolean(entry) && typeof entry === 'object'
        && typeof (entry as LegacyRedirect).from === 'string'
        && typeof (entry as LegacyRedirect).to === 'string'
      ));
      let decodedHash = hash;
      try {
        decodedHash = decodeURIComponent(hash);
      } catch {
        // Conserver le fragment brut si son encodage est invalide.
      }
      const matches = redirects.filter((entry) => entry.from === hash || entry.from === decodedHash);
      const destinations = [...new Set(matches.map((entry) => entry.to))];
      // En cas de table corrompue ou de conflit, ne pas choisir au hasard.
      const target = destinations.length === 1 ? safeInternalPath(destinations[0]) : null;
      if (target) window.location.replace(target);
    })
    .catch(() => {
      // L’ancien lien reste sans redirection si la table ne peut pas être lue.
      // Les pages statiques et la recherche restent utilisables.
    });
}
