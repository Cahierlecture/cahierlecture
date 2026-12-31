import { timestamp } from './dates';
import { includesQuery, normalizeSearch, tokenize } from './search';
import type { SearchItem, SearchItemType } from './search-index';

export interface SearchState {
  q: string;
  type: 'tous' | SearchItemType;
  genre: string;
  note: string;
  annee: string;
  format: string;
  saga: string;
  adaptation: string;
  offert: string;
  servicePress: string;
  tri: 'recents' | 'lecture' | 'note' | 'titre' | 'auteur';
  page: number;
}

export const defaultSearchState: SearchState = {
  q: '',
  type: 'tous',
  genre: '',
  note: '',
  annee: '',
  format: '',
  saga: '',
  adaptation: '',
  offert: '',
  servicePress: '',
  tri: 'recents',
  page: 1,
};

const types = new Set(['tous', 'livres', 'avis', 'auteurs']);
const sorts = new Set(['recents', 'lecture', 'note', 'titre', 'auteur']);
const formats = new Set(['', 'papier', 'numerique', 'audio', 'inconnu']);
const flags = new Set(['', 'oui', 'non']);

function stringParam(params: URLSearchParams, key: string, maxLength = 100): string {
  return (params.get(key) ?? '').slice(0, maxLength);
}

export function readSearchState(params: URLSearchParams): SearchState {
  const type = stringParam(params, 'type', 20);
  const tri = stringParam(params, 'tri', 20);
  const format = stringParam(params, 'format', 20);
  const saga = stringParam(params, 'saga', 3);
  const adaptation = stringParam(params, 'adaptation', 3);
  const offert = stringParam(params, 'offert', 3);
  const servicePress = stringParam(params, 'servicePress', 3);
  const page = Number(params.get('page') ?? '1');

  return {
    q: stringParam(params, 'q'),
    type: types.has(type) ? type as SearchState['type'] : 'tous',
    genre: stringParam(params, 'genre', 80),
    note: stringParam(params, 'note', 3),
    annee: stringParam(params, 'annee', 4),
    format: formats.has(format) ? format : '',
    saga: flags.has(saga) ? saga : '',
    adaptation: flags.has(adaptation) ? adaptation : '',
    offert: flags.has(offert) ? offert : '',
    servicePress: flags.has(servicePress) ? servicePress : '',
    tri: sorts.has(tri) ? tri as SearchState['tri'] : 'recents',
    page: Number.isInteger(page) && page > 0 ? Math.min(page, 100000) : 1,
  };
}

export function searchStateParams(state: SearchState): URLSearchParams {
  const params = new URLSearchParams();
  const entries: Array<[keyof SearchState, string]> = [
    ['q', state.q],
    ['type', state.type],
    ['genre', state.genre],
    ['note', state.note],
    ['annee', state.annee],
    ['format', state.format],
    ['saga', state.saga],
    ['adaptation', state.adaptation],
    ['offert', state.offert],
    ['servicePress', state.servicePress],
    ['tri', state.tri],
  ];
  for (const [key, value] of entries) {
    if (value && !(key === 'type' && value === 'tous') && !(key === 'tri' && value === 'recents')) {
      params.set(key, value);
    }
  }
  if (state.page > 1) params.set('page', String(state.page));
  return params;
}

function flagMatches(actual: boolean, expected: string): boolean {
  if (!expected) return true;
  return expected === 'oui' ? actual : !actual;
}

export function filterSearchItems(items: SearchItem[], state: SearchState): SearchItem[] {
  const queryTokens = tokenize(state.q);
  const genre = normalizeSearch(state.genre);
  const minimumRating = Number(state.note) || 0;
  const year = Number(state.annee) || 0;

  return items.filter((item) => {
    if (state.type !== 'tous' && item.type !== state.type) return false;
    if (queryTokens.length && !queryTokens.every((token) => includesQuery(item.normalizedText, token))) return false;
    if (genre && !item.genres.some((value) => normalizeSearch(value) === genre)) return false;
    if (minimumRating && (item.rating ?? 0) < minimumRating) return false;
    if (year && !item.years.includes(year)) return false;
    if (state.format && item.format !== state.format) return false;
    if (!flagMatches(item.saga, state.saga)) return false;
    if (!flagMatches(item.adaptation, state.adaptation)) return false;
    if (!flagMatches(item.gift, state.offert)) return false;
    if (!flagMatches(item.servicePress, state.servicePress)) return false;
    return true;
  });
}

export function sortSearchItems(items: SearchItem[], sort: SearchState['tri']): SearchItem[] {
  return [...items].sort((a, b) => {
    if (sort === 'titre') return a.title.localeCompare(b.title, 'fr') || a.subtitle.localeCompare(b.subtitle, 'fr');
    if (sort === 'auteur') return a.subtitle.localeCompare(b.subtitle, 'fr') || a.title.localeCompare(b.title, 'fr');
    if (sort === 'note') return (b.rating ?? -1) - (a.rating ?? -1) || a.title.localeCompare(b.title, 'fr');
    if (sort === 'lecture') {
      return timestamp(b.readAt) - timestamp(a.readAt)
        || timestamp(b.publishedAt) - timestamp(a.publishedAt)
        || (b.order ?? -1) - (a.order ?? -1)
        || a.title.localeCompare(b.title, 'fr');
    }
    return timestamp(b.publishedAt) - timestamp(a.publishedAt)
      || timestamp(b.readAt) - timestamp(a.readAt)
      || (b.order ?? -1) - (a.order ?? -1)
      || a.title.localeCompare(b.title, 'fr');
  });
}

export function paginateSearch(items: SearchItem[], page: number, pageSize = 12) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  return {
    currentPage,
    totalPages,
    totalItems: items.length,
    items: items.slice((currentPage - 1) * pageSize, currentPage * pageSize),
  };
}
