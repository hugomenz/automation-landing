import { PAGE_PAIRS } from './page.helpers';
import type { PageEvidence, PageImage, PageLanguage, SectionItem } from './page.types';
import { workflowDetailPage } from './workflow-detail';

function picture(name: string, alt: string): PageImage {
  const size = name === 'conflict-log' ? { width: 585, height: 210 }
    : name === 'balance-log' ? { width: 334, height: 645, doubleZoom: true }
    : { width: 1440, height: 900 };
  return {
    src: `/workflow-evidence/tryton/${name}.png`, alt,
    ...size,
  };
}

function capture(name: string, alt: string, caption: string): PageEvidence {
  return { ...picture(name, alt), caption };
}

function logCapture(name: 'conflict-log' | 'balance-log', de: boolean, alt: string, caption: string): PageEvidence {
  const label = de ? 'Archivierter Protokollauszug · ' : 'Historical log extract · ';
  return capture(name, label + alt, label + caption);
}

function complaint(lang: PageLanguage) {
  const de = lang === 'de';
  return {
    id: 'tryton-complaint', paths: PAGE_PAIRS.trytonComplaint,
    title: de ? 'Zweimal gemeldet. Zwei Reklamationen?' : 'Same complaint twice. How many cases?',
    preview: picture('complaint', de
      ? 'Tryton zeigt die Reklamation 1 im Entwurf. Von fünf Teilen wurden vier als erhalten gemeldet.'
      : 'Tryton shows complaint 1 in draft. The customer reported receiving four of five items.'),
  };
}

function receipt(lang: PageLanguage) {
  const de = lang === 'de';
  return {
    id: 'tryton-receipt', paths: PAGE_PAIRS.trytonReceipt,
    title: de ? 'Sieben Teile. Aber die richtigen?' : 'Seven items. Are they the right ones?',
    preview: picture('purchase', de
      ? 'Tryton zeigt die Bestellung MENZ-PO-001 mit fünf A und zwei B. Der Wareneingang ist vollständig.'
      : 'Tryton purchase order MENZ-PO-001 lists five A and two B. The shipment status is Received.'),
  };
}

export function trytonOperationsCards(lang: PageLanguage): readonly SectionItem[] {
  const de = lang === 'de';
  const sale = complaint(lang);
  const purchase = receipt(lang);
  return [{
    id: sale.id, title: sale.title, preview: sale.preview,
    body: de
      ? 'Dieselbe Meldung kommt erneut. Dann ändert der Kunde die Menge von vier auf drei. Was steht jetzt im Entwurf?'
      : 'The customer resends a complaint, then changes four items to three. Which quantity stays in the draft?',
    link: { label: de ? 'Reklamation prüfen' : 'Check the complaint', href: sale.paths[de ? 0 : 1] },
  }, {
    id: purchase.id, title: purchase.title, preview: purchase.preview,
    body: de
      ? 'Sechs A und ein B ergeben auch sieben. Wie erkennt das Lager den Fehler und was bleibt bei einer Teillieferung offen?'
      : 'Six A and one B also add up to seven. How does the warehouse spot the mix-up and track a split delivery?',
    link: { label: de ? 'Lieferungen vergleichen' : 'Compare deliveries', href: purchase.paths[de ? 0 : 1] },
  }];
}

function complaintPage(lang: PageLanguage) {
  const de = lang === 'de';
  const { id, paths, title, preview } = complaint(lang);
  return workflowDetailPage(lang, {
    id, paths, title, platform: 'Tryton',
    status: de ? 'Reklamation' : 'Sales complaint',
    summary: de
      ? 'Ein Kunde meldet, dass er von fünf bestellten Teilen vier erhalten hat. Er schickt dieselbe Meldung noch einmal. In Tryton bleibt es bei einem Entwurf. Ändert er die Angabe auf drei, meldet der Import einen Konflikt. Der Vertrieb prüft, welche Zahl stimmt.'
      : 'A customer reports receiving four of the five items ordered. When the message arrives again, Tryton still shows one draft. When the customer changes four to three, the importer flags a conflict. Sales checks which count is right.',
    overview: {
      image: preview, evidenceKind: 'local-check',
      caption: de
        ? 'MENZ-RMA-025 gehört zum bestätigten Auftrag MENZ-PO-001. Im Entwurf steht weiterhin die gemeldete Menge vier.'
        : 'Draft MENZ-RMA-025 links to confirmed sales order MENZ-PO-001. The reported quantity is still four.',
    },
    steps: de ? [
      ['Auftrag suchen', 'Kunde und Auftragsnummer müssen zusammenpassen.'],
      ['Entwurf anlegen', 'Die erste Meldung nennt vier erhaltene Teile.'],
      ['Referenz wiedererkennen', 'Die zweite Meldung führt zurück zu Fall 1.'],
    ] : [
      ['Find the order', 'The customer and order reference must match.'],
      ['Create the draft', 'The first report says four items arrived.'],
      ['Recognise the reference', 'The second report leads back to case 1.'],
    ],
    use: {
      situation: de ? 'Die Referenz bleibt bei allen drei Meldungen gleich.' : 'All three messages use the same reference.',
      finalStep: de
        ? ['Korrektur prüfen', 'Bei drei statt vier Teilen hält der Import an.']
        : ['Check the correction', 'The import stops when four changes to three.'],
      integration: de
        ? 'Welche Referenz bleibt bei einer Korrektur in Ihrem Betrieb gleich?'
        : 'Which reference stays the same when a customer corrects a report?',
    },
    sections: [{
      id: 'result', layout: 'list',
      heading: de ? 'Ein Entwurf, zwei Mengenangaben' : 'One draft, two reported quantities',
      intro: de ? 'Lokaler Test mit fiktiven Daten. Ein lokaler Adapter prüfte die Datei aus der n8n-Kommandozeile und erfasste den Fall über Proteus in Tryton.' : 'Local test with fictional data. The adapter read a file from the n8n CLI, checked the report and used Proteus to record it in Tryton.',
      items: de ? [
        { title: 'Wiederholung', body: 'Ein Entwurf für MENZ-RMA-025.' },
        { title: 'Offene Frage', body: 'Hat der Kunde drei oder vier Teile erhalten?' },
      ] : [
        { title: 'Repeat', body: 'One draft for MENZ-RMA-025.' },
        { title: 'Open question', body: 'Did the customer receive three items or four?' },
      ],
      captures: [
        capture('complaint-list',
          de ? 'Die Tryton-Liste zeigt nur Fall 1 im Entwurf.' : 'The Tryton list shows one row for case 1 in draft.',
          de ? 'Auch nach dem zweiten Import gibt es nur eine Reklamation.' : 'One complaint remains after the second import.'),
        logCapture('conflict-log', de,
          de ? 'Konflikt bei Fall 1. Beide Prüfsummen stimmen überein.' : 'Conflict on case 1. Both checksums match.',
          de ? 'Der lokale Import meldet „conflict“. Fall 1 bleibt unverändert.' : 'The local importer reports “conflict”. Case 1 is unchanged.'),
      ],
    }],
  });
}

function receiptPage(lang: PageLanguage) {
  const de = lang === 'de';
  const { id, paths, title, preview } = receipt(lang);
  return workflowDetailPage(lang, {
    id, paths, title, platform: 'Tryton',
    status: de ? 'Wareneingang' : 'Goods receipt',
    summary: de ? 'Bestellt waren fünf A und zwei B. Auf dem Lieferschein standen sechs A und ein B. Der Import stoppte, obwohl die Summe stimmte.' : 'Purchasing ordered five units of A and two of B. The delivery note listed six of A and one of B. The importer stopped even though the total matched.',
    overview: {
      image: preview, evidenceKind: 'local-check',
      caption: de ? 'Die Bestellung zeigt fünf A und zwei B. Alle sieben Teile sind eingegangen.' : 'The order shows five of A and two of B. All seven units arrived.',
    },
    steps: de ? [
      ['Positionen abgleichen', 'MENZ-DN-029 enthält ein A zu viel und ein B zu wenig.'],
      ['Komplettlieferung prüfen', 'MENZ-DN-025 deckt beide Positionen ab.'],
      ['Teillieferung prüfen', 'In der zweiten Kopie fehlt nach MENZ-DN-026 noch ein B.'],
    ] : [
      ['Match the lines', 'MENZ-DN-029 has one extra A and one B missing.'],
      ['Check a full delivery', 'MENZ-DN-025 covers both lines.'],
      ['Check a split delivery', 'In the second copy, one B is still due after MENZ-DN-026.'],
    ],
    use: {
      situation: de ? 'Entscheidend ist die Menge je Artikel.' : 'Each item has its own ordered quantity.',
      finalStep: de
        ? ['Restmenge abgleichen', 'MENZ-DN-032 liefert das fehlende B.']
        : ['Match the balance', 'MENZ-DN-032 supplies the missing B.'],
      integration: de
        ? 'Wie erkennt Ihr Lager die falsche Aufteilung bei richtiger Gesamtmenge?'
        : 'How does your warehouse catch the wrong product mix when the total is right?',
    },
    sections: [{
      id: 'result', layout: 'list',
      heading: de ? 'Eine Bestellung, zwei Lieferwege' : 'One order, two delivery patterns',
      intro: de ? 'Lokaler Test mit fiktiven Daten in zwei getrennten Kopien. Ein Adapter prüfte die Datei aus der n8n-Kommandozeile und erfasste die Wareneingänge über Proteus in Tryton.' : 'Local test with fictional data in two separate copies. An adapter checked the file from the n8n CLI and recorded the receipts in Tryton using Proteus.',
      items: de ? [
        { title: 'Erste Kopie', body: 'Eine Lieferung mit sieben Teilen.' },
        { title: 'Zweite Kopie', body: 'Sechs Teile und eine Nachlieferung. Die Tryton-Bilder zeigen den Endstand.' },
      ] : [
        { title: 'First copy', body: 'One delivery of seven items.' },
        { title: 'Second copy', body: 'Six items followed by one more. The Tryton screens show the final state.' },
      ],
      captures: [
        capture('full-receipt',
          de ? 'Beide Positionen in Tryton stehen auf Done.' : 'Both lines in Tryton show Done.',
          de ? 'MENZ-DN-025 enthält fünf A und zwei B.' : 'MENZ-DN-025 contains five A and two B.'),
        capture('first-receipt',
          de ? 'Abgeschlossener Wareneingang MENZ-DN-026 mit fünf A und einem B.' : 'Completed receipt MENZ-DN-026 with five A and one B.',
          de ? 'Nach der Nachlieferung ausgelesen. Der erste Beleg enthält sechs Teile.' : 'Read after the final delivery. The first receipt lists six items.'),
        logCapture('balance-log', de,
          de ? 'Unter draft_moves ist ein MENZ-B offen.' : 'One MENZ-B remains under draft_moves.',
          de ? 'In der zweiten Kopie kamen mit MENZ-DN-026 fünf A und ein B an. Nur das Protokoll zeigt, dass damals noch ein B fehlte.' : 'In a separate copy of the order, MENZ-DN-026 covered five of A and one of B. Only the event log shows that one B was still due then.'),
        capture('final-receipt',
          de ? 'MENZ-DN-032 zeigt eine abgeschlossene Position für ein B.' : 'MENZ-DN-032 shows one completed line for one B.',
          de ? 'Die letzte Lieferung enthält nur das fehlende B.' : 'The last delivery contains just the missing B.'),
        capture('receipts',
          de ? 'Die abschließende Tryton-Liste zeigt MENZ-DN-026 und MENZ-DN-032 im Status Done.' : 'The final Tryton list shows MENZ-DN-026 and MENZ-DN-032 as Done.',
          de ? 'MENZ-DN-032 enthält genau ein B. Beide Wareneingänge sind abgeschlossen. Erneutes Einlesen änderte die Mengen nicht.' : 'MENZ-DN-032 covered the last B. Both receipts are complete. Importing the same notes again left the quantities unchanged.'),
      ],
    }],
  });
}

export const TRYTON_OPERATIONS_PAGES = (['de', 'en'] as const).flatMap(lang => [
  complaintPage(lang), receiptPage(lang),
]);
