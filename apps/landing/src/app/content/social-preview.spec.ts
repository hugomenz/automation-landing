import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { PAGE_REGISTRY } from './page.registry';
import { serviceAreas } from './service-areas';

describe('Localized social preview artwork', () => {
  it('uses the locale-specific default while preserving native case images', () => {
    const ledgerChecks: Record<string, { image: string }> = JSON.parse(
      readFileSync(new URL('../../../scripts/ledger-checks.json', import.meta.url), 'utf8'),
    );
    const nativeImages = new Map<string, string>([
      ...Object.entries(ledgerChecks).map(([path, { image }]): [string, string] => [path, image]),
      ['/workflows/n8n/werk-17/', '/workflow-evidence/werk-17/Werk17Main.png'],
      ['/en/cases/n8n/werk-17/', '/workflow-evidence/werk-17/Werk17Main.png'],
      ['/workflows/buchhaltung/buchung-stornieren/', '/workflow-evidence/fava-journal.png'],
      ['/en/cases/accounting/reverse-entry/', '/workflow-evidence/fava-journal.png'],
      ['/workflows/dolibarr/kundenauftrag/', '/workflow-evidence/dolibarr-order.png'],
      ['/en/cases/dolibarr/customer-order/', '/workflow-evidence/dolibarr-order.png'],
      ['/workflows/dolibarr/teillieferung/', '/workflow-evidence/dolibarr-lines/flow.png'],
      ['/en/cases/dolibarr/partial-delivery/', '/workflow-evidence/dolibarr-lines/flow.png'],
    ]);
    for (const page of PAGE_REGISTRY) {
      const expected = nativeImages.get(page.path)
        ?? (/^\/(?:workflows|en\/cases)\/mistral\//.test(page.path) ? '/og-mistral.png'
          : page.lang === 'en' ? '/og-ai-services-en.png' : '/og-ai-services.png');
      expect(page.seo.openGraph.imagePath, page.path).toBe(expected);
      expect(page.seo.twitter.imagePath, page.path).toBe(expected);
      if (expected.startsWith('/og-ai-services')) {
        const services = serviceAreas(page.lang).map(area => area.title).join(' · ');
        const alt = `Hugo Martin · ${services}`;
        expect(page.seo.openGraph.imageAlt, page.path).toBe(alt);
        expect(page.seo.twitter.imageAlt, page.path).toBe(alt);
      }
    }
  });

  it('uses the same service names in the artwork and the offer', () => {
    for (const lang of ['de', 'en'] as const) {
      const file = lang === 'de' ? 'og-services.svg' : 'og-services-en.svg';
      const svg = readFileSync(new URL(`../../../public/${file}`, import.meta.url), 'utf8');
      const services = serviceAreas(lang).map(area => area.title).join(' · ');
      expect(svg.replaceAll('&amp;', '&')).toContain(`>${services}</text>`);
    }
  });

  it('ships both artwork PNG files with matching 1200 × 630 dimensions', () => {
    for (const file of ['og-ai-services.png', 'og-ai-services-en.png']) {
      const png = readFileSync(new URL(`../../../public/${file}`, import.meta.url));
      expect(png.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
      expect(png.readUInt32BE(16)).toBe(1200);
      expect(png.readUInt32BE(20)).toBe(630);
    }
  });
});
