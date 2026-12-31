import { EAGER_PAGE_REGISTRY } from './runtime-pages';
import { DATEV_WORKFLOW_PAGES } from './datev-cases';
import { N8N_WORKFLOW_PAGES } from './case-gallery';
import { PROPERTY_HANDOVER_PAGES } from './property-handover';
import { DOLIBARR_PAGES } from './dolibarr';
import { PARTIAL_DELIVERY_PAGES } from './dolibarr-partial';
import { LEXWARE_PAGES } from './lexware';
import { TRYTON_PAGES } from './tryton';
import { TRYTON_OPERATIONS_PAGES } from './tryton-operations';
import { TRYTON_INVOICE_PAGES } from './tryton-invoice';
import { TRYTON_CHECK_PAGES } from './tryton-checks';
import { FAVA_PAGES } from './fava';
import { LEDGER_CHECK_PAGES } from './ledger-check-pages';
import { BUNDLE_STOCK_PAGES } from './bundle-stock';
import { KIT_PAGES } from './kit-check';
import { WERK17_PAGES } from './werk-17';
import { UNLOADING_PAGES } from './stuttgart-unloading';
import { WORK_REPORT_PAGES } from './work-reports';
import { WISO_PAGES } from './wiso';
import { SEVDESK_PAGES } from './sevdesk';
import { EDITORIAL_PAGES } from './wissen';
import { MAKE_WORKFLOW_PAGES } from './make-cases';
import { HUBSPOT_PAGES } from './hubspot-checks';
import { MISTRAL_WORKFLOW_PAGES } from './mistral-cases';
import { POWER_AUTOMATE_WORKFLOW_PAGES } from './power-automate-cases';
import type {
  ContentLink,
  HreflangAlternate,
  PageDefinition,
  PageKey,
  PagePath,
} from './page.types';

export const SITE_ORIGIN = 'https://www.hugomenz.de' as const;

const TRANSLATED_PAGE_KEYS: readonly PageKey[] = [
  'home-de',
  'home-en',
  'services-overview-de',
  'services-overview-en',
  'angular-development-de',
  'angular-development-en',
  'github-copilot-de',
  'github-copilot-en',
  'process-automation-de',
  'process-automation-en',
  'about-hugo-martin-de',
  'about-hugo-martin-en',
  'contact-de',
  'contact-en',
  'stuttgart',
  'stuttgart-en',
  'cases-de',
  'buchhaltung-de',
  'buchhaltung-en',
  'cases-en',
  'e-invoice-de',
  'e-invoice-en',
  'mcp-projects-de',
  'mcp-projects-en',
  'mistral-cases-de',
  'mistral-cases-en',
  ...PROPERTY_HANDOVER_PAGES.map(({ key }) => key),
  ...DOLIBARR_PAGES.map(({ key }) => key),
  ...PARTIAL_DELIVERY_PAGES.map(({ key }) => key),
  ...LEXWARE_PAGES.map(({ key }) => key),
  ...TRYTON_PAGES.map(({ key }) => key),
  ...TRYTON_OPERATIONS_PAGES.map(({ key }) => key),
  ...TRYTON_INVOICE_PAGES.map(({ key }) => key),
  ...TRYTON_CHECK_PAGES.map(({ key }) => key),
  ...FAVA_PAGES.map(({ key }) => key),
  ...LEDGER_CHECK_PAGES.map(({ key }) => key),
  ...BUNDLE_STOCK_PAGES.map(({ key }) => key),
  ...KIT_PAGES.map(({ key }) => key),
  ...UNLOADING_PAGES.map(({ key }) => key),
  ...WORK_REPORT_PAGES.map(({ key }) => key),
  ...WISO_PAGES.map(({ key }) => key),
  ...SEVDESK_PAGES.map(({ key }) => key),
  ...EDITORIAL_PAGES.map(({ key }) => key),
  ...WERK17_PAGES.map(({ key }) => key),
  ...N8N_WORKFLOW_PAGES.map(({ key }) => key),
  ...MAKE_WORKFLOW_PAGES.map(({ key }) => key),
  ...HUBSPOT_PAGES.map(({ key }) => key),
  ...MISTRAL_WORKFLOW_PAGES.map(({ key }) => key),
  ...POWER_AUTOMATE_WORKFLOW_PAGES.map(({ key }) => key),
  ...DATEV_WORKFLOW_PAGES.map(({ key }) => key),
];

// The complete inventory is for validation. Browser routes load these detail sets on demand.
export const PAGE_REGISTRY: readonly PageDefinition[] = [
  ...EAGER_PAGE_REGISTRY, ...EDITORIAL_PAGES, ...LEDGER_CHECK_PAGES, ...DATEV_WORKFLOW_PAGES,
];

export const PAGE_BY_KEY: ReadonlyMap<PageKey, PageDefinition> = new Map(
  PAGE_REGISTRY.map((page) => [page.key, page] as const),
);

export const PAGE_BY_PATH: ReadonlyMap<PagePath, PageDefinition> = new Map(
  PAGE_REGISTRY.map((page) => [page.path, page] as const),
);

export const PUBLIC_PAGE_PATHS: readonly PagePath[] = PAGE_REGISTRY.map((page) => page.path);

export function normalizePagePath(path: string): PagePath {
  const pathname = path.split(/[?#]/, 1)[0]?.trim() ?? '';

  if (pathname === '' || pathname === '/') {
    return '/';
  }

  const withLeadingSlash = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const withoutTrailingSlashes = withLeadingSlash.replace(/\/+$/, '');
  return `${withoutTrailingSlashes}/` as PagePath;
}

export function getPageByKey(key: PageKey): PageDefinition {
  const page = PAGE_BY_KEY.get(key);

  if (!page) {
    throw new Error(`Unknown public page key: ${key}`);
  }

  return page;
}

export function findPageByPath(path: string): PageDefinition | undefined {
  return PAGE_BY_PATH.get(normalizePagePath(path));
}

export function getPageByPath(path: string): PageDefinition {
  const page = findPageByPath(path);

  if (!page) {
    throw new Error(`Unknown public page path: ${path}`);
  }

  return page;
}

export function absoluteUrl(path: PagePath | `/${string}`, origin = SITE_ORIGIN): string {
  return new URL(path, `${origin.replace(/\/+$/, '')}/`).toString();
}

export function getCanonicalUrl(page: PageDefinition): string {
  return absoluteUrl(page.seo.canonicalPath);
}

export interface AbsoluteHreflangAlternate extends HreflangAlternate {
  readonly href: string;
}

export function getAbsoluteHreflangAlternates(
  page: PageDefinition,
): readonly AbsoluteHreflangAlternate[] {
  return (page.seo.alternates ?? []).map((alternate) => ({
    ...alternate,
    href: absoluteUrl(alternate.path),
  }));
}

export function getPageLinks(page: PageDefinition): readonly ContentLink[] {
  const links: ContentLink[] = [];

  if (page.header) {
    links.push(...page.header.navigation, page.header.cta);
  }

  if (page.hero.primaryCta) {
    links.push(page.hero.primaryCta);
  }

  if (page.hero.secondaryCta) {
    links.push(page.hero.secondaryCta);
  }

  links.push(...(page.hero.services ?? []), ...(page.hero.platforms ?? []));
  links.push(...(page.hero.sectionLinks ?? []));
  for (const section of page.sections) {
    links.push(...(section.links ?? []), ...(section.relatedWorkflows ?? []));

    for (const item of section.items ?? []) {
      if (item.link) {
        links.push(item.link);
      }
      if (item.contactLink) links.push(item.contactLink);
    }
  }

  links.push(page.finalCta.action);

  if (page.footer?.secondaryLink) {
    links.push(page.footer.secondaryLink);
  }

  return links;
}

function duplicateValues(values: readonly string[]): readonly string[] {
  const seen = new Set<string>();
  const duplicates = new Set<string>();

  for (const value of values) {
    if (seen.has(value)) {
      duplicates.add(value);
    }

    seen.add(value);
  }

  return [...duplicates];
}

export function validatePageRegistry(
  registry: readonly PageDefinition[] = PAGE_REGISTRY,
): readonly string[] {
  const errors: string[] = [];
  const uniqueFields: ReadonlyArray<readonly [string, readonly string[]]> = [
    ['key', registry.map((page) => page.key)],
    ['path', registry.map((page) => page.path)],
    ['title', registry.map((page) => page.seo.title)],
    ['description', registry.map((page) => page.seo.description)],
    ['canonicalPath', registry.map((page) => page.seo.canonicalPath)],
    ['H1', registry.map((page) => page.hero.h1)],
  ];

  for (const [field, values] of uniqueFields) {
    for (const duplicate of duplicateValues(values)) {
      // Both translations of the directory use the same word. No other page may reuse it.
      if (field === 'H1' && duplicate === 'Workflows') {
        const paths = registry.filter(page => page.hero.h1 === duplicate).map(page => page.path);
        if (paths.length === 2 && paths.includes('/workflows/') && paths.includes('/en/cases/')) continue;
      }
      errors.push(`Duplicate ${field}: ${duplicate}`);
    }
  }

  for (const page of registry) {
    if (page.path !== page.seo.canonicalPath) {
      errors.push(
        `Path and canonicalPath differ for ${page.key}: ${page.path} !== ${page.seo.canonicalPath}`,
      );
    }

    if (!TRANSLATED_PAGE_KEYS.includes(page.key) && page.seo.alternates) {
      errors.push(`Only translated pages may define hreflang alternates: ${page.key}`);
    }

    for (const breadcrumb of page.breadcrumbs.slice(0, -1)) {
      if (!breadcrumb.path) {
        errors.push(
          `Intermediate breadcrumb is missing a path for ${page.key}: ${breadcrumb.label}`,
        );
      }
    }
  }

  return errors;
}
