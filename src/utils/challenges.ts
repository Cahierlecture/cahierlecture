import type { ShelfBook } from './library-model';
import { escapeHtml } from './library-renderer';
import type { BingoCard, PalEvent, ReadingChallenge, ReadingGoal } from './local-store';

/**
 * Défis de lecture, objectifs, bingo local et tracker PAL.
 *
 * Toutes les données manipulées ici sont LOCALES à ce navigateur
 * (localStorage) : elles ne sont ni synchronisées ni envoyées vers
 * Firebase/Netlify. Les trackers commencent vides, la sauvegarde source
 * ne contenant aucun objectif, défi ou grille de bingo.
 *
 * Ce module ne contient que des fonctions pures (calculs, validation,
 * rendu HTML échappé) : le câblage DOM vit dans src/scripts/challenges.ts.
 */

export const BINGO_CELL_COUNT = 16;
export const COUNTER_MAX = 1_000_000;
export const TARGET_MAX = 1_000_000;
export const TITLE_MAX = 200;
export const BINGO_CELL_MAX = 160;
const DAY_MS = 86_400_000;

/* ---------- Dates ---------- */

/** Valide une date « YYYY-MM-DD » réelle (ex. refuse 2026-02-30). */
export function isDateOnlyValue(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

/** Formate une date « YYYY-MM-DD » en français, en UTC pour éviter tout décalage de fuseau. */
export function formatDateOnlyFr(value: string): string {
  if (!isDateOnlyValue(value)) return value;
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${value}T00:00:00Z`));
}

/** Formate un timestamp en français (date + heure locales). */
export function formatTimestampFr(value: number): string {
  const date = new Date(value);
  if (typeof value !== 'number' || !Number.isFinite(value) || Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

/* ---------- Identifiants locaux ---------- */

/** Génère un identifiant compatible avec la validation du store local (/^[A-Za-z0-9_-]{1,120}$/). */
export function createLocalId(prefix: string, now = Date.now()): string {
  const safePrefix = prefix.replace(/[^A-Za-z0-9_-]/g, '').slice(0, 20) || 'item';
  const time = Math.max(0, Math.trunc(now)).toString(36);
  const random = Math.random().toString(36).slice(2, 10);
  return `${safePrefix}_${time}_${random}`.slice(0, 120);
}

/* ---------- Compteurs manuels ---------- */

/** Borne un compteur entre 0 et max (1 000 000 par défaut), en entier. */
export function clampCounter(value: number, max = COUNTER_MAX): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return 0;
  return Math.min(max, Math.max(0, Math.trunc(value)));
}

/** Applique un delta (+1 / −1…) à un compteur, sans jamais passer sous 0. */
export function stepCounter(current: number, delta: number): number {
  if (typeof delta !== 'number' || !Number.isFinite(delta) || delta === 0) return clampCounter(current);
  return clampCounter(clampCounter(current) + Math.trunc(delta));
}

/* ---------- Objectifs de lecture ---------- */

export type GoalType = ReadingGoal['type'];

export const GOAL_TYPE_LABELS: Record<GoalType, string> = {
  books: 'Livres lus',
  pages: 'Pages lues',
  manual: 'Compteur manuel',
};

/**
 * Une date de lecture explicite compte pour un objectif si elle est dans la
 * fenêtre [createdDate, endDate] (bornes incluses). Sans endDate, pas de borne
 * haute. La date addedAt n'intervient JAMAIS dans ce calcul.
 */
export function goalWindowContainsDate(
  goal: Pick<ReadingGoal, 'createdDate' | 'endDate'>,
  dateLecture: string,
): boolean {
  if (!isDateOnlyValue(dateLecture) || !isDateOnlyValue(goal.createdDate)) return false;
  if (dateLecture < goal.createdDate) return false;
  if (goal.endDate && isDateOnlyValue(goal.endDate) && dateLecture > goal.endDate) return false;
  return true;
}

/** Pages d'un livre : pages du livre, sinon meta.pages, sinon 0 (jamais inventé). */
export function bookPages(book: ShelfBook): number {
  const pages = book.pages ?? book.meta?.pages;
  return typeof pages === 'number' && Number.isFinite(pages) && pages > 0 ? Math.trunc(pages) : 0;
}

/**
 * Livres comptés pour un objectif : statut fusionné « read » ET dateLecture
 * explicite dans la fenêtre. Un livre PAL, wishlist ou dans tout autre statut
 * ne compte jamais, même s'il porte une dateLecture.
 */
export function booksCountedForGoal(
  goal: Pick<ReadingGoal, 'createdDate' | 'endDate'>,
  books: ShelfBook[],
): ShelfBook[] {
  return books.filter((book) => {
    if (book.entry.status !== 'read') return false;
    const dateLecture = book.entry.dateLecture;
    return typeof dateLecture === 'string' && goalWindowContainsDate(goal, dateLecture);
  });
}

/**
 * Progression courante d'un objectif :
 * - « books » : nombre de livres lus avec dateLecture explicite dans la fenêtre ;
 * - « pages » : somme des pages de ces mêmes livres ;
 * - « manual » : la valeur current persistée, bornée (boutons + / −).
 * addedAt n'est jamais utilisé.
 */
export function computeGoalProgress(goal: ReadingGoal, books: ShelfBook[]): number {
  if (goal.type === 'manual') return clampCounter(goal.current);
  const counted = booksCountedForGoal(goal, books);
  if (goal.type === 'books') return counted.length;
  return counted.reduce((total, book) => total + bookPages(book), 0);
}

/** Ratio de progression borné entre 0 et 1 (cible invalide → 0). */
export function goalProgressRatio(current: number, target: number): number {
  if (!Number.isFinite(current) || !Number.isFinite(target) || target <= 0 || current <= 0) return 0;
  return Math.min(1, current / target);
}

/* ---------- Bingo local ---------- */

/** Bascule une case de bingo (0–15) dans la liste des cases cochées, sans muter l'entrée. */
export function toggleBingoCell(done: number[], index: number): number[] {
  if (!Number.isInteger(index) || index < 0 || index >= BINGO_CELL_COUNT) return [...done];
  return done.includes(index)
    ? done.filter((cell) => cell !== index)
    : [...done, index].sort((a, b) => a - b);
}

/** Progression d'une grille : cases cochées valides, total et état complet. */
export function bingoProgress(card: Pick<BingoCard, 'done' | 'cells'>): { done: number; total: number; complete: boolean } {
  const cellsValid = Array.isArray(card.cells)
    && card.cells.length === BINGO_CELL_COUNT
    && card.cells.every((cell) => typeof cell === 'string' && cell.trim().length > 0);
  if (!cellsValid) return { done: 0, total: BINGO_CELL_COUNT, complete: false };
  const valid = new Set(
    card.done.filter((index) => Number.isInteger(index) && index >= 0 && index < BINGO_CELL_COUNT),
  );
  return { done: valid.size, total: BINGO_CELL_COUNT, complete: valid.size === BINGO_CELL_COUNT };
}

/* ---------- Tracker PAL ---------- */

export type PalAgeBucket = '0-30' | '31-90' | '91-182' | '>182';

export const PAL_BUCKET_LABELS: Record<PalAgeBucket, string> = {
  '0-30': '0–30 jours',
  '31-90': '31–90 jours',
  '91-182': '91–182 jours',
  '>182': 'Plus de 182 jours',
};

export interface PalBucketCounts {
  '0-30': number;
  '31-90': number;
  '91-182': number;
  '>182': number;
  /** Livres PAL sans addedAt exploitable : on ne l'invente pas. */
  unknown: number;
  total: number;
}

/** Bucket d'ancienneté en jours (bornes : 30, 90, 182). Les valeurs négatives sont ramenées à 0. */
export function palAgeBucket(days: number): PalAgeBucket {
  const whole = Math.max(0, Math.floor(Number.isFinite(days) ? days : 0));
  if (whole <= 30) return '0-30';
  if (whole <= 90) return '31-90';
  if (whole <= 182) return '91-182';
  return '>182';
}

/** Livres dont le statut fusionné est « pal ». */
export function currentPalBooks(books: ShelfBook[]): ShelfBook[] {
  return books.filter((book) => book.entry.status === 'pal');
}

/**
 * Ancienneté du stock PAL actuel, calculée depuis les vrais addedAt des
 * livres fusionnés (sauvegarde + modifications locales). Les livres PAL sans
 * addedAt sont comptés à part (« unknown ») plutôt que datés arbitrairement.
 */
export function computePalBuckets(books: ShelfBook[], now: number): PalBucketCounts {
  const counts: PalBucketCounts = { '0-30': 0, '31-90': 0, '91-182': 0, '>182': 0, unknown: 0, total: 0 };
  for (const book of books) {
    if (book.entry.status !== 'pal') continue;
    counts.total += 1;
    const addedAt = book.entry.addedAt;
    if (typeof addedAt !== 'number' || !Number.isFinite(addedAt) || addedAt <= 0) {
      counts.unknown += 1;
      continue;
    }
    counts[palAgeBucket((now - addedAt) / DAY_MS)] += 1;
  }
  return counts;
}

/** Compteurs des événements PAL locaux (added / completed). */
export function summarizePalEvents(events: PalEvent[]): { added: number; completed: number; total: number } {
  let added = 0;
  let completed = 0;
  for (const event of events) {
    if (event.type === 'added') added += 1;
    else if (event.type === 'completed') completed += 1;
  }
  return { added, completed, total: added + completed };
}

/* ---------- Validation des formulaires ---------- */

export type ValidationResult<T> = { ok: true; value: T } | { ok: false; error: string };

function validateTitle(raw: string, label: string): ValidationResult<string> {
  const title = raw.trim().replace(/\s+/g, ' ');
  if (!title) return { ok: false, error: `${label} : donnez un titre.` };
  if (title.length > TITLE_MAX) return { ok: false, error: `${label} : le titre est limité à ${TITLE_MAX} caractères.` };
  return { ok: true, value: title };
}

function validateTarget(raw: string): ValidationResult<number> {
  const target = Number(raw.trim());
  if (!Number.isInteger(target) || target < 1 || target > TARGET_MAX) {
    return { ok: false, error: `La cible doit être un nombre entier entre 1 et ${TARGET_MAX}.` };
  }
  return { ok: true, value: target };
}

export interface GoalFormInput {
  title: string;
  type: string;
  target: string;
  endDate: string;
}

export interface ValidGoalInput {
  title: string;
  type: GoalType;
  target: number;
  endDate?: string;
}

/** Valide la création d'un objectif. `createdDate` est la date réelle du jour (borne de la date de fin). */
export function validateGoalInput(input: GoalFormInput, createdDate: string): ValidationResult<ValidGoalInput> {
  const title = validateTitle(input.title, 'Objectif');
  if (!title.ok) return title;
  if (input.type !== 'books' && input.type !== 'pages' && input.type !== 'manual') {
    return { ok: false, error: 'Choisissez un type d’objectif valide (livres, pages ou manuel).' };
  }
  const target = validateTarget(input.target);
  if (!target.ok) return target;
  const endDate = input.endDate.trim();
  if (endDate) {
    if (!isDateOnlyValue(endDate)) return { ok: false, error: 'La date de fin est invalide.' };
    if (isDateOnlyValue(createdDate) && endDate < createdDate) {
      return { ok: false, error: 'La date de fin doit être postérieure ou égale à la date de création.' };
    }
  }
  const value: ValidGoalInput = { title: title.value, type: input.type, target: target.value };
  if (endDate) value.endDate = endDate;
  return { ok: true, value };
}

/** Valide la création d'un défi manuel (titre + cible). */
export function validateChallengeInput(input: { title: string; target: string }): ValidationResult<{ title: string; target: number }> {
  const title = validateTitle(input.title, 'Défi');
  if (!title.ok) return title;
  const target = validateTarget(input.target);
  if (!target.ok) return target;
  return { ok: true, value: { title: title.value, target: target.value } };
}

/** Valide la création d'un bingo : titre + exactement 16 cases toutes remplies. */
export function validateBingoInput(input: { title: string; cells: string[] }): ValidationResult<{ title: string; cells: string[] }> {
  const title = validateTitle(input.title, 'Bingo');
  if (!title.ok) return title;
  if (!Array.isArray(input.cells) || input.cells.length !== BINGO_CELL_COUNT) {
    return { ok: false, error: `Une grille de bingo contient exactement ${BINGO_CELL_COUNT} cases.` };
  }
  const cells = input.cells.map((cell) => cell.trim().replace(/\s+/g, ' '));
  if (cells.some((cell) => !cell)) {
    return { ok: false, error: `Toutes les ${BINGO_CELL_COUNT} cases doivent être remplies.` };
  }
  if (cells.some((cell) => cell.length > BINGO_CELL_MAX)) {
    return { ok: false, error: `Chaque case est limitée à ${BINGO_CELL_MAX} caractères.` };
  }
  return { ok: true, value: { title: title.value, cells } };
}

/* ---------- Rendu HTML (fonctions pures, contenus échappés) ---------- */

function progressBarHtml(current: number, target: number, label: string): string {
  const percent = Math.round(goalProgressRatio(current, target) * 100);
  const valueNow = Math.max(0, Math.min(current, target));
  return `<div class="challenges-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${target}" aria-valuenow="${valueNow}" aria-label="${escapeHtml(label)}"><span class="challenges-progress-bar" style="width:${percent}%"></span></div>`;
}

function stepperHtml(action: string, id: string, title: string): string {
  return `<div class="challenges-stepper">
<button type="button" class="btn btn-ghost btn-sm" data-action="${escapeHtml(action)}" data-id="${escapeHtml(id)}" data-delta="-1" aria-label="Diminuer : ${escapeHtml(title)}">−</button>
<button type="button" class="btn btn-ghost btn-sm" data-action="${escapeHtml(action)}" data-id="${escapeHtml(id)}" data-delta="1" aria-label="Augmenter : ${escapeHtml(title)}">+</button>
</div>`;
}

function deleteButtonHtml(action: string, id: string, label: string): string {
  return `<button type="button" class="btn btn-ghost btn-sm challenges-delete" data-action="${escapeHtml(action)}" data-id="${escapeHtml(id)}">${escapeHtml(label)}</button>`;
}

function goalWindowLabel(goal: ReadingGoal): string {
  return goal.endDate
    ? `Du ${formatDateOnlyFr(goal.createdDate)} au ${formatDateOnlyFr(goal.endDate)}`
    : `Depuis le ${formatDateOnlyFr(goal.createdDate)}`;
}

/** Rendu d'un objectif. La progression books/pages est recalculée à partir des livres fusionnés. */
export function renderGoalItem(goal: ReadingGoal, books: ShelfBook[]): string {
  const current = computeGoalProgress(goal, books);
  const reached = current >= goal.target;
  const typeLabel = GOAL_TYPE_LABELS[goal.type] ?? 'Objectif';
  const unit = goal.type === 'pages' ? ' pages' : goal.type === 'books' ? ' livres' : '';
  const manual = goal.type === 'manual';
  const note = manual
    ? '<p class="challenges-note">Compteur manuel : les boutons + / − modifient la valeur enregistrée dans ce navigateur.</p>'
    : '<p class="challenges-note">Progression calculée à partir des livres marqués comme lus dont la date de lecture explicite est comprise dans la période (addedAt n’est jamais utilisé).</p>';
  return `<li class="challenges-item" data-goal-id="${escapeHtml(goal.id)}">
<div class="challenges-item-head">
<h3>${escapeHtml(goal.title)}</h3>
<span class="challenges-badge${reached ? ' is-reached' : ''}">${reached ? 'Objectif atteint 🎉' : escapeHtml(typeLabel)}</span>
</div>
<p class="challenges-meta">${escapeHtml(typeLabel)} · ${escapeHtml(goalWindowLabel(goal))} · cible : ${goal.target}${escapeHtml(unit)}</p>
<p class="challenges-count"><strong>${current}</strong> / ${goal.target}${escapeHtml(unit)}</p>
${progressBarHtml(current, goal.target, `Progression de l’objectif ${goal.title} : ${current} sur ${goal.target}`)}
${note}
<div class="challenges-item-actions">
${manual ? stepperHtml('goal-step', goal.id, goal.title) : ''}
${deleteButtonHtml('goal-delete', goal.id, 'Supprimer cet objectif')}
</div>
</li>`;
}

export function renderGoalsHtml(goals: ReadingGoal[], books: ShelfBook[]): string {
  if (!goals.length) {
    return '<p class="challenges-empty">Aucun objectif pour le moment. Les trackers locaux commencent vides : ils sont propres à ce navigateur et ne proviennent d’aucune sauvegarde en ligne.</p>';
  }
  return `<ul class="challenges-list">${goals.map((goal) => renderGoalItem(goal, books)).join('')}</ul>`;
}

export function renderChallengeItem(challenge: ReadingChallenge): string {
  const reached = challenge.current >= challenge.target;
  return `<li class="challenges-item" data-challenge-id="${escapeHtml(challenge.id)}">
<div class="challenges-item-head">
<h3>${escapeHtml(challenge.title)}</h3>
<span class="challenges-badge${reached ? ' is-reached' : ''}">${reached ? 'Défi relevé 🎉' : 'Défi manuel'}</span>
</div>
<p class="challenges-count"><strong>${challenge.current}</strong> / ${challenge.target}</p>
${progressBarHtml(challenge.current, challenge.target, `Progression du défi ${challenge.title} : ${challenge.current} sur ${challenge.target}`)}
<p class="challenges-note">Compteur manuel persistant, enregistré dans ce navigateur. Aucun participant en ligne n’est inventé ni affiché.</p>
<div class="challenges-item-actions">
${stepperHtml('challenge-step', challenge.id, challenge.title)}
${deleteButtonHtml('challenge-delete', challenge.id, 'Supprimer ce défi')}
</div>
</li>`;
}

export function renderChallengesHtml(challenges: ReadingChallenge[]): string {
  if (!challenges.length) {
    return '<p class="challenges-empty">Aucun défi pour le moment. Les trackers locaux commencent vides : créez votre premier défi ci-dessus.</p>';
  }
  return `<ul class="challenges-list">${challenges.map((challenge) => renderChallengeItem(challenge)).join('')}</ul>`;
}

export function renderBingoCardItem(card: BingoCard): string {
  const progress = bingoProgress(card);
  const done = new Set(card.done);
  const cells = card.cells
    .map((cell, index) => {
      const isDone = done.has(index);
      return `<button type="button" class="challenges-bingo-cell${isDone ? ' is-done' : ''}" data-action="bingo-toggle" data-id="${escapeHtml(card.id)}" data-index="${index}" aria-pressed="${isDone ? 'true' : 'false'}">${isDone ? '<span aria-hidden="true">✔ </span>' : ''}${escapeHtml(cell)}</button>`;
    })
    .join('');
  return `<article class="challenges-item challenges-bingo-card" data-card-id="${escapeHtml(card.id)}">
<div class="challenges-item-head">
<h3>${escapeHtml(card.title)}</h3>
<span class="challenges-badge${progress.complete ? ' is-reached' : ''}">${progress.complete ? 'Grille complète 🎉' : `${progress.done}/${progress.total} cases`}</span>
</div>
<p class="challenges-meta">Grille créée dans ce navigateur le ${escapeHtml(formatTimestampFr(card.createdAt))} — aucune grille n’existait dans la sauvegarde.</p>
<div class="challenges-bingo-grid" role="group" aria-label="Grille de bingo : ${escapeHtml(card.title)}">${cells}</div>
<p class="challenges-note">Cases cochables persistées localement dans ce navigateur, non synchronisées.</p>
<div class="challenges-item-actions">
${deleteButtonHtml('bingo-delete', card.id, 'Supprimer cette grille')}
</div>
</article>`;
}

export function renderBingoHtml(cards: BingoCard[]): string {
  if (!cards.length) {
    return '<p class="challenges-empty">Aucun bingo local pour le moment. Créez une grille de 16 cases toutes renseignées ci-dessus : elle sera stockée uniquement dans ce navigateur.</p>';
  }
  return `<div class="challenges-bingo-list">${cards.map((card) => renderBingoCardItem(card)).join('')}</div>`;
}

const PAL_EVENTS_DISPLAYED = 50;

/**
 * Rendu du tracker PAL : stock actuel, ancienneté par buckets et événements
 * locaux. N'enregistre rien : les événements sont produits par les changements
 * de statut dans les autres modules.
 */
export function renderPalHtml(books: ShelfBook[], events: PalEvent[], now: Date): string {
  const palBooks = currentPalBooks(books);
  const buckets = computePalBuckets(books, now.getTime());
  const summary = summarizePalEvents(events);
  const titles = new Map(books.map((book) => [book.id, book.title]));

  const stockItems = palBooks
    .map((book) => {
      const addedAt = book.entry.addedAt;
      const added = typeof addedAt === 'number' && Number.isFinite(addedAt) && addedAt > 0
        ? `ajouté le ${formatTimestampFr(addedAt)}`
        : 'date d’ajout inconnue';
      return `<li><strong>${escapeHtml(book.title)}</strong> — ${escapeHtml(book.author)} <span class="challenges-meta">(${escapeHtml(added)})</span></li>`;
    })
    .join('');

  const bucketItems = (Object.keys(PAL_BUCKET_LABELS) as PalAgeBucket[])
    .map((key) => `<li>${escapeHtml(PAL_BUCKET_LABELS[key])} : <strong>${buckets[key]}</strong></li>`)
    .join('');

  const eventItems = events
    .slice(0, PAL_EVENTS_DISPLAYED)
    .map((event) => {
      const label = event.type === 'added' ? 'Ajouté à la PAL' : 'Lecture terminée';
      const title = titles.get(event.bookId) ?? event.bookId;
      const readDate = event.dateLecture ? ` (date de lecture : ${formatDateOnlyFr(event.dateLecture)})` : '';
      return `<li>${escapeHtml(formatTimestampFr(event.at))} — ${escapeHtml(label)} : <strong>${escapeHtml(title)}</strong>${escapeHtml(readDate)}</li>`;
    })
    .join('');

  return `<div class="challenges-pal">
<section class="challenges-pal-block" aria-label="Stock PAL actuel">
<h3>Stock PAL actuel : ${palBooks.length} livre${palBooks.length > 1 ? 's' : ''}</h3>
${palBooks.length ? `<ul class="challenges-pal-list">${stockItems}</ul>` : '<p class="challenges-empty">Aucun livre dans la PAL pour le moment.</p>'}
</section>
<section class="challenges-pal-block" aria-label="Ancienneté dans la PAL">
<h3>Ancienneté dans la PAL</h3>
<ul class="challenges-buckets">${bucketItems}<li>Sans date d’ajout connue : <strong>${buckets.unknown}</strong></li></ul>
<p class="challenges-note">Ancienneté calculée depuis les vrais <code>addedAt</code> des livres PAL fusionnés (sauvegarde + modifications locales), en jours écoulés. Les livres sans date ne sont pas datés arbitrairement.</p>
</section>
<section class="challenges-pal-block" aria-label="Événements PAL locaux">
<h3>Événements PAL locaux</h3>
<p>${summary.added} ajout${summary.added > 1 ? 's' : ''} à la PAL et ${summary.completed} lecture${summary.completed > 1 ? 's' : ''} terminée${summary.completed > 1 ? 's' : ''} enregistrés sur ce navigateur (${summary.total} au total).</p>
${events.length ? `<ul class="challenges-pal-events">${eventItems}</ul>${events.length > PAL_EVENTS_DISPLAYED ? `<p class="challenges-note">Les ${PAL_EVENTS_DISPLAYED} événements les plus récents sont affichés sur ${events.length}.</p>` : ''}` : '<p class="challenges-empty">Aucun événement PAL enregistré pour le moment sur ce navigateur.</p>'}
<p class="challenges-note">Les conversions antérieures ne peuvent pas être reconstruites : la sauvegarde ne contient aucun <code>palHistory</code> ni <code>statusHistory</code>. Cette page n’enregistre aucun événement elle-même : ils sont produits par les changements de statut dans les autres modules (bibliothèque évolutive, espace privé).</p>
</section>
</div>`;
}
