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

    it(`shows the ${lang} editor and keeps the replay distinct from the first run`, () => {
      const overview = page.workflowOverview!;
      expect(overview.evidenceKind).toBe('n8n-editor');
      expect(overview).toHaveProperty('image.src', '/workflow-evidence/n8n-lab/unloading.png');
      expect(overview.caption).toContain(de ? '35 Meldungen' : '35 updates');
      const result = page.sections[1];
      expect(result.captures).toHaveLength(2);
      expect(result.items?.map(item => item.title)).toEqual([
        de ? '35 Eingaben, 32 Entscheidungen' : '35 inputs, 32 decisions',
        de ? '27 zur Prüfung, 5 ohne Hinweis' : '27 for review, 5 without a flag',
        de ? '0 neue Hinweise bei der Wiederholung' : '0 new flags on replay',
      ]);
    });

    it(`preserves the ${lang} synthetic scenario, scope and recorded run counts`, () => {
      for (const time of ['08:30', '09:25', '10:15', '09:00', '10:00']) expect(page.hero.lead).toContain(time);
      expect(page.hero.kicker).toMatch(de ? /Zeitfenster und Einfahrt/ : /Time slot and entry/);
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
