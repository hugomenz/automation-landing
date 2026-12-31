import { siteConfig } from '../site.config';
import type {
  ContactContext,
  ContentLink,
  HreflangAlternate,
  PageFooterCopy,
  PageHeaderCopy,
  PageLanguage,
  PageKey,
  PageLinkTarget,
  PagePath,
  PageSeo,
} from './page.types';

export const PAGE_PAIRS = {
  home: ['/', '/en/'],
  services: ['/leistungen/', '/en/services/'],
  angular: ['/leistungen/angular-entwicklung/', '/en/angular-development/'],
  copilot: ['/leistungen/github-copilot/', '/en/github-copilot/'],
  automation: ['/leistungen/prozessautomatisierung/', '/en/process-automation/'],
  about: ['/ueber-hugo-martin/', '/en/about/'],
  contact: ['/kontakt/', '/en/contact/'],
  stuttgart: ['/standorte/stuttgart/', '/en/locations/stuttgart/'],
  cases: ['/workflows/', '/en/cases/'],
  wissen: ['/wissen/', '/en/insights/'],
  dolibarr: ['/workflows/dolibarr/kundenauftrag/', '/en/cases/dolibarr/customer-order/'],
  dolibarrPartial: ['/workflows/dolibarr/teillieferung/', '/en/cases/dolibarr/partial-delivery/'],
  lexware: ['/workflows/n8n/lexware-zugriff/', '/en/cases/n8n/lexware-access/'],
  trytonComplaint: ['/workflows/tryton/reklamation/', '/en/cases/tryton/duplicate-complaint/'],
  trytonReceipt: ['/workflows/tryton/wareneingang/', '/en/cases/tryton/goods-receipt/'],
  tryton: ['/workflows/tryton/auftragsentwurf/', '/en/cases/tryton/order-draft/'],
  trytonApproval: ['/workflows/tryton/auftragsfreigabe/', '/en/cases/tryton/order-approval/'],
  trytonStock: ['/workflows/tryton/einkaufsbedarf/', '/en/cases/tryton/purchase-coverage/'],
  trytonInvoice: ['/workflows/tryton/eingangsrechnung-stornieren/', '/en/cases/tryton/reverse-supplier-invoice/'],
  fava: ['/workflows/buchhaltung/buchung-stornieren/', '/en/cases/accounting/reverse-entry/'],
  wiso: ['/workflows/buchhaltung/wiso-buchungssaetze/', '/en/cases/accounting/wiso-posting-check/'],
  accounting: ['/workflows/buchhaltung/', '/en/cases/accounting/'],
  eInvoice: ['/workflows/e-rechnung/', '/en/cases/e-invoicing/'],
  mcpProjects: ['/workflows/mcp/', '/en/cases/mcp/'],
  mistralCases: ['/workflows/mistral/', '/en/cases/mistral/'],
} as const satisfies Record<string, readonly [PagePath, PagePath]>;

interface NavigationItem {
  readonly label: string;
  readonly href: PagePath;
  readonly pageKey: PageKey;
}

export const SITE_SUBTITLE: Record<PageLanguage, string> = {
  de: 'Prozessautomatisierung',
  en: 'Workflow automation',
};

export const PRIMARY_NAVIGATION: Record<PageLanguage, readonly NavigationItem[]> = {
  de: [
    { label: 'Leistungen', href: PAGE_PAIRS.services[0], pageKey: 'services-overview-de' },
    { label: 'Workflows', href: PAGE_PAIRS.cases[0], pageKey: 'cases-de' },
    { label: 'Wissen', href: PAGE_PAIRS.wissen[0], pageKey: 'wissen-de' },
    { label: 'Kontakt', href: PAGE_PAIRS.contact[0], pageKey: 'contact-de' },
  ],
  en: [
    { label: 'Services', href: PAGE_PAIRS.services[1], pageKey: 'services-overview-en' },
    { label: 'Workflows', href: PAGE_PAIRS.cases[1], pageKey: 'cases-en' },
    { label: 'Insights', href: PAGE_PAIRS.wissen[1], pageKey: 'wissen-en' },
    { label: 'Contact', href: PAGE_PAIRS.contact[1], pageKey: 'contact-en' },
  ],
};

export function translatedAlternates(
  pair: readonly [PagePath, PagePath],
): readonly HreflangAlternate[] {
  return [
    { hreflang: 'de-DE', path: pair[0] },
    { hreflang: 'en', path: pair[1] },
    { hreflang: 'x-default', path: pair[0] },
  ];
}

export function pageSeo(
  lang: PageLanguage,
  path: PagePath,
  title: string,
  description: string,
  pair?: readonly [PagePath, PagePath],
): PageSeo {
  const { src: imagePath, alt: imageAlt } = siteConfig.socialImage[lang];

  return {
    title,
    description,
    canonicalPath: path,
    robots: 'index,follow',
    openGraph: {
      title,
      description,
      type: 'website',
      locale: lang === 'de' ? 'de_DE' : 'en_GB',
      imagePath,
      imageAlt,
      siteName: 'Hugo Martin',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      imagePath,
      imageAlt,
    },
    ...(pair ? { alternates: translatedAlternates(pair) } : {}),
  };
}

export function contactAction(
  lang: PageLanguage,
  context: ContactContext = 'general',
  label?: string,
): ContentLink {
  return {
    label: label ?? (lang === 'de' ? 'Kontakt' : 'Contact'),
    href: '#contact-form',
    contactContext: context,
    dataCta: `contact-${context}-${lang}`,
  };
}

export function pageHeader(
  lang: PageLanguage,
  alternatePath: PageLinkTarget,
  context: ContactContext = 'general',
): PageHeaderCopy {
  const alternateLanguage = lang === 'de' ? 'en' : 'de';
  return {
    brand: 'Hugo Martin',
    subtitle: SITE_SUBTITLE[lang],
    navigation: [
      ...PRIMARY_NAVIGATION[lang],
      { label: alternateLanguage.toUpperCase(), href: alternatePath, lang: alternateLanguage },
    ],
    languagePath: alternatePath,
    cta: contactAction(lang, context),
  };
}

export function pageFooter(lang: PageLanguage): PageFooterCopy {
  return {
    left: 'Hugo Martin · Stuttgart',
    right:
      lang === 'de'
        ? 'Technische Dienstleistungen, persönlich und nebenberuflich.'
        : 'Technical services, delivered personally alongside my main role.',
    secondaryLink:
      lang === 'de'
        ? { label: 'Alle Leistungen', href: '/leistungen/' }
        : { label: 'All services', href: '/en/services/' },
  };
}
