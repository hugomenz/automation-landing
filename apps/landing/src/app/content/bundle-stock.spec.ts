import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { BUNDLE_STOCK_PAGES, bundleStockCard } from './bundle-stock';
import { getPageByKey } from './page.registry';

describe('bundle stock by location', () => {
  for (const page of BUNDLE_STOCK_PAGES) {
    const de = page.lang === 'de';
    const card = bundleStockCard(page.lang);
    const result = page.sections.find(({ id }) => id === 'result')!;
    const limits = page.sections.find(({ id }) => id === 'limits')!;
    it(`connects the ${page.lang} catalogue, results and back links`, () => {
      expect(getPageByKey(page.key)).toBe(page);
      expect(card.link?.href).toBe(page.path);
      expect(card.preview?.src).toBe(limits.evidence?.src);
      expect(result.captures).toHaveLength(2);
      expect(page.workflowOverview?.evidenceKind).toBe('n8n-editor');
      expect(limits.links?.map(link => link.href)).toEqual(de
        ? ['/workflows/n8n/bestellung-wiederholen/', '/workflows/']
        : ['/en/cases/n8n/order-replay/', '/en/cases/']);
      expect(page.finalCta?.body).toContain(de ? 'keine Kundendaten' : 'leave out customer details');
    });
    it(`keeps the ${page.lang} test scope in readable text`, () => {
      expect(result.intro).toContain(de ? 'drei lokalen Durchläufen' : 'Three local runs');
      expect(result.intro).toContain(de ? '12 Testfälle' : '12 test cases');
      expect(result.items?.map(item => item.title?.slice(0, 3))).toEqual(['K01', 'K02', 'K05']);
      expect(limits.paragraphs?.join(' ')).toContain(de ? 'ohne Verbindung zu Shopify' : 'no Shopify connection');
      expect(limits.paragraphs?.join(' ')).toContain(de ? 'innerhalb desselben Laufs' : 'within the same batch');
    });
  }
  it('uses the original synthetic run report at its native size', () => {
    const proof = bundleStockCard('de').preview!;
    const png = readFileSync(new URL(`../../../public${proof.src}`, import.meta.url));
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([proof.width, proof.height]);
    expect(createHash('sha256').update(png).digest('hex')).toBe(
      'f090ddd799baef7b4aac872c99c2f384d4b800c6bfc2e13ff91e1dc8bcaa2429',
    );
  });
});
