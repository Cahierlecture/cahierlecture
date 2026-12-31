/**
 * Sérialise les read-modify-write entre onglets avec Web Locks.
 *
 * Sans Web Locks, une file propre à chaque onglet ne suffit pas : deux onglets
 * pourraient encore lire puis écraser la même valeur. Dans un navigateur, on
 * refuse donc l'opération au lieu de laisser croire qu'elle est protégée.
 * La file locale reste utile hors navigateur (tests et rendu serveur).
 */
type LockCallback<T> = () => T | Promise<T>;
type LockRequest = <T>(name: string, options: { mode: 'exclusive' }, callback: LockCallback<T>) => Promise<T>;

export const STORAGE_LOCK_UNAVAILABLE_MESSAGE =
  'Ce navigateur ne permet pas de verrouiller les écritures entre onglets. Aucune modification locale n’a été enregistrée ; utilisez un navigateur à jour qui prend en charge Web Locks.';

export class StorageLockUnavailableError extends Error {
  constructor() {
    super(STORAGE_LOCK_UNAVAILABLE_MESSAGE);
    this.name = 'StorageLockUnavailableError';
  }
}

export function isStorageLockUnavailableError(error: unknown): error is StorageLockUnavailableError {
  return error instanceof StorageLockUnavailableError || (error instanceof Error && error.name === 'StorageLockUnavailableError');
}

function lockManager(): { request: LockRequest } | undefined {
  if (typeof navigator === 'undefined') return undefined;
  return (navigator as Navigator & { locks?: { request: LockRequest } }).locks;
}

export function storageLockAvailable(): boolean {
  // Les tests unitaires et le rendu serveur n'ont pas de concurrence entre onglets.
  if (typeof document === 'undefined') return true;
  return typeof lockManager()?.request === 'function';
}

const localQueues = new Map<string, Promise<void>>();

export async function withStorageLock<T>(name: string, operation: LockCallback<T>): Promise<T> {
  const manager = lockManager();
  if (manager?.request) return manager.request(name, { mode: 'exclusive' }, operation);
  if (!storageLockAvailable()) throw new StorageLockUnavailableError();

  const previous = localQueues.get(name) ?? Promise.resolve();
  const run = previous.catch(() => undefined).then(operation);
  const tail = run.then(() => undefined, () => undefined);
  localQueues.set(name, tail);
  try {
    return await run;
  } finally {
    if (localQueues.get(name) === tail) localQueues.delete(name);
  }
}

/** Variante qui transforme uniquement l'indisponibilité du verrou en résultat métier. */
export async function withStorageLockOr<T>(
  name: string,
  operation: LockCallback<T>,
  onUnavailable: () => T,
): Promise<T> {
  try {
    return await withStorageLock(name, operation);
  } catch (error) {
    if (isStorageLockUnavailableError(error)) return onUnavailable();
    throw error;
  }
}
