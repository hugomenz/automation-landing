import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { getPageByKey } from './page.registry';
import { workReportCard } from './work-reports';

describe('Work reports before filing', () => {
  for (const lang of ['de', 'en'] as const) {
    it(`connects the orders card, the local result and the catalogue in ${lang}`, () => {
      const card = workReportCard(lang);
      const page = getPageByKey(`workflow-work-reports-${lang}`);
      const results = page.sections.find(({ id }) => id === 'result');

      const gallery = getPageByKey(`cases-${lang}`).sections.flatMap(s => s.items ?? []);
      expect(gallery.filter(item => item.id === card.id)).toEqual([card]);
      expect(results?.intro).not.toMatch(/27\.? (?:Dezember|December) 2026/);
      expect(card.link?.href).toBe(page.path);
      expect(page.hero.h1).toBe(card.title);
      const overview = page.workflowOverview;
      expect(overview?.evidenceKind).toBe('n8n-editor');
      if (!overview || !('image' in overview)) throw new Error('Missing editor capture');
      const shots = results?.captures ?? [];
      expect(shots.map(({ src }) => src.split('/').pop())).toEqual([
        'input.png', 'check.png', 'queue.png', 'copy.png', 'versions.png', 'base.png', 'write.png', 'read.png', 'failure.png', 'corrected.png', 'seven.png', 'replay.png',
      ]);
      expect(overview.parts).toEqual([shots[1], shots[2], shots[10]]);
      expect(overview.featuredPart).toBe(1);
      expect(shots.every(({ caption }) => caption.trim())).toBe(true);
      for (const { src, alt, width, height } of [overview.image, ...shots]) {
        const png = readFileSync(new URL('../../../public' + src, import.meta.url));
        expect(alt.trim()).toBeTruthy();
        expect(png.subarray(1, 4).toString()).toBe('PNG');
        expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([width, height]);
      }
      expect(shots[1].caption).toContain('SITE_MISMATCH');
      expect(shots[3].caption).toContain('R01');
      expect(shots[9].caption).toContain('B-02');
      expect(shots.at(-1)?.caption).toContain('exactReadback');
      expect(results?.intro).toContain('2.50.7');
      expect(results?.items?.[0].body).toContain('B-11');
      expect(results?.links?.map(({ href }) => href)).toContain(getPageByKey(`cases-${lang}`).path);
    });
  }
});
