import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from '../page.helpers';
import type { PageDefinition } from '../page.types';
import { serviceChoices } from '../service-choices';

export const SERVICES_OVERVIEW_DE = {
  key: 'services-overview-de',
  path: '/leistungen/',
  lang: 'de',
  locale: 'de_DE',
  seo: pageSeo(
    'de',
    '/leistungen/',
    'IT-Dienstleistungen: KI-Agenten, MCP & Automatisierung | Hugo Martin',
    'Mein Angebot: KI-Agenten, MCP- und API-Integration, Prozessautomatisierung, Angular-Web-Anwendungen und Entwicklungsabläufe mit GitHub Copilot.',
    PAGE_PAIRS.services,
  ),
  header: pageHeader('de', PAGE_PAIRS.services[1]),
  breadcrumbs: [
    { label: 'Startseite', path: '/' },
    { label: 'Leistungen', path: '/leistungen/' },
  ],
  hero: {
    h1: 'KI-Agenten, Automatisierung und Web-Anwendungen',
    lead: 'Ich unterstütze kleine Unternehmen und Entwicklungsteams bei der technischen Umsetzung: Agenten mit Tools verbinden, manuelle Abläufe automatisieren und passende Anwendungen entwickeln.',
    primaryCta: contactAction('de'),
  },
  sections: [
    {
      id: 'angebot',
      heading: 'Wobei ich Sie unterstütze',
      items: serviceChoices.de,
      layout: 'directory',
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
