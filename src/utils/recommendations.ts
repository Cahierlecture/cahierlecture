import type { DiscoverPreferences } from './local-store';
import { mergeLibraryBooks, type EvolvingBook, type LibraryOverrides, type ShelfBook } from './library-model';

export const DISCOVER_GENRES = [
  'Fantasy',
  'Romance',
  'Thriller / Policier',
  'Historique',
  'Science-fiction',
  'Horreur',
  'Poésie',
  'Développement personnel',
  'Young Adult',
  'Biographie',
  'Contemporain',
  'Classique',
] as const;

export type DiscoverLength = DiscoverPreferences['length'];
export interface Recommendation {
  book: EvolvingBook;
  score: number;
  reasons: string[];
  directGenre: boolean;
}

export function normalizeRecommendationText(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

const GENRE_FAMILIES: Record<string, string[]> = {
  fantasy: ['fantasy', 'fantastique', 'fantasy romance'],
  romance: ['romance', 'feel good', 'feelgood', 'romance contemporaine'],
  thriller: ['thriller', 'policier', 'polar', 'suspense', 'thriller policier'],
  historique: ['historique', 'histoire', 'roman historique'],
  scienceFiction: ['science fiction', 'sf', 'anticipation', 'dystopie'],
  horreur: ['horreur', 'epouvante', 'thriller horreur'],
  poesie: ['poesie', 'poeme', 'recueil de poetry'],
  developpementPersonnel: ['developpement personnel', 'self help', 'essai'],
  youngAdult: ['young adult', 'ya', 'adolescent'],
  biographie: ['biographie', 'autobiographie', 'memoire', 'temoignage'],
  contemporain: ['contemporain', 'roman contemporain', 'contemporary'],
  classique: ['classique', 'classiques', 'patrimoine'],
};

const SELECTED_FAMILY: Record<string, string> = {
  fantasy: 'fantasy',
  romance: 'romance',
  'thriller policier': 'thriller',
  historique: 'historique',
  'science fiction': 'scienceFiction',
  horreur: 'horreur',
  'poesie': 'poesie',
  'developpement personnel': 'developpementPersonnel',
  'young adult': 'youngAdult',
  biographie: 'biographie',
  contemporain: 'contemporain',
  classique: 'classique',
};

function familyForGenre(genre: string): string | undefined {
  const normalized = normalizeRecommendationText(genre);
  if (SELECTED_FAMILY[normalized]) return SELECTED_FAMILY[normalized];
  for (const [family, keywords] of Object.entries(GENRE_FAMILIES)) {
    if (keywords.some((keyword) => normalized === normalizeRecommendationText(keyword))) return family;
  }
  return undefined;
}

export function genreMatchKind(bookGenres: string[], selectedGenre: string): 'direct' | 'family' | undefined {
  const selected = normalizeRecommendationText(selectedGenre);
  const selectedFamily = familyForGenre(selectedGenre);
  for (const genre of bookGenres) {
    const normalized = normalizeRecommendationText(genre);
    // Une égalité normalisée évite notamment le faux rapprochement Roman/Romance
    // présent dans l'ancien calcul par inclusion de chaînes.
    if (normalized === selected) return 'direct';
    if (selectedFamily && familyForGenre(genre) === selectedFamily) return 'family';
  }
  return undefined;
}

export function matchesLength(pages: number | undefined, length: DiscoverLength): boolean {
  if (!length) return true;
  if (!pages || pages <= 0) return false;
  if (length === 'court') return pages < 250;
  if (length === 'moyen') return pages >= 250 && pages <= 450;
  return pages > 450;
}

function readGenreFamilies(readBooks: ShelfBook[]): Set<string> {
  const families = new Set<string>();
  for (const book of readBooks) {
    for (const genre of book.genres) {
      const family = familyForGenre(genre);
      if (family) families.add(family);
    }
  }
  return families;
}

function readThemes(readBooks: ShelfBook[]): Set<string> {
  const themes = new Set<string>();
  for (const book of readBooks) {
    for (const theme of book.info?.themes ?? []) themes.add(normalizeRecommendationText(theme));
  }
  return themes;
}

export function recommendBooks(
  books: EvolvingBook[],
  overrides: LibraryOverrides,
  preferences: DiscoverPreferences,
  limit = 20,
): Recommendation[] {
  const library = mergeLibraryBooks(books, overrides);
  const libraryIds = new Set(library.map((book) => book.id));
  const readBooks = library.filter((book) => book.entry.status === 'read');
  const selectedGenres = preferences.genres.filter((genre) => DISCOVER_GENRES.includes(genre as (typeof DISCOVER_GENRES)[number]));
  const historyFamilies = readGenreFamilies(readBooks);
  const historyThemes = readThemes(readBooks);

  const candidates = books.filter((book) => {
    if (libraryIds.has(book.id) || book.local) return false;
    if (!selectedGenres.length) return true;
    return selectedGenres.some((genre) => genreMatchKind(book.genres, genre));
  });

  return candidates.map((book) => {
    let score = 0;
    const reasons: string[] = [];
    let directGenre = false;
    if (selectedGenres.length) {
      const matches = selectedGenres.map((genre) => ({ genre, kind: genreMatchKind(book.genres, genre) })).filter((match) => match.kind);
      const direct = matches.find((match) => match.kind === 'direct');
      const family = matches.find((match) => match.kind === 'family');
      if (direct) {
        directGenre = true;
        score += 50;
        reasons.push(`Genre choisi : ${direct.genre}`);
      } else if (family) {
        score += 30;
        reasons.push(`Famille de genre proche : ${family.genre}`);
      }
    }

    if (preferences.length) {
      if (matchesLength(book.pages, preferences.length)) {
        score += 20;
        reasons.push(`Longueur demandée (${book.pages} pages)`);
      } else if (book.pages) {
        reasons.push(`Longueur différente (${book.pages} pages)`);
      } else {
        reasons.push('Longueur non renseignée');
      }
    }

    const bookFamilies = new Set(book.genres.map(familyForGenre).filter((family): family is string => Boolean(family)));
    const familyOverlap = [...bookFamilies].filter((family) => historyFamilies.has(family)).length;
    if (familyOverlap) {
      const points = Math.min(15, familyOverlap * 5);
      score += points;
      reasons.push('Proche des genres de tes lectures');
    }
    const themeOverlap = (book.info?.themes ?? []).filter((theme) => historyThemes.has(normalizeRecommendationText(theme))).length;
    if (themeOverlap) {
      score += Math.min(15, themeOverlap * 5);
      reasons.push('Thèmes déjà présents dans tes lectures');
    }
    if (!reasons.length) reasons.push('À découvrir sans affinité suffisamment documentée');
    return { book, score: Math.min(100, Math.round(score)), reasons: reasons.slice(0, 4), directGenre };
  }).sort((a, b) => b.score - a.score || a.book.title.localeCompare(b.book.title, 'fr')).slice(0, Math.max(0, limit));
}
