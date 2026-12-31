import {
  HOME_LIBRARIES,
  isShelfStatus,
  mergeLibraryBooks,
  parseLeadingInt,
  todayKey,
  type EvolvingLibraryProps,
  type LibraryEntry,
  type LibraryOverridePatch,
  type LibraryOverrides,
  type ShelfSort,
} from '../utils/library-model';
import {
  defaultLibraryUi,
  renderEvolvingLibrary,
  shelfHoverCardHtml,
  type LibraryUiState,
} from '../utils/library-renderer';
import { parseLibraryProps } from '../utils/library-props';
import {
  EVOLVING_LIBRARY_CHANNEL,
  EVOLVING_LIBRARY_STORAGE_KEY,
  LIBRARY_STORAGE_LOCK,
  clearStoredLibraryOverrides,
  isDateOnly,
  readStoredLibraryOverrides,
  sanitizeLibraryOverrides,
  sanitizeLibraryOverridesForWrite,
  saveStoredLibraryOverrides,
} from '../utils/library-storage';
import {
  STORAGE_LOCK_UNAVAILABLE_MESSAGE,
  storageLockAvailable,
  withStorageLockOr,
} from '../utils/storage-lock';
import {
  LOCAL_DATA_CHANNEL,
  STORAGE_KEYS,
  isLocalDataReadable,
  loadLocalBooks,
  loadPalEvents,
  mergeLocalBooks,
  palJournalCoversTransitions,
  recordPalTransitions,
} from '../utils/local-store';

export { EVOLVING_LIBRARY_CHANNEL, EVOLVING_LIBRARY_STORAGE_KEY, sanitizeLibraryOverrides } from '../utils/library-storage';

const TAB_STORAGE_KEY = 'lastLibraryTab';
const VIEW_STORAGE_KEY = 'lastLibraryView';
const SORTS: ShelfSort[] = ['default', 'alpha', 'added', 'rating'];

function savedTabIndex(fallback: number): number {
  try {
    const raw = localStorage.getItem(TAB_STORAGE_KEY);
    if (raw === null) return fallback;
    const value = Number.parseInt(raw, 10);
    return Number.isInteger(value) && value >= 0 && value < HOME_LIBRARIES.length ? value : fallback;
  } catch {
    return fallback;
  }
}

function savedView(fallback: 'shelf' | 'grid'): 'shelf' | 'grid' {
  try {
    const raw = localStorage.getItem(VIEW_STORAGE_KEY);
    return raw === 'grid' || raw === 'shelf' ? raw : fallback;
  } catch {
    return fallback;
  }
}

function saveView(view: 'shelf' | 'grid'): void {
  try {
    localStorage.setItem(VIEW_STORAGE_KEY, view);
  } catch {
    // Le choix de vue reste utilisable même si le stockage est désactivé.
  }
}

function saveTabIndex(index: number): void {
  try {
    localStorage.setItem(TAB_STORAGE_KEY, String(index));
  } catch {
    // La navigation reste utilisable même si le stockage est désactivé.
  }
}

function formNumber(form: FormData, key: string, maximum: number): number | null | undefined {
  const raw = String(form.get(key) ?? '').trim();
  if (!raw) return null;
  const value = Number(raw);
  if (!Number.isFinite(value) || !Number.isInteger(value) || value < 0 || value > maximum) return undefined;
  return value;
}

function formRating(form: FormData, key: string): number | null | undefined {
  const raw = String(form.get(key) ?? '').trim();
  if (!raw) return null;
  const value = Number(raw);
  if (!Number.isFinite(value) || value < 0 || value > 5 || !Number.isInteger(value * 2)) return undefined;
  return value;
}

export function initEvolvingLibraries(): void {
  document.querySelectorAll<HTMLElement>('[data-evolving-library]').forEach((outer) => {
    if (outer.dataset.libraryInitialized === 'true') return;
    outer.dataset.libraryInitialized = 'true';
    const root = outer.querySelector<HTMLElement>('[data-library-root]');
    const parsedProps = parseLibraryProps(outer);
    if (!root || !parsedProps) {
      if (root) root.innerHTML = '<p class="validation-warning">La bibliothèque interactive n’a pas pu être initialisée. Le catalogue reste accessible plus bas.</p>';
      return;
    }

    const props: EvolvingLibraryProps = parsedProps;
    const staticBooks = props.books.slice();
    const refreshBooks = () => {
      props.books = mergeLocalBooks(staticBooks, loadLocalBooks());
      validBookIds = new Set(props.books.map((book) => book.id));
    };
    let validBookIds = new Set<string>();
    refreshBooks();
    let overrides: LibraryOverrides = {};
    let storageStatus: 'empty' | 'ok' | 'invalid' = 'empty';
    const reloadOverrides = () => {
      const read = readStoredLibraryOverrides();
      storageStatus = read.status;
      // Le brut est conservé pour les écritures ; seul le rendu filtre les IDs connus.
      overrides = read.overrides;
    };
    reloadOverrides();
    const fallbackTab = Math.max(0, HOME_LIBRARIES.findIndex((library) => library.key === props.defaultTab));
    let ui: LibraryUiState = defaultLibraryUi(savedTabIndex(fallbackTab));
    ui.view = savedView(ui.view);
    let hoverTimer: number | undefined;
    let hoverCard: HTMLElement | null = null;
    let resizeTimer: number | undefined;
    let dialogBaseline: LibraryEntry | undefined;
    let dialogBookId: string | undefined;
    let dialogDirty = false;

    const resetDialogState = () => {
      dialogBaseline = undefined;
      dialogBookId = undefined;
      dialogDirty = false;
    };
    const captureDialogBaseline = (bookId: string) => {
      const entry = mergeLibraryBooks(props.books, overrides).find((book) => book.id === bookId)?.entry;
      dialogBaseline = entry ? JSON.parse(JSON.stringify(entry)) as LibraryEntry : undefined;
      dialogBookId = entry ? bookId : undefined;
      dialogDirty = false;
    };

    const removeHoverCard = () => {
      hoverCard?.remove();
      hoverCard = null;
    };
    const hideHoverCard = () => {
      if (hoverTimer !== undefined) window.clearTimeout(hoverTimer);
      hoverTimer = undefined;
      removeHoverCard();
    };

    const render = (message = '', focus: 'search' | 'catalog' | null = null) => {
      hideHoverCard();
      const openDialog = root.querySelector<HTMLDialogElement>('[data-library-dialog]');
      if (dialogDirty && ui.selectedBookId && dialogBookId === ui.selectedBookId && openDialog) {
        // Un événement externe ne doit jamais remplacer les champs en cours de saisie.
        if (message) {
          const warning = openDialog.querySelector<HTMLElement>('[data-library-dialog-stale]');
          if (warning) {
            warning.textContent = `${message} Vos champs non enregistrés sont conservés ; vérifiez-les avant d’enregistrer.`;
            warning.hidden = false;
          }
        }
        return;
      }
      if (ui.selectedBookId) captureDialogBaseline(ui.selectedBookId);
      else resetDialogState();
      const rendered = renderEvolvingLibrary(props, sanitizeLibraryOverrides(overrides, validBookIds), ui, new Date(), window.innerWidth);
      ui.page = rendered.currentPage;
      root.innerHTML = rendered.html;
      const status = root.querySelector<HTMLElement>('[data-library-status]');
      if (status && message) status.textContent = message;
      const dialog = root.querySelector<HTMLDialogElement>('[data-library-dialog]');
      if (dialog && !dialog.open) {
        dialog.showModal();
        dialog.querySelector<HTMLSelectElement>('select[name="status"]')?.focus();
      }
      if (focus === 'search') {
        const input = root.querySelector<HTMLInputElement>('[data-library-search]');
        input?.focus();
        input?.setSelectionRange(input.value.length, input.value.length);
      } else if (focus === 'catalog') {
        const input = root.querySelector<HTMLInputElement>('[data-library-catalog-search]');
        input?.focus();
        input?.setSelectionRange(input.value.length, input.value.length);
      }
    };

    type PersistResult = {
      ok: boolean;
      statusSaved: boolean;
      eventSaved: boolean;
      reason?: 'invalid' | 'storage' | 'pal' | 'lock';
    };
    const persist = async (bookId: string, patch: LibraryOverridePatch, actionAt = Date.now()): Promise<PersistResult> =>
      withStorageLockOr<PersistResult>(LIBRARY_STORAGE_LOCK, () => {
        const read = readStoredLibraryOverrides();
        if (read.status === 'invalid' || !isLocalDataReadable(STORAGE_KEYS.ownerBooks)) {
          if (read.status === 'invalid') storageStatus = 'invalid';
          return { ok: false, statusSaved: false, eventSaved: false, reason: 'invalid' as const };
        }
        const latest = read.overrides;
        const currentBook = props.books.find((book) => book.id === bookId);
        const current = mergeLibraryBooks(props.books, latest).find((book) => book.id === bookId)?.entry;
        // Le patch est capturé au clic, puis fusionné avec le dernier état dans
        // le verrou. Un événement storage pendant l'attente ne peut donc pas
        // effacer l'intention ni les champs modifiés par un autre onglet.
        const nextPatch: LibraryOverridePatch = { ...latest[bookId], ...patch };
        if (patch.status === 'pal') {
          if (current?.status === 'pal') {
            if (current.addedAt === undefined) delete nextPatch.addedAt;
            else nextPatch.addedAt = current.addedAt;
          } else {
            nextPatch.addedAt = actionAt;
            nextPatch.palEventRequired = true;
          }
        }
        const sanitized = sanitizeLibraryOverridesForWrite({ ...latest, [bookId]: nextPatch });
        if (!sanitized.valid) {
          return { ok: false, statusSaved: false, eventSaved: false, reason: 'invalid' as const };
        }
        const next = sanitized.overrides;
        if ((current?.status === 'pal' || nextPatch.status === 'pal') && !isLocalDataReadable(STORAGE_KEYS.palEvents)) {
          return { ok: false, statusSaved: false, eventSaved: false, reason: 'pal' as const };
        }
        if (current?.status === 'pal' && currentBook && !palJournalCoversTransitions([currentBook], latest, latest, actionAt, loadPalEvents())) {
          return { ok: false, statusSaved: false, eventSaved: false, reason: 'pal' as const };
        }
        if (!saveStoredLibraryOverrides(next, props.instanceId)) {
          return { ok: false, statusSaved: false, eventSaved: false, reason: 'storage' as const };
        }
        const recorded = recordPalTransitions(props.books, latest, next, actionAt);
        const journalOk = recorded >= 0 && palJournalCoversTransitions(props.books, latest, next, actionAt, loadPalEvents());
        if (!journalOk) {
          const rolledBack = saveStoredLibraryOverrides(latest, props.instanceId);
          overrides = rolledBack ? latest : next;
          storageStatus = 'ok';
          return { ok: false, statusSaved: !rolledBack, eventSaved: false, reason: 'pal' as const };
        }
        overrides = next;
        storageStatus = 'ok';
        return { ok: true, statusSaved: true, eventSaved: true, reason: undefined };
      }, () => ({ ok: false, statusSaved: false, eventSaved: false, reason: 'lock' as const }));

    const persistenceMessage = (result: { ok: boolean; statusSaved: boolean; reason?: string }, success: string): string => {
      if (result.ok) return success;
      if (result.reason === 'invalid') return 'La sauvegarde locale est illisible : aucune donnée n’a été écrasée. Exportez ou réparez-la avant de continuer.';
      if (result.reason === 'lock') return STORAGE_LOCK_UNAVAILABLE_MESSAGE;
      if (result.reason === 'pal' && !result.statusSaved) return 'Le journal PAL est illisible ou incomplet : le suivi n’a pas été enregistré et l’état précédent est conservé.';
      if (result.reason === 'pal') return 'Le suivi a été enregistré, mais le journal PAL ou sa restauration a échoué. Vérifiez l’export local avant de continuer.';
      if (result.statusSaved) return 'Le suivi a été enregistré, mais une autre étape locale a échoué. Vérifiez l’export local avant de continuer.';
      return 'Le navigateur a refusé l’enregistrement local. La modification n’a pas été enregistrée.';
    };

    const closeDialog = () => {
      const bookId = ui.selectedBookId;
      ui.selectedBookId = undefined;
      resetDialogState();
      render();
      if (bookId) {
        const trigger = Array.from(root.querySelectorAll<HTMLElement>('[data-action="edit-book"]')).find((element) => element.dataset.id === bookId);
        trigger?.focus({ preventScroll: true });
      }
    };

    const selectTab = (index: number) => {
      ui.tabIndex = ((index % HOME_LIBRARIES.length) + HOME_LIBRARIES.length) % HOME_LIBRARIES.length;
      ui.page = 0;
      ui.filter = '';
      ui.selectedBookId = undefined;
      resetDialogState();
      saveTabIndex(ui.tabIndex);
      render();
    };

    const showHoverCard = (spine: HTMLElement) => {
      const book = mergeLibraryBooks(props.books, overrides).find((candidate) => candidate.id === spine.dataset.id);
      if (!book) return;
      hideHoverCard();
      const card = document.createElement('div');
      card.className = 'shelf-hover-card evolving-hover-card';
      card.innerHTML = shelfHoverCardHtml(book);
      document.body.appendChild(card);
      const rect = spine.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      const left = Math.max(8, Math.min(window.innerWidth - cardRect.width - 8, rect.left + rect.width / 2 - cardRect.width / 2));
      let top = rect.top - cardRect.height - 10;
      if (top < 8) top = rect.bottom + 10;
      card.style.left = `${left}px`;
      card.style.top = `${top}px`;
      hoverCard = card;
    };

    outer.addEventListener('click', async (event) => {
      if (!(event.target instanceof Element)) return;
      if (event.target.matches('[data-library-dialog]')) {
        closeDialog();
        return;
      }
      const dot = event.target.closest<HTMLElement>('[data-dot]');
      if (dot && outer.contains(dot)) {
        selectTab(Number.parseInt(dot.dataset.dot || '0', 10));
        return;
      }
      const trigger = event.target.closest<HTMLElement>('[data-action]');
      if (!trigger || !outer.contains(trigger)) return;
      const action = trigger.dataset.action;
      // En mode vitrine (site public), les tranches sont de simples liens vers
      // la fiche livre : on ne bloque pas la navigation et on n'ouvre pas de dialogue.
      const isShowcase = document.body.dataset.showcase === 'true';
      if (action === 'edit-book' && !isShowcase) event.preventDefault();
      if (action === 'previous-library') selectTab(ui.tabIndex - 1);
      else if (action === 'next-library') selectTab(ui.tabIndex + 1);
      else if (action === 'previous-page') { ui.page -= 1; render(); }
      else if (action === 'next-page') { ui.page += 1; render(); }
      else if (action === 'toggle-view') {
        ui.view = ui.view === 'grid' ? 'shelf' : 'grid';
        ui.page = 0;
        saveView(ui.view);
        render();
      }
      else if (action === 'edit-book' && !isShowcase) { ui.selectedBookId = trigger.dataset.id; render(); }
      else if (action === 'close-dialog') closeDialog();
      else if (action === 'add-book') {
        const bookId = trigger.dataset.id;
        if (!bookId || !validBookIds.has(bookId)) return;
        const addedAt = Date.now();
        const patch: LibraryOverridePatch = { status: 'pal', progress: 0, rediscover: false, lastProgressUpdate: addedAt };
        const persisted = await persist(bookId, patch, addedAt);
        ui.tabIndex = HOME_LIBRARIES.findIndex((library) => library.key === 'pal');
        saveTabIndex(ui.tabIndex);
        ui.page = 0;
        ui.filter = '';
        ui.selectedBookId = bookId;
        resetDialogState();
        render(persistenceMessage(persisted, 'Livre ajouté à la PAL locale. Complétez son suivi si vous le souhaitez.'));
      } else if (action === 'quick-read') {
        const bookId = trigger.dataset.id;
        const book = props.books.find((candidate) => candidate.id === bookId);
        if (!bookId || !book) return;
        const now = new Date();
        const patch: LibraryOverridePatch = {
          status: 'read',
          progress: 100,
          currentPage: parseLeadingInt(book.pages ?? book.meta.pages) || null,
          dateLecture: todayKey(now),
          lastProgressUpdate: now.getTime(),
        };
        const persisted = await persist(bookId, patch, now.getTime());
        if (!persisted.ok) {
          dialogDirty = true;
          const error = root.querySelector<HTMLElement>('[data-library-entry-form] [data-library-form-error]');
          if (error) error.textContent = persistenceMessage(persisted, '');
          return;
        }
        ui.tabIndex = HOME_LIBRARIES.findIndex((library) => library.key === 'read');
        saveTabIndex(ui.tabIndex);
        ui.page = 0;
        ui.filter = '';
        ui.sort = 'default';
        ui.view = 'shelf';
        ui.selectedBookId = undefined;
        resetDialogState();
        render(persistenceMessage(persisted, 'Livre marqué comme lu aujourd’hui sur cet appareil. Les étagères et les souvenirs ont été recalculés.'));
      } else if (action === 'export-local') {
        const payload = { version: 1, exportedAt: new Date().toISOString(), sourceSha256: props.source.rawSha256, changes: overrides };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `cahierlecture-modifications-locales-${todayKey()}.json`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 0);
        const status = root.querySelector<HTMLElement>('[data-library-status]');
        if (status) status.textContent = 'Export JSON téléchargé : il contient uniquement vos modifications locales.';
      } else if (action === 'reset-local') {
        if (!window.confirm('Réinitialiser les modifications de suivi local et retrouver les données de la sauvegarde ? Les livres que vous avez ajoutés dans l’espace privé et les autres modules locaux seront conservés.')) return;
        if (!storageLockAvailable()) {
          render(STORAGE_LOCK_UNAVAILABLE_MESSAGE);
          return;
        }
        const cleared = await clearStoredLibraryOverrides(props.instanceId);
        if (!cleared) {
          render('Le navigateur a refusé la réinitialisation. Vos modifications sont conservées.');
          return;
        }
        overrides = {};
        storageStatus = 'empty';
        ui.selectedBookId = undefined;
        resetDialogState();
        window.dispatchEvent(new CustomEvent(EVOLVING_LIBRARY_CHANNEL, { detail: { sourceId: props.instanceId, changes: overrides } }));
        render('Modifications de suivi supprimées. Les livres locaux et les autres modules sont conservés ; la sauvegarde source est réaffichée.');
      }
    });

    outer.addEventListener('input', (event) => {
      if (!(event.target instanceof Element)) return;
      if (event.target.closest('[data-library-entry-form]')) {
        dialogDirty = true;
        return;
      }
      if (!(event.target instanceof HTMLInputElement)) return;
      if (event.target.matches('[data-library-search]')) {
        ui.filter = event.target.value;
        ui.page = 0;
        render('', 'search');
      } else if (event.target.matches('[data-library-catalog-search]')) {
        ui.catalogQuery = event.target.value;
        render('', 'catalog');
      }
    });

    outer.addEventListener('change', (event) => {
      if (!(event.target instanceof Element)) return;
      if (event.target.closest('[data-library-entry-form]')) {
        dialogDirty = true;
        return;
      }
      if (!(event.target instanceof HTMLSelectElement) || !event.target.matches('[data-library-sort]')) return;
      const value = event.target.value as ShelfSort;
      if (!SORTS.includes(value)) return;
      ui.sort = value;
      ui.page = 0;
      render();
    });

    outer.addEventListener('submit', async (event) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement) || !form.matches('[data-library-entry-form]')) return;
      event.preventDefault();
      const bookId = form.dataset.bookId;
      const book = props.books.find((candidate) => candidate.id === bookId);
      const error = form.querySelector<HTMLElement>('[data-library-form-error]');
      if (!bookId || !book) return;
      const data = new FormData(form);
      const status = String(data.get('status') ?? '');
      const progress = formNumber(data, 'progress', 100);
      const currentPage = formNumber(data, 'currentPage', 100_000);
      const myRating = formRating(data, 'myRating');
      const palRank = formNumber(data, 'palRank', 100_000);
      const dateLecture = String(data.get('dateLecture') ?? '').trim();
      const pages = parseLeadingInt(book.pages ?? book.meta.pages);
      let validationError = '';
      if (!isShelfStatus(status)) validationError = 'Choisissez un statut valide.';
      else if (progress === undefined || progress === null) validationError = 'La progression doit être un nombre entier entre 0 et 100.';
      else if (currentPage === undefined || (currentPage !== null && pages > 0 && currentPage > pages)) validationError = `La page actuelle doit être comprise entre 0 et ${pages || 100000}.`;
      else if (myRating === undefined) validationError = 'La note doit être comprise entre 0 et 5, par demi-point.';
      else if (palRank === undefined) validationError = 'La priorité PAL doit être un nombre entier positif.';
      else if (dateLecture && !isDateOnly(dateLecture)) validationError = 'La date de lecture est invalide.';
      if (validationError) {
        dialogDirty = true;
        if (error) error.textContent = validationError;
        return;
      }
      if (!isShelfStatus(status) || progress === undefined || progress === null) return;
      const baseline = dialogBaseline ?? mergeLibraryBooks(props.books, overrides).find((candidate) => candidate.id === bookId)?.entry;
      if (!baseline) {
        dialogDirty = true;
        if (error) error.textContent = 'Le suivi de référence est introuvable : aucune modification n’a été enregistrée.';
        return;
      }
      const normalize = (value: unknown) => value === undefined ? null : value;
      const dateValue = dateLecture || null;
      const rediscover = data.get('rediscover') === 'on';
      const patch: LibraryOverridePatch = {};
      if (normalize(status) !== normalize(baseline.status)) patch.status = status;
      if (normalize(progress) !== normalize(baseline.progress)) patch.progress = progress;
      if (normalize(currentPage) !== normalize(baseline.currentPage)) patch.currentPage = currentPage;
      if (normalize(myRating) !== normalize(baseline.myRating)) patch.myRating = myRating;
      if (normalize(palRank) !== normalize(baseline.palRank)) patch.palRank = palRank;
      if (normalize(dateValue) !== normalize(baseline.dateLecture)) patch.dateLecture = dateValue;
      if (normalize(rediscover) !== normalize(baseline.rediscover)) patch.rediscover = rediscover;
      if (Object.keys(patch).length === 0) {
        dialogDirty = true;
        if (error) error.textContent = 'Aucune modification par rapport à l’ouverture du formulaire : aucune écriture effectuée.';
        return;
      }
      const actionAt = Date.now();
      patch.lastProgressUpdate = actionAt;
      const persisted = await persist(bookId, patch, actionAt);
      if (!persisted.ok) {
        dialogDirty = true;
        if (error) error.textContent = persistenceMessage(persisted, '');
        return;
      }
      const savedStatus = mergeLibraryBooks(props.books, overrides).find((candidate) => candidate.id === bookId)?.entry.status ?? status;
      ui.tabIndex = Math.max(0, HOME_LIBRARIES.findIndex((library) => library.key === savedStatus));
      saveTabIndex(ui.tabIndex);
      ui.page = 0;
      ui.filter = '';
      ui.sort = 'default';
      ui.view = 'shelf';
      ui.selectedBookId = undefined;
      resetDialogState();
      render(`Suivi enregistré sur cet appareil. Le livre est maintenant dans « ${HOME_LIBRARIES[ui.tabIndex].label} ».`);
    });

    outer.addEventListener('cancel', (event) => {
      if (event.target instanceof Element && event.target.matches('[data-library-dialog]')) {
        event.preventDefault();
        closeDialog();
      }
    }, true);

    outer.addEventListener('mouseover', (event) => {
      if (!(event.target instanceof Element)) return;
      const spine = event.target.closest<HTMLElement>('.spine[data-id]');
      if (!spine || !outer.contains(spine)) return;
      if (event.relatedTarget instanceof Node && spine.contains(event.relatedTarget)) return;
      if (hoverTimer !== undefined) window.clearTimeout(hoverTimer);
      hoverTimer = window.setTimeout(() => showHoverCard(spine), 1000);
    });
    outer.addEventListener('mouseout', (event) => {
      if (!(event.target instanceof Element)) return;
      const spine = event.target.closest<HTMLElement>('.spine[data-id]');
      if (!spine) return;
      if (event.relatedTarget instanceof Node && spine.contains(event.relatedTarget)) return;
      hideHoverCard();
    });

    window.addEventListener('resize', () => {
      if (resizeTimer !== undefined) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => render(), 300);
    });
    window.addEventListener('scroll', removeHoverCard, { passive: true });
    window.addEventListener('storage', (event) => {
      if (event.key === EVOLVING_LIBRARY_STORAGE_KEY || event.key === null) {
        reloadOverrides();
        render(storageStatus === 'invalid' ? 'La sauvegarde locale est illisible : elle n’a pas été écrasée.' : 'Les modifications locales ont été mises à jour depuis un autre onglet.');
      } else if (event.key === STORAGE_KEYS.ownerBooks) {
        refreshBooks();
        reloadOverrides();
        render('Les livres ajoutés dans l’espace privé ont été actualisés.');
      } else if (event.key === TAB_STORAGE_KEY) {
        ui.tabIndex = savedTabIndex(ui.tabIndex);
        ui.page = 0;
        render();
      }
    });
    window.addEventListener(EVOLVING_LIBRARY_CHANNEL, (event) => {
      const detail = (event as CustomEvent<{ sourceId?: string; changes?: unknown }>).detail;
      if (!detail || detail.sourceId === props.instanceId) return;
      reloadOverrides();
      render('Les modifications locales ont été synchronisées avec l’autre bibliothèque ouverte dans cet onglet.');
    });
    window.addEventListener(LOCAL_DATA_CHANNEL, (event) => {
      const detail = (event as CustomEvent<{ key?: string }>).detail;
      if (detail?.key !== STORAGE_KEYS.ownerBooks) return;
      refreshBooks();
      reloadOverrides();
      render('Les livres ajoutés dans l’espace privé ont été ajoutés aux étagères locales.');
    });

    render(readStoredLibraryOverrides().status === 'invalid' ? 'La sauvegarde locale est illisible : elle est conservée et ne sera pas écrasée par une sauvegarde vide.' : '');
  });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initEvolvingLibraries, { once: true });
  else initEvolvingLibraries();
}
