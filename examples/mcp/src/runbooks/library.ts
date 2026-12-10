import { constants } from 'node:fs';
import { open, readdir, realpath } from 'node:fs/promises';
import { join } from 'node:path';
import { z } from 'zod';

const MAX_DOCUMENTS = 100;
const MAX_DOCUMENT_BYTES = 64 * 1024;
const MAX_QUOTE_CHARS = 1000;

export const searchResultSchema = z.object({
  searchedDocuments: z.number().int().nonnegative(),
  matches: z.array(z.object({
    title: z.string(),
    uri: z.string(),
    startLine: z.number().int().positive(),
    endLine: z.number().int().positive(),
    quote: z.string(),
    truncated: z.boolean(),
  })),
});

interface Document {
  title: string;
  uri: string;
  text: string;
  lines: string[];
}

function tokens(text: string): string[] {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').match(/[\p{L}\p{N}]+/gu) ?? [];
}

async function readMarkdown(path: string): Promise<string> {
  const file = await open(path, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0));
  try {
    const stat = await file.stat();
    if (!stat.isFile() || stat.size > MAX_DOCUMENT_BYTES) {
      throw new Error('Each runbook must be a regular UTF-8 Markdown file of at most 64 KiB.');
    }
    const buffer = Buffer.alloc(MAX_DOCUMENT_BYTES + 1);
    let offset = 0;
    while (offset < buffer.length) {
      const { bytesRead } = await file.read(buffer, offset, buffer.length - offset, offset);
      if (bytesRead === 0) break;
      offset += bytesRead;
    }
    if (offset > MAX_DOCUMENT_BYTES) throw new Error('A runbook exceeds 64 KiB.');
    return new TextDecoder('utf-8', { fatal: true }).decode(buffer.subarray(0, offset));
  } finally {
    await file.close();
  }
}

export async function loadLibrary(directory: string): Promise<Document[]> {
  const root = await realpath(directory);
  const documents = (await readdir(root, { withFileTypes: true }))
    .filter((entry) => entry.isFile() && /\.md$/i.test(entry.name))
    .map((entry) => entry.name)
    .sort();

  if (documents.length > MAX_DOCUMENTS) throw new Error('Use a folder with at most 100 runbooks.');

  const library: Document[] = [];
  for (const name of documents) {
    const path = join(root, name);
    if (await realpath(path) !== path) continue;
    const text = await readMarkdown(path);
    const lines = text.split(/\r\n|\n|\r/);
    const title = /^#\s+([^\r\n]+)/m.exec(text)?.[1]?.trim().slice(0, 120) || name;
    library.push({ title, uri: `runbook:///${encodeURIComponent(name)}`, text, lines });
  }
  return library;
}

export function searchLibrary(library: readonly Document[], query: string, limit: number) {
  const terms = new Set(tokens(query));
  const results = library.flatMap((document) => {
    let bestLine = -1;
    let score = 0;

    for (const [index, line] of document.lines.entries()) {
      const matchCount = [...new Set(tokens(line))].filter((word) => terms.has(word)).length;
      if (matchCount > score) {
        bestLine = index;
        score = matchCount;
      }
    }

    if (bestLine === -1) return [];
    const start = Math.max(0, bestLine - 1);
    const end = Math.min(document.lines.length, bestLine + 2);
    const quote = document.lines.slice(start, end).join('\n');
    return [{
      score,
      title: document.title,
      uri: document.uri,
      startLine: start + 1,
      endLine: end,
      quote: quote.slice(0, MAX_QUOTE_CHARS),
      truncated: quote.length > MAX_QUOTE_CHARS,
    }];
  });

  // Sort is stable, so ties retain the filename order of the library.
  results.sort((left, right) => right.score - left.score);
  return {
    searchedDocuments: library.length,
    matches: results.slice(0, limit).map(({ score: _score, ...citation }) => citation),
  };
}
