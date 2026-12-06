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
    h1: 'Welche Arbeit bleibt bei Ihnen hängen?',
    lead: 'Belege von Hand ablegen, Daten übertragen oder interne Tools pflegen: Wählen Sie den Einstieg, der zu Ihrem Alltag passt.',
    primaryCta: contactAction('de', 'general', 'Eigene Aufgabe besprechen'),
  },
  sections: [
    {
      id: 'angebot',
      heading: 'Leistung nach Aufgabe wählen',
      layout: 'directory',
      items: [
        { link: { label: 'Rechnungsbelege übergeben', href: '/leistungen/beleguebergabe-automatisieren/' }, body: 'Vom Postfach in die Ablage. Drei Pakete für Einrichtung und Reparatur.' },
        { link: { label: 'Abläufe zwischen Tools automatisieren', href: '/leistungen/prozessautomatisierung/' }, body: 'Formulare, E-Mail und CRM über APIs oder Webhooks verbinden.' },
        { link: { label: 'KI-Agenten anbinden', href: '/leistungen/github-copilot/' }, body: 'Einem Agenten über MCP Zugriff auf die benötigten Daten und Werkzeuge geben.' },
        { link: { label: 'Interne Web-Anwendung entwickeln', href: '/leistungen/angular-entwicklung/' }, body: 'Formulare, Freigaben und Datenansichten mit Angular umsetzen.' },
        { link: { label: 'GitHub Copilot einrichten', href: '/leistungen/github-copilot/#entwicklung' }, body: 'Projektwissen und wiederkehrende Aufgaben im Repository hinterlegen.' },
      ],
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
