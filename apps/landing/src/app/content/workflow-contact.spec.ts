import { describe, expect, it } from 'vitest';
import { resolveTopic } from '../contact-intent';
import { getPageByKey, PAGE_REGISTRY } from './page.registry';

describe('workflow contact band', () => {
  for (const lang of ['de', 'en'] as const) {
    it(`keeps the existing form and a case-specific prompt on ${lang} detail pages`, () => {
      const details = PAGE_REGISTRY.filter(page => page.lang === lang && page.workflowOverview && !page.heroOnlyContact);
      const prompts = new Set<string>();
      for (const page of details) {
        const { body, action } = page.finalCta;
        expect(action, page.key).toMatchObject({
          href: '#contact-form',
          label: lang === 'de' ? 'Hugo schreiben' : 'Message Hugo',
          contactContext: 'process-automation',
          dataCta: `contact-process-automation-${lang}`,
        });
        expect(body.trim(), page.key).not.toBe('');
        prompts.add(body.trim());
      }
      expect(prompts.size).toBe(details.length);
      expect(getPageByKey(`cases-${lang}`).finalCta.action.label).toBe(
        lang === 'de' ? 'Eigenen Ablauf besprechen' : 'Discuss your workflow',
      );
    });

    it(`asks for an anonymised order example in the ${lang} retry case`, () => {
      const { finalCta } = getPageByKey(`workflow-retry-repair-${lang}`);
      expect(finalCta.body).toContain(lang === 'de' ? 'anonymisiertes Beispiel' : 'anonymised example');
    });

    it(`opens the right topic from the ${lang} contact button`, () => {
      for (const [id, topic] of [
        ['invoice-review', 'invoice-review'], ['wiso', 'invoice-review'], ['retry-repair', 'process-automation'],
        ['dolibarr-order', 'erp-order'], ['lexware-access', 'process-automation'],
      ] as const) {
        const page = getPageByKey(`workflow-${id}-${lang}`);
        const { contactContext, contactFormVariant } = page.finalCta.action;
        expect(resolveTopic(page.key, contactContext, contactFormVariant), id).toBe(topic);
      }
    });
  }
});
