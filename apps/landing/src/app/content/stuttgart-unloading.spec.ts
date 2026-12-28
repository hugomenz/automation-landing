import { describe, expect, it } from 'vitest';
import { getPageByKey, getPageLinks } from './page.registry';

describe('Stuttgart unloading slot', () => {
  for (const lang of ['de', 'en'] as const) {
    const de = lang === 'de';
    const page = getPageByKey(`workflow-stuttgart-unloading-${lang}`);
    const catalogue = getPageByKey(`cases-${lang}`);

    it(`links the ${lang} case to the catalogue and contact form`, () => {
      const row = catalogue.sections.find(section => section.id === 'trade-fair')?.items?.[0];
      expect(row?.link?.href).toBe(page.path);
      expect(row?.preview).toBeUndefined();
      expect(getPageLinks(page).some(link => link.href === catalogue.path)).toBe(true);
      expect(page.finalCta.action).toMatchObject({ href: '#contact-form', contactContext: 'process-automation' });
      expect(page.finalCta.body).toMatch(de ? /Disposition/ : /delays/);
    });

    it(`distinguishes the ${lang} diagram from an editor capture and labels the replay`, () => {
      const overview = page.workflowOverview!;
      expect(overview.evidenceKind).toBe('local-check');
      expect(overview.caption).toMatch(de ? /Keine Aufnahme/ : /not an n8n editor screenshot/);
      expect('image' in overview).toBe(false);
      expect(page.sections.flatMap(section => section.captures ?? [])).toEqual([]);
      expect('stages' in overview && overview.stages.map(stage => stage.map(label => parseInt(label)).filter(Number.isFinite)))
        .toEqual([[35], [32], [27, 5], [0]]);
      expect('stages' in overview && overview.stages[3][0]).toBe(de ? 'Wiederholung' : 'Replay');
    });

    it(`preserves the ${lang} synthetic scenario, scope and recorded run counts`, () => {
      for (const time of ['08:30', '09:25', '10:15', '09:00', '10:00']) expect(page.hero.lead).toContain(time);
      expect(page.hero.kicker).toMatch(de ? /fiktiven Daten/ : /synthetic data/);
      const [steps, result] = page.sections;
      expect(steps.items).toHaveLength(4);
      const scope = steps.items?.at(-1)?.body;
      expect(scope).toContain(de ? 'Rentman und VisiFair waren nicht angebunden' : 'Rentman and VisiFair were not connected');
      expect(scope).toContain(de ? 'keine Buchungen vor, verschickte keine Nachrichten' : 'no bookings, sent no messages');
      expect(result.intro).toMatch(de ? /3 getrennten lokalen Profilen.*6 Ausführungen.*8 Knoten/ : /3 separate local profiles.*6 executions.*8 nodes/);
      expect(result.items).toHaveLength(3);
      expect(result.links?.some(link => link.href.startsWith('https://www.messe-stuttgart.de/'))).toBe(true);
    });
  }
});
