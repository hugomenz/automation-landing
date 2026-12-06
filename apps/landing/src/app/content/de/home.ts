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
    'KI-Agenten & Prozessautomatisierung | Hugo Martin',
    'KI-Agenten, MCP- und API-Integration, Prozessautomatisierung und individuelle Web-Anwendungen. IT-Dienstleistungen von Hugo Martin in Stuttgart und remote.',
    PAGE_PAIRS.home,
  ),
  header: pageHeader('de', '/en/'),
  breadcrumbs: [{ label: 'Startseite', path: '/' }],
  hero: {
    h1: 'Automatisierung und Webentwicklung',
    lead: 'Ich bin Hugo Martin, Softwareentwickler in Stuttgart. Ich entwickle interne Webanwendungen und verbinde die Tools, mit denen Ihr Team arbeitet.',
    primaryCta: contactAction('de', 'general', 'Projekt anfragen'),
    secondaryCta: { label: 'Belegübergabe ansehen', href: '/#einstieg' },
  },
  sections: [
    {
      id: 'leistungen',
      heading: 'Leistungen',
      layout: 'directory',
      items: [
        { link: { label: 'Prozessautomatisierung', href: '/leistungen/prozessautomatisierung/' }, body: 'Daten zwischen Postfach, Formularen und CRM übertragen.' },
        { link: { label: 'Webentwicklung mit Angular', href: '/leistungen/angular-entwicklung/' }, body: 'Interne Anwendungen, Formulare und Komponenten entwickeln.' },
        { link: { label: 'KI-Agenten und MCP', href: '/leistungen/github-copilot/' }, body: 'Agenten mit Ihren Daten und Werkzeugen verbinden.' },
        { link: { label: 'GitHub Copilot', href: '/leistungen/github-copilot/#entwicklung' }, body: 'Wiederkehrende Entwicklungsaufgaben im Repository hinterlegen.' },
      ],
    },
    {
      id: 'einstieg',
      heading: 'Vom Postfach in die Belegablage',
      paragraphs: [
        'Wenn Rechnungen per E-Mail kommen, muss oft jemand den Anhang von Hand ablegen. Ich verbinde das Postfach mit Ihrer Ablage und richte auf Wunsch eine Empfangsprüfung ein.',
      ],
      links: [{ label: 'Belegübergabe und Preise', href: '/leistungen/beleguebergabe-automatisieren/' }],
      layout: 'text',
    },
    {
      id: 'zusammenarbeit',
      heading: 'Zusammenarbeit',
      paragraphs: [
        'Sie beschreiben die Aufgabe, die beteiligten Tools und das gewünschte Ergebnis. Ich kläre mit Ihnen, was sich sinnvoll abgrenzen lässt und welche Informationen für die Umsetzung fehlen.',
        'Vor dem Start vereinbaren wir Umfang, Kosten und Zeitrahmen. Anschließend entwickeln und prüfen wir einen konkreten Baustein. Zur Übergabe gehören die vereinbarten Dateien oder Workflows und eine verständliche Dokumentation.',
        'Ich arbeite allein und biete diese Leistungen nebenberuflich an. Verfügbarkeit und weitere Betreuung stimmen wir deshalb ausdrücklich für das jeweilige Projekt ab.',
      ],
      layout: 'text',
    },
    {
      id: 'ueber-mich',
      heading: 'Über mich',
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
        answer: 'Ja. Eine MCP- oder API-Anbindung, ein Agenten-Workflow, ein Feature oder eine Angular-Komponente kann ein sinnvoller Einstieg sein.',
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
  },
  footer: pageFooter('de'),
  schemaKinds: ['Person', 'Organization', 'WebSite', 'FAQPage'],
} as const satisfies PageDefinition;
