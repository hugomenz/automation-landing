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
      const check = page.workflowOverview!.accessCheck!;
      const de = lang === 'de';
      expect(check.rows.map(row => row.http)).toEqual([401, 200, 200]);
      expect(check.rows[0].result).toBe(de ? 'Suche abgelehnt' : 'Search rejected');
      for (const row of check.rows.slice(1)) {
        expect(row.result + ' ' + row.detail).toContain(de ? '0 Treffer' : '0 matches');
      }
      expect(check.rows[2].test).toMatch(de ? /23 Sekunden/ : /23 seconds/);
      expect(check.rows[2].result).toBe(de ? 'Widerruf unbestätigt' : 'Revocation unconfirmed');
      expect(check.keyList).toMatchObject({ src: '/workflow-evidence/lexware-key-list.png', width: 386, height: 42 });
      expect(check.scope).toContain('GET /v1/contacts');
      expect(check.scope).toMatch(de ? /Kontakte abrufen/ : /only allowed contact lookups/);
      expect(check.limits).toMatch(/inaktiv|inactive/);
      expect(page.sections).toHaveLength(0);
      expect(page.breadcrumbs.some(item => item.path === gallery.path)).toBe(true);
      expect(JSON.stringify(page)).not.toMatch(/Sin validar|Contactos|#steps|#result/);
      expect(page.finalCta.action).toMatchObject({ href: '#contact-form', contactContext: 'process-automation' });
      expect(JSON.stringify(page)).not.toMatch(/@|drive\.google|trello\.com|Bearer |[0-9]{4}-[0-9]{2}-[0-9]{2}/i);
    });
  }
});
