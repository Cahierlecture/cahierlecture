export interface EditorialPeriod {
  /** Clé stable utilisée pour la rotation, au format YYYY-MM. */
  key: string;
  /** Libellé français affiché dans les rendez-vous et les visuels. */
  label: string;
}

const MONTHS = [
  'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre',
] as const;

// Les constantes sont injectées une seule fois par astro.config.mjs pendant un
// build. Hors Astro/Vite (tests unitaires), typeof évite toute erreur et la date
// passée explicitement à getEditorialPeriod reste déterministe.
declare const __EDITORIAL_PERIOD__: string | undefined;
declare const __EDITORIAL_PERIOD_LABEL__: string | undefined;

export function firstMondayOfMonth(year: number, month: number): Date {
  const first = new Date(Date.UTC(year, month, 1));
  const day = first.getUTCDay();
  const offset = (8 - day) % 7;
  return new Date(Date.UTC(year, month, 1 + offset));
}

function periodFromStart(start: Date): EditorialPeriod {
  const year = start.getUTCFullYear();
  const month = start.getUTCMonth();
  return {
    key: `${year}-${String(month + 1).padStart(2, '0')}`,
    label: `${MONTHS[month]} ${year}`,
  };
}

/**
 * La période change le premier lundi à 00:00 UTC. Avant ce jour, un build
 * appartient encore à la période du mois précédent.
 */
export function getEditorialPeriod(now: Date): EditorialPeriod {
  if (Number.isNaN(now.getTime())) throw new Error('Date éditoriale invalide');
  const year = now.getUTCFullYear();
  const month = now.getUTCMonth();
  const currentFirstMonday = firstMondayOfMonth(year, month);
  const start = now.getTime() >= currentFirstMonday.getTime()
    ? currentFirstMonday
    : firstMondayOfMonth(year, month - 1);
  return periodFromStart(start);
}

/** Pendant un build Astro, toutes les routes utilisent la même période figée. */
export function currentEditorialPeriod(now = new Date()): EditorialPeriod {
  if (typeof __EDITORIAL_PERIOD__ === 'string' && __EDITORIAL_PERIOD__) {
    return {
      key: __EDITORIAL_PERIOD__,
      label: typeof __EDITORIAL_PERIOD_LABEL__ === 'string' && __EDITORIAL_PERIOD_LABEL__
        ? __EDITORIAL_PERIOD_LABEL__
        : __EDITORIAL_PERIOD__,
    };
  }
  return getEditorialPeriod(now);
}

export function editorialPeriodIndex(key: string): number {
  const match = /^(\d{4})-(\d{2})$/.exec(key);
  if (!match) throw new Error('Période éditoriale invalide');
  const year = Number(match[1]);
  const month = Number(match[2]);
  if (month < 1 || month > 12) throw new Error('Période éditoriale invalide');
  return year * 12 + month - 1;
}

/** Rotation cyclique reproductible, sans hasard ni stockage navigateur. */
export function rotateForPeriod<T>(items: readonly T[], periodKey: string, stride = 1): T[] {
  if (items.length < 2) return [...items];
  const safeStride = Math.max(1, Math.trunc(stride));
  const offset = ((editorialPeriodIndex(periodKey) * safeStride) % items.length + items.length) % items.length;
  return [...items.slice(offset), ...items.slice(0, offset)];
}
