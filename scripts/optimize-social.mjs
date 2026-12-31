import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readdir, readFile, writeFile, rename, rm, chmod, mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const ROOT = path.resolve(fileURLToPath(new URL('../', import.meta.url)));
const SOCIAL = path.join(ROOT, 'dist', 'social');
const REPORT = path.join(ROOT, 'reports', 'social-optimization.json');
const requestedConcurrency = Number.parseInt(process.env.SOCIAL_OPTIMIZE_CONCURRENCY ?? '', 10);
const concurrency = Number.isFinite(requestedConcurrency)
  ? Math.max(1, Math.min(8, requestedConcurrency))
  : 4;

async function pngFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) return pngFiles(target);
    return entry.isFile() && entry.name.toLowerCase().endsWith('.png') ? [target] : [];
  }));
  return nested.flat();
}

const files = await pngFiles(SOCIAL);
let cursor = 0;
let beforeBytes = 0;
let afterBytes = 0;
let unchanged = 0;
let alreadyOptimized = 0;
let failures = 0;
let maxFileBytes = 0;

async function optimize(file) {
  try {
    const original = await readFile(file);
    // IHDR color type 3 = PNG à palette déjà optimisé. Ne jamais le quantifier
    // une seconde fois : cela dégraderait l’image sans nécessité.
    if (original.length > 26 && original[25] === 3) {
      beforeBytes += original.length;
      afterBytes += original.length;
      alreadyOptimized += 1;
      maxFileBytes = Math.max(maxFileBytes, original.length);
      return;
    }
    const optimized = await sharp(original)
      .png({ compressionLevel: 9, adaptiveFiltering: true, palette: true, quality: 100, colors: 256 })
      .toBuffer();
    beforeBytes += original.length;
    if (optimized.length < original.length) {
      const temporary = `${file}.optimizing`;
      try {
        await writeFile(temporary, optimized);
        await rename(temporary, file);
      } catch (error) {
        await rm(temporary, { force: true }).catch(() => {});
        throw error;
      }
      afterBytes += optimized.length;
      maxFileBytes = Math.max(maxFileBytes, optimized.length);
    } else {
      unchanged += 1;
      afterBytes += original.length;
      maxFileBytes = Math.max(maxFileBytes, original.length);
    }
  } catch {
    failures += 1;
  }
}

async function worker() {
  while (cursor < files.length) {
    const index = cursor;
    cursor += 1;
    await optimize(files[index]);
  }
}

await Promise.all(Array.from({ length: Math.min(concurrency, Math.max(1, files.length)) }, () => worker()));

const report = {
  ok: failures === 0 && files.length === 1292,
  aggregate: {
    files: files.length,
    expectedFiles: 1292,
    concurrency,
    beforeBytes,
    afterBytes,
    savedBytes: beforeBytes - afterBytes,
    unchanged,
    alreadyOptimized,
    failures,
    maxFileBytes,
  },
  deploymentPerformed: false,
  privacy: 'Compteurs agrégés uniquement, sans noms de fichiers ni URLs personnelles.',
};

await mkdir(path.dirname(REPORT), { recursive: true });
await writeFile(REPORT, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
await chmod(REPORT, 0o600);
process.stdout.write(`${JSON.stringify(report)}\n`);
if (!report.ok) process.exitCode = 1;
