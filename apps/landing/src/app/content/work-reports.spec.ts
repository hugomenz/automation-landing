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
      expect(page.workflowOverview?.evidenceKind).toBe('local-check');
      expect(results?.intro).toContain('2.50.7');
      expect(results?.items?.[0].body).toContain('B-11');
      expect(results?.links?.map(({ href }) => href)).toContain(getPageByKey(`cases-${lang}`).path);
    });
  }
});
