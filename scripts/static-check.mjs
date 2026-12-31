import { chmod, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import sharp from 'sharp';

const projectRoot = path.resolve(fileURLToPath(new URL('../', import.meta.url)));
const dist = path.join(projectRoot, 'dist');
const reportPath = path.join(projectRoot, 'reports', 'static-report.json');
const walk = async (directory) => {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(target));
    else if (entry.isFile()) files.push(target);
  }
  return files;
};

const files = await walk(dist);
const htmlFiles = files.filter((file) => file.endsWith('.html'));
const errorCounts = new Map();
const warnings = [];
const externalReferences = new Set();
const fail = (code) => errorCounts.set(code, (errorCounts.get(code) ?? 0) + 1);
let localReferences = 0;
let scriptCount = 0;
let inlineScriptCount = 0;
let eventAttributeCount = 0;
let activeUrlCount = 0;

const exists = async (candidate) => {
  try { await readFile(candidate); return true; } catch { return false; }
};
const localTarget = (reference) => {
  if (!reference || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#|\?)/i.test(reference)) return null;
  const pathname = decodeURIComponent(new URL(reference, 'https://local.invalid').pathname);
  let candidate = path.join(dist, pathname);
  if (pathname.endsWith('/')) candidate = path.join(candidate, 'index.html');
  else if (!path.extname(candidate) && !candidate.endsWith('.html')) candidate = path.join(candidate, 'index.html');
  if (!candidate.startsWith(`${dist}/`) && candidate !== dist) return 'outside';
  return candidate;
};

for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  if (!/<html\s+lang="fr"/i.test(html)) fail('langue html/fr absente');
  if (!html.includes('id="sidebar"') || !html.includes('id="main"')) fail('coque sidebar/main absente');

  for (const match of html.matchAll(/<(?:a|link|img|script|source|form)\b[^>]*?\s(?:href|src|action)=["']([^"']+)["'][^>]*>/gi)) {
    const reference = match[1].trim();
    if (/^https?:\/\//i.test(reference)) {
      externalReferences.add(reference);
      continue;
    }
    if (/^\/\//.test(reference)) {
      fail('référence protocolaire relative ambiguë');
      continue;
    }
    const target = localTarget(reference);
    if (!target) continue;
    localReferences += 1;
    if (target === 'outside' || !await exists(target)) fail('référence locale manquante');
  }

  for (const match of html.matchAll(/<meta\b[^>]*http-equiv=["']refresh["'][^>]*content=["']0;url=([^"']+)["'][^>]*>/gi)) {
    const target = localTarget(match[1].trim());
    localReferences += 1;
    if (!target || target === 'outside' || !await exists(target)) fail('redirection locale manquante');
  }

  for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
    scriptCount += 1;
    const attributes = match[1];
    const body = match[2].trim();
    const src = attributes.match(/\bsrc=["']([^"']+)["']/i)?.[1];
    if (body) {
      inlineScriptCount += 1;
      fail('script inline interdit');
    }
    if (!src || !src.startsWith('/')) fail('script sans source locale');
  }

  const eventAttributes = html.match(/<[^>]*\son[a-z-]+\s*=/gi) ?? [];
  eventAttributeCount += eventAttributes.length;
  if (eventAttributes.length) fail('gestionnaire d’événement inline');

  const activeUrls = html.match(/(?:href|src|action|formaction|xlink:href)\s*=\s*["']\s*(?:javascript|vbscript)\s*:|(?:href|src|action|formaction|xlink:href)\s*=\s*["']\s*data\s*:\s*text\/html/gi) ?? [];
  activeUrlCount += activeUrls.length;
  if (activeUrls.length) fail('URL active interdite');
  if (/fonts\.(?:googleapis|gstatic)\.com/i.test(html)) fail('fonte tierce Google restante');
}

const pngDimensions = async (file) => {
  const data = await readFile(file);
  if (data.subarray(1, 4).toString() !== 'PNG') throw new Error('PNG invalide');
  return { width: data.readUInt32BE(16), height: data.readUInt32BE(20) };
};

// Les couvertures migrées sont des JPEG de dimensions variables. On vérifie leur
// lisibilité et leurs dimensions, tandis que le vérificateur de migration compare
// séparément leurs octets à la source. Aucun nom de fichier personnel n’est rapporté.
const coverFiles = files.filter((file) => file.startsWith(path.join(dist, 'covers') + path.sep) && /\.(?:png|jpe?g|webp)$/i.test(file));
const coverFormats = {};
let invalidCovers = 0;
for (const image of coverFiles) {
  try {
    const metadata = await sharp(image).metadata();
    if (!metadata.width || !metadata.height || !metadata.format) invalidCovers += 1;
    else coverFormats[metadata.format] = (coverFormats[metadata.format] ?? 0) + 1;
  } catch {
    invalidCovers += 1;
  }
}
if (!coverFiles.length || invalidCovers) fail('couvertures sources illisibles ou absentes');

const ogFiles = files.filter((file) => file.startsWith(path.join(dist, 'og') + path.sep) && file.endsWith('.png'));
let invalidOg = 0;
for (const image of ogFiles) {
  try {
    const dimensions = await pngDimensions(image);
    if (dimensions.width !== 1200 || dimensions.height !== 630) invalidOg += 1;
  } catch {
    invalidOg += 1;
  }
}
if (invalidOg) fail('dimensions PNG og invalides');

const socialImages = files.filter((file) => file.startsWith(path.join(dist, 'social') + path.sep) && file.endsWith('.png'));
let invalidSocial = 0;
for (const image of socialImages) {
  const relative = path.relative(dist, image).split(path.sep).join('/');
  const expected = relative.includes('/story/') || relative.endsWith('-story.png')
    ? { width: 1080, height: 1920 }
    : { width: 1080, height: 1080 };
  try {
    const dimensions = await pngDimensions(image);
    if (dimensions.width !== expected.width || dimensions.height !== expected.height) invalidSocial += 1;
  } catch {
    invalidSocial += 1;
  }
}
if (!socialImages.length) fail('aucun visuel social généré');
if (invalidSocial) fail('dimensions PNG sociales invalides');

// Compare cinq visuels carré avec la couverture déclarée par leur fiche. Le crop
// évite la bordure arrondie et reproduit preserveAspectRatio="xMidYMid slice".
const bookFiles = (await walk(path.join(projectRoot, 'src', 'content', 'books'))).filter((file) => file.endsWith('.md'));
const books = await Promise.all(bookFiles.map(async (file) => matter(await readFile(file, 'utf8')).data));
const comparisons = books.filter((book) => typeof book.cover === 'string' && book.cover.startsWith('/') && typeof book.slug === 'string').slice(0, 5);
const differences = [];
for (const book of comparisons) {
  const social = path.join(dist, 'social', 'square', `${book.slug}.png`);
  const source = path.join(dist, decodeURIComponent(book.cover).replace(/^\/+/, ''));
  if (!source.startsWith(`${dist}/`) || !await exists(source) || !await exists(social)) {
    fail('comparaison de couverture sociale impossible');
    continue;
  }
  try {
    const [socialPixels, sourcePixels] = await Promise.all([
      sharp(social).extract({ left: 84, top: 240, width: 310, height: 465 }).toColourspace('srgb').removeAlpha().raw().toBuffer(),
      sharp(source).resize(350, 525, { fit: 'cover', position: 'centre' }).extract({ left: 20, top: 20, width: 310, height: 465 }).toColourspace('srgb').removeAlpha().raw().toBuffer(),
    ]);
    if (socialPixels.length !== sourcePixels.length || !socialPixels.length) throw new Error('Tampons incompatibles');
    let difference = 0;
    for (let index = 0; index < socialPixels.length; index += 1) difference += Math.abs(socialPixels[index] - sourcePixels[index]);
    const meanDifference = difference / socialPixels.length;
    differences.push(meanDifference);
    if (meanDifference > 25) fail('couverture intégrée différente de la source');
  } catch {
    fail('comparaison de couverture sociale impossible');
  }
}
if (comparisons.length !== 5 || differences.length !== 5) fail('cinq comparaisons de couverture sociale requises');

for (const font of ['caveat-latin.woff2', 'caveat-latin-ext.woff2']) {
  const data = await readFile(path.join(dist, 'fonts', font));
  if (data.subarray(0, 4).toString() !== 'wOF2') fail('signature WOFF2 invalide');
}
if (!await exists(path.join(dist, 'fonts', 'OFL-Caveat.txt'))) fail('licence OFL Caveat absente du build');

const siteSource = await readFile(path.join(projectRoot, 'src', 'site.ts'), 'utf8');
const demoMode = /demoMode:\s*true/.test(siteSource);
const robots = await readFile(path.join(dist, 'robots.txt'), 'utf8');
if (demoMode && !/Disallow:\s*\//i.test(robots)) fail('robots.txt démo ne bloque pas l’indexation');
if (!demoMode) {
  for (const route of ['/prive']) {
    if (!robots.includes(`Disallow: ${route}`)) fail(`robots.txt production ne protège pas ${route}`);
  }
}
const required = ['search-index.json', 'legacy-redirects.json', 'rss.xml', 'scripts/preferences.js'];
if (!demoMode) required.push('sitemap-index.xml');
for (const file of required) if (!await exists(path.join(dist, file))) fail(`Fichier généré absent : ${file}`);
const sitemapFiles = files.filter((file) => /\/sitemap[^/]*\.xml$/.test(file));
if (demoMode && sitemapFiles.length) fail('sitemap présent en mode démo');

for (const xmlFile of sitemapFiles) {
  const xml = await readFile(xmlFile, 'utf8');
  for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const pathname = new URL(match[1]).pathname.replace(/\/+$/, '') || '/';
    if (pathname.startsWith('/social/')) fail('PNG social présent dans le sitemap');
    if (/^\/bibliotheque\/(avis|maisons|sagas|coups-de-coeur|polar|ambiance-sombre)(\/page\/\d+)?$/.test(pathname)) fail('page de filtre noindex présente dans le sitemap');
    if (['/avis', '/listes', '/auto-editions'].includes(pathname) || /^\/avis\/page\/\d+$/.test(pathname)) fail('redirection présente dans le sitemap');
    if (pathname === '/prive') fail('espace privé présent dans le sitemap');
  }
}

const errors = [...errorCounts].map(([code, count]) => `${code} (${count})`);
const report = {
  htmlFiles: htmlFiles.length,
  localReferences,
  scriptCount,
  inlineScriptCount,
  eventAttributeCount,
  activeUrlCount,
  externalReferenceCount: externalReferences.size,
  images: {
    covers: { count: coverFiles.length, invalid: invalidCovers, formats: coverFormats },
    og: { count: ogFiles.length, invalid: invalidOg, expected: { width: 1200, height: 630 } },
    social: { count: socialImages.length, invalid: invalidSocial },
    coverComparisons: {
      count: differences.length,
      maxMeanDifference: differences.length ? Number(Math.max(...differences).toFixed(3)) : null,
      threshold: 25,
    },
  },
  demoMode,
  sitemapFiles: sitemapFiles.length,
  errors,
  errorCounts: Object.fromEntries(errorCounts),
  warnings,
  privacy: 'Rapport agrégé sans titres, noms, identifiants, slugs ou URLs personnels.',
};
await writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`);
await chmod(reportPath, 0o600);
console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exitCode = 1;
