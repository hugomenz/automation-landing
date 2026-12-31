import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { getAbsoluteHreflangAlternates, getPageByKey, getPageLinks } from './page.registry';
import { additionalReadings } from './wissen-additional';
import { MISTRAL_WORKFLOW_PAGES } from './mistral-cases';

const captures = [
  ['/workflow-evidence/captures/journal-invoice.webp', 'f018f5a83693609f93e13008c6691232a375d9216c629fc0cd4b10851441cf1d', 860, 341],
  ['/workflow-evidence/captures/journal-delivery.webp', 'c06286093739e1e3db98dba9765de22d07f8c7f1d141b38dc7b479a075f8aab4', 336, 310],
  ['/workflow-evidence/captures/telegram-run51.webp', '3e5f43e9ad235b9c1bc9e9360ea3f55e01e151324ee5fcb29f4a38634dcbc834', 565, 254],
  ['/workflow-evidence/mistral-studio-voxtral.webp', '053a4d89632a505dd8048111a2e8fd92fbc4a0f031230877bba8c94e17085efc', 696, 455],
] as const;

describe('new field service and document intake articles', () => {
  it('uses the four unchanged original image files and correct dimensions in both languages', () => {
    for (const [src, hash] of captures) {
      expect(createHash('sha256').update(readFileSync(new URL('../../../public' + src, import.meta.url))).digest('hex')).toBe(hash);
    }
    for (const lang of ['de', 'en'] as const) {
      const entries = additionalReadings(lang);
      const images = entries.flatMap(({ page }) => page.sections.flatMap(s => [s.evidence, s.editorialProofSource, ...(s.captures ?? [])].filter(Boolean)));
      expect(images.map(image => [image!.src, image!.width, image!.height])).toEqual(captures.map(([src,,width,height]) => [src,width,height]));
      expect(images.every(image => image!.alt!.trim() && image!.caption.trim())).toBe(true);
    }
  });

  it('keeps test limits, links and separately scoped CTAs in both locales', () => {
    for (const lang of ['de', 'en'] as const) {
      const de = lang === 'de';
      const index = getPageByKey(`wissen-${lang}`);
      for (const { page } of additionalReadings(lang)) {
        expect(getPageLinks(index).filter(link => link.href === page.path)).toHaveLength(1);
        expect(getAbsoluteHreflangAlternates(page)).toHaveLength(3);
        expect(page.sections.filter(s => s.editorialCalloutKind === 'limit')).toHaveLength(1);
        expect(page.finalCta.action).toBeDefined();
        expect(page.sections.at(-1)?.links).toHaveLength(1);
      }
      const [journal, audio] = additionalReadings(lang).map(entry => entry.page);
      expect(JSON.stringify(journal)).toContain(de ? 'Eine durchgängige Telegram-Anbindung' : 'No end-to-end Telegram integration');
      expect(JSON.stringify(journal)).toContain(de ? '595,00 €' : '595.00 €');
      expect(JSON.stringify(audio)).toContain(de ? 'Ein Ticket wurde nicht automatisch erstellt.' : 'No ticket was created automatically.');
      expect(JSON.stringify(audio)).toContain(de ? 'API-Anbindung' : 'API integration');
    }
  });

  it('links only the matching Voxtral case to its localized service fields guide', () => {
    const expected = {
      de: {
        caseKey: 'workflow-field-audio-de',
        casePath: '/workflows/mistral/sprachnotiz-voxtral/',
        guidePath: '/wissen/sprachnotizen-servicemeldungen/',
        href: '/wissen/sprachnotizen-servicemeldungen/#fields',
        label: 'Welche Angaben gehören in eine Servicemeldung?',
      },
      en: {
        caseKey: 'workflow-field-audio-en',
        casePath: '/en/cases/mistral/field-audio/',
        guidePath: '/en/insights/prepare-service-voice-notes/',
        href: '/en/insights/prepare-service-voice-notes/#fields',
        label: 'What should a service report contain?',
      },
    } as const;
    const guideHrefs = [expected.de.href, expected.en.href] as readonly string[];
    for (const page of MISTRAL_WORKFLOW_PAGES) {
      const row = expected[page.lang];
      const links = getPageLinks(page).filter(link => guideHrefs.includes(link.href));
      if (page.key === row.caseKey) {
        expect(page.path).toBe(row.casePath);
        expect(links).toEqual([{ href: row.href, label: row.label }]);
        const guide = additionalReadings(page.lang).find(({ page: candidate }) => candidate.path === row.guidePath)!.page;
        expect(guide.sections.filter(section => section.id === 'fields')).toHaveLength(1);
        expect(getPageLinks(guide).filter(link => link.href === row.casePath)).toHaveLength(1);
        expect(page.finalCta.action).toBeDefined();
      } else {
        expect(links).toHaveLength(0);
      }
    }
    expect(MISTRAL_WORKFLOW_PAGES.filter(page => page.key === expected[page.lang].caseKey)).toHaveLength(2);
  });

  it('dates the four new routes and eight substantively updated December 26 case/service routes with their actual change date', () => {
    const sitemap = readFileSync(new URL('../../../public/sitemap.xml', import.meta.url), 'utf8');
    const paths = [
      '/wissen/belegfotos-journal-erfassen/', '/en/insights/record-document-photos/',
      '/wissen/sprachnotizen-servicemeldungen/', '/en/insights/prepare-service-voice-notes/',
      '/leistungen/prozessautomatisierung/', '/en/process-automation/',
      '/workflows/buchhaltung/', '/en/cases/accounting/',
      '/workflows/n8n/retry-reparatur/', '/en/cases/n8n/retry-repair/',
      '/workflows/make/bestellungen-pruefen/', '/en/cases/make/order-review/',
    ];
    for (const path of paths) {
      const loc = `<loc>https://www.hugomenz.de${path}</loc>`;
      expect(sitemap.split(loc)).toHaveLength(2);
      expect(sitemap.split(loc)[1].trimStart().startsWith('<lastmod>2026-12-26</lastmod>')).toBe(true);
    }
  });
});
