import {
  BINGO_CELL_COUNT,
  createLocalId,
  renderBingoHtml,
  renderChallengesHtml,
  renderGoalsHtml,
  renderPalHtml,
  stepCounter,
  toggleBingoCell,
  validateBingoInput,
  validateChallengeInput,
  validateGoalInput,
} from '../utils/challenges';
import { mergeLibraryBooks, todayKey, type EvolvingBook, type ShelfBook } from '../utils/library-model';
import {
  EVOLVING_LIBRARY_CHANNEL,
  EVOLVING_LIBRARY_STORAGE_KEY,
  LIBRARY_STORAGE_LOCK,
  loadStoredLibraryOverrides,
} from '../utils/library-storage';
import { STORAGE_LOCK_UNAVAILABLE_MESSAGE, withStorageLockOr } from '../utils/storage-lock';
import {
  LOCAL_DATA_CHANNEL,
  STORAGE_KEYS,
  loadBingoCards,
  loadChallenges,
  loadGoals,
  loadLocalBooks,
  loadPalEvents,
  isLocalDataReadable,
  mergeLocalBooks,
  saveBingoCards,
  saveChallenges,
  saveGoals,
  type BingoCard,
  type PalEvent,
  type ReadingChallenge,
  type ReadingGoal,
} from '../utils/local-store';

/**
 * Câblage navigateur de la page /defis.
 *
 * Tout est LOCAL à ce navigateur (localStorage) : aucun réseau, aucun Firebase.
 * Ce module n'enregistre aucun événement PAL lui-même : ils sont produits par
 * les changements de statut dans les autres modules. Il se contente de lire
 * loadPalEvents() et de se recalculer sur storage / LOCAL_DATA_CHANNEL /
 * EVOLVING_LIBRARY_CHANNEL.
 */

const TRACKER_KEYS: ReadonlySet<string> = new Set([
  STORAGE_KEYS.readingGoals,
  STORAGE_KEYS.readingChallenges,
  STORAGE_KEYS.bingoCards,
  STORAGE_KEYS.palEvents,
  STORAGE_KEYS.ownerBooks,
]);

const trackersReadable = () => [...TRACKER_KEYS].every(isLocalDataReadable);

const DELETE_LABELS: Record<string, string> = {
  'goal-delete': 'cet objectif',
  'challenge-delete': 'ce défi',
  'bingo-delete': 'cette grille de bingo',
};

function parseStaticBooks(serialized: string | undefined): EvolvingBook[] {
  if (!serialized) return [];
  try {
    const parsed: unknown = JSON.parse(serialized);
    return Array.isArray(parsed) ? (parsed as EvolvingBook[]) : [];
  } catch {
    return [];
  }
}

export function initChallengesPage(): void {
  document.querySelectorAll<HTMLElement>('[data-challenges-page]').forEach((root) => {
    if (root.dataset.challengesInitialized === 'true') return;
    root.dataset.challengesInitialized = 'true';

    const goalsRoot = root.querySelector<HTMLElement>('[data-challenges-goals]');
    const challengesRoot = root.querySelector<HTMLElement>('[data-challenges-list]');
    const bingoRoot = root.querySelector<HTMLElement>('[data-challenges-bingo]');
    const palRoot = root.querySelector<HTMLElement>('[data-challenges-pal]');
    const status = root.querySelector<HTMLElement>('[data-challenges-status]');
    if (!goalsRoot || !challengesRoot || !bingoRoot || !palRoot) return;

    const staticBooks = parseStaticBooks(root.dataset.challengesBooks);
    let shelfBooks: ShelfBook[] = [];
    let goals: ReadingGoal[] = [];
    let challenges: ReadingChallenge[] = [];
    let cards: BingoCard[] = [];
    let events: PalEvent[] = [];

    const refreshBooks = () => {
      const books = mergeLocalBooks(staticBooks, loadLocalBooks());
      shelfBooks = mergeLibraryBooks(books, loadStoredLibraryOverrides());
    };
    const refreshTrackers = () => {
      goals = loadGoals();
      challenges = loadChallenges();
      cards = loadBingoCards();
      events = loadPalEvents();
    };
    const refreshAll = () => {
      refreshBooks();
      refreshTrackers();
    };

    const say = (message: string) => {
      if (status) status.textContent = message;
    };

    const render = (message = '') => {
      goalsRoot.innerHTML = renderGoalsHtml(goals, shelfBooks);
      challengesRoot.innerHTML = renderChallengesHtml(challenges);
      bingoRoot.innerHTML = renderBingoHtml(cards);
      palRoot.innerHTML = renderPalHtml(shelfBooks, events, new Date());
      if (message) say(message);
    };

    const persistMessage = (saved: boolean, success: string): string =>
      saved
        ? success
        : 'Échec de l’enregistrement local : aucune modification n’a été enregistrée. L’état affiché est l’état réellement sauvegardé.';

    refreshAll();
    render();

    root.addEventListener('click', async (event) => {
      if (!(event.target instanceof Element)) return;
      const trigger = event.target.closest<HTMLElement>('[data-action]');
      if (!trigger || !root.contains(trigger)) return;
      const action = trigger.dataset.action ?? '';
      const id = trigger.dataset.id ?? '';

      await withStorageLockOr(LIBRARY_STORAGE_LOCK, () => {
        refreshAll();
        if (!trackersReadable()) {
          say('Des données locales sont illisibles : aucune modification ne les écrasera.');
          return;
        }

      if (action === 'goal-step') {
        const delta = Number(trigger.dataset.delta);
        const goal = goals.find((item) => item.id === id);
        if (!goal || goal.type !== 'manual' || !Number.isFinite(delta) || delta === 0) return;
        const next = goals.map((item) => (item.id === id ? { ...item, current: stepCounter(item.current, delta) } : item));
        const saved = saveGoals(next);
        refreshTrackers();
        const updated = goals.find((item) => item.id === id);
        render(persistMessage(saved, `Compteur de « ${goal.title} » : ${updated?.current ?? 0} / ${goal.target}.`));
      } else if (action === 'challenge-step') {
        const delta = Number(trigger.dataset.delta);
        const challenge = challenges.find((item) => item.id === id);
        if (!challenge || !Number.isFinite(delta) || delta === 0) return;
        const next = challenges.map((item) => (item.id === id ? { ...item, current: stepCounter(item.current, delta) } : item));
        const saved = saveChallenges(next);
        refreshTrackers();
        const updated = challenges.find((item) => item.id === id);
        render(persistMessage(saved, `Défi « ${challenge.title} » : ${updated?.current ?? 0} / ${challenge.target}.`));
      } else if (action === 'bingo-toggle') {
        const index = Number(trigger.dataset.index);
        const card = cards.find((item) => item.id === id);
        if (!card || !Number.isInteger(index) || index < 0 || index >= BINGO_CELL_COUNT) return;
        const next = cards.map((item) => (item.id === id ? { ...item, done: toggleBingoCell(item.done, index) } : item));
        const saved = saveBingoCards(next);
        refreshTrackers();
        render(persistMessage(saved, 'Case de bingo mise à jour dans ce navigateur.'));
      } else if (action === 'goal-delete' || action === 'challenge-delete' || action === 'bingo-delete') {
        const label = DELETE_LABELS[action] ?? 'cet élément local';
        if (!window.confirm(`Supprimer ${label} ? Cette action est définitive et ne concerne que ce navigateur.`)) return;
        if (action === 'goal-delete') {
          const saved = saveGoals(goals.filter((item) => item.id !== id));
          refreshTrackers();
          render(persistMessage(saved, 'Objectif supprimé de ce navigateur.'));
        } else if (action === 'challenge-delete') {
          const saved = saveChallenges(challenges.filter((item) => item.id !== id));
          refreshTrackers();
          render(persistMessage(saved, 'Défi supprimé de ce navigateur.'));
        } else {
          const saved = saveBingoCards(cards.filter((item) => item.id !== id));
          refreshTrackers();
          render(persistMessage(saved, 'Grille de bingo supprimée de ce navigateur.'));
        }
      } else if (action === 'export-local') {
        const payload = {
          version: 1,
          module: 'defis',
          exportedAt: new Date().toISOString(),
          notice: 'Export local : données présentes uniquement dans ce navigateur, non synchronisées avec Firebase/Netlify.',
          goals,
          challenges,
          bingoCards: cards,
          palEvents: events,
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `cahierlecture-defis-local-${todayKey()}.json`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 0);
        say('Export JSON téléchargé : objectifs, défis, grilles de bingo et événements PAL locaux.');
      }
      }, () => { say(STORAGE_LOCK_UNAVAILABLE_MESSAGE); });
    });

    root.addEventListener('submit', async (event) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement) || !root.contains(form)) return;
      event.preventDefault();
      await withStorageLockOr(LIBRARY_STORAGE_LOCK, () => {
        refreshAll();
        if (!trackersReadable()) {
          say('Des données locales sont illisibles : le formulaire est conservé et rien ne sera écrasé.');
          return;
        }
      const data = new FormData(form);
      const error = form.querySelector<HTMLElement>('[data-form-error]');
      const showError = (message: string) => {
        if (error) error.textContent = message;
        say(message);
      };

      if (form.matches('[data-goal-form]')) {
        const result = validateGoalInput(
          {
            title: String(data.get('title') ?? ''),
            type: String(data.get('type') ?? ''),
            target: String(data.get('target') ?? ''),
            endDate: String(data.get('endDate') ?? ''),
          },
          todayKey(),
        );
        if (!result.ok) {
          showError(result.error);
          return;
        }
        const now = Date.now();
        const goal: ReadingGoal = {
          id: createLocalId('goal', now),
          title: result.value.title,
          type: result.value.type,
          target: result.value.target,
          current: 0,
          createdAt: now,
          createdDate: todayKey(new Date(now)),
        };
        if (result.value.endDate) goal.endDate = result.value.endDate;
        const saved = saveGoals([...goals, goal]);
        if (!saved) {
          showError('Échec de l’enregistrement local : le formulaire est conservé et aucun objectif n’a été ajouté.');
          return;
        }
        form.reset();
        if (error) error.textContent = '';
        refreshTrackers();
        render(persistMessage(saved, `Objectif « ${goal.title} » créé dans ce navigateur (date de création : aujourd’hui).`));
      } else if (form.matches('[data-challenge-form]')) {
        const result = validateChallengeInput({
          title: String(data.get('title') ?? ''),
          target: String(data.get('target') ?? ''),
        });
        if (!result.ok) {
          showError(result.error);
          return;
        }
        const now = Date.now();
        const challenge: ReadingChallenge = {
          id: createLocalId('challenge', now),
          title: result.value.title,
          target: result.value.target,
          current: 0,
          createdAt: now,
        };
        const saved = saveChallenges([...challenges, challenge]);
        if (!saved) {
          showError('Échec de l’enregistrement local : le formulaire est conservé et aucun défi n’a été ajouté.');
          return;
        }
        form.reset();
        if (error) error.textContent = '';
        refreshTrackers();
        render(persistMessage(saved, `Défi « ${challenge.title} » créé dans ce navigateur.`));
      } else if (form.matches('[data-bingo-form]')) {
        const result = validateBingoInput({
          title: String(data.get('title') ?? ''),
          cells: data.getAll('cell').map((cell) => String(cell)),
        });
        if (!result.ok) {
          showError(result.error);
          return;
        }
        const now = Date.now();
        const card: BingoCard = {
          id: createLocalId('bingo', now),
          title: result.value.title,
          cells: result.value.cells,
          done: [],
          createdAt: now,
        };
        const saved = saveBingoCards([...cards, card]);
        if (!saved) {
          showError('Échec de l’enregistrement local : le formulaire est conservé et aucune grille n’a été ajoutée.');
          return;
        }
        form.reset();
        if (error) error.textContent = '';
        refreshTrackers();
        render(persistMessage(saved, `Grille de bingo « ${card.title} » créée dans ce navigateur (16 cases).`));
      }
      }, () => { say(STORAGE_LOCK_UNAVAILABLE_MESSAGE); });
    });

    window.addEventListener('storage', (event) => {
      if (event.key === null || event.key === EVOLVING_LIBRARY_STORAGE_KEY || TRACKER_KEYS.has(event.key)) {
        refreshAll();
        render('Trackers locaux mis à jour depuis un autre onglet.');
      }
    });
    window.addEventListener(LOCAL_DATA_CHANNEL, (event) => {
      const detail = (event as CustomEvent<{ key?: string }>).detail;
      if (!detail?.key || !TRACKER_KEYS.has(detail.key)) return;
      refreshAll();
      render();
    });
    window.addEventListener(EVOLVING_LIBRARY_CHANNEL, () => {
      refreshBooks();
      render();
    });
  });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initChallengesPage, { once: true });
  else initChallengesPage();
}
