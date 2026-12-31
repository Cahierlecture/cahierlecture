import { formatDate } from '../utils/dates';
import {
  defaultSearchState,
  filterSearchItems,
  paginateSearch,
  readSearchState,
  searchStateParams,
  sortSearchItems,
  type SearchState,
} from '../utils/search-engine';
import { suggestTerm, tokenize } from '../utils/search';
import type { SearchItem } from '../utils/search-index';

function element<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function initSearch(): void {
  const form = document.querySelector<HTMLFormElement>('[data-search-form]');
  const results = document.querySelector<HTMLElement>('[data-search-results]');
  const status = document.querySelector<HTMLElement>('[data-search-status]');
  const activeFilters = document.querySelector<HTMLElement>('[data-active-filters]');
  const suggestions = document.querySelector<HTMLElement>('[data-search-suggestions]');
  const pagination = document.querySelector<HTMLElement>('[data-search-pagination]');
  if (!form || !results || !status || !activeFilters || !suggestions || !pagination) return;

  let state = readSearchState(new URLSearchParams(window.location.search));
  let itemsPromise: Promise<SearchItem[]> | null = null;
  let allTerms: string[] = [];

  const loadItems = () => {
    itemsPromise ??= fetch('/search-index.json')
      .then((response) => {
        if (!response.ok) throw new Error('Index indisponible');
        return response.json() as Promise<SearchItem[]>;
      })
      .then((items) => {
        if (!Array.isArray(items)) throw new Error('Index invalide');
        allTerms = [...new Set(items.flatMap((item) => item.terms))].sort();
        populateOptions(items);
        return items;
      });
    return itemsPromise;
  };

  const populateOptions = (items: SearchItem[]) => {
    const genreSelect = form.querySelector<HTMLSelectElement>('[data-dynamic-genres]');
    const yearSelect = form.querySelector<HTMLSelectElement>('[data-dynamic-years]');
    if (genreSelect) {
      const genres = [...new Set(items.flatMap((item) => item.genres))].sort((a, b) => a.localeCompare(b, 'fr'));
      genreSelect.replaceChildren(new Option('Tous les genres', ''), ...genres.map((genre) => new Option(genre, genre)));
      genreSelect.value = state.genre;
    }
    if (yearSelect) {
      const years = [...new Set(items.flatMap((item) => item.years))].sort((a, b) => b - a);
      yearSelect.replaceChildren(new Option('Toutes les années', ''), ...years.map((year) => new Option(String(year), String(year))));
      yearSelect.value = state.annee;
    }
  };

  const syncForm = () => {
    for (const [key, value] of Object.entries(state)) {
      if (key === 'page') continue;
      const field = form.elements.namedItem(key);
      if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement) {
        field.value = String(value);
      }
    }
  };

  const formParams = () => {
    const params = new URLSearchParams();
    new FormData(form).forEach((value, key) => {
      if (typeof value === 'string') params.append(key, value);
    });
    return params;
  };

  const updateUrl = (mode: 'push' | 'replace' | 'none') => {
    if (mode === 'none') return;
    const params = searchStateParams(state);
    const url = `${window.location.pathname}${params.size ? `?${params}` : ''}`;
    window.history[`${mode}State`]({ search: true }, '', url);
  };

  const renderActiveFilters = () => {
    activeFilters.replaceChildren();
    const labels: Array<[keyof SearchState, string, string]> = [
      ['q', 'Recherche', state.q],
      ['type', 'Type', state.type === 'tous' ? '' : state.type],
      ['genre', 'Genre', state.genre],
      ['note', 'Note min.', state.note],
      ['annee', 'Année', state.annee],
      ['format', 'Format', state.format],
      ['saga', 'Saga', state.saga],
      ['adaptation', 'Adaptation', state.adaptation],
      ['offert', 'Offert', state.offert],
      ['servicePress', 'Service presse', state.servicePress],
    ];
    for (const [key, label, value] of labels) {
      if (!value) continue;
      const button = element('button', 'chip filter-chip', `${label} : ${value} ×`);
      button.type = 'button';
      button.setAttribute('aria-label', `Retirer le filtre ${label} : ${value}`);
      button.addEventListener('click', () => {
        if (key === 'type') state.type = 'tous';
        else if (key === 'q' || key === 'genre' || key === 'note' || key === 'annee' || key === 'format' || key === 'saga' || key === 'adaptation' || key === 'offert' || key === 'servicePress') {
          state[key] = '';
        }
        state.page = 1;
        syncForm();
        void render('push');
      });
      activeFilters.append(button);
    }
  };

  const renderSuggestions = (items: SearchItem[]) => {
    suggestions.replaceChildren();
    if (!state.q || items.length > 0) return;
    const candidates = tokenize(state.q)
      .map((token) => suggestTerm(token, allTerms))
      .filter((value): value is string => Boolean(value))
      .filter((value, index, values) => values.indexOf(value) === index)
      .slice(0, 3);
    if (!candidates.length) return;
    suggestions.append(element('span', '', 'Vouliez-vous dire :'));
    for (const candidate of candidates) {
      const button = element('button', 'chip filter-chip', candidate);
      button.type = 'button';
      button.addEventListener('click', () => {
        state.q = candidate;
        state.page = 1;
        syncForm();
        void render('push');
      });
      suggestions.append(button);
    }
  };

  const renderResults = (items: SearchItem[]) => {
    results.replaceChildren();
    if (!items.length) {
      const empty = element('div', 'empty empty-state');
      empty.append(element('h2', '', 'Aucun résultat'));
      empty.append(element('p', '', 'Essaie une autre orthographe, retire un filtre ou repars de tous les contenus.'));
      const reset = element('button', 'button btn btn-ghost', 'Réinitialiser la recherche');
      reset.type = 'button';
      reset.addEventListener('click', resetSearch);
      empty.append(reset);
      results.append(empty);
      return;
    }

    const typeLabels = { livres: 'Livre', avis: 'Avis', auteurs: 'Auteur / autrice' };
    for (const item of items) {
      const article = element('article', 'card search-result');
      const heading = element('h2');
      const link = element('a', '', item.title);
      link.href = item.url;
      heading.append(link);
      article.append(element('p', 'eyebrow', typeLabels[item.type]), heading);
      if (item.subtitle) article.append(element('p', 'book-author', item.subtitle));
      if (item.description) article.append(element('p', '', item.description));
      const metadata = [
        item.genres.join(' · '),
        item.rating !== undefined ? `Note : ${item.rating.toLocaleString('fr-FR')} sur 5` : '',
        item.publishedAt ? `Publié le ${formatDate(item.publishedAt)}` : item.readAt ? `Lu le ${formatDate(item.readAt)}` : '',
      ].filter(Boolean).join(' — ');
      if (metadata) article.append(element('p', 'review-meta', metadata));
      const more = element('a', 'text-link', 'Voir la fiche →');
      more.href = item.url;
      article.append(more);
      results.append(article);
    }
  };

  const renderPagination = (currentPage: number, totalPages: number) => {
    pagination.replaceChildren();
    if (totalPages <= 1) return;
    const previous = element('button', 'button btn btn-ghost', '← Précédent');
    previous.type = 'button';
    previous.disabled = currentPage <= 1;
    previous.addEventListener('click', () => {
      state.page = Math.max(1, currentPage - 1);
      void render('push');
    });
    const next = element('button', 'button btn btn-ghost', 'Suivant →');
    next.type = 'button';
    next.disabled = currentPage >= totalPages;
    next.addEventListener('click', () => {
      state.page = Math.min(totalPages, currentPage + 1);
      void render('push');
    });
    pagination.append(previous, element('span', '', `Page ${currentPage} / ${totalPages}`), next);
  };

  const render = async (mode: 'push' | 'replace' | 'none' = 'none') => {
    updateUrl(mode);
    status.textContent = 'Recherche en cours…';
    renderActiveFilters();
    try {
      const allItems = await loadItems();
      const filtered = sortSearchItems(filterSearchItems(allItems, state), state.tri);
      const page = paginateSearch(filtered, state.page);
      if (page.currentPage !== state.page) {
        state.page = page.currentPage;
        updateUrl('replace');
      }
      status.textContent = `${page.totalItems} résultat${page.totalItems > 1 ? 's' : ''} — page ${page.currentPage} / ${page.totalPages}`;
      renderResults(page.items);
      renderSuggestions(filtered);
      renderPagination(page.currentPage, page.totalPages);
    } catch {
      status.textContent = 'L’index de recherche n’a pas pu être chargé. Tu peux réessayer ou parcourir les pages statiques.';
      results.replaceChildren();
      pagination.replaceChildren();
    }
  };

  function resetSearch() {
    state = { ...defaultSearchState };
    syncForm();
    void render('push');
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    state = readSearchState(formParams());
    void render('push');
  });

  form.addEventListener('change', (event) => {
    if ((event.target as HTMLElement).matches('select')) form.requestSubmit();
  });

  form.querySelector('[data-search-reset]')?.addEventListener('click', resetSearch);
  window.addEventListener('popstate', () => {
    state = readSearchState(new URLSearchParams(window.location.search));
    syncForm();
    void render('none');
  });

  syncForm();
  void render('none');
}
