import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { getPageByKey, getPageLinks } from './page.registry';

describe('Lexware contact lookup', () => {
  it('pins the two redacted source excerpts', () => {
    for (const [file, hash] of [
      ['lexware-contacts.png', '2d1b3ecacbaa5564fb303cdccb61d868fd6dff2723b51ab81b4b41852f19567a'],
      ['lexware-key-list.png', '11c62e7b1618457ba1fe9d0e228c2869e2bab85d8c21b8090eadb2b8e6cd609c'],
    ]) {
      const fileUrl = new URL('../../../public/workflow-evidence/' + file, import.meta.url);
      expect(createHash('sha256').update(readFileSync(fileUrl)).digest('hex')).toBe(hash);
    }
  });

  for (const lang of ['de', 'en'] as const) {
    it(`keeps the read test, unresolved revocation and enquiry in ${lang}`, () => {
      const page = getPageByKey(`workflow-lexware-access-${lang}`);
      const gallery = getPageByKey(`cases-${lang}`);
      const card = gallery.sections.find(section => section.id === 'lexware-access')!.items![0];
      expect(card.link?.href).toBe(page.path);
      expect(getPageLinks(gallery)).toContainEqual(card.link);
      expect(page.workflowOverview).toMatchObject({
        image: { ...card.preview, src: '/workflow-evidence/lexware-contacts.png' },
      });
      expect(page.workflowOverview).not.toHaveProperty('parts');
      const [steps, result] = page.sections;
      expect(steps.items?.[1].body).toContain('HTTP 401');
      expect(steps.items?.[2].body).toMatch(/Kontakte abrufen.*HTTP 200.*(null Treffer|zero matches)/);
      expect(steps.items?.[3].body).toMatch(/23 .*HTTP 200|HTTP 200.*23 /);
      expect(result.intro).toMatch(lang === 'de' ? /blieb offen/ : /did not establish/);
      expect(result.evidence).toMatchObject({ src: '/workflow-evidence/lexware-key-list.png', width: 386, height: 42 });
      expect(result.items?.[0].body).toMatch(/inaktiv|inactive/);
      expect(result.links?.some(link => link.href === gallery.path)).toBe(true);
      expect(page.finalCta.action).toMatchObject({ href: '#contact-form', contactContext: 'process-automation' });
      expect(JSON.stringify(page)).not.toMatch(/@|drive\.google|trello\.com|Bearer |[0-9]{4}-[0-9]{2}-[0-9]{2}/i);
    });
  }
});
