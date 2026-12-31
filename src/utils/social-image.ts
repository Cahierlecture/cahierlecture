import { readFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { siteConfig } from '../site';
import type { AuthorEntry, BookEntry, ReviewEntry } from './content';
import { selectBlackCardBooks, selectDuoBooks, selectIndieBook } from './editorial';
import { legacyCoverColor } from './legacy-cover';
import type { EditorialSocialSubject, SocialFormat } from './social-paths';

// Astro/Vite réécrit import.meta.url dans les chunks de build. Les commandes du
// projet et Netlify s’exécutent depuis la racine `vitrine`, qui contient public/.
const publicRoot = path.resolve(process.cwd(), 'public');
const palette = {
  paper: '#f6efe2',
  paperLight: '#fbf7ee',
  forest: '#26362b',
  forestDark: '#1b2620',
  gold: '#b8923f',
  goldSoft: '#d8b876',
  ink: '#332b22',
  muted: '#6b6154',
  line: '#e2d7c0',
  red: '#a24b3f',
} as const;
const serif = "Georgia, 'Times New Roman', serif";
const handwritten = "'Segoe Script', 'Bradley Hand', cursive";

export function escapeXml(value: string): string {
  const entities: Record<string, string> = { '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' };
  return value.replace(/[<>&"']/g, (character) => entities[character]);
}

export function wrapText(value: string, maxCharacters: number, maxLines = 2): string[] {
  const limit = Math.max(1, Math.floor(maxCharacters));
  const lineLimit = Math.max(1, Math.floor(maxLines));
  const words = value.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';
  for (let word of words) {
    while (word.length > limit) {
      if (current) { lines.push(current); current = ''; }
      lines.push(word.slice(0, limit));
      word = word.slice(limit);
    }
    if (!word) continue;
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= limit) current = candidate;
    else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  if (lines.length <= lineLimit) return lines;
  const kept = lines.slice(0, lineLimit);
  kept[kept.length - 1] = `${kept[kept.length - 1].slice(0, Math.max(1, limit - 1))}…`;
  return kept;
}

interface SvgTextOptions {
  x: number;
  y: number;
  maxCharacters: number;
  maxLines?: number;
  fontSize?: number;
  lineHeight?: number;
  fill?: string;
  weight?: number;
  family?: string;
  anchor?: 'start' | 'middle' | 'end';
  italic?: boolean;
  letterSpacing?: number;
}

export function svgText(value: string, options: SvgTextOptions): string {
  const fontSize = options.fontSize ?? 28;
  const lines = wrapText(value, options.maxCharacters, options.maxLines ?? 2);
  const family = options.family ?? serif;
  return `<text x="${options.x}" y="${options.y}" fill="${options.fill ?? palette.ink}" font-size="${fontSize}" font-family="${escapeXml(family)}" font-weight="${options.weight ?? 400}" text-anchor="${options.anchor ?? 'start'}"${options.italic ? ' font-style="italic"' : ''}${options.letterSpacing ? ` letter-spacing="${options.letterSpacing}"` : ''}>${lines.map((line, index) => `<tspan x="${options.x}" dy="${index === 0 ? 0 : options.lineHeight ?? fontSize * 1.2}">${escapeXml(line)}</tspan>`).join('')}</text>`;
}

export async function localCoverData(book: BookEntry): Promise<string | null> {
  const cover = book.data.cover;
  if (!cover?.startsWith('/') || cover.startsWith('//')) return null;
  try {
    const relative = decodeURIComponent(cover).replace(/^\/+/, '');
    const candidate = path.resolve(publicRoot, relative);
    if (!candidate.startsWith(`${publicRoot}${path.sep}`)) return null;
    const extension = path.extname(candidate).toLowerCase();
    const mimeByExtension: Record<string, string> = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp' };
    const mime = mimeByExtension[extension];
    if (!mime) return null;
    const data = await readFile(candidate);
    return `data:${mime};base64,${data.toString('base64')}`;
  } catch {
    return null;
  }
}

async function coverSvg(book: BookEntry, x: number, y: number, width: number, height: number, id: string): Promise<string> {
  const data = await localCoverData(book);
  const radius = 14;
  const image = data
    ? `<image x="${x}" y="${y}" width="${width}" height="${height}" href="${data}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`
    : `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="${legacyCoverColor(book.data.title)}"/>${svgText(book.data.title, { x: x + width / 2, y: y + height / 2, maxCharacters: 18, maxLines: 4, fontSize: 28, fill: palette.paper, anchor: 'middle', weight: 700 })}`;
  return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}"/></clipPath></defs>${image}<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="none" stroke="${palette.goldSoft}" stroke-width="3"/>`;
}

function demoBadge(width: number, demo: boolean): string {
  if (!demo) return '';
  return `<rect x="${width - 190}" y="44" width="150" height="44" rx="7" fill="${palette.red}"/>${svgText('DÉMO', { x: width - 115, y: 73, maxCharacters: 8, maxLines: 1, fontSize: 21, fill: '#ffffff', anchor: 'middle', weight: 700, letterSpacing: 2 })}`;
}

function watermark(siteHost: string, width: number, height: number, dark = false): string {
  const color = dark ? palette.goldSoft : palette.muted;
  return `<path d="M50 ${height - 80} H${width - 50}" stroke="${palette.gold}" stroke-width="1" opacity=".55"/>${svgText(siteHost, { x: 50, y: height - 42, maxCharacters: 48, maxLines: 1, fontSize: 22, fill: color })}${svgText('@cahierlecture', { x: width - 50, y: height - 42, maxCharacters: 24, maxLines: 1, fontSize: 22, fill: color, anchor: 'end', weight: 700 })}`;
}

function svgDocument(options: {
  width: number;
  height: number;
  body: string;
  siteHost: string;
  demo: boolean;
  dark?: boolean;
}): string {
  const { width, height, body, siteHost, demo, dark = false } = options;
  const background = dark ? palette.forestDark : palette.paper;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs><pattern id="grain" width="80" height="80" patternUnits="userSpaceOnUse"><circle cx="8" cy="12" r="1.2" fill="${dark ? palette.goldSoft : palette.muted}" opacity=".10"/><circle cx="52" cy="46" r=".8" fill="${dark ? palette.goldSoft : palette.muted}" opacity=".08"/><path d="M0 79 H80" stroke="${palette.gold}" opacity=".035"/></pattern></defs><rect width="${width}" height="${height}" fill="${background}"/><rect width="${width}" height="${height}" fill="url(#grain)"/><rect x="24" y="24" width="${width - 48}" height="${height - 48}" rx="18" fill="none" stroke="${palette.gold}" stroke-width="2"/>${body}${demoBadge(width, demo)}${watermark(siteHost, width, height, dark)}</svg>`;
}

interface BookSocialOptions {
  book: BookEntry;
  author?: AuthorEntry;
  review?: ReviewEntry;
  format: SocialFormat;
  siteHost: string;
  eyebrow?: string;
  forceDemo?: boolean;
}

export async function createBookSocialSvg(options: BookSocialOptions): Promise<string> {
  const { book, author, review, format, siteHost, forceDemo = false } = options;
  const title = review?.data.title || book.data.title;
  const authorName = author?.data.name ?? '';
  const eyebrow = options.eyebrow ?? (review ? 'AVIS DE LECTURE' : 'FICHE LECTURE');
  const demo = forceDemo || Boolean(book.data.demo || review?.data.demo);
  if (format === 'square') {
    const body = [
      svgText(siteConfig.name, { x: 64, y: 96, maxCharacters: 30, maxLines: 1, fontSize: 42, fill: palette.forest, family: handwritten, weight: 700 }),
      svgText(eyebrow, { x: 480, y: 184, maxCharacters: 34, maxLines: 2, fontSize: 20, fill: palette.gold, weight: 700, letterSpacing: 2 }),
      await coverSvg(book, 64, 220, 350, 525, 'book-cover'),
      svgText(title, { x: 480, y: 254, maxCharacters: 24, maxLines: 4, fontSize: 52, lineHeight: 62, fill: palette.forestDark, weight: 700 }),
      svgText(authorName, { x: 480, y: 522, maxCharacters: 30, maxLines: 2, fontSize: 28, fill: palette.muted, italic: true }),
      svgText(book.data.genres.join(' · '), { x: 480, y: 604, maxCharacters: 34, maxLines: 2, fontSize: 23, fill: palette.gold, weight: 700 }),
      svgText(review ? 'Chronique de Marine' : 'À découvrir dans le cahier', { x: 480, y: 684, maxCharacters: 32, maxLines: 2, fontSize: 24, fill: palette.muted }),
      `<rect x="64" y="810" width="952" height="140" rx="14" fill="${palette.paperLight}" stroke="${palette.line}"/>`,
      svgText('Polars · thrillers · romans contemporains', { x: 540, y: 866, maxCharacters: 52, maxLines: 1, fontSize: 26, fill: palette.forest, anchor: 'middle', weight: 700 }),
      svgText('Des avis de lectrice, tout au même endroit.', { x: 540, y: 912, maxCharacters: 52, maxLines: 1, fontSize: 23, fill: palette.muted, anchor: 'middle' }),
    ].join('');
    return svgDocument({ width: 1080, height: 1080, body, siteHost, demo });
  }

  const body = [
    svgText(siteConfig.name, { x: 540, y: 104, maxCharacters: 30, maxLines: 1, fontSize: 48, fill: palette.forest, family: handwritten, weight: 700, anchor: 'middle' }),
    svgText(eyebrow, { x: 540, y: 176, maxCharacters: 38, maxLines: 2, fontSize: 22, fill: palette.gold, weight: 700, anchor: 'middle', letterSpacing: 2 }),
    await coverSvg(book, 290, 230, 500, 750, 'book-cover'),
    svgText(title, { x: 540, y: 1080, maxCharacters: 28, maxLines: 3, fontSize: 58, lineHeight: 68, fill: palette.forestDark, weight: 700, anchor: 'middle' }),
    svgText(authorName, { x: 540, y: 1310, maxCharacters: 34, maxLines: 2, fontSize: 32, fill: palette.muted, italic: true, anchor: 'middle' }),
    svgText(book.data.genres.join(' · '), { x: 540, y: 1400, maxCharacters: 40, maxLines: 2, fontSize: 26, fill: palette.gold, weight: 700, anchor: 'middle' }),
    `<rect x="80" y="1480" width="920" height="240" rx="18" fill="${palette.paperLight}" stroke="${palette.line}"/>`,
    svgText('Enregistre cette image ou partage-la', { x: 540, y: 1550, maxCharacters: 44, maxLines: 1, fontSize: 30, fill: palette.ink, anchor: 'middle' }),
    svgText('sur Instagram en identifiant', { x: 540, y: 1605, maxCharacters: 44, maxLines: 1, fontSize: 30, fill: palette.ink, anchor: 'middle' }),
    svgText('@cahierlecture', { x: 540, y: 1670, maxCharacters: 24, maxLines: 1, fontSize: 34, fill: palette.gold, anchor: 'middle', weight: 700 }),
  ].join('');
  return svgDocument({ width: 1080, height: 1920, body, siteHost, demo });
}

export async function createBadgeSocialSvg(options: Omit<BookSocialOptions, 'format' | 'review' | 'eyebrow'>): Promise<string> {
  const { book, author, siteHost } = options;
  const body = [
    svgText(siteConfig.name, { x: 540, y: 104, maxCharacters: 30, maxLines: 1, fontSize: 44, fill: palette.goldSoft, family: handwritten, weight: 700, anchor: 'middle' }),
    await coverSvg(book, 390, 170, 300, 450, 'badge-cover'),
    svgText(book.data.featured ? 'CHRONIQUE & COUP DE CŒUR' : 'CHRONIQUE DE LECTURE', { x: 540, y: 710, maxCharacters: 32, maxLines: 2, fontSize: 34, lineHeight: 44, fill: palette.goldSoft, weight: 700, anchor: 'middle', letterSpacing: 1 }),
    svgText(`sur ${siteConfig.name}`, { x: 540, y: 830, maxCharacters: 34, maxLines: 1, fontSize: 42, fill: palette.paper, anchor: 'middle', weight: 700 }),
    svgText(book.data.title, { x: 540, y: 900, maxCharacters: 36, maxLines: 2, fontSize: 28, lineHeight: 36, fill: palette.paper, anchor: 'middle' }),
    svgText(author?.data.name ?? '', { x: 540, y: 970, maxCharacters: 38, maxLines: 1, fontSize: 23, fill: palette.goldSoft, anchor: 'middle', italic: true }),
  ].join('');
  return svgDocument({ width: 1080, height: 1080, body, siteHost, demo: Boolean(book.data.demo), dark: true });
}

interface EditorialSocialOptions {
  subject: EditorialSocialSubject;
  format: SocialFormat;
  siteHost: string;
  books: BookEntry[];
  reviews: ReviewEntry[];
  authorsById: Map<string, AuthorEntry>;
  booksById: Map<string, BookEntry>;
}

async function createDuoSocialSvg(options: EditorialSocialOptions): Promise<string> {
  const { format, siteHost, books } = options;
  const duo = selectDuoBooks(books);
  const demo = !siteConfig.editorialValidated;
  if (format === 'square') {
    const body = [
      svgText(siteConfig.name, { x: 64, y: 96, maxCharacters: 30, maxLines: 1, fontSize: 42, fill: palette.forest, family: handwritten, weight: 700 }),
      svgText('Le duo Polar & Contemporain du mois', { x: 64, y: 182, maxCharacters: 34, maxLines: 2, fontSize: 50, lineHeight: 58, fill: palette.forestDark, weight: 700 }),
      duo[0] ? await coverSvg(duo[0], 130, 330, 340, 510, 'duo-cover-a') : '',
      duo[1] ? await coverSvg(duo[1], 610, 330, 340, 510, 'duo-cover-b') : '',
      svgText('&', { x: 540, y: 620, maxCharacters: 2, maxLines: 1, fontSize: 76, fill: palette.gold, family: handwritten, weight: 700, anchor: 'middle' }),
      duo[0] ? svgText(duo[0].data.title, { x: 300, y: 900, maxCharacters: 22, maxLines: 2, fontSize: 25, lineHeight: 32, fill: palette.forestDark, anchor: 'middle', weight: 700 }) : '',
      duo[1] ? svgText(duo[1].data.title, { x: 780, y: 900, maxCharacters: 22, maxLines: 2, fontSize: 25, lineHeight: 32, fill: palette.forestDark, anchor: 'middle', weight: 700 }) : '',
      svgText(siteConfig.editorialValidated ? 'Association éditoriale validée par Marine.' : 'Association à documenter — prévisualisation.', { x: 540, y: 970, maxCharacters: 68, maxLines: 1, fontSize: 20, fill: palette.muted, anchor: 'middle', italic: true }),
    ].join('');
    return svgDocument({ width: 1080, height: 1080, body, siteHost, demo });
  }
  const body = [
    svgText(siteConfig.name, { x: 540, y: 104, maxCharacters: 30, maxLines: 1, fontSize: 48, fill: palette.forest, family: handwritten, weight: 700, anchor: 'middle' }),
    svgText('Le duo Polar & Contemporain', { x: 540, y: 200, maxCharacters: 30, maxLines: 2, fontSize: 56, lineHeight: 66, fill: palette.forestDark, weight: 700, anchor: 'middle' }),
    duo[0] ? await coverSvg(duo[0], 100, 400, 400, 600, 'duo-cover-a') : '',
    duo[1] ? await coverSvg(duo[1], 580, 400, 400, 600, 'duo-cover-b') : '',
    svgText('&', { x: 540, y: 720, maxCharacters: 2, maxLines: 1, fontSize: 76, fill: palette.gold, family: handwritten, weight: 700, anchor: 'middle' }),
    duo[0] ? svgText(duo[0].data.title, { x: 300, y: 1080, maxCharacters: 24, maxLines: 2, fontSize: 28, fill: palette.forestDark, anchor: 'middle', weight: 700 }) : '',
    duo[1] ? svgText(duo[1].data.title, { x: 780, y: 1080, maxCharacters: 24, maxLines: 2, fontSize: 28, fill: palette.forestDark, anchor: 'middle', weight: 700 }) : '',
    `<rect x="80" y="1240" width="920" height="420" rx="18" fill="${palette.paperLight}" stroke="${palette.line}"/>`,
    svgText(siteConfig.editorial.duo.themeLabel, { x: 540, y: 1320, maxCharacters: 42, maxLines: 1, fontSize: 30, fill: palette.gold, anchor: 'middle', weight: 700 }),
    svgText('Le rapprochement sera rédigé et validé par Marine.', { x: 540, y: 1390, maxCharacters: 48, maxLines: 2, fontSize: 28, fill: palette.ink, anchor: 'middle' }),
    svgText('Enregistre cette image ou partage-la sur Instagram en identifiant @cahierlecture.', { x: 540, y: 1530, maxCharacters: 46, maxLines: 3, fontSize: 27, lineHeight: 38, fill: palette.muted, anchor: 'middle' }),
  ].join('');
  return svgDocument({ width: 1080, height: 1920, body, siteHost, demo });
}

async function createRitualSocialSvg(options: EditorialSocialOptions): Promise<string> {
  const { format, siteHost, reviews, booksById } = options;
  const entries = reviews.slice(0, 3).map((review) => ({ review, book: booksById.get(review.data.bookId) })).filter((entry) => entry.book);
  const demo = !siteConfig.editorialValidated;
  if (format === 'square') {
    const covers = await Promise.all(entries.map(async ({ book }, index) => book ? coverSvg(book, 114 + index * 316, 380, 220, 330, `ritual-cover-${index}`) : ''));
    const titles = entries.map(({ review, book }, index) => svgText(review.data.title || book?.data.title || '', { x: 224 + index * 316, y: 760, maxCharacters: 20, maxLines: 3, fontSize: 22, lineHeight: 29, fill: palette.forestDark, anchor: 'middle', weight: 700 }));
    const body = [
      svgText(siteConfig.name, { x: 64, y: 96, maxCharacters: 30, maxLines: 1, fontSize: 42, fill: palette.forest, family: handwritten, weight: 700 }),
      svgText('Le rituel — mini-bilan mensuel', { x: 64, y: 182, maxCharacters: 32, maxLines: 2, fontSize: 52, lineHeight: 60, fill: palette.forestDark, weight: 700 }),
      svgText(siteConfig.editorial.ritual.schedule, { x: 64, y: 310, maxCharacters: 58, maxLines: 2, fontSize: 23, fill: palette.gold, weight: 700 }),
      ...covers,
      ...titles,
      `<rect x="64" y="880" width="952" height="90" rx="14" fill="${palette.paperLight}" stroke="${palette.line}"/>`,
      svgText(siteConfig.editorialValidated ? 'Mini-bilan validé par Marine.' : 'Prévisualisation — aucun bilan daté inventé.', { x: 540, y: 935, maxCharacters: 58, maxLines: 1, fontSize: 23, fill: palette.muted, anchor: 'middle', italic: true }),
    ].join('');
    return svgDocument({ width: 1080, height: 1080, body, siteHost, demo });
  }
  const covers = await Promise.all(entries.map(async ({ book }, index) => book ? coverSvg(book, 100 + index * 300, 450, 280, 420, `ritual-cover-${index}`) : ''));
  const titles = entries.map(({ review, book }, index) => svgText(review.data.title || book?.data.title || '', { x: 240 + index * 300, y: 930, maxCharacters: 20, maxLines: 3, fontSize: 23, lineHeight: 30, fill: palette.forestDark, anchor: 'middle', weight: 700 }));
  const body = [
    svgText(siteConfig.name, { x: 540, y: 104, maxCharacters: 30, maxLines: 1, fontSize: 48, fill: palette.forest, family: handwritten, weight: 700, anchor: 'middle' }),
    svgText('Le rituel — mini-bilan mensuel', { x: 540, y: 200, maxCharacters: 30, maxLines: 2, fontSize: 56, lineHeight: 66, fill: palette.forestDark, weight: 700, anchor: 'middle' }),
    svgText(siteConfig.editorial.ritual.schedule, { x: 540, y: 350, maxCharacters: 48, maxLines: 2, fontSize: 25, fill: palette.gold, weight: 700, anchor: 'middle' }),
    ...covers,
    ...titles,
    `<rect x="80" y="1160" width="920" height="480" rx="18" fill="${palette.paperLight}" stroke="${palette.line}"/>`,
    svgText('Lectures · coups de cœur · envies à partager', { x: 540, y: 1250, maxCharacters: 46, maxLines: 2, fontSize: 34, fill: palette.forest, anchor: 'middle', weight: 700 }),
    svgText(siteConfig.editorialValidated ? 'Calendrier et textes validés par Marine.' : 'Calendrier et textes à valider par Marine.', { x: 540, y: 1360, maxCharacters: 46, maxLines: 2, fontSize: 29, fill: palette.ink, anchor: 'middle' }),
    svgText('Aucun bilan daté n’est inventé.', { x: 540, y: 1430, maxCharacters: 46, maxLines: 1, fontSize: 28, fill: palette.muted, anchor: 'middle', italic: true }),
    svgText('Partage-le en identifiant @cahierlecture.', { x: 540, y: 1540, maxCharacters: 44, maxLines: 2, fontSize: 28, fill: palette.gold, anchor: 'middle', weight: 700 }),
  ].join('');
  return svgDocument({ width: 1080, height: 1920, body, siteHost, demo });
}

async function createEditorialFallbackSvg(options: EditorialSocialOptions): Promise<string> {
  const { format, siteHost, subject } = options;
  const width = 1080;
  const height = format === 'square' ? 1080 : 1920;
  const body = [
    svgText(siteConfig.name, { x: width / 2, y: 120, maxCharacters: 30, maxLines: 1, fontSize: 48, fill: palette.forest, family: handwritten, weight: 700, anchor: 'middle' }),
    svgText(subject, { x: width / 2, y: height / 2 - 80, maxCharacters: 28, maxLines: 3, fontSize: 58, fill: palette.forestDark, anchor: 'middle', weight: 700 }),
    svgText('Sélection à composer dans la bibliothèque validée.', { x: width / 2, y: height / 2 + 80, maxCharacters: 42, maxLines: 3, fontSize: 30, fill: palette.muted, anchor: 'middle' }),
  ].join('');
  return svgDocument({ width, height, body, siteHost, demo: true });
}

export async function createEditorialSocialSvg(options: EditorialSocialOptions): Promise<string> {
  const { subject, format, siteHost, books, reviews, authorsById } = options;
  if (subject === 'duo') return createDuoSocialSvg(options);
  if (subject === 'rituel') return createRitualSocialSvg(options);
  const book = subject === 'carte-noire' ? selectBlackCardBooks(books)[0] : selectIndieBook(books);
  if (!book) return createEditorialFallbackSvg(options);
  return createBookSocialSvg({
    book,
    author: authorsById.get(book.data.authorId),
    review: reviews.find((review) => review.data.bookId === book.data.id),
    format,
    siteHost,
    eyebrow: subject === 'carte-noire' ? 'CARTE NOIRE · DOSSIER DE LECTURE' : 'LE MOIS DE L’INDÉ',
    forceDemo: !siteConfig.editorialValidated,
  });
}

export async function renderSocialPng(svg: string): Promise<Buffer> {
  // OPTIMISATION : réduire de moitié les dimensions de sortie (1080→540px)
  // pour diminuer fortement le poids des fichiers (~75% de réduction).
  // Les visuels restent netteté suffisante pour Instagram et les partages.
  return sharp(Buffer.from(svg, 'utf8'))
    .resize(540, null, { fit: 'inside', withoutEnlargement: true })
    .png({ compressionLevel: 9, quality: 80 })
    .toBuffer();
}
