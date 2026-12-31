import { describe, expect, it } from 'vitest';
import { getPageByKey, getPageByPath } from './page.registry';

describe('local kit check', () => {
  it.each([
    ['de', '/workflows/n8n/montagesets-pruefen/', '/en/cases/n8n/kit-check/', '23 Schrauben', 'keine Versandfreigabe'],
    ['en', '/en/cases/n8n/kit-check/', '/workflows/n8n/montagesets-pruefen/', '23 screws', 'nor authorises shipping'],
  ] as const)('connects the %s orders example to the checked run', (lang, path, alternate, count, scope) => {
    const gallery = getPageByKey(`cases-${lang}`);
    const card = gallery.sections.flatMap(section => section.items ?? []).find(item => item.id === 'kit-check');
    expect(card?.link?.href).toBe(path);
    const page = getPageByPath(path);
    expect(page.seo.canonicalPath).toBe(path);
    expect(JSON.stringify(page.seo.alternates)).toContain(alternate);
    expect(page.hero.lead).toContain(count);
    expect(page.hero.kicker).toMatch(/lokaler Test|local test/i);
    const proof = page.sections.find(section => section.id === 'result')!;
    expect(JSON.stringify(proof.items)).toContain(scope);
    expect(proof.captures?.map(image => image.src)).toEqual(
      ['input', 'check', 'counts', 'match', 'review'].map(step => `/workflow-evidence/captures/kit-${step}.png`),
    );
    expect(page.workflowOverview?.caption).toContain('2.50.7');
    expect(page.finalCta.action.label).toBeTruthy();
  });
});
