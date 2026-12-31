import { OWNER_SOURCE } from '../generated/owner-meta';
import { mergeLibraryBooks, type ShelfBook } from '../utils/library-model';
import { parseLibraryProps } from '../utils/library-props';
import {
  EVOLVING_LIBRARY_CHANNEL,
  EVOLVING_LIBRARY_STORAGE_KEY,
  loadStoredLibraryOverrides,
} from '../utils/library-storage';
import {
  LOCAL_DATA_CHANNEL,
  STORAGE_KEYS,
  loadLocalBooks,
  mergeLocalBooks,
} from '../utils/local-store';
import {
  computeReadingStats,
  createLocalStatisticsView,
  renderStatisticsHtml,
  type StatisticsYear,
} from '../utils/reading-stats';

interface LocalStatisticsBooks {
  additions: ShelfBook[];
  modifiedSource: ShelfBook[];
  overrideCount: number;
}

export function initStatisticsPanels(): void {
  document.querySelectorAll<HTMLElement>('[data-statistics-panel]').forEach((outer) => {
    if (outer.dataset.statisticsInitialized === 'true') return;
    outer.dataset.statisticsInitialized = 'true';
    const root = outer.querySelector<HTMLElement>('[data-statistics-root]');
    const status = outer.querySelector<HTMLElement>('[data-statistics-status]');
    const props = parseLibraryProps(outer);
    if (!root) return;
    if (!props) {
      root.innerHTML = '<p class="validation-warning">Les statistiques interactives n’ont pas pu être initialisées. Les données source rendues côté serveur restent lisibles.</p>';
      return;
    }

    const staticBooks = props.books.slice();
    // Les totaux globaux décrivent toujours la sauvegarde source. Les surcharges
    // et les ajouts sont calculés après fusion, mais présentés dans leur propre carte.
    const sourceBooks = mergeLibraryBooks(staticBooks);
    let selectedYear: StatisticsYear = 'all';

    const loadLocalStatisticsBooks = (): LocalStatisticsBooks => {
      const booksWithLocal = mergeLocalBooks(staticBooks, loadLocalBooks());
      const validBookIds = new Set(booksWithLocal.map((book) => book.id));
      const overrides = loadStoredLibraryOverrides(validBookIds);
      const merged = mergeLibraryBooks(booksWithLocal, overrides);
      const additions = merged.filter((book) => book.local || (!book.meta.inOwnerLibrary && Boolean(overrides[book.id])));
      const additionIds = new Set(additions.map((book) => book.id));
      const modifiedSource = merged.filter((book) => !additionIds.has(book.id) && Boolean(overrides[book.id]));
      return { additions, modifiedSource, overrideCount: Object.keys(overrides).length };
    };

    const render = (message = '', focusYear = false) => {
      let stats = computeReadingStats(sourceBooks, props.reviews, {
        year: selectedYear,
        commonReads: props.source.commonReads,
        readingLogCount: OWNER_SOURCE.emptyCounts.readingLogs,
        sourceAuthorCount: OWNER_SOURCE.uniqueAuthorsRead,
      });
      if (selectedYear !== 'all' && !stats.temporal.years.includes(selectedYear)) {
        selectedYear = 'all';
        stats = computeReadingStats(sourceBooks, props.reviews, {
          year: selectedYear,
          commonReads: props.source.commonReads,
          readingLogCount: OWNER_SOURCE.emptyCounts.readingLogs,
          sourceAuthorCount: OWNER_SOURCE.uniqueAuthorsRead,
        });
      }
      const localBooks = loadLocalStatisticsBooks();
      root.innerHTML = renderStatisticsHtml(stats, {
        local: createLocalStatisticsView(localBooks.additions, localBooks.modifiedSource, localBooks.overrideCount),
      });
      if (status) status.textContent = message;
      if (focusYear) {
        root.querySelector<HTMLSelectElement>('[data-statistics-year]')?.focus({ preventScroll: true });
      }
    };

    outer.addEventListener('change', (event) => {
      if (!(event.target instanceof HTMLSelectElement) || !event.target.matches('[data-statistics-year]')) return;
      const raw = event.target.value;
      const year = raw === 'all' ? 'all' : Number(raw);
      selectedYear = year === 'all' || (Number.isInteger(year) && year > 0) ? year : 'all';
      render('', true);
    });

    window.addEventListener('storage', (event) => {
      if (event.key !== EVOLVING_LIBRARY_STORAGE_KEY && event.key !== STORAGE_KEYS.ownerBooks && event.key !== null) return;
      render('Les données locales ont été rechargées depuis un autre onglet. Les totaux source restent inchangés.');
    });
    window.addEventListener(EVOLVING_LIBRARY_CHANNEL, () => {
      render('Les suivis locaux ont été recalculés dans ce navigateur. Les totaux source restent inchangés.');
    });
    window.addEventListener(LOCAL_DATA_CHANNEL, (event) => {
      const detail = (event as CustomEvent<{ key?: string }>).detail;
      if (detail?.key && detail.key !== STORAGE_KEYS.ownerBooks) return;
      render('Les ajouts locaux ont été recalculés dans ce navigateur, séparément de la source.');
    });

    render();
  });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initStatisticsPanels, { once: true });
  else initStatisticsPanels();
}
