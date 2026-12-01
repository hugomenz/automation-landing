import type {
  ContactContext,
  ContentLink,
  HreflangAlternate,
  PageFooterCopy,
  PageHeaderCopy,
  PageLanguage,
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
} as const satisfies Record<string, readonly [PagePath, PagePath]>;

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
  const imageAlt =
    lang === 'de'
      ? 'Hugo Martin: KI-Agenten, Prozessautomatisierung, MCP-Integration und Web-Anwendungen'
      : 'Hugo Martin: AI agents, process automation, MCP integration and web applications';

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
      imagePath: '/og-ai-services.png',
      imageAlt,
      siteName: 'Hugo Martin',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      imagePath: '/og-ai-services.png',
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
    label: label ?? (lang === 'de' ? 'Projekt anfragen' : 'Discuss your project'),
    href: '#contact-form',
    contactContext: context,
    dataCta: `contact-${context}-${lang}`,
  };
}

export const PRIMARY_NAVIGATION: Record<PageLanguage, readonly ContentLink[]> = {
  de: [
    { label: 'Leistungen', href: PAGE_PAIRS.services[0] },
    { label: 'Projekte', href: '/#projekte' },
    { label: 'Über mich', href: PAGE_PAIRS.about[0] },
  ],
  en: [
    { label: 'Services', href: PAGE_PAIRS.services[1] },
    { label: 'Projects', href: '/en/#projects' },
    { label: 'About', href: PAGE_PAIRS.about[1] },
  ],
};

export function pageHeader(
  lang: PageLanguage,
  alternatePath: PagePath,
  context: ContactContext = 'general',
): PageHeaderCopy {
  const alternate: ContentLink = lang === 'de'
    ? { label: 'EN', href: alternatePath, lang: 'en' }
    : { label: 'DE', href: alternatePath, lang: 'de' };

  return {
    navigation: [...PRIMARY_NAVIGATION[lang], alternate],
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
