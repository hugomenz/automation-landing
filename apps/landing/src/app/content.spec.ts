import { readFileSync } from 'node:fs';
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

const REQUIRED_PATHS = [
  '/',
  '/leistungen/',
  '/leistungen/angular-entwicklung/',
  '/leistungen/github-copilot/',
  '/leistungen/prozessautomatisierung/',
  '/leistungen/beleguebergabe-automatisieren/',
  '/ueber-hugo-martin/',
  '/kontakt/',
  '/standorte/stuttgart/',
  '/n8n-beratung-stuttgart/',
  '/en/',
  '/en/services/',
  '/en/angular-development/',
  '/en/github-copilot/',
  '/en/process-automation/',
  '/en/about/',
  '/en/contact/',
] as const satisfies readonly PagePath[];
const pageByPath = new Map(PAGE_REGISTRY.map((page) => [page.path, page]));
const legacyRedirects = JSON.parse(
  readFileSync(new URL('./legacy-redirects.json', import.meta.url), 'utf8'),
) as readonly { from: string; to: string }[];

function indexableText(page: PageDefinition): string {
  return JSON.stringify({
    seo: page.seo,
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
    expect(PAGE_REGISTRY).toHaveLength(REQUIRED_PATHS.length);
    expect(new Set(PUBLIC_PAGE_PATHS)).toEqual(new Set(REQUIRED_PATHS));
    expect(validatePageRegistry()).toEqual([]);
  });

  it('keeps metadata, H1s, paths and canonical URLs complete and unique', () => {
    const uniqueFields = [
      PAGE_REGISTRY.map((page) => page.key),
      PUBLIC_PAGE_PATHS,
      PAGE_REGISTRY.map((page) => page.seo.title),
      PAGE_REGISTRY.map((page) => page.seo.description),
      PAGE_REGISTRY.map((page) => page.hero.h1),
      PAGE_REGISTRY.map(getCanonicalUrl),
    ];
    for (const values of uniqueFields) {
      expect(new Set(values).size).toBe(values.length);
      expect(values.every((value) => value.trim().length > 0)).toBe(true);
    }
    for (const page of PAGE_REGISTRY) {
      expect(page.seo.canonicalPath, page.key).toBe(page.path);
      expect(getCanonicalUrl(page)).toBe(new URL(page.path, 'https://www.hugomenz.de/').href);
      expect(page.lang).toBe(page.path.startsWith('/en/') ? 'en' : 'de');
      expect(page.locale).toBe(page.lang === 'de' ? 'de_DE' : 'en_GB');
      expect(page.seo.robots).toBe('index,follow');
    }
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
        const target = pageByPath.get(destination.pathname as PagePath);
        expect(target, `${page.key}: ${link.href}`).toBeDefined();
        if (target && destination.hash) {
          const anchors = new Set([
            'contact-form', 'content', 'contact', 'main-content', 'top',
            ...target.sections.map((section) => section.id),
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
    expect(legacyRedirects.length).toBeGreaterThan(0);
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
  it('publishes seven reciprocal language pairs, with German as x-default', () => {
    const translated = PAGE_REGISTRY.filter((page) => page.seo.alternates?.length);
    expect(translated).toHaveLength(14);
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

  it('does not invent translations for unpaired German pages', () => {
    for (const key of ['stuttgart', 'n8n-consulting-stuttgart', 'beleguebergabe-de'] as const) {
      const page = getPageByKey(key);
      expect(page.lang).toBe('de');
      expect(page.seo.alternates).toBeUndefined();
    }
  });
});

describe('service positioning and contact intent', () => {
  it('makes each of the three service areas reachable from both homepages', () => {
    for (const [key, paths] of [
      ['home-de', ['/leistungen/angular-entwicklung/', '/leistungen/github-copilot/', '/leistungen/prozessautomatisierung/']],
      ['home-en', ['/en/angular-development/', '/en/github-copilot/', '/en/process-automation/']],
    ] as const) {
      const destinations = new Set(getPageLinks(getPageByKey(key)).map((link) => link.href));
      for (const path of paths) expect(destinations.has(path), `${key}: ${path}`).toBe(true);
    }
  });

  it('opens the shared contact form with the right service context', () => {
    const serviceContexts = [
      ['angular-development-de', 'angular'], ['angular-development-en', 'angular'],
      ['github-copilot-de', 'copilot'], ['github-copilot-en', 'copilot'],
      ['process-automation-de', 'process-automation'], ['process-automation-en', 'process-automation'],
      ['beleguebergabe-de', 'process-automation'],
    ] as const;
    for (const [key, context] of serviceContexts) {
      const page = getPageByKey(key);
      const actions = key === 'beleguebergabe-de' ? [page.finalCta.action] : [page.hero.primaryCta, page.finalCta.action];
      for (const action of actions) {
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

  it('keeps the current role factual and limits design-system work to Angular', () => {
    for (const lang of ['de', 'en'] as const) {
      const about = indexableText(getPageByKey(`about-hugo-martin-${lang}` as PageKey));
      expect(about).toContain('UX Engineer');
      expect(about).toContain('EPLAN');
      const angular = indexableText(getPageByKey(`angular-development-${lang}` as PageKey));
      expect(angular).toContain('Angular');
      expect(angular).toMatch(/Komponentenbibliothek|component librar/i);
      expect(angular).not.toMatch(/Figma|UX\/UI.Design|UX.design services|UI.design services/i);
    }
  });
});

describe('content trust guardrails', () => {
  const content = PAGE_REGISTRY.map(indexableText).join('\n');

  it('removes the previous product marketing from indexable pages', () => {
    expect(content).not.toMatch(/\bRFQ\b|RFQ-Fit-Check|Industrial AI Visibility|KI-Sichtbarkeit für Industrieunternehmen/i);
    expect(content).not.toMatch(/Future FrontEnd|UX\/UI.Design|UX.design services|UI.design services/i);
  });

  it('does not invent credentials, guarantees, performance figures or extra prices', () => {
    const unsupportedClaims = [
      /\b(?:unsere Kunden|our clients|trusted by|Marktführer|market leader)\b/i,
      /\b(?:garantiert|guaranteed results|Fehlerfrei|error.free|Vollautomatisch)\b/i,
      /\b(?:Kundenreferenz|Kundenlogo|Testimonial|client logo)\b/i,
      /\b\d+(?:[.,]\d+)?\s*%/i,
      /\b\d+(?:[.,]\d+)?\s*(?:Stunden?|Tage?)\s+(?:Zeit\s+)?sparen\b/i,
    ];
    for (const claim of unsupportedClaims) expect(content, String(claim)).not.toMatch(claim);
    const money = /(?:€|\bEUR\b)\s*\d[\d.,]*|\b\d[\d.,]*\s*(?:€|\bEUR\b|\bEuro\b)/i;
    for (const page of PAGE_REGISTRY) {
      const text = indexableText(page);
      const unapproved = page.key === 'beleguebergabe-de'
        ? text.replace(/(?<![\d.,])(?:390|790|1\.490)\s*€\s+netto\b/gi, '')
        : text;
      expect(unapproved, page.key).not.toMatch(money);
    }
  });
});

describe('invoice handoff pilot', () => {
  const pilot = getPageByKey('beleguebergabe-de');

  it('is findable from both the services hub and the process automation page', () => {
    for (const key of ['services-overview-de', 'process-automation-de'] as const) {
      expect(getPageLinks(getPageByKey(key)).some(({ href }) => href === pilot.path), key)
        .toBe(true);
    }
  });

  it('keeps the test example link on this service page with the root base href', () => {
    expect(pilot.hero.secondaryCta.href).toBe(`${pilot.path}#testbeispiel`);
    expect(pilot.hero.primaryCta.href).toBe(`${pilot.path}#pilot`);
  });

  it('presents the three packages, with just one highlighted and a contact action each', () => {
    const pricing = pilot.sections.find(({ id }) => id === 'pilot');
    expect(pricing?.layout).toBe('pricing');
    expect(pricing?.items?.map(({ price }) => price)).toEqual([
      '390 € netto', '790 € netto', 'ab 1.490 € netto',
    ]);
    expect(pricing?.items?.filter(({ featured }) => featured).map(({ title }) => title))
      .toEqual(['Workflow']);
    expect(pricing?.items?.every(({ link }) => link?.contactContext === 'process-automation'))
      .toBe(true);
  });

  it('carries each selected package and leaves the generic inquiry unassigned', () => {
    const prices = pilot.sections.find(section => section.id === 'pilot');
    expect(prices?.items?.map(item => item.link?.handoffPackage)).toEqual(['Start', 'Workflow', 'Prozess']);
    expect(pilot.finalCta.action.handoffPackage).toBeUndefined();
  });

  it('shows net prices and identifies the recovery scenario as an example', () => {
    const content = indexableText(pilot);
    for (const price of ['390 € netto', '790 € netto', '1.490 € netto']) {
      expect(content).toContain(price);
    }
    const example = pilot.sections.find(section => section.id === 'testbeispiel');
    expect(example?.heading).toMatch(/Beispiel/);
    expect(example?.receipt?.steps).toHaveLength(3);
    expect(content).not.toMatch(/Synthetische Testdaten/);
    expect(content).toMatch(/503/);
    expect(content).toMatch(/(?:ein(?:en|em)?|1)\s+(?:Eintrag|Datensatz|Beleg)|kein(?:e|en)?\s+(?:Dublett|Duplikat)/i);
    expect(content).toMatch(/(?:dieselbe|gleiche|ursprüngliche)\s+(?:Empfangs)?[Bb]estätigung|(?:denselben|gleichen|ursprünglichen)\s+Beleg/i);
  });
});
