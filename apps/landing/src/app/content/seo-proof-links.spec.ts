import { describe, expect, it } from 'vitest';
import { getPageByPath } from './page.registry';

describe('minimal SEO proof links', () => {
  const cases = [
    ['/workflows/buchhaltung/', '/workflows/make/rechnungsdaten-pruefen/', '/wissen/xrechnung-zahlbetrag-pruefen/', 'Rechnungseingang automatisieren & Belegprüfung | Hugo Martin', 'Vorbereitende Buchhaltung & Belegkontrolle.'],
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
    ['/leistungen/prozessautomatisierung/', '/workflows/make/bestellungen-pruefen/', 'praxis', 'Kaufmännische Abläufe automatisieren.'],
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

  it('keeps n8n order automation DE-only, regional area and one contact action', () => {
    const path = '/n8n-beratung-stuttgart/';
    const page = getPageByPath(path);
    expect(page.seo.title).toBe('Aufträge mit n8n automatisieren | MENZ Stuttgart');
    expect(page.seo.description).toMatch(/Bestellungen.*ERP.*Stuttgart/);
    expect(page.seo.canonicalPath).toBe(path);
    expect(page.seo.alternates).toBeUndefined();
    expect(page.hero.h1).toBe('Aufträge mit n8n automatisieren');
    expect(page.heroOnlyContact).toBe(true);
    expect(page.hero.primaryCta).toMatchObject({ label: 'Ablauf besprechen', contactContext: 'process-automation' });
    expect(page.hero.primaryCta?.contactFormVariant).toBeUndefined();
    expect(page.sections[0].id).toBe('n8n-reparatur-test');
    for (const [p, anchor] of [[page, 'n8n-reparatur-test'], [getPageByPath('/en/process-automation/'), 'n8n-repair-test']] as const) {
      const retry = p.sections.find(section => section.id === anchor)!;
      const text = JSON.stringify(retry);
      for (const term of ['O-123', 'n8n 2.50.7', 'SQLite', '503 → 201 → 201', '503 → 200 → 200']) expect(text).toContain(term);
      expect(JSON.stringify([p.seo, p.hero, p.faq, p.finalCta, retry])).not.toMatch(/reparieren|n8n-Support|workflow repair|Fehler beschreiben|Describe the error/i);
    }
    expect(page.serviceAreaServed).toEqual(['Stuttgart', 'Region Stuttgart']);
    expect(page.sections.find(section => section.id === 'zusammenarbeit')?.paragraphs?.[0]).toBe('Ich arbeite nebenberuflich aus Stuttgart. Die Zusammenarbeit erfolgt remote nach vorheriger Absprache.');
    expect(page.sections[0].links?.filter(link => link.href === '/workflows/n8n/retry-reparatur/')).toHaveLength(1);
    expect(page.sections[0].evidence?.src).toBe('/case-evidence/retry-repair.webp');
  });
});
