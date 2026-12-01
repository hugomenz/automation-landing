import { contactAction, pageHeader, pageSeo, PAGE_PAIRS } from '../page.helpers';
import type { PageDefinition } from '../page.types';
import { projectUrls } from '../projects';
import { serviceChoices } from '../service-choices';

export const HOME_DE = {
  key: 'home-de',
  path: '/',
  lang: 'de',
  locale: 'de_DE',
  seo: pageSeo(
    'de',
    '/',
    'Prozessautomatisierung, KI-Agenten und Web-Apps | Hugo Martin',
    'Hugo Martin verbindet Ihre Systeme, automatisiert manuelle Abläufe und entwickelt KI-Agenten und interne Web-Anwendungen. Selbstständig in Stuttgart und remote.',
    PAGE_PAIRS.home,
  ),
  header: pageHeader('de', '/en/'),
  breadcrumbs: [{ label: 'Startseite', path: '/' }],
  hero: {
    h1: 'Weniger Handarbeit in Ihren Abläufen',
    lead: 'Ich verbinde Ihre Tools, automatisiere wiederkehrende Aufgaben und entwickle interne Web-Anwendungen. Für kleine Unternehmen und Entwicklungsteams.',
    primaryCta: contactAction('de'),
    secondaryCta: { label: 'Leistungen ansehen', href: '#leistungen' },
    detail: 'Hugo Martin · Selbstständiger Softwareentwickler in Stuttgart',
    project: 'automation-lab',
  },
  sections: [
    {
      id: 'leistungen',
      heading: 'Wobei ich Sie unterstütze',
      items: serviceChoices.de,
      layout: 'directory',
    },
    {
      id: 'projekte',
      heading: 'Eigenprojekte zum Ausprobieren',
      projects: ['automation-lab', 'menz-ui'],
      links: [{ label: 'Alle Demos im Automation Lab', href: projectUrls.automationLab }],
    },
    {
      id: 'einstieg',
      heading: 'Was sich für einen ersten Auftrag eignet',
      points: [
        'Ein Formular mit dem CRM verbinden und fehlerhafte Eingaben sichtbar machen.',
        'Einen Agenten Informationen sammeln lassen, die Ihr Team heute zusammensucht.',
        'Eine Angular-Ansicht ergänzen, in der Ihr Team Daten prüfen oder bearbeiten kann.',
      ],
    },
    {
      id: 'zusammenarbeit',
      heading: 'So läuft die Zusammenarbeit',
      ordered: true,
      items: [
        { title: 'Aufgabe klären', body: 'Sie schildern den heutigen Ablauf, Ihre Tools und das gewünschte Ergebnis.' },
        { title: 'Projekt abgrenzen', body: 'Wir vereinbaren Umfang, Prüfkriterien, Kosten und Zeitrahmen.' },
        { title: 'Umsetzen und übergeben', body: 'Wir prüfen die Lösung anhand vereinbarter Beispiele. Sie erhalten die vereinbarten Dateien und eine Anleitung für den Betrieb oder die Weiterarbeit.' },
      ],
    },
    {
      id: 'ueber-mich',
      heading: 'Hugo Martin',
      paragraphs: [
        'Vom Maschinenbau bin ich in die Softwareentwicklung gewechselt. Hauptberuflich arbeite ich als UX Engineer bei EPLAN an einer Angular-Komponentenbibliothek und an Entwicklungswerkzeugen.',
        'Selbstständige Projekte übernehme ich nebenberuflich in Stuttgart und remote. Sie arbeiten direkt mit mir und wir stimmen die Verfügbarkeit vorab ab.',
      ],
      links: [
        { label: 'Über mich', href: PAGE_PAIRS.about[0] },
        { label: 'Zusammenarbeit in Stuttgart', href: '/standorte/stuttgart/' },
      ],
      layout: 'profile',
    },
  ],
  faq: {
    id: 'fragen',
    heading: 'Fragen vor dem Projektstart',
    items: [
      {
        question: 'Welche Informationen brauchen Sie für eine Anfrage?',
        answer: 'Beschreiben Sie den heutigen Ablauf, die beteiligten Tools und was sich ändern soll. Eine vollständige Spezifikation ist für den ersten Austausch nicht nötig.',
      },
      {
        question: 'Können Sie mit meinen vorhandenen Systemen arbeiten?',
        answer: 'Ja. Eine API-Anbindung, ein Agent für eine einzelne Aufgabe oder ein Feature im bestehenden Angular-Projekt kann ein passender Einstieg sein. Die vorhandenen Schnittstellen und Zugriffe klären wir vorab.',
      },
      {
        question: 'Wie werden Kosten und Termine festgelegt?',
        answer: 'Vor der Beauftragung erhalten Sie einen Vorschlag zu Umfang, Kosten und Zeitrahmen. Der Vorschlag berücksichtigt den Aufwand und meine nebenberufliche Verfügbarkeit.',
      },
    ],
  },
  finalCta: {
    heading: 'Welchen Ablauf möchten Sie verbessern?',
    body: 'Schreiben Sie mir, wobei Ihr Team heute Zeit verliert und was am Ende einfacher sein soll.',
    action: contactAction('de'),
  },
  schemaKinds: ['Person', 'WebSite', 'FAQPage'],
} as const satisfies PageDefinition;
