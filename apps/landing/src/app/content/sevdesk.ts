import type { PageEvidence, PageLanguage, SectionItem } from './page.types';
import { workflowDetailPage } from './workflow-detail';

const sizes = {
  'A-amount': [483, 301],
  'A-flow': [1224, 522],
  'A-io': [1390, 393],
  'A-term': [483, 280],
  'B-flow': [1238, 423],
  'B-later': [483, 297],
  'B-today': [483, 362],
  'B-today-io': [1390, 451],
  'C-flow': [1238, 357],
  'C-limit': [483, 310],
  'C-limit-io': [1390, 425],
  'C-ok': [483, 310],
  'D-flow': [1238, 243],
  'D-january': [483, 290],
  'D-totals': [483, 480],
  'D-totals-io': [1390, 555],
  'E-fee': [483, 297],
  'E-flow': [1238, 415],
  'E-review': [483, 306],
  'E-review-io': [1390, 470],
  'X61': [938, 593],
  'X62': [1094, 593],
  'X63': [1048, 592],
} as const;

const cases = [
  {
    id: 'sevdesk-receipt',
    paths: ['/workflows/sevdesk/belegabgleich/', '/en/cases/sevdesk/receipt-check/'],
    files: ['A-flow', 'X62', 'A-amount', 'A-term', 'A-io'],
    title: [
      'Betrag und Fälligkeit mit dem PDF abgleichen',
      'Compare the amount and due date with the PDF',
    ],
    summary: [
      'X62 liegt 18 € unter dem Beleg. Der Entwurf nennt den 28. Dezember, das PDF den 30. Die Buchhaltung prüft beide Werte vor der Buchung.',
      'Draft X62 is €18 below the receipt. It shows 28 December as the due date and the PDF shows 30 December. The bookkeeper checks both before posting.',
    ],
    input: [
      'Belegtext vorbereiten',
      'Prepare the receipt text',
    ],
    source: [
      'Aus zwei digitalen PDFs wurden Betrag, Termin und Belegnummer vorab als Text ausgelesen.',
      'The amount, due date and receipt number were extracted from two digital PDFs before the run.',
    ],
    check: [
      'Belegnummer abgleichen',
      'Match the receipt number',
    ],
    rule: [
      'n8n vergleicht die Werte je Beleg. Bei X61 stimmen beide Angaben. Für X63 fehlt die Datei.',
      'n8n compares both fields per receipt. X61 matches on both. X63 has no file.',
    ],
    decision: [
      'X62 am Original prüfen',
      'Check X62 against the original',
    ],
    action: [
      'Das Team klärt, welcher Betrag und welcher Termin gelten. X63 braucht einen Beleg.',
      'The team confirms the amount and due date and requests the missing receipt for X63.',
    ],
    prompt: [
      'Wo weichen bei Ihnen Beleg und Entwurf am häufigsten voneinander ab?',
      'Which fields in your drafts most often differ from the receipts?',
    ],
    result: [
      '18 € und zwei Tage Unterschied',
      'A difference of €18 and two days',
    ],
    limit: [
      'Die Belegwerte stammen aus digitalem Text. n8n liest die vorbereitete Tabelle.',
      'The receipt values come from digital text. n8n reads the prepared table.',
    ],
    original: [
      'X62 mit Testbeleg und abweichendem Entwurf',
      'Test receipt X62 and the conflicting draft',
    ],
    primary: [
      '157,20 € im Entwurf und 175,20 € im PDF',
      '€157.20 in the draft and €175.20 in the PDF',
    ],
    secondary: [
      '28. statt 30. Dezember 2026',
      '28 December instead of 30 December 2026',
    ],
    node: [
      'Der Knoten berechnet die Differenz in Cent.',
      'The node calculates the difference in cents.',
    ],
  },
  {
    id: 'sevdesk-follow-up',
    paths: ['/workflows/sevdesk/fehlende-angaben/', '/en/cases/sevdesk/missing-details/'],
    files: ['B-flow', 'X63', 'B-today', 'B-later', 'B-today-io'],
    title: [
      'Fehlende Belege nach Fälligkeit sortieren',
      'Prioritise missing expense details by due date',
    ],
    summary: [
      'Bei X63 fehlen Datei, Lieferant und Kategorie. Das Büro fragt am 28. Dezember nach. Für X61 bleibt bis Januar Zeit.',
      'X63 lacks a file, supplier and category. The office follows up on 28 December. X61 can wait until January.',
    ],
    input: [
      'Dokumentfilter nutzen',
      'Use the document filter',
    ],
    source: [
      'Der sevdesk-Filter für fehlende Dokumente findet X63. Das Büro exportiert die Treffer und alle drei Entwürfe getrennt.',
      'The sevdesk filter for missing files finds X63. The office exports the matches and the full list separately.',
    ],
    check: [
      'Beide Listen verbinden',
      'Join both lists',
    ],
    rule: [
      'n8n ergänzt Lieferant und Kategorie aus dem vollständigen Export und prüft das Zahlungsziel.',
      'n8n checks supplier and category in the full export and sorts the exceptions by due date.',
    ],
    decision: [
      'Rückfragen bündeln',
      'Group the questions',
    ],
    action: [
      'Bei X63 fragt das Team alle drei Angaben zusammen ab. Bei X61 fehlt nur die Kategorie.',
      'The team asks for all three details for X63 together. Only the category is missing for X61.',
    ],
    prompt: [
      'Welche Angaben soll Ihr Team vor dem Fälligkeitstag einholen?',
      'Which details does your team need before the due date?',
    ],
    result: [
      'Eine Rückfrage für heute',
      'One follow-up today',
    ],
    limit: [
      'Stichtag im Test ist der 28. Dezember 2026. Bei X62 sind alle geprüften Felder gefüllt, obwohl der Betrag falsch ist.',
      'The test uses 28 December 2026 as a fixed date. X62 has every checked field filled in and still has the wrong amount.',
    ],
    original: [
      'X63 ohne Anhang, Lieferant und Kategorie',
      'X63 without an attachment, supplier or category',
    ],
    primary: [
      'X63 am Stichtag klären',
      'Follow up on X63 today',
    ],
    secondary: [
      'X61 bis zum 8. Januar ergänzen',
      'Complete X61 by 8 January',
    ],
    node: [
      'Der Knoten zeigt alle drei Lücken in einer Rückfrage.',
      'The node groups the three missing details into one follow-up.',
    ],
  },
  {
    id: 'sevdesk-limit',
    paths: ['/workflows/sevdesk/einkaufslimit/', '/en/cases/sevdesk/purchase-limit/'],
    files: ['C-flow', 'X62', 'C-limit', 'C-ok', 'C-limit-io'],
    title: [
      'Entwurf mit dem Einkaufslimit vergleichen',
      'Check a draft against its purchase limit',
    ],
    summary: [
      'Der Entwurf für TEST-P2 liegt 7,20 € über dem fiktiven Limit. Der Einkauf klärt den Betrag vor der Freigabe.',
      'The TEST-P2 draft exceeds its fictional limit by €7.20. Purchasing checks the amount before approval.',
    ],
    input: [
      'Auftrag zuordnen',
      'Identify the order',
    ],
    source: [
      'Der Einkauf liest die Auftragsnummer aus der Beschreibung der Position. Bei X63 fehlt sie.',
      'Purchasing uses the order number in the line description. X63 has no order number.',
    ],
    check: [
      'Freigabeliste abgleichen',
      'Check the approval list',
    ],
    rule: [
      'n8n zieht den Entwurfsbetrag vom Limit für den Auftrag ab. X61 bleibt 1 € darunter.',
      'n8n subtracts the draft amount from the order limit. X61 is €1 below its limit.',
    ],
    decision: [
      'Mehrbetrag klären',
      'Review the excess',
    ],
    action: [
      'Der Einkauf prüft X62 am Original und erfragt zu X63 die Auftragsnummer.',
      'Purchasing checks X62 against its receipt and asks for the order number for X63.',
    ],
    prompt: [
      'Wie ordnen Sie Ausgaben den freigegebenen Aufträgen zu?',
      'How do you match expenses to approved orders?',
    ],
    result: [
      '7,20 € über der Freigabe',
      '€7.20 over the limit',
    ],
    limit: [
      'Die Freigabeliste ist fiktiv. Die Rechnung verwendet den absichtlich fehlerhaften Entwurfsbetrag von X62.',
      'The approval list is fictional. This calculation uses the deliberately incorrect amount in draft X62.',
    ],
    original: [
      'X62 mit der Auftragsnummer TEST-P2',
      'X62 with order reference TEST-P2',
    ],
    primary: [
      '157,20 € bei einem Limit von 150 €',
      '€157.20 against a €150 limit',
    ],
    secondary: [
      'Bei TEST-P1 bleibt 1 € übrig',
      'TEST-P1 has €1 left',
    ],
    node: [
      'Der negative Restbetrag führt zur Rückfrage beim Einkauf.',
      'A negative balance flags the draft for purchasing.',
    ],
  },
  {
    id: 'sevdesk-fee',
    paths: ['/workflows/sevdesk/projektpauschale/', '/en/cases/sevdesk/project-fee/'],
    files: ['E-flow', 'X61', 'E-fee', 'E-review', 'E-review-io'],
    title: [
      'Auslagen vor der Projektabrechnung prüfen',
      'Check expenses against the project fee',
    ],
    summary: [
      'Die fiktive Pauschale für TEST-P2 deckt X62 ab. Für TEST-P1 prüft die Projektleitung den Beleg X61 einzeln.',
      'The fictional flat fee for TEST-P2 covers X62. The project lead reviews receipt X61 separately for TEST-P1.',
    ],
    input: [
      'Projekt erkennen',
      'Identify the project',
    ],
    source: [
      'Die Beschreibung jeder Position liefert, falls vorhanden, die Projektnummer.',
      'The line description supplies the project reference where available.',
    ],
    check: [
      'Vereinbarung nachschlagen',
      'Look up the agreement',
    ],
    rule: [
      'Die fiktive Vertragsliste trennt Pauschalen und Abrechnung nach Beleg. Für X63 fehlen die Konditionen.',
      'The fictional contract list separates flat fees from receipt-based charges. X63 has no matching terms.',
    ],
    decision: [
      'Auslage vorlegen',
      'Request a review',
    ],
    action: [
      'Die Projektleitung prüft X61. X62 bleibt in der Pauschale. Der Ablauf erstellt keine Rechnung.',
      'The project lead checks X61. X62 stays within the fee. The workflow creates no invoice.',
    ],
    prompt: [
      'Welche Auslagen deckt Ihre Projektpauschale bereits ab?',
      'Which expenses does your project fee already cover?',
    ],
    result: [
      'Ein Beleg zur Einzelprüfung',
      'One receipt for individual review',
    ],
    limit: [
      'Nur im separaten Kommandozeilentest mit Belegpflicht für TEST-P2 führte die Differenz von 18 € zur Originalprüfung. Die Bilder zeigen den Grundfall.',
      'Only a separate command-line test requiring receipts for TEST-P2 flagged the €18 difference for review. The screenshots show the original agreement.',
    ],
    original: [
      'X61 für das Projekt TEST-P1',
      'X61 for project TEST-P1',
    ],
    primary: [
      'X62 ist in der Pauschale enthalten',
      'The flat fee covers X62',
    ],
    secondary: [
      'X61 geht zur manuellen Prüfung',
      'X61 goes to manual review',
    ],
    node: [
      'Der Knoten gibt 124 € zur Prüfung aus. Eine Rechnung entsteht erst nach einer eigenen Entscheidung.',
      'The node flags €124 for review. Invoicing requires a separate decision.',
    ],
  },
  {
    id: 'sevdesk-months',
    paths: ['/workflows/sevdesk/faelligkeitsmonat/', '/en/cases/sevdesk/due-month/'],
    files: ['D-flow', 'X61', 'D-january', 'D-totals', 'D-totals-io'],
    title: [
      'Anhang · Entwürfe nach Fälligkeit gruppieren',
      'Appendix · Group drafts by due month',
    ],
    summary: [
      'Von drei Dezemberbelegen ist X61 über 124 € erst im Januar fällig. Der vorläufige Dezemberwert enthält einen absichtlichen Fehler.',
      'Of three December receipts, X61 for €124 falls due in January. The provisional December total includes a deliberate error.',
    ],
    input: [
      'Monate vergleichen',
      'Compare months',
    ],
    source: [
      'Das Büro vergleicht Belegmonat und Fälligkeitsmonat der drei Entwürfe.',
      'The office compares the receipt month and due month for the three drafts.',
    ],
    check: [
      'Entwurfswerte gruppieren',
      'Group draft amounts',
    ],
    rule: [
      'n8n zählt zwei Entwürfe für Dezember und einen für Januar. Das Bezahldatum ist leer.',
      'n8n counts two drafts for December and one for January. The payment date is blank.',
    ],
    decision: [
      'Zahlungsstand prüfen',
      'Check payment status',
    ],
    action: [
      'Das Team prüft den Betrag für X62 und gleicht den Zahlungsstand mit den eigenen Unterlagen ab.',
      'The team checks X62 and verifies payment status against its own records.',
    ],
    prompt: [
      'Welche Fälligkeiten möchten Sie beim Monatswechsel noch einmal prüfen?',
      'Which due dates do you check at month-end?',
    ],
    result: [
      'Vorläufige Beträge nach Fälligkeit',
      'Provisional totals by due month',
    ],
    limit: [
      'Die 246,90 € für Dezember enthalten den Testfehler in X62. Zahlungen sind ungeprüft. Die Werte eignen sich nicht zur Liquiditätsplanung.',
      'The €246.90 December total includes the test error in X62. Payments remain unverified. The totals cannot support a cash forecast.',
    ],
    original: [
      'X61 vom Dezember mit Fälligkeit im Januar',
      'X61 dated December and due in January',
    ],
    primary: [
      '124 € sind am 8. Januar fällig',
      '€124 falls due on 8 January',
    ],
    secondary: [
      'Dezember 246,90 € und Januar 124 € vor Prüfung',
      'December €246.90 and January €124 before review',
    ],
    node: [
      'Der Knoten kennzeichnet beide Monatssummen als vorläufig.',
      'The node marks both monthly totals as provisional.',
    ],
  },
] as const;

function capture(file: keyof typeof sizes, caption: string): PageEvidence {
  const [width, height] = sizes[file];
  return {
    src: `/workflow-evidence/sevdesk/${file}.jpg`,
    width, height, alt: caption, caption, doubleZoom: width < 600,
  };
}

export function sevdeskCards(lang: PageLanguage): SectionItem[] {
  const i = lang === 'de' ? 0 : 1;
  return cases.map(item => ({
    id: item.id,
    title: item.title[i],
    body: item.summary[i],
    previewResult: item.result[i],
    link: { label: lang === 'de' ? 'Prüfung ansehen' : 'See the check', href: item.paths[i] },
  }));
}

export const SEVDESK_PAGES = cases.flatMap(item => (['de', 'en'] as const).map(lang => {
  const de = lang === 'de';
  const i = de ? 0 : 1;
  const [graph, original, primary, secondary, node] = item.files;
  return workflowDetailPage(lang, {
    id: item.id, platform: 'sevdesk', paths: item.paths,
    title: item.title[i],
    summary: item.summary[i],
    status: de ? 'Manueller CSV-Export · Fiktive Daten · n8n lokal' : 'Manual CSV export · Fictional data · Local n8n',
    overview: {
      image: capture(graph, de ? `n8n-Ablauf für „${item.title[i]}“` : `n8n workflow for “${item.title[i]}”`),
      evidenceKind: 'n8n-editor',
      caption: de ? 'Lokaler Testlauf mit drei Entwürfen aus der sevdesk-Demo.' : 'Local test run with three drafts from the sevdesk demo.',
    },
    steps: [[item.input[i], item.source[i]], [item.check[i], item.rule[i]]],
    use: {
      situation: item.limit[i],
      finalStep: [item.decision[i], item.action[i]],
      integration: item.prompt[i],
    },
    sections: [{
      id: 'result', layout: 'list', heading: item.result[i],
      captures: [
        capture(primary, item.primary[i]),
        capture(secondary, item.secondary[i]),
        capture(original, item.original[i]),
        capture(node, item.node[i]),
      ],
    }],
  });
}));
