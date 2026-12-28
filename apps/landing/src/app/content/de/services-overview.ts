import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from '../page.helpers';
import { sectorExamples } from '../sector-examples';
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
    'Automatisierung, Angular und QA für Unternehmen. Beispiele mit Testdaten aus n8n, Make und Mistral Studio für Handwerk, Steuerkanzleien, Handel und Logistik.',
    PAGE_PAIRS.services,
  ),
  header: pageHeader('de', PAGE_PAIRS.services[1]),
  breadcrumbs: [
    { label: 'Startseite', path: '/' },
    { label: 'Leistungen', path: '/leistungen/' },
  ],
  hero: {
    h1: 'Leistungen',
    lead: 'Ich automatisiere wiederkehrende Büroarbeit und teste Webanwendungen. An einem Beispiel klären wir, welche Schritte Ihr Team freigibt.',
    secondaryCta: { label: 'Beispiele nach Branche', href: '#branchen' },
    primaryCta: contactAction('de', 'process-automation', 'Projekt besprechen'),
  },
  sections: [
    {
      id: 'angebot',
      heading: 'Leistungsbereiche',
      items: [
        { title: 'Aufträge und Freigaben', body: 'Angenommene Aufträge ohne Dubletten ins ERP überführen und interne Freigaben vorbereiten.', link: { label: 'Geschäftsprozesse', href: PAGE_PAIRS.automation[0] } },
        { title: 'Rechnungen und Belege', body: 'Belege gegen Bestellungen prüfen, Abweichungen zur Freigabe vorlegen und E-Rechnungen auslesen.', link: { label: 'Buchhaltung', href: PAGE_PAIRS.accounting[0] } },
        { title: 'KI-Agenten & MCP', body: 'Eingänge und Belege vorsortieren sowie Entwürfe erstellen. Werkzeuge und Freigabegrenzen legen wir vorab fest.', link: { label: 'KI-Agenten & MCP', href: PAGE_PAIRS.copilot[0] } },
        { title: 'Angular-Entwicklung', body: 'Bestehende Geschäftsanwendungen, Formulare und Navigation wartbar ausbauen.', link: { label: 'Angular & Technik', href: PAGE_PAIRS.angular[0] } },
        { title: 'QA & Playwright-Tests', body: 'Mit Playwright prüfen, ob Formulare und Bestellabläufe nach einer Änderung noch funktionieren.', link: { label: 'QA Automation', href: PAGE_PAIRS.angular[0] + '#navigation-qa' } },
      ],
      layout: 'list',
      links: [{ label: 'Zu den Praxisbeispielen', href: PAGE_PAIRS.cases[0] }],
    },
    sectorExamples('de'),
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
    heading: 'Wo bleibt Arbeit liegen?',
    body: 'Ein Beispiel genügt. Was kommt an, welches Programm nutzen Sie und wer prüft das Ergebnis?',
    action: contactAction('de', 'general', 'Projekt besprechen'),
  },
  footer: pageFooter('de'),
  schemaKinds: ['Service', 'CollectionPage', 'BreadcrumbList'],
} as const satisfies PageDefinition;
