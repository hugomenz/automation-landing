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

  it('uses the unmodified draft from the invoice case in the hero and keeps contact in the same service', () => {
    for (const lang of ['de', 'en'] as const) {
      const page = getPageByKey(`buchhaltung-${lang}`);
      const detail = getPageByKey(`workflow-invoice-review-${lang}`);
      const hero = page.hero.invoicePreview!;
      expect(hero).toMatchObject({ src: '/workflow-evidence/captures/review-draft.webp', width: 716, height: 180 });
      expect(hero.caption).toMatch(/610 €.*595 €.*15 €/);
      expect(detail.sections.flatMap(section => section.captures ?? []).map(item => item.src)).toContain(hero.src);
      expect(detail.finalCta.action).toMatchObject({ contactContext: 'process-automation', contactFormVariant: 'invoice-review' });
      expect(page.finalCta.action.contactFormVariant).toBeUndefined();
    }
  });

  it('maps every previously published result to one matching technical note', () => {
    for (const lang of ['de', 'en'] as const) {
      const notes = getPageByKey(`buchhaltung-${lang}`).sections[1].testNotes!;
      for (const group of evidence) {
        const note = notes.find(entry => entry.headingId === group.id + '-title')!;
        expect(note.results.map(([id]) => id)).toEqual(group.cases.map(item => item.id));
        for (const [, text] of note.results) expect(text.trim().length).toBeGreaterThan(20);
      }
      expect(notes.find(g => g.id === 'community')?.title).toContain('CLI / SQLite');
      expect(notes.find(g => g.id === 'camt')?.results[1][1]).toMatch(/0[,.]50 €/);
      expect(notes.find(g => g.id === 'kosit')?.scope).toContain('14');
    }
  });

  it('keeps each earlier home shortcut linked to its own workflow', () => {
    for (const lang of ['de','en'] as const) {
      const catalogue = getPageByKey(`cases-${lang}`).sections.flatMap(section => section.items ?? []);
      const links = getPageByKey(`home-${lang}`).sections[0].relatedWorkflows!;
      expect(links).toHaveLength(9);
      for (const link of links) expect(catalogue.find(item => item.id === link.id)?.link?.href).toBe(link.href);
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
