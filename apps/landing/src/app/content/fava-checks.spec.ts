import { describe, expect, it } from 'vitest';
import { FAVA_PAGES } from './fava';
import { favaChecks } from './fava-checks';

describe('Fava examples', () => {
  for (const lang of ['de', 'en'] as const) {
    it(`keeps the reversal and links five other local checks in ${lang}`, () => {
      const pages = FAVA_PAGES.filter(page => page.lang === lang);
      const checks = favaChecks(lang);
      expect(new Set(pages.map(page => page.path)).size).toBe(6);
      expect(new Set(checks.map(item => item.id)).size).toBe(5);
      expect(pages.some(page => page.key === `workflow-fava-${lang}`)).toBe(true);
      for (const item of checks) {
        const page = pages.find(p => p.path === item.link?.href);
        expect(page?.hero.h1).toBe(item.title);
        expect(page?.workflowOverview?.evidenceKind).toBe('local-check');
        expect(page?.sections.find(section => section.id === 'result')?.items).toHaveLength(3);
        expect(JSON.stringify(page)).toContain('Beanquery');
      }
    });
  }
});
