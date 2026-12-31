import { z } from 'astro/zod';

const slug = z
  .string()
  .trim()
  .min(1)
  .max(160)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug invalide');

const calendarDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date attendue au format AAAA-MM-JJ')
  .refine((value) => {
    const date = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
  }, 'Date calendaire invalide');

const optionalDate = z.preprocess(
  (value) => (value instanceof Date && !Number.isNaN(value.getTime()) ? value.toISOString().slice(0, 10) : value),
  calendarDate.optional(),
);

const httpUrl = z
  .string()
  .trim()
  .min(1)
  .max(2000)
  .refine((value) => {
    try {
      return ['http:', 'https:'].includes(new URL(value).protocol);
    } catch {
      return false;
    }
  }, 'URL HTTP(S) invalide');

const imageUrl = z
  .string()
  .trim()
  .min(1)
  .max(2000)
  .refine((value) => {
    if (/^\/(?!\/)[^\s]*$/.test(value)) return true;
    try {
      return ['http:', 'https:'].includes(new URL(value).protocol);
    } catch {
      return false;
    }
  }, "Image locale ou URL HTTP(S) invalide");

const demo = z.boolean().default(false);
const aliases = z.array(slug).default([]);
const mergedIds = z.array(z.string().trim().min(1).max(120)).default([]);
const editorialNote = z.object({
  text: z.string().trim().min(1).max(2000),
  validated: z.boolean().default(false),
  // Source, autorisation ou preuve à documenter avant de présenter le texte comme validé.
  proofUrl: httpUrl.optional(),
});

export const authorSchema = z.object({
  id: z.string().trim().min(1).max(120),
  legacyId: z.string().trim().min(1).max(120).optional(),
  name: z.string().trim().min(1).max(160),
  slug,
  aliases,
  nameAliases: z.array(z.string().trim().min(1).max(160)).default([]),
  bio: z.string().trim().max(5000).default(''),
  // Nationalité de l'auteur·rice
  nationality: z.string().trim().max(120).optional(),
  // Univers littéraire (description libre)
  literaryUniverse: z.string().trim().max(2000).optional(),
  // Livre préféré de Marine parmi ceux de cet auteur (bookId)
  favoriteBookId: z.string().trim().max(120).optional(),
  // Livres à découvrir encore (titres libres ou bookIds)
  wantToDiscover: z.array(z.string().trim().max(300)).default([]),
  links: z
    .object({
      instagram: httpUrl.optional(),
      babelio: httpUrl.optional(),
      website: httpUrl.optional(),
    })
    .default({}),
  demo,
});

export const bookSchema = z.object({
  id: z.string().trim().min(1).max(120),
  legacyId: z.string().trim().min(1).max(120).optional(),
  title: z.string().trim().min(1).max(300),
  slug,
  aliases,
  mergedIds,
  authorId: z.string().trim().min(1).max(120),
  year: z.number().int().min(1000).max(2100).optional(),
  isbn: z.string().trim().regex(/^[0-9X -]{10,20}$/i, 'ISBN invalide').optional(),
  edition: z.string().trim().max(200).optional(),
  genres: z.array(z.string().trim().min(1).max(80)).min(1).default(['À classer']),
  cover: imageUrl.optional(),
  ogImage: imageUrl.optional(),
  coverAlt: z.string().trim().max(300).optional(),
  summary: z.string().trim().max(10000).default(''),
  status: z.enum(['read', 'reading', 'abandoned', 'wishlist', 'pal', 'to-discover', 'unknown']).default('to-discover'),
  // --- Suivi de lecture éditable via le CMS (fusionne avec les métadonnées générées) ---
  reading: z
    .object({
      progress: z.number().min(0).max(100).optional(),
      currentPage: z.number().int().min(0).optional(),
      myRating: z.number().min(0).max(5).refine((v) => Number.isInteger(v * 2), 'Note par demi-point attendue').optional(),
      dateDebut: optionalDate,
      dateLecture: optionalDate,
      rediscover: z.boolean().optional(),
      inOwnerLibrary: z.boolean().optional(),
      // Émotions ressenties (liste de valeurs libres)
      emotions: z.array(z.string().trim().min(1).max(80)).default([]),
      // Rythme de lecture ressenti
      rythme: z.string().trim().max(80).optional(),
      // Ambiance de lecture (pluie, nuit, cocooning…)
      ambianceLecture: z.string().trim().max(80).optional(),
      // Boisson associée
      boisson: z.string().trim().max(80).optional(),
      // Trigger warnings
      triggers: z.array(z.string().trim().min(1).max(80)).default([]),
      // Univers (fantasy, contemporaine, historical…)
      univers: z.array(z.string().trim().min(1).max(80)).default([]),
      // Structure narrative
      structure: z.array(z.string().trim().min(1).max(80)).default([]),
      // Types de personnages
      personnages: z.array(z.string().trim().min(1).max(80)).default([]),
      // Thèmes (texte libre)
      themes: z.string().trim().max(500).optional(),
      // Lieu de lecture
      lieuLecture: z.string().trim().max(200).optional(),
      // Musique d accompagnement
      musiqueLecture: z.string().trim().max(200).optional(),
      // Citation marquante
      citation: z.string().trim().max(1000).optional(),
      // Petite anecdote : comment le livre a été découvert, choisi, les circonstances de lecture…
      anecdote: z.string().trim().max(2000).optional(),
      // Flags de lecture
      luEnUnJour: z.boolean().optional(),
      nuitBlanche: z.boolean().optional(),
      enLC: z.boolean().optional(),
      servicePresse: z.boolean().optional(),
      relecture: z.boolean().optional(),
      // --- Plus d'informations sur le livre ---
      ambianceRoman: z.string().trim().max(200).optional(),
      pays: z.string().trim().max(120).optional(),
      periode: z.string().trim().max(120).optional(),
      lieux: z.string().trim().max(300).optional(),
      prix: z.string().trim().max(80).optional(),
      nationalite: z.string().trim().max(120).optional(),
      // Notes détaillées 1-5
      difficulte: z.number().int().min(1).max(5).optional(),
      violence: z.number().int().min(1).max(5).optional(),
      romance: z.number().int().min(1).max(5).optional(),
      rythmeRoman: z.string().trim().max(80).optional(),
      // Notes détaillées par critère (1-5 étoiles)
      subRatings: z
        .object({
          rythme: z.number().int().min(1).max(5).optional(),
          ecriture: z.number().int().min(1).max(5).optional(),
          personnages: z.number().int().min(1).max(5).optional(),
          fin: z.number().int().min(1).max(5).optional(),
          intrigue: z.number().int().min(1).max(5).optional(),
          originalite: z.number().int().min(1).max(5).optional(),
        })
        .optional(),
    })
    .optional(),
  saga: z
    .object({
      name: z.string().trim().min(1).max(200),
      tome: z.string().trim().max(40).optional(),
      total: z.string().trim().max(40).optional(),
      status: z.enum(['ongoing', 'completed', 'unknown']).default('unknown'),
      note: z.string().trim().max(500).optional(),
    })
    .optional(),
  adaptation: z.boolean().default(false),
  autoEdited: z.boolean().default(false),
  featured: z.boolean().default(false),
  publisher: z.string().trim().min(1).max(200).optional(),
  ambience: z.enum(['sombre', 'lumineuse', 'melancolique', 'mixte']).optional(),
  authorNote: editorialNote.optional(),
  successStory: editorialNote.optional(),
  recommendationBadge: z.boolean().optional(),
  demo,
});

export const reviewSchema = z.object({
  id: z.string().trim().min(1).max(120),
  legacyId: z.string().trim().min(1).max(120).optional(),
  bookId: z.string().trim().min(1).max(120),
  slug,
  aliases,
  title: z.string().trim().max(300).optional(),
  rating: z
    .number()
    .min(0)
    .max(5)
    .refine((value) => Number.isInteger(value * 2), 'Note par demi-point attendue')
    .optional(),
  readAt: optionalDate,
  publishedAt: optionalDate,
  importedAt: optionalDate,
  format: z.enum(['papier', 'numerique', 'audio', 'inconnu']).default('inconnu'),
  saga: z.boolean().default(false),
  adaptation: z.boolean().default(false),
  gift: z.boolean().default(false),
  servicePress: z.boolean().default(false),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
  order: z.number().int().nonnegative().optional(),
  demo,
});

export const pageSchema = z.object({
  title: z.string().trim().min(1).max(200),
  description: z.string().trim().min(1).max(500),
  validation: z.enum(['validee', 'requise']).default('requise'),
  noindex: z.boolean().default(false),
  updatedAt: optionalDate,
  demo,
});

// --- Sélections thématiques éditorialisées ---
export const selectionSchema = z.object({
  title: z.string().trim().min(1).max(200),
  slug,
  description: z.string().trim().min(1).max(500),
  // Introduction personnelle (Markdown accepté)
  intro: z.string().trim().max(5000).default(''),
  // Critères de sélection expliqués
  criteria: z.string().trim().max(2000).default(''),
  // Livres de la sélection avec note personnelle pour chacun
  books: z.array(z.object({
    bookId: z.string().trim().min(1).max(120),
    note: z.string().trim().max(2000).default(''),
  })).default([]),
  // Ordre d'affichage dans l'index
  order: z.number().int().nonnegative().default(0),
  // Mis en avant sur l'accueil
  featured: z.boolean().default(false),
  // Brouillon (non publié)
  draft: z.boolean().default(false),
  demo,
});

export type Author = z.infer<typeof authorSchema>;
export type Book = z.infer<typeof bookSchema>;
export type Review = z.infer<typeof reviewSchema>;
export type EditorialPage = z.infer<typeof pageSchema>;
export type Selection = z.infer<typeof selectionSchema>;
