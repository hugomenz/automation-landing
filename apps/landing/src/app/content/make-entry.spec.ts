import { describe, expect, it } from 'vitest';
import { MAKE_WORKFLOW_PAGES, MAKE_WORKFLOW_PATHS, makeWorkflowCards } from './make-cases';
import proof from './make-proof.json';

describe('Make flagship first view', () => {
  for (const lang of ['de', 'en'] as const) {
    const i = lang === 'de' ? 0 : 1;
    const order = MAKE_WORKFLOW_PAGES.find(p => p.path === MAKE_WORKFLOW_PATHS['make-order-review'][i])!;
    const invoice = MAKE_WORKFLOW_PAGES.find(p => p.path === MAKE_WORKFLOW_PATHS['make-document-review'][i])!;
    it(`${lang}: moves the same contact action into the hero and states the observed outcome`, () => {
      expect(order.heroOnlyContact).toBe(true);
      expect(order.hero.primaryCta).toEqual(order.finalCta.action);
      expect(order.hero.primaryCta?.contactContext).toBe('process-automation');
      expect(order.hero.h1).toBe(lang === 'de' ? 'Bestellungen prüfen und doppelte Einträge vermeiden' : 'Check orders and prevent duplicate entries');
      expect(order.hero.lead).toMatch(lang === 'de' ? /Ein Testauftrag.*zur manuellen Prüfung.*vier weitere Eingaben.*keinen neuen Datensatz/ : /One sample order.*for human review.*four additional inputs.*no new record/);
    });
    it(`${lang}: limits exception claims to the observed test and retains the original amounts`, () => {
      const de = lang === 'de';
      for (const page of [order, invoice]) {
        const checks = JSON.stringify(page.sections);
        expect(checks).toContain(de ? 'Zwei Ausführungen mit insgesamt fünf Eingaben' : 'Two runs covering five inputs');
        expect(checks).toContain(de ? 'kein neuer Datensatz' : 'no new record');
        expect(checks).not.toContain(de ? 'gelangen nicht in die Prüfablage' : 'do not reach the review store');
      }
      expect(JSON.stringify(order.sections)).toContain(de ? '170,00 € als vorgegebener Betrag' : '170.00 €');
      expect(JSON.stringify(invoice.sections)).toContain(de ? '119,00 € (vorgegebene Eingabe)' : '119.00 € (supplied input)');
    });
    it(`${lang}: leaves the invoice page, catalogue cover and proof captures intact`, () => {
      expect(invoice.heroOnlyContact).toBeUndefined();
      expect(invoice.hero.primaryCta).toBeUndefined();
      const card = makeWorkflowCards(lang).find(c => c.id === 'make-order-review')!;
      expect(card.cover?.image.src).toBe('/case-evidence/cover-order-replay.webp');
      expect(order.workflowOverview).toHaveProperty('image', card.preview);
      expect(order.workflowOverview).toHaveProperty('parts', expect.arrayContaining(proof['make-order-review'].parts.map(part => expect.objectContaining({ src: part.src }))));
      expect(order.sections.find(section => section.id === 'result')?.captures?.map(c => c.src)).toEqual(proof['make-order-review'].captures.map(c => c.src));
    });
  }
});
