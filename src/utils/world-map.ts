import {
  COUNTRY_FLAGS,
  COUNTRY_NAME_ALIASES,
  WORLD_COUNTRY_PATHS,
  type WorldCountryPath,
} from '../generated/world-map';
import type { ShelfBook } from './library-model';
import { escapeHtml } from './library-renderer';

export type WorldMapLayer = 'pays' | 'nationaliteAuteur';

export interface WorldMapCountry {
  key: string;
  name: string;
  flag: string;
  assignmentCount: number;
  bookCount: number;
  authorCount: number;
  labels: string[];
}

export interface UnmappedCountryLabel {
  label: string;
  assignmentCount: number;
  bookCount: number;
  authorCount: number;
}

export interface WorldMapData {
  layer: WorldMapLayer;
  readCount: number;
  booksWithInfo: number;
  localReadBookCount: number;
  labelCount: number;
  totalAssignments: number;
  mappedAssignments: number;
  unmappedAssignments: number;
  mappedBookCount: number;
  mappedAuthorCount: number;
  countries: WorldMapCountry[];
  unmappedLabels: UnmappedCountryLabel[];
}

export interface WorldMapRenderOptions {
  localOverrideCount?: number;
}

interface MutableCountry {
  key: string;
  assignmentCount: number;
  bookIds: Set<string>;
  authorNames: Set<string>;
  labels: Set<string>;
}

interface MutableUnmappedLabel {
  label: string;
  assignmentCount: number;
  bookIds: Set<string>;
  authorNames: Set<string>;
}

const VISITED_COLOR = '#a3402f';
const UNVISITED_COLOR = '#b8cca3';

function cleanText(value: unknown): string {
  return typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : '';
}

function cleanList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.map(cleanText).filter(Boolean);
}

/** Normalise casse, accents et toute la ponctuation, sans appliquer d'alias. */
export function normalizeCountryLabel(value: unknown): string {
  return cleanText(value)
    .toLocaleLowerCase('fr')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\p{P}\p{S}]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const NORMALIZED_ALIASES = new Map<string, string>();
for (const [alias, target] of Object.entries(COUNTRY_NAME_ALIASES)) {
  const normalizedAlias = normalizeCountryLabel(alias);
  const normalizedTarget = normalizeCountryLabel(target);
  if (normalizedAlias && normalizedTarget && !NORMALIZED_ALIASES.has(normalizedAlias)) {
    NORMALIZED_ALIASES.set(normalizedAlias, normalizedTarget);
  }
}

/** Normalise puis applique les alias fournis par src/generated/world-map.ts. */
export function normalizeCountryName(value: unknown): string {
  let normalized = normalizeCountryLabel(value);
  // Quelques alias peuvent eux-mêmes être un libellé aliasé. La limite évite
  // tout cycle si la table générée est un jour modifiée.
  for (let index = 0; index < 8; index += 1) {
    const target = NORMALIZED_ALIASES.get(normalized);
    if (!target || target === normalized) break;
    normalized = target;
  }
  return normalized;
}

/**
 * Résout le libellé vers une clé de WORLD_COUNTRY_PATHS. « Autre » reste
 * volontairement non mappé, même si un tracé portant cette clé était fourni.
 */
export function resolveCountryKey(
  value: unknown,
  paths: Record<string, WorldCountryPath> = WORLD_COUNTRY_PATHS,
): string | null {
  const normalized = normalizeCountryName(value);
  if (!normalized || normalized === 'autre') return null;
  for (const key of Object.keys(paths)) {
    if (normalizeCountryLabel(key) === normalized) return key;
  }
  return null;
}

function layerLabels(book: ShelfBook, layer: WorldMapLayer): string[] {
  if (layer === 'pays') return cleanList(book.info?.pays);
  const nationality = cleanText(book.info?.nationaliteAuteur);
  return nationality ? [nationality] : [];
}

/** Agrège les livres lus, y compris les livres locaux porteurs de info. */
export function computeWorldMapData(books: ShelfBook[], layer: WorldMapLayer): WorldMapData {
  const readBooks = books.filter((book) => book.entry.status === 'read');
  const countries = new Map<string, MutableCountry>();
  const unmapped = new Map<string, MutableUnmappedLabel>();
  const allLabels = new Set<string>();
  const mappedBookIds = new Set<string>();
  const mappedAuthorNames = new Set<string>();
  let booksWithInfo = 0;
  let localReadBookCount = 0;
  let totalAssignments = 0;
  let mappedAssignments = 0;
  let unmappedAssignments = 0;

  for (const book of readBooks) {
    if (book.local) localReadBookCount += 1;
    const labels = layerLabels(book, layer);
    if (labels.length) booksWithInfo += 1;
    const author = cleanText(book.author);
    totalAssignments += labels.length;

    for (const label of labels) {
      allLabels.add(label);
      const key = resolveCountryKey(label);
      if (key === null) {
        unmappedAssignments += 1;
        const current = unmapped.get(label) ?? {
          label,
          assignmentCount: 0,
          bookIds: new Set<string>(),
          authorNames: new Set<string>(),
        };
        current.assignmentCount += 1;
        current.bookIds.add(book.id);
        if (author) current.authorNames.add(author);
        unmapped.set(label, current);
        continue;
      }

      mappedAssignments += 1;
      mappedBookIds.add(book.id);
      if (author) mappedAuthorNames.add(author);
      const country = countries.get(key) ?? {
        key,
        assignmentCount: 0,
        bookIds: new Set<string>(),
        authorNames: new Set<string>(),
        labels: new Set<string>(),
      };
      country.assignmentCount += 1;
      country.bookIds.add(book.id);
      if (author) country.authorNames.add(author);
      country.labels.add(label);
      countries.set(key, country);
    }
  }

  const countryResults = [...countries.values()].map((country) => {
    const path = WORLD_COUNTRY_PATHS[country.key];
    return {
      key: country.key,
      name: path?.n ?? country.key,
      flag: COUNTRY_FLAGS[country.key] ?? '',
      assignmentCount: country.assignmentCount,
      bookCount: country.bookIds.size,
      authorCount: country.authorNames.size,
      labels: [...country.labels].sort((a, b) => a.localeCompare(b, 'fr')),
    };
  }).sort((a, b) => b.bookCount - a.bookCount || b.authorCount - a.authorCount || a.name.localeCompare(b.name, 'fr'));

  const unmappedResults = [...unmapped.values()].map((label) => ({
    label: label.label,
    assignmentCount: label.assignmentCount,
    bookCount: label.bookIds.size,
    authorCount: label.authorNames.size,
  })).sort((a, b) => b.assignmentCount - a.assignmentCount || a.label.localeCompare(b.label, 'fr'));

  return {
    layer,
    readCount: readBooks.length,
    booksWithInfo,
    localReadBookCount,
    labelCount: allLabels.size,
    totalAssignments,
    mappedAssignments,
    unmappedAssignments,
    mappedBookCount: mappedBookIds.size,
    mappedAuthorCount: mappedAuthorNames.size,
    countries: countryResults,
    unmappedLabels: unmappedResults,
  };
}

function e(value: unknown): string {
  return escapeHtml(value);
}

function numberFormat(value: number): string {
  return new Intl.NumberFormat('fr-FR').format(value);
}

function statCard(value: number, label: string): string {
  return `<div class="stat"><b>${e(numberFormat(value))}</b><span>${e(label)}</span></div>`;
}

function layerLabel(layer: WorldMapLayer): string {
  return layer === 'pays' ? 'Pays des livres lus' : 'Nationalités des auteurs lus';
}

function svgHtml(data: WorldMapData): string {
  const visited = new Map(data.countries.map((country) => [country.key, country]));
  const paths = Object.entries(WORLD_COUNTRY_PATHS).map(([key, country]) => {
    const aggregate = visited.get(key);
    const fill = aggregate ? VISITED_COLOR : UNVISITED_COLOR;
    const title = aggregate
      ? `${country.n} — ${aggregate.bookCount} livre(s), ${aggregate.authorCount} auteur(s) distinct(s), ${aggregate.assignmentCount} affectation(s)`
      : `${country.n} — non visité dans cette couche`;
    return `<path d="${e(country.d)}" data-key="${e(key)}" data-country="${e(aggregate?.key ?? '')}" fill="${e(fill)}" fill-opacity="${e(aggregate ? 0.85 : 0.55)}" stroke="#7a9370" stroke-width="0.6" class="world-map-country worldmap-country${aggregate ? ' visited' : ''}"><title>${e(title)}</title></path>`;
  }).join('');
  return `<svg class="world-map-svg" viewBox="0 0 1024 512" role="img" aria-labelledby="world-map-svg-title"><title id="world-map-svg-title">Mapmonde — ${e(layerLabel(data.layer))}</title>${paths}</svg>`;
}

function passportHtml(data: WorldMapData): string {
  if (!data.countries.length) {
    return '<p class="empty">Aucun pays localisable pour cette couche. Les labels non mappés restent listés séparément ci-dessous.</p>';
  }
  return `<div class="passport-wrap world-map-passport">
    <div class="passport-header"><h3 class="handwritten">🌍 Mon passeport littéraire</h3><p>${e(data.countries.length)} pays mappé(s), ${e(data.mappedBookCount)} livre(s) et ${e(data.mappedAuthorCount)} auteur(s) distinct(s) au total.</p></div>
    <ul class="passport-stamps world-map-passport-list">${data.countries.map((country) => `<li class="passport-stamp world-map-passport-stamp"><span class="world-map-flag" aria-hidden="true">${e(country.flag || '🌐')}</span><strong>${e(country.name)}</strong><span>${e(country.bookCount)} livre(s)</span><span>${e(country.authorCount)} auteur(s) distinct(s)</span><span>${e(country.assignmentCount)} affectation(s)</span></li>`).join('')}</ul>
  </div>`;
}

/** Rendu partagé par le SSR et les deux couches commutables du navigateur. */
export function renderWorldMapHtml(data: WorldMapData, options: WorldMapRenderOptions = {}): string {
  const localOverrideCount = Math.max(0, Math.trunc(options.localOverrideCount ?? 0));
  const mappedLabels = data.countries.length
    ? `<details class="world-map-source-labels"><summary>Voir les libellés source mappés et leurs alias</summary><ul>${data.countries.map((country) => `<li><strong>${e(country.name)}</strong> : ${e(country.labels.join(', '))}</li>`).join('')}</ul></details>`
    : '';
  const unmapped = data.unmappedLabels.length
    ? `<ul class="world-map-unmapped-list">${data.unmappedLabels.map((label) => `<li><strong>${e(label.label)}</strong><span>${e(label.assignmentCount)} affectation(s) · ${e(label.bookCount)} livre(s) · ${e(label.authorCount)} auteur(s) distinct(s)</span></li>`).join('')}</ul>`
    : '<p>Aucun label non mappé dans cette couche.</p>';

  return `<div class="world-map-content" data-world-map-current-layer="${e(data.layer)}">
    <div class="shelf-tabs world-map-tabs" role="group" aria-label="Choisir la couche de la mapmonde">
      <button type="button" class="pill ${data.layer === 'pays' ? 'active' : ''}" data-world-map-layer="pays" aria-pressed="${e(data.layer === 'pays')}">Pays des livres</button>
      <button type="button" class="pill ${data.layer === 'nationaliteAuteur' ? 'active' : ''}" data-world-map-layer="nationaliteAuteur" aria-pressed="${e(data.layer === 'nationaliteAuteur')}">Nationalités des auteurs</button>
    </div>
    <p class="world-map-local-warning"><strong>Module local à ce navigateur.</strong> Les livres locaux lus et leurs <code>info</code> sont inclus, ainsi que les suivis source modifiés localement. Ces données ne sont pas synchronisées avec Firebase, Netlify ou un autre appareil. ${e(data.localReadBookCount)} ajout(s) local(aux) lu(s) et ${e(localOverrideCount)} identifiant(s) avec surcharge locale sont pris en compte dans le recalcul.</p>
    <section class="world-map-section" aria-labelledby="world-map-layer-title">
      <h2 id="world-map-layer-title">${e(layerLabel(data.layer))}</h2>
      <p>Les accents, la casse et la ponctuation sont normalisés avant les alias. « Autre » n’est jamais mappé. Les compteurs sont calculés depuis les ShelfBook fournis, sans valeur source codée en dur dans le rendu. Les auteurs distincts sont comptés par leurs noms migrés dans ces ShelfBook, sans reconstituer d’authorId absent.</p>
      <div class="statgrid world-map-statgrid">
        ${statCard(data.countries.length, 'Pays mappés')}
        ${statCard(data.totalAssignments, 'Affectations totales')}
        ${statCard(data.mappedAssignments, 'Affectations mappées')}
        ${statCard(data.mappedBookCount, 'Livres mappés distincts')}
        ${statCard(data.mappedAuthorCount, 'Auteurs mappés distincts')}
        ${statCard(data.unmappedLabels.length, 'Labels non mappés')}
      </div>
      <p class="world-map-coverage">Couverture de <code>info.${e(data.layer)}</code> : <strong>${e(data.booksWithInfo)} / ${e(data.readCount)}</strong> livres lus. ${e(data.unmappedAssignments)} affectation(s) non mappée(s), listées séparément. ${e(data.labelCount)} libellé(s) source distinct(s).</p>
      <div class="world-map-legend" aria-label="Légende"><span><i style="background:${VISITED_COLOR}"></i>Pays mappé</span><span><i style="background:${UNVISITED_COLOR}"></i>Pays non mappé dans cette couche</span></div>
      ${svgHtml(data)}
      ${mappedLabels}
    </section>
    <section class="world-map-section" aria-labelledby="world-map-passport-title">
      <h2 id="world-map-passport-title">Passeport des pays mappés</h2>
      ${passportHtml(data)}
    </section>
    <section class="card world-map-section world-map-unmapped" aria-labelledby="world-map-unmapped-title">
      <h2 id="world-map-unmapped-title">Labels non mappés — exclus de la coloration</h2>
      <p>Ces valeurs restent visibles pour contrôle, mais ne sont associées à aucun tracé, y compris « Autre ».</p>
      ${unmapped}
    </section>
  </div>`;
}
