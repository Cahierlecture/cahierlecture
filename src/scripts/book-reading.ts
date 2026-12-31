// Script navigateur de BookReadingPanel : onglets accessible, verrou de
// session propriétaire locale (OWNER_SESSION_CHANNEL), remplissage du
// formulaire depuis l'entrée fusionnée (source + surcharges locales),
// enregistrement EXCLUSIVEMENT via updateStoredReadingEntry (local-store),
// erreurs de stockage affichées honnêtement et fiche recalculée après les
// événements storage / canaux personnalisés.
//
// Règle issue de la revue : progress et currentPage ne sont JAMAIS dérivés
// l'un de l'autre au save. La synchronisation page ↔ curseur n'a lieu que
// sur action explicite de l'utilisateur (événement « input »), où l'autre
// champ est visiblement mis à jour sous ses yeux.
import { OWNER_SESSION_CHANNEL, isOwnerSessionActive } from '../utils/owner-lock';
import {
  EVOLVING_LIBRARY_CHANNEL,
  EVOLVING_LIBRARY_STORAGE_KEY,
  loadStoredLibraryOverrides,
} from '../utils/library-storage';
import {
  LOCAL_DATA_CHANNEL,
  STORAGE_KEYS,
  updateStoredReadingEntry,
  type StoredStatusResult,
} from '../utils/local-store';
import {
  defaultEntry,
  type EvolvingBook,
  type LibraryEntry,
  type LibraryOverridePatch,
  type LibraryOverrides,
} from '../utils/library-model';
import {
  buildReadingEntryPatch,
  buildRereadArchivePatch,
  currentEntryForBook,
  pageFromProgress,
  parseHalfRatingInput,
  progressFromPage,
  renderPersonalHeaderHtml,
  renderPersonalRecapHtml,
  renderSagaBooksHtml,
  renderStarsHtml,
  storedReasonMessage,
  type BookReadingFormValues,
  type StoredRejectReason,
  type SubRatingKey,
} from '../utils/book-reading-model';

interface BookReadingProps {
  book: EvolvingBook;
  sagaBooks: EvolvingBook[];
}

const MULTI_CHECKBOX_FIELDS = new Set(['emotions', 'triggers']);
const SUBRATING_PREFIX = 'subRatings.';

function parseProps(serialized: string | undefined): BookReadingProps | null {
  if (!serialized) return null;
  try {
    const props = JSON.parse(serialized) as BookReadingProps;
    if (!props.book || typeof props.book.id !== 'string' || !Array.isArray(props.sagaBooks)) return null;
    return props;
  } catch {
    return null;
  }
}

export function initBookReadingPanels(): void {
  document.querySelectorAll<HTMLElement>('[data-book-reading-panel]').forEach((root) => {
    if (root.dataset.bookReadingInitialized === 'true') return;
    root.dataset.bookReadingInitialized = 'true';
    setupPanel(root);
  });
}

function setupPanel(root: HTMLElement): void {
  const props = parseProps(root.dataset.bookProps);
  const statusEl = root.querySelector<HTMLElement>('[data-book-form-status]');
  if (!props) {
    if (statusEl) {
      statusEl.textContent = 'La partie interactive de la fiche n’a pas pu être initialisée. Le contenu rendu côté serveur reste lisible.';
      statusEl.setAttribute('role', 'alert');
    }
    return;
  }
  const { book, sagaBooks } = props;
  const form = root.querySelector<HTMLFormElement>('[data-book-form]');
  const locked = root.querySelector<HTMLElement>('[data-book-locked]');
  const personalHeader = root.querySelector<HTMLElement>('[data-book-personal-header]');
  const personalRecap = root.querySelector<HTMLElement>('[data-book-personal-recap]');
  const sagaList = root.querySelector<HTMLElement>('[data-book-saga-list]');
  const rereadBtn = root.querySelector<HTMLButtonElement>('[data-book-reread]');
  const progressRow = root.querySelector<HTMLElement>('[data-book-progress-row]');
  const progressLabel = root.querySelector<HTMLElement>('[data-book-progress-label]');
  const pageInput = form?.querySelector<HTMLInputElement>('[data-book-field="currentPage"]') ?? null;
  const rangeInput = form?.querySelector<HTMLInputElement>('[data-book-field="progress"]') ?? null;
  const statusSelect = form?.querySelector<HTMLSelectElement>('[data-book-field="status"]') ?? null;
  const totalPages = book.pages && book.pages > 0 ? book.pages : undefined;

  const validIds = new Set([book.id, ...sagaBooks.map((candidate) => candidate.id)]);
  let overrides: LibraryOverrides = {};
  let entry: LibraryEntry = defaultEntry(book);
  let inLibrary = false;
  let dirty = false;
  let formBaseline: LibraryEntry = defaultEntry(book);
  const dirtyFields = new Set<string>();
  let lastOwnSave = 0;

  const markDirty = (field: string): void => {
    if (field) dirtyFields.add(field);
    dirty = true;
  };
  const hasDirtySubRatings = (): boolean =>
    [...dirtyFields].some((field) => field.startsWith(SUBRATING_PREFIX));

  const setStatus = (message: string, isError = false): void => {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.classList.toggle('book-form-status-error', isError);
    statusEl.setAttribute('role', isError ? 'alert' : 'status');
  };

  const refreshEntry = (): void => {
    overrides = loadStoredLibraryOverrides(validIds);
    const current = currentEntryForBook(book, overrides);
    entry = current.entry;
    inLibrary = current.inLibrary;
  };

  const renderZones = (): void => {
    if (personalHeader) personalHeader.innerHTML = renderPersonalHeaderHtml(entry, inLibrary);
    if (personalRecap) personalRecap.innerHTML = renderPersonalRecapHtml(entry, inLibrary, totalPages);
    if (sagaList) sagaList.innerHTML = renderSagaBooksHtml(sagaBooks, overrides, book.id);
    if (rereadBtn) rereadBtn.hidden = !(inLibrary && entry.status === 'read');
    if (progressRow && statusSelect) progressRow.hidden = statusSelect.value !== 'reading';
  };

  const fieldControls = (): HTMLElement[] =>
    form ? [...form.querySelectorAll<HTMLElement>('[data-book-field]')] : [];

  const clearFieldErrors = (): void => {
    if (!form) return;
    for (const span of form.querySelectorAll<HTMLElement>('[data-book-error-for]')) span.textContent = '';
    for (const control of fieldControls()) control.removeAttribute('aria-invalid');
  };

  const showFieldErrors = (errors: Record<string, string>, warnings: Record<string, string>): void => {
    clearFieldErrors();
    if (!form) return;
    for (const [field, message] of Object.entries({ ...warnings, ...errors })) {
      const span = [...form.querySelectorAll<HTMLElement>('[data-book-error-for]')]
        .find((candidate) => candidate.dataset.bookErrorFor === field);
      if (span) span.textContent = message;
      if (errors[field]) {
        const control = fieldControls().find((candidate) => candidate.dataset.bookField === field);
        control?.setAttribute('aria-invalid', 'true');
      }
    }
  };

  const updateStarPreviews = (): void => {
    if (!form) return;
    for (const preview of form.querySelectorAll<HTMLElement>('[data-book-stars-for]')) {
      const field = preview.dataset.bookStarsFor ?? '';
      const control = fieldControls().find((candidate) => candidate.dataset.bookField === field);
      const raw = control instanceof HTMLInputElement ? control.value : '';
      const parsed = parseHalfRatingInput(raw);
      preview.innerHTML = parsed.error ? '' : renderStarsHtml(parsed.value);
    }
  };

  const fillForm = (): void => {
    if (!form) return;
    for (const control of fieldControls()) {
      const field = control.dataset.bookField ?? '';
      if (control instanceof HTMLInputElement && control.type === 'checkbox') {
        if (MULTI_CHECKBOX_FIELDS.has(field)) {
          const list = field === 'emotions' ? entry.emotions ?? [] : entry.triggers ?? [];
          control.checked = list.includes(control.value);
        } else {
          control.checked = Boolean(entry[field as keyof LibraryEntry]);
        }
        continue;
      }
      if (control instanceof HTMLInputElement || control instanceof HTMLSelectElement || control instanceof HTMLTextAreaElement) {
        if (field === 'status') {
          control.value = inLibrary ? entry.status : '';
        } else if (field === 'progress') {
          // Rempli depuis entry.progress, indépendamment de currentPage.
          control.value = String(entry.progress ?? 0);
          if (progressLabel) progressLabel.textContent = `${entry.progress ?? 0} %`;
        } else if (field === 'currentPage') {
          control.value = entry.currentPage === undefined || entry.currentPage === null ? '' : String(entry.currentPage);
        } else if (field === 'myRating') {
          control.value = entry.myRating === undefined || entry.myRating === null ? '' : String(entry.myRating);
        } else if (field === 'editionIndex') {
          control.value = entry.editionIndex === undefined || entry.editionIndex === null ? '' : String(entry.editionIndex);
        } else if (field === 'characters') {
          control.value = (entry.characters ?? []).join(', ');
        } else if (field.startsWith(SUBRATING_PREFIX)) {
          const key = field.slice(SUBRATING_PREFIX.length) as SubRatingKey;
          const value = entry.subRatings?.[key];
          control.value = value === undefined || value === null ? '' : String(value);
        } else {
          const value = entry[field as keyof LibraryEntry];
          control.value = typeof value === 'string' ? value : value === undefined || value === null ? '' : String(value);
        }
      }
    }
    updateStarPreviews();
    clearFieldErrors();
    // Référence propre au formulaire affiché. Une actualisation externe ne doit pas la
    // remplacer tant que l’utilisateur a des champs non enregistrés.
    formBaseline = JSON.parse(JSON.stringify(entry)) as LibraryEntry;
    dirtyFields.clear();
    dirty = false;
  };

  const collectValues = (onlyDirty = false): BookReadingFormValues => {
    const values: BookReadingFormValues = {};
    if (!form) return values;
    for (const control of fieldControls()) {
      if ((control as HTMLInputElement).disabled) continue;
      const field = control.dataset.bookField ?? '';
      if (onlyDirty && !dirtyFields.has(field)) continue;
      if (control instanceof HTMLInputElement && control.type === 'checkbox') {
        if (MULTI_CHECKBOX_FIELDS.has(field)) {
          const checked = [...form.querySelectorAll<HTMLInputElement>(`[data-book-field="${field}"]:checked`)]
            .map((input) => input.value);
          if (field === 'emotions') values.emotions = checked;
          else values.triggers = checked;
        } else {
          Object.assign(values, { [field]: control.checked });
        }
        continue;
      }
      if (control instanceof HTMLInputElement || control instanceof HTMLSelectElement || control instanceof HTMLTextAreaElement) {
        if (field.startsWith(SUBRATING_PREFIX)) {
          const key = field.slice(SUBRATING_PREFIX.length);
          values.subRatings = { ...values.subRatings, [key]: control.value };
        } else {
          // Les deux champs progress et currentPage sont soumis tels quels :
          // aucun n'est recalculé depuis l'autre au moment du save.
          Object.assign(values, { [field]: control.value });
        }
      }
    }
    return values;
  };

  const handleStoredResult = (stored: StoredStatusResult, successMessage: string): void => {
    if (stored.ok) {
      setStatus(successMessage);
      refreshEntry();
      renderZones();
      fillForm();
      return;
    }
    let message = storedReasonMessage(stored.reason as StoredRejectReason | undefined);
    if (stored.statusSaved && !stored.eventSaved) {
      message = `Le statut a été enregistré, mais l’événement PAL correspondant n’a pas pu être journalisé. ${message}`;
    }
    setStatus(message, true);
    if (stored.statusSaved) {
      // Écriture partielle affichée honnêtement : on recharge l’état réel.
      refreshEntry();
      renderZones();
      if (!dirty) fillForm();
    }
  };

  const syncOwnerGate = (): void => {
    const active = isOwnerSessionActive();
    if (form) form.hidden = !active;
    if (locked) locked.hidden = active;
    if (active) {
      refreshEntry();
      renderZones();
      fillForm();
    }
  };

  /* ------------------------------ onglets ------------------------------ */
  const tablist = root.querySelector<HTMLElement>('[data-book-tabs]');
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[data-book-tab]')];
  const panels = [...root.querySelectorAll<HTMLElement>('[data-book-panel]')];
  const activateTab = (name: string, focus = false): void => {
    for (const panel of panels) panel.hidden = panel.dataset.bookPanel !== name;
    for (const tab of tabs) {
      const selected = tab.dataset.bookTab === name;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected && focus) tab.focus();
    }
  };
  if (tablist && tabs.length) {
    // Sans JavaScript, la tablist reste masquée et tous les panneaux sont
    // lisibles ; avec JavaScript, on active de vraies tabs.
    tablist.hidden = false;
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activateTab(tab.dataset.bookTab ?? ''));
      tab.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
        event.preventDefault();
        const direction = event.key === 'ArrowRight' ? 1 : -1;
        const next = tabs[(index + direction + tabs.length) % tabs.length];
        activateTab(next.dataset.bookTab ?? '', true);
      });
    });
    activateTab(tabs[0].dataset.bookTab ?? '');
  }

  /* ----------------------------- formulaire ----------------------------- */
  const markControlDirty = (event: Event): void => {
    if (!(event.target instanceof HTMLElement)) return;
    markDirty(event.target.dataset.bookField ?? '');
  };
  form?.addEventListener('input', markControlDirty);
  form?.addEventListener('change', markControlDirty);

  // Synchronisation page ↔ curseur UNIQUEMENT sur action explicite : l'autre
  // champ est visiblement mis à jour sous les yeux de l'utilisateur. Au save,
  // collectValues soumet les deux valeurs telles quelles (aucune dérivation).
  pageInput?.addEventListener('input', () => {
    if (!totalPages || !rangeInput) return;
    const page = Number(pageInput.value);
    if (!Number.isFinite(page)) return;
    const clamped = Math.max(0, Math.min(totalPages, Math.trunc(page)));
    if (clamped !== page) pageInput.value = String(clamped);
    const progress = progressFromPage(clamped, totalPages);
    rangeInput.value = String(progress);
    markDirty('progress');
    if (progressLabel) progressLabel.textContent = `${progress} %`;
  });
  rangeInput?.addEventListener('input', () => {
    if (progressLabel) progressLabel.textContent = `${rangeInput.value} %`;
    if (!totalPages || !pageInput) return;
    const progress = Number(rangeInput.value);
    if (!Number.isFinite(progress)) return;
    pageInput.value = String(pageFromProgress(progress, totalPages));
    markDirty('currentPage');
  });
  statusSelect?.addEventListener('change', () => {
    if (progressRow) progressRow.hidden = statusSelect.value !== 'reading';
    // Seul le statut est marqué ici. Page, progression et date sont lues dans
    // leur dernière version sous le verrou, jamais réinjectées depuis un
    // ancien formulaire si l’utilisateur ne les a pas modifiées.
  });
  form?.querySelectorAll('[data-book-rating-input]').forEach((input) => {
    input.addEventListener('input', updateStarPreviews);
  });

  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!isOwnerSessionActive()) {
      setStatus('La session propriétaire locale est verrouillée : déverrouille l’espace privé (/prive) avant d’enregistrer.', true);
      syncOwnerGate();
      return;
    }
    if (!dirty) {
      setStatus('Aucune modification à enregistrer.');
      return;
    }
    const statusTouched = dirtyFields.has('status');
    const values = collectValues(true);
    // Le modèle attend un statut pour valider le formulaire. Si le statut n’a
    // pas été touché, le stockage ignorera cette valeur potentiellement ancienne
    // et conservera celui qu’il vient de relire dans le verrou.
    values.status = statusSelect?.value ?? formBaseline.status;
    const result = buildReadingEntryPatch(values, { book, entry: formBaseline, now: Date.now() });
    showFieldErrors(result.errors, result.warnings);
    if (!result.ok || !result.patch) {
      setStatus('Corrige les champs signalés : rien n’a été enregistré.', true);
      return;
    }
    const patch: LibraryOverridePatch = { ...result.patch };
    for (const key of Object.keys(patch)) {
      const keep = key === 'status'
        ? statusTouched
        : dirtyFields.has(key)
          || (key === 'subRatings' && hasDirtySubRatings())
          || (key === 'rediscoverAt' && dirtyFields.has('rediscover'));
      if (!keep) delete patch[key as keyof LibraryOverridePatch];
    }
    const warnings = Object.values(result.warnings).join(' ');
    lastOwnSave = Date.now();
    const stored = await updateStoredReadingEntry(
      book,
      { ...patch, status: result.patch.status },
      Date.now(),
      statusTouched,
    );
    lastOwnSave = Date.now();
    handleStoredResult(
      stored,
      `Suivi enregistré dans ce navigateur uniquement (aucune synchronisation).${warnings ? ` ${warnings}` : ''}`,
    );
  });

  rereadBtn?.addEventListener('click', async () => {
    if (!isOwnerSessionActive()) {
      setStatus('La session propriétaire locale est verrouillée : déverrouille l’espace privé (/prive) avant d’enregistrer.', true);
      syncOwnerGate();
      return;
    }
    const confirmed = window.confirm(
      'Archiver cette lecture pour en commencer une nouvelle ? Ta note et ta date actuelles seront conservées dans l’historique local de ce navigateur.',
    );
    if (!confirmed) return;
    const patch = buildRereadArchivePatch(entry);
    lastOwnSave = Date.now();
    const stored = await updateStoredReadingEntry(book, patch);
    lastOwnSave = Date.now();
    handleStoredResult(stored, 'Relecture précédente archivée dans l’historique local — à toi de relire !');
  });

  /* -------------------- recalcul après événements -------------------- */
  const refreshFromExternal = (message: string): void => {
    refreshEntry();
    renderZones();
    if (!dirty) {
      fillForm();
      setStatus(message);
    } else {
      setStatus(`${message} Tes champs non enregistrés sont conservés.`);
    }
  };
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEYS.ownerSession || event.key === null) syncOwnerGate();
    if (event.key === EVOLVING_LIBRARY_STORAGE_KEY || event.key === null) {
      refreshFromExternal('Un autre onglet a modifié les suivis locaux : fiche recalculée.');
    }
  });
  window.addEventListener(EVOLVING_LIBRARY_CHANNEL, () => {
    // Notre propre enregistrement est déjà traité par le submit / le clic.
    if (Date.now() - lastOwnSave < 1000) return;
    refreshFromExternal('Suivis locaux recalculés dans ce navigateur.');
  });
  window.addEventListener(LOCAL_DATA_CHANNEL, (event) => {
    const key = (event as CustomEvent<{ key?: string }>).detail?.key;
    if (key && key !== STORAGE_KEYS.ownerBooks) return;
    refreshFromExternal('Ajouts locaux recalculés dans ce navigateur.');
  });
  window.addEventListener(OWNER_SESSION_CHANNEL, syncOwnerGate);

  refreshEntry();
  renderZones();
  fillForm();
  syncOwnerGate();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBookReadingPanels, { once: true });
  } else {
    initBookReadingPanels();
  }
}
