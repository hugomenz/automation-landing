import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { EDITORIAL_PAGES } from './wissen';
import { getPageByPath } from './page.registry';

describe('editorial pages', () => {
  it('publishes exactly one article pair, with no draft or unverified case routes', () => {
    expect(EDITORIAL_PAGES).toHaveLength(4);
    for (const language of ['de', 'en']) {
      const index = EDITORIAL_PAGES.find(page => page.lang === language && page.editorial?.kind === 'index')!;
      const articles = index.sections.find(section => section.id === 'articles')?.items ?? [];
      expect(articles).toHaveLength(1);
      const article = getPageByPath(articles[0].link!.href);
      expect(article.editorial?.kind).toBe('article');
      expect(article.lang).toBe(language);
      expect(article.breadcrumbs.some(crumb => crumb.path === index.path)).toBe(true);
      expect(article.editorial?.evidenceDate).toBe('2026-12-24');
      expect(article.schemaKinds).toContain('WebPage');
      const proof = article.sections.flatMap(section => section.editorialProof ?? []);
      expect(proof.map(row => row.value)).toEqual(expect.arrayContaining(['MF-ORDER-003', 'PO-MK-003', 'ORDER', 'MATCH', language === 'de' ? 'REVIEW_PENDING · 1 Datensatz' : 'REVIEW_PENDING · 1 record', language === 'de' ? '170,00 € netto' : '170.00 € net']));
      expect(article.sections.filter(section => section.editorialCalloutKind === 'limit')).toHaveLength(1);
      expect(article.sections.filter(section => section.editorialCalloutKind === 'note')).toHaveLength(1);
      expect(article.sections.filter(section => section.editorialCalloutKind === 'practice')).toHaveLength(1);
      expect(article.sections.flatMap(section => section.evidence ? [section.evidence] : [])).toHaveLength(2);
      expect(article.editorial?.heroEvidence?.src).toBe('/workflow-evidence/make/order-canvas.png');
      const source = article.sections.find(section => section.editorialProofSource)?.editorialProofSource;
      expect(source?.src).toBe('/workflow-evidence/make/order-readback.png');
      for (const evidence of article.sections.flatMap(section => [section.evidence, section.editorialProofSource].filter(x => x !== undefined))) {
        expect(evidence.src).toMatch(/^\/workflow-evidence\/make\/order-/);
        expect(existsSync(new URL(`../../../public${evidence.src}`, import.meta.url))).toBe(true);
      }
    }
  });
});
