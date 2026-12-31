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
  computeWorldMapData,
  renderWorldMapHtml,
  type WorldMapLayer,
} from '../utils/world-map';

interface WorldMapLocalBooks {
  books: ShelfBook[];
  overrideCount: number;
}

function isWorldMapLayer(value: string | undefined): value is WorldMapLayer {
  return value === 'pays' || value === 'nationaliteAuteur';
}

export function initWorldMapPanels(): void {
  document.querySelectorAll<HTMLElement>('[data-world-map-panel]').forEach((outer) => {
    if (outer.dataset.worldMapInitialized === 'true') return;
    outer.dataset.worldMapInitialized = 'true';
    const root = outer.querySelector<HTMLElement>('[data-world-map-root]');
    const status = outer.querySelector<HTMLElement>('[data-world-map-status]');
    const props = parseLibraryProps(outer);
    if (!root) return;
    if (!props) {
      root.innerHTML = '<p class="validation-warning">La mapmonde interactive n’a pas pu être initialisée. La couche source rendue côté serveur reste lisible.</p>';
      return;
    }

    const staticBooks = props.books.slice();
    let layer: WorldMapLayer = 'pays';

    const loadLocalWorldMapBooks = (): WorldMapLocalBooks => {
      const booksWithLocal = mergeLocalBooks(staticBooks, loadLocalBooks());
      const validBookIds = new Set(booksWithLocal.map((book) => book.id));
      const overrides = loadStoredLibraryOverrides(validBookIds);
      return {
        books: mergeLibraryBooks(booksWithLocal, overrides),
        overrideCount: Object.keys(overrides).length,
      };
    };

    const render = (message = '', focusLayer = false) => {
      const local = loadLocalWorldMapBooks();
      const data = computeWorldMapData(local.books, layer);
      root.innerHTML = renderWorldMapHtml(data, { localOverrideCount: local.overrideCount });
      if (status) status.textContent = message;
      if (focusLayer) {
        root.querySelector<HTMLButtonElement>(`[data-world-map-layer="${layer}"]`)?.focus({ preventScroll: true });
      }
    };

    outer.addEventListener('click', (event) => {
      if (!(event.target instanceof Element)) return;
      const button = event.target.closest<HTMLButtonElement>('[data-world-map-layer]');
      const nextLayer = button?.dataset.worldMapLayer;
      if (!button || !outer.contains(button) || !isWorldMapLayer(nextLayer)) return;
      layer = nextLayer;
      render('', true);
    });

    window.addEventListener('storage', (event) => {
      if (event.key !== EVOLVING_LIBRARY_STORAGE_KEY && event.key !== STORAGE_KEYS.ownerBooks && event.key !== null) return;
      render('La mapmonde a été recalculée avec les données locales d’un autre onglet.');
    });
    window.addEventListener(EVOLVING_LIBRARY_CHANNEL, () => {
      render('La mapmonde a été recalculée avec les suivis locaux de ce navigateur.');
    });
    window.addEventListener(LOCAL_DATA_CHANNEL, (event) => {
      const detail = (event as CustomEvent<{ key?: string }>).detail;
      if (detail?.key && detail.key !== STORAGE_KEYS.ownerBooks) return;
      render('La mapmonde inclut maintenant les ajouts locaux et leurs informations éventuelles.');
    });

    render();
  });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initWorldMapPanels, { once: true });
  else initWorldMapPanels();
}
