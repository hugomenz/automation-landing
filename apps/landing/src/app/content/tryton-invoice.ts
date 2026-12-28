import { PAGE_PAIRS } from './page.helpers';
import type { PageEvidence, PageImage, PageLanguage, SectionItem } from './page.types';
import { workflowDetailPage } from './workflow-detail';

const id = 'tryton-invoice-reversal';

function journal(de: boolean): PageImage {
  return {
    src: '/workflow-evidence/tryton-invoice/ledger-1440.png', width: 1440, height: 900,
    alt: de
      ? 'Tryton zeigt sechs Buchungszeilen. Zu jedem der drei Beträge steht ein Gegenbetrag im Journal.'
      : 'Six journal lines in Tryton. Each of the three original amounts has a matching reversal.',
  };
}

export function trytonInvoiceCard(lang: PageLanguage): SectionItem {
  const de = lang === 'de';
  return {
    id,
    title: de ? 'Eingangsrechnung stornieren' : 'Reversing a supplier invoice',
    body: de
      ? 'Warum stehen nach dem Storno noch sechs Zeilen im Journal? So lassen sich Buchung und Gegenbuchung auf beiden Konten prüfen.'
      : 'Why are there still six journal lines after cancellation? Trace the original entry and its reversal on both accounts.',
    preview: journal(de),
    link: { label: de ? 'Storno prüfen' : 'Check the reversal', href: PAGE_PAIRS.trytonInvoice[de ? 0 : 1] },
  };
}

function captures(de: boolean): PageEvidence[] {
  return [
    {
      src: '/workflow-evidence/tryton-invoice/draft-1440.png', width: 1440, height: 900,
      title: de ? 'Entwurf' : 'Draft',
      alt: de ? 'Eingangsrechnung LAB-2026-028 mit zwei Positionen im Status „Draft“.' : 'Supplier invoice LAB-2026-028 in Draft with two lines.',
      caption: de ? 'Zwei Stück zu je 50,00 € und eine zweite Position über 24,35 €.' : 'Two units at €50.00 each and a second line for €24.35.',
    },
    {
      src: '/workflow-evidence/tryton-invoice/posted-1440.png', width: 1440, height: 900,
      title: de ? 'Gebucht' : 'Posted',
      alt: de ? 'Tryton zeigt für LAB-2026-028 den Status „Posted“.' : 'Tryton shows LAB-2026-028 as Posted.',
      caption: de ? 'Die gebuchte Rechnung trägt weiterhin die Referenz des Lieferanten.' : 'The posted invoice still carries the supplier reference.',
    },
    {
      src: '/workflow-evidence/tryton-invoice/cancelled-1440.png', width: 1440, height: 900,
      title: de ? 'Storniert' : 'Cancelled',
      alt: de ? 'Rechnung 1 mit Status „Cancelled“ und Referenz LAB-2026-028.' : 'Invoice 1 marked Cancelled with reference LAB-2026-028.',
      caption: de ? 'Der Status hat sich geändert. Was ist mit den gebuchten Beträgen passiert?' : 'The status has changed. What happened to the posted amounts?',
    },
    {
      src: '/workflow-evidence/tryton-invoice/move-1-1440.png', width: 1440, height: 900,
      title: de ? 'Buchung 1' : 'Entry 1',
      alt: de ? 'Ursprüngliche Buchung mit zwei Materialzeilen und einer Verbindlichkeit.' : 'Original entry with two materials lines and one payable.',
      caption: de ? '100,00 € und 24,35 € für Material stehen 124,35 € auf dem Kreditorenkonto gegenüber.' : 'The €100.00 and €24.35 materials lines correspond to a single €124.35 payable.',
    },
    {
      src: '/workflow-evidence/tryton-invoice/move-2-1440.png', width: 1440, height: 900,
      title: de ? 'Buchung 2' : 'Entry 2',
      alt: de ? 'Stornobuchung mit Verweis auf Buchung 1 und drei Gegenbeträgen.' : 'Reversal linked to entry 1 with three offsetting amounts.',
      caption: de ? 'Die Stornobuchung verweist auf Buchung 1 und kehrt die Vorzeichen aller drei Beträge um.' : 'The reversal points to entry 1 and reverses the signs of all three amounts.',
    },
  ];
}

export const TRYTON_INVOICE_PAGES = (['de', 'en'] as const).map(lang => {
  const de = lang === 'de';
  return workflowDetailPage(lang, {
    id, platform: 'Tryton', paths: PAGE_PAIRS.trytonInvoice,
    title: de ? 'Was bleibt nach dem Storno offen?' : 'What’s left after the reversal?',
    summary: de
      ? 'Die Eingangsrechnung LAB-2026-028 über 124,35 € ist storniert. Im Journal stehen noch sechs Zeilen. Für diesen Vorgang ergibt sich auf jedem der beiden Konten ein Saldo von 0,00 €.'
      : 'Supplier invoice LAB-2026-028 for €124.35 was cancelled. Six lines remain in the journal. For this transaction, the two entries net to €0.00 on each account.',
    status: de ? 'Lokaler Test mit fiktiven Daten' : 'Local test with fictional data',
    overview: {
      image: journal(de),
      evidenceKind: 'local-check',
      caption: de ? 'Im Journal lassen sich die drei Zeilen der Buchung 1 mit den drei Zeilen der Buchung 2 vergleichen.' : 'Compare the three lines of entry 1 with the three lines of entry 2 in the journal.',
    },
    steps: de ? [
      ['Entwurf erfassen', 'Die Erfassungsrolle legte in Tryton zwei Positionen an. Auch nach zwei Klicks auf „Validate“ blieb die Rechnung im Entwurf.'],
      ['Rechnung buchen', 'In diesem Test erforderten „Validate“ und „Post“ jeweils einen Klick pro Rolle. Erst mit dem Klick der Prüfrolle schloss Tryton den jeweiligen Schritt ab.'],
      ['Storno auslösen', 'Die Erfassungsrolle durfte die Rechnung nicht stornieren. Mit der Prüfrolle gelang das Storno.'],
    ] : [
      ['Enter the draft', 'The entry role saved two invoice lines in Tryton. Even after that role clicked “Validate” twice, the invoice stayed in draft.'],
      ['Post the invoice', 'In this test, “Validate” and “Post” each required one click from each role. Tryton completed each step when the review role clicked.'],
      ['Cancel the invoice', 'The entry role could not cancel the invoice. The review role could cancel the invoice.'],
    ],
    use: {
      situation: de
        ? 'Bei einer stornierten Rechnung möchte die Buchhaltung sehen, welche Buchung die Verbindlichkeit ausgleicht.'
        : 'When a supplier invoice is cancelled, accounts payable needs to see which entry offsets the liability.',
      finalStep: de
        ? ['Rechnung 1 nachschlagen', 'Tryton zeigt „Cancelled“. Die Lieferantenreferenz bleibt sichtbar. Über die zweite Buchung lässt sich die erste finden.']
        : ['Look up invoice 1', 'Tryton shows “Cancelled” and retains the supplier reference. Entry 2 links back to entry 1.'],
      integration: de ? 'Über welche Referenz finden Sie die ursprüngliche Buchung und ihr Storno?' : 'Which reference do you use to find the original entry and its reversal?',
    },
    sections: [
      {
        id: 'result', heading: de ? 'Was sich auf den beiden Konten ausgleicht' : 'How the entries offset each other',
        intro: de ? 'Die 0,00 € beziehen sich nur auf LAB-2026-028.' : 'The €0.00 result applies only to LAB-2026-028.',
        layout: 'list',
        items: de ? [
          { title: 'Material', body: '100,00 € und 24,35 € gleichen sich mit −100,00 € und −24,35 € aus.' },
          { title: 'Kreditorenkonto', body: '124,35 € und −124,35 € gleichen sich aus. Es gab keine Zahlung.' },
        ] : [
          { title: 'Materials', body: 'The €100.00 and €24.35 lines cancel out against −€100.00 and −€24.35.' },
          { title: 'Accounts payable', body: 'The €124.35 payable and its −€124.35 reversal cancel out. No payment was made.' },
        ],
      },
      {
        id: 'screenshots', heading: de ? 'Vom Entwurf zur Stornobuchung' : 'From draft to reversal',
        intro: de
          ? 'Ein Prozess bediente beide Testrollen über den Tryton-Client Proteus. Es gab weder eine unabhängige Freigabe durch eine zweite Person noch eine steuerliche Prüfung.'
          : 'One process operated both test roles through the Tryton client Proteus. There was no independent human approval or tax review.',
        captures: captures(de),
      },
      {
        id: 'read-check', heading: de ? 'Wer konnte den Entwurf lesen?' : 'Who could read the draft?',
        intro: de
          ? 'In einem separaten Lesetest lieferte eine von neun Anfragen Rechnungsdaten. Die Prüfrolle erhielt beide Positionen und 124,35 € netto. Für dieselbe Referenz erhielt die Erfassungsrolle ROLE_DENIED.'
          : 'In a separate read test, one of nine requests returned invoice data. The review role received both lines and €124.35 net. The entry role received ROLE_DENIED for the same reference.',
        evidence: {
          src: '/workflow-evidence/tryton-invoice/mcp-1280.png', width: 1280, height: 900,
          alt: de ? 'Node.js-Ausgabe des lokalen Lesetests mit einer erfolgreichen Abfrage und acht Antworten ohne Rechnungsdaten.' : 'Node.js output of the local read test with one successful request and eight responses without invoice data.',
          caption: de
            ? 'Nach dem Storno meldete das Werkzeug NO_DRAFT. Nach der Abmeldung wies es die alte Sitzung mit SESSION_DENIED zurück.'
            : 'After cancellation, the tool returned NO_DRAFT. After logout, it rejected the old session with SESSION_DENIED.',
        },
        paragraphs: [de
          ? 'Ein eigener lokaler Adapter nutzte das MCP SDK über stdio. Er öffnete die SQLite-Datenbank von Tryton schreibgeschützt und las die Daten per SQL. Mistral blieb aus. Der Test umfasste keine native MCP-Anbindung an Tryton, keine direkte n8n-API und keinen Produktivbetrieb. Er ist keine Sicherheitszertifizierung.'
          : 'A custom local adapter used the MCP SDK over stdio. It opened Tryton’s SQLite database in read-only mode and queried it with SQL. Mistral was off. The test involved no native Tryton MCP integration, direct n8n API connection or production system. It provides no security certification.'],
      },
    ],
  });
});
