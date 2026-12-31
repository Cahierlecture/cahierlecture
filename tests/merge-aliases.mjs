#!/usr/bin/env node
/* Vérification navigateur ciblée des six fusions validées.
 * Uniquement dist/ et 127.0.0.1 : aucun déploiement, aucun service externe.
 * Le rapport ne contient que des compteurs, jamais de slug ou d'identifiant.
 */
import http from 'node:http';
import { createReadStream } from 'node:fs';
import { chmod, mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import { chromium } from 'playwright';

const ROOT = path.resolve(fileURLToPath(new URL('../', import.meta.url)));
const DIST = path.join(ROOT, 'dist');
const REPORT = path.join(ROOT, 'reports', 'merge-alias-browser-report.json');
const CHROME = '/usr/bin/google-chrome';
const MIME = new Map(Object.entries({
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
}));

async function aliasRows() {
  const directory = path.join(ROOT, 'src', 'content', 'books');
  const names = (await readdir(directory)).filter((name) => name.endsWith('.md'));
  const rows = [];
  for (const name of names) {
    const data = matter(await readFile(path.join(directory, name), 'utf8')).data;
    for (const alias of data.aliases || []) {
      for (const mergedId of data.mergedIds || []) {
        rows.push({ alias, mergedId, target: data.slug });
      }
    }
  }
  if (rows.length !== 6) throw new Error('AliasCount');
  return rows;
}

function staticServer() {
  return http.createServer((req, res) => {
    void (async () => {
      try {
        const pathname = decodeURIComponent(new URL(req.url || '/', 'http://127.0.0.1').pathname);
        if (pathname.includes('\0')) { res.writeHead(400); res.end(); return; }
        let file = path.resolve(DIST, `.${pathname}`);
        if (file !== DIST && !file.startsWith(`${DIST}${path.sep}`)) { res.writeHead(403); res.end(); return; }
        let info = await stat(file).catch(() => null);
        if (info?.isDirectory()) {
          file = path.join(file, 'index.html');
          info = await stat(file).catch(() => null);
        }
        if (!info?.isFile() && !path.extname(file)) {
          file = path.join(file, 'index.html');
          info = await stat(file).catch(() => null);
        }
        if (!info?.isFile()) { res.writeHead(404); res.end(); return; }
        res.writeHead(200, {
          'Content-Type': MIME.get(path.extname(file).toLowerCase()) || 'application/octet-stream',
          'Content-Length': info.size,
          'Cache-Control': 'no-store',
        });
        if (req.method === 'HEAD') res.end();
        else createReadStream(file).pipe(res);
      } catch {
        if (!res.headersSent) res.writeHead(500);
        res.end();
      }
    })();
  });
}

function pngSize(bytes) {
  if (bytes.length < 24 || bytes.subarray(1, 4).toString() !== 'PNG') return null;
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

async function main() {
  const rows = await aliasRows();
  const previewUrl = process.env.PUBLIC_PREVIEW_URL;
  const aggregate = {
    previewUrlUsed: previewUrl ? 1 : 0,
    aliasRows: rows.length, bookRedirects: 0, socialImages: 0, fragmentRedirects: 0,
    consoleErrors: 0, pageErrors: 0, failedRequests: 0, badResponses: 0, externalRequests: 0,
  };
  const checks = [];
  const check = (name, ok, count) => checks.push({ name, ok: Boolean(ok), ...(Number.isFinite(count) ? { count } : {}) });
  let server;
  let browser;
  let fatal = false;
  try {
    let base = '';
    if (previewUrl) {
      const parsed = new URL(previewUrl);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') throw new Error('PreviewProtocol');
      base = previewUrl.replace(/\/+$/, '');
    } else {
      server = staticServer();
      await new Promise((resolve, reject) => {
        server.once('error', reject);
        server.listen(0, '127.0.0.1', resolve);
      });
      const address = server.address();
      base = `http://127.0.0.1:${address.port}`;
    }
    const origin = new URL(base).origin;
    browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    await context.route('**/*', (route) => {
      const url = route.request().url();
      if (/^(blob|data|about):/i.test(url)) return route.continue();
      try {
        if (new URL(url).origin !== origin) {
          aggregate.externalRequests += 1;
          return route.abort();
        }
      } catch {
        aggregate.externalRequests += 1;
        return route.abort();
      }
      return route.continue();
    });
    const page = await context.newPage();
    page.setDefaultTimeout(10000);
    page.on('console', (message) => { if (message.type() === 'error') aggregate.consoleErrors += 1; });
    page.on('pageerror', () => { aggregate.pageErrors += 1; });
    page.on('requestfailed', (request) => {
      if (request.failure()?.errorText !== 'net::ERR_ABORTED') aggregate.failedRequests += 1;
    });
    page.on('response', (response) => { if (response.status() >= 400) aggregate.badResponses += 1; });

    const atTarget = (target) => (url) => url.origin === origin && url.pathname.replace(/\/+$/, '') === `/livres/${target}`;
    for (const row of rows) {
      try {
        await page.goto(`${base}/livres/${row.alias}`, { waitUntil: 'load' });
        await page.waitForURL(atTarget(row.target), { timeout: 10000 });
        aggregate.bookRedirects += 1;
      } catch { /* Le compteur agrégé ci-dessous signale l'échec sans URL. */ }

      for (const [kind, width, height] of [['square', 1080, 1080], ['story', 1080, 1920]]) {
        try {
          const response = await fetch(`${base}/social/${kind}/${row.alias}.png`);
          const bytes = Buffer.from(await response.arrayBuffer());
          const size = pngSize(bytes);
          if (response.status === 200 && size?.width === width && size?.height === height) aggregate.socialImages += 1;
        } catch { /* Compteur seulement. */ }
      }

      try {
        await page.goto(`${base}/#book-${row.mergedId}`, { waitUntil: 'load' });
        await page.waitForURL(atTarget(row.target), { timeout: 10000 });
        aggregate.fragmentRedirects += 1;
      } catch { /* Compteur seulement. */ }
    }
    await context.close().catch(() => {});
  } catch {
    fatal = true;
  } finally {
    if (browser) await browser.close().catch(() => {});
    if (server) await new Promise((resolve) => server.close(resolve));
  }

  check('six anciennes URLs de livres redirigées', aggregate.bookRedirects === 6, aggregate.bookRedirects);
  check('douze anciens visuels sociaux valides', aggregate.socialImages === 12, aggregate.socialImages);
  check('six fragments fusionnés redirigés', aggregate.fragmentRedirects === 6, aggregate.fragmentRedirects);
  check('aucune erreur navigateur ou réseau', !fatal && aggregate.consoleErrors === 0 && aggregate.pageErrors === 0 && aggregate.failedRequests === 0 && aggregate.badResponses === 0, aggregate.consoleErrors + aggregate.pageErrors + aggregate.failedRequests + aggregate.badResponses);
  check('aucune requête externe', aggregate.externalRequests === 0, aggregate.externalRequests);
  const errors = checks.filter((entry) => !entry.ok).map((entry) => entry.name);
  const report = { ok: errors.length === 0, aggregate, checks, errors, deploymentPerformed: false, firebaseExecuted: false };
  await mkdir(path.dirname(REPORT), { recursive: true });
  await writeFile(REPORT, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
  await chmod(REPORT, 0o600);
  process.stdout.write(`${JSON.stringify({ ok: report.ok, errors, aggregate })}\n`);
  process.exitCode = report.ok ? 0 : 1;
}

main().catch(() => {
  process.stderr.write('echec irrecuperable\n');
  process.exitCode = 1;
});
