import { ACCOUNTING_DE, ACCOUNTING_EN } from './accounting';
import { CASES_DE, CASES_EN, N8N_WORKFLOW_PAGES } from './case-gallery';
import { ABOUT_HUGO_MARTIN_DE, CONTACT_DE } from './de/company-pages';
import { PROPERTY_HANDOVER_PAGES } from './property-handover';
import { STUTTGART_PAGES } from './stuttgart';
import { HOME_DE, HOME_EN } from './home';
import { SERVICES_OVERVIEW_DE } from './de/services-overview';
import { N8N_CONSULTING_STUTTGART } from './de/n8n-page';
import {
  ANGULAR_DEVELOPMENT_DE,
  GITHUB_COPILOT_DE,
  PROCESS_AUTOMATION_DE,
} from './de/services';
import { ABOUT_HUGO_MARTIN_EN, CONTACT_EN } from './en/company-pages';
import { DOLIBARR_PAGES } from './dolibarr';
import { LEXWARE_PAGES } from './lexware';
import { TRYTON_PAGES } from './tryton';
import { FAVA_PAGES } from './fava';
import { BUNDLE_STOCK_PAGES } from './bundle-stock';
import { KIT_PAGES } from './kit-check';
import { WERK17_PAGES } from './werk-17';
import { UNLOADING_PAGES } from './stuttgart-unloading';
import { WORK_REPORT_PAGES } from './work-reports';
import { WISO_PAGES } from './wiso';
import { EDITORIAL_PAGES } from './wissen';
import { E_INVOICE_DE, E_INVOICE_EN } from './e-invoice-case';
import { MCP_PROJECTS_DE, MCP_PROJECTS_EN } from './mcp-projects';
import { MAKE_WORKFLOW_PAGES } from './make-cases';
import { MISTRAL_CASES_DE, MISTRAL_CASES_EN, MISTRAL_WORKFLOW_PAGES } from './mistral-cases';
import { POWER_AUTOMATE_WORKFLOW_PAGES } from './power-automate-cases';
import { SERVICES_OVERVIEW_EN } from './en/services-overview';
import {
  ANGULAR_DEVELOPMENT_EN,
  GITHUB_COPILOT_EN,
  PROCESS_AUTOMATION_EN,
} from './en/services';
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
  ...LEXWARE_PAGES.map(({ key }) => key),
  ...TRYTON_PAGES.map(({ key }) => key),
  ...FAVA_PAGES.map(({ key }) => key),
  ...BUNDLE_STOCK_PAGES.map(({ key }) => key),
  ...KIT_PAGES.map(({ key }) => key),
  ...UNLOADING_PAGES.map(({ key }) => key),
  ...WORK_REPORT_PAGES.map(({ key }) => key),
  ...WISO_PAGES.map(({ key }) => key),
  ...EDITORIAL_PAGES.map(({ key }) => key),
  ...WERK17_PAGES.map(({ key }) => key),
  ...N8N_WORKFLOW_PAGES.map(({ key }) => key),
  ...MAKE_WORKFLOW_PAGES.map(({ key }) => key),
  ...MISTRAL_WORKFLOW_PAGES.map(({ key }) => key),
  ...POWER_AUTOMATE_WORKFLOW_PAGES.map(({ key }) => key),
];

export const PAGE_REGISTRY: readonly PageDefinition[] = [
  HOME_DE,
  SERVICES_OVERVIEW_DE,
  ANGULAR_DEVELOPMENT_DE,
  GITHUB_COPILOT_DE,
  PROCESS_AUTOMATION_DE,
  ABOUT_HUGO_MARTIN_DE,
  CONTACT_DE,
  ...STUTTGART_PAGES,
  N8N_CONSULTING_STUTTGART,
  CASES_DE,
  ACCOUNTING_DE,
  E_INVOICE_DE,
  MCP_PROJECTS_DE,
  MISTRAL_CASES_DE,
  HOME_EN,
  SERVICES_OVERVIEW_EN,
  ANGULAR_DEVELOPMENT_EN,
  GITHUB_COPILOT_EN,
  PROCESS_AUTOMATION_EN,
  ABOUT_HUGO_MARTIN_EN,
  CONTACT_EN,
  CASES_EN,
  ACCOUNTING_EN,
  E_INVOICE_EN,
  MCP_PROJECTS_EN,
  MISTRAL_CASES_EN,
  ...PROPERTY_HANDOVER_PAGES,
  ...DOLIBARR_PAGES,
  ...LEXWARE_PAGES,
  ...TRYTON_PAGES,
  ...FAVA_PAGES,
  ...BUNDLE_STOCK_PAGES,
  ...KIT_PAGES,
  ...UNLOADING_PAGES,
  ...WORK_REPORT_PAGES,
  ...WISO_PAGES,
  ...EDITORIAL_PAGES,
  ...WERK17_PAGES,
  ...N8N_WORKFLOW_PAGES,
  ...MAKE_WORKFLOW_PAGES,
  ...MISTRAL_WORKFLOW_PAGES,
  ...POWER_AUTOMATE_WORKFLOW_PAGES,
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
        if (paths.length === 2 && paths.includes('/faelle/') && paths.includes('/en/cases/')) continue;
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
