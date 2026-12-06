import { contactAction, pageFooter, pageHeader, pageSeo } from '../page.helpers';
import type { PageDefinition } from '../page.types';

const PATH = '/leistungen/beleguebergabe-automatisieren/' as const;
const CTA = contactAction('de', 'process-automation', 'Belegübergabe prüfen lassen');
const HEADER = pageHeader('de', '/en/', 'process-automation');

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
    { label: 'Belegübergabe automatisieren', path: PATH },
  ],
  hero: {
    kicker: 'Prozessautomatisierung für Agenturen und IT-Dienstleister',
    h1: 'Rechnungsbelege übergeben, ohne Systemwechsel',
    lead: 'Ich verbinde Ihre vorhandenen Tools oder repariere eine Übergabe, bei der Belege fehlen oder doppelt ankommen.',
    primaryCta: { label: 'Pakete vergleichen', href: `${PATH}#pilot` },
    secondaryCta: { label: 'Beispiel mit Testdaten ansehen', href: `${PATH}#testbeispiel` },
    trustLine: 'Einmalige Einrichtung ab 390 € netto · keine Pflichtwartung',
  },
  sections: [
    {
      id: 'pilot',
      eyebrow: 'Einmalige Preise für Unternehmen',
      heading: 'Drei Pakete. Drei klare Umfänge.',
      items: [
        {
          title: 'Start',
          price: '390 € netto',
          body: 'Ein Standardablauf. Beispiel: Postfach → Ablage.',
          points: ['Eine Quelle, ein Ziel, eine feste Regel', 'Einrichtung mit vorhandenen Funktionen', 'Test und kurze Übergabe'],
          link: contactAction('de', 'process-automation', 'Start anfragen'),
        },
        {
          title: 'Workflow',
          label: 'Für zwei Tools',
          price: '790 € netto',
          featured: true,
          body: 'Neu einrichten oder eine fehlerhafte Übergabe reparieren.',
          points: ['Zwei Tools, ein Ablauf, eine Ausnahme', 'Empfang prüfen und Fehler sichtbar machen', 'Inbetriebnahme nach Freigabe und mit passenden Zugängen'],
          link: contactAction('de', 'process-automation', 'Workflow anfragen'),
        },
        {
          title: 'Prozess',
          price: 'ab 1.490 € netto',
          body: 'Zwei Abläufe verbinden. Beispiel: Freigabe → Übergabe.',
          points: ['Bis zu zwei zusammenhängende Abläufe', 'Zuständigkeiten und gemeinsame Abnahme', 'Dokumentation und Übergabe'],
          link: contactAction('de', 'process-automation', 'Prozess anfragen'),
        },
      ],
      callout: 'Lizenzen und Extras nach Absprache. Keine Migration, Buchung, Zahlung oder Steuerberatung.',
      layout: 'pricing',
    },
    {
      id: 'testbeispiel',
      eyebrow: 'Testdaten · kein Kundenprojekt',
      heading: 'Ein Fehler. Ein Beleg statt drei.',
      intro: 'Nachgestellt mit Termindaten und einem simulierten CRM. Kein Test mit Ihrem Buchhaltungssystem.',
      ordered: true,
      layout: 'ledger',
      items: [
        { title: 'Gespeichert, aber HTTP 503', body: 'Die Bestätigung bleibt aus.' },
        { title: 'Vorher: drei Einträge', body: 'Wiederholungen erzeugen Dubletten.' },
        { title: 'Nachher: ein Eintrag', body: 'Dieselbe Kennung liefert die ursprüngliche Bestätigung.' },
      ],
      callout: 'Kein Nachweis im Ziel? Der Fall bleibt zur Prüfung offen, statt blind erneut zu senden.',
    },
  ],
  faq: {
    id: 'fragen',
    heading: 'Kurz geklärt',
    items: [
      {
        question: 'Welche Tools kommen infrage?',
        answer: 'Zuerst die vorhandene Funktion. Wenn sie nicht reicht, prüfe ich Power Automate für Microsoft 365 oder n8n für die Übergabe zwischen Tools. Keine Pflicht zu neuer Software.',
      },
      {
        question: 'Was kommt zum Preis hinzu?',
        answer: 'Die Preise gelten einmalig, zuzüglich gesetzlicher Umsatzsteuer, soweit sie anfällt. Lizenzen und Zusatzaufwand werden vorab separat ausgewiesen. Vereinbarte Mängel können Sie in den ersten 14 Tagen nach der Übergabe melden.',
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
