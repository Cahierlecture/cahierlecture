import {
  SUBRATING_KEYS,
  isShelfStatus,
  type LibraryOverridePatch,
  type LibraryOverrides,
} from './library-model';
import { withStorageLockOr } from './storage-lock';

export const EVOLVING_LIBRARY_STORAGE_KEY = 'cahierlecture.evolvingLibrary.v1';
export const EVOLVING_LIBRARY_CHANNEL = 'cahierlecture:evolving-library-changed';
export const LIBRARY_STORAGE_LOCK = 'cahierlecture:personal-data';

interface StoredLibraryChanges {
  version: 1;
  updatedAt: string;
  changes: LibraryOverrides;
}

export interface LibraryReadResult {
  overrides: LibraryOverrides;
  status: 'empty' | 'ok' | 'invalid';
}

export interface LibraryUpdateResult {
  ok: boolean;
  before: LibraryOverrides;
  after: LibraryOverrides;
  reason?: 'invalid' | 'storage' | 'mutation' | 'lock';
}

export interface SanitizedOverrides {
  overrides: LibraryOverrides;
  valid: boolean;
}

const MAX_TIMESTAMP = 8_640_000_000_000_000;
const STRING_MAX: Record<string, number> = {
  boisson: 100,
  origine: 100,
  formatLu: 40,
  rythme: 100,
  reco: 100,
  ambiance: 100,
  lieuLecture: 200,
  musiqueLecture: 200,
  langue: 80,
  humeur: 100,
  discoveredBy: 200,
  giftFrom: 200,
  jureFor: 200,
  rediscoverNote: 500,
  personalNote: 10_000,
};
const BOOLEAN_FIELDS = new Set(['luEnUnJour', 'enLC', 'servicePresse', 'nuitBlanche', 'relecture', 'adaptationSeen']);
const LIST_FIELDS = new Set(['emotions', 'triggers', 'characters']);
const NUMBER_MAX: Record<string, number> = {
  editionIndex: 100_000,
  rediscoverAt: MAX_TIMESTAMP,
};
const BASIC_NUMBER_MAX: Record<string, number> = {
  addedAt: MAX_TIMESTAMP,
  currentPage: 100_000,
  palRank: 100_000,
  lastProgressUpdate: MAX_TIMESTAMP,
};

function isRecord(value: unknown): value is Record<string, unknown> {
  if (!Boolean(value) || typeof value !== 'object' || Array.isArray(value)) return false;
  const prototype = Object.getPrototypeOf(value) as object | null;
  return prototype === Object.prototype || prototype === null;
}

/** Comparaison structurelle stricte : undefined, NaN et clés inconnues ne disparaissent pas via JSON. */
function strictlySame(raw: unknown, sanitized: unknown): boolean {
  if (Object.is(raw, sanitized)) return true;
  if (raw === null || sanitized === null || typeof raw !== typeof sanitized) return false;
  if (Array.isArray(raw) || Array.isArray(sanitized)) {
    if (!Array.isArray(raw) || !Array.isArray(sanitized)) return false;
    const rawKeys = Object.keys(raw).sort();
    const sanitizedKeys = Object.keys(sanitized).sort();
    return rawKeys.length === sanitizedKeys.length
      && rawKeys.every((key, index) => key === sanitizedKeys[index] && strictlySame(Reflect.get(raw, key), Reflect.get(sanitized, key)));
  }
  if (typeof raw === 'object' && typeof sanitized === 'object') {
    if (!isRecord(raw) || !isRecord(sanitized)) return false;
    const rawKeys = Object.keys(raw).sort();
    const sanitizedKeys = Object.keys(sanitized).sort();
    return rawKeys.length === sanitizedKeys.length
      && rawKeys.every((key, index) => key === sanitizedKeys[index] && strictlySame(Reflect.get(raw, key), Reflect.get(sanitized, key)));
  }
  return false;
}

function cloneOverrides(value: LibraryOverrides): LibraryOverrides {
  return JSON.parse(JSON.stringify(value)) as LibraryOverrides;
}

export function isDateOnly(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function isRating(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 5 && Number.isInteger(value * 2);
}

function isIntegerInRange(value: unknown, maximum: number): value is number {
  return typeof value === 'number' && Number.isFinite(value) && Number.isInteger(value) && value >= 0 && value <= maximum;
}

function assign(patch: LibraryOverridePatch, key: string, value: unknown): void {
  Object.assign(patch, { [key]: value });
}

function optionalNumber(patch: LibraryOverridePatch, key: string, value: unknown, maximum: number): boolean {
  if (value === null) {
    assign(patch, key, null);
    return true;
  }
  if (!isIntegerInRange(value, maximum)) return false;
  assign(patch, key, value);
  return true;
}

function optionalString(patch: LibraryOverridePatch, key: string, value: unknown, maximum: number): boolean {
  if (value === null) {
    assign(patch, key, null);
    return true;
  }
  if (typeof value !== 'string' || value.length > maximum) return false;
  const cleaned = key === 'personalNote' ? value : value.trim();
  if (!cleaned.trim()) {
    assign(patch, key, null);
    return true;
  }
  assign(patch, key, cleaned);
  return true;
}

function optionalBoolean(patch: LibraryOverridePatch, key: string, value: unknown): boolean {
  if (value === null) {
    assign(patch, key, null);
    return true;
  }
  if (typeof value !== 'boolean') return false;
  assign(patch, key, value);
  return true;
}

function optionalStringList(patch: LibraryOverridePatch, key: string, value: unknown): boolean {
  if (value === null) {
    assign(patch, key, null);
    return true;
  }
  if (!Array.isArray(value) || value.length > 100) return false;
  const result: string[] = [];
  for (const item of value) {
    if (typeof item !== 'string') return false;
    const cleaned = item.trim();
    if (!cleaned || cleaned.length > 200) return false;
    if (!result.includes(cleaned)) result.push(cleaned);
  }
  assign(patch, key, result);
  return true;
}

function optionalSubRatings(patch: LibraryOverridePatch, value: unknown): boolean {
  if (value === null) {
    assign(patch, 'subRatings', null);
    return true;
  }
  if (!isRecord(value)) return false;
  const result: Record<string, number | null> = {};
  for (const [key, rating] of Object.entries(value)) {
    if (!(SUBRATING_KEYS as readonly string[]).includes(key)) return false;
    if (rating !== null && !isRating(rating)) return false;
    result[key] = rating as number | null;
  }
  assign(patch, 'subRatings', result);
  return true;
}

function optionalReadingHistory(patch: LibraryOverridePatch, value: unknown): boolean {
  if (value === null) {
    assign(patch, 'readingHistory', null);
    return true;
  }
  if (!Array.isArray(value) || value.length > 1000) return false;
  const result: Array<{ date?: string | null; rating?: number | null }> = [];
  for (const item of value) {
    if (!isRecord(item) || Object.keys(item).some((key) => key !== 'date' && key !== 'rating')) return false;
    const entry: { date?: string | null; rating?: number | null } = {};
    if (item.date !== undefined) {
      if (item.date !== null && (typeof item.date !== 'string' || !isDateOnly(item.date))) return false;
      entry.date = item.date as string | null;
    }
    if (item.rating !== undefined) {
      if (item.rating !== null && !isRating(item.rating)) return false;
      entry.rating = item.rating as number | null;
    }
    result.push(entry);
  }
  assign(patch, 'readingHistory', result);
  return true;
}

function sanitizePatch(rawPatch: Record<string, unknown>): { patch: LibraryOverridePatch; valid: boolean } {
  const patch: LibraryOverridePatch = {};
  let valid = true;
  for (const [key, value] of Object.entries(rawPatch)) {
    let fieldValid = true;
    if (key === 'status') {
      fieldValid = isShelfStatus(value);
      if (fieldValid) patch.status = value as LibraryOverridePatch['status'];
    } else if (key === 'progress') {
      fieldValid = typeof value === 'number' && Number.isFinite(value) && Number.isInteger(value) && value >= 0 && value <= 100;
      // La vue historique borne la progression pour rester lisible. Le drapeau
      // `valid` reste faux : les chemins d’écriture comparent ce résultat à
      // leur candidat et refusent donc toute correction silencieuse.
      if (typeof value === 'number' && Number.isFinite(value)) {
        patch.progress = Math.max(0, Math.min(100, Math.round(value)));
      }
    } else if (key === 'rediscover' || key === 'palEventRequired') {
      fieldValid = typeof value === 'boolean';
      if (fieldValid) assign(patch, key, value);
    } else if (key === 'dateLecture') {
      fieldValid = value === null || (typeof value === 'string' && isDateOnly(value));
      if (fieldValid) patch.dateLecture = value as string | null;
    } else if (key === 'myRating') {
      fieldValid = value === null || isRating(value);
      if (fieldValid) patch.myRating = value as number | null;
    } else if (key in BASIC_NUMBER_MAX) {
      fieldValid = optionalNumber(patch, key, value, BASIC_NUMBER_MAX[key]);
    } else if (key === 'dateDebut') {
      fieldValid = value === null || (typeof value === 'string' && (!value || isDateOnly(value)));
      if (fieldValid) assign(patch, key, value === '' ? null : value);
    } else if (key in STRING_MAX) {
      fieldValid = optionalString(patch, key, value, STRING_MAX[key]);
    } else if (BOOLEAN_FIELDS.has(key)) {
      fieldValid = optionalBoolean(patch, key, value);
    } else if (LIST_FIELDS.has(key)) {
      fieldValid = optionalStringList(patch, key, value);
    } else if (key in NUMBER_MAX) {
      fieldValid = optionalNumber(patch, key, value, NUMBER_MAX[key]);
    } else if (key === 'subRatings') {
      fieldValid = optionalSubRatings(patch, value);
    } else if (key === 'readingHistory') {
      fieldValid = optionalReadingHistory(patch, value);
    } else {
      fieldValid = false;
    }
    if (!fieldValid) valid = false;
  }
  return { patch, valid };
}

function sanitizeOverrides(value: unknown, validBookIds?: ReadonlySet<string>): SanitizedOverrides {
  const overrides: LibraryOverrides = Object.create(null) as LibraryOverrides;
  if (!isRecord(value)) return { overrides, valid: false };
  let valid = true;
  for (const [bookId, rawPatch] of Object.entries(value)) {
    if (!/^[A-Za-z0-9_-]{1,120}$/.test(bookId) || (validBookIds && !validBookIds.has(bookId)) || !isRecord(rawPatch)) {
      valid = false;
      continue;
    }
    const sanitized = sanitizePatch(rawPatch);
    if (!sanitized.valid) valid = false;
    // Conserver les champs valides pour les vues de secours ne valide pas le
    // patch : `readStoredLibraryOverrides` et les écritures exigent `valid`.
    if (Object.keys(sanitized.patch).length) overrides[bookId] = sanitized.patch;
  }
  return { overrides, valid };
}

export function sanitizeLibraryOverrides(value: unknown, validBookIds?: ReadonlySet<string>): LibraryOverrides {
  return sanitizeOverrides(value, validBookIds).overrides;
}

/** Validation d’écriture : aucune correction, suppression ou conversion silencieuse n’est acceptée. */
export function sanitizeLibraryOverridesForWrite(value: unknown): SanitizedOverrides {
  const sanitized = sanitizeOverrides(value);
  return {
    overrides: sanitized.overrides,
    valid: sanitized.valid && strictlySame(value, sanitized.overrides),
  };
}

/** Lit sans filtrer les IDs : le filtre est uniquement une vue, jamais une sauvegarde. */
export function readStoredLibraryOverrides(): LibraryReadResult {
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') return { overrides: {}, status: 'empty' };
  try {
    const raw = localStorage.getItem(EVOLVING_LIBRARY_STORAGE_KEY);
    if (!raw) return { overrides: {}, status: 'empty' };
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed) || parsed.version !== 1 || !isRecord(parsed.changes)) return { overrides: {}, status: 'invalid' };
    if (Object.keys(parsed).some((key) => key !== 'version' && key !== 'updatedAt' && key !== 'changes')) {
      return { overrides: {}, status: 'invalid' };
    }
    if (parsed.updatedAt !== undefined && (typeof parsed.updatedAt !== 'string' || Number.isNaN(Date.parse(parsed.updatedAt)))) {
      return { overrides: {}, status: 'invalid' };
    }
    const sanitized = sanitizeLibraryOverridesForWrite(parsed.changes);
    return sanitized.valid
      ? { overrides: sanitized.overrides, status: 'ok' }
      : { overrides: {}, status: 'invalid' };
  } catch {
    return { overrides: {}, status: 'invalid' };
  }
}

/** Compatibilité pour les vues : ne jamais utiliser ce résultat filtré pour écrire. */
export function loadStoredLibraryOverrides(validBookIds?: ReadonlySet<string>): LibraryOverrides {
  const read = readStoredLibraryOverrides();
  return sanitizeLibraryOverrides(read.overrides, validBookIds);
}

/** Écriture primitive conservée pour les tests ; les parcours applicatifs utilisent update/clear. */
export function saveStoredLibraryOverrides(overrides: LibraryOverrides, sourceId = ''): boolean {
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') return false;
  const sanitized = sanitizeLibraryOverridesForWrite(overrides);
  if (!sanitized.valid) return false;
  // Même les primitives bas niveau ne doivent jamais écraser un brut invalide.
  if (readStoredLibraryOverrides().status === 'invalid') return false;
  const stored: StoredLibraryChanges = { version: 1, updatedAt: new Date().toISOString(), changes: sanitized.overrides };
  try {
    localStorage.setItem(EVOLVING_LIBRARY_STORAGE_KEY, JSON.stringify(stored));
  } catch {
    return false;
  }
  window.dispatchEvent(new CustomEvent(EVOLVING_LIBRARY_CHANNEL, { detail: { sourceId, changes: sanitized.overrides } }));
  return true;
}

export async function updateStoredLibraryOverrides(
  mutation: (current: LibraryOverrides) => LibraryOverrides,
  sourceId = '',
): Promise<LibraryUpdateResult> {
  return withStorageLockOr<LibraryUpdateResult>(LIBRARY_STORAGE_LOCK, () => {
    const read = readStoredLibraryOverrides();
    if (read.status === 'invalid') return { ok: false, before: {}, after: {}, reason: 'invalid' as const };
    const before = read.overrides;
    try {
      const sanitized = sanitizeLibraryOverridesForWrite(mutation(cloneOverrides(before)));
      if (!sanitized.valid) return { ok: false, before, after: before, reason: 'mutation' as const };
      const after = sanitized.overrides;
      const ok = saveStoredLibraryOverrides(after, sourceId);
      return { ok, before, after, reason: ok ? undefined : 'storage' as const };
    } catch {
      return { ok: false, before, after: before, reason: 'mutation' as const };
    }
  }, () => ({ ok: false, before: {}, after: {}, reason: 'lock' as const }));
}

export async function clearStoredLibraryOverrides(sourceId = ''): Promise<boolean> {
  return withStorageLockOr(LIBRARY_STORAGE_LOCK, () => {
    if (typeof window === 'undefined' || typeof localStorage === 'undefined') return false;
    if (readStoredLibraryOverrides().status === 'invalid') return false;
    try {
      localStorage.removeItem(EVOLVING_LIBRARY_STORAGE_KEY);
    } catch {
      return false;
    }
    window.dispatchEvent(new CustomEvent(EVOLVING_LIBRARY_CHANNEL, { detail: { sourceId, changes: {} } }));
    return true;
  }, () => false);
}
