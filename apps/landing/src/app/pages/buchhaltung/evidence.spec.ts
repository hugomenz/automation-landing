import { describe, expect, it } from 'vitest';
import { getPageByKey, getPageLinks } from '../../content/page.registry';
import { evidence } from './evidence';
import { englishEvidence } from './evidence.en';

describe('accounting evidence', () => {
  it('links each catalogue to the matching accounting page', () => {
    for (const lang of ['de', 'en'] as const) {
      const page = getPageByKey(lang === 'de' ? 'buchhaltung-de' : 'buchhaltung-en');
      const cases = getPageByKey(lang === 'de' ? 'cases-de' : 'cases-en');
      expect(getPageLinks(cases).map(link => link.href)).toContain(page.path);
      expect(page.lang).toBe(lang);
      expect(page.schemaKinds).toContain('CollectionPage');
    }
  });

  it('routes the six archived examples to real workflows and separates the local ledger', () => {
    for (const lang of ['de', 'en'] as const) {
      const page = getPageByKey(`buchhaltung-${lang}`);
      const [n8n, other] = page.sections;
      expect(n8n.initialItems).toBe(3);
      expect(n8n.items?.map(item => item.id)).toEqual([
        'invoice-review', 'e-invoice', 'invoice-intake', 'invoice-mail', 'webhook-replay', 'receipt-journal',
      ]);
      expect(new Set(n8n.items?.map(item => item.link?.href)).size).toBe(6);
      expect(other.items?.[0].link?.href).toMatch(/#invoice-ocr$/);
      const ledger = getPageByKey(`workflow-fava-${lang}`);
      expect(other.items?.[1].link?.href).toBe(ledger.path);
      expect(ledger.workflowOverview).toMatchObject({
        image: { src: '/workflow-evidence/fava-journal.png', width: 1370, height: 660 },
      });
      expect(ledger.sections[0].items).toHaveLength(4);
      expect(JSON.stringify(page)).not.toMatch(/FORMAL_OK|KEINE_RECHNUNG|postingAllowed/);
    }
  });

  it('keeps stable anchors and the same tests in both languages', () => {
    const refs = (groups: typeof evidence) => groups.flatMap(group =>
      group.cases.map(item => [group.id, item.id, item.reference, item.capture?.src]));
    expect(refs(englishEvidence)).toEqual(refs(evidence));
    for (const groups of [evidence, englishEvidence]) {
      const ids = ['pruefung', 'kosit', 'umfang', 'fragen'];
      for (const group of groups) {
        ids.push(group.id);
        expect(group.scope.trim()).toBeTruthy();
        expect(group.cases.length).toBeGreaterThan(0);
        for (const item of group.cases) {
          ids.push(item.id);
          for (const value of [item.id, item.task, item.value, item.observation, item.action, item.reference]) {
            expect(value.trim()).toBeTruthy();
          }
          if (item.capture) {
            expect(item.capture.src).toMatch(/^\/workflow-evidence\/captures\/[a-z-]+\.webp$/);
            expect(item.capture.alt.trim()).toBeTruthy();
          }
        }
      }
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it('accounts for all five outcomes of one Community run in each language', () => {
    for (const groups of [evidence, englishEvidence]) {
      const run = groups.find(group => group.id === 'community')!;
      expect(run.scope).toContain('SQLite');
      expect(run.scope).toContain('2.49.9');
      const codes = run.cases.flatMap(item => item.reference.split(' · ')[1].split(' / '));
      expect(codes).toEqual(['FORMAL_OK', 'KEINE_RECHNUNG', 'PFLICHTFELD', 'MEHRDEUTIG', 'DUPLIKAT']);
    }
  });

  it('distinguishes historical, local and manually reviewed evidence', () => {
    const cases = Object.fromEntries(evidence.map(group => [group.id, group.cases.length]));
    expect(cases).toEqual({ n8n: 6, community: 3, camt: 3, datev: 5, fava: 6, logger: 3, studio: 3 });
    expect(evidence.find(g => g.id === 'n8n')?.scope).toContain('abgelaufen');
    expect(evidence.find(g => g.id === 'camt')?.scope).toContain('Kein Bankzugriff');
    expect(evidence.find(g => g.id === 'datev')?.scope).toContain('Kein Import');
    expect(evidence.find(g => g.id === 'studio')?.scope).toContain('Keine API');
    expect(evidence.find(g => g.id === 'fava')?.scope).toContain('Privates Labor');
    expect(evidence.find(g => g.id === 'logger')?.scope).toContain('nicht geprüft');
  });
});
