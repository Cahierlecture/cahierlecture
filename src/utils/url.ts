export function isSafeHttpUrl(value: string | null | undefined): value is string {
  if (!value) return false;
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

export function absoluteUrl(path: string, site: URL | undefined, fallback: string): string {
  return new URL(path, site ?? fallback).href;
}
