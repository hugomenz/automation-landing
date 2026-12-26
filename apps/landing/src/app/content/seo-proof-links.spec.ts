import { describe, expect, it } from 'vitest';
import { getPageByPath } from './page.registry';

describe('minimal SEO proof links', () => {
  const cases = [
    ['/faelle/buchhaltung/', '/faelle/make/rechnungsdaten-pruefen/', '/wissen/xrechnung-zahlbetrag-pruefen/', 'Rechnungseingang automatisieren & Belegprüfung | Hugo Martin', 'Vorbereitende Buchhaltung & Belegkontrolle.'],
    ['/en/cases/accounting/', '/en/cases/make/invoice-data-review/', '/en/insights/xrechnung-amount-due/', 'Automate invoice intake and document checks | Hugo Martin', 'Preliminary accounting and document checks.'],
  ] as const;
  it.each(cases)('keeps accounting structure and points to verified proof (%s)', (path, make, article, title, h1) => {
    const page = getPageByPath(path);
    expect(page.seo.title).toBe(title);
    expect(page.seo.canonicalPath).toBe(path);
    expect(page.hero.h1).toBe(h1);
    expect(page.hero.primaryCta?.contactFormVariant).toBe('invoice-review');
    expect(page.hero.secondaryCta?.href).toBe(make);
    expect(page.sections[0].intro).toMatch(/119 €.*(?:Prüfung|review)/);
    expect(page.sections[0].links?.filter(link => link.href === article)).toHaveLength(1);
    expect(page.sections[0].items).toHaveLength(7);
    expect(page.seo.alternates).toHaveLength(3);
    expect(getPageByPath(make).seo.canonicalPath).toBe(make);
    expect(getPageByPath(article).seo.canonicalPath).toBe(article);
  });

  it.each([
    ['/leistungen/prozessautomatisierung/', '/faelle/make/bestellungen-pruefen/', 'praxis', 'Kaufmännische Abläufe automatisieren.'],
    ['/en/process-automation/', '/en/cases/make/order-review/', 'examples', 'Automate business and administrative processes.'],
  ] as const)('adds one separate Make example without rewriting the ERP proof (%s)', (path, make, sectionId, h1) => {
    const page = getPageByPath(path);
    expect(page.seo.canonicalPath).toBe(path);
    expect(page.hero.h1).toBe(h1);
    const section = page.sections.find(s => s.id === sectionId)!;
    expect(section.paragraphs).toHaveLength(2);
    expect(section.paragraphs?.[0]).toMatch(/Dolibarr/);
    expect(section.paragraphs?.[1]).toMatch(/(?:separaten|separate) Make/);
    expect(section.links?.filter(link => link.href === make)).toHaveLength(1);
    expect(section.evidence?.src).toBe('/workflow-evidence/dolibarr-order.png');
    expect(section.items).toHaveLength(3);
  });

  it('keeps n8n support DE-only, regional area and one contact action', () => {
    const path = '/n8n-beratung-stuttgart/';
    const page = getPageByPath(path);
    expect(page.seo.title).toBe('n8n-Workflow reparieren lassen | MENZ');
    expect(page.seo.description).toMatch(/n8n-Support/);
    expect(page.seo.canonicalPath).toBe(path);
    expect(page.seo.alternates).toBeUndefined();
    expect(page.hero.h1).toBe('Fehler in bestehenden n8n-Workflows beheben');
    expect(page.heroOnlyContact).toBe(true);
    expect(page.hero.primaryCta?.contactFormVariant).toBe('n8n-repair');
    expect(page.serviceAreaServed).toEqual(['Stuttgart', 'Region Stuttgart']);
    expect(page.sections.find(section => section.id === 'zusammenarbeit')?.paragraphs?.[0]).toBe('Ich arbeite nebenberuflich aus Stuttgart. Die Zusammenarbeit erfolgt remote nach vorheriger Absprache.');
    expect(page.sections[0].links?.filter(link => link.href === '/faelle/n8n/retry-reparatur/')).toHaveLength(1);
    expect(page.sections[0].evidence?.src).toBe('/case-evidence/retry-repair.webp');
  });
});
