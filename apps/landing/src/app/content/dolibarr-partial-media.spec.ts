import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { getPageByKey } from './page.registry';
import { PAGE_PAIRS } from './page.helpers';

const crops = {
  'flow.png': '279b72cadea934aa777a4c8c32cd29aa5fa3879251aa9bee4260207a72afb5d7',
  'order.png': '2076ea839fc4455cb509359ce2c9bd5c746d5eaaf5fbb9dfa72269763dae8f29',
  'whole.png': '301ac9ea6917a8e9dfb2785a1e2e82b1abd4a4ba67a73f1ad165353658197bfb',
  'review.png': '71793b1d405fb182029254daf682b60818d365ae45daeda919e0ed1d093a5d2d',
  'exceptions.png': '33a8b52421b1f40b323f4155ebbb1cc2534ee9facd635b05ce3bf8fd0ec95e1e',
  'policy.png': 'e5e89a095edf8694026f4eede1900bb748a2da926695d5c8a7de83cc4c6e2f04',
};

describe('Dolibarr pick list before the first delivery', () => {
  for (const lang of ['de', 'en'] as const) {
    it(`has one separate catalogue entry and both line allocations in ${lang}`, () => {
      const de = lang === 'de';
      const page = getPageByKey(`workflow-dolibarr-partial-${lang}`);
      const path = PAGE_PAIRS.dolibarrPartial[de ? 0 : 1];
      const catalogue = getPageByKey(`cases-${lang}`).sections.find(s => s.id === 'dolibarr')!;
      expect(catalogue.items?.map(item => item.link?.href)).toEqual([PAGE_PAIRS.dolibarr[de ? 0 : 1], path]);
      expect(page.path).toBe(path);
      expect(page.seo.canonicalPath).toBe(path);
      expect(page.header?.languagePath).toBe(PAGE_PAIRS.dolibarrPartial[de ? 1 : 0]);
      expect(page.hero.lead).toContain('5 + 0');
      expect(page.hero.lead).toContain('4 + 1');
      const [, result, limits] = page.sections;
      expect(result.intro).toContain('18 GET');
      expect(result.captures?.map(c => c.title)).toEqual(['A24-N · 5/5', 'A24-X · 4/5 + 1/3']);
      expect(limits.intro).toContain(de ? 'Zusatzfeld' : 'extra field');
      expect(limits.callout).toContain(de ? 'mehrere Läufe' : 'across runs');
      expect(page.workflowOverview?.evidenceKind).toBe('n8n-editor');
      const overview = page.workflowOverview!;
      if (!('image' in overview)) throw new Error('Missing workflow capture');
      const images = [overview.image, ...page.sections.flatMap(s => s.captures ?? [])];
      expect(images.map(p => p.src).sort()).toEqual(Object.keys(crops).map(k => '/workflow-evidence/dolibarr-lines/' + k).sort());
      for (const image of images) {
        const bytes = readFileSync(new URL('../../../public' + image.src, import.meta.url));
        const key = image.src.split('/').pop() as keyof typeof crops;
        expect(createHash('sha256').update(bytes).digest('hex')).toBe(crops[key]);
        expect([bytes.readUInt32BE(16), bytes.readUInt32BE(20)]).toEqual([image.width, image.height]);
      }
    });
  }
});
