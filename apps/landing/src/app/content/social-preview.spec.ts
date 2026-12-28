import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { PAGE_REGISTRY } from './page.registry';

describe('Localized social preview artwork', () => {
  it('uses the locale-specific default while preserving native case images', () => {
    const nativeImages = new Map([
      ['/faelle/n8n/werk-17/', '/workflow-evidence/werk-17/Werk17Main.png'],
      ['/en/cases/n8n/werk-17/', '/workflow-evidence/werk-17/Werk17Main.png'],
      ['/faelle/buchhaltung/buchung-stornieren/', '/workflow-evidence/fava-journal.png'],
      ['/en/cases/accounting/reverse-entry/', '/workflow-evidence/fava-journal.png'],
      ['/faelle/dolibarr/kundenauftrag/', '/workflow-evidence/dolibarr-order.png'],
      ['/en/cases/dolibarr/customer-order/', '/workflow-evidence/dolibarr-order.png'],
    ]);
    for (const page of PAGE_REGISTRY) {
      const expected = nativeImages.get(page.path)
        ?? (/^\/(?:faelle|en\/cases)\/mistral\//.test(page.path) ? '/og-mistral.png'
          : page.lang === 'en' ? '/og-ai-services-en.png' : '/og-ai-services.png');
      expect(page.seo.openGraph.imagePath, page.path).toBe(expected);
      expect(page.seo.twitter.imagePath, page.path).toBe(expected);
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
