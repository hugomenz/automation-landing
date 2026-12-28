import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import proof from './make-batch-proof.json';
import { MAKE_BATCH_PAGES, MAKE_BATCH_PATHS, makeBatchCards } from './make-batches';

const expected = {
  'make-installation': [5, 4, 'Putzstatus klären'],
  'make-extra-cleaning': [10, 9, 'E2.1'],
  'make-drying': [7, 6, 'D5/T5'],
  'make-rental': [8, 7, 'Nutzungskonflikt'],
} as const;

describe('Make manual runs with synthetic batches', () => {
  it('keeps eight distinct captures byte for byte', () => {
    const images = Object.values(proof).flatMap(pair => [pair.canvas, pair.output]);
    expect(new Set(images.map(image => image.sha256)).size).toBe(8);
    for (const image of images) {
      const file = new URL(`../../../public${image.src}`, import.meta.url);
      expect(createHash('sha256').update(readFileSync(file)).digest('hex'), image.src).toBe(image.sha256);
    }
  });

  for (const id of Object.keys(expected) as (keyof typeof expected)[]) {
    const [inputs, lines, example] = expected[id];
    it(`pairs the original output with the same row keys in both languages for ${id}`, () => {
      const keys = (['de', 'en'] as const).map((lang, index) => {
        const card = makeBatchCards(lang).find(item => item.id === id)!;
        const path = MAKE_BATCH_PATHS[id][index];
        const page = MAKE_BATCH_PAGES.find(item => item.path === path)!;
        expect(card.link?.href).toBe(path);
        expect(card.previewResult).toBe(lang === 'de'
          ? `${inputs} Eingaben · ${lines} Prüfzeilen`
          : `${inputs} inputs · ${lines} review lines`);
        expect(page.finalCta.action.contactContext).toBe('process-automation');
        const overview = page.workflowOverview;
        if (!overview || !('image' in overview)) throw new Error('Missing Make overview');
        expect(overview.image.src).toBe(proof[id].canvas.src);
        for (const name of ['Parse JSON', 'Text aggregator', 'Set variable']) {
          expect(overview.image.alt).toContain(name);
        }
        const result = page.sections.find(section => section.id === 'result')!;
        expect(result.captures?.map(image => image.src)).toEqual([proof[id].output.src]);
        expect(result.intro).toContain(card.previewResult);
        expect(result.intro).toContain(lang === 'de' ? 'Kein Speicher zwischen Läufen' : 'No persistent state');
        const rows = result.editorialProof!;
        expect(rows).toHaveLength(lines);
        expect(rows.every(row => row.value?.trim())).toBe(true);
        if (lang === 'de') {
          expect(rows.filter(({ label, value }) => (label + value).includes(example))).toHaveLength(1);
        }
        return rows.map(row => row.label);
      });
      expect(keys[0]).toEqual(keys[1]);
      expect(new Set(keys[0]).size).toBe(lines);
    });
  }
});
