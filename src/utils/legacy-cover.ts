const COLORS = ['#3a4d3c', '#5c4632', '#6b3f45', '#3d4f66', '#4a4130', '#54424f'] as const;

/** Reprend à l’identique la couleur déterministe des couvertures legacy. */
export function legacyCoverColor(seed: string): (typeof COLORS)[number] {
  let hash = 0;
  for (const character of seed) hash = (hash * 31 + character.charCodeAt(0)) | 0;
  return COLORS[Math.abs(hash) % COLORS.length];
}
