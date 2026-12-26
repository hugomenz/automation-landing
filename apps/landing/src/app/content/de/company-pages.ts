import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from '../page.helpers';
import type { PageDefinition } from '../page.types';

export const ABOUT_HUGO_MARTIN_DE = {
  key: 'about-hugo-martin-de',
  path: '/ueber-hugo-martin/',
  lang: 'de',
  locale: 'de_DE',
  seo: pageSeo(
    'de',
    '/ueber-hugo-martin/',
    'Über Hugo Martin | Automatisierung, Angular & QA',
    'UX Engineer in Stuttgart mit Erfahrung in Angular, Prozessautomatisierung und reproduzierbaren Tests. Persönliche Zusammenarbeit mit dokumentierter Übergabe.',
    PAGE_PAIRS.about,
  ),
  header: pageHeader('de', PAGE_PAIRS.about[1]),
  breadcrumbs: [
    { label: 'Startseite', path: '/' },
    { label: 'Über Hugo Martin', path: '/ueber-hugo-martin/' },
  ],
  hero: {
    h1: 'Hugo Martin',
    lead: 'Ich verbinde UX- und Angular-Entwicklung mit praktischer Prozessautomatisierung und reproduzierbaren Tests.',
    primaryCta: contactAction('de'),
    secondaryCta: {
      label: 'Mein Profil auf LinkedIn',
      href: 'https://www.linkedin.com/in/hugomartin-menz/',
      external: true,
    },
    portrait: {
      src: '/hugo.jfif',
      alt: 'Porträt von Hugo Martin',
      width: 400,
      height: 400,
    },
  },
  sections: [
    {
      id: 'hintergrund',
      heading: 'Arbeitsweise & technischer Hintergrund',
      paragraphs: [
        'Mein beruflicher Weg führte vom Maschinenbau zur Softwareentwicklung. Als UX Engineer arbeite ich mit Angular, Komponentenbibliotheken und internen Werkzeugen. Für ein Automatisierungsprojekt beginne ich mit einem klaren, prüfbaren Testfall.',
        'Je nach Ablauf prüfe ich Wiederholungen, Dubletten und Freigabegrenzen mit Testdaten. Die Lösung wird erst nach vereinbarten Prüfungen übergeben.',
      ],
      layout: 'text',
    },
    {
      id: 'leistungen',
      heading: 'Was Sie konkret beauftragen können',
      items: [
        { title: 'Prozess- & Belegautomatisierung', body: 'Eingänge prüfen, Aufträge als Entwurf übergeben und Dubletten abfangen.', link: { label: 'Prozessautomatisierung', href: '/leistungen/prozessautomatisierung/' } },
        { title: 'Angular-Oberflächen verbessern', body: 'Formulare, Navigation und Komponenten klar und wartbar strukturieren.', link: { label: 'Angular-Entwicklung', href: '/leistungen/angular-entwicklung/' } },
        { title: 'QA & Playwright-Prüfungen', body: 'Reproduzierbare Tests für kritische Nutzerwege und Layout-Kontrollen.', link: { label: 'QA Automation', href: '/leistungen/angular-entwicklung/#navigation-qa' } },
      ],
      links: [
        { label: 'Dokumentierte Testläufe ansehen', href: '/faelle/' },
        { label: 'KI-Agenten & MCP', href: '/leistungen/github-copilot/' },
      ],
      layout: 'list',
    },
    {
      id: 'zusammenarbeit',
      heading: 'Sie arbeiten direkt mit mir',
      paragraphs: ['Ich arbeite persönlich und nebenberuflich. Umfang, Verfügbarkeit, Kosten und Übergabe stimmen wir vor dem Start ab. Gespräche und Dokumentation sind auf Deutsch, Englisch oder Spanisch möglich.'],
      links: [{ label: 'Zusammenarbeit in Stuttgart', href: '/standorte/stuttgart/' }],
      layout: 'text',
    },
  ],
  finalCta: {
    heading: 'Direkt ins Gespräch kommen',
    body: 'Schildern Sie kurz Ihr Vorhaben. Wir klären, welcher erste Testschritt sinnvoll ist.',
    action: contactAction('de', 'general', 'Kontakt aufnehmen'),
  },
  footer: pageFooter('de'),
  schemaKinds: ['ProfilePage', 'BreadcrumbList'],
} as const satisfies PageDefinition;

export const CONTACT_DE = {
  key: 'contact-de',
  path: '/kontakt/',
  lang: 'de',
  locale: 'de_DE',
  seo: pageSeo(
    'de',
    '/kontakt/',
    'Projektanfrage | Hugo Martin',
    'Schildern Sie einen manuellen Geschäftsprozess oder eine Webanwendung, die geprüft werden soll. Persönlicher Kontakt in Stuttgart.',
    PAGE_PAIRS.contact,
  ),
  header: pageHeader('de', PAGE_PAIRS.contact[1]),
  breadcrumbs: [
    { label: 'Startseite', path: '/' },
    { label: 'Kontakt', path: '/kontakt/' },
  ],
  hero: { h1: 'Ablauf kurz schildern.', lead: 'Schreiben Sie in wenigen Sätzen, welcher Prozess heute Zeit kostet oder welche Webanwendung geprüft werden soll.' },
  sections: [
    {
      id: 'anfrage-hilfe',
      heading: 'Was für die erste Einschätzung hilft',
      items: [
        { title: 'Konkreter Engpass', body: 'Welcher Schritt kostet heute Zeit oder führt zu Fehlern?' },
        { title: 'Werkzeuge', body: 'Welche Systeme und Daten sind beteiligt?' },
        { title: 'Ergebnis', body: 'Was soll am Ende zur Prüfung oder Freigabe vorliegen?' },
      ],
      links: [{ label: 'Zu den Praxisbeispielen', href: PAGE_PAIRS.cases[0] }],
      layout: 'list',
    },
  ],
  finalCta: {
    heading: 'Ihre Projektanfrage',
    body: 'Ein konkretes Beispiel mit Testdaten genügt. Bitte keine vertraulichen Belege oder Zugangsdaten senden.',
    action: contactAction('de', 'general', 'Anfrage schreiben'),
  },
  footer: pageFooter('de'),
  schemaKinds: ['ContactPage', 'BreadcrumbList'],
} as const satisfies PageDefinition;
