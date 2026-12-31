import { STORAGE_KEYS } from './local-store';
import { LIBRARY_STORAGE_LOCK } from './library-storage';
import { withStorageLock } from './storage-lock';

export const OWNER_SESSION_CHANNEL = 'cahierlecture:owner-session-changed';
export const OWNER_LOCK_ITERATIONS = 210_000;
export const OWNER_PASSPHRASE_MIN = 12;

export interface OwnerLockVerifier {
  version: 1;
  salt: string;
  hash: string;
  iterations: number;
  createdAt: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function base64ToBytes(value: string): Uint8Array {
  const binary = atob(value);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

function validBase64(value: unknown, expectedBytes: number): value is string {
  if (typeof value !== 'string' || !/^[A-Za-z0-9+/]+={0,2}$/.test(value)) return false;
  try {
    return base64ToBytes(value).length === expectedBytes;
  } catch {
    return false;
  }
}

export function sanitizeOwnerLockVerifier(value: unknown): OwnerLockVerifier | undefined {
  if (!isRecord(value) || value.version !== 1) return undefined;
  if (!validBase64(value.salt, 16) || !validBase64(value.hash, 32)) return undefined;
  if (value.iterations !== OWNER_LOCK_ITERATIONS) return undefined;
  if (typeof value.createdAt !== 'string' || Number.isNaN(Date.parse(value.createdAt))) return undefined;
  return {
    version: 1,
    salt: value.salt,
    hash: value.hash,
    iterations: value.iterations,
    createdAt: value.createdAt,
  };
}

export function loadOwnerLockVerifier(): OwnerLockVerifier | undefined {
  if ((typeof window === 'undefined' || typeof localStorage === 'undefined')) return undefined;
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ownerLock);
    return raw ? sanitizeOwnerLockVerifier(JSON.parse(raw)) : undefined;
  } catch {
    return undefined;
  }
}

export function validatePassphrase(passphrase: string): string {
  if (passphrase.length < OWNER_PASSPHRASE_MIN) return `Choisis au moins ${OWNER_PASSPHRASE_MIN} caractères.`;
  if (passphrase.length > 256) return 'La phrase secrète ne peut pas dépasser 256 caractères.';
  return '';
}

async function deriveHash(passphrase: string, salt: Uint8Array, iterations: number): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', encoder.encode(passphrase), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: salt as BufferSource, iterations },
    key,
    256,
  );
  return bytesToBase64(new Uint8Array(bits));
}

export async function createOwnerLock(passphrase: string, now = new Date()): Promise<OwnerLockVerifier> {
  const validation = validatePassphrase(passphrase);
  if (validation) throw new Error(validation);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const verifier: OwnerLockVerifier = {
    version: 1,
    salt: bytesToBase64(salt),
    hash: await deriveHash(passphrase, salt, OWNER_LOCK_ITERATIONS),
    iterations: OWNER_LOCK_ITERATIONS,
    createdAt: now.toISOString(),
  };
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') return verifier;
  return withStorageLock(LIBRARY_STORAGE_LOCK, () => {
    if (localStorage.getItem(STORAGE_KEYS.ownerLock)) throw new Error('Un verrou local existe déjà : il ne sera pas écrasé.');
    localStorage.setItem(STORAGE_KEYS.ownerLock, JSON.stringify(verifier));
    return verifier;
  });
}

export async function verifyOwnerPassphrase(passphrase: string, verifier = loadOwnerLockVerifier()): Promise<boolean> {
  if (!verifier) return false;
  try {
    const candidate = await deriveHash(passphrase, base64ToBytes(verifier.salt), verifier.iterations);
    const expected = base64ToBytes(verifier.hash);
    const actual = base64ToBytes(candidate);
    if (expected.length !== actual.length) return false;
    let difference = 0;
    for (let index = 0; index < expected.length; index += 1) difference |= expected[index] ^ actual[index];
    return difference === 0;
  } catch {
    return false;
  }
}

export function isOwnerSessionActive(): boolean {
  if ((typeof window === 'undefined' || typeof sessionStorage === 'undefined')) return false;
  try {
    return sessionStorage.getItem(STORAGE_KEYS.ownerSession) === 'unlocked';
  } catch {
    return false;
  }
}

export function setOwnerSession(active: boolean): void {
  if (typeof window !== 'undefined' && typeof sessionStorage !== 'undefined') {
    try {
      if (active) sessionStorage.setItem(STORAGE_KEYS.ownerSession, 'unlocked');
      else sessionStorage.removeItem(STORAGE_KEYS.ownerSession);
    } catch {
      // L’interface reste utilisable pour la visite si le stockage est bloqué.
    }
  }
  if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent(OWNER_SESSION_CHANNEL, { detail: { active } }));
}
