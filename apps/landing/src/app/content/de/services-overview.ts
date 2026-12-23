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
    'Leistungen für Prozessautomatisierung | Hugo Martin',
    'Wiederkehrende Abläufe automatisieren, Fehler in n8n untersuchen und KI-Agenten mit vorhandenen Tools verbinden. Mit getesteten Beispielen.',
    PAGE_PAIRS.services,
  ),
  header: pageHeader('de', PAGE_PAIRS.services[1]),
  breadcrumbs: [
    { label: 'Startseite', path: '/' },
    { label: 'Leistungen', path: '/leistungen/' },
  ],
  hero: {
    kicker: 'IT-Dienstleistungen · Hugo Martin',
    h1: 'Automatisierung für Ihre bestehenden Abläufe',
    lead: 'Ich verbinde vorhandene Tools und prüfe an einem konkreten Testfall, ob die Übergabe wie vereinbart funktioniert.',
    primaryCta: contactAction('de', 'process-automation', 'Ablauf besprechen'),
    secondaryCta: { label: 'Workflows ansehen', href: PAGE_PAIRS.cases[0] },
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
          title: 'Vorhandene n8n-Workflows reparieren',
          body: 'Untersuchen, warum Daten fehlen oder doppelt ankommen, und die Korrektur an einem Testfall überprüfen.',
          link: { label: 'n8n-Beratung und Reparatur', href: '/n8n-beratung-stuttgart/' },
        },
        {
          title: 'KI-Agenten mit Werkzeugen verbinden',
          body: 'Einem Agenten die Daten und Schnittstellen für eine konkrete Aufgabe geben und festlegen, wo ein Mensch das Ergebnis prüft.',
          link: { label: 'KI-Agenten & MCP', href: PAGE_PAIRS.copilot[0] },
        },
        {
          title: 'Buchhaltung automatisieren',
          body: 'Rechnungen mit Bestellungen abgleichen und Abweichungen vor der Freigabe klären.',
          link: { label: 'Buchhaltungsabläufe', href: PAGE_PAIRS.accounting[0] },
        },
        {
          title: 'Angular-Entwicklung und Tests',
          body: 'Komponenten für interne Anwendungen entwickeln und ihre Funktionen mit Tests absichern.',
          link: { label: 'Angular-Entwicklung', href: PAGE_PAIRS.angular[0] },
        },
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
