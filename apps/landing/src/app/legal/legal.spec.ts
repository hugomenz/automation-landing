import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { legalNotices as sample } from '../../../preview/legal.fixture';
import { CONTACT_FORM_WEBHOOK_URL as localDestination } from '../../../preview/contact-disabled';
import { legalNotices, pendingReview } from './legal.config';
import { hasLegalFixture, isLegalPreviewLink } from '../../../scripts/legal-hold.mjs';
import { PAGE_REGISTRY } from '../content/page.registry';

const build = JSON.parse(readFileSync(new URL('../../../angular.json', import.meta.url), 'utf8'))
  .projects.landing.architect.build;
const sitemap = readFileSync(new URL('../../../public/sitemap.xml', import.meta.url), 'utf8');

describe('legal notices on hold', () => {
  it('keeps publication closed and the sample outside both standard builds', () => {
    expect(legalNotices).toBeNull();
    expect(pendingReview.ownerApproval).toBeNull();
    expect(pendingReview.legalReviewDeAndEn).toBeNull();
    expect(build.defaultConfiguration).toBe('production');
    for (const settings of [build.options, build.configurations.production, build.configurations.development]) {
      expect(JSON.stringify(settings)).not.toContain('preview/');
    }
  });

  it('isolates the local output and disables contact delivery at compile time', () => {
    const local = build.configurations['legal-local'];
    expect(local.outputPath).toBe('dist/legal-local');
    expect(local.fileReplacements).toEqual([
      { replace: 'src/app/legal/legal.config.ts', with: 'preview/legal.fixture.ts' },
      { replace: 'src/app/contact-form.config.ts', with: 'preview/contact-disabled.ts' },
    ]);
    expect(localDestination).toBe('');
  });

  it.each([
    ['imprint', '/impressum/', '/en/legal/', 'Impressum', 'Legal notice'],
    ['privacy', '/datenschutz/', '/en/privacy/', 'Datenschutz', 'Privacy notice'],
  ] as const)('pairs both versions of %s without registering a public route', (kind, de, en, titleDe, titleEn) => {
    for (const lang of ['de', 'en'] as const) {
      const page = sample[lang][kind];
      expect(page.lang).toBe(lang);
      expect(page.path).toBe(lang === 'de' ? de : en);
      expect(page.title).toBe(lang === 'de' ? titleDe : titleEn);
      expect(page.seo.canonicalPath).toBe(page.path);
      expect(page.seo.robots).toBe('noindex,nofollow');
      expect(page.seo.alternates).toEqual([
        { hreflang: 'de-DE', path: de }, { hreflang: 'en', path: en }, { hreflang: 'x-default', path: de },
      ]);
      expect(PAGE_REGISTRY.some(existing => existing.path === page.path)).toBe(false);
      expect(sitemap).not.toContain(page.path);
    }
  });

  it('recognises both fixture warnings and all four sample contacts in production output', () => {
    for (const { imprint, privacy } of Object.values(sample)) {
      expect(hasLegalFixture(privacy.sampleWarning)).toBe(true);
      expect(hasLegalFixture(imprint.sections[1].paragraphs[0])).toBe(true);
      expect(hasLegalFixture(privacy.sections[0].paragraphs[0])).toBe(true);
    }
    expect(hasLegalFixture('Privacy notice and qa@example.invalid')).toBe(false);
  });

  it('rejects local legal links while allowing unrelated sites, query data and similar paths', () => {
    const origin = 'https://www.hugomenz.de';
    const base = origin + '/en/contact/';
    for (const href of ['/impressum', '/datenschutz/?q=1', origin + '/en/legal/#contact', '../privacy/index.html']) {
      expect(isLegalPreviewLink(href, base, origin), href).toBe(true);
    }
    for (const href of ['https://other.example/impressum/', '//other.example/en/privacy/',
      '/en/contact/?next=/en/legal/', '/en/privacy-guide/', '/en/legal/more/', '#datenschutz']) {
      expect(isLegalPreviewLink(href, base, origin), href).toBe(false);
    }
  });
});
