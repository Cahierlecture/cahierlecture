import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';

export const projectRoot = fileURLToPath(new URL('../../', import.meta.url));
export const contentRoot = path.join(projectRoot, 'src', 'content');

export type CollectionName = 'authors' | 'books' | 'reviews' | 'pages';

export interface ContentFile {
  collection: CollectionName;
  filePath: string;
  entryId: string;
  data: Record<string, unknown>;
  body: string;
}

async function filesBelow(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(entries.map(async (entry) => {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) return filesBelow(target);
    return /\.(?:md|json)$/i.test(entry.name) ? [target] : [];
  }));
  return files.flat().sort();
}

export function parseContentFile(collection: CollectionName, filePath: string, source: string): ContentFile {
  const entryId = path.basename(filePath).replace(/\.(?:md|json)$/i, '');
  if (filePath.endsWith('.json')) {
    const parsed = JSON.parse(source) as Record<string, unknown>;
    if (parsed.data && typeof parsed.data === 'object' && !Array.isArray(parsed.data)) {
      return {
        collection,
        filePath,
        entryId,
        data: parsed.data as Record<string, unknown>,
        body: typeof parsed.body === 'string' ? parsed.body : '',
      };
    }
    const { body, ...data } = parsed;
    return { collection, filePath, entryId, data, body: typeof body === 'string' ? body : '' };
  }
  const parsed = matter(source);
  return { collection, filePath, entryId, data: parsed.data, body: parsed.content };
}

export async function readCollection(collection: CollectionName): Promise<ContentFile[]> {
  const directory = path.join(contentRoot, collection);
  const files = await filesBelow(directory);
  return Promise.all(files.map(async (filePath) => (
    parseContentFile(collection, filePath, await readFile(filePath, 'utf8'))
  )));
}

export function serializeMarkdown(data: Record<string, unknown>, body = ''): string {
  return matter.stringify(body.trim() ? `\n${body.trim()}\n` : '', data);
}

export async function writeNewFile(filePath: string, content: string): Promise<void> {
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, content, { encoding: 'utf8', flag: 'wx' });
}
