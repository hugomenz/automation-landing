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
    'IT-Dienstleistungen für Automatisierung und Angular | Hugo Martin',
    'Workflows mit n8n, KI-Agenten und MCP sowie Angular-Architektur und Komponentenbibliotheken. Mit Testfällen und öffentlichem Quellcode.',
    PAGE_PAIRS.services,
  ),
  header: pageHeader('de', PAGE_PAIRS.services[1]),
  breadcrumbs: [
    { label: 'Startseite', path: '/' },
    { label: 'Leistungen', path: '/leistungen/' },
  ],
  hero: {
    kicker: 'IT-Dienstleistungen · Hugo Martin',
    h1: 'Automatisierung und Angular-Entwicklung für Ihr Team',
    lead: 'Ich setze wiederkehrende Abläufe zwischen Ihren Tools um und unterstütze Entwicklungsteams beim Ausbau ihrer Angular-Anwendungen und Komponentenbibliotheken.',
    primaryCta: contactAction('de'),
    trustLine: 'Stuttgart und remote · direkter Kontakt · klarer Projektumfang',
  },
  sections: [
    {
      id: 'angebot',
      heading: 'Wobei ich Sie unterstütze',
      items: [
        {
          title: 'Automatisierung mit n8n, APIs und KI-Agenten',
          body: 'Eingänge wie Formulare und Rechnungen verarbeiten, Daten zwischen Tools übertragen und Ausnahmen zur Prüfung vorlegen. Agenten lassen sich für einzelne Aufgaben über MCP anbinden.',
          link: { label: 'Automatisierung', href: PAGE_PAIRS.automation[0] },
        },
        {
          title: 'Angular-Architektur und Komponentenbibliotheken',
          body: 'Bestehende Angular-Anwendungen erweitern, Komponenten-APIs festlegen und Designsysteme mit Tests und Dokumentation umsetzen.',
          link: { label: 'Angular-Projekte und Weiterbildung', href: PAGE_PAIRS.angular[0] },
        },
      ],
      links: [
        { label: 'Getestete Workflows ansehen', href: PAGE_PAIRS.cases[0] },
        { label: 'KI-Agenten & MCP', href: PAGE_PAIRS.copilot[0] },
      ],
      layout: 'list',
    },
    {
      id: 'zusammenarbeit',
      heading: 'Von einer konkreten Aufgabe zu einer nutzbaren Lösung',
      paragraphs: [
        'Wir beginnen mit Ihrem Ablauf, den vorhandenen Systemen und dem gewünschten Ergebnis. Daraus vereinbaren wir den Umfang, die Prüfkriterien, Kosten und Zeitrahmen.',
        'Zum vereinbarten Ergebnis gehören die Umsetzung, passende Prüfungen und eine verständliche Übergabe. Quellcode, Workflows oder Agentenkonfigurationen bleiben für die weitere Nutzung dokumentiert.',
        'Ich arbeite persönlich und nebenberuflich. Verfügbarkeit und weitere Betreuung stimmen wir für das jeweilige Projekt ab.',
      ],
      links: [{ label: 'Über meinen technischen Hintergrund', href: '/ueber-hugo-martin/' }],
      layout: 'text',
    },
  ],
  finalCta: {
    heading: 'Welche Aufgabe möchten Sie umsetzen?',
    body: 'Beschreiben Sie kurz den aktuellen Ablauf, Ihre Tools und das gewünschte Ergebnis. Eine konkrete Aufgabe reicht für den ersten Austausch.',
    action: contactAction('de'),
  },
  footer: pageFooter('de'),
  schemaKinds: ['Service', 'BreadcrumbList'],
} as const satisfies PageDefinition;
