#!/usr/bin/env node
/**
 * Test navigateur public autonome — paquet public en lecture seule.
 *
 * Usage : node tests/public-browser.mjs
 *
 *   - Si PUBLIC_PREVIEW_URL est absente, sert lui-même dist/ sur 127.0.0.1
 *     avec un port éphémère ; sinon utilise cette URL comme base.
 *   - Lance /usr/bin/google-chrome via Playwright 1.66.1 (headless).
 *   - Ferme le navigateur et le serveur dans un bloc finally.
 *
 * Confidentialité (règle absolue) : ce script ne journalise jamais le contenu
 * des pages. Le rapport reports/public-browser-report.json ne contient que des
 * compteurs agrégés, des erreurs de sélecteurs génériques et
 * deploymentPerformed:false — jamais de titres, noms, identifiants, slugs ou
 * URLs personnelles. Les liens de fiches livre sont dérivés du DOM à
 * l'exécution et ne sont jamais écrits dans le rapport ni sur la sortie.
 *
 * Réseau : aucune requête externe n'est contactée. Toute requête hors origine
 * de base (ou vers un domaine Firebase) est comptée puis avortée. Aucun lien
 * externe n'est jamais cliqué. Aucun déploiement, aucun Firebase.
 *
 * Périmètre volontaire :
 *   - Le carnet n'a pas de route dédiée : c'est le panneau #carnet de l'accueil
 *     dans ReadingWorkspace, avec sa propre pagination de 12 pages. Le test
 *     sans JavaScript vérifie sa lisibilité sur l'accueil.
 *   - /defis est entièrement rendu côté serveur (PAL compris) : on teste la
 *     présence et la lisibilité du PAL, pas une actualisation JavaScript.
 *   - Dans /bibliotheque, l'étagère évolutive est réservée à la page 1 ; les
 *     pages paginées conservent grille et pagination. Ces pages sont hors
 *     périmètre de ce test (aucune assertion sur elles).
 */

import http from 'node:http';
import { createReadStream, existsSync } from 'node:fs';
import { chmod, mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const ROOT = path.resolve(fileURLToPath(new URL('../', import.meta.url)));
const DIST_DIR = path.join(ROOT, 'dist');
const REPORT_DIR = path.join(ROOT, 'reports');
const REPORT_PATH = path.join(REPORT_DIR, 'public-browser-report.json');
const CHROME_PATH = '/usr/bin/google-chrome';
const EXPECTED_PLAYWRIGHT_VERSION = '1.66.1';

/** Constantes produit vérifiées (dimensions de l'image de partage locale). */
const EXPECTED = {
  shelfTabs: 6,
  workspaceTabs: 6,
  workspaceKeys: ['library', 'carnet', 'avis', 'sagas', 'editors', 'stats'],
  carnetPages: 12,
  bookTabs: 4,
  bookKeys: ['apropos', 'avis', 'saga', 'asavoir'],
  mapLayers: 2,
  palBlocks: 3,
  pngWidth: 1080,
  pngHeight: 1920,
  widths: [320, 768, 1280],
};

/** Requête de recherche synthétique : ne correspond à aucun titre réel. */
const SYNTHETIC_NO_MATCH_QUERY = 'zz-synthetic-sans-correspondance-000000';

/**
 * Marqueurs génériques de modification de statut, interdits sur /decouverte
 * (mêmes familles que tests/verify_public.py). Simple liste de sélecteurs.
 */
const FORBIDDEN_STATUS_MARKERS = [
  '[data-book-form]',
  '[data-library-entry-form]',
  '[data-goal-form]',
  '[data-challenge-form]',
  '[data-bingo-form]',
  '[data-owner-panel]',
  '[data-owner-setup-form]',
  '[data-owner-unlock-form]',
  '[data-recommendation-action]',
  '[data-action="add-book"]',
  '[data-action="quick-read"]',
  '[data-action="reset-local"]',
  '[data-action="export-local"]',
  '[data-continue-action="abandon"]',
];

/** Domaines Firebase / Google APIs associés : toute requête y est interdite. */
const FIREBASE_PATTERN = /(firebase|firestore|identitytoolkit|googleapis)/i;

const MIME_TYPES = new Map(Object.entries({
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
}));

/** Compteurs agrégés : uniquement des nombres, jamais de contenu de page. */
const aggregate = {
  previewUrlUsed: 0,
  pagesVisited: 0,
  bookHrefDerived: 0,
  // Accueil — bibliothèque évolutive
  shelfTabCount: 0,
  shelfTabsVisited: 0,
  statusTabCount: 0,
  shelvesSeen: 0,
  spinesSeen: 0,
  decorsSeen: 0,
  emptyShelves: 0,
  bookLinksChecked: 0,
  gridCardsSeen: 0,
  searchesDone: 0,
  sortsDone: 0,
  viewToggles: 0,
  pageNavClicks: 0,
  // Accueil — ReadingWorkspace et carnet
  workspaceTabCount: 0,
  workspaceTabsVisited: 0,
  carnetPageCount: 0,
  carnetDotCount: 0,
  carnetPagesVisited: 0,
  carnetNavClicks: 0,
  carnetTocClicks: 0,
  carnetJournalNavClicks: 0,
  // Accueil — Reprendre ma lecture
  continueVisible: 0,
  continuePickerChanges: 0,
  pngDownloads: 0,
  pngBytes: 0,
  pngWidth: 0,
  pngHeight: 0,
  // Fiche livre
  bookTabCount: 0,
  bookTabsVisited: 0,
  bookForms: 0,
  // Statistiques
  yearOptions: 0,
  yearSelections: 0,
  // Mapmonde
  mapLayerCount: 0,
  mapLayersVisited: 0,
  // Défis (rendu serveur)
  defisEmptyStates: 0,
  defisPalBlocks: 0,
  defisPalItems: 0,
  defisForms: 0,
  // Découverte
  genreFilters: 0,
  lengthFilterOptions: 0,
  filterSubmits: 0,
  filterResets: 0,
  statusButtons: 0,
  // Responsive
  viewportChecks: 0,
  overflowViolations: 0,
  // Sans JavaScript
  noJsPages: 0,
  noJsCarnetPages: 0,
  noJsBookPanels: 0,
  noJsDefisEmptyStates: 0,
  // Réseau, stockage, erreurs (tous attendus à zéro)
  consoleErrors: 0,
  pageErrors: 0,
  failedRequests: 0,
  badResponses: 0,
  externalRequests: 0,
  firebaseRequests: 0,
  externalLinksSkipped: 0,
  storageWrites: 0,
  storageEntriesLocal: 0,
  storageEntriesSession: 0,
};

const checks = [];
const selectorErrors = [];

let baseURL = '';
let baseOrigin = '';
let server = null;

function check(name, ok, count) {
  const entry = { name, ok: Boolean(ok) };
  if (typeof count === 'number' && Number.isFinite(count)) entry.count = count;
  checks.push(entry);
}

function recordSelectorError(message) {
  // Messages génériques uniquement : sélecteurs écrits dans ce fichier et
  // libellés de pages génériques. Jamais de message d'erreur brut Playwright
  // (il contiendrait l'URL de la page, donc potentiellement un slug).
  selectorErrors.push(message);
}

async function statFile(filePath) {
  try {
    return await stat(filePath);
  } catch {
    return null;
  }
}

/** Serveur statique minimal pour dist/, sans dépendances. */
function createStaticServer(rootDir) {
  const root = path.resolve(rootDir);
  return http.createServer((req, res) => {
    void (async () => {
      try {
        const requestUrl = new URL(req.url || '/', 'http://127.0.0.1');
        let pathname;
        try {
          pathname = decodeURIComponent(requestUrl.pathname);
        } catch {
          res.writeHead(400);
          res.end();
          return;
        }
        if (pathname.includes('\0')) {
          res.writeHead(400);
          res.end();
          return;
        }
        let filePath = path.resolve(root, `.${pathname}`);
        if (filePath !== root && !filePath.startsWith(root + path.sep)) {
          res.writeHead(403);
          res.end();
          return;
        }
        let stats = await statFile(filePath);
        if (stats && stats.isDirectory()) {
          filePath = path.join(filePath, 'index.html');
          stats = await statFile(filePath);
        }
        if (!stats || !stats.isFile()) {
          // URL propre : /route -> /route/index.html
          const cleanPath = path.resolve(root, `.${pathname}`, 'index.html');
          if (cleanPath.startsWith(root + path.sep)) {
            const cleanStats = await statFile(cleanPath);
            if (cleanStats && cleanStats.isFile()) {
              filePath = cleanPath;
              stats = cleanStats;
            }
          }
        }
        if (!stats || !stats.isFile()) {
          res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('Not found');
          return;
        }
        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, {
          'Content-Type': MIME_TYPES.get(ext) || 'application/octet-stream',
          'Content-Length': stats.size,
          'Cache-Control': 'no-store',
        });
        if (req.method === 'HEAD') {
          res.end();
          return;
        }
        createReadStream(filePath).pipe(res);
      } catch {
        if (!res.headersSent) res.writeHead(500);
        res.end();
      }
    })();
  });
}

/** Lecture de l'en-tête IHDR d'un PNG : dimensions déclarées par les octets. */
function parsePngIhdr(bytes) {
  if (!bytes || bytes.length < 24) return null;
  if (bytes.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') return null;
  if (bytes.subarray(12, 16).toString('ascii') !== 'IHDR') return null;
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

/** Compteurs d'erreurs console/page/réseau pour une page. Aucun texte n'est retenu. */
function monitorPage(page) {
  page.on('console', (message) => {
    if (message.type() === 'error') aggregate.consoleErrors += 1;
  });
  page.on('pageerror', () => {
    aggregate.pageErrors += 1;
  });
  page.on('requestfailed', (request) => {
    const failure = request.failure();
    const errorText = failure ? failure.errorText : '';
    // net::ERR_ABORTED = annulation bénigne lors d'une navigation ; ignorée.
    if (errorText === 'net::ERR_ABORTED') return;
    aggregate.failedRequests += 1;
  });
  page.on('response', (response) => {
    if (response.status() >= 400) aggregate.badResponses += 1;
  });
}

/**
 * Interception réseau du contexte : toute requête hors origine de base ou vers
 * un domaine Firebase est comptée puis avortée (aucun service externe n'est
 * contacté). Instrumentation stockage + capture de blobs pour le PNG.
 */
async function watchContext(context) {
  await context.route('**/*', (route) => {
    const url = route.request().url();
    if (/^(blob|data|about|filesystem):/i.test(url)) return route.continue();
    let origin = '';
    try {
      origin = new URL(url).origin;
    } catch {
      return route.abort();
    }
    if (FIREBASE_PATTERN.test(url)) {
      aggregate.firebaseRequests += 1;
      aggregate.externalRequests += 1;
      return route.abort();
    }
    if (origin !== baseOrigin) {
      aggregate.externalRequests += 1;
      return route.abort();
    }
    return route.continue();
  });
  await context.addInitScript(() => {
    try {
      window.__pbStorageWrites = 0;
      const original = Storage.prototype.setItem;
      Storage.prototype.setItem = function (...args) {
        window.__pbStorageWrites = (window.__pbStorageWrites || 0) + 1;
        return original.apply(this, args);
      };
    } catch {
      /* instrumentation best-effort */
    }
    try {
      window.__pbBlobs = [];
      const originalCreate = URL.createObjectURL.bind(URL);
      URL.createObjectURL = (blob) => {
        try {
          window.__pbBlobs.push(blob);
        } catch {
          /* ignore */
        }
        return originalCreate(blob);
      };
    } catch {
      /* instrumentation best-effort */
    }
  });
}

/**
 * Instantané du stockage navigateur. Appelé une seule fois par chargement de
 * page pour que la somme des écritures reste exacte.
 */
async function snapshotStorage(page) {
  try {
    const snap = await page.evaluate(() => {
      let local = -1;
      let session = -1;
      try {
        local = window.localStorage.length;
      } catch {
        /* stockage indisponible */
      }
      try {
        session = window.sessionStorage.length;
      } catch {
        /* stockage indisponible */
      }
      return { local, session, writes: window.__pbStorageWrites || 0 };
    });
    if (snap.local > aggregate.storageEntriesLocal) aggregate.storageEntriesLocal = snap.local;
    if (snap.session > aggregate.storageEntriesSession) aggregate.storageEntriesSession = snap.session;
    aggregate.storageWrites += snap.writes;
  } catch {
    /* page sans exécution possible : ignoré */
  }
}

/** Navigation interne uniquement ; toute cible externe est refusée. */
async function gotoInternal(page, target) {
  const url = new URL(String(target).replace(/^\/+/, ''), `${baseURL}/`);
  if (url.origin !== baseOrigin) throw new Error('Navigation externe refusee');
  await page.goto(url.href, { waitUntil: 'load', timeout: 20000 });
  aggregate.pagesVisited += 1;
}

/**
 * Clic sur un élément : si c'est une ancre, on vérifie que sa cible reste sur
 * l'origine de base ; sinon le clic est sauté et compté. Jamais de clic externe.
 */
async function clickInternal(page, selector) {
  const locator = page.locator(selector).first();
  const href = await locator.getAttribute('href').catch(() => null);
  if (href) {
    let resolved;
    try {
      resolved = new URL(href, `${baseURL}/`);
    } catch {
      aggregate.externalLinksSkipped += 1;
      return false;
    }
    if (resolved.origin !== baseOrigin) {
      aggregate.externalLinksSkipped += 1;
      return false;
    }
  }
  await locator.click();
  return true;
}

/** Attend un sélecteur critique ; enregistre une erreur générique puis relance. */
async function requireSelector(page, selector, pageLabel) {
  try {
    await page.waitForSelector(selector, { timeout: 15000 });
  } catch (error) {
    recordSelectorError(`selecteur introuvable: ${selector} (page ${pageLabel})`);
    throw error;
  }
}

/** Exécute un scénario ; toute interruption est consignée de façon générique. */
async function runScenario(label, fn) {
  try {
    await fn();
    check(`scenario.${label}.complete`, true);
  } catch (error) {
    const errorName = error && error.name ? String(error.name) : 'Error';
    recordSelectorError(`scenario ${label} interrompu (${errorName})`);
    check(`scenario.${label}.complete`, false);
  }
}

/**
 * Capture les octets du PNG de partage : événement download Playwright d'abord,
 * puis repli sur le blob intercepté par l'init script. Aucun nom de fichier ni
 * contenu textuel n'est enregistré.
 */
async function captureSharePng(page) {
  const downloadPromise = page.waitForEvent('download', { timeout: 15000 }).catch(() => null);
  await page.locator('[data-continue-reading] [data-continue-action="share"]').first().click();
  const download = await downloadPromise;
  if (download) {
    const filePath = await download.path().catch(() => null);
    if (filePath) {
      try {
        return await readFile(filePath);
      } catch {
        /* repli sur le blob ci-dessous */
      }
    }
  }
  const base64 = await page
    .evaluate(async () => {
      const blob = (window.__pbBlobs || [])[0];
      if (!blob) return null;
      const buffer = await blob.arrayBuffer();
      const bytes = new Uint8Array(buffer);
      let binary = '';
      const chunkSize = 0x8000;
      for (let index = 0; index < bytes.length; index += chunkSize) {
        binary += String.fromCharCode.apply(null, bytes.subarray(index, index + chunkSize));
      }
      return btoa(binary);
    })
    .catch(() => null);
  if (base64) return Buffer.from(base64, 'base64');
  return null;
}

/* ------------------------------------------------------------------------- */
/* Scénarios                                                                  */
/* ------------------------------------------------------------------------- */

/**
 * Accueil : bibliothèque évolutive (6 étagères, étagères/décorations/liens de
 * fiches, recherche/tri/vue grille), Reprendre ma lecture + PNG 1080×1920,
 * onglets ReadingWorkspace, carnet (12 pages). Retourne le lien de fiche livre
 * dérivé du DOM (jamais journalisé).
 */
async function scenarioHome(page) {
  await gotoInternal(page, '/');
  await requireSelector(page, '[data-evolving-library][data-library-initialized="true"]', 'accueil');
  await requireSelector(page, '[data-reading-workspace][data-workspace-initialized="true"]', 'accueil');

  // --- Six onglets de la bibliothèque évolutive ---
  const dotCount = await page.locator('[data-evolving-library] .bookcase-dots [data-dot]').count();
  const statusTabCount = await page.locator('[data-evolving-library] .evolving-status-tabs [data-dot]').count();
  aggregate.shelfTabCount = dotCount;
  aggregate.statusTabCount = statusTabCount;
  check(
    'accueil.bibliotheque.six-etageres',
    dotCount === EXPECTED.shelfTabs && statusTabCount === EXPECTED.shelfTabs,
    dotCount,
  );

  let bookHref = null;
  let bestTab = 0;
  let bestSpines = -1;
  let allSpineHrefsInternal = true;
  for (let index = 0; index < dotCount; index += 1) {
    await page.locator(`[data-evolving-library] .bookcase-dots [data-dot="${index}"]`).first().click();
    await page.waitForFunction((i) => {
      const dot = document.querySelector(`[data-evolving-library] .bookcase-dots [data-dot="${i}"]`);
      return Boolean(dot && dot.getAttribute('aria-pressed') === 'true');
    }, index);
    const stats = await page.evaluate(() => {
      const root = document.querySelector('[data-evolving-library] [data-library-root]');
      if (!root) return null;
      const spines = Array.from(root.querySelectorAll('a.spine[data-id]'));
      return {
        shelves: root.querySelectorAll('.shelf-plank').length,
        spines: spines.length,
        decors: root.querySelectorAll('.decor').length,
        empty: root.querySelectorAll('.empty').length,
        spineHrefsInternal: spines.every((a) => (a.getAttribute('href') || '').startsWith('/livres/')),
        firstBookHref: spines.length ? spines[0].getAttribute('href') || '' : '',
      };
    });
    if (!stats) {
      recordSelectorError('racine de bibliotheque introuvable (page accueil)');
      break;
    }
    aggregate.shelfTabsVisited += 1;
    aggregate.shelvesSeen += stats.shelves;
    aggregate.spinesSeen += stats.spines;
    aggregate.decorsSeen += stats.decors;
    aggregate.emptyShelves += stats.empty;
    aggregate.bookLinksChecked += stats.spines;
    if (!stats.spineHrefsInternal) allSpineHrefsInternal = false;
    if (!bookHref && stats.firstBookHref.startsWith('/livres/')) bookHref = stats.firstBookHref;
    if (stats.spines > bestSpines) {
      bestSpines = stats.spines;
      bestTab = index;
    }
  }
  check('accueil.bibliotheque.etageres-rendues', aggregate.shelvesSeen > 0, aggregate.shelvesSeen);
  check('accueil.bibliotheque.decorations-presentes', aggregate.decorsSeen > 0, aggregate.decorsSeen);
  check(
    'accueil.bibliotheque.liens-fiches-internes',
    allSpineHrefsInternal && aggregate.bookLinksChecked > 0,
    aggregate.bookLinksChecked,
  );

  // --- Recherche (fixture synthétique sans correspondance) sur l'étagère la plus remplie ---
  await page.locator(`[data-evolving-library] .bookcase-dots [data-dot="${bestTab}"]`).first().click();
  await page.waitForFunction((i) => {
    const dot = document.querySelector(`[data-evolving-library] .bookcase-dots [data-dot="${i}"]`);
    return Boolean(dot && dot.getAttribute('aria-pressed') === 'true');
  }, bestTab);
  await page.locator('[data-evolving-library] [data-library-search]').first().fill(SYNTHETIC_NO_MATCH_QUERY);
  await page
    .waitForFunction(() => {
      const root = document.querySelector('[data-evolving-library] [data-library-root]');
      return Boolean(root && root.querySelector('.empty'));
    })
    .catch(() => recordSelectorError('etat vide de recherche non rendu (page accueil)'));
  aggregate.searchesDone += 1;
  const emptyShown = await page.evaluate(() => {
    const root = document.querySelector('[data-evolving-library] [data-library-root]');
    return Boolean(root && root.querySelector('.empty'));
  });
  check('accueil.bibliotheque.recherche-etat-vide', emptyShown);
  await page.locator('[data-evolving-library] [data-library-search]').first().fill('');
  await page
    .waitForFunction(() => {
      const root = document.querySelector('[data-evolving-library] [data-library-root]');
      return Boolean(
        root && (root.querySelector('a.spine[data-id]') || root.querySelector('.evolving-grid-card') || root.querySelector('.empty')),
      );
    })
    .catch(() => recordSelectorError('retour apres recherche non rendu (page accueil)'));

  // --- Tri ---
  for (const sortValue of ['alpha', 'added', 'rating', 'default']) {
    await page.locator('[data-evolving-library] [data-library-sort]').first().selectOption(sortValue);
    aggregate.sortsDone += 1;
  }
  const sortState = await page.evaluate(() => {
    const select = document.querySelector('[data-evolving-library] [data-library-sort]');
    const root = document.querySelector('[data-evolving-library] [data-library-root]');
    return {
      value: select ? select.value : '',
      hasContent: Boolean(root && root.childElementCount > 0),
    };
  });
  check(
    'accueil.bibliotheque.tri',
    aggregate.sortsDone === 4 && sortState.value === 'default' && sortState.hasContent,
    aggregate.sortsDone,
  );

  // --- Vue grille puis retour étagère ---
  await page.locator('[data-evolving-library] [data-action="toggle-view"]').first().click();
  await page
    .waitForFunction(() => {
      const root = document.querySelector('[data-evolving-library] [data-library-root]');
      return Boolean(root && (root.querySelector('.evolving-grid') || root.querySelector('.empty')));
    })
    .catch(() => recordSelectorError('vue grille non rendue (page accueil)'));
  aggregate.viewToggles += 1;
  const gridState = await page.evaluate(() => {
    const root = document.querySelector('[data-evolving-library] [data-library-root]');
    if (!root) return { cards: 0, linksInternal: true };
    const links = Array.from(root.querySelectorAll('.evolving-grid a[href]'));
    return {
      cards: root.querySelectorAll('.evolving-grid-card').length,
      linksInternal: links.every((a) => (a.getAttribute('href') || '').startsWith('/livres/')),
    };
  });
  aggregate.gridCardsSeen = gridState.cards;
  await page.locator('[data-evolving-library] [data-action="toggle-view"]').first().click();
  await page
    .waitForFunction(() => {
      const root = document.querySelector('[data-evolving-library] [data-library-root]');
      return Boolean(root && (root.querySelector('.shelf-plank') || root.querySelector('.empty')));
    })
    .catch(() => recordSelectorError('retour vue etagere non rendu (page accueil)'));
  aggregate.viewToggles += 1;
  check(
    'accueil.bibliotheque.vue-grille',
    aggregate.viewToggles === 2 && gridState.linksInternal,
    aggregate.viewToggles,
  );

  // --- Pagination d'étagères (si présente sur cette étagère) ---
  const nextPageButton = page.locator('[data-evolving-library] [data-action="next-page"]').first();
  if ((await nextPageButton.count()) > 0 && (await nextPageButton.isEnabled().catch(() => false))) {
    await nextPageButton.click();
    aggregate.pageNavClicks += 1;
    const prevPageButton = page.locator('[data-evolving-library] [data-action="previous-page"]').first();
    if (await prevPageButton.isEnabled().catch(() => false)) {
      await prevPageButton.click();
      aggregate.pageNavClicks += 1;
    }
  }

  // --- Reprendre ma lecture + téléchargement PNG local 1080×1920 ---
  await page
    .waitForSelector('[data-continue-reading][data-continue-initialized="true"]', { timeout: 15000 })
    .catch(() => recordSelectorError('initialisation Reprendre ma lecture absente (page accueil)'));
  const continueCard = page.locator('[data-continue-reading]').first();
  const continueVisible = await continueCard.isVisible().catch(() => false);
  aggregate.continueVisible = continueVisible ? 1 : 0;
  check('accueil.reprendre-lecture.carte-visible', continueVisible);
  if (continueVisible) {
    const info = await page.evaluate(() => {
      const card = document.querySelector('[data-continue-reading]');
      if (!card) return null;
      const title = card.querySelector('.continue-title');
      return {
        hasTitle: Boolean(title && (title.textContent || '').trim().length > 0),
        hasProgress: Boolean(card.querySelector('.progressbar')),
        hasFicheLink: Boolean(card.querySelector('a[href^="/livres/"]')),
        hasPicker: Boolean(card.querySelector('[data-continue-select]')),
        hasShare: Boolean(card.querySelector('[data-continue-action="share"]')),
        hasPalButton: Boolean(card.querySelector('[data-continue-action="next-pal"]')),
      };
    });
    if (!info) {
      recordSelectorError('carte Reprendre ma lecture introuvable (page accueil)');
    } else {
      check(
        'accueil.reprendre-lecture.contenu',
        info.hasTitle && info.hasProgress && info.hasFicheLink && info.hasShare,
      );
      if (info.hasPicker) {
        const optionCount = await page.locator('[data-continue-reading] [data-continue-select] option').count();
        if (optionCount > 1) {
          await page.locator('[data-continue-reading] [data-continue-select]').first().selectOption({ index: 1 });
          aggregate.continuePickerChanges += 1;
        }
      }
      const pngBytes = await captureSharePng(page);
      if (pngBytes) {
        aggregate.pngDownloads += 1;
        aggregate.pngBytes = pngBytes.length;
        const ihdr = parsePngIhdr(pngBytes);
        if (ihdr) {
          aggregate.pngWidth = ihdr.width;
          aggregate.pngHeight = ihdr.height;
        }
        check(
          'accueil.reprendre-lecture.png-1080x1920',
          Boolean(ihdr && ihdr.width === EXPECTED.pngWidth && ihdr.height === EXPECTED.pngHeight),
          pngBytes.length,
        );
      } else {
        recordSelectorError('telechargement PNG introuvable (page accueil)');
        check('accueil.reprendre-lecture.png-1080x1920', false, 0);
      }
      await page
        .waitForFunction(() => {
          const status = document.querySelector('[data-continue-reading] [data-continue-status]');
          return Boolean(status && (status.textContent || '').trim().length > 0);
        }, undefined, { timeout: 15000 })
        .catch(() => recordSelectorError('statut de partage non mis a jour (page accueil)'));
      const statusFilled = await page.evaluate(() => {
        const status = document.querySelector('[data-continue-reading] [data-continue-status]');
        return Boolean(status && (status.textContent || '').trim().length > 0);
      });
      check('accueil.reprendre-lecture.statut-partage', statusFilled);
    }
  }

  // --- Onglets de ReadingWorkspace ---
  const workspaceTabCount = await page.locator('[data-reading-workspace] [data-workspace-tab]').count();
  aggregate.workspaceTabCount = workspaceTabCount;
  const workspaceKeys = await page.evaluate(() =>
    Array.from(document.querySelectorAll('[data-reading-workspace] [data-workspace-tab]')).map(
      (tab) => tab.dataset.workspaceTab || '',
    ),
  );
  check(
    'accueil.workspace.six-onglets',
    workspaceTabCount === EXPECTED.workspaceTabs &&
      EXPECTED.workspaceKeys.every((key) => workspaceKeys.includes(key)),
    workspaceTabCount,
  );
  for (const key of EXPECTED.workspaceKeys) {
    if (!workspaceKeys.includes(key)) continue;
    await clickInternal(page, `[data-reading-workspace] [data-workspace-tab="${key}"]`);
    await page
      .waitForFunction((k) => {
        const panels = Array.from(document.querySelectorAll('[data-reading-workspace] [data-workspace-panel]'));
        const target = panels.find((panel) => panel.dataset.workspacePanel === k);
        return Boolean(target && !target.hidden && panels.every((panel) => panel === target || panel.hidden));
      }, key)
      .catch(() => recordSelectorError(`activation onglet workspace ${key} non confirmee (page accueil)`));
    aggregate.workspaceTabsVisited += 1;
  }
  check('accueil.workspace.activation-onglets', aggregate.workspaceTabsVisited === EXPECTED.workspaceTabs, aggregate.workspaceTabsVisited);

  // --- Carnet : panneau #carnet de l'accueil, pagination de 12 pages ---
  await clickInternal(page, '[data-reading-workspace] [data-workspace-tab="carnet"]');
  await page
    .waitForFunction(() => {
      const panel = document.querySelector('[data-reading-workspace] [data-workspace-panel="carnet"]');
      return Boolean(panel && !panel.hidden);
    })
    .catch(() => recordSelectorError('panneau carnet non actif (page accueil)'));
  await requireSelector(page, '[data-carnet-panel][data-carnet-initialized="true"]', 'accueil');
  const carnetPageCount = await page.locator('[data-carnet-panel] [data-carnet-page]').count();
  const carnetDotCount = await page.locator('[data-carnet-panel] [data-carnet-dot]').count();
  aggregate.carnetPageCount = carnetPageCount;
  aggregate.carnetDotCount = carnetDotCount;
  check(
    'accueil.carnet.douze-pages',
    carnetPageCount === EXPECTED.carnetPages && carnetDotCount === EXPECTED.carnetPages,
    carnetPageCount,
  );
  for (let pageNumber = 1; pageNumber <= carnetPageCount; pageNumber += 1) {
    await page.locator(`[data-carnet-panel] [data-carnet-dot="${pageNumber}"]`).first().click();
    await page
      .waitForFunction((n) => {
        const el = document.querySelector(`[data-carnet-panel] [data-carnet-page="${n}"]`);
        return Boolean(el && el.classList.contains('is-active'));
      }, pageNumber)
      .catch(() => recordSelectorError(`page carnet ${pageNumber} non activee (page accueil)`));
    aggregate.carnetPagesVisited += 1;
  }
  // Précédent / suivant, et bouton suivant désactivé en page 12.
  await page.locator('[data-carnet-panel] [data-carnet-dot="1"]').first().click();
  await page.locator('[data-carnet-panel] [data-carnet-next]').first().click();
  await page
    .waitForFunction(() => {
      const el = document.querySelector('[data-carnet-panel] [data-carnet-page="2"]');
      return Boolean(el && el.classList.contains('is-active'));
    })
    .catch(() => recordSelectorError('navigation carnet suivant non confirmee (page accueil)'));
  aggregate.carnetNavClicks += 1;
  await page.locator('[data-carnet-panel] [data-carnet-prev]').first().click();
  await page
    .waitForFunction(() => {
      const el = document.querySelector('[data-carnet-panel] [data-carnet-page="1"]');
      return Boolean(el && el.classList.contains('is-active'));
    })
    .catch(() => recordSelectorError('navigation carnet precedent non confirmee (page accueil)'));
  aggregate.carnetNavClicks += 1;
  await page.locator(`[data-carnet-panel] [data-carnet-dot="${EXPECTED.carnetPages}"]`).first().click();
  await page
    .waitForFunction((n) => {
      const el = document.querySelector(`[data-carnet-panel] [data-carnet-page="${n}"]`);
      return Boolean(el && el.classList.contains('is-active'));
    }, EXPECTED.carnetPages)
    .catch(() => recordSelectorError('derniere page carnet non activee (page accueil)'));
  const nextDisabledAtEnd = await page.locator('[data-carnet-panel] [data-carnet-next]').first().isDisabled().catch(() => false);
  check(
    'accueil.carnet.pagination',
    aggregate.carnetPagesVisited === EXPECTED.carnetPages && aggregate.carnetNavClicks >= 2 && nextDisabledAtEnd,
    aggregate.carnetPagesVisited,
  );
  // Sommaire (TOC).
  await page.locator('[data-carnet-panel] [data-carnet-label]').first().click();
  await page
    .waitForFunction(() => {
      const toc = document.querySelector('[data-carnet-panel] [data-carnet-toc]');
      return Boolean(toc && !toc.hidden);
    })
    .catch(() => recordSelectorError('sommaire carnet non ouvert (page accueil)'));
  await page.locator('[data-carnet-panel] [data-carnet-toc-page="5"]').first().click();
  await page
    .waitForFunction(() => {
      const el = document.querySelector('[data-carnet-panel] [data-carnet-page="5"]');
      return Boolean(el && el.classList.contains('is-active'));
    })
    .catch(() => recordSelectorError('sommaire carnet non applique (page accueil)'));
  aggregate.carnetTocClicks += 1;
  check('accueil.carnet.sommaire', aggregate.carnetTocClicks === 1);
  // Pagination du journal (page 8 du carnet), si plusieurs pages d'entrées.
  await page.locator('[data-carnet-panel] [data-carnet-dot="8"]').first().click();
  await page
    .waitForFunction(() => {
      const el = document.querySelector('[data-carnet-panel] [data-carnet-page="8"]');
      return Boolean(el && el.classList.contains('is-active'));
    })
    .catch(() => recordSelectorError('page journal carnet non activee (page accueil)'));
  const journalNext = page.locator('[data-carnet-panel] [data-carnet-journal-next]').first();
  if ((await journalNext.count()) > 0 && (await journalNext.isEnabled().catch(() => false))) {
    await journalNext.click();
    aggregate.carnetJournalNavClicks += 1;
    await page
      .waitForFunction(() => {
        const label = document.querySelector('[data-carnet-panel] [data-carnet-journal-label]');
        return Boolean(label && /Page 2 \//.test(label.textContent || ''));
      })
      .catch(() => recordSelectorError('pagination du journal non confirmee (page accueil)'));
  }

  await snapshotStorage(page);
  return bookHref;
}

/** Fiche livre dérivée d'un lien du DOM : quatre onglets, sans formulaire. */
async function scenarioBook(page, bookHref) {
  if (!/^\/livres\/[^/?#]+$/.test(bookHref)) {
    recordSelectorError('lien de fiche invalide derive du DOM');
    check('fiche.lien-derive-du-dom', false, 0);
    return;
  }
  await gotoInternal(page, bookHref);
  await requireSelector(page, '[data-book-reading-panel][data-book-sheet-initialized="true"]', 'fiche');
  const tablistVisible = await page.locator('[data-book-tabs]').first().isVisible().catch(() => false);
  const tabKeys = await page.evaluate(() =>
    Array.from(document.querySelectorAll('[data-book-reading-panel] [data-book-tab]')).map(
      (tab) => tab.dataset.bookTab || '',
    ),
  );
  aggregate.bookTabCount = tabKeys.length;
  check(
    'fiche.quatre-onglets',
    tablistVisible &&
      tabKeys.length === EXPECTED.bookTabs &&
      EXPECTED.bookKeys.every((key) => tabKeys.includes(key)),
    tabKeys.length,
  );
  for (const key of EXPECTED.bookKeys) {
    if (!tabKeys.includes(key)) continue;
    await page.locator(`[data-book-reading-panel] [data-book-tab="${key}"]`).first().click();
    await page
      .waitForFunction((k) => {
        const panels = Array.from(document.querySelectorAll('[data-book-reading-panel] [data-book-panel]'));
        const target = panels.find((panel) => panel.dataset.bookPanel === k);
        return Boolean(target && !target.hidden && panels.every((panel) => panel === target || panel.hidden));
      }, key)
      .catch(() => recordSelectorError(`activation onglet fiche ${key} non confirmee (page fiche)`));
    aggregate.bookTabsVisited += 1;
  }
  check('fiche.activation-onglets', aggregate.bookTabsVisited === EXPECTED.bookTabs, aggregate.bookTabsVisited);
  const forms = await page.locator('form').count();
  aggregate.bookForms = forms;
  check('fiche.sans-formulaire', forms === 0, forms);
  await snapshotStorage(page);
}

/** Statistiques : sélecteur d'année. */
async function scenarioStatistiques(page) {
  await gotoInternal(page, '/statistiques');
  await requireSelector(page, '[data-statistics-panel][data-statistics-initialized="true"]', 'statistiques');
  const optionValues = await page
    .locator('[data-statistics-panel] [data-statistics-year]')
    .first()
    .locator('option')
    .evaluateAll((options) => options.map((option) => option.value));
  aggregate.yearOptions = optionValues.length;
  check(
    'statistiques.selecteur-annee-present',
    optionValues.includes('all') && optionValues.length >= 1,
    optionValues.length,
  );
  const years = optionValues.filter((value) => value !== 'all');
  const toTest = [...years.slice(0, 3), 'all'];
  for (const value of toTest) {
    await page.locator('[data-statistics-panel] [data-statistics-year]').first().selectOption(value);
    aggregate.yearSelections += 1;
  }
  const finalState = await page.evaluate(() => {
    const select = document.querySelector('[data-statistics-panel] [data-statistics-year]');
    const root = document.querySelector('[data-statistics-panel] [data-statistics-root]');
    return {
      value: select ? select.value : '',
      hasContent: Boolean(root && root.childElementCount > 0),
    };
  });
  check(
    'statistiques.selecteur-annee-fonctionnel',
    aggregate.yearSelections === toTest.length && finalState.value === 'all' && finalState.hasContent,
    aggregate.yearSelections,
  );
  await snapshotStorage(page);
}

/** Mapmonde : commutation des deux couches. */
async function scenarioMapmonde(page) {
  await gotoInternal(page, '/mapmonde');
  await requireSelector(page, '[data-world-map-panel][data-world-map-initialized="true"]', 'mapmonde');
  const layerCount = await page.locator('[data-world-map-panel] [data-world-map-layer]').count();
  aggregate.mapLayerCount = layerCount;
  check('mapmonde.deux-couches', layerCount === EXPECTED.mapLayers, layerCount);
  for (const layer of ['nationaliteAuteur', 'pays']) {
    await page.locator(`[data-world-map-panel] [data-world-map-layer="${layer}"]`).first().click();
    await page
      .waitForFunction((l) => {
        const current = document.querySelector('[data-world-map-panel] [data-world-map-current-layer]');
        return Boolean(current && current.getAttribute('data-world-map-current-layer') === l);
      }, layer)
      .catch(() => recordSelectorError(`couche mapmonde ${layer} non activee (page mapmonde)`));
    const svgPresent = await page.evaluate(() =>
      Boolean(document.querySelector('[data-world-map-panel] .world-map-svg')),
    );
    if (!svgPresent) recordSelectorError(`carte SVG absente pour la couche ${layer} (page mapmonde)`);
    aggregate.mapLayersVisited += 1;
  }
  check('mapmonde.commutation-couches', aggregate.mapLayersVisited === EXPECTED.mapLayers, aggregate.mapLayersVisited);
  await snapshotStorage(page);
}

/**
 * Défis : page entièrement rendue côté serveur (PAL compris, sans script
 * client). On teste la présence et la lisibilité des états vides et du PAL,
 * pas une actualisation JavaScript.
 */
async function scenarioDefis(page) {
  await gotoInternal(page, '/defis');
  await requireSelector(page, '.challenges-page', 'defis');
  const state = await page.evaluate(() => {
    const visible = (el) =>
      !el.hidden && getComputedStyle(el).display !== 'none' && getComputedStyle(el).visibility !== 'hidden';
    const empties = Array.from(document.querySelectorAll('.challenges-page .challenges-empty'));
    const pal = document.querySelector('.challenges-page [data-challenges-pal]');
    return {
      emptyStates: empties.length,
      emptiesVisible: empties.length > 0 && empties.every(visible),
      palPresent: Boolean(pal),
      palVisible: pal ? visible(pal) : false,
      palBlocks: pal ? pal.querySelectorAll('.challenges-pal-block').length : 0,
      palBuckets: pal ? pal.querySelectorAll('.challenges-buckets').length : 0,
      palItems: pal ? pal.querySelectorAll('.challenges-pal-list li').length : 0,
      palChildren: pal ? pal.childElementCount : 0,
    };
  });
  aggregate.defisEmptyStates = state.emptyStates;
  aggregate.defisPalBlocks = state.palBlocks;
  aggregate.defisPalItems = state.palItems;
  check('defis.etats-vides-visibles', state.emptyStates >= 3 && state.emptiesVisible, state.emptyStates);
  check(
    'defis.pal-present-et-lisible',
    state.palPresent &&
      state.palVisible &&
      state.palBlocks === EXPECTED.palBlocks &&
      state.palBuckets >= 1 &&
      state.palChildren > 0,
    state.palBlocks,
  );
  const forms = await page.locator('form').count();
  aggregate.defisForms = forms;
  check('defis.sans-formulaire', forms === 0, forms);
  await snapshotStorage(page);
}

/** Découverte : filtres genres/longueur, sans boutons de statut. */
async function scenarioDecouverte(page) {
  await gotoInternal(page, '/decouverte');
  await requireSelector(page, '[data-discover-recommendations][data-initialized="true"]', 'decouverte');
  const genreCount = await page.locator('[data-discover-recommendations] input[name="genres"]').count();
  const lengthOptions = await page
    .locator('[data-discover-recommendations] [data-discover-length]')
    .first()
    .locator('option')
    .count();
  aggregate.genreFilters = genreCount;
  aggregate.lengthFilterOptions = lengthOptions;
  check('decouverte.filtres-presents', genreCount > 0 && lengthOptions >= 2, genreCount);

  const statusButtons = await page.evaluate((markers) => {
    return document.querySelectorAll(markers.join(',')).length;
  }, FORBIDDEN_STATUS_MARKERS);
  aggregate.statusButtons = statusButtons;
  check('decouverte.sans-boutons-de-statut', statusButtons === 0, statusButtons);

  // Application des filtres (première case genre + longueur courte), puis réinitialisation.
  await page.locator('[data-discover-recommendations] input[name="genres"]').first().check();
  await page.locator('[data-discover-recommendations] [data-discover-length]').first().selectOption('court');
  await page.locator('[data-discover-recommendations] [data-discover-form] button[type="submit"]').first().click();
  await page
    .waitForFunction(() => {
      const status = document.querySelector('[data-discover-recommendations] [data-discover-status]');
      return Boolean(status && (status.textContent || '').trim().length > 0);
    })
    .catch(() => recordSelectorError('statut de filtrage non mis a jour (page decouverte)'));
  aggregate.filterSubmits += 1;
  const resultsRendered = await page.evaluate(() => {
    const results = document.querySelector('[data-discover-recommendations] [data-discover-results]');
    return Boolean(results && results.childElementCount > 0);
  });
  check('decouverte.filtrage-resultats-rendus', resultsRendered);
  await page.locator('[data-discover-recommendations] [data-discover-reset]').first().click();
  await page
    .waitForFunction(() => {
      const status = document.querySelector('[data-discover-recommendations] [data-discover-status]');
      const box = document.querySelector('[data-discover-recommendations] input[name="genres"]');
      return Boolean(status && (status.textContent || '').trim().length > 0 && box && !box.checked);
    })
    .catch(() => recordSelectorError('reinitialisation des filtres non confirmee (page decouverte)'));
  aggregate.filterResets += 1;
  check(
    'decouverte.filtrage-et-reinitialisation',
    aggregate.filterSubmits === 1 && aggregate.filterResets === 1 && resultsRendered,
  );
  await snapshotStorage(page);
}

/** Largeurs 320/768/1280 : aucun débordement horizontal du document. */
async function scenarioResponsive(page, bookHref) {
  const targets = [
    { label: 'accueil', path: '/' },
    { label: 'defis', path: '/defis' },
    { label: 'decouverte', path: '/decouverte' },
    { label: 'statistiques', path: '/statistiques' },
    { label: 'mapmonde', path: '/mapmonde' },
  ];
  if (bookHref) targets.splice(1, 0, { label: 'fiche', path: bookHref });
  for (const width of EXPECTED.widths) {
    await page.setViewportSize({ width, height: 900 });
    for (const target of targets) {
      await gotoInternal(page, target.path);
      await page.evaluate(() => (document.fonts ? document.fonts.ready.then(() => true) : true)).catch(() => {});
      await page.waitForTimeout(150);
      const overflow = await page.evaluate(() => {
        const doc = document.documentElement;
        const body = document.body;
        const clientWidth = doc.clientWidth;
        const scrollWidth = Math.max(doc.scrollWidth, body ? body.scrollWidth : 0);
        return { clientWidth, scrollWidth, delta: scrollWidth - clientWidth };
      });
      aggregate.viewportChecks += 1;
      const ok = overflow.delta <= 1;
      if (!ok) aggregate.overflowViolations += 1;
      check(`responsive.${target.label}.${width}`, ok, ok ? undefined : overflow.delta);
      await snapshotStorage(page);
    }
  }
  check(
    'responsive.sans-debordement-horizontal',
    aggregate.overflowViolations === 0 && aggregate.viewportChecks === EXPECTED.widths.length * targets.length,
    aggregate.viewportChecks,
  );
}

/**
 * Lisibilité sans JavaScript : accueil (carnet compris — le carnet n'a pas de
 * route dédiée, c'est le panneau #carnet de l'accueil), fiche livre et défis.
 * L'absence de route /carnet n'est pas une erreur.
 */
async function scenarioNoJs(browser, bookHref) {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 1280, height: 900 },
  });
  try {
    await watchContext(context);
    const page = await context.newPage();
    monitorPage(page);
    page.setDefaultTimeout(10000);

    // Accueil + carnet (panneau #carnet de ReadingWorkspace).
    await gotoInternal(page, '/');
    const home = await page.evaluate(() => {
      const visible = (el) =>
        !el.hidden && getComputedStyle(el).display !== 'none' && getComputedStyle(el).visibility !== 'hidden';
      const main = document.querySelector('main#main');
      const carnetPages = Array.from(document.querySelectorAll('[data-carnet-panel] [data-carnet-page]'));
      const workspacePanels = Array.from(document.querySelectorAll('[data-reading-workspace] [data-workspace-panel]'));
      return {
        mainLength: main ? (main.innerText || main.textContent || '').replace(/\s+/g, ' ').trim().length : 0,
        libraryPresent: Boolean(document.querySelector('[data-evolving-library]')),
        carnetPages: carnetPages.length,
        carnetVisible: carnetPages.length > 0 && carnetPages.every(visible),
        workspacePanels: workspacePanels.length,
        panelsVisible: workspacePanels.length > 0 && workspacePanels.every(visible),
      };
    });
    aggregate.noJsPages += 1;
    aggregate.noJsCarnetPages = home.carnetPages;
    check('sans-js.accueil.contenu-lisible', home.mainLength > 200 && home.libraryPresent, home.mainLength);
    check(
      'sans-js.accueil.carnet-douze-pages-visibles',
      home.carnetPages === EXPECTED.carnetPages && home.carnetVisible,
      home.carnetPages,
    );
    check(
      'sans-js.accueil.panneaux-workspace-visibles',
      home.workspacePanels === EXPECTED.workspaceTabs && home.panelsVisible,
      home.workspacePanels,
    );
    await snapshotStorage(page);

    // Fiche livre (lien dérivé du DOM).
    if (bookHref) {
      await gotoInternal(page, bookHref);
      const book = await page.evaluate(() => {
        const visible = (el) => !el.hidden && getComputedStyle(el).display !== 'none';
        const main = document.querySelector('main#main');
        const tablist = document.querySelector('[data-book-tabs]');
        const panels = Array.from(document.querySelectorAll('[data-book-reading-panel] [data-book-panel]'));
        return {
          mainLength: main ? (main.innerText || main.textContent || '').replace(/\s+/g, ' ').trim().length : 0,
          tablistHidden: tablist ? tablist.hidden : null,
          panels: panels.length,
          panelsVisible: panels.length > 0 && panels.every(visible),
        };
      });
      aggregate.noJsPages += 1;
      aggregate.noJsBookPanels = book.panels;
      check('sans-js.fiche.contenu-lisible', book.mainLength > 200, book.mainLength);
      check(
        'sans-js.fiche.quatre-panneaux-visibles',
        book.panels === EXPECTED.bookTabs && book.panelsVisible,
        book.panels,
      );
      check('sans-js.fiche.onglets-masques-sans-js', book.tablistHidden === true);
      await snapshotStorage(page);
    }

    // Défis (rendu serveur, PAL compris).
    await gotoInternal(page, '/defis');
    const defis = await page.evaluate(() => {
      const visible = (el) => !el.hidden && getComputedStyle(el).display !== 'none';
      const main = document.querySelector('main#main');
      const empties = Array.from(document.querySelectorAll('.challenges-page .challenges-empty'));
      const pal = document.querySelector('.challenges-page [data-challenges-pal]');
      return {
        mainLength: main ? (main.innerText || main.textContent || '').replace(/\s+/g, ' ').trim().length : 0,
        emptyStates: empties.length,
        emptiesVisible: empties.length > 0 && empties.every(visible),
        palChildren: pal ? pal.childElementCount : 0,
        palVisible: pal ? visible(pal) : false,
      };
    });
    aggregate.noJsPages += 1;
    aggregate.noJsDefisEmptyStates = defis.emptyStates;
    check('sans-js.defis.contenu-lisible', defis.mainLength > 200, defis.mainLength);
    check(
      'sans-js.defis.etats-vides-visibles',
      defis.emptyStates >= 3 && defis.emptiesVisible,
      defis.emptyStates,
    );
    check('sans-js.defis.pal-visible', defis.palChildren > 0 && defis.palVisible, defis.palChildren);
    await snapshotStorage(page);
  } finally {
    await context.close().catch(() => {});
  }
}

/* ------------------------------------------------------------------------- */
/* Programme principal                                                        */
/* ------------------------------------------------------------------------- */

async function main() {
  let browser = null;
  let fatal = null;

  try {
    // --- Environnement.outils ---
    let playwrightVersion = 'unknown';
    try {
      const pkgPath = fileURLToPath(new URL('../node_modules/playwright/package.json', import.meta.url));
      playwrightVersion = JSON.parse(await readFile(pkgPath, 'utf8')).version || 'unknown';
    } catch {
      /* version illisible : le contrôle échouera */
    }
    check('outils.playwright-1.66.1', playwrightVersion === EXPECTED_PLAYWRIGHT_VERSION);
    check('outils.chrome-executable', existsSync(CHROME_PATH));

    // --- Base URL : PUBLIC_PREVIEW_URL ou serveur local éphémère sur dist/ ---
    const previewUrl = process.env.PUBLIC_PREVIEW_URL;
    if (previewUrl) {
      let parsed;
      try {
        parsed = new URL(previewUrl);
      } catch {
        throw new Error('PUBLIC_PREVIEW_URL invalide');
      }
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        throw new Error('PUBLIC_PREVIEW_URL doit etre http(s)');
      }
      baseURL = previewUrl.replace(/\/+$/, '');
      aggregate.previewUrlUsed = 1;
    } else {
      const distPresent = existsSync(DIST_DIR);
      const homePresent = existsSync(path.join(DIST_DIR, 'index.html'));
      check('outils.dist-present', distPresent);
      check('outils.dist-accueil-present', homePresent);
      if (!distPresent || !homePresent) {
        recordSelectorError('dist absent ou incomplet : construire dist avant de lancer ce test');
        throw new Error('DistIncomplet');
      }
      server = createStaticServer(DIST_DIR);
      await new Promise((resolve, reject) => {
        server.once('error', reject);
        server.listen(0, '127.0.0.1', resolve);
      });
      const address = server.address();
      baseURL = `http://127.0.0.1:${address.port}`;
    }
    baseOrigin = new URL(baseURL).origin;

    // --- Navigateur ---
    browser = await chromium.launch({
      executablePath: CHROME_PATH,
      headless: true,
      args: ['--no-sandbox', '--disable-dev-shm-usage'],
    });
    const context = await browser.newContext({
      acceptDownloads: true,
      viewport: { width: 1280, height: 900 },
    });
    await watchContext(context);
    const page = await context.newPage();
    monitorPage(page);
    page.setDefaultTimeout(10000);

    // --- Scénarios ---
    let bookHref = null;
    await runScenario('accueil', async () => {
      bookHref = await scenarioHome(page);
    });
    aggregate.bookHrefDerived = bookHref ? 1 : 0;
    if (bookHref) {
      await runScenario('fiche', () => scenarioBook(page, bookHref));
    } else {
      recordSelectorError('aucun lien de fiche derive du DOM (page accueil)');
      check('fiche.lien-derive-du-dom', false, 0);
    }
    await runScenario('statistiques', () => scenarioStatistiques(page));
    await runScenario('mapmonde', () => scenarioMapmonde(page));
    await runScenario('defis', () => scenarioDefis(page));
    await runScenario('decouverte', () => scenarioDecouverte(page));
    await runScenario('responsive', () => scenarioResponsive(page, bookHref));
    await runScenario('sans-js', () => scenarioNoJs(browser, bookHref));

    await context.close().catch(() => {});
  } catch (error) {
    fatal = error && error.name ? String(error.name) : 'Error';
    recordSelectorError(`execution interruptee (${fatal})`);
  } finally {
    // Tout est fermé quoi qu'il arrive.
    if (browser) await browser.close().catch(() => {});
    if (server) await new Promise((resolve) => server.close(() => resolve()));
  }

  check('execution.complete', !fatal);

  // --- Exigences transverses : zéro stockage, zéro erreur, zéro réseau externe/Firebase ---
  check(
    'securite.aucune-erreur-console-ou-page',
    aggregate.consoleErrors === 0 && aggregate.pageErrors === 0,
    aggregate.consoleErrors + aggregate.pageErrors,
  );
  check(
    'securite.aucune-requete-http-echouee',
    aggregate.failedRequests === 0 && aggregate.badResponses === 0,
    aggregate.failedRequests + aggregate.badResponses,
  );
  check('securite.aucune-requete-externe', aggregate.externalRequests === 0, aggregate.externalRequests);
  check('securite.aucune-requete-firebase', aggregate.firebaseRequests === 0, aggregate.firebaseRequests);
  check(
    'securite.aucun-stockage-navigateur',
    aggregate.storageWrites === 0 &&
      aggregate.storageEntriesLocal === 0 &&
      aggregate.storageEntriesSession === 0,
    aggregate.storageWrites + aggregate.storageEntriesLocal + aggregate.storageEntriesSession,
  );
  check('securite.aucun-clic-externe', aggregate.externalLinksSkipped === 0, aggregate.externalLinksSkipped);

  // --- Rapport : compteurs agrégés + erreurs de sélecteurs génériques uniquement ---
  const errors = checks.filter((entry) => !entry.ok).map((entry) => entry.name);
  const report = {
    ok: errors.length === 0,
    aggregate,
    checks,
    selectorErrors,
    errors,
    deploymentPerformed: false,
  };
  await mkdir(REPORT_DIR, { recursive: true });
  await writeFile(REPORT_PATH, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
  await chmod(REPORT_PATH, 0o600);

  // Sortie console : uniquement des compteurs et des noms de contrôles génériques.
  process.stdout.write(`${JSON.stringify({ ok: report.ok, errors, aggregate })}\n`);
  process.exitCode = report.ok ? 0 : 1;
}

main().catch((error) => {
  // Dernier filet : ne jamais laisser une rejection silencieuse.
  const errorName = error && error.name ? String(error.name) : 'Error';
  process.stderr.write(`echec irrecuperable (${errorName})\n`);
  process.exitCode = 1;
});
