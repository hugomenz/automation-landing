import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { LEDGER_CHECK_PAGES } from './ledger-check-pages';
import { getPageByKey } from './page.registry';
import type { PageImage } from './page.types';

const assets: Record<string, { sha256: string; width: number; height: number }> = JSON.parse(
  readFileSync(new URL('../../../scripts/ledger-check-captures.json', import.meta.url), 'utf8'),
);

describe('Supplemental ledger evidence', () => {
  it.each(['de', 'en'] as const)('links nine checks and the same 48 approved assets in %s', lang => {
    const pages = LEDGER_CHECK_PAGES.filter(page => page.lang === lang);
    expect(pages.filter(page => page.path.includes('/fava/'))).toHaveLength(5);
    expect(pages.filter(page => page.path.includes('/dolibarr/'))).toHaveLength(4);
    expect(new Set(pages.map(page => page.path)).size).toBe(9);

    const images = new Map<string, PageImage>();
    for (const page of [...pages, getPageByKey('workflow-receipt-journal-' + lang)]) {
      const overview = page.workflowOverview;
      if (!overview || !('image' in overview)) throw new Error('Missing original editor screenshot');
      const result = page.sections.find(section => section.id === 'result');
      const proof = [overview.image, ...(overview.parts ?? []), ...(result?.captures ?? [])];
      if (pages.includes(page)) {
        expect(proof).toHaveLength(page.path.includes('/fava/') ? 11 : 3);
        expect(proof.every(image => assets[image.src])).toBe(true);
        expect(result?.items?.length).toBeGreaterThan(0);
      }
      for (const image of proof) {
        if (!assets[image.src]) continue;
        images.set(image.src, image);
        expect(image.alt.trim()).toBeTruthy();
      }
    }
    expect(images.size).toBe(48);
    expect([...images.keys()].sort()).toEqual(Object.keys(assets).sort());

    for (const [path, image] of images) {
      const bytes = readFileSync(new URL('../../../public' + path, import.meta.url));
      expect(createHash('sha256').update(bytes).digest('hex')).toBe(assets[path].sha256);
      expect([image.width, image.height]).toEqual([assets[path].width, assets[path].height]);
      if (path.endsWith('.png')) {
        expect([bytes.readUInt32BE(16), bytes.readUInt32BE(20)]).toEqual([image.width, image.height]);
      }
    }
  });
});
