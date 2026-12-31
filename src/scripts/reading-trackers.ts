import {
  mergeLibraryBooks,
  type EvolvingBook,
  type LibraryOverrides,
  type ShelfBook,
  type ShelfStatus,
} from '../utils/library-model';
import { escapeHtml } from '../utils/library-renderer';
import { parseLibraryProps } from '../utils/library-props';
import {
  EVOLVING_LIBRARY_CHANNEL,
  EVOLVING_LIBRARY_STORAGE_KEY,
  readStoredLibraryOverrides,
  sanitizeLibraryOverrides,
} from '../utils/library-storage';
import { LOCAL_DATA_CHANNEL, STORAGE_KEYS, loadLocalBooks, mergeLocalBooks } from '../utils/local-store';
import {
  groupPublisherBooks,
  groupSagaBooks,
  type PublisherGroup,
  type SagaGroup,
} from '../utils/reading-selectors';
import { bookEditHref } from './continue-reading';

export const SAGA_STATUS_LABELS: Readonly<Record<ShelfStatus, string>> = {
  read: 'Lu',
  reading: 'En cours',
  pal: 'PAL',
  wishlist: 'Wishlist',
  abandoned: 'Abandonné',
};

export const SAGA_UNTRACKED_LABEL = 'Non suivi';

function plural(count: number, singular: string, pluralForm = `${singular}s`): string {
  return count > 1 ? pluralForm : singular;
}

/**
 * Rendu pur des groupes « Maisons d'édition » : uniquement des livres lus,
 * groupes triés par nombre décroissant puis nom, livres alphabétiques,
 * chaque titre pointe vers sa fiche#modifier.
 */
export function renderPublisherTrackerHtml(groups: PublisherGroup[]): string {
  if (groups.length === 0) {
    return '<p class="reading-tracker-empty">Aucun livre lu ne correspond à cette recherche.</p>';
  }
  const items = groups.map((group) => {
    const books = group.books.map((book) => (
      `<li class="publisher-book"><a href="${escapeHtml(bookEditHref(book))}">${escapeHtml(book.title)}</a> <span class="publisher-book-author">${escapeHtml(book.author)}</span></li>`
    )).join('');
    return `<section class="card publisher-group">
      <h3 class="publisher-group-name"><span>${escapeHtml(group.name)}</span> <span class="tracker-badge">${group.books.length} ${plural(group.books.length, 'livre')}</span></h3>
      <ul class="publisher-books">${books}</ul>
    </section>`;
  }).join('');
  return `<div class="publisher-groups">${items}</div>`;
}

function sagaTomeLabel(book: EvolvingBook): string {
  const tome = book.readingDetails?.saga?.tome ?? book.saga?.tome;
  return tome && tome.trim() ? `Tome ${escapeHtml(tome)}` : '';
}

/**
 * Rendu pur des groupes « Suivi des sagas » : tout le catalogue, tomes triés,
 * total déclaré, lus distincts, progression bornée 0–100 et tomes manquants
 * explicitement libellés comme absents du catalogue. Aucune saga n'est fusionnée.
 */
export function renderSagaTrackerHtml(groups: SagaGroup[]): string {
  if (groups.length === 0) {
    return '<p class="reading-tracker-empty">Aucune saga n’est référencée dans le catalogue.</p>';
  }
  const items = groups.map((group) => {
    const total = group.totalDeclared;
    const progress = group.progress === null ? null : Math.max(0, Math.min(100, Math.round(group.progress)));
    const books = group.books.map(({ book, status }) => {
      const tome = sagaTomeLabel(book);
      const statusLabel = status ? SAGA_STATUS_LABELS[status] : SAGA_UNTRACKED_LABEL;
      const statusClass = status ? ` tracker-status-${status}` : ' tracker-status-none';
      return `<li class="saga-book">${tome ? `<span class="saga-tome">${tome}</span> ` : ''}<a href="${escapeHtml(bookEditHref(book))}">${escapeHtml(book.title)}</a> <span class="tracker-badge${statusClass}">${escapeHtml(statusLabel)}</span></li>`;
    }).join('');
    // Les avertissements de cohérence sont conservés, jamais effacés ni inventés.
    const missingCount = group.missingFromCatalog;
    const missing = missingCount !== null && missingCount > 0
      ? `<p class="reading-tracker-warning">${missingCount} ${plural(missingCount, 'tome déclaré absent', 'tomes déclarés absents')} du catalogue.</p>`
      : '';
    const overflow = total !== null && group.books.length > total
      ? `<p class="reading-tracker-warning">Le catalogue référence ${group.books.length} ${plural(group.books.length, 'tome')} pour un total déclaré de ${total} : vérifiez la fiche de cette saga.</p>`
      : '';
    const unknownTotal = total === null
      ? '<p class="reading-tracker-warning">Total de tomes non déclaré : progression, dépassement et tomes manquants non calculés.</p>'
      : '';
    const progressLabel = total === null || progress === null
      ? `${group.readCount} ${plural(group.readCount, 'lu distinct', 'lus distincts')} · total de tomes non déclaré`
      : `${group.readCount} ${plural(group.readCount, 'lu distinct', 'lus distincts')} sur ${total} ${plural(total, 'tome déclaré', 'tomes déclarés')} · ${progress} %`;
    const progressBar = progress === null ? ''
      : `<div class="progressbar saga-progressbar" role="img" aria-label="Progression de la saga : ${progress} %"><div style="width:${progress}%"></div></div>`;
    return `<section class="card saga-group">
      <h3 class="saga-group-name">${escapeHtml(group.name)}</h3>
      <p class="saga-progress-label">${progressLabel}</p>
      ${progressBar}
      ${unknownTotal}${missing}${overflow}
      <ul class="saga-books">${books}</ul>
    </section>`;
  }).join('');
  return `<div class="saga-groups">${items}</div>`;
}

interface TrackerBooks {
  books: EvolvingBook[];
  shelfBooks: ShelfBook[];
  overrides: LibraryOverrides;
}

/** Fusionne catalogue, livres locaux et surcharges pour recalculer les trackers. */
function loadTrackerBooks(staticBooks: EvolvingBook[]): TrackerBooks {
  const books = mergeLocalBooks(staticBooks, loadLocalBooks());
  const validIds = new Set(books.map((book) => book.id));
  const overrides = sanitizeLibraryOverrides(readStoredLibraryOverrides().overrides, validIds);
  return { books, shelfBooks: mergeLibraryBooks(books, overrides), overrides };
}

function watchTrackerEvents(refresh: (message: string) => void): void {
  window.addEventListener('storage', (event) => {
    if (event.key !== EVOLVING_LIBRARY_STORAGE_KEY && event.key !== STORAGE_KEYS.ownerBooks && event.key !== null) return;
    refresh('Les données locales ont été rechargées depuis un autre onglet.');
  });
  window.addEventListener(EVOLVING_LIBRARY_CHANNEL, () => {
    refresh('Les suivis locaux ont été recalculés dans ce navigateur.');
  });
  window.addEventListener(LOCAL_DATA_CHANNEL, (event) => {
    const detail = (event as CustomEvent<{ key?: string }>).detail;
    if (detail?.key && detail.key !== STORAGE_KEYS.ownerBooks) return;
    refresh('Les livres locaux ont été recalculés dans ce navigateur.');
  });
}

export function initReadingTrackers(): void {
  document.querySelectorAll<HTMLElement>('[data-publisher-tracker]').forEach((outer) => {
    if (outer.dataset.trackerInitialized === 'true') return;
    outer.dataset.trackerInitialized = 'true';
    const root = outer.querySelector<HTMLElement>('[data-publisher-root]');
    const status = outer.querySelector<HTMLElement>('[data-publisher-status]');
    const input = outer.querySelector<HTMLInputElement>('[data-publisher-search]');
    const props = parseLibraryProps(outer);
    if (!root || !props) return;
    const staticBooks = props.books.slice();
    let query = '';
    const render = (message = '') => {
      const { shelfBooks } = loadTrackerBooks(staticBooks);
      root.innerHTML = renderPublisherTrackerHtml(groupPublisherBooks(shelfBooks, query));
      if (status) status.textContent = message;
    };
    input?.addEventListener('input', () => {
      query = input.value;
      render();
    });
    watchTrackerEvents(render);
    render();
  });

  document.querySelectorAll<HTMLElement>('[data-saga-tracker]').forEach((outer) => {
    if (outer.dataset.trackerInitialized === 'true') return;
    outer.dataset.trackerInitialized = 'true';
    const root = outer.querySelector<HTMLElement>('[data-saga-root]');
    const status = outer.querySelector<HTMLElement>('[data-saga-status]');
    const props = parseLibraryProps(outer);
    if (!root || !props) return;
    const staticBooks = props.books.slice();
    const render = (message = '') => {
      const { books, overrides } = loadTrackerBooks(staticBooks);
      root.innerHTML = renderSagaTrackerHtml(groupSagaBooks(books, overrides));
      if (status) status.textContent = message;
    };
    watchTrackerEvents(render);
    render();
  });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initReadingTrackers, { once: true });
  else initReadingTrackers();
}
