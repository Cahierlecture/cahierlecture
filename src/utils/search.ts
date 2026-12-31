export function normalizeSearch(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[œŒ]/g, 'oe')
    .replace(/[æÆ]/g, 'ae')
    .toLowerCase()
    .replace(/[’'`´]/g, ' ')
    .replace(/[-‐‑‒–—]/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

export function compactSearch(value: string): string {
  return normalizeSearch(value).replace(/\s/g, '');
}

export function includesQuery(text: string, query: string): boolean {
  const normalizedText = normalizeSearch(text);
  const normalizedQuery = normalizeSearch(query);
  if (!normalizedQuery) return true;
  return (
    normalizedText.includes(normalizedQuery) ||
    normalizedText.replace(/\s/g, '').includes(normalizedQuery.replace(/\s/g, ''))
  );
}

export function tokenize(value: string): string[] {
  const normalized = normalizeSearch(value);
  return normalized ? [...new Set(normalized.split(' '))] : [];
}

export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  if (a.length > 100 || b.length > 100) return Number.POSITIVE_INFINITY;

  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    const current = [i];
    for (let j = 1; j <= b.length; j += 1) {
      current[j] = Math.min(
        current[j - 1] + 1,
        previous[j] + 1,
        previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    previous = current;
  }
  return previous[b.length];
}

export function suggestTerm(input: string, terms: string[], maxDistance = 2): string | null {
  const normalized = normalizeSearch(input);
  if (!normalized || terms.includes(normalized)) return null;
  const allowed = Math.min(maxDistance, Math.max(1, Math.floor(normalized.length / 4)));
  let best: { term: string; distance: number } | null = null;

  for (const term of terms) {
    const distance = levenshtein(normalized, term);
    if (distance <= allowed && (!best || distance < best.distance)) best = { term, distance };
  }
  return best?.term ?? null;
}
