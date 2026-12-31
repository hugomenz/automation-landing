import { describe, expect, it } from 'vitest';
import { getPageByKey, getPageByPath } from './page.registry';
import { PAGE_PAIRS } from './page.helpers';

describe('industry examples on the services overview', () => {
  for (const lang of ['de', 'en'] as const) {
    const de = lang === 'de';
    const i = de ? 0 : 1;
    const home = getPageByKey(`home-${lang}`);
    const services = getPageByKey(`services-overview-${lang}`);
    const section = services.sections.find(s => s.id === (de ? 'branchen' : 'industries'))!;

    it(`${lang} keeps navigation, contact and published evidence in the same language`, () => {
      expect(home.header?.navigation[0].href).toBe(services.path);
      expect(home.schemaKinds).toContain('WebPage');
      expect(services.schemaKinds).toContain('CollectionPage');
      expect(services.hero.primaryCta?.href).toBe('#contact-form');
      expect(services.hero.secondaryCta).toBeUndefined();
      expect(services.sections.map(s => s.id)).toEqual(de ? ['angebot', 'branchen'] : ['offer', 'industries']);
      expect(services.finalCta.action).toEqual(services.hero.primaryCta);
      expect(services.finalCta.body).toMatch(/Prüfkriterien|acceptance criteria/);
      expect(section.links?.map(link => link.href)).toEqual([PAGE_PAIRS.lexware[i], PAGE_PAIRS.cases[i], PAGE_PAIRS.wissen[i]]);
      expect(getPageByPath(section.links![0].href).key).toBe(`workflow-lexware-access-${lang}`);
      const targets = section.items!.map(item => getPageByPath(item.link!.href));
      expect(new Set(targets.map(page => page.path)).size).toBe(5);
      for (const target of targets) {
        expect(target.lang).toBe(lang);
        expect(target.seo.robots).toBe('index,follow');
        expect(target.seo.canonicalPath).toBe(target.path);
        expect(target.sections.some(s => s.evidence || s.captures?.length), target.path).toBe(true);
      }
    });

    it(`${lang} distinguishes sample runs, manual checks and possible handoffs`, () => {
      const [trades, tax, shop, logistics, facilities] = section.items!;
      expect(section.intro).toMatch(/Fünf Beispiele|Five examples/);
      expect(trades.body).toMatch(/separat/);
      expect(tax.body).toMatch(/möglichen Doppelbeleg|possible duplicate/);
      expect(shop.body).toMatch(/kein ERP-Auftrag|did not create an ERP order/);
      expect(logistics.body).toMatch(/manuellen Test|manual test/);
      expect(facilities.body).toMatch(/müsste|could use/);
      expect(facilities.link?.href.startsWith(PAGE_PAIRS.wissen[i])).toBe(true);
      expect(home.sections[0].items?.every(item => item.label && item.preview)).toBe(true);
    });
  }
});
