import {
  EVOLVING_LIBRARY_CHANNEL,
  EVOLVING_LIBRARY_STORAGE_KEY,
  loadStoredLibraryOverrides,
} from '../utils/library-storage';
import {
  LOCAL_DATA_CHANNEL,
  STORAGE_KEYS,
  loadDiscoverPreferences,
  loadLocalBooks,
  mergeLocalBooks,
  saveDiscoverPreferences,
  setStoredBookStatus,
  type DiscoverPreferences,
} from '../utils/local-store';
import type { EvolvingLibraryProps, LibraryOverrides, ShelfStatus } from '../utils/library-model';
import { STORAGE_LOCK_UNAVAILABLE_MESSAGE, storageLockAvailable } from '../utils/storage-lock';
import { recommendBooks } from '../utils/recommendations';
import { recommendationCardsHtml } from '../utils/recommendation-renderer';

export function initDiscoverRecommendations(): void {
  document.querySelectorAll<HTMLElement>('[data-discover-recommendations]').forEach((root) => {
    if (root.dataset.initialized === 'true') return;
    root.dataset.initialized = 'true';
    const serialized = root.dataset.libraryProps;
    const form = root.querySelector<HTMLFormElement>('[data-discover-form]');
    const results = root.querySelector<HTMLElement>('[data-discover-results]');
    const status = root.querySelector<HTMLElement>('[data-discover-status]');
    if (!serialized || !form || !results) return;
    let props: EvolvingLibraryProps;
    try {
      props = JSON.parse(serialized) as EvolvingLibraryProps;
    } catch {
      results.innerHTML = '<p class="validation-warning">Les suggestions n’ont pas pu être chargées.</p>';
      return;
    }
    const staticBooks = props.books.slice();
    let books = staticBooks;
    let overrides: LibraryOverrides = {};
    let preferences: DiscoverPreferences = { genres: [], length: '' };
    const refresh = () => {
      books = mergeLocalBooks(staticBooks, loadLocalBooks());
      const validIds = new Set(books.map((book) => book.id));
      overrides = loadStoredLibraryOverrides(validIds);
    };
    const syncForm = () => {
      form.querySelectorAll<HTMLInputElement>('input[name="genres"]').forEach((input) => {
        input.checked = preferences.genres.includes(input.value);
      });
      const length = form.querySelector<HTMLSelectElement>('[data-discover-length]');
      if (length) length.value = preferences.length;
    };
    const render = (message = '') => {
      refresh();
      results.innerHTML = recommendationCardsHtml(recommendBooks(books, overrides, preferences));
      if (status && message) status.textContent = message;
    };
    const readForm = (): DiscoverPreferences => {
      const data = new FormData(form);
      const rawLength = String(data.get('length') ?? '');
      const length: DiscoverPreferences['length'] = rawLength === 'court' || rawLength === 'moyen' || rawLength === 'long' ? rawLength : '';
      return { genres: data.getAll('genres').map(String).slice(0, 12), length };
    };

    preferences = loadDiscoverPreferences();
    syncForm();
    render();

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (!storageLockAvailable()) {
        render(STORAGE_LOCK_UNAVAILABLE_MESSAGE);
        return;
      }
      const previous = preferences;
      const next = readForm();
      preferences = next;
      const saved = await saveDiscoverPreferences(next);
      if (!saved && !storageLockAvailable()) {
        preferences = previous;
        syncForm();
        render(STORAGE_LOCK_UNAVAILABLE_MESSAGE);
        return;
      }
      render(saved ? 'Suggestions actualisées et préférences enregistrées sur cet appareil.' : 'Suggestions actualisées pour cette visite, mais le navigateur a refusé l’enregistrement des préférences.');
    });
    root.querySelector('[data-discover-reset]')?.addEventListener('click', async () => {
      if (!storageLockAvailable()) {
        render(STORAGE_LOCK_UNAVAILABLE_MESSAGE);
        return;
      }
      const next: DiscoverPreferences = { genres: [], length: '' };
      const saved = await saveDiscoverPreferences(next);
      if (!saved) {
        render(storageLockAvailable() ? 'Le navigateur a refusé la réinitialisation. Les préférences affichées sont conservées.' : STORAGE_LOCK_UNAVAILABLE_MESSAGE);
        return;
      }
      preferences = next;
      syncForm();
      render('Préférences locales réinitialisées.');
    });
    root.addEventListener('click', async (event) => {
      if (!(event.target instanceof Element)) return;
      const trigger = event.target.closest<HTMLElement>('[data-recommendation-action]');
      if (!trigger || !root.contains(trigger)) return;
      const action = trigger.dataset.recommendationAction;
      if (action !== 'pal' && action !== 'wishlist' && action !== 'read') return;
      const book = books.find((candidate) => candidate.id === trigger.dataset.id);
      if (!book) return;
      const result = await setStoredBookStatus(book, action as ShelfStatus);
      const success = `Suivi local enregistré : ${action === 'read' ? 'lu avec la date du jour, car tu as cliqué sur « Marquer lu aujourd’hui »' : action === 'pal' ? 'ajouté à la PAL' : 'ajouté à la wishlist'}. Le livre ne sera plus proposé.`;
      render(result.ok ? success : result.reason === 'lock' ? STORAGE_LOCK_UNAVAILABLE_MESSAGE : result.reason === 'pal' ? (result.statusSaved ? 'Le statut est enregistré, mais le journal PAL a échoué. Vérifie le tracker et exporte tes données locales.' : 'Le journal PAL est illisible ou incomplet : aucune modification du suivi n’a été enregistrée.') : result.reason === 'invalid' ? 'La sauvegarde locale est illisible : aucune donnée n’a été écrasée.' : 'Le navigateur a refusé l’enregistrement local. Réessaie ou exporte tes données.');
    });

    window.addEventListener('storage', (event) => {
      if (event.key === EVOLVING_LIBRARY_STORAGE_KEY || event.key === STORAGE_KEYS.ownerBooks || event.key === null) render('Données locales mises à jour depuis un autre onglet.');
    });
    window.addEventListener(EVOLVING_LIBRARY_CHANNEL, (event) => {
      if ((event as CustomEvent<{ sourceId?: string }>).detail?.sourceId === 'discover-recommendations') return;
      render('Suivi local synchronisé avec les autres modules.');
    });
    window.addEventListener(LOCAL_DATA_CHANNEL, (event) => {
      const key = (event as CustomEvent<{ key?: string }>).detail?.key;
      if (key === STORAGE_KEYS.ownerBooks) render('Les ajouts locaux ont été pris en compte dans les suggestions.');
    });
  });
}
