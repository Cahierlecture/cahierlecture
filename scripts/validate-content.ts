import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import {
  authorSchema,
  bookSchema,
  pageSchema,
  reviewSchema,
} from '../src/schemas/content';
import { siteConfig } from '../src/site';
import { normalizeSearch } from '../src/utils/search';
import { projectRoot, readCollection, type CollectionName, type ContentFile } from './lib/content-files';

interface Issue {
  code: string;
  message: string;
  file?: string;
}

interface DuplicateCandidate {
  key: string;
  entries: Array<{ id: string; title: string; author: string; file: string }>;
}

const production = process.argv.includes('--production');
const noWrite = process.argv.includes('--no-write');
const errors: Issue[] = [];
const warnings: Issue[] = [];
const collections = ['authors', 'books', 'reviews', 'pages'] as const satisfies readonly CollectionName[];
const schemas = {
  authors: authorSchema,
  books: bookSchema,
  reviews: reviewSchema,
  pages: pageSchema,
};

const files = Object.fromEntries(await Promise.all(
  collections.map(async (collection) => [collection, await readCollection(collection)]),
)) as Record<CollectionName, ContentFile[]>;

const relative = (filePath: string) => path.relative(projectRoot, filePath);
const addError = (code: string, message: string, file?: string) => errors.push({ code, message, file: file ? relative(file) : undefined });
const addWarning = (code: string, message: string, file?: string) => warnings.push({ code, message, file: file ? relative(file) : undefined });

for (const collection of collections) {
  for (const file of files[collection]) {
    const result = schemas[collection].safeParse(file.data);
    if (!result.success) {
      for (const issue of result.error.issues) {
        addError('schema', `${issue.path.join('.') || 'document'} : ${issue.message}`, file.filePath);
      }
    }
    if (/<\/?[a-z][^>]*>/i.test(file.body)) {
      addError('raw-html', 'HTML brut détecté dans le Markdown ; le convertir en Markdown sûr avant publication.', file.filePath);
    }
  }
}

function checkUnique(collection: CollectionName, field: 'id' | 'slug') {
  const seen = new Map<string, ContentFile>();
  for (const file of files[collection]) {
    const value = file.data[field];
    if (typeof value !== 'string') continue;
    const previous = seen.get(value);
    if (previous) addError('duplicate', `${field} « ${value} » dupliqué dans ${collection}.`, file.filePath);
    else seen.set(value, file);
    if (collection === 'reviews' && field === 'slug' && value === 'page') {
      addError('reserved-slug', 'Le slug « page » est réservé à la pagination des avis.', file.filePath);
    }
  }

  const slugs = new Set([...seen.keys()]);
  for (const file of files[collection]) {
    const aliases = Array.isArray(file.data.aliases) ? file.data.aliases : [];
    for (const alias of aliases) {
      if (typeof alias !== 'string') continue;
      if (slugs.has(alias) && alias !== file.data.slug) {
        addError('alias-conflict', `L’alias « ${alias} » entre en conflit avec un slug existant.`, file.filePath);
      }
    }
  }
}

for (const collection of collections) {
  checkUnique(collection, 'id');
  if (collection !== 'pages') checkUnique(collection, 'slug');
}

const authorIds = new Set(files.authors.map((file) => file.data.id));
const bookIds = new Set(files.books.map((file) => file.data.id));
const authorsById = new Map(files.authors.map((file) => [file.data.id, file]));

for (const book of files.books) {
  if (!authorIds.has(book.data.authorId)) addError('reference', `Auteur introuvable : ${String(book.data.authorId)}`, book.filePath);
  const saga = book.data.saga as { tome?: string; total?: string; status?: string; note?: string } | undefined;
  if (saga?.tome && saga.total && saga.tome === saga.total && saga.status === 'ongoing' && !saga.note) {
    addWarning('saga', 'Tome unique marqué « en cours » sans explication.', book.filePath);
  }
  const notes = [book.data.authorNote, book.data.successStory] as Array<{ validated?: boolean; proofUrl?: string } | undefined>;
  for (const note of notes) {
    if (note?.validated && !note.proofUrl) {
      addError('editorial-proof', 'Une citation ou success story validée doit documenter sa source ou son autorisation (proofUrl).', book.filePath);
    }
  }
  if (book.data.recommendationBadge === true && !files.reviews.some((review) => review.data.bookId === book.data.id && review.data.draft !== true)) {
    addError('recommendation-badge', 'Un badge de recommandation ne peut pas être associé à un livre sans chronique publiée.', book.filePath);
  }
}
for (const review of files.reviews) {
  if (!bookIds.has(review.data.bookId)) addError('reference', `Livre introuvable : ${String(review.data.bookId)}`, review.filePath);
  if (!review.data.publishedAt && !review.data.readAt && review.data.order === undefined) {
    addWarning('missing-date', 'Avis sans date de publication, de lecture ni ordre éditorial ; aucune date ne doit être inventée.', review.filePath);
  }
}

function validDateString(value: unknown): boolean {
  if (value === undefined || value === null) return true;
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
for (const collection of collections) {
  for (const file of files[collection]) {
    for (const field of ['readAt', 'publishedAt', 'importedAt', 'updatedAt']) {
      if (!validDateString(file.data[field])) addError('date', `Date invalide dans ${field} : ${String(file.data[field])}`, file.filePath);
    }
  }
}

const duplicateGroups = new Map<string, DuplicateCandidate>();
for (const book of files.books) {
  const author = authorsById.get(book.data.authorId);
  const authorName = String(author?.data.name ?? book.data.authorId);
  const key = normalizeSearch(`${book.data.title} ${authorName}`);
  const group = duplicateGroups.get(key) ?? { key, entries: [] };
  group.entries.push({
    id: String(book.data.id),
    title: String(book.data.title),
    author: authorName,
    file: relative(book.filePath),
  });
  duplicateGroups.set(key, group);
}
const duplicates = [...duplicateGroups.values()].filter((group) => group.entries.length > 1);
for (const duplicate of duplicates) {
  addWarning('possible-duplicate', `Doublon probable à examiner sans fusion automatique : ${duplicate.entries.map((entry) => entry.id).join(', ')}`);
}

const counts = {
  authors: files.authors.length,
  books: files.books.length,
  reviews: files.reviews.length,
  publishedReviews: files.reviews.filter((file) => file.data.draft !== true).length,
  realBooks: files.books.filter((file) => file.data.demo !== true).length,
  realPublishedReviews: files.reviews.filter((file) => file.data.demo !== true && file.data.draft !== true).length,
  draftReviews: files.reviews.filter((file) => file.data.draft === true).length,
  // Transparence : l’ordre existant évite un avertissement, sans faire croire à une date connue.
  reviewsWithoutPublicationDate: files.reviews.filter((file) => !file.data.publishedAt && !file.data.readAt).length,
  reviewsWithEditorialOrder: files.reviews.filter((file) => file.data.order !== undefined).length,
  lists: 0,
  pages: files.pages.length,
  read: files.books.filter((file) => file.data.status === 'read').length,
  abandoned: files.books.filter((file) => file.data.status === 'abandoned').length,
  demo: collections.reduce((total, collection) => total + files[collection].filter((file) => file.data.demo === true).length, 0),
};

const productionBlockers: string[] = [...errors.map((error) => `${error.code} : ${error.message}`)];
if (siteConfig.demoMode) productionBlockers.push('Le mode démonstration est encore actif dans src/site.ts.');
if (counts.demo) productionBlockers.push(`${counts.demo} contenu(s) sont marqués demo: true.`);
if (!counts.realBooks || !counts.realPublishedReviews) productionBlockers.push('Les vrais livres et avis publiés ne sont pas encore migrés.');
for (const page of files.pages) {
  if (page.data.validation !== 'validee') productionBlockers.push(`Page à valider : ${relative(page.filePath)}`);
}
if (!siteConfig.legalValidated) productionBlockers.push('Les informations légales et de confidentialité ne sont pas validées.');
if (!siteConfig.editorialValidated) productionBlockers.push('Le calendrier et les textes des rendez-vous éditoriaux ne sont pas validés.');
if (siteConfig.contact.provider === 'netlify-forms' && !siteConfig.contact.configured) productionBlockers.push('Le formulaire Netlify est activé mais n’est pas configuré et testé.');
if (siteConfig.contact.provider === 'links' && !siteConfig.contact.configured) productionBlockers.push('Les canaux de contact par liens ne sont pas configurés.');
if (siteConfig.social.babelioRequired && !siteConfig.social.babelio) productionBlockers.push('Le profil Babelio est annoncé comme requis mais son URL validée est manquante.');
if (siteConfig.social.prestationsEnabled && !siteConfig.social.prestations) productionBlockers.push('La bêta-lecture est activée mais l’URL validée de ses prestations est manquante.');

if (siteConfig.cms.enabled) {
  try {
    const cms = await readFile(path.join(projectRoot, 'cms', 'config.yml'), 'utf8');
    if (/OWNER\/REPO|À_REMPLACER|CHANGER/.test(cms)) productionBlockers.push('Le dépôt du CMS est encore un modèle à remplacer.');
  } catch {
    productionBlockers.push('Le CMS éditorial est activé mais cms/config.yml est absent.');
  }
}
try {
  await readFile(path.join(projectRoot, 'public', 'og', 'default.png'));
} catch {
  productionBlockers.push('L’image Open Graph par défaut public/og/default.png est absente.');
}

const report = {
  generatedAt: new Date().toISOString(),
  mode: production ? 'production' : 'prototype',
  counts,
  errors,
  warnings,
  duplicates,
  productionBlockers: [...new Set(productionBlockers)],
};

const markdown = [
  '# Rapport de validation des contenus',
  '',
  `- Généré le : ${report.generatedAt}`,
  `- Mode : ${report.mode}`,
  '',
  '## Compteurs',
  '',
  ...Object.entries(counts).map(([key, value]) => `- ${key} : ${value}`),
  '',
  '## Erreurs',
  '',
  ...(errors.length ? errors.map((error) => `- [${error.code}] ${error.message}${error.file ? ` (${error.file})` : ''}`) : ['- Aucune.']),
  '',
  '## Avertissements',
  '',
  ...(warnings.length ? warnings.map((warning) => `- [${warning.code}] ${warning.message}${warning.file ? ` (${warning.file})` : ''}`) : ['- Aucun.']),
  '',
  '## Doublons probables — aucune fusion automatique',
  '',
  ...(duplicates.length ? duplicates.map((duplicate) => `- ${duplicate.key} : ${duplicate.entries.map((entry) => entry.id).join(', ')}`) : ['- Aucun groupe détecté.']),
  '',
  '## Blocages avant production',
  '',
  ...(report.productionBlockers.length ? report.productionBlockers.map((blocker) => `- ${blocker}`) : ['- Aucun.']),
  '',
].join('\n');

if (!noWrite) {
  const reportsDirectory = path.join(projectRoot, 'reports');
  await mkdir(reportsDirectory, { recursive: true });
  await Promise.all([
    writeFile(path.join(reportsDirectory, 'content-report.json'), `${JSON.stringify(report, null, 2)}\n`),
    writeFile(path.join(reportsDirectory, 'content-report.md'), markdown),
  ]);
}

console.log(markdown);
if (errors.length || (production && report.productionBlockers.length)) process.exitCode = 1;
