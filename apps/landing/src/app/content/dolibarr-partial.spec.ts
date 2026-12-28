import { describe, expect, it } from 'vitest';
import { PARTIAL_DELIVERY_PAGES, partialDeliveryCard } from './dolibarr-partial';
import { PAGE_PAIRS } from './page.helpers';

describe('first partial delivery by order line', () => {
  for (const lang of ['de', 'en'] as const) {
    it(`links the ${lang} case to its canonical path and distinguishes the inbound receipt`, () => {
      const index = lang === 'de' ? 0 : 1;
      const page = PARTIAL_DELIVERY_PAGES.find(p => p.lang === lang)!;
      const card = partialDeliveryCard(lang);
      expect(card.link?.href).toBe(page.path);
      expect(card.title).toBe(page.hero.h1);
      expect(page.path).toBe(PAGE_PAIRS.dolibarrPartial[index]);
      expect(page.path).not.toBe(PAGE_PAIRS.trytonReceipt[index]);
      expect(page.path).not.toBe(PAGE_PAIRS.dolibarr[index]);
      expect(page.seo.canonicalPath).toBe(page.path);
      expect(page.header?.languagePath).toBe(PAGE_PAIRS.dolibarrPartial[1 - index]);
      expect(page.seo.alternates?.map(a => a.path)).toEqual(expect.arrayContaining([...PAGE_PAIRS.dolibarrPartial]));
    });

    it(`keeps the two ${lang} allocations and the limits of the check visible`, () => {
      const page = PARTIAL_DELIVERY_PAGES.find(p => p.lang === lang)!;
      const de = lang === 'de';
      expect(page.hero.lead).toContain('5 + 0');
      expect(page.hero.lead).toContain('4 + 1');
      const [steps, result, limits] = page.sections;
      expect(steps.items?.[0].body).toContain('CSV');
      expect(result.intro).toContain('18 GET');
      expect(result.items?.[1].body).toContain(de ? 'pro Lauf' : 'each run');
      expect(result.captures?.map(c => c.title)).toEqual(['A24-N · 5/5', 'A24-X · 4/5 + 1/3']);
      expect(limits.intro).toContain(de ? 'Zusatzfeld' : 'extra field');
      expect(limits.intro).toContain(de ? 'keine Lieferung' : 'does not create');
      expect(limits.callout).toContain(de ? 'mehrere Läufe' : 'across runs');
      expect(page.workflowOverview?.evidenceKind).toBe('n8n-editor');
    });
  }
});
