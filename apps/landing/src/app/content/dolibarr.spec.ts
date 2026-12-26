import { describe, expect, it } from 'vitest';
import { getPageByKey } from './page.registry';

describe('Customer order entry', () => {
  for (const lang of ['de', 'en'] as const) {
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
