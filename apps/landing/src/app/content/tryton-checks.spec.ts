import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import assets from './tryton-checks-assets.json';
import { trytonCheckCards, TRYTON_CHECK_PAGES } from './tryton-checks';

describe('Tryton draft evidence', () => {
  it('contains only the ten reviewed crops at the declared dimensions', () => {
    const dir = 'public/workflow-evidence/tryton-checks';
    expect(Object.keys(assets)).toHaveLength(10);
    expect(readdirSync(dir).sort()).toEqual(Object.keys(assets).map(name => name + '.png').sort());
    for (const [name, crop] of Object.entries(assets)) {
      const png = readFileSync(dir + '/' + name + '.png');
      expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([crop.width, crop.height]);
      expect(createHash('sha256').update(png).digest('hex')).toBe(crop.sha256);
    }
  });

  it('uses the native quantity unit and keeps the separate draft out of the gap', () => {
    expect(trytonCheckCards('de')[1].title).toBe('Reichen 54 Einheiten A5-Papier?');
    expect(trytonCheckCards('en')[1].title).toBe('Are 54 units of A5 paper enough?');
    for (const page of TRYTON_CHECK_PAGES) {
      const copy = JSON.stringify(page);
      if (copy.includes('purchase-note.png')) {
        expect(copy).toContain('35 + 32 = 67');
        for (const n of [13, 61]) expect(copy).toContain(n + (page.lang === 'de' ? ' Einheiten' : ' units'));
      }
    }
  });
});
