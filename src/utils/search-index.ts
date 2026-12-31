export type SearchItemType = 'livres' | 'avis' | 'auteurs';

export interface SearchItem {
  id: string;
  type: SearchItemType;
  title: string;
  subtitle: string;
  description: string;
  url: string;
  genres: string[];
  rating?: number;
  years: number[];
  publishedAt?: string;
  readAt?: string;
  order?: number;
  format: string;
  saga: boolean;
  adaptation: boolean;
  gift: boolean;
  servicePress: boolean;
  normalizedText: string;
  terms: string[];
}

export type SearchIndex = SearchItem[];
