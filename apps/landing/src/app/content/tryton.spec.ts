import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { getPageByKey, getPageLinks } from './page.registry';

describe('Tryton file import and draft checks', () => {
  it('preserves both original screenshots of the synthetic test', () => {
    for (const [file, hash] of [
      ['tryton-drafts.jpg', '41c5399f80ee5ce185e1346e111e8a49777193f3bc46804a8a1c26e7c8893239'],
      ['tryton-readback.jpg', '33c65b3051c2ed892cc3541fbee77e4e6bbfb9fb4543f471733893b063f6865d'],
    ]) {
      const url = new URL('../../../public/workflow-evidence/' + file, import.meta.url);
      expect(createHash('sha256').update(readFileSync(url)).digest('hex')).toBe(hash);
    }
  });

  for (const lang of ['de', 'en'] as const) {
    const de = lang === 'de';
    const page = getPageByKey(`workflow-tryton-drafts-${lang}`);
    const [steps, result] = page.sections;

    it(`connects the ${lang} catalogue, local report and read-only output`, () => {
      const gallery = getPageByKey(`cases-${lang}`);
      const card = gallery.sections.find(s => s.id === 'tryton-drafts')!.items![0];
      expect(card.link?.href).toBe(page.path);
      expect(getPageLinks(gallery)).toContainEqual(card.link);
      expect(page.workflowOverview).toMatchObject({
        image: { ...card.preview, src: '/workflow-evidence/tryton-drafts.jpg', width: 896, height: 475 },
      });
      expect(page.workflowOverview?.caption).toContain('[1, 0, 0, 0]');
      expect(result.evidence).toMatchObject({ src: '/workflow-evidence/tryton-readback.jpg', width: 1970, height: 292 });
      expect(result.evidence?.alt).toContain('MCP');
      expect(result.evidence?.caption).toContain('12435');
      expect(result.links?.some(link => link.href === gallery.path)).toBe(true);
      expect(JSON.stringify(page)).not.toMatch(/@|drive\.google|trello\.com|Bearer |C:\\\\Users/i);
    });

    it(`distinguishes sequential retries from changed quantities in ${lang}`, () => {
      const rows = steps.items!;
      expect(steps.intro).toContain(de ? 'nacheinander' : 'in sequence');
      expect(rows[0].body).toMatch(de ? /n8n.*Datei.*Proteus.*keine direkte API/ : /n8n.*file.*Proteus.*no direct API/);
      expect(rows[1].body).toMatch(/MENZ-PO-025.*170[,.]00.*32[,.]30.*202[,.]30/);
      expect(rows[2].body).toContain(de ? 'vertauschten Zeilen' : 'lines reversed');
      expect(rows[3].body).toMatch(de ? /fünf.*sechs.*stoppte/ : /five.*six.*stopped/);
    });

    it(`keeps the rejected complaint, independent XML and limits explicit in ${lang}`, () => {
      const rows = result.items!;
      expect(rows[0].body).toContain('MENZ-PO-001');
      expect(rows[0].body).toContain(de ? 'nicht gespeichert' : 'No complaint was saved');
      expect(rows[1].body).toMatch(/LAB-2026-001.*XML.*(unabhängig|independent).*124[,.]36.*124[,.]35/);
      expect(rows[2].body).toMatch(/MCP.*(Prüfsumme|checksum)/);
      expect(rows[3].body).toMatch(de ? /ohne Dolibarr.*ausgestellt.*verbucht.*Zahlung/ : /without Dolibarr.*issue.*post entries.*payments/);
    });
  }
});
