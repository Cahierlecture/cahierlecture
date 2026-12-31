import type { ReadingBookInfo } from '../generated/reading-meta';
import {
  defaultEntry,
  isShelfStatus,
  mergeLibraryBooks,
  todayKey,
  type EvolvingBook,
  type LibraryOverridePatch,
  type LibraryOverrides,
  type ShelfStatus,
} from './library-model';
import {
  LIBRARY_STORAGE_LOCK,
  readStoredLibraryOverrides,
  sanitizeLibraryOverridesForWrite,
  saveStoredLibraryOverrides,
} from './library-storage';
import { withStorageLockOr } from './storage-lock';

export const LOCAL_DATA_CHANNEL = 'cahierlecture:local-data-changed';
export const STORAGE_KEYS = {
  ownerLock: 'cahierlecture.ownerLock.v1',
  ownerSession: 'cahierlecture.ownerSession.v1',
  ownerBooks: 'cahierlecture.ownerBooks.v1',
  palEvents: 'cahierlecture.palEvents.v1',
  discoverPreferences: 'cahierlecture.discoverPreferences.v1',
  readingGoals: 'cahierlecture.readingGoals.v1',
  readingChallenges: 'cahierlecture.readingChallenges.v1',
  bingoCards: 'cahierlecture.bingoCards.v1',
} as const;

export interface LocalBook {
  id: string;
  title: string;
  slug: string;
  author: string;
  cover?: string;
  summary: string;
  genres: string[];
  pages?: number;
  year?: number;
  publisher?: string;
  saga?: { name: string; tome?: string; total?: string; status?: string; note?: string };
  status: ShelfStatus;
  createdAt: number;
  addedAt?: number;
  dateLecture?: string;
  myRating?: number;
  info?: ReadingBookInfo;
  local: true;
}

export interface PalEvent {
  id: string;
  bookId: string;
  type: 'added' | 'completed';
  at: number;
  dateLecture?: string;
}

export interface DiscoverPreferences {
  genres: string[];
  length: '' | 'court' | 'moyen' | 'long';
}

export interface ReadingGoal {
  id: string;
  title: string;
  type: 'books' | 'pages' | 'manual';
  target: number;
  current: number;
  createdAt: number;
  createdDate: string;
  endDate?: string;
}

export interface ReadingChallenge {
  id: string;
  title: string;
  target: number;
  current: number;
  createdAt: number;
}

export interface BingoCard {
  id: string;
  title: string;
  cells: string[];
  done: number[];
  createdAt: number;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function text(value: unknown, maximum: number): string {
  return typeof value === 'string' ? value.trim().slice(0, maximum) : '';
}

function strings(value: unknown, maximumItems = 30, maximumLength = 100): string[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.map((item) => text(item, maximumLength)).filter(Boolean))].slice(0, maximumItems);
}

function finiteNumber(value: unknown, minimum: number, maximum: number): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) && value >= minimum && value <= maximum ? value : undefined;
}

function integer(value: unknown, minimum: number, maximum: number): number | undefined {
  const number = finiteNumber(value, minimum, maximum);
  return number !== undefined && Number.isInteger(number) ? number : undefined;
}

function rating(value: unknown): number | undefined {
  const number = finiteNumber(value, 0, 5);
  return number !== undefined && Number.isInteger(number * 2) ? number : undefined;
}

function dateOnly(value: unknown): string | undefined {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value ? value : undefined;
}

function safeCover(value: unknown): string | undefined {
  const cover = text(value, 900_000);
  if (/^\/(?!\/)[-A-Za-z0-9_./]+$/.test(cover) && !cover.includes('..')) return cover;
  if (/^data:image\/(?:png|jpe?g|webp);base64,[A-Za-z0-9+/=]+$/.test(cover) && cover.length <= 900_000) return cover;
  return undefined;
}

function sanitizeInfo(value: unknown): ReadingBookInfo | undefined {
  if (!isRecord(value)) return undefined;
  const info: ReadingBookInfo = {};
  const pays = strings(value.pays, 20, 100);
  const themes = strings(value.themes, 40, 100);
  const structure = strings(value.structure, 30, 100);
  const traits = strings(value.traits, 30, 100);
  const univers = strings(value.univers, 30, 100);
  if (pays.length) info.pays = pays;
  if (themes.length) info.themes = themes;
  if (structure.length) info.structure = structure;
  if (traits.length) info.traits = traits;
  if (univers.length) info.univers = univers;
  for (const key of ['nationaliteAuteur', 'prixLitteraire', 'rythmeNiveau', 'ambiance', 'lieux', 'epoque'] as const) {
    const item = text(value[key], 300);
    if (item) info[key] = item;
  }
  for (const key of ['violence', 'romance', 'smut'] as const) {
    const item = integer(value[key], 0, 5);
    if (item !== undefined) info[key] = item;
  }
  return Object.keys(info).length ? info : undefined;
}

export function sanitizeLocalBook(value: unknown): LocalBook | undefined {
  if (!isRecord(value)) return undefined;
  const id = text(value.id, 120);
  const title = text(value.title, 300);
  const author = text(value.author, 300);
  if (!/^[A-Za-z0-9_-]{1,120}$/.test(id) || !title || !author) return undefined;
  const createdAt = finiteNumber(value.createdAt, 0, 8_640_000_000_000_000);
  if (createdAt === undefined) return undefined;
  if (!isShelfStatus(value.status)) return undefined;
  const status = value.status;
  const book: LocalBook = {
    id,
    title,
    author,
    slug: text(value.slug, 160) || id,
    summary: text(value.summary, 10_000),
    genres: strings(value.genres, 20, 80).length ? strings(value.genres, 20, 80) : ['Roman'],
    status,
    createdAt,
    local: true,
  };
  const cover = safeCover(value.cover);
  const pages = integer(value.pages, 1, 100_000);
  const year = integer(value.year, 1000, 2100);
  const publisher = text(value.publisher, 200);
  const addedAt = finiteNumber(value.addedAt, 0, 8_640_000_000_000_000);
  const dateLecture = dateOnly(value.dateLecture);
  const myRating = rating(value.myRating);
  const info = sanitizeInfo(value.info);
  if (value.cover !== undefined && value.cover !== '' && !cover) return undefined;
  if (value.pages !== undefined && value.pages !== '' && pages === undefined) return undefined;
  if (value.year !== undefined && value.year !== '' && year === undefined) return undefined;
  if (value.addedAt !== undefined && addedAt === undefined) return undefined;
  if (value.dateLecture !== undefined && value.dateLecture !== '' && !dateLecture) return undefined;
  if (value.myRating !== undefined && value.myRating !== '' && myRating === undefined) return undefined;
  if (cover) book.cover = cover;
  if (pages !== undefined) book.pages = pages;
  if (year !== undefined) book.year = year;
  if (publisher) book.publisher = publisher;
  if (addedAt !== undefined) book.addedAt = addedAt;
  if (dateLecture) book.dateLecture = dateLecture;
  if (myRating !== undefined) book.myRating = myRating;
  if (info) book.info = info;
  if (isRecord(value.saga) && text(value.saga.name, 200)) {
    book.saga = {
      name: text(value.saga.name, 200),
      tome: text(value.saga.tome, 40) || undefined,
      total: text(value.saga.total, 40) || undefined,
      status: text(value.saga.status, 40) || 'unknown',
      note: text(value.saga.note, 500) || undefined,
    };
  }
  return book;
}

export function sanitizeLocalBooks(value: unknown): LocalBook[] {
  const items = Array.isArray(value) ? value : isRecord(value) && Array.isArray(value.items) ? value.items : [];
  const result: LocalBook[] = [];
  const ids = new Set<string>();
  for (const item of items) {
    const book = sanitizeLocalBook(item);
    if (book && !ids.has(book.id)) {
      ids.add(book.id);
      result.push(book);
    }
  }
  return result;
}

export function localBookToEvolvingBook(book: LocalBook): EvolvingBook {
  return {
    id: book.id,
    title: book.title,
    slug: book.slug,
    author: book.author,
    cover: book.cover,
    summary: book.summary,
    genres: book.genres,
    pages: book.pages,
    year: book.year,
    publisher: book.publisher,
    saga: book.saga,
    status: book.status,
    featured: false,
    info: book.info,
    local: true,
    meta: {
      inOwnerLibrary: true,
      addedAt: book.addedAt ?? book.createdAt,
      catalogAddedAt: book.createdAt,
      dateLecture: book.dateLecture,
      progress: book.status === 'read' ? 100 : 0,
      myRating: book.myRating,
      pages: book.pages,
      publisher: book.publisher,
      status: book.status,
    },
  };
}

export function mergeLocalBooks(staticBooks: EvolvingBook[], localBooks: LocalBook[]): EvolvingBook[] {
  const ids = new Set(staticBooks.map((book) => book.id));
  return [...staticBooks, ...localBooks.filter((book) => !ids.has(book.id)).map(localBookToEvolvingBook)];
}

export function normalizeBookIdentity(title: string, author: string): string {
  const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  return `${normalize(title)}|${normalize(author)}`;
}

function emitChange(key: string): void {
  if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent(LOCAL_DATA_CHANNEL, { detail: { key } }));
}

interface ItemsReadResult {
  items: unknown[];
  status: 'empty' | 'ok' | 'invalid';
}

function readItems(key: string): ItemsReadResult {
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') return { items: [], status: 'empty' };
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return { items: [], status: 'empty' };
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) return { items: parsed, status: 'ok' };
    if (isRecord(parsed) && parsed.version === 1 && Array.isArray(parsed.items)) return { items: parsed.items, status: 'ok' };
    return { items: [], status: 'invalid' };
  } catch {
    return { items: [], status: 'invalid' };
  }
}

function loadItems(key: string): unknown[] {
  return readItems(key).items;
}

export function isLocalDataReadable(key: string): boolean {
  const read = readItems(key);
  if (read.status === 'invalid') return false;
  if (key === STORAGE_KEYS.ownerBooks) {
    const ids = new Set<string>();
    for (const item of read.items) {
      const book = sanitizeLocalBook(item);
      if (!book || ids.has(book.id)) return false;
      ids.add(book.id);
    }
  }
  return true;
}

function saveItems(key: string, items: unknown[]): boolean {
  if ((typeof window === 'undefined' || typeof localStorage === 'undefined')) return false;
  try {
    localStorage.setItem(key, JSON.stringify({ version: 1, updatedAt: new Date().toISOString(), items }));
  } catch {
    return false;
  }
  emitChange(key);
  return true;
}

export function loadLocalBooks(): LocalBook[] {
  return sanitizeLocalBooks(loadItems(STORAGE_KEYS.ownerBooks));
}

export function saveLocalBooks(books: LocalBook[]): boolean {
  return saveItems(STORAGE_KEYS.ownerBooks, sanitizeLocalBooks(books));
}

export function sanitizePalEvents(value: unknown): PalEvent[] {
  const items = Array.isArray(value) ? value : isRecord(value) && Array.isArray(value.items) ? value.items : [];
  const result: PalEvent[] = [];
  const seen = new Set<string>();
  for (const item of items) {
    if (!isRecord(item)) continue;
    const bookId = text(item.bookId, 120);
    const type = item.type === 'added' || item.type === 'completed' ? item.type : undefined;
    const at = finiteNumber(item.at, 0, 8_640_000_000_000_000);
    if (!/^[A-Za-z0-9_-]{1,120}$/.test(bookId) || !type || at === undefined) continue;
    const event: PalEvent = {
      id: text(item.id, 220) || `${bookId}:${type}:${at}`,
      bookId,
      type,
      at,
    };
    const readDate = dateOnly(item.dateLecture);
    if (readDate) event.dateLecture = readDate;
    const dedupe = `${event.bookId}|${event.type}|${event.at}`;
    if (!seen.has(dedupe)) {
      seen.add(dedupe);
      result.push(event);
    }
  }
  return result.sort((a, b) => b.at - a.at).slice(0, 5000);
}

export function loadPalEvents(): PalEvent[] {
  return sanitizePalEvents(loadItems(STORAGE_KEYS.palEvents));
}

export function savePalEvents(events: PalEvent[]): boolean {
  return saveItems(STORAGE_KEYS.palEvents, sanitizePalEvents(events));
}

function palEventIdentity(event: PalEvent): string {
  return `${event.bookId}|${event.type}|${event.at}`;
}

export function appendPalEvents(events: PalEvent[]): boolean {
  if (!isLocalDataReadable(STORAGE_KEYS.palEvents)) return false;
  const existing = loadPalEvents();
  const existingIds = new Set(existing.map(palEventIdentity));
  if (!events.some((event) => !existingIds.has(palEventIdentity(event)))) return true;
  const merged = sanitizePalEvents([...events, ...existing]);
  const mergedIds = new Set(merged.map(palEventIdentity));
  if (events.some((event) => !mergedIds.has(palEventIdentity(event)))) return false;
  return savePalEvents(merged);
}

export function palEventsForTransitions(
  books: EvolvingBook[],
  before: LibraryOverrides,
  after: LibraryOverrides,
  now = Date.now(),
): PalEvent[] {
  const beforeBooks = new Map(mergeLibraryBooks(books, before).map((book) => [book.id, book]));
  const afterBooks = new Map(mergeLibraryBooks(books, after).map((book) => [book.id, book]));
  const events: PalEvent[] = [];
  for (const [bookId, book] of afterBooks) {
    const previous = beforeBooks.get(bookId);
    const previousStatus = previous?.entry.status;
    const nextStatus = book.entry.status;
    if (nextStatus === 'pal' && previousStatus !== 'pal') {
      events.push({ id: `${bookId}:added:${now}`, bookId, type: 'added', at: now });
    } else if (previousStatus === 'pal' && nextStatus === 'read') {
      const event: PalEvent = { id: `${bookId}:completed:${now}`, bookId, type: 'completed', at: now };
      if (book.entry.dateLecture) event.dateLecture = book.entry.dateLecture;
      events.push(event);
    }
  }
  return sanitizePalEvents(events);
}

 /**
  * Vérifie non seulement les nouvelles transitions, mais aussi qu’un PAL local
  * déjà présent n’a pas perdu son événement lors d’une écriture précédente.
  * Les PAL uniquement issus de la sauvegarde source ne sont pas journalisés
  * rétroactivement : sans marqueur local, aucun événement ancien n’est exigé.
  */
export function palJournalCoversTransitions(
  books: EvolvingBook[],
  before: LibraryOverrides,
  after: LibraryOverrides,
  now: number,
  events: PalEvent[],
): boolean {
  const beforeBooks = new Map(mergeLibraryBooks(books, before).map((book) => [book.id, book]));
  const afterBooks = new Map(mergeLibraryBooks(books, after).map((book) => [book.id, book]));
  const recorded = new Set(events.map(palEventIdentity));
  const expected = palEventsForTransitions(books, before, after, now);
  if (!expected.every((event) => recorded.has(palEventIdentity(event)))) return false;
  // Un PAL local incomplet reste incomplet même si l’état suivant est « lu » :
  // ne jamais valider un événement completed en masquant added manquant.
  for (const [bookId, book] of beforeBooks) {
    if (book.entry.status !== 'pal') continue;
    if (before[bookId]?.palEventRequired !== true && book.local !== true) continue;
    const addedAt = book.entry.addedAt;
    if (typeof addedAt !== 'number' || !recorded.has(`${bookId}|added|${addedAt}`)) return false;
  }
  for (const [bookId, book] of afterBooks) {
    if (book.entry.status !== 'pal') continue;
    const previous = beforeBooks.get(bookId);
    const localPal = previous?.entry.status !== 'pal' || before[bookId]?.palEventRequired === true || after[bookId]?.palEventRequired === true || book.local === true;
    if (!localPal) continue;
    const addedAt = book.entry.addedAt;
    if (typeof addedAt !== 'number' || !recorded.has(`${bookId}|added|${addedAt}`)) return false;
  }
  return true;
}

export function recordPalTransitions(
  books: EvolvingBook[],
  before: LibraryOverrides,
  after: LibraryOverrides,
  now = Date.now(),
): number {
  const events = palEventsForTransitions(books, before, after, now);
  if (!events.length) return 0;
  if (!isLocalDataReadable(STORAGE_KEYS.palEvents)) return -1;
  const previous = loadPalEvents();
  const previousIds = new Set(previous.map(palEventIdentity));
  const merged = sanitizePalEvents([...events, ...previous]);
  const added = merged.filter((event) => !previousIds.has(palEventIdentity(event))).length;
  const mergedIds = new Set(merged.map(palEventIdentity));
  if (events.some((event) => !mergedIds.has(palEventIdentity(event)))) return -1;
  if (added === 0) return 0;
  return savePalEvents(merged) ? added : -1;
}

export interface StoredStatusResult {
  ok: boolean;
  statusSaved: boolean;
  eventSaved: boolean;
  reason?: 'invalid' | 'validation' | 'storage' | 'pal' | 'lock';
}

export async function setStoredBookStatus(
  book: EvolvingBook,
  status: ShelfStatus,
  now = Date.now(),
  additionalPatch: LibraryOverridePatch = {},
  sourceId = 'local-module',
  statusTouched = true,
): Promise<StoredStatusResult> {
  return withStorageLockOr<StoredStatusResult>(LIBRARY_STORAGE_LOCK, () => {
    const read = readStoredLibraryOverrides();
    if (read.status === 'invalid' || !isLocalDataReadable(STORAGE_KEYS.ownerBooks)) {
      return { ok: false, statusSaved: false, eventSaved: false, reason: 'invalid' as const };
    }
    const before = read.overrides;
    const previous = mergeLibraryBooks([book], before)[0];
    const current = previous?.entry ?? defaultEntry(book);
    // Partir du dernier état dans le verrou évite d'écraser les autres champs
    // modifiés par un autre onglet pendant l'attente.
    const nextStatus = statusTouched ? status : current.status;
    const patch: LibraryOverridePatch = { ...before[book.id], ...additionalPatch };
    if (additionalPatch.subRatings !== undefined) {
      if (additionalPatch.subRatings === null) {
        patch.subRatings = null;
      } else {
        // Fusionner avec l’état effectif, pas seulement avec le patch brut :
        // un effacement global précédent ne doit pas ressusciter les notes source.
        const effective: Record<string, unknown> = { ...current.subRatings };
        for (const [key, value] of Object.entries(additionalPatch.subRatings)) {
          if (value === null) delete effective[key];
          else effective[key] = value;
        }
        const previousRatings = before[book.id]?.subRatings;
        const keys = new Set([
          ...Object.keys(current.subRatings ?? {}),
          ...Object.keys(book.entryDetails?.subRatings ?? {}),
          ...Object.keys(previousRatings ?? {}),
          ...Object.keys(additionalPatch.subRatings),
        ]);
        const merged: Record<string, unknown> = {};
        for (const key of keys) {
          merged[key] = Object.prototype.hasOwnProperty.call(effective, key) ? effective[key] : null;
        }
        patch.subRatings = merged as LibraryOverridePatch['subRatings'];
      }
    }
    if (statusTouched) {
      patch.status = status;
    } else if (before[book.id]?.status !== undefined) {
      // Un formulaire partiel peut contenir un statut ancien : il ne doit jamais
      // écraser le dernier statut lu dans le verrou.
      patch.status = before[book.id].status;
    } else {
      delete patch.status;
    }
    patch.lastProgressUpdate = now;
    if (statusTouched && status === 'read') {
      patch.progress = additionalPatch.progress ?? 100;
      patch.dateLecture = additionalPatch.dateLecture !== undefined
        ? additionalPatch.dateLecture
        : current.dateLecture ?? (sourceId === 'reading-editor' ? null : todayKey(new Date(now)));
    } else if (statusTouched && (status === 'pal' || status === 'wishlist' || status === 'abandoned')) {
      patch.progress = additionalPatch.progress ?? 0;
      if (status === 'pal') {
        patch.rediscover = additionalPatch.rediscover ?? false;
        // Répéter « ajouter à la PAL » est idempotent : on conserve la date et
        // l'événement existants au lieu de créer un horodatage orphelin.
        if (current.status === 'pal') {
          if (current.addedAt === undefined) delete patch.addedAt;
          else patch.addedAt = current.addedAt;
        } else {
          patch.addedAt = now;
          patch.palEventRequired = true;
        }
      }
    }
    // Ne jamais écrire un nouveau suivi PAL dans un journal illisible : un
    // second clic idempotent ne doit pas pouvoir masquer l’échec précédent.
    if ((current.status === 'pal' || nextStatus === 'pal') && !isLocalDataReadable(STORAGE_KEYS.palEvents)) {
      return { ok: false, statusSaved: false, eventSaved: false, reason: 'pal' as const };
    }
    if (current.status === 'pal' && !palJournalCoversTransitions([book], before, before, now, loadPalEvents())) {
      return { ok: false, statusSaved: false, eventSaved: false, reason: 'pal' as const };
    }
    const candidate = { ...before, [book.id]: patch };
    const sanitized = sanitizeLibraryOverridesForWrite(candidate);
    if (!sanitized.valid) return { ok: false, statusSaved: false, eventSaved: false, reason: 'validation' as const };
    const after = sanitized.overrides;
    if (!saveStoredLibraryOverrides(after, sourceId)) {
      return { ok: false, statusSaved: false, eventSaved: false, reason: 'storage' as const };
    }
    recordPalTransitions([book], before, after, now);
    const eventSaved = palJournalCoversTransitions([book], before, after, now, loadPalEvents());
    return { ok: eventSaved, statusSaved: true, eventSaved, reason: eventSaved ? undefined : 'pal' as const };
  }, () => ({ ok: false, statusSaved: false, eventSaved: false, reason: 'lock' as const }));
}

/** Enregistre une fiche de lecture complète dans le même transactionnel que les actions rapides. */
export function updateStoredReadingEntry(
  book: EvolvingBook,
  patch: LibraryOverridePatch & { status: ShelfStatus },
  now = Date.now(),
  statusTouched = true,
): Promise<StoredStatusResult> {
  return setStoredBookStatus(book, patch.status, now, patch, 'reading-editor', statusTouched);
}

export function loadDiscoverPreferences(): DiscoverPreferences {
  if ((typeof window === 'undefined' || typeof localStorage === 'undefined')) return { genres: [], length: '' };
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEYS.discoverPreferences) ?? 'null');
    if (!isRecord(parsed)) return { genres: [], length: '' };
    const length = parsed.length === 'court' || parsed.length === 'moyen' || parsed.length === 'long' ? parsed.length : '';
    return { genres: strings(parsed.genres, 12, 80), length };
  } catch {
    return { genres: [], length: '' };
  }
}

export async function saveDiscoverPreferences(preferences: DiscoverPreferences): Promise<boolean> {
  return withStorageLockOr(LIBRARY_STORAGE_LOCK, () => {
    if (typeof window === 'undefined' || typeof localStorage === 'undefined') return false;
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.discoverPreferences);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (!isRecord(parsed) || parsed.version !== 1) return false;
      }
      localStorage.setItem(STORAGE_KEYS.discoverPreferences, JSON.stringify({ version: 1, ...preferences }));
    } catch {
      return false;
    }
    emitChange(STORAGE_KEYS.discoverPreferences);
    return true;
  }, () => false);
}

export function sanitizeGoals(value: unknown): ReadingGoal[] {
  const items = Array.isArray(value) ? value : isRecord(value) && Array.isArray(value.items) ? value.items : [];
  return items.flatMap((item) => {
    if (!isRecord(item)) return [];
    const id = text(item.id, 120);
    const title = text(item.title, 200);
    const target = integer(item.target, 1, 1_000_000);
    const createdAt = finiteNumber(item.createdAt, 0, 8_640_000_000_000_000);
    const createdDate = dateOnly(item.createdDate);
    const type = item.type === 'books' || item.type === 'pages' || item.type === 'manual' ? item.type : undefined;
    if (!/^[A-Za-z0-9_-]{1,120}$/.test(id) || !title || !target || createdAt === undefined || !createdDate || !type) return [];
    const goal: ReadingGoal = { id, title, type, target, current: integer(item.current, 0, 1_000_000) ?? 0, createdAt, createdDate };
    const endDate = dateOnly(item.endDate);
    if (endDate) goal.endDate = endDate;
    return [goal];
  }).slice(0, 100);
}

export function loadGoals(): ReadingGoal[] { return sanitizeGoals(loadItems(STORAGE_KEYS.readingGoals)); }
export function saveGoals(goals: ReadingGoal[]): boolean { return saveItems(STORAGE_KEYS.readingGoals, sanitizeGoals(goals)); }

export function sanitizeChallenges(value: unknown): ReadingChallenge[] {
  const items = Array.isArray(value) ? value : isRecord(value) && Array.isArray(value.items) ? value.items : [];
  return items.flatMap((item) => {
    if (!isRecord(item)) return [];
    const id = text(item.id, 120);
    const title = text(item.title, 200);
    const target = integer(item.target, 1, 1_000_000);
    const createdAt = finiteNumber(item.createdAt, 0, 8_640_000_000_000_000);
    if (!/^[A-Za-z0-9_-]{1,120}$/.test(id) || !title || !target || createdAt === undefined) return [];
    return [{ id, title, target, current: integer(item.current, 0, 1_000_000) ?? 0, createdAt }];
  }).slice(0, 100);
}

export function loadChallenges(): ReadingChallenge[] { return sanitizeChallenges(loadItems(STORAGE_KEYS.readingChallenges)); }
export function saveChallenges(challenges: ReadingChallenge[]): boolean { return saveItems(STORAGE_KEYS.readingChallenges, sanitizeChallenges(challenges)); }

export function sanitizeBingoCards(value: unknown): BingoCard[] {
  const items = Array.isArray(value) ? value : isRecord(value) && Array.isArray(value.items) ? value.items : [];
  return items.flatMap((item) => {
    if (!isRecord(item)) return [];
    const id = text(item.id, 120);
    const title = text(item.title, 200);
    const createdAt = finiteNumber(item.createdAt, 0, 8_640_000_000_000_000);
    const cells = Array.isArray(item.cells) && item.cells.length === 16 ? item.cells.map((cell) => text(cell, 160)) : [];
    if (!/^[A-Za-z0-9_-]{1,120}$/.test(id) || !title || createdAt === undefined || cells.length !== 16 || cells.some((cell) => !cell)) return [];
    const done = Array.isArray(item.done) ? [...new Set(item.done.filter((index): index is number => Number.isInteger(index) && index >= 0 && index < 16))] : [];
    return [{ id, title, cells, done, createdAt }];
  }).slice(0, 50);
}

export function loadBingoCards(): BingoCard[] { return sanitizeBingoCards(loadItems(STORAGE_KEYS.bingoCards)); }
export function saveBingoCards(cards: BingoCard[]): boolean { return saveItems(STORAGE_KEYS.bingoCards, sanitizeBingoCards(cards)); }
