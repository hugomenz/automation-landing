import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { resolveAbsoluteUrl, siteConfig } from './site.config';

describe('siteConfig', () => {
  it('uses the deployed www host as the single absolute URL base', () => {
    expect(siteConfig.baseUrl).toBe('https://www.hugomenz.de/');
    expect(resolveAbsoluteUrl('/kontakt/')).toBe('https://www.hugomenz.de/kontakt/');
    expect(resolveAbsoluteUrl('/en/')).toBe('https://www.hugomenz.de/en/');
  });

  it('preserves already absolute external URLs', () => {
    expect(resolveAbsoluteUrl(siteConfig.social.linkedin)).toBe(siteConfig.social.linkedin);
  });

  it('keeps factual person and service schema inputs configured', () => {
    expect(siteConfig.brandName).toBe('Hugo Martin');
    expect(siteConfig.founder.jobTitle).toBe('UX Engineer');
    expect(siteConfig.areaServed).toContain('Stuttgart');
    expect(siteConfig.knowsAbout).toContain('Angular');
    expect(siteConfig.knowsAbout).toContain('GitHub Copilot');
    expect(siteConfig.knowsAbout).toContain('Developer Experience');
    expect(siteConfig.knowsAbout).toContain('n8n');
    expect(siteConfig.knowsAbout).toContain('Make');
    expect(siteConfig.knowsAbout).toContain('Power Automate');
    expect(siteConfig.knowsAbout.join(' ')).not.toMatch(/RFQ|UX\/UI.Design/i);
  });

  it('uses the services social preview with its declared dimensions', () => {
    expect(siteConfig.socialImage).toMatchObject({
      de: { src: '/og-ai-services.png' },
      en: { src: '/og-ai-services-en.png' },
      width: 1200,
      height: 630,
    });
    for (const lang of ['de', 'en'] as const) {
      const { src } = siteConfig.socialImage[lang];
      expect(existsSync(new URL(`../../public${src}`, import.meta.url))).toBe(true);
    }
  });
});
