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
    'Fehlende oder doppelte Rechnungsbelege zwischen zwei vorhandenen Tools? Automatisierungspakete für Agenturen: einrichten, verbinden oder eine bestehende Übergabe reparieren.',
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
    h1: 'Rechnungsbelege zuverlässig übergeben, ohne Systemwechsel',
    lead: 'Eine Rechnung taucht doppelt auf oder nach einem Fehler lässt sich nicht erkennen, ob sie angekommen ist. Ich richte eine neue Übergabe zwischen Ihren Tools ein oder repariere einen nachstellbaren Fehler im bestehenden Ablauf.',
    primaryCta: CTA,
    secondaryCta: { label: 'Beispiel mit Testdaten ansehen', href: `${PATH}#testbeispiel` },
    trustLine: 'Drei Pakete · einmalige Einrichtung ab 390 € netto · keine Pflichtwartung',
  },
  sections: [
    {
      id: 'fehlerbild',
      heading: 'Wo kippt die Übergabe?',
      items: [
        {
          title: 'Derselbe Beleg landet zweimal im Ziel',
          body: 'Ein zweiter Eingangskanal oder ein erneuter Versand erzeugt einen weiteren Eintrag.',
        },
        {
          title: 'Eine Fehlermeldung lässt den Status offen',
          body: 'Das Ziel hat möglicherweise schon gespeichert. Ohne Bestätigung ist unklar, ob Sie erneut senden sollten.',
        },
        {
          title: 'Ein Beleg bleibt hängen',
          body: 'Eine Zuordnung fehlt oder die Übergabe bricht ab. Im Arbeitsablauf ist nicht sichtbar, was noch geprüft werden muss.',
        },
      ],
      layout: 'list',
    },
    {
      id: 'pilot',
      eyebrow: 'Einmalige Einrichtung · Preise für Unternehmen',
      heading: 'Drei Pakete für Ihre Belegübergabe',
      intro: 'Wählen Sie nach Aufgabe, nicht nach Tool. Vor dem Start klären wir den Umfang, die Schnittstellen und das Ergebnis, an dem Sie die Automation abnehmen.',
      items: [
        {
          title: 'Start: 390 € netto',
          body: 'Ein klarer Standardablauf in Ihrer vorhandenen Umgebung. Zum Beispiel: Rechnungen aus einem freigegebenen Postfach geordnet in einer Ablage bereitstellen.',
          points: [
            'Eine Quelle, ein Ziel, eine feste Regel und vorhandene Standardfunktionen.',
            'Einrichtung, Test am vereinbarten Beispiel und kurze Übergabe. Keine individuelle Schnittstelle.',
          ],
        },
        {
          title: 'Workflow: 790 € netto',
          body: 'Ein neuer oder reparierter Ablauf zwischen zwei vorhandenen Tools. Zum Beispiel: Belege übergeben, Empfang prüfen und unklare Fälle zur Kontrolle markieren.',
          points: [
            'Ein Übergabetyp, eine definierte Ausnahme, Prüfung in der Testumgebung und dokumentierter Rückweg.',
            'Technische Inbetriebnahme im vereinbarten Umfang nach Freigabe und sofern die nötigen Zugänge vorhanden sind.',
          ],
        },
        {
          title: 'Prozess: ab 1.490 € netto',
          body: 'Bis zu zwei zusammenhängende Abläufe. Zum Beispiel: Belege zuordnen und zur Freigabe vorlegen, danach bestätigte Belege an das Ziel übergeben.',
          points: [
            'Festpreis nach kurzer Prüfung, mit benannten Zuständigkeiten und gemeinsamem Abnahmetest.',
            'Dokumentation, Übergabe und auf Wunsch ein separates Angebot für weitere Betreuung.',
          ],
        },
      ],
      paragraphs: [
        'Die Preise gelten einmalig und zuzüglich gesetzlicher Umsatzsteuer, soweit sie anfällt. Lizenzen und Zusatzaufwand werden vorab separat ausgewiesen. Vereinbarte Mängel können Sie in den ersten 14 Tagen nach der Übergabe melden; es gibt kein Pflichtabo.',
        'Buchungen, Zahlungen und steuerliche Beurteilungen bleiben bei Ihnen oder Ihrer Kanzlei. Keine Datenmigration. Zugang und Termin für die Inbetriebnahme klären wir vor Beauftragung.',
      ],
      layout: 'list',
    },
    {
      id: 'testbeispiel',
      eyebrow: 'Beispiel mit Testdaten · kein Kundenprojekt',
      heading: 'Gespeichert, aber die Bestätigung fehlt',
      intro: 'In einem Test zur Übergabe von Termindaten an einen nachgebildeten CRM-Empfänger habe ich denselben Fehlertyp nachgestellt.',
      ordered: true,
      layout: 'ledger',
      items: [
        {
          label: '01',
          title: 'Das Ziel speichert, die Schnittstelle meldet HTTP 503',
          body: 'Der sendende Ablauf sieht einen Fehler, obwohl die Übergabe bereits gespeichert wurde.',
        },
        {
          label: '02',
          title: 'Vor der Korrektur entstehen Dubletten',
          body: 'Der Empfänger behandelt den automatischen Wiederholungsversuch und die erneute Ausführung als neue Übergaben: drei Einträge für dasselbe Ereignis.',
        },
        {
          label: '03',
          title: 'Nach der Korrektur bleibt derselbe Empfangsnachweis',
          body: 'Die Wiederholungen verwenden dieselbe Kennung. Der Empfänger gibt die ursprüngliche Bestätigung zurück: ein Eintrag, kein Duplikat.',
        },
      ],
      callout: 'Der Test zeigt das Prinzip, nicht die Eignung Ihrer Schnittstelle. Kann das Ziel eine frühere Übergabe nicht bestätigen, bleibt der Fall offen und sichtbar, statt blind erneut zu senden.',
    },
    {
      id: 'werkzeuge',
      heading: 'Was schon funktioniert, bleibt',
      paragraphs: [
        'Deckt eine vorhandene Funktion den Fehlerfall ab, brauchen Sie keine zusätzliche Automatisierung. Für Abläufe in Microsoft 365 kann Power Automate passen. Für einen Übergang zwischen mehreren Systemen kommt n8n infrage. Entscheidend sind Ihre Schnittstellen, Berechtigungen und der nachvollziehbare Empfang.',
        'ChatGPT kann später helfen, offene Fälle zu erklären. Ob ein Beleg übergeben wurde, entscheidet die Rückmeldung des Zielsystems. Buchungen und Freigaben bleiben bei Ihrem Team oder Ihrer Kanzlei.',
      ],
      links: [{ label: 'Mehr über Prozessautomatisierung', href: '/leistungen/prozessautomatisierung/' }],
      layout: 'text',
    },
  ],
  faq: {
    id: 'fragen',
    heading: 'Fragen zur Belegübergabe',
    items: [
      {
        question: 'Ersetzen Sie unsere Buchhaltungssoftware oder Kanzlei?',
        answer: 'Nein. Ich bearbeite den technischen Übergang zwischen vorhandenen Tools. Prüfung, Buchung, Zahlung und steuerliche Beurteilung bleiben bei Ihnen oder Ihrer Kanzlei.',
      },
      {
        question: 'Was passiert, wenn die Aufgabe nicht ins Paket passt?',
        answer: 'Sie erhalten vorab einen klaren Leistungsumfang. Reicht eine vorhandene Funktion aus, empfehle ich nur die nötige Einrichtung. Passt die Aufgabe nicht ins Paket, bekommen Sie vor Beauftragung ein separates Angebot oder eine Absage.',
      },
      {
        question: 'Muss ich für die Anfrage echte Belege schicken?',
        answer: 'Nein. Nennen Sie nur die zwei Tools, das Fehlerbild, die ungefähre Anzahl der Fälle und den Aufwand. Senden Sie keine Belege, Zugangsdaten oder Kundendaten über das Formular.',
      },
    ],
  },
  finalCta: {
    heading: 'Welche Übergabe macht Ihnen Arbeit?',
    body: 'Nennen Sie die beiden Tools, was schiefläuft, wie oft es vorkommt und wie viel Zeit die Nacharbeit kostet.',
    action: CTA,
    note: 'Bitte keine Belege, Kundendaten oder Zugangsdaten senden.',
  },
  footer: pageFooter('de'),
  schemaKinds: ['Service', 'BreadcrumbList', 'FAQPage'],
} as const satisfies PageDefinition;
