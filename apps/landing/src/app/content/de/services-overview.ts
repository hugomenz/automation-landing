import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from '../page.helpers';
import type { PageDefinition } from '../page.types';

export const SERVICES_OVERVIEW_DE = {
  key: 'services-overview-de',
  path: '/leistungen/',
  lang: 'de',
  locale: 'de_DE',
  seo: pageSeo(
    'de',
    '/leistungen/',
    'Prozessautomatisierung, Buchhaltung, Angular & QA | Hugo Martin',
    'Kaufmännische Abläufe, Buchhaltung, KI-Agenten, Angular und Playwright: fünf Leistungen für Unternehmen mit getesteten Praxisbeispielen.',
    PAGE_PAIRS.services,
  ),
  header: pageHeader('de', PAGE_PAIRS.services[1]),
  breadcrumbs: [
    { label: 'Startseite', path: '/' },
    { label: 'Leistungen', path: '/leistungen/' },
  ],
  hero: {
    h1: 'Leistungen',
    lead: 'Fünf klar abgegrenzte Bereiche, in denen manuelle Arbeit reduziert und Webanwendungen gezielt weiterentwickelt werden.',
    primaryCta: contactAction('de', 'process-automation', 'Projekt besprechen'),
  },
  sections: [
    {
      id: 'angebot',
      heading: 'Leistungsbereiche',
      items: [
        { title: 'Kaufmännische Geschäftsprozesse', body: 'Angenommene Aufträge ohne Dubletten ins ERP überführen und interne Freigaben vorbereiten.', link: { label: 'Geschäftsprozesse', href: PAGE_PAIRS.automation[0] } },
        { title: 'Buchhaltungsautomatisierung', body: 'Belege gegen Bestellungen prüfen, Abweichungen zur Freigabe vorlegen und E-Rechnungen auslesen.', link: { label: 'Buchhaltung', href: PAGE_PAIRS.accounting[0] } },
        { title: 'KI-Agenten & MCP', body: 'Eingänge und Belege vorsortieren sowie Entwürfe erstellen. Werkzeuge und Freigabegrenzen legen wir vorab fest.', link: { label: 'KI-Agenten & MCP', href: PAGE_PAIRS.copilot[0] } },
        { title: 'Angular-Entwicklung', body: 'Bestehende Geschäftsanwendungen, Formulare und Navigation wartbar ausbauen.', link: { label: 'Angular & Technik', href: PAGE_PAIRS.angular[0] } },
        { title: 'QA & Playwright-Tests', body: 'Reproduzierbare Browser- und Regressionstests für kritische Abläufe statt manueller Klick-Checks.', link: { label: 'QA Automation', href: PAGE_PAIRS.angular[0] + '#navigation-qa' } },
      ],
      layout: 'list',
      links: [{ label: 'Zu den Praxisbeispielen', href: PAGE_PAIRS.cases[0] }],
    },
    {
      id: 'zusammenarbeit',
      heading: 'Zusammenarbeit',
      paragraphs: ['Sie arbeiten direkt mit mir. Wir vereinbaren den Umfang, die Prüfkriterien, Kosten und Verfügbarkeit vor dem Start.'],
      links: [
        { label: 'Über Hugo Martin', href: '/ueber-hugo-martin/' },
        { label: 'n8n reparieren', href: '/n8n-beratung-stuttgart/' },
      ],
      layout: 'text',
    },
  ],
  finalCta: {
    heading: 'Welcher Bereich passt zu Ihrem Anliegen?',
    body: 'Schildern Sie kurz Ihren aktuellen Engpass. Wir klären den kleinsten sinnvollen Schritt.',
    action: contactAction('de', 'general', 'Projekt besprechen'),
  },
  footer: pageFooter('de'),
  schemaKinds: ['Service', 'BreadcrumbList'],
} as const satisfies PageDefinition;
