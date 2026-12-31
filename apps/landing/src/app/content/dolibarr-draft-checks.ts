import type { PageImage, PagePath } from './page.types';
import { workflowDetailPage } from './workflow-detail';

interface Copy {
  title: string;
  summary: string;
  compare: string;
  normal: string;
  finding: string;
  decision: string;
  question: string;
  record: string;
}

interface Check {
  number: 3 | 4 | 5 | 6;
  id: string;
  paths: readonly [PagePath, PagePath];
  erpSize: readonly [number, number];
  outputSize: readonly [number, number];
  de: Copy;
  en: Copy;
}

const checks: readonly Check[] = [
  {
    number: 3, id: 'dolibarr-order-line',
    paths: ['/workflows/dolibarr/menge-stueckpreis/', '/en/cases/dolibarr/order-quantity-price/'],
    erpSize: [635, 104], outputSize: [476, 140],
    de: {
      title: 'Menge und Stückpreis im Auftrag vergleichen',
      summary: 'Der Entwurf ergibt 240 € netto. Vereinbart sind vier Teile zu je 60 €. Im Entwurf stehen sechs zu je 40 €.',
      compare: 'n8n vergleicht Menge und Stückpreis der Position mit den Angaben in der CSV.',
      normal: 'Bei vier Teilen zum vereinbarten Stückpreis stimmen beide Felder überein.',
      finding: 'Die Prüfliste zeigt beide Abweichungen bei gleichem Nettobetrag.',
      decision: 'Der Vertrieb klärt die Stückzahl und den Preis vor der Übergabe an die Werkstatt.',
      question: 'Wo halten Sie die vereinbarte Menge und den Stückpreis fest?',
      record: 'Auftragszeile im Entwurf (PROV2)',
    },
    en: {
      title: 'Compare the order quantity and unit price',
      summary: 'The draft totals €240 before tax. The agreed terms are four parts at €60 each. The draft lists six at €40 each.',
      compare: 'n8n checks the quantity and unit price on the draft line against the CSV.',
      normal: 'Four parts at the agreed unit price match both fields.',
      finding: 'The review lists both discrepancies even though the net total matches.',
      decision: 'Sales checks the quantity and price before handing the order to the workshop.',
      question: 'Where do you record the agreed quantity and unit price?',
      record: 'Order line in draft (PROV2)',
    },
  },
  {
    number: 4, id: 'dolibarr-po-reference',
    paths: ['/workflows/dolibarr/bestellnummer-abgleichen/', '/en/cases/dolibarr/purchase-order-reference/'],
    erpSize: [330, 58], outputSize: [416, 165],
    de: {
      title: 'Bestellnummer im Rechnungsentwurf prüfen',
      summary: 'Die Rechnungsentwürfe lauten jeweils auf 120 € netto. Für S-32 fehlt PO-502. Bei S-33 steht PO-530 statt PO-503.',
      compare: 'n8n ordnet die Einsatzliste aus der CSV dem Entwurf und dem Kunden zu.',
      normal: 'Für S-31 steht PO-501 im Entwurf und in der Einsatzliste.',
      finding: 'Die Ausgabe zeigt je Einsatz die erwartete und die eingetragene Nummer.',
      decision: 'Das Büro klärt die Nummer anhand der Einsatzliste, bevor es den Entwurf korrigiert.',
      question: 'Wo kann das Büro die Bestellnummer je Einsatz nachschlagen?',
      record: 'Referenz am Rechnungsentwurf',
    },
    en: {
      title: 'Check purchase order numbers on draft invoices',
      summary: 'The draft invoices each total €120 before tax. S-32 is missing PO-502. S-33 shows PO-530 instead of PO-503.',
      compare: 'n8n matches each job in the CSV to the draft invoice and customer.',
      normal: 'Both the job list and the draft show PO-501 for S-31.',
      finding: 'The output shows the expected and recorded number for each job.',
      decision: 'The office checks the number against the job list before correcting the draft.',
      question: 'Where can staff look up the purchase order for each job?',
      record: 'Draft invoice reference',
    },
  },
  {
    number: 5, id: 'dolibarr-quote-validity',
    paths: ['/workflows/dolibarr/angebotsfrist-pruefen/', '/en/cases/dolibarr/quote-validity/'],
    erpSize: [372, 89], outputSize: [476, 138],
    de: {
      title: 'Angebotsfrist mit dem Vergabetag abgleichen',
      summary: 'Der Einkauf entscheidet am 31. Dezember. Der Entwurf M-602 gilt bis zum 20. Dezember. Es fehlen elf Tage.',
      compare: 'n8n stellt das Gültigkeitsdatum aus Dolibarr dem Vergabetag im CSV-Plan gegenüber.',
      normal: 'Das Angebot M-601 gilt bis einschließlich 31. Dezember.',
      finding: 'Die Ausgabe zeigt für M-602 eine Lücke von elf Tagen.',
      decision: 'Die Kalkulation prüft mit dem Einkauf, ob die Bindefrist verlängert werden soll.',
      question: 'Wo ist der Vergabetag für Ihre Angebote festgehalten?',
      record: 'Gültigkeitsdaten aus dem Angebotsentwurf',
    },
    en: {
      title: 'Check whether the quote covers the award date',
      summary: 'Purchasing plans to decide on 31 December. Draft quote M-602 expires on 20 December, eleven days early.',
      compare: 'n8n compares the expiry date in Dolibarr with the award date in the CSV schedule.',
      normal: 'Quote M-601 is valid through 31 December.',
      finding: 'The output shows an eleven-day gap for M-602.',
      decision: 'The estimator checks with purchasing whether to extend the validity period.',
      question: 'Where do you record the expected award date for a quote?',
      record: 'Validity dates from the draft quote',
    },
  },
  {
    number: 6, id: 'dolibarr-service-period',
    paths: ['/workflows/dolibarr/wartungszeitraum-pruefen/', '/en/cases/dolibarr/service-period/'],
    erpSize: [477, 102], outputSize: [476, 156],
    de: {
      title: 'Betriebspause im Wartungszeitraum erkennen',
      summary: 'W-702 deckt die Wartung vom 1. bis 31. Dezember ab. Der Standort schließt vom 29. Dezember bis 3. Januar. Drei Tage überschneiden sich.',
      compare: 'n8n vergleicht den Zeitraum der Leistungszeile mit dem Pausenplan in der CSV.',
      normal: 'Eine Pause ab 1. Januar überschneidet sich mit keinem Dezembertag.',
      finding: 'Die Ausgabe markiert drei Tage für die Prüfung der Leistungszeit.',
      decision: 'Der Service prüft den Vertrag und entscheidet über das weitere Vorgehen.',
      question: 'Wie erfährt der Service von Schließzeiten Ihrer Standorte?',
      record: 'Wartungszeile im Rechnungsentwurf',
    },
    en: {
      title: 'Find closures during a maintenance period',
      summary: 'W-702 covers maintenance from 1 to 31 December. The site closes from 29 December to 3 January. Three days overlap.',
      compare: 'n8n checks the service line dates against the closure schedule in the CSV.',
      normal: 'A closure starting on 1 January leaves December unaffected.',
      finding: 'The output flags three days for a review of the service period.',
      decision: 'The service team checks the contract and decides what to do next.',
      question: 'How does the service team find out when a site is closed?',
      record: 'Maintenance line in the draft invoice',
    },
  },
];

export const DOLIBARR_CHECK_PAGES = checks.flatMap(check => (['de', 'en'] as const).map(lang => {
  const de = lang === 'de';
  const copy = check[lang];

  function capture(role: 'erp' | 'flow' | 'output', [width, height]: readonly [number, number], alt: string): PageImage {
    return { src: `/workflow-evidence/dolibarr-drafts/d${check.number}-${role}.png`, width, height, alt, doubleZoom: width < 800 };
  }

  const result = capture('output', check.outputSize, copy.finding);
  return workflowDetailPage(lang, {
    id: check.id, paths: check.paths, platform: 'Dolibarr',
    title: copy.title, summary: copy.summary,
    status: de ? 'n8n · Lokaler Lesetest' : 'n8n · Local read-only test',
    overview: {
      evidenceKind: 'n8n-editor',
      image: capture('flow', [995, 342], de ? 'n8n · CSV einlesen, Dolibarr-Entwurf abrufen und prüfen' : 'n8n · Read the CSV, retrieve the Dolibarr draft and check it'),
      caption: de ? 'Fiktive Daten · Dolibarr 24.0.4 und n8n 2.50.7. n8n liest den Entwurf per GET.'
        : 'Fictional data · Dolibarr 24.0.4 and n8n 2.50.7. n8n reads the draft with GET.',
      featuredPart: 1,
      parts: [capture('erp', check.erpSize, copy.record)],
    },
    steps: [
      [de ? 'Entwurf lesen' : 'Read the draft', de ? 'n8n liest die Felder aus Dolibarr und lädt die Vergleichsdaten aus der CSV.' : 'n8n reads the draft fields from Dolibarr and the comparison values from a CSV.'],
      [de ? 'Angaben vergleichen' : 'Compare the fields', copy.compare],
      [de ? 'Ausgabe lesen' : 'Read the output', copy.finding],
    ],
    use: {
      situation: de ? 'Der Test verwendet Entwürfe. Alle Buchungs- und Freigabeschritte bleiben beim Betrieb.' : 'The test uses drafts. Posting and approval stay with the team.',
      finalStep: [de ? 'Befund prüfen' : 'Review the finding', copy.decision],
      integration: copy.question,
    },
    sections: [{
      id: 'result', layout: 'list',
      heading: de ? 'Ergebnis der Stichprobe' : 'Sample test result',
      intro: de ? 'Zwei lokale Läufe lieferten dasselbe Ergebnis. Die Entwürfe blieben unverändert.'
        : 'Two local runs returned the same result. The drafts stayed unchanged.',
      captures: [{ ...result, title: de ? 'n8n · Ausgabe' : 'n8n · Output', caption: copy.finding }],
      items: [
        { title: de ? 'Passender Entwurf' : 'Matching draft', body: copy.normal },
        { title: de ? 'Zur manuellen Prüfung' : 'For manual review', body: de
          ? 'Bei falscher Kundenzuordnung oder HTTP 404 prüft das Team den Verweis. Gleiche CSV-Zeilen werden je Lauf zusammengefasst.'
          : 'Staff check the reference if the customer does not match or the API returns HTTP 404. Identical CSV rows are grouped within each run.' },
      ],
    }],
  });
}));
