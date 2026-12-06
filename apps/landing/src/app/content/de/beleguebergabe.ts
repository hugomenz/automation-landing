import { contactAction, pageFooter, pageHeader, pageSeo } from '../page.helpers';
import type { HandoffPackage, PageDefinition } from '../page.types';

const PATH = '/leistungen/beleguebergabe-automatisieren/' as const;
const CTA = contactAction('de', 'process-automation', 'Belegübergabe prüfen lassen');
const HEADER = pageHeader('de', '/en/', 'process-automation');

function packageInquiry(handoffPackage: HandoffPackage) {
  return { ...contactAction('de', 'process-automation', `${handoffPackage} anfragen`), handoffPackage };
}

export const BELEGUEBERGABE_DE = {
  key: 'beleguebergabe-de',
  path: PATH,
  lang: 'de',
  locale: 'de_DE',
  seo: pageSeo(
    'de',
    PATH,
    'Belegübergabe automatisieren für Agenturen | Hugo Martin',
    'Rechnungsbelege zwischen vorhandenen Tools übergeben. Drei Pakete für Einrichtung, Integration oder Reparatur, ohne Systemwechsel.',
  ),
  header: {
    ...HEADER,
    navigation: HEADER.navigation.map((link) =>
      link.lang === 'en' ? { ...link, label: 'English homepage' } : link,
    ),
    cta: CTA,
  },
  breadcrumbs: [
    { label: 'Startseite', path: '/' },
    { label: 'Leistungen', path: '/leistungen/' },
    { label: 'Belegübergabe', path: PATH },
  ],
  hero: {
    h1: 'Belegübergabe',
    lead: 'Ich verbinde Postfach und Belegablage oder repariere eine fehlerhafte Übergabe.',
    primaryCta: { label: 'Pakete vergleichen', href: `${PATH}#pilot` },
    secondaryCta: { label: 'Beispiel ansehen', href: `${PATH}#testbeispiel` },
  },
  sections: [
    {
      id: 'pilot',
      heading: 'Einmalige Einrichtung',
      layout: 'pricing',
      items: [
        {
          title: 'Start', price: '390 € netto',
          body: 'Eine Quelle, ein Ziel, eine feste Regel.',
          link: packageInquiry('Start'),
        },
        {
          title: 'Workflow', price: '790 € netto', featured: true,
          body: 'Für zwei Tools mit Empfangsnachweis. Ein Fehlerfall inklusive.',
          link: packageInquiry('Workflow'),
        },
        {
          title: 'Prozess', price: 'ab 1.490 € netto',
          body: 'Bis zu zwei Abläufe mit gemeinsamer Abnahme.',
          link: packageInquiry('Prozess'),
        },
      ],
      callout: 'Lizenzen und Extras nach Absprache. Keine Pflichtwartung, Migration, Buchung, Zahlung oder Steuerberatung.',
    },
    {
      id: 'testbeispiel',
      heading: 'Beispiel einer Belegübergabe',
      paragraphs: [
        'Eine Rechnung kommt als PDF per E-Mail. Die Ablage speichert den Anhang, aber die Bestätigung bleibt aus. Der Ablauf prüft, ob der Beleg schon vorhanden ist. So wird er beim zweiten Versuch nicht doppelt abgelegt.',
      ],
      receipt: {
        summary: 'Technischen Ablauf ansehen',
        steps: [
          'Der Anhang erhält eine feste Kennung, bevor er in die Ablage geschrieben wird.',
          'Nach einem Verbindungsfehler (etwa HTTP 503) fragt der Ablauf die Ablage mit derselben Kennung ab.',
          'Liegt die ursprüngliche Bestätigung vor, bleibt es bei einem Beleg. Andernfalls bleibt der Vorgang zur manuellen Prüfung offen.',
        ],
      },
    },
  ],
  faq: {
    id: 'fragen',
    heading: 'Kurz geklärt',
    items: [
      {
        question: 'Was gehört zur Übergabe?',
        answer: 'Bei Start teste ich die vorhandene Ablageregel mit Ihnen. Workflow geht nach Freigabe und mit passenden Zugängen in Betrieb. Bei Prozess dokumentiere ich auch die Zuständigkeiten und die gemeinsame Abnahme.',
      },
      {
        question: 'Welche Tools kommen infrage?',
        answer: 'Ich prüfe zuerst die vorhandenen Funktionen. Bei Bedarf nutze ich Power Automate für Microsoft 365 oder n8n.',
      },
      {
        question: 'Was kommt zum Preis hinzu?',
        answer: 'Gesetzliche Umsatzsteuer, soweit sie anfällt. Lizenzen und Zusatzaufwand weise ich vorab aus. Vereinbarte Mängel können Sie in den ersten 14 Tagen nach Übergabe melden.',
      },
      {
        question: 'Welche Daten brauchen Sie für die Anfrage?',
        answer: 'Das Paket, die beteiligten Tools und einen Satz zum Ablauf. Keine Rechnungen, Zugangsdaten oder Kundendaten über das Formular.',
      },
    ],
  },
  finalCta: {
    heading: 'Welche Übergabe möchten Sie vereinfachen?',
    body: 'Nennen Sie die Tools und beschreiben Sie das Problem kurz.',
    action: CTA,
    note: 'Keine Belege oder Zugangsdaten senden.',
  },
  footer: pageFooter('de'),
  schemaKinds: ['Service', 'BreadcrumbList', 'FAQPage'],
} as const satisfies PageDefinition;
