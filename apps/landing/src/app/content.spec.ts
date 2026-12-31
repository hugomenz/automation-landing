import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import {
  getAbsoluteHreflangAlternates,
  getCanonicalUrl,
  getPageByKey,
  getPageLinks,
  PAGE_REGISTRY,
  PUBLIC_PAGE_PATHS,
  validatePageRegistry,
} from './content/page.registry';
import type { PageDefinition, PageKey, PagePath } from './content/page.types';
import { POWER_AUTOMATE_SECTION } from './content/power-automate-cases';
import { mistralWorkflowCards } from './content/mistral-cases';
import replay from './content/power-automate-proof.fixture.json';

const REQUIRED_PATHS = [
  '/workflows/fava/beleg-zuordnen/',
  '/en/cases/fava/missing-receipt-link/',
  '/workflows/fava/fehlende-lizenzrate/',
  '/en/cases/fava/missing-licence-charge/',
  '/workflows/fava/umbuchung-pruefen/',
  '/en/cases/fava/transfer-pairs/',
  '/workflows/fava/materialbudget/',
  '/en/cases/fava/material-budget/',
  '/workflows/fava/restbetrag/',
  '/en/cases/fava/overdue-balance/',
  '/workflows/dolibarr/menge-stueckpreis/',
  '/en/cases/dolibarr/order-quantity-price/',
  '/workflows/dolibarr/bestellnummer-abgleichen/',
  '/en/cases/dolibarr/purchase-order-reference/',
  '/workflows/dolibarr/angebotsfrist-pruefen/',
  '/en/cases/dolibarr/quote-validity/',
  '/workflows/dolibarr/wartungszeitraum-pruefen/',
  '/en/cases/dolibarr/service-period/',
  '/workflows/sevdesk/belegabgleich/',
  '/en/cases/sevdesk/receipt-check/',
  '/workflows/sevdesk/fehlende-angaben/',
  '/en/cases/sevdesk/missing-details/',
  '/workflows/sevdesk/einkaufslimit/',
  '/en/cases/sevdesk/purchase-limit/',
  '/workflows/sevdesk/projektpauschale/',
  '/en/cases/sevdesk/project-fee/',
  '/workflows/sevdesk/faelligkeitsmonat/',
  '/en/cases/sevdesk/due-month/',
  '/',
  '/leistungen/',
  '/leistungen/angular-entwicklung/',
  '/leistungen/github-copilot/',
  '/leistungen/prozessautomatisierung/',
  '/ueber-hugo-martin/',
  '/kontakt/',
  '/standorte/stuttgart/',
  '/en/locations/stuttgart/',
  '/n8n-beratung-stuttgart/',
  '/workflows/',
  '/workflows/n8n/sets-je-lager/',
  '/workflows/buchhaltung/',
  '/workflows/buchhaltung/buchung-stornieren/',
  '/workflows/buchhaltung/wiso-buchungssaetze/',
  '/workflows/n8n/verwalterwechsel/',
  '/workflows/n8n/lexware-zugriff/',
  '/workflows/tryton/auftragsentwurf/',
  '/workflows/tryton/reklamation/',
  '/workflows/tryton/wareneingang/',
  '/workflows/tryton/auftragsfreigabe/',
  '/workflows/tryton/einkaufsbedarf/',
  '/workflows/tryton/eingangsrechnung-stornieren/',
  '/workflows/dolibarr/kundenauftrag/',
  '/workflows/e-rechnung/',
  '/workflows/mcp/',
  '/workflows/mistral/',
  '/workflows/n8n/montagesets-pruefen/',
  '/workflows/n8n/werk-17/',
  '/workflows/n8n/arbeitsnachweise/',
  '/workflows/n8n/messe-stuttgart-zeitfenster/',
  '/workflows/make/bestellungen-pruefen/',
  '/workflows/make/rechnungsdaten-pruefen/',
  '/workflows/make/montagetermin/',
  '/workflows/make/sonderreinigung/',
  '/workflows/make/trocknungsbelege/',
  '/workflows/make/mietbuehne/',
  '/en/',
  '/en/services/',
  '/en/angular-development/',
  '/en/github-copilot/',
  '/en/process-automation/',
  '/en/about/',
  '/en/contact/',
  '/en/cases/',
  '/en/cases/n8n/bundle-stock-by-location/',
  '/en/cases/accounting/',
  '/en/cases/accounting/reverse-entry/',
  '/en/cases/accounting/wiso-posting-check/',
  '/en/cases/n8n/property-handover/',
  '/en/cases/n8n/lexware-access/',
  '/en/cases/tryton/order-draft/',
  '/en/cases/tryton/duplicate-complaint/',
  '/en/cases/tryton/goods-receipt/',
  '/en/cases/tryton/order-approval/',
  '/en/cases/tryton/purchase-coverage/',
  '/en/cases/tryton/reverse-supplier-invoice/',
  '/en/cases/dolibarr/customer-order/',
  '/workflows/dolibarr/teillieferung/',
  '/en/cases/dolibarr/partial-delivery/',
  '/en/cases/e-invoicing/',
  '/en/cases/mcp/',
  '/en/cases/mistral/',
  '/en/cases/n8n/kit-check/',
  '/en/cases/n8n/werk-17/',
  '/en/cases/n8n/work-reports/',
  '/en/cases/n8n/stuttgart-unloading-slot/',
  '/en/cases/make/order-review/',
  '/en/cases/make/invoice-data-review/',
  '/en/cases/make/installation-date/',
  '/en/cases/make/extra-cleaning/',
  '/en/cases/make/drying-records/',
  '/en/cases/make/shared-lift/',
  '/workflows/hubspot/termin-und-frist/',
  '/en/cases/hubspot/meeting-deadline/',
  '/workflows/hubspot/kontaktliste-wiederholen/',
  '/en/cases/hubspot/repeat-contact-list/',
  '/workflows/hubspot/offene-aufgaben/',
  '/en/cases/hubspot/overdue-tasks/',
  '/workflows/hubspot/lead-zustaendigkeit/',
  '/en/cases/hubspot/lead-ownership/',
  '/workflows/hubspot/notiz-und-aufgabe/',
  '/en/cases/hubspot/note-and-task/',
  '/wissen/',
  '/wissen/bestellungen-sicher-pruefen/',
  '/wissen/wiso-buchungssaetze-lesen/',
  '/en/insights/',
  '/en/insights/check-orders-safely/',
  '/en/insights/read-wiso-entries/',
  '/wissen/n8n-retry-dubletten-vermeiden/',
  '/en/insights/avoid-n8n-retry-duplicates/',
  '/wissen/xrechnung-zahlbetrag-pruefen/',
  '/en/insights/xrechnung-amount-due/',
  '/wissen/dolibarr-kundenauftrag-api-pruefen/',
  '/en/insights/check-dolibarr-order/',
  '/wissen/belegfotos-journal-erfassen/',
  '/en/insights/record-document-photos/',
  '/wissen/sprachnotizen-servicemeldungen/',
  '/en/insights/prepare-service-voice-notes/',
  '/wissen/xrechnung-datei-nicht-lesbar/',
  '/en/insights/xrechnung-unreadable-file/',
  '/workflows/datev/bestellung-lieferschein-rechnung/',
  '/en/cases/datev/match-order-receipt-invoice/',
  '/workflows/datev/offene-kundenrechnungen-pruefen/',
  '/en/cases/datev/check-outstanding-customer-invoices/',
  '/workflows/datev/monatsabschluss-vorbereiten/',
  '/en/cases/datev/prepare-month-end-package/',
  '/workflows/datev/einkaufsrechnung-freigeben/',
  '/en/cases/datev/approve-supplier-invoice/',
  '/workflows/datev/rechnungseingang-pruefen/',
  '/en/cases/datev/check-invoice-intake/',
  '/workflows/datev/rechnungsstapel-pruefen/',
  '/en/cases/datev/check-invoice-batch/',
  '/workflows/datev/geprueften-stapel-exportieren/',
  '/en/cases/datev/export-reviewed-invoice-batch/',
  '/wissen/rechnung-an-die-kanzlei-vorbereiten/',
  '/en/insights/prepare-invoices-for-your-accountant/',
  '/wissen/einkaufsrechnung-mit-lieferung-abgleichen/',
  '/en/insights/check-invoices-against-receipts/',
  '/wissen/offene-betraege-nach-teilzahlung-pruefen/',
  '/en/insights/check-balances-after-part-payment/',
  '/wissen/unterlagen-fuer-den-monatsabschluss/',
  '/en/insights/prepare-the-month-end-handover/',
  '/wissen/datev-sandbox-lesetest-einordnen/',
  '/en/insights/understand-a-datev-sandbox-read-test/',
] as const satisfies readonly PagePath[];
const pageByPath = new Map(PAGE_REGISTRY.map((page) => [page.path, page]));
const legacyRedirects = JSON.parse(
  readFileSync(new URL('./legacy-redirects.json', import.meta.url), 'utf8'),
) as readonly { from: string; to: string }[];

function indexableText(page: PageDefinition): string {
  return JSON.stringify({
    seo: page.seo,
    editorial: page.editorial,
    hero: page.hero,
    sections: page.sections,
    faq: page.faq,
    finalCta: page.finalCta,
    footer: page.footer,
  });
}

function sortedAlternates(page: PageDefinition): readonly string[] {
  return getAbsoluteHreflangAlternates(page)
    .map(({ hreflang, href }) => `${hreflang}:${href}`)
    .sort();
}

describe('public service page registry', () => {
  it('publishes the agreed routes and passes registry validation', () => {
    expect(PAGE_REGISTRY).toHaveLength(REQUIRED_PATHS.length + 68);
    expect(PUBLIC_PAGE_PATHS).toEqual(expect.arrayContaining([...REQUIRED_PATHS]));
    expect(validatePageRegistry()).toEqual([]);
  });

  it('keeps metadata, H1s, paths and canonical URLs complete and unique', () => {
    const uniqueFields = [
      PAGE_REGISTRY.map((page) => page.key),
      PUBLIC_PAGE_PATHS,
      PAGE_REGISTRY.map((page) => page.seo.title),
      PAGE_REGISTRY.map((page) => page.seo.description),
      PAGE_REGISTRY.map((page) => page.hero.h1).filter(h1 => h1 !== 'Workflows'),
      PAGE_REGISTRY.map(getCanonicalUrl),
    ];
    for (const values of uniqueFields) {
      expect(new Set(values).size).toBe(values.length);
      expect(values.every((value) => value.trim().length > 0)).toBe(true);
    }
    expect(PAGE_REGISTRY.filter(page => page.hero.h1 === 'Workflows').map(page => page.path).sort())
      .toEqual(['/en/cases/', '/workflows/']);
    for (const page of PAGE_REGISTRY) {
      expect(page.seo.canonicalPath, page.key).toBe(page.path);
      expect(getCanonicalUrl(page)).toBe(new URL(page.path, 'https://www.hugomenz.de/').href);
      expect(page.lang).toBe(page.path.startsWith('/en/') ? 'en' : 'de');
      expect(page.locale).toBe(page.lang === 'de' ? 'de_DE' : 'en_GB');
      expect(page.seo.robots).toBe('index,follow');
    }
  });

  it('rejects a third page with the bilingual directory heading', () => {
    const pages = PAGE_REGISTRY.map(page => page.key === 'home-de'
      ? { ...page, hero: { ...page.hero, h1: 'Workflows' } }
      : page);
    expect(validatePageRegistry(pages)).toContain('Duplicate H1: Workflows');
  });

  it('rejects an intermediate breadcrumb without a crawlable destination', () => {
    const page = getPageByKey('angular-development-de');
    const invalidPage: PageDefinition = {
      ...page,
      breadcrumbs: [
        { label: 'Startseite', path: '/' },
        { label: 'Leistungen' },
        { label: 'Angular', path: page.path },
      ],
    };
    const registry = PAGE_REGISTRY.map((entry) => entry.key === page.key ? invalidPage : entry);
    expect(validatePageRegistry(registry)).toContain(
      'Intermediate breadcrumb is missing a path for angular-development-de: Leistungen',
    );
  });

  it('links only to public pages and existing section anchors', () => {
    for (const page of PAGE_REGISTRY) {
      for (const link of getPageLinks(page)) {
        expect(link.label.trim(), `${page.key} link label`).not.toBe('');
        const destination = new URL(link.href, getCanonicalUrl(page));
        if (destination.origin !== 'https://www.hugomenz.de') continue;
        if (link.download) {
          expect(existsSync(new URL(`../../public${destination.pathname}`, import.meta.url)), link.href).toBe(true);
          continue;
        }
        const target = pageByPath.get(destination.pathname as PagePath);
        expect(target, `${page.key}: ${link.href}`).toBeDefined();
        if (target && destination.hash) {
          const anchors = new Set([
            'contact-form', 'content', 'contact', 'main-content', 'top',
            ...target.sections.map((section) => section.id),
            ...target.sections.flatMap((section) => (section.items ?? []).map((item) => item.id)),
            ...(target.workflowOverview ? ['workflow'] : []),
            ...(target.faq ? [target.faq.id] : []),
          ]);
          expect(anchors.has(destination.hash.slice(1)), `${page.key}: ${link.href}`).toBe(true);
        }
      }
      for (const breadcrumb of page.breadcrumbs) {
        if (breadcrumb.path) expect(pageByPath.has(breadcrumb.path), page.key).toBe(true);
      }
    }
  });

  it('keeps legacy redirects outside the registry and resolves them without chains', () => {
    const workflowAliases = legacyRedirects.filter(({ from }) => from.startsWith('/faelle/'));
    expect(workflowAliases).toHaveLength(77);
    for (const { from, to } of workflowAliases) {
      expect(to).toBe(from.replace('/faelle/', '/workflows/'));
    }
    expect(PAGE_REGISTRY.some(page => page.path.startsWith('/faelle/'))).toBe(false);
    expect(new Set(legacyRedirects.map(({ from }) => from)).size).toBe(legacyRedirects.length);
    for (const { from, to } of legacyRedirects) {
      expect(pageByPath.has(from as PagePath), from).toBe(false);
      expect(pageByPath.has(to as PagePath), `${from} -> ${to}`).toBe(true);
      expect(from).not.toBe(to);
      expect(from).toMatch(/^\/.*\/$/);
      expect(to).toMatch(/^\/(?:.*\/)?$/);
    }
  });
});

describe('bilingual pages', () => {
  it('publishes reciprocal language pairs, with German as x-default', () => {
    const translated = PAGE_REGISTRY.filter((page) => page.seo.alternates?.length);
    expect(translated).toHaveLength(220);
    expect(PAGE_REGISTRY).toHaveLength(221);
    expect(PAGE_REGISTRY.filter(page => page.lang === 'de')).toHaveLength(111);
    expect(PAGE_REGISTRY.filter(page => page.lang === 'en')).toHaveLength(110);
    for (const page of translated) {
      const alternates = getAbsoluteHreflangAlternates(page);
      expect(new Set(alternates.map(({ hreflang }) => hreflang))).toEqual(
        new Set(['de-DE', 'en', 'x-default']),
      );
      expect(alternates).toHaveLength(3);
      const german = alternates.find(({ hreflang }) => hreflang === 'de-DE')!;
      const english = alternates.find(({ hreflang }) => hreflang === 'en')!;
      const fallback = alternates.find(({ hreflang }) => hreflang === 'x-default')!;
      expect(fallback.path).toBe(german.path);
      expect(pageByPath.get(german.path)?.lang).toBe('de');
      expect(pageByPath.get(english.path)?.lang).toBe('en');
      expect([german.path, english.path]).toContain(page.path);
      expect(sortedAlternates(pageByPath.get(german.path)!)).toEqual(sortedAlternates(page));
      expect(sortedAlternates(pageByPath.get(english.path)!)).toEqual(sortedAlternates(page));
      const languageLinks = (page.header?.navigation ?? [])
        .filter((link) => link.lang && link.lang !== page.lang);
      expect(languageLinks, page.key).toHaveLength(1);
      for (const link of languageLinks) {
        expect(link.href).toBe(page.lang === 'de' ? english.path : german.path);
      }
    }
  });

  it('links the same n8n retry test in both languages', () => {
    const german = getPageByKey('n8n-consulting-stuttgart');
    const english = getPageByKey('process-automation-en');
    const germanTest = german.sections.find((section) => section.id === 'n8n-reparatur-test');
    const englishTest = english.sections.find((section) => section.id === 'n8n-repair-test');

    expect(german.header?.languagePath).toBe('/en/process-automation/#n8n-repair-test');
    expect(englishTest?.links).toContainEqual(expect.objectContaining({
      href: '/n8n-beratung-stuttgart/#n8n-reparatur-test',
      lang: 'de',
    }));
    expect(germanTest?.evidence?.src).toBeTruthy();
    expect(englishTest?.evidence?.src).toBe(germanTest?.evidence?.src);
    expect(english.header?.languagePath).toBe('/leistungen/prozessautomatisierung/');
  });

  it('links the real Stuttgart translations and leaves n8n consulting DE-only', () => {
    const de = getPageByKey('stuttgart');
    const en = getPageByKey('stuttgart-en');
    expect(de.header?.languagePath).toBe(en.path);
    expect(en.header?.languagePath).toBe(de.path);
    expect(sortedAlternates(de)).toEqual(sortedAlternates(en));
    const repair = getPageByKey('n8n-consulting-stuttgart');
    expect(repair.lang).toBe('de');
    expect(repair.seo.alternates).toBeUndefined();
    for (const page of [de, en, repair]) {
      expect(page.heroOnlyContact).toBe(true);
      expect(page.hero.primaryCta).toEqual(page.finalCta.action);
      expect(page.hero.secondaryCta).toBeUndefined();
      expect(page.serviceAreaServed).toEqual(['Stuttgart', 'Region Stuttgart']);
      expect(page.seo.title).not.toMatch(/IT.Dienstleistungen|IT services|IT.Beratung/i);
    }
    for (const page of [de, en]) {
      const content = indexableText(page);
      for (const word of ['Dolibarr', 'WISO MeinBüro', 'sevdesk', 'n8n', 'Make', 'Mistral Studio', 'MCP', 'API', 'Angular', 'Playwright']) expect(content).toContain(word);
      expect(page.sections[0].items).toHaveLength(5);
      expect(page.sections[0].items?.every(item => !!item.link)).toBe(true);
      expect(content).not.toMatch(/DATEV|Lexware|Power Automate|zertifiziert|certified|IT.Beratung/);
    }
  });
});

describe('cases and the e-invoice sample', () => {
  it('keeps seven distinct editorial covers and one native kit preview in both languages', () => {
    for (const key of ['cases-de', 'cases-en'] as const) {
      const allSections = getPageByKey(key).sections;
      const cards = allSections
        .filter(({ id }) => id === 'cases')
        .flatMap(({ items }) => items ?? []);
      expect(cards).toHaveLength(8);
      expect(cards.find(item => item.id === 'kit-check')?.preview?.src).toBe('/workflow-evidence/captures/kit-review.png');
      const coverPaths = new Set<string>();
      for (const item of cards.filter(item => item.id !== 'kit-check')) {
        expect(item.link?.href, item.title).toBeTruthy();
        expect(item.cover?.title.every((line) => line.trim().length > 0), item.title).toBe(true);
        const imagePath = item.cover?.image.src;
        expect(imagePath, item.title).toMatch(/^\/case-evidence\/cover-.+\.webp$/);
        coverPaths.add(imagePath!);
        expect(
          existsSync(new URL(`../../public${imagePath}`, import.meta.url)),
          item.title,
        ).toBe(true);
      }
      expect(coverPaths.size, key).toBe(7);
    }
  });

  it('publishes the tested XML with the number, currency and gross amount displayed on the detail page', () => {
    const sample = readFileSync(new URL('../../public/case-evidence/demo-av-104-ubl.xml', import.meta.url), 'utf8');
    for (const key of ['e-invoice-de', 'e-invoice-en'] as const) {
      const items = getPageByKey(key).sections.find(({ id }) => id === 'result')?.items ?? [];
      expect(items).toHaveLength(3);
      expect(sample).toContain(`<cbc:ID>${items[0].body}</cbc:ID>`);
      expect(sample).toContain(`<cbc:DocumentCurrencyCode>${items[1].body}</cbc:DocumentCurrencyCode>`);
      expect(sample).toContain(`<cbc:TaxInclusiveAmount currencyID="${items[1].body}">${items[2].body?.replace(',', '.')}</cbc:TaxInclusiveAmount>`);
    }
  });
});

describe('workflow catalogue and evidence', () => {
  it('keeps the same seven original images in both languages of the Tryton reversal', () => {
    const files = [
      ['ledger-1440', 'd731a4a69f578f0a69629ca1a26ff03ddf9eaf7b16bc129a6fb3fe32d71cf137'],
      ['draft-1440', 'daed84a3c27b1c3fbd00f5e3abafe2bc5a1beff26ed47981992ba265afe4fe45'],
      ['posted-1440', 'b1f02c2232f44de3cb09243dbc9a2a4e3cd44e89608c3239e0b80b77860a776b'],
      ['cancelled-1440', '116f86666371fba72bd2d72a6f6189ac10530a4c0606acbc9937c9d837ad6e5e'],
      ['move-1-1440', '0a859401b4498191da7f3ad3b58ea029deeef0643cdfcbe025e4b1759260dbfb'],
      ['move-2-1440', '79e8128d6048ec465f49f033ed161e0ef2c86f9f7b9289e3ba0e02f865edc12b'],
      ['mcp-1280', 'b1989c5a8109b355ee88d3692cd369c1cf803a5a205ab2ca7adec3b2ef8c06ca'],
    ];
    for (const language of ['de', 'en'] as const) {
      const page = getPageByKey(`workflow-tryton-invoice-reversal-${language}`);
      const overview = page.workflowOverview!;
      const [, , sequence, read] = page.sections;
      expect(overview.evidenceKind).toBe('local-check');
      expect(sequence.captures).toHaveLength(5);
      expect(read.id).toBe('read-check');
      const images = ['image' in overview ? overview.image : undefined, ...sequence.captures!, read.evidence];
      expect(images.map(image => image?.src)).toEqual(files.map(([name]) => `/workflow-evidence/tryton-invoice/${name}.png`));
      for (const [index, image] of images.entries()) {
        const png = readFileSync(new URL(`../../public${image!.src}`, import.meta.url));
        expect(createHash('sha256').update(png).digest('hex')).toBe(files[index][1]);
        expect([image!.width, image!.height]).toEqual([png.readUInt32BE(16), png.readUInt32BE(20)]);
      }
    }
  });

  it('links all 38 cases to a walkthrough and their recorded results', () => {
    for (const language of ['de', 'en'] as const) {
      const catalogue = getPageByKey(`cases-${language}`);
      const cards = catalogue.sections.filter(({ id }) => id !== 'wiso-manual').flatMap(({ items }) => items ?? []);
      const destinations = cards.map(({ link }) => link?.href as PagePath);
      expect(new Set(destinations).size).toBe(38);
      const reversal = getPageByKey(`workflow-tryton-invoice-reversal-${language}`).path;
      expect(destinations.filter(path => path === reversal)).toHaveLength(1);
      const unloading = getPageByKey(`workflow-stuttgart-unloading-${language}`).path;
      expect(destinations.filter(path => path === unloading)).toHaveLength(1);
      expect(destinations.filter(path => path !== unloading)).toHaveLength(37);
      const bundle = getPageByKey(`workflow-bundle-stock-${language}`).path;
      expect(destinations.filter(path => path === bundle)).toHaveLength(1);
      const handover = getPageByKey(`workflow-property-handover-${language}`).path;
      expect(destinations.filter(path => path === handover)).toHaveLength(1);
      expect(destinations.filter(path => path !== handover)).toHaveLength(37);
      expect(destinations.filter(path => path !== getPageByKey(`workflow-work-reports-${language}`).path)).toHaveLength(37);
      expect(destinations.every((path) => !path.includes('#'))).toBe(true);
      expect(destinations.some(path => path.includes('/hubspot/'))).toBe(false);
      expect(pageByPath.get(language === 'de' ? '/workflows/hubspot/freigabeaufgabe/' : '/en/cases/hubspot/review-task/')?.workflowOverview).toBeTruthy();
      for (const path of destinations) {
        const detail = pageByPath.get(path)!;
        const overview = detail.workflowOverview!;
        expect(detail.lang, path).toBe(language);
        expect(overview.caption, path).toBeTruthy();
        const [steps, results] = detail.sections;
        const isAccessCheck = detail.key === `workflow-lexware-access-${language}`;
        if (!isAccessCheck) {
          expect(steps.id, path).toBe('steps');
          expect(steps.ordered, path).toBe(true);
          expect(steps.intro, path).toBeTruthy();
          expect(steps.items?.length, path).toBeGreaterThanOrEqual(4);
          expect(steps.items?.every(({ title, body }) => title && body), path).toBe(true);
          expect(results.id, path).toBe('result');
          expect(results.intro, path).toBeTruthy();
          expect(results.items?.length, path).toBeGreaterThanOrEqual(2);
        }
        if ([bundle, unloading, handover].includes(path)) {
          expect(overview.evidenceKind).toBe('n8n-editor');
          expect(overview).toHaveProperty('image');
          expect(overview).toHaveProperty('parts.length', path === handover ? 5 : 3);
          expect(overview.resultPanel?.rows).toHaveLength(3);
          expect(results.captures).toHaveLength(2);
          expect(results.items).toHaveLength(path === handover ? 5 : 3);
          if (path === bundle) {
            const report = detail.sections.find(section => section.id === 'limits')?.evidence;
            expect(report?.src).toBe('/workflow-evidence/captures/bundle-stock-readback.png');
            expect(report?.caption).toContain('SQLite');
          } else if (path === unloading) {
            expect(overview.caption).toContain(language === 'de' ? '35 Meldungen' : '35 updates');
            expect(results.intro).toContain('n8n 2.50.7');
          } else {
            expect(overview.caption).toContain(language === 'de' ? 'Keine Verbindung zu etg24' : 'No connection to etg24');
          }
          continue;
        }
        if (detail.key === `workflow-work-reports-${language}`) {
          expect(overview.evidenceKind).toBe('n8n-editor');
          expect(overview).toHaveProperty('image.src', '/workflow-evidence/work-reports/canvas.png');
          expect(overview).toHaveProperty('parts.length', 3);
          expect(results.captures).toHaveLength(12);
          expect(results.items).toHaveLength(3);
          expect(results.intro).toContain('n8n 2.50.7');
          expect(results.items?.[0].body).toContain('B-11');
          continue;
        }
        if (isAccessCheck) {
          expect(detail.sections).toHaveLength(0);
          expect(overview).toHaveProperty('image.src', '/workflow-evidence/lexware-contacts.png');
          expect(overview.accessCheck?.rows.map(row => row.http)).toEqual([401, 200, 200]);
          expect(overview.accessCheck?.decision).toBeTruthy();
          expect(overview.accessCheck?.keyList.src).toBe('/workflow-evidence/lexware-key-list.png');
          continue;
        }
        if (detail.key === 'workflow-tryton-drafts-' + language) {
          expect(overview).toHaveProperty('image.src', '/workflow-evidence/tryton-drafts.jpg');
          expect(results.evidence?.src).toBe('/workflow-evidence/tryton-readback.jpg');
          continue;
        }
        const captures = detail.sections.flatMap((section) => section.captures ?? []);
        const batch = ['make-installation', 'make-extra-cleaning', 'make-drying', 'make-rental']
          .some(id => detail.key === `workflow-${id}-${language}`);
        if (detail.key === 'workflow-tryton-complaint-' + language) {
          expect(captures.map(({ src }) => src)).toEqual([
            '/workflow-evidence/tryton/complaint-list.png', '/workflow-evidence/tryton/conflict-log.png',
          ]);
        } else if (batch) {
          expect(captures).toHaveLength(1);
          expect(results.editorialProof?.length).toBeGreaterThanOrEqual(4);
          expect(overview.evidenceKind).toBe('make-editor');
        } else {
          expect(new Set(captures.map(({ src }) => src)).size, path).toBeGreaterThanOrEqual(path.includes('/dolibarr/') ? 2 : 5);
        }
        for (const { src, alt, caption, width, height } of captures) {
          expect(existsSync(new URL(`../../public${src}`, import.meta.url)), src).toBe(true);
          expect([alt, caption].every((text) => text.trim()), src).toBe(true);
          expect(width, src).toBeGreaterThan(0);
          expect(height, src).toBeGreaterThan(0);
        }
        if ('image' in overview) {
          expect(existsSync(new URL(`../../public${overview.image.src}`, import.meta.url))).toBe(true);
        } else {
          expect(overview.stages.length).toBeGreaterThanOrEqual(4);
        }
      }
    }
  });

  it('shows WISO manual posting evidence without implying automated integration', () => {
    const source = '/workflow-evidence/wiso-buchungssaetze.jpg';
    const jpeg = readFileSync(new URL('../../public' + source, import.meta.url));
    expect(createHash('sha256').update(jpeg).digest('hex')).toBe('73638b0e726f574ac71a88af13ce09963f596ba25cf1b3c4e1a46e180f94e291');
    for (const lang of ['de', 'en'] as const) {
      const accounting = getPageByKey(lang === 'de' ? 'buchhaltung-de' : 'buchhaltung-en');
      const detail = getPageByKey(lang === 'de' ? 'workflow-wiso-de' : 'workflow-wiso-en');
      const catalogue = getPageByKey(lang === 'de' ? 'cases-de' : 'cases-en');
      const card = accounting.sections[0].items![3];
      expect(card.id).toBe('wiso');
      expect(card.link?.href).toBe(detail.path);
      expect(card.preview).toMatchObject({ src: source, width: 2048, height: 320 });
      expect(card.cover?.platformName).toBe('WISO MeinBüro');
      expect(getPageLinks(catalogue).some(link => link.href === detail.path)).toBe(true);
      expect(detail.workflowOverview).toMatchObject({ image: card.preview });
      expect(detail.seo.title).not.toContain('Workflow');
      expect(detail.hero.kicker).toMatch(/manueller UI-Test|manual UI test/i);
      const text = JSON.stringify(detail);
      for (const account of ['4930', '1576', '70010']) expect(text).toContain(account);
      expect(text).toMatch(/kein API-Import|no API import/i);
      expect(text).toMatch(/17[,.]85/);
      const rows = detail.sections.find(section => section.id === 'result')!.items!;
      const separate = rows.filter(row => /77[,.]11/.test(row.body ?? ''));
      expect(separate).toHaveLength(1);
      expect(separate[0].title).toMatch(lang === 'de' ? /Früherer.*ohne Screenshot/ : /Earlier.*no screenshot/);
      expect(separate[0].body).toMatch(lang === 'de' ? /nicht gebucht/ : /was not posted/);
      expect(separate[0].body).not.toMatch(/4930|1576|70010|REST/);
      expect(text).not.toMatch(/docs\.google|app\.meinbuero\.de|6086109|RG2024027/);
    }
  });

  it('shows original n8n node evidence in local and archived cases', () => {
    for (const lang of ['de', 'en'] as const) {
      const cards = getPageByKey(`cases-${lang}`).sections.find(({ id }) => id === 'cases')!.items!;
      expect(cards).toHaveLength(8);
      for (const card of cards) {
        expect(card.preview).toBeTruthy();
        const overview = pageByPath.get(card.link!.href as PagePath)!.workflowOverview!;
        if (card.id === 'retry-repair') {
          expect(overview.evidenceKind).toBe('local-check');
          continue;
        }
        expect(overview.evidenceKind).toBe('n8n-editor');
        if (!('image' in overview) || !overview.parts) throw new Error('missing editor evidence');
        expect(overview.parts).toHaveLength(2);
        if (card.id === 'kit-check') {
          expect(overview.parts[0].src).toBe('/workflow-evidence/captures/kit-review.png');
          expect(overview.caption).toMatch(/lokal|local/i);
        } else {
          expect(overview.parts[0].src).toMatch(/-nodes\.png$/);
        }
        expect(overview.parts[1].src).toMatch(/captures\//);
        for (const part of overview.parts) expect(existsSync(new URL(`../../public${part.src}`, import.meta.url))).toBe(true);
      }
    }
  });

  it('replays the eight local examples and checks the actual changes and repeat paths', () => {
    const script = fileURLToPath(new URL('../../../../examples/power-automate/replay.mjs', import.meta.url));
    const actual = JSON.parse(execFileSync(process.execPath, [script], { encoding: 'utf8' }));
    expect(actual).toEqual(replay);
    expect(Object.keys(actual['form-intake'].requests)).toEqual(['FORM-PORTFOLIO-1']);
    expect(actual['form-intake'].decisions).toEqual(['Record created', 'Missing required information', 'Duplicate suppressed']);
    expect(actual['attachment-intake']).toEqual({
      beforeRetry: { files: 1, rows: 0 },
      fileWrites: 1,
      files: ['visitor-guide.txt'],
      register: {
        'MAIL-601': { status: 'Saved', destination: 'visitor-guide.txt' },
        'MAIL-602': { status: 'Review', destination: '' },
      },
    });
    expect(actual['document-routing']).toEqual({
      rowsBefore: 1, rowsAfter: 3,
      records: { 'DOC-301': 'Valid', 'DOC-302': 'Review — missing Description', 'DOC-303': 'Review — malformed JSON' },
    });
    expect(actual.reconciliation.register).toMatchObject([
      { expected: 3, delivered: 3 }, { id: 'R-101', issue: 'Duplicate' }, { id: 'R-102', issue: 'Missing' },
      { expected: 2, delivered: 2 }, { id: 'R-202', issue: 'Missing' }, { id: 'R-209', issue: 'Unexpected' },
    ]);
    expect(actual['review-queue'].queue).toEqual({
      'REV-501': 'Accepted', 'REV-502': 'More information', 'REV-503': 'Awaiting review',
    });
    expect(Object.keys(actual['review-queue'].history)).toEqual(['REV-501-01', 'REV-502-01']);
    expect(actual['duplicate-recovery']).toEqual({
      repeat: 'Duplicate suppressed', fault: 'Invalid column', rowsBeforeRetry: 0, retry: 'Saved',
      register: { 'GUARD-601': 'Open', 'GUARD-602': 'Open' },
    });
    expect(actual['overdue-tasks']).toEqual({ day: '2026-12-10', changes: [1, 0], flagged: ['TASK-701'] });
    expect(actual['operations-summary']).toMatchObject({
      file: 'Operations-2026-12-10.txt', files: 1, decisions: ['Create report', 'Keep existing report'],
      lines: ['Operations summary 2026-12-10', 'Total: 3', 'Open: 2', 'Closed: 1', 'Unresolved: TASK-701, TASK-703'],
    });
  });

  it('separates local output, practice screenshots and read-only Teams designs in both languages', () => {
    for (const language of ['de', 'en'] as const) {
      const catalogue = getPageByKey(`cases-${language}`);
      const cards = catalogue.sections.find(({ id }) => id === POWER_AUTOMATE_SECTION)?.items ?? [];
      expect(cards).toHaveLength(8);
      expect(new Set(cards.map(({ link }) => link?.href)).size).toBe(8);
      expect(new Set(cards.map(({ cover }) => cover?.image.src)).size).toBe(8);
      expect(catalogue.sections.some(({ id }) => id === 'power-automate-reviews')).toBe(false);
      const paths = new Set<string>();
      for (const card of cards) {
        expect(card.label).toMatch(/Historische Übung · separate lokale Simulation|Historical exercise · separate local simulation/);
        expect(card.previewResult).toMatch(/kein neuer Konnektortest|no new connector test/);
        expect(card.preview?.src).toMatch(/-part-01\.png$/);
        expect(card.cover?.platform?.name).toBe('Microsoft Power Automate');
        for (const asset of [card.cover?.image.src, card.cover?.platform?.src]) {
          expect(existsSync(new URL(`../../public${asset}`, import.meta.url)), asset).toBe(true);
        }
        const detail = pageByPath.get(card.link?.href as PagePath)!;
        const overview = detail.workflowOverview!;
        expect(detail.lang).toBe(language);
        expect(detail.hero.kicker).toContain(language === 'de'
          ? 'Microsoft-Verbindungen lokal simuliert' : 'Microsoft connections simulated locally');
        expect(detail.hero.kicker).not.toContain('Mocked adapter');
        expect(detail.hero.lead).toContain(language === 'de'
          ? 'Die Übung vom 11. Dezember 2026 lief separat mit fiktiven Daten.'
          : 'The exercise on 11 December 2026 used fictional data and ran separately.');
        expect(overview.resultLinkLabel).toBe(language === 'de' ? 'Zum lokalen Test' : 'See the local test');
        expect(overview.caption).toMatch(/14\.? De[cz]ember 2026/);
        const [steps, local, screenshots] = detail.sections;
        expect(steps.id).toBe('steps');
        expect(steps.items).toHaveLength(4);
        const id = card.id!.slice('power-automate-'.length) as keyof typeof replay;
        if (!('image' in overview) || !overview.parts) throw new Error(`Missing expanded flow for ${id}`);
        expect(overview.parts.length).toBeGreaterThanOrEqual(2);
        expect(overview.featuredPart).toBeGreaterThan(0);
        expect(overview.featuredPart).toBeLessThanOrEqual(overview.parts.length);
        for (const [i, image] of [overview.image, ...overview.parts].entries()) {
          const suffix = i === 0 ? 'flow' : `part-${String(i).padStart(2, '0')}`;
          expect(image.src).toBe(`/workflow-evidence/power-automate/${id}-${suffix}.png`);
          expect(image.alt.trim()).toBeTruthy();
          const file = readFileSync(new URL(`../../public${image.src}`, import.meta.url));
          expect([file.readUInt32BE(16), file.readUInt32BE(20)]).toEqual([image.width, image.height]);
          paths.add(image.src);
        }
        expect(local.id).toBe('result');
        expect(local.items).toHaveLength(3);
        expect(local.captures).toBeUndefined();
        expect(local.codeExample?.code).toBe(JSON.stringify(replay[id], null, 2));
        expect(screenshots.id).toBe('screenshots');
        expect(screenshots.intro).toMatch(/11\.? De[cz]ember 2026/);
        expect(screenshots.captures).toHaveLength(6);
        for (const [i, capture] of screenshots.captures!.entries()) {
          const role = ['input', 'decision', 'before', 'after', 'run', 'edge'][i];
          expect(capture.src).toBe(`/workflow-evidence/power-automate/${id}-${role}.png`);
          const png = readFileSync(new URL(`../../public${capture.src}`, import.meta.url));
          expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([capture.width, capture.height]);
          paths.add(capture.src);
        }
      }
      expect(paths.size).toBe(8 + 29 + 48);
    }
  });

  it('shows the saved Gmail run next to the subject and observed output', () => {
    for (const language of ['de', 'en'] as const) {
      const page = getPageByKey(`workflow-invoice-mail-${language}`);
      const results = page.sections.find(({ id }) => id === 'result');
      expect(results?.intro).toMatch(/n8n Cloud.*5/);
      expect(results?.items).toContainEqual(expect.objectContaining({ body: 'Buchhaltung n8n TEST BK-20261206-01' }));
      expect(results?.items?.[1]?.body).toContain('TESTMAIL_GEFUNDEN');
      expect(results?.captures?.map(({ src }) => src)).toContain('/workflow-evidence/n8n-gmail-execution.webp');
      expect(results?.captures?.map(({ src }) => src)).toContain('/workflow-evidence/captures/gmail-json.webp');
      const label = language === 'de' ? 'Konfiguration im Überblick' : 'Configuration summary';
      const summaries = results!.captures!.filter(image => image.title?.startsWith(label));
      expect(summaries.map(image => image.src)).toEqual(
        ['search', 'rule', 'fallback'].map(key => `/workflow-evidence/captures/gmail-${key}.webp`),
      );
      for (const image of summaries) expect(image.alt).toBe(image.title);
      expect(summaries[2].caption).toContain('TESTMAIL_FEHLT');
      expect(summaries[2].caption).toMatch(language === 'de' ? /Lauf 5.*nicht/ : /Run 5 did not/);
    }
  });

  it('publishes only Mistral Studio tests and preserves six labelled historical local test routes', () => {
    for (const language of ['de', 'en'] as const) {
      const collection = getPageByKey(`mistral-cases-${language}`);
      const catalogue = getPageByKey(`cases-${language}`);
      const items = collection.sections[0].items ?? [];
      const local = mistralWorkflowCards(language).filter(item => !item.preview);
      expect(collection.sections.some(({ id }) => id === 'local')).toBe(false);
      expect(catalogue.sections.some(({ id }) => id === 'mistral-local')).toBe(false);
      expect(items).toHaveLength(3);
      expect(items[0]).toMatchObject({id: 'studio-invoice', preview: {src: '/workflow-evidence/mistral-studio-invoice.webp'}});
      expect(items[0].link?.href).toMatch(/#invoice-ocr$/);
      expect(items.slice(1).map(item=>item.id)).toEqual(catalogue.sections.find(({ id }) => id === 'mistral-workflows')?.items?.map(item=>item.id));
      expect(local).toHaveLength(6);
      for (const item of [...items.slice(1), ...local]) {
        const detail = pageByPath.get(item.link?.href as PagePath)!;
        const results = detail.sections.find(({ id }) => id === 'result');
        expect(results?.codeExample?.code).toContain('"result"');
        expect(results?.links?.some(({ href }) => /lab\.test\.mjs#L\d+-L\d+$/.test(href))).toBe(true);
        expect(detail.hero.kicker).toContain(item.label);
        const overview = detail.workflowOverview!;
        if (item.preview) {
          expect(item.preview.src).toMatch(/mistral-studio-/);
          expect('image' in overview && overview.image.src).toBe(item.preview.src);
          expect(item.label).toMatch(/manueller Test|manual test/);
        } else {
          expect(item.cover).toBeUndefined();
          expect(overview.evidenceKind).toBe('local-check');
          expect(item.label).toMatch(/In Vorbereitung|In preparation/);
        }
      }
      expect(getPageLinks(getPageByKey(`github-copilot-${language}`)).some(({ href }) => href === collection.path)).toBe(true);
    }
  });
});

describe('MCP projects', () => {
  it('links from the automation test notes to all three documented proofs in each language', () => {
    for (const language of ['de', 'en'] as const) {
      const page = getPageByKey(`mcp-projects-${language}`);
      expect(page.sections.map(({ id }) => id)).toEqual([
        'runbook-search', 'csv-reconcile', 'action-review',
      ]);
      for (const section of page.sections) {
        expect(section.codeExample?.code).toContain('"result"');
        expect(section.links?.[0].href).toMatch(new RegExp(`#${section.id}$`));
      }
      const service = getPageByKey(`github-copilot-${language}`);
      const gallery = getPageByKey(`cases-${language}`);
      expect(getPageLinks(service).some(({ href }) => href === page.path)).toBe(true);
      expect(page.breadcrumbs.at(-2)?.path).toBe(service.path);
      expect(gallery.hero.secondaryCta?.href).not.toBe(page.path);
      expect(gallery.sections[0].layout).toBe('cards');
    }
  });
});

describe('service positioning and contact intent', () => {
  it('keeps commercial examples concise without removing the scope of actual evidence', () => {
    for (const language of ['de', 'en'] as const) {
      const home = getPageByKey(`home-${language}`);
      const examples = home.sections.find(section => section.id === 'examples')!;
      expect(examples.intro).toBeUndefined();
      expect(examples.items).toHaveLength(3);
      const journal = getPageByKey(`workflow-receipt-journal-${language}`);
      expect(journal.hero.lead).toMatch(/Kein durchgängiger Telegram-Workflow geprüft|No end-to-end Telegram workflow was tested/);
      expect(journal.seo.description).toMatch(/Kein durchgängiger Telegram-Workflow geprüft|No end-to-end Telegram workflow was tested/);
      const journalOverview = journal.workflowOverview;
      if (!journalOverview || !('image' in journalOverview)) throw new Error('Missing receipt journal canvas');
      expect(journalOverview.image.alt).toMatch(/Telegram-Eingang und separatem Testpfad|Telegram intake and a separate test path/);
      const crm = getPageByKey(`workflow-hubspot-${language}`);
      expect(crm.hero.kicker).toMatch(/Testansicht · keine ausgeführte Aufgabe|Test preview · no task executed/);
      for (const id of ['knowledge-search', 'batch-review', 'order-tool'] as const) {
        const local = getPageByKey(`workflow-${id}-${language}`);
        expect(local.hero.h1).not.toMatch(/Mistral Embed|Mistral Batch API|Function Calling|function calling/);
        expect(local.hero.lead).toMatch(/ohne Mistral-Verbindung|without a Mistral connection/);
      }
    }
  });

  it('links straight to workflow examples and keeps Angular evidence reachable from About', () => {
    for (const [lang, labels] of [
      ['de', ['Leistungen', 'Workflows', 'Wissen', 'Kontakt']],
      ['en', ['Services', 'Workflows', 'Insights', 'Contact']],
    ] as const) {
      const home = getPageByKey(`home-${lang}`);
      const automation = getPageByKey(`process-automation-${lang}`);
      const cases = getPageByKey(`cases-${lang}`);
      expect(cases.hero.h1).toBe('Workflows');
      const about = getPageByKey(`about-hugo-martin-${lang}`);
      const navigation = home.header?.navigation.filter((link) => !link.lang);
      expect(navigation?.map((link) => link.label)).toEqual(labels);
      expect(navigation?.slice(0, 2).map((link) => link.href)).toEqual([
        getPageByKey(`services-overview-${lang}`).path,
        cases.path,
      ]);
      expect(getPageLinks(about).map(({ href }) => href)).toContain(getPageByKey(`angular-development-${lang}`).path);

      const accounting = getPageByKey(`buchhaltung-${lang}`);
      expect(home.hero.services?.map(link => link.href)).toEqual([
        automation.path,
        getPageByKey(`angular-development-${lang}`).path,
        getPageByKey(`angular-development-${lang}`).path + '#navigation-qa',
      ]);
      expect(accounting.hero.secondaryCta?.href).toBe(getPageByKey(`workflow-make-document-review-${lang}`).path);
      expect(home.hero.sectionLinks).toBeUndefined();
      expect(cases.sections.map(s=>s.id)).toEqual(expect.arrayContaining(['cases','make-workflows','mistral-workflows',POWER_AUTOMATE_SECTION]));
      const examples = home.sections.find(section => section.id === 'examples')!;
      expect(examples.items?.map(item => item.id)).toEqual(['dolibarr-order', 'e-invoice-home', 'journal-delivery-home']);
      expect(getPageLinks(home).some(link => link.href === getPageByKey(`workflow-receipt-journal-${lang}`).path)).toBe(true);
      expect(getPageLinks(cases).some(link => link.href === getPageByKey(`workflow-retry-repair-${lang}`).path)).toBe(true);
      expect(home.hero.primaryCta).toEqual({ href: cases.path, label: lang === 'de' ? 'Workflows ansehen' : 'View workflows' });
      expect(home.hero.secondaryCta).toMatchObject({ href: '#contact-form', contactContext: 'general' });
      expect((examples.links ?? []).map(link => link.href)).not.toContain(cases.path);
      expect(automation.sections.flatMap(section => section.items ?? []).some(i => i.link?.href === accounting.path)).toBe(true);

      for (const parent of [home, automation]) {
        const destinations = new Set(getPageLinks(parent).map((link) => link.href));
        expect(destinations.has(cases.path), parent.key).toBe(true);
      }
      const notes = getPageByKey(`github-copilot-${lang}`);
      expect(getPageLinks(automation).map(link => link.href)).toContain(notes.path);
      expect(getPageLinks(notes).map(link => link.href)).toContain(getPageByKey(`mistral-cases-${lang}`).path);
      expect(notes.breadcrumbs.at(-2)?.path).toBe(automation.path);
      expect(notes.schemaKinds).toContain('CollectionPage');
      expect(notes.schemaKinds).not.toContain('Service');
      const titles = lang === 'de' ? ['Prozessautomatisierung', 'Anwendungen', 'QA & Testautomatisierung']
        : ['Process automation', 'Applications', 'QA & test automation'];
      expect(home.hero.services?.map(link => link.label)).toEqual(titles);
      for (const page of [getPageByKey(`services-overview-${lang}`), about]) {
        const items = page.sections.find(section => ['angebot','offer','leistungen','services'].includes(section.id))!.items!;
        expect(items.map(item => item.title)).toEqual(titles);
        expect(items.map(item => item.link?.href)).toEqual(home.hero.services?.map(link => link.href));
      }
      for (const page of [home, about, automation, notes, getPageByKey(`services-overview-${lang}`)]) {
        expect(indexableText(page)).not.toMatch(/GitHub Copilot|Wann MCP sinnvoll ist|When MCP is useful|KI-Agenten & MCP|AI agents & MCP/i);
      }
    }
  });

  it('opens the shared contact form with the right service context', () => {
    const serviceContexts = [
      ['github-copilot-de', 'process-automation'], ['github-copilot-en', 'process-automation'],
      ['process-automation-de', 'process-automation'], ['process-automation-en', 'process-automation'],
    ] as const;
    for (const lang of ['de', 'en'] as const) {
      const page = getPageByKey(`angular-development-${lang}`);
      expect(page.hero.primaryCta).toMatchObject({
        href: '#contact-form', contactContext: 'angular', dataCta: 'contact-angular-' + lang,
      });
      expect(page.finalCta.action).toMatchObject({
        href: '#contact-form', contactContext: 'general', contactFormVariant: 'qa', dataCta: 'contact-qa-' + lang,
      });
    }
    for (const [key, context] of serviceContexts) {
      const page = getPageByKey(key);
      for (const action of [page.hero.primaryCta, page.finalCta.action]) {
        expect(action?.href, key).toBe('#contact-form');
        expect(action?.contactContext, key).toBe(context);
      }
    }
    for (const page of PAGE_REGISTRY) {
      for (const action of getPageLinks(page).filter((link) => link.href === '#contact-form')) {
        expect(['general', 'angular', 'copilot', 'process-automation']).toContain(
          action.contactContext ?? 'general',
        );
      }
    }
  });

  it('routes both n8n enquiries to process automation', () => {
    const german = getPageByKey('n8n-consulting-stuttgart');
    const english = getPageByKey('process-automation-en');
    const englishAction = english.sections
      .find((section) => section.id === 'n8n-repair-test')?.links
      ?.find((link) => link.href === '#contact-form');

    expect(german.hero.primaryCta?.label).toBe('Ablauf besprechen');
    expect(englishAction?.label).toBe('Discuss your workflow');
    for (const action of [german.hero.primaryCta, german.finalCta.action, englishAction]) {
      expect(action?.contactContext).toBe('process-automation');
      expect(action?.contactFormVariant).toBeUndefined();
    }
    expect(english.hero.primaryCta?.contactFormVariant).toBeUndefined();
    expect(english.finalCta.action.contactFormVariant).toBeUndefined();
  });

  it('keeps the current role factual and limits design-system work to Angular', () => {
    for (const lang of ['de', 'en'] as const) {
      const about = indexableText(getPageByKey(`about-hugo-martin-${lang}` as PageKey));
      expect(about).toContain('UX Engineer');
      expect(about).not.toContain('EPLAN');
      const angular = indexableText(getPageByKey(`angular-development-${lang}` as PageKey));
      expect(angular).toContain('Angular');
      expect(angular).toMatch(/Komponentenbibliothek|component librar/i);
      expect(angular).not.toMatch(/Figma|UX\/UI.Design|UX.design services|UI.design services/i);
    }
  });
});

describe('content trust guardrails', () => {
  // Match a specific proof row exactly once, on its own route. Other amounts stay in scope.
  const confirmedRows: Partial<Record<PageKey, {label: string; value: string}[]>> = {
    'workflow-make-drying-de': [
      { label: 'S7 D1/T1 · 120 kWh', value: '0,32 EUR/kWh' },
      { label: 'S7 D6/T6 · 120 kWh', value: '0,32 EUR/kWh' },
    ],
    'workflow-make-drying-en': [
      { label: 'S7 D1/T1 · 120 kWh', value: '0.32 EUR/kWh' },
      { label: 'S7 D6/T6 · 120 kWh', value: '0.32 EUR/kWh' },
    ],
    'article-order-review-de': [{ label: 'Betrag (vorgegebene Eingabe)', value: '170,00 €' }],
    'article-order-review-en': [{ label: 'Amount (supplied input)', value: '170.00 €' }],
    'article-belegjournal-de': [{ label: 'Gesamtbetrag laut Journal', value: '595,00 €' }],
    'article-belegjournal-en': [{ label: 'Total amount in journal', value: '595.00 €' }],
    'article-wiso-entries-de': [
      { label: 'Bürobedarf netto', value: '15,00 € · Soll 4930 / Haben 70010' },
      { label: 'Vorsteuer', value: '2,85 € · Soll 1576 / Haben 70010' },
      { label: 'Summe zum Abgleich', value: '17,85 € brutto' },
    ],
    'article-wiso-entries-en': [
      { label: 'Office supplies, net', value: '15.00 € · Debit 4930 / Credit 70010' },
      { label: 'Input VAT', value: '2.85 € · Debit 1576 / Credit 70010' },
      { label: 'Total for comparison', value: '17.85 € gross' },
    ],
    'article-dolibarr-draft-read-de': [
      { label: "Brutto im Entwurf", value: "202,30 €" },
      { label: "Höherer Sollbetrag", value: "226,10 € erwartet. „Auftrag und Betrag prüfen“. Differenz 23,80 €." },
    ],
    'article-dolibarr-draft-read-en': [
      { label: "Gross on the draft", value: "€202.30" },
      { label: "Higher expected amount", value: "€226.10 expected. Check the order and amount. Difference €23.80." },
    ],
    'article-supplier-invoice-reversal-de': [
      { label: "Material, erste Position", value: "100,00 € und −100,00 €" },
      { label: "Material, zweite Position", value: "24,35 € und −24,35 €" },
      { label: "Verbindlichkeit", value: "124,35 € und −124,35 €" },
      { label: "Saldo für diesen Vorgang", value: "0,00 € je Konto" },
    ],
    'article-supplier-invoice-reversal-en': [
      { label: "Materials, first line", value: "€100.00 and −€100.00" },
      { label: "Materials, second line", value: "€24.35 and −€24.35" },
      { label: "Payable", value: "€124.35 and −€124.35" },
      { label: "Balance for this transaction", value: "€0.00 per account" },
    ],
    'article-invoice-review-queue-de': [
      { label: "Beträge aus der Eingabe", value: "100,00 € netto + 19,00 € USt = 119,00 € brutto" },
    ],
    'article-invoice-review-queue-en': [
      { label: "Amounts supplied in the input", value: "€100.00 net + €19.00 VAT = €119.00 gross" },
    ],
    'article-invoice-draft-access-de': [
      { label: "Prüfrolle · Entwurf", value: "Zwei Positionen und 124,35 € netto" },
    ],
    'article-invoice-draft-access-en': [
      { label: "Review role · Draft", value: "Two lines and €124.35 net" },
    ],
  };
  // Only these statements document the synthetic invoice. The lead also occurs in three SEO fields.
  const invoiceStatements: Record<string, string[]> = {
    ...JSON.parse(readFileSync(new URL('../../scripts/tryton-invoice-amounts.json', import.meta.url), 'utf8')),
    ...JSON.parse(readFileSync(new URL('../../scripts/sevdesk-draft-amounts.json', import.meta.url), 'utf8')),
  };
  const ledgerChecks: Record<string, { amounts: { text: string; source: number }[] }> = JSON.parse(
    readFileSync(new URL('../../scripts/ledger-checks.json', import.meta.url), 'utf8'),
  );
  const datevEvidence: Record<string, {
    amounts?: { text: string; source: number }[];
    rows?: { label: string; value: string }[];
  }> = JSON.parse(readFileSync(new URL('../../scripts/datev-verified-amounts.json', import.meta.url), 'utf8'));
  const content = PAGE_REGISTRY.map(page => {
    let raw = indexableText(page);
    for (const sentence of invoiceStatements[page.path] ?? []) {
      const exact = JSON.stringify(sentence);
      // Each verified sevdesk caption doubles as the accessible text of its own screenshot.
      const caption = page.key.startsWith('workflow-sevdesk-') && page.sections.some(section =>
        section.captures?.some(capture => capture.caption === sentence && capture.alt === sentence));
      const count = sentence === page.hero.lead ? 4 : caption ? 2 : 1;
      expect(raw.split(exact), sentence).toHaveLength(count + 1);
      raw = raw.replaceAll(exact, '""');
    }
    if (invoiceStatements[page.path]) expect(raw, page.path).not.toMatch(/\d[\d.,]*\s*€/);
    for (const { text, source } of [...(ledgerChecks[page.path]?.amounts ?? []), ...(datevEvidence[page.path]?.amounts ?? [])]) {
      const exact = JSON.stringify(text);
      expect(raw.split(exact), text).toHaveLength(source + 1);
      raw = raw.replaceAll(exact, '""');
    }
    const verified = [...(confirmedRows[page.key] ?? []), ...(datevEvidence[page.path]?.rows ?? [])];
    for (const { value } of verified) {
      expect(raw.split(value)).toHaveLength(1 + verified.filter(row => row.value === value).length);
    }
    for (const row of verified) {
      const token = JSON.stringify(row);
      const proof = page.sections.flatMap(section => section.editorialProof ?? []);
      expect(proof.filter(entry => JSON.stringify(entry) === token)).toHaveLength(1);
      expect(raw.split(token)).toHaveLength(2);
      raw = raw.replace(token, '');
    }
    // A word boundary after € misses a trailing currency symbol before a space.
    if (page.editorial) expect(raw, page.path).not.toMatch(/\d[\d.,]*\s*€/);
    return raw;
  }).join('\n');

  it('removes the previous product marketing from indexable pages', () => {
    expect(content).not.toMatch(/\bRFQ\b|RFQ-Fit-Check|Industrial AI Visibility|KI-Sichtbarkeit für Industrieunternehmen/i);
    expect(content).not.toMatch(/Future FrontEnd|UX\/UI.Design|UX.design services|UI.design services/i);
    expect(content).not.toMatch(/Automation Lab|Industrial Lab|Workflow-Labor|automation-portfolio/i);
  });

  it('does not invent clients, guarantees, performance figures or prices', () => {
    const unsupportedClaims = [
      /\b(?:unsere Kunden|our clients|trusted by|Marktführer|market leader)\b/i,
      /\b(?:garantiert|guaranteed results|Fehlerfrei|error.free|Vollautomatisch)\b/i,
      /\b(?:Kundenreferenz|Kundenlogo|Testimonial|client logo)\b/i,
      /\b\d+(?:[.,]\d+)?\s*%/i,
      /\b\d+(?:[.,]\d+)?\s*(?:Stunden?|Tage?)\s+(?:Zeit\s+)?sparen\b/i,
      /(?:€|EUR)\s*\d|\d[\d.,]*\s*(?:€|EUR|Euro)\b/i,
    ];
    for (const claim of unsupportedClaims) expect(content, String(claim)).not.toMatch(claim);
  });
});
