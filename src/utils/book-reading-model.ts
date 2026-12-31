// Modèle pur de la fiche livre (BookReadingPanel) : vocabulaires legacy en
// lecture seule, validation des 34 clés de suivi, règles de progression,
// demi-notes, archivage de relecture et rendu HTML pur (chaînes escapées).
// Aucune entrée/sortie, aucun DOM, aucun stockage : ce module est testé
// unitairement en node et réutilisé tel quel par le composant Astro et le
// script navigateur. L'écriture passe toujours par updateStoredReadingEntry
// (local-store.ts), jamais par un stockage parallèle.

import type { ReadingSaga } from '../generated/reading-meta';
import {
  SUBRATING_KEYS,
  defaultEntry,
  isShelfStatus,
  mergeLibraryBooks,
  type EvolvingBook,
  type LibraryEntry,
  type LibraryOverridePatch,
  type LibraryOverrides,
  type ShelfStatus,
} from './library-model';
import { escapeHtml } from './library-renderer';
import { isDateOnly } from './library-storage';

export { isDateOnly as isRealCalendarDate } from './library-storage';

export type SubRatingKey = (typeof SUBRATING_KEYS)[number];

/* --------------------------------------------------------------------------
 * Vocabulaires legacy — transcrits en lecture seule depuis la version legacy
 * (constantes EMOTIONS, AMBIANCE_OPTS, BOISSON_OPTS, RYTHME_OPTS, RECOS,
 * ORIGINES, HUMEURS, TRIGGERS, SAGA_TYPE_LABELS, UNIVERS_TAGS,
 * RECURRING_TAGS, PRIX_LITTERAIRES, SUBRATING_CRITERIA et options des
 * selects langue / formatLu). Ne pas les modifier : ils décrivent les
 * valeurs historiques de la sauvegarde.
 * ------------------------------------------------------------------------ */

export const LEGACY_EMOTIONS = [
  'Heureux', 'Ému', 'Surpris', 'Stressé', 'Fasciné', 'Apaisé', 'Attaché',
  'Déçu', 'Ennuyé', 'Triste', 'Anxieux', 'Amusé', 'Inspiré', 'Choqué',
  'Nostalgique', 'Frustré', 'Émerveillé', 'Effrayé', 'Bouleversé', 'Révolté',
  'Vulnérable',
] as const;

export interface LabeledOption {
  value: string;
  label: string;
}

export const LEGACY_READING_AMBIANCES: readonly LabeledOption[] = [
  { value: 'pluie', label: 'Pluie' },
  { value: 'soleil', label: 'Soleil' },
  { value: 'nuit', label: 'Nuit' },
  { value: 'voyage', label: 'Voyage' },
  { value: 'cocooning', label: 'Cocooning' },
  { value: 'cheminee', label: 'Cheminée' },
  { value: 'plage', label: 'Plage' },
];

export const LEGACY_BOISSONS: readonly LabeledOption[] = [
  { value: 'the', label: 'Thé' },
  { value: 'cafe', label: 'Café' },
  { value: 'chocolat', label: 'Chocolat chaud' },
  { value: 'vin', label: 'Vin' },
  { value: 'cocktail', label: 'Cocktail' },
  { value: 'eau', label: 'Eau' },
  { value: 'soda', label: 'Soda' },
  { value: 'rien', label: 'Rien' },
];

export const LEGACY_RYTHMES: readonly LabeledOption[] = [
  { value: 'lent', label: 'Lent' },
  { value: 'moyen', label: 'Moyen' },
  { value: 'imposs', label: 'Impossible à lâcher' },
];

export const LEGACY_RECOS = [
  'À tout le monde',
  'Aux amateurs du genre',
  'Seulement à certains lecteurs',
] as const;

export const LEGACY_ORIGINES = [
  'Acheté neuf', 'Acheté d\'occasion', 'Emprunté', 'Bibliothèque', 'Cadeau',
  'Ebook', 'Livre audio', 'Boîte à livres', 'Recommandé par un ami',
  'Salon du livre',
] as const;

export const LEGACY_HUMEURS = [
  'Contemplative', 'Joyeuse', 'Mélancolique', 'Énergique', 'Rêveuse',
  'Studieuse',
] as const;

export const LEGACY_TRIGGERS = [
  'Violence', 'Deuil', 'Maladie / cancer', 'Abus', 'Suicide',
  'Contenu sexuel', 'Addiction', 'Guerre', 'Maltraitance animale',
] as const;

export const LEGACY_LANGUES = [
  'français', 'anglais', 'espagnol', 'allemand', 'italien', 'japonais',
  'coréen', 'autre',
] as const;

export const LEGACY_FORMATS_LU = ['Papier', 'Numérique', 'Livre audio'] as const;

export const LEGACY_SUBRATING_LABELS: Record<SubRatingKey, string> = {
  rythme: 'Rythme',
  ecriture: 'Écriture',
  personnages: 'Personnages',
  fin: 'Fin',
  intrigue: 'Intrigue',
  originalite: 'Originalité',
};

export const LEGACY_SAGA_TYPE_LABELS: Record<string, string> = {
  tome: 'tome',
  'hors-serie': 'hors-série',
  nouvelle: 'nouvelle',
  derive: 'roman dérivé',
};

export const LEGACY_UNIVERS_TAGS: readonly LabeledOption[] = [
  { value: 'forest', label: 'Forêts' },
  { value: 'beach', label: 'Mer / bord de mer' },
  { value: 'house', label: 'Villages' },
  { value: 'train', label: 'Trains' },
  { value: 'coffee', label: 'Cafés' },
  { value: 'mountain', label: 'Montagnes' },
  { value: 'castle', label: 'Châteaux' },
  { value: 'leaf', label: 'Campagnes' },
  { value: 'city', label: 'Ville / métropole' },
  { value: 'hospital', label: 'Hôpital / clinique' },
  { value: 'scale', label: 'Commissariat / tribunal' },
  { value: 'briefcase', label: 'Bureau / lieu de travail' },
  { value: 'sword', label: 'Front de guerre' },
];

export const LEGACY_RECURRING_TAGS: readonly LabeledOption[] = [
  { value: 'crown', label: 'Les héroïnes' },
  { value: 'house', label: 'Les familles' },
  { value: 'magnifier', label: 'Les enquêtes' },
  { value: 'people', label: 'Les amitiés' },
  { value: 'rose', label: 'Les romances lentes' },
  { value: 'swordheart', label: 'Les ennemis qui deviennent amoureux' },
  { value: 'scale', label: 'Les erreurs judiciaires' },
  { value: 'blossom', label: 'Les seconds départs / nouvelles vies' },
  { value: 'dagger', label: 'Les tueurs en série' },
  { value: 'moon', label: 'Les enquêteur·rices hanté·es' },
  { value: 'scroll', label: 'Les secrets de famille' },
  { value: 'sword', label: 'Les rivalités fraternelles' },
  { value: 'flag', label: 'La résistance / rébellion' },
  { value: 'medal', label: 'L’ascension sociale' },
  { value: 'sun', label: 'La rédemption' },
  { value: 'masks', label: 'Les doubles vies / identités secrètes' },
];

export const LEGACY_PRIX_LITTERAIRES = [
  'Aucun', 'Prix Goncourt', 'Prix Goncourt des lycéens', 'Prix Renaudot',
  'Prix Femina', 'Prix Médicis', 'Prix Interallié', 'Prix du Livre Inter',
  'Prix Nobel de littérature', 'Booker Prize', 'Prix Pulitzer', 'Autre prix',
] as const;

export const SHELF_STATUS_LABELS: Record<ShelfStatus, string> = {
  reading: 'En cours',
  pal: 'PAL',
  wishlist: 'Wishlist',
  read: 'Lu',
  abandoned: 'Abandonné',
};

/* --------------------------------------------------------------------------
 * Demi-notes (0..5 par 0,5) et dates calendaires
 * ------------------------------------------------------------------------ */

export function isHalfRating(value: unknown): value is number {
  return typeof value === 'number'
    && Number.isFinite(value)
    && value >= 0
    && value <= 5
    && Number.isInteger(value * 2);
}

export interface ParsedRating {
  value: number | null;
  error: string | null;
}

/** Accepte « 4,5 » et « 4.5 » ; vide → null (jamais de note inventée). */
export function parseHalfRatingInput(raw: string): ParsedRating {
  const trimmed = raw.trim();
  if (!trimmed) return { value: null, error: null };
  const numeric = Number(trimmed.replace(',', '.'));
  if (!Number.isFinite(numeric)) return { value: null, error: 'Note invalide : un nombre entre 0 et 5 est attendu.' };
  if (!isHalfRating(numeric)) {
    return { value: null, error: 'Note attendue entre 0 et 5, par demi-point (ex. 3,5).' };
  }
  return { value: numeric, error: null };
}

export function formatHalfRating(value: number): string {
  return value.toLocaleString('fr-FR', { maximumFractionDigits: 2 });
}

/* --------------------------------------------------------------------------
 * Progression et page bornée
 * ------------------------------------------------------------------------ */

export function clampProgress(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function clampPage(page: number, totalPages?: number): number {
  const truncated = Number.isFinite(page) ? Math.trunc(page) : 0;
  const maximum = totalPages && totalPages > 0 ? Math.trunc(totalPages) : 100_000;
  return Math.max(0, Math.min(maximum, truncated));
}

export function progressFromPage(page: number, totalPages: number): number {
  if (!totalPages || totalPages <= 0) return 0;
  return clampProgress((clampPage(page, totalPages) / totalPages) * 100);
}

export function pageFromProgress(progress: number, totalPages: number): number {
  if (!totalPages || totalPages <= 0) return 0;
  return clampPage(Math.round((clampProgress(progress) / 100) * totalPages), totalPages);
}

// NB : progressFromPage / pageFromProgress ne servent QU'à une action
// explicite du formulaire où l'autre champ est visiblement mis à jour par
// l'utilisateur (saisie d'une page → curseur déplacé sous ses yeux, ou
// inversement). Ils ne sont jamais utilisés au save automatique : la
// sauvegarde réelle contient 29 livres dont progress et currentPage ne
// suivent pas un ratio arrondi simple, et un aller-retour sans modification
// doit préserver les deux valeurs indépendamment.

/* --------------------------------------------------------------------------
 * Entrées de formulaire et construction du patch
 * ------------------------------------------------------------------------ */

export interface BookReadingFormValues {
  status?: string;
  emotions?: string[];
  progress?: string;
  currentPage?: string;
  editionIndex?: string;
  rythme?: string;
  reco?: string;
  ambiance?: string;
  boisson?: string;
  lieuLecture?: string;
  musiqueLecture?: string;
  langue?: string;
  luEnUnJour?: boolean;
  jureFor?: string;
  enLC?: boolean;
  servicePresse?: boolean;
  nuitBlanche?: boolean;
  humeur?: string;
  dateDebut?: string;
  dateLecture?: string;
  origine?: string;
  giftFrom?: string;
  discoveredBy?: string;
  rediscover?: boolean;
  rediscoverNote?: string;
  formatLu?: string;
  relecture?: boolean;
  adaptationSeen?: boolean;
  triggers?: string[];
  characters?: string;
  myRating?: string;
  subRatings?: Partial<Record<SubRatingKey, string>>;
  personalNote?: string;
}

export interface BookReadingPatchContext {
  book: EvolvingBook;
  entry: LibraryEntry;
  now?: number;
}

export interface BookReadingPatchResult {
  ok: boolean;
  patch: (LibraryOverridePatch & { status: ShelfStatus }) | null;
  /** Erreurs bloquantes : rien n'est envoyé au stockage tant qu'elles existent. */
  errors: Record<string, string>;
  /** Avertissements honnêtes non bloquants (ex. page bornée). */
  warnings: Record<string, string>;
}

/** Miroir des limites de library-storage.ts (qui reste le garde-fou final). */
const STRING_LIMITS: Record<string, number> = {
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

const BOOLEAN_KEYS = [
  'luEnUnJour', 'enLC', 'servicePresse', 'nuitBlanche', 'relecture',
  'adaptationSeen', 'rediscover',
] as const;

const MAX_LIST_ITEMS = 100;
const MAX_LIST_ITEM_LENGTH = 200;
const MAX_PAGE = 100_000;
const MAX_EDITION_INDEX = 100_000;

function normalizeStringList(raw: string[] | undefined, key: string, errors: Record<string, string>): string[] | null | undefined {
  if (raw === undefined) return undefined;
  const result: string[] = [];
  for (const item of raw) {
    if (typeof item !== 'string') {
      errors[key] = 'Liste invalide.';
      return undefined;
    }
    const cleaned = item.trim();
    if (!cleaned) continue;
    if (cleaned.length > MAX_LIST_ITEM_LENGTH) {
      errors[key] = `Chaque élément est limité à ${MAX_LIST_ITEM_LENGTH} caractères.`;
      return undefined;
    }
    if (!result.includes(cleaned)) result.push(cleaned);
  }
  if (result.length > MAX_LIST_ITEMS) {
    errors[key] = `${MAX_LIST_ITEMS} éléments maximum.`;
    return undefined;
  }
  return result.length ? result : null;
}

function parsePageField(
  raw: string | undefined,
  totalPages: number | undefined,
  errors: Record<string, string>,
  warnings: Record<string, string>,
): number | null | undefined {
  if (raw === undefined) return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const numeric = Number(trimmed);
  if (!Number.isFinite(numeric) || !Number.isInteger(numeric) || numeric < 0) {
    errors.currentPage = 'Page attendue : un entier positif ou nul.';
    return undefined;
  }
  const maximum = totalPages && totalPages > 0 ? Math.trunc(totalPages) : MAX_PAGE;
  if (numeric > maximum) {
    warnings.currentPage = totalPages && totalPages > 0
      ? `Page bornée à ${maximum} (nombre de pages du livre).`
      : `Page bornée à ${maximum}.`;
    return maximum;
  }
  return numeric;
}

function parseProgressField(raw: string | undefined, errors: Record<string, string>): number | null | undefined {
  if (raw === undefined) return undefined;
  const trimmed = raw.trim();
  // Champ vide : traité comme absent par l'appelant (valeur courante préservée).
  if (!trimmed) return null;
  const numeric = Number(trimmed);
  if (!Number.isFinite(numeric) || !Number.isInteger(numeric) || numeric < 0 || numeric > 100) {
    errors.progress = 'Progression attendue : un nombre entier entre 0 et 100.';
    return undefined;
  }
  return clampProgress(numeric);
}

/**
 * Construit le patch des 34 clés legacy + personalNote à partir des valeurs
 * du formulaire. Les clés absentes (undefined) ne sont pas touchées ; les
 * champs vides sont envoyés à null (« vide reste vide », aucune date ni note
 * inventée). lastProgressUpdate et rediscoverAt sont automatiques :
 * lastProgressUpdate est horodaté par le stockage à chaque enregistrement,
 * rediscoverAt est posé ici à la transition du drapeau.
 * Progression et page sont enregistrées INDÉPENDAMMENT : seule la règle de
 * statut (read → 100, PAL/wishlist/abandoned → 0) peut imposer progress ;
 * en cours, chaque champ fourni est parsé et sauvegardé tel quel, et un
 * champ absent n'est pas écrit (valeur courante préservée).
 */
export function buildReadingEntryPatch(
  values: BookReadingFormValues,
  context: BookReadingPatchContext,
): BookReadingPatchResult {
  const errors: Record<string, string> = {};
  const warnings: Record<string, string> = {};
  const patch: LibraryOverridePatch = {};
  const now = context.now ?? Date.now();
  const totalPages = context.book.pages && context.book.pages > 0 ? context.book.pages : undefined;

  let status: ShelfStatus | null = null;
  if (values.status === undefined || values.status === '') {
    errors.status = 'Choisis un statut pour enregistrer ce livre dans ta bibliothèque locale.';
  } else if (!isShelfStatus(values.status)) {
    errors.status = 'Statut inconnu.';
  } else {
    status = values.status;
  }

  if (status) {
    // Règles de statut : read impose 100, PAL/wishlist/abandoned imposent 0.
    if (status === 'read') {
      patch.progress = 100;
    } else if (status !== 'reading') {
      patch.progress = 0;
    }
    // En cours : si values.progress est fourni, la valeur parsée est
    // enregistrée telle quelle ; s'il est absent (ou vide), progress n'est
    // PAS écrit et la valeur courante est donc préservée. Jamais de
    // dérivation silencieuse page → progress au save : 29 livres de la
    // sauvegarde réelle ne suivent pas un ratio arrondi simple et un
    // aller-retour sans modification doit préserver les deux valeurs
    // indépendamment.
    if (status === 'reading' && values.progress !== undefined) {
      const parsed = parseProgressField(values.progress, errors);
      if (parsed !== undefined && parsed !== null) patch.progress = parsed;
    }
    // currentPage est parsé et enregistré indépendamment quand il est fourni
    // (vide → null, borné au nombre de pages avec avertissement honnête).
    if (values.currentPage !== undefined) {
      const parsed = parsePageField(values.currentPage, totalPages, errors, warnings);
      if (parsed !== undefined) patch.currentPage = parsed;
    }
  }

  if (values.editionIndex !== undefined) {
    const trimmed = values.editionIndex.trim();
    if (!trimmed) {
      patch.editionIndex = null;
    } else if (!/^\d+$/.test(trimmed)) {
      errors.editionIndex = 'Édition attendue : un index entier.';
    } else {
      const index = Number.parseInt(trimmed, 10);
      const editions = context.book.readingDetails?.editions;
      if (index > MAX_EDITION_INDEX) {
        errors.editionIndex = `Index d’édition trop grand (maximum ${MAX_EDITION_INDEX}).`;
      } else if (editions && editions.length > 0 && index >= editions.length) {
        errors.editionIndex = `Choisis une édition dans la liste (0 à ${editions.length - 1}).`;
      } else if (!editions || editions.length === 0) {
        errors.editionIndex = 'Aucune édition n’est référencée pour ce livre.';
      } else {
        patch.editionIndex = index;
      }
    }
  }

  for (const [key, maximum] of Object.entries(STRING_LIMITS)) {
    const raw = values[key as keyof BookReadingFormValues];
    if (raw === undefined) continue;
    if (typeof raw !== 'string') {
      errors[key] = 'Valeur invalide.';
      continue;
    }
    if (raw.length > maximum) {
      errors[key] = `Texte trop long (maximum ${maximum} caractères).`;
      continue;
    }
    // personalNote conserve ses espaces (note libre) ; les autres champs sont
    // nettoyés comme le fait le stockage.
    const cleaned = key === 'personalNote' ? raw : raw.trim();
    Object.assign(patch, { [key]: cleaned.trim() ? cleaned : null });
  }

  for (const key of ['dateDebut', 'dateLecture'] as const) {
    const raw = values[key];
    if (raw === undefined) continue;
    const trimmed = raw.trim();
    if (!trimmed) {
      patch[key] = null;
    } else if (!isDateOnly(trimmed)) {
      errors[key] = 'Date calendaire invalide (format AAAA-MM-JJ, date réelle).';
    } else {
      patch[key] = trimmed;
    }
  }

  for (const key of BOOLEAN_KEYS) {
    const raw = values[key];
    if (raw === undefined) continue;
    Object.assign(patch, { [key]: Boolean(raw) });
  }

  if (values.rediscover !== undefined) {
    // rediscoverAt est automatique : posé à la transition, conservé tant que
    // le drapeau reste actif, effacé sinon.
    patch.rediscoverAt = values.rediscover ? context.entry.rediscoverAt ?? now : null;
  }

  const emotions = normalizeStringList(values.emotions, 'emotions', errors);
  if (emotions !== undefined) patch.emotions = emotions;
  const triggers = normalizeStringList(values.triggers, 'triggers', errors);
  if (triggers !== undefined) patch.triggers = triggers;
  if (values.characters !== undefined) {
    const characters = normalizeStringList(values.characters.split(','), 'characters', errors);
    if (characters !== undefined) patch.characters = characters;
  }

  if (values.myRating !== undefined) {
    const parsed = parseHalfRatingInput(values.myRating);
    if (parsed.error) errors.myRating = parsed.error;
    else patch.myRating = parsed.value;
  }

  if (values.subRatings !== undefined) {
    const result: Partial<Record<SubRatingKey, number | null>> = {};
    let rendered = false;
    for (const key of SUBRATING_KEYS) {
      const raw = values.subRatings[key];
      if (raw === undefined) continue;
      rendered = true;
      const parsed = parseHalfRatingInput(raw);
      if (parsed.error) {
        errors[`subRatings.${key}`] = parsed.error;
      } else {
        // Zéro et vide sont distincts : null efface uniquement cette sous-clé.
        result[key] = parsed.value;
      }
    }
    if (rendered) patch.subRatings = Object.keys(result).length ? result : null;
  }

  const ok = Object.keys(errors).length === 0 && status !== null;
  return {
    ok,
    patch: ok && status ? { ...patch, status } : null,
    errors,
    warnings,
  };
}

/**
 * Archive la lecture courante dans readingHistory puis prépare une relecture :
 * readingHistory existant + { date: dateLecture || null, rating: myRating ?? null },
 * relecture = true, myRating = 0, dateLecture = null, status = reading,
 * progress = 0. Le reset myRating = 0 est un comportement legacy intentionnel ;
 * l'historique distingue en revanche une note absente (null) d'une vraie note zéro.
 * L'entrée source n'est jamais mutée.
 */
export function buildRereadArchivePatch(entry: LibraryEntry): LibraryOverridePatch & { status: ShelfStatus } {
  const history = Array.isArray(entry.readingHistory)
    ? entry.readingHistory.map((item) => ({
        date: item.date ?? null,
        rating: item.rating ?? null,
      }))
    : [];
  history.push({
    date: entry.dateLecture || null,
    rating: entry.myRating ?? null,
  });
  return {
    status: 'reading',
    readingHistory: history,
    relecture: true,
    myRating: 0,
    dateLecture: null,
    progress: 0,
  };
}

/* --------------------------------------------------------------------------
 * Sélecteurs locaux (vue fusionnée source + surcharges du navigateur)
 * ------------------------------------------------------------------------ */

export function currentEntryForBook(
  book: EvolvingBook,
  overrides: LibraryOverrides,
): { entry: LibraryEntry; inLibrary: boolean } {
  const inLibrary = Boolean(book.meta?.inOwnerLibrary) || Boolean(overrides[book.id]);
  const merged = mergeLibraryBooks([book], overrides)[0];
  return { entry: merged?.entry ?? defaultEntry(book), inLibrary };
}

/** Statut local d'un livre sans l'exclure du catalogue : undefined si hors bibliothèque. */
export function localStatusForBook(book: EvolvingBook, overrides: LibraryOverrides): ShelfStatus | undefined {
  const override = overrides[book.id];
  if (!book.meta?.inOwnerLibrary && !override) return undefined;
  return mergeLibraryBooks([book], overrides)[0]?.entry.status;
}

/* --------------------------------------------------------------------------
 * Notes moyennes des avis (distinctes de la note personnelle myRating)
 * ------------------------------------------------------------------------ */

export interface AverageRating {
  average: number | null;
  ratedCount: number;
}

export function averageRating(ratings: Array<number | undefined>): AverageRating {
  const defined = ratings.filter((rating): rating is number => typeof rating === 'number' && Number.isFinite(rating));
  if (!defined.length) return { average: null, ratedCount: 0 };
  const total = defined.reduce((sum, rating) => sum + rating, 0);
  return { average: Math.round((total / defined.length) * 100) / 100, ratedCount: defined.length };
}

/* --------------------------------------------------------------------------
 * Libellés saga / univers / recurring (valeurs inconnues affichées telles
 * quelles, jamais traduites ni inventées)
 * ------------------------------------------------------------------------ */

export function sagaTypeLabel(type: string | undefined): string {
  if (!type) return 'tome';
  return LEGACY_SAGA_TYPE_LABELS[type] ?? type;
}

export function ongoingLabel(ongoing: string | undefined): string {
  if (ongoing === 'oui') return 'en cours';
  if (ongoing === 'non') return 'terminée';
  return '';
}

export function universLabel(key: string): string {
  return LEGACY_UNIVERS_TAGS.find((tag) => tag.value === key)?.label ?? key;
}

export function recurringLabel(key: string): string {
  return LEGACY_RECURRING_TAGS.find((tag) => tag.value === key)?.label ?? key;
}

/** Ligne d'en-tête legacy : « Saga « X » — tome 2/4 (sur 6 annoncés) · en cours ». */
export function describeSagaLine(saga: ReadingSaga): string {
  const parts: string[] = [`Saga « ${escapeHtml(saga.name ?? '')} »`];
  const type = sagaTypeLabel(saga.type);
  let tomeTotal = '';
  if (saga.tome && saga.total) tomeTotal = ` ${escapeHtml(saga.tome)}/${escapeHtml(saga.total)}`;
  else if (saga.tome) tomeTotal = ` ${escapeHtml(saga.tome)}`;
  else if (saga.total) tomeTotal = ` / ${escapeHtml(saga.total)}`;
  parts.push(`— ${escapeHtml(type)}${tomeTotal}`);
  if (saga.announcedTotal) parts.push(`(sur ${escapeHtml(saga.announcedTotal)} annoncés)`);
  const ongoing = ongoingLabel(saga.ongoing);
  if (ongoing) parts.push(`· ${ongoing}`);
  return parts.join(' ');
}

/* --------------------------------------------------------------------------
 * Options de selects : vocabulaires legacy + valeur courante hors vocabulaire
 * (conservée telle quelle pour ne rien perdre à l'enregistrement)
 * ------------------------------------------------------------------------ */

export function withCurrentOption(options: readonly string[], current: string | undefined): string[] {
  const result = [...options];
  if (current && !result.includes(current)) result.push(current);
  return result;
}

export function withCurrentLabeledOption(options: readonly LabeledOption[], current: string | undefined): LabeledOption[] {
  const result = options.map((option) => ({ ...option }));
  if (current && !result.some((option) => option.value === current)) {
    result.push({ value: current, label: current });
  }
  return result;
}

/* --------------------------------------------------------------------------
 * Rendu HTML pur (chaînes escapées) partagé par le composant et le script
 * ------------------------------------------------------------------------ */

/** Étoiles avec demi-notes : surcouche à la largeur exacte, sans truncation. */
export function renderStarsHtml(rating: number | null | undefined): string {
  if (rating === null || rating === undefined || !Number.isFinite(rating)) return '';
  const clamped = Math.max(0, Math.min(5, rating));
  const percent = Math.round((clamped / 5) * 10_000) / 100;
  const label = formatHalfRating(clamped);
  return `<span class="book-stars" role="img" aria-label="Note : ${escapeHtml(label)} sur 5">`
    + '<span class="book-stars-base" aria-hidden="true">★★★★★</span>'
    + `<span class="book-stars-fill" aria-hidden="true" style="width:${percent}%">★★★★★</span>`
    + '</span>';
}

/** Niveau sur 5 affiché en entier (valeur brute + « /5 »), « — » si absent. */
export function renderLevelHtml(label: string, value: number | null | undefined): string {
  const safeLabel = escapeHtml(label);
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return `<div class="book-level"><span class="book-level-label">${safeLabel}</span>`
      + '<span class="book-level-track" aria-hidden="true"><span class="book-level-bar" style="width:0%"></span></span>'
      + '<span class="book-level-value">—</span></div>';
  }
  const width = Math.round((Math.max(0, Math.min(5, value)) / 5) * 10_000) / 100;
  return `<div class="book-level"><span class="book-level-label">${safeLabel}</span>`
    + `<span class="book-level-track" aria-hidden="true"><span class="book-level-bar" style="width:${width}%"></span></span>`
    + `<span class="book-level-value">${escapeHtml(formatHalfRating(value))}/5</span></div>`;
}

/** Texte complet d'un avis en texte brut escapé (les sauts de ligne sont
 *  préservés par la classe CSS white-space: pre-line). */
export function renderReviewTextHtml(text: string): string {
  return `<p class="book-review-text">${escapeHtml(text)}</p>`;
}

function formatLuIcon(formatLu: string): string {
  if (formatLu === 'Papier') return '📄';
  if (formatLu === 'Numérique') return '📱';
  return '🎧';
}

/** Ligne personnelle de l'en-tête legacy : cadeau, discoveredBy, rediscover,
 *  formatLu et note personnelle (distincte de la moyenne des avis). */
export function renderPersonalHeaderHtml(entry: LibraryEntry, inLibrary: boolean): string {
  if (!inLibrary) {
    return '<p class="book-personal-empty">Ce livre n’est pas encore dans ta bibliothèque locale.</p>';
  }
  const lines: string[] = [];
  if (entry.origine === 'Cadeau') {
    lines.push(`🎁 Offert${entry.giftFrom ? ` par ${escapeHtml(entry.giftFrom)}` : ''}`);
  }
  if (entry.discoveredBy) lines.push(`🔎 Découvert via ${escapeHtml(entry.discoveredBy)}`);
  if (entry.rediscover) {
    lines.push(`🔁 À redécouvrir${entry.rediscoverNote ? ` — ${escapeHtml(entry.rediscoverNote)}` : ''}`);
  }
  if (entry.formatLu) {
    lines.push(`${formatLuIcon(entry.formatLu)} Lu en version ${escapeHtml(entry.formatLu.toLowerCase())}`);
  }
  if (entry.myRating !== undefined && entry.myRating !== null) {
    lines.push(`⭐ Ma note personnelle : ${renderStarsHtml(entry.myRating)} ${escapeHtml(formatHalfRating(entry.myRating))}/5`);
  }
  if (!lines.length) {
    return '<p class="book-personal-empty">Aucun élément personnel renseigné dans la sauvegarde pour ce livre.</p>';
  }
  return lines.map((line) => `<p class="book-personal-line">${line}</p>`).join('');
}

function formatEntryDate(value: string | undefined): string {
  if (!value) return '';
  const date = new Date(`${value}T12:00:00Z`);
  if (Number.isNaN(date.getTime())) return escapeHtml(value);
  return new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
}

/** Rappel du suivi personnel dans l'onglet À propos (zone recalculée côté
 *  navigateur après chaque événement de stockage). */
export function renderPersonalRecapHtml(entry: LibraryEntry, inLibrary: boolean, totalPages?: number): string {
  if (!inLibrary) {
    return '<p class="book-personal-empty">Pas de suivi personnel : ce livre est hors de ta bibliothèque locale.</p>';
  }
  const items: string[] = [];
  items.push(`<dt>Statut</dt><dd>${escapeHtml(SHELF_STATUS_LABELS[entry.status] ?? entry.status)}</dd>`);
  const progress = Math.max(0, Math.min(100, Math.round(entry.progress ?? 0)));
  const pageText = entry.currentPage !== undefined && entry.currentPage !== null
    ? ` (page ${entry.currentPage}${totalPages ? ` sur ${totalPages}` : ''})`
    : '';
  items.push(`<dt>Progression</dt><dd>${progress} %${escapeHtml(pageText)}</dd>`);
  if (entry.dateDebut) items.push(`<dt>Début de lecture</dt><dd>${formatEntryDate(entry.dateDebut)}</dd>`);
  if (entry.dateLecture) items.push(`<dt>Fin de lecture</dt><dd>${formatEntryDate(entry.dateLecture)}</dd>`);
  if (entry.myRating !== undefined && entry.myRating !== null) {
    items.push(`<dt>Ma note personnelle</dt><dd>${renderStarsHtml(entry.myRating)} ${escapeHtml(formatHalfRating(entry.myRating))}/5</dd>`);
  }
  if (entry.relecture) items.push('<dt>Relecture</dt><dd>Oui</dd>');
  const history = Array.isArray(entry.readingHistory) ? entry.readingHistory.length : 0;
  if (history > 0) items.push(`<dt>Lectures archivées</dt><dd>${history}</dd>`);
  return `<dl class="book-recap">${items.join('')}</dl>`;
}

/** Chemin public d'une fiche livre (miroir de bookUrl dans content.ts). */
export function bookPath(slug: string): string {
  return `/livres/${slug}`;
}

/**
 * Livres du même groupe de saga avec leurs statuts locaux. Les trigger
 * warnings restent attachés à CHAQUE livre (aucune fusion entre livres).
 */
export function renderSagaBooksHtml(
  sagaBooks: EvolvingBook[],
  overrides: LibraryOverrides,
  currentBookId: string,
): string {
  if (!sagaBooks.length) {
    return '<p class="book-personal-empty">Aucun livre de ce groupe dans le catalogue.</p>';
  }
  const items = sagaBooks.map((book) => {
    const status = localStatusForBook(book, overrides);
    const tome = book.readingDetails?.saga?.tome ?? book.saga?.tome;
    const triggers = book.info?.triggers ?? [];
    const current = book.id === currentBookId;
    return `<li class="book-saga-item${current ? ' is-current' : ''}">`
      + `<a href="${escapeHtml(bookPath(book.slug))}">${escapeHtml(book.title)}</a>`
      + `${tome ? ` <span class="book-saga-tome">tome ${escapeHtml(tome)}</span>` : ''}`
      + ` <span class="book-status-badge">${status ? escapeHtml(SHELF_STATUS_LABELS[status]) : 'Hors de ma bibliothèque'}</span>`
      + `${current ? ' <span class="book-saga-current">(cette fiche)</span>' : ''}`
      + `${triggers.length ? `<span class="book-saga-warnings">⚠ ${triggers.map((trigger) => escapeHtml(trigger)).join(', ')}</span>` : ''}`
      + '</li>';
  });
  return `<ul class="book-saga-list">${items.join('')}</ul>`;
}

/** Sérialise des props JSON dans un attribut HTML sans pouvoir casser la balise. */
export function serializeJsonForHtml(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

/* --------------------------------------------------------------------------
 * Messages honnêtes pour les raisons de refus du stockage
 * ------------------------------------------------------------------------ */

export type StoredRejectReason = 'invalid' | 'validation' | 'storage' | 'pal' | 'lock';

export const STORED_REASON_MESSAGES: Record<StoredRejectReason, string> = {
  invalid: 'Les données de suivi existantes sont illisibles : rien n’a été modifié. Exporte tes données locales puis demande une réparation avant de réessayer.',
  validation: 'Une valeur a été refusée par la validation de stockage : rien n’a été enregistré.',
  storage: 'L’écriture dans le stockage local du navigateur a échoué : rien n’a été enregistré.',
  pal: 'Le journal PAL local est illisible ou incomplet : l’enregistrement a été refusé pour ne pas perdre l’historique PAL.',
  lock: 'Ce navigateur ne permet pas de verrouiller les écritures entre onglets (Web Locks) : rien n’a été enregistré. Utilise un navigateur à jour.',
};

export function storedReasonMessage(reason: StoredRejectReason | undefined): string {
  if (!reason) return 'Suivi enregistré dans ce navigateur uniquement (aucune synchronisation).';
  return STORED_REASON_MESSAGES[reason];
}
