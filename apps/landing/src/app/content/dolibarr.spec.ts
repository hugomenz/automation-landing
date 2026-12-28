import { describe, expect, it } from 'vitest';
import { getPageByKey } from './page.registry';

describe('Customer order entry', () => {
  for (const lang of ['de', 'en'] as const) {
    it(`keeps the original order and the separate amount check on one page in ${lang}`, () => {
      const page = getPageByKey(`workflow-dolibarr-order-${lang}`);
      const section = (id: string) => page.sections.find(entry => entry.id === id);
      expect(section('result')?.heading).toContain('MENZ-PO-001');
      expect(section('amount-025')?.heading).toContain('MENZ-PO-025');
      expect(section('amount-025')?.evidence?.src).toContain(`draft-${lang}.png`);
      expect(section('read-025')?.intro).toContain('GET');
      expect(section('comparison-025')?.captures?.map(image => image.src.split('-').pop()))
        .toEqual(['match.png', 'review.png']);
      const recovery = section('recovery-025');
      expect(recovery?.intro).toContain(lang === 'de' ? '12 Sekunden' : '12 seconds');
      expect(recovery?.intro).toContain(lang === 'de'
        ? 'Nach einer manuellen Wiederholung der Prüfung bei wieder erreichbarem Dolibarr'
        : 'a manual retry');
      expect(recovery?.captures?.at(-1)?.src).toContain('timeout.png');
    });

    it(`links the service and Dolibarr result in both directions in ${lang}`, () => {
      const service = getPageByKey(`process-automation-${lang}`);
      const example = getPageByKey(`workflow-dolibarr-order-${lang}`);
      const section = service.sections.find(({ id }) => id === (lang === 'de' ? 'praxis' : 'examples'));
      const result = example.sections.find(({ id }) => id === 'result');

      expect(section?.links?.map(({ href }) => href)).toContain(example.path);
      expect(result?.links?.filter(({ href }) => href === service.path)).toHaveLength(1);
      expect(service.seo.title).toContain(lang === 'de' ? 'Auftragserfassung' : 'Order Entry');
    });
  }
});
