export type SupportedLanguage = 'de' | 'en';

export const siteConfig = {
  brandName: 'Hugo Martin',
  baseUrl: 'https://www.hugomenz.de/',
  social: {
    linkedin: 'https://www.linkedin.com/in/hugomartin-menz/',
  },
  founder: {
    portraitSrc: '/hugo.jfif',
    portraitAlt: 'Porträt von Hugo Martin',
    jobTitle: 'UX Engineer',
  },
  socialImage: {
    de: {
      src: '/og-ai-services.png',
      alt: 'Hugo Martin · Prozessautomatisierung · Anwendungen · QA & Testautomatisierung',
    },
    en: {
      src: '/og-ai-services-en.png',
      alt: 'Hugo Martin · Process automation · Applications · QA & test automation',
    },
    width: 1200,
    height: 630,
  },
  locales: {
    de: 'de_DE',
    en: 'en_GB',
  },
  areaServed: ['Stuttgart', 'Baden-Württemberg', 'Deutschland', 'DACH'],
  knowsAbout: [
    'KI-Agenten',
    'Prozessautomatisierung',
    'Model Context Protocol (MCP)',
    'MCP- und API-Integration',
    'Individuelle Web-Anwendungen',
    'Angular',
    'TypeScript',
    'Angular-Komponentenbibliotheken',
    'Technische Implementierung bestehender Designsysteme',
    'GitHub Copilot',
    'KI-Agenten und Skills',
    'Agenten-Orchestrierung',
    'Developer Experience',
    'n8n',
    'Make',
    'Power Automate',
    'API- und Webhook-Integrationen',
  ],
} as const;

export function resolveAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl;
  }

  return new URL(pathOrUrl, siteConfig.baseUrl).toString();
}
