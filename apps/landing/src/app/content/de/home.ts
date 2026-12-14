import { featuredWorkflowCards } from '../case-gallery';
import { mistralWorkflowCards } from '../mistral-cases';
import { POWER_AUTOMATE_SECTION, powerAutomateCards, powerAutomateCatalogueLink } from '../power-automate-cases';
import { allWorkflowsLink } from '../workflow-detail';
import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from '../page.helpers';
import type { PageDefinition } from '../page.types';

export const HOME_DE = {
  key: 'home-de',
  path: '/',
  lang: 'de',
  locale: 'de_DE',
  seo: pageSeo(
    'de',
    '/',
    'Prozessautomatisierung für E-Rechnung und Belege | Hugo Martin',
    'Prozessautomatisierung aus Stuttgart. Workflows für E-Rechnung und Belege mit n8n, KI mit Mistral und Microsoft 365 mit Power Automate.',
    PAGE_PAIRS.home,
  ),
  header: pageHeader('de', '/en/'),
  breadcrumbs: [{ label: 'Startseite', path: '/' }],
  hero: {
    h1: 'E-Rechnungen und Belege erfassen',
    lead: 'Ich bereite Rechnungsdaten und Belegfotos zur Prüfung vor. Im Test sehen Sie, welche Daten ankommen und wo Ihr Team nachsehen muss.',
    primaryCta: contactAction('de', 'process-automation', 'Ablauf besprechen'),
    sectionLinks: [
      { label: 'n8n Workflows', href: '#examples' },
      { label: 'Mistral Workflows', href: '#mistral-workflows' },
      { label: 'Power Automate Workflows', href: `#${POWER_AUTOMATE_SECTION}` },
    ],
  },
  sections: [
    {
      id: 'examples',
      heading: 'n8n Workflows',
      items: featuredWorkflowCards('de'),
      layout: 'cards',
    },
    {
      id: 'mistral-workflows',
      heading: 'Mistral Workflows',
      items: mistralWorkflowCards('de', true),
      links: [allWorkflowsLink('de')],
      layout: 'cards',
    },
    {
      id: POWER_AUTOMATE_SECTION,
      heading: 'Power Automate Workflows',
      items: powerAutomateCards('de', true),
      links: [powerAutomateCatalogueLink('de')],
      layout: 'cards',
    },
    {
      id: 'leistungen',
      heading: 'Wobei ich Sie unterstütze',
      items: [
        {
          title: 'Daten zwischen Tools übergeben',
          body: 'Rechnungsdaten zur Prüfung bereitstellen oder Anfragen aus einem Formular an das CRM weitergeben.',
          link: { label: 'Automatisierung ansehen', href: PAGE_PAIRS.automation[0] },
        },
        {
          title: 'Fehler in n8n-Workflows beheben',
          body: 'Abbrüche, verlorene Übergaben oder doppelte Einträge untersuchen. Die Korrektur wird mit einem Testfall geprüft.',
          link: { label: 'n8n-Beratung und Reparatur', href: '/n8n-beratung-stuttgart/' },
        },
        {
          title: 'Antworten auf Nachrichten vorbereiten',
          body: 'Ein KI-Agent kann Chat-Anfragen nach Thema sortieren und Antwortentwürfe zur Freigabe vorbereiten. Dafür greift er auf vereinbarte Werkzeuge und Datenquellen zu.',
          link: { label: 'KI-Agenten & MCP', href: PAGE_PAIRS.copilot[0] },
        },
      ],
      layout: 'list',
    },
    {
      id: 'einstieg',
      heading: 'Was für das erste Gespräch hilft',
      points: [
        'Welcher Schritt wiederholt sich oder bleibt hängen?',
        'In welchem Tool beginnt der Ablauf und wo soll das Ergebnis ankommen?',
        'Woran erkennt Ihr Team, dass die Übergabe geklappt hat?',
      ],
      layout: 'text',
    },
    {
      id: 'zusammenarbeit',
      heading: 'Klarer Umfang, direkte Zusammenarbeit',
      paragraphs: [
        'Vor dem Start vereinbaren wir Umfang, Kosten und Zeitrahmen. Anschließend entwickeln und prüfen wir einen konkreten Baustein. Zur Übergabe gehören die vereinbarten Dateien oder Workflows und eine verständliche Dokumentation.',
        'Ich arbeite allein und biete diese Leistungen nebenberuflich an. Verfügbarkeit und weitere Betreuung stimmen wir deshalb ausdrücklich für das jeweilige Projekt ab.',
      ],
      layout: 'text',
    },
    {
      id: 'ueber-mich',
      heading: 'Hugo Martin. Technischer Hintergrund, praktische Umsetzung.',
      paragraphs: [
        'Mein Weg führte vom Maschinenbau in die Softwareentwicklung. Heute arbeite ich als UX Engineer bei EPLAN an einer gemeinsamen Angular-Komponentenbibliothek und an Werkzeugen für Entwickler.',
        'Ein Schwerpunkt sind KI-gestützte Entwicklungsabläufe mit GitHub Copilot: eigene Skills und Agenten, MCP-Anbindungen und die Koordination wiederkehrender Aufgaben. Diese technische Erfahrung prägt auch meine selbstständige Arbeit.',
      ],
      links: [
        { label: 'Mehr über mich', href: '/ueber-hugo-martin/' },
        { label: 'Zusammenarbeit in Stuttgart', href: '/standorte/stuttgart/' },
      ],
      layout: 'profile',
    },
  ],
  faq: {
    id: 'fragen',
    heading: 'Vor dem ersten Projekt',
    items: [
      {
        question: 'Muss ich schon eine vollständige Spezifikation haben?',
        answer: 'Eine kurze Beschreibung reicht für den ersten Kontakt: Was passiert heute, welche Tools sind beteiligt und was soll sich ändern? Daraus klären wir einen passenden ersten Umfang.',
      },
      {
        question: 'Kann ich Unterstützung für ein bestehendes System anfragen?',
        answer: 'Ja. Wir prüfen, wie sich Ihre vorhandenen Tools verbinden lassen oder an welcher Stelle der bestehende Workflow stockt.',
      },
      {
        question: 'Wie werden Preis und Verfügbarkeit vereinbart?',
        answer: 'Beides hängt von Aufgabe, Zugängen und Aufwand ab. Vor einer Beauftragung erhalten Sie einen klaren Vorschlag zu Umfang, Kosten und Zeitrahmen. Meine nebenberufliche Verfügbarkeit planen wir dabei ein.',
      },
    ],
  },
  finalCta: {
    heading: 'Welche Aufgabe möchten Sie angehen?',
    body: 'Beschreiben Sie kurz den aktuellen Ablauf, die verwendeten Tools und das gewünschte Ergebnis. Dann klären wir den nächsten sinnvollen Schritt.',
    action: contactAction('de'),
    note: 'Für den ersten Kontakt genügt eine kurze Beschreibung.',
  },
  footer: pageFooter('de'),
  schemaKinds: ['Person', 'Organization', 'WebSite', 'FAQPage'],
} as const satisfies PageDefinition;
