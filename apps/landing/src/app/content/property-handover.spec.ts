import { describe, expect, it } from 'vitest';
import { getPageByKey, getPageByPath } from './page.registry';
import { handoverCard } from './property-handover';

describe('property handover inventory', () => {
  it.each(['de', 'en'] as const)('connects the catalogue, evidence, language pair and contact action (%s)', lang => {
    const card = handoverCard(lang);
    const page = getPageByPath(card.link!.href);
    expect(page).toBe(getPageByKey(`workflow-property-handover-${lang}`));
    expect(page.hero.h1).toBe(card.title);
    expect(page.workflowOverview?.evidenceKind).toBe('n8n-editor');
    expect(page.workflowOverview?.caption).toMatch(/Keine Verbindung zu etg24|No connection to etg24/);
    expect(page.workflowOverview).toHaveProperty('image.src', '/workflow-evidence/n8n-lab/handover.png');
    expect(page.sections.flatMap(s => s.captures ?? [])).toHaveLength(2);
    const [steps, results] = page.sections;
    expect(steps.items).toHaveLength(4);
    expect(steps.items?.[0].title).toContain('C02');
    expect(steps.items?.[1].title).toContain('C04');
    expect(steps.items?.[1].body).toContain('WARTUNG');
    expect(page.workflowOverview).toHaveProperty('parts.3.src', '/workflow-evidence/n8n-lab/handover-missing.png');
    expect(page.workflowOverview).toHaveProperty('parts.3.alt', expect.stringMatching(/Kontrolllauf 7|verification run 7/));
    expect(results.items?.slice(0, 4).map(item => Number.parseInt(item.title!, 10))).toEqual([8, 2, 6, 4]);
    expect(results.items?.at(-1)?.body).toMatch(/Fehlertest|failure test/);
    expect(results.links?.at(-1)?.href).toBe(getPageByKey(`cases-${lang}`).path);
    expect(page.header?.languagePath).toBe(getPageByKey(`workflow-property-handover-${lang === 'de' ? 'en' : 'de'}`).path);
    expect(page.finalCta?.action).toMatchObject({ contactContext: 'process-automation', href: '#contact-form' });
  });
});
