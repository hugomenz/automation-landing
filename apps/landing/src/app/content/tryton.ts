import { PAGE_PAIRS } from './page.helpers';
import type { PageImage, PageLanguage, SectionItem } from './page.types';
import { workflowDetailPage } from './workflow-detail';

function draftReport(lang: PageLanguage): PageImage {
  return {
    src: '/workflow-evidence/tryton-drafts.jpg', width: 896, height: 475,
    alt: lang === 'de'
      ? 'Lokales Prüfprotokoll mit zwei Auftragsentwürfen, einem Rechnungsentwurf und der abgelehnten Reklamation.'
      : 'Local report showing two sales order drafts, one supplier invoice draft and the rejected complaint.',
  };
}

export function trytonCard(lang: PageLanguage): SectionItem {
  const de = lang === 'de';
  return {
    id: 'tryton-drafts',
    title: de ? 'Dieselbe Bestellung oder eine Änderung?' : 'Same order or a change?',
    body: de
      ? 'Die Positionen kamen in anderer Reihenfolge an. Tryton enthielt weiter einen Entwurf für diese Nummer. Bei sechs statt fünf Stück stoppte der Import.'
      : 'The lines came in a different order. Tryton still held one draft for that reference. When five units became six, the import stopped.',
    preview: draftReport(lang),
    link: { label: de ? 'Import nachverfolgen' : 'Trace the import', href: PAGE_PAIRS.tryton[de ? 0 : 1] },
  };
}

export const TRYTON_PAGES = (['de', 'en'] as const).map(lang => {
  const de = lang === 'de';
  return workflowDetailPage(lang, {
    id: 'tryton-drafts', platform: 'Tryton', paths: PAGE_PAIRS.tryton,
    title: de ? 'Wenn dieselbe Bestellung zweimal kommt' : 'When the same order arrives twice',
    summary: de
      ? 'Die Bestellnummer bleibt gleich. Darf der Import die Datei überspringen? Im Test entschied der Vergleich der Positionen mit dem Entwurf in Tryton.'
      : 'The order number matches. Can the import skip this file? In this test, the answer depended on comparing the lines with the draft in Tryton.',
    status: de ? 'Isolierter Test mit fiktiven Daten' : 'Isolated test with fictional data',
    overview: {
      image: draftReport(lang),
      caption: de
        ? 'Lokales Prüfprotokoll auf Spanisch. Die Folge [1, 0, 0, 0] zeigt, wie oft der Import pro Versuch einen Auftrag speicherte. Nur der erste Versuch legte MENZ-PO-025 an.'
        : 'Local test report in Spanish. The sequence [1, 0, 0, 0] counts order writes per attempt. Only the first attempt created MENZ-PO-025.',
    },
    steps: de ? [
      ['Bestellung aus der Datei lesen', 'Ich startete n8n lokal und exportierte die Testdaten aus dem gespeicherten Lauf. Ein Python-Programm las die Datei und nutzte den Tryton-Client Proteus. Es gab keine direkte API-Verbindung zwischen n8n und Tryton.'],
      ['Den Entwurf prüfen', 'Für MENZ-PO-025 speicherte Proteus fünf Stück zu je 20,00 und zwei zu je 35,00. Beim Auslesen zeigte Tryton 170,00 netto und 32,30 Steuer, insgesamt 202,30.'],
      ['Dieselbe Datei erneut einlesen', 'Der Import verglich Artikel, Mengen und Preise mit dem Entwurf. Bei der Wiederholung und bei vertauschten Zeilen fand er wieder Auftrag 1. Es blieb bei einem Entwurf für diese Bestellnummer.'],
    ] : [
      ['Read the order from a file', 'I ran n8n locally and exported the test data from the saved run. A Python program read the file and used Proteus, the Tryton client. There was no direct API connection between n8n and Tryton.'],
      ['Check the saved draft', 'For MENZ-PO-025, Proteus saved five units at 20.00 each and two at 35.00 each. Reading the order back from Tryton gave 170.00 net plus 32.30 in tax, a total of 202.30.'],
      ['Read the file again', 'The import compared items, quantities and prices with the draft. Both the repeat and a version with the lines reversed returned order 1. Only one draft existed for this reference.'],
    ],
    use: {
      situation: de
        ? 'Eine Bestellnummer kann zweimal auftauchen, weil jemand die Datei erneut schickt oder die Menge korrigiert. Die Versuche liefen nacheinander. Alle Beträge sind in Euro angegeben.'
        : 'A customer might resend a file or correct a quantity under the same order number. I ran each attempt in sequence. All amounts are in euros.',
      finalStep: de
        ? ['Bei einer Änderung stoppen', 'Dann änderte ich fünf Stück auf sechs. Die lokale Prüfung stoppte den Import vor dem Speichern. Der Entwurf blieb unverändert. Jetzt muss jemand klären, welche Menge der Kunde meint.']
        : ['Stop on a change', 'I changed five units to six. The local check stopped the import before saving. The draft stayed as it was. Someone now needs to confirm which quantity the customer intended.'],
      integration: de
        ? 'Woran erkennen Sie eine korrigierte Bestellung? Beschreiben Sie kurz, welche Angaben Sie vergleichen und wer bei Abweichungen entscheidet. Bitte lassen Sie Kundendaten weg.'
        : 'How do you recognise a corrected order? Describe the fields you compare and who resolves changes. Please leave out customer data.',
    },
    sections: [{
      id: 'result', layout: 'list',
      heading: de ? 'Was in Tryton gespeichert blieb' : 'What stayed in Tryton',
      intro: de
        ? 'Die Kontrolle ergab zwei Aufträge mit verschiedenen Nummern und eine separate Eingangsrechnung. Alle drei blieben im Entwurf.'
        : 'The final check found two orders with different references and a separate supplier invoice. All three remained drafts.',
      items: de ? [
        { title: 'Reklamation abgelehnt', body: 'Für den Reklamationstest gab es einen zweiten Auftrag, MENZ-PO-001. Tryton ließ diesen Entwurf als Bezug nicht zu. Die Reklamation wurde nicht gespeichert.' },
        { title: 'Ein Cent Unterschied', body: 'Die Lieferantenrechnung LAB-2026-001 kam aus einer eigenen XML-Datei und war unabhängig vom Auftrag. Zweimal 50,00 plus 24,35 ergaben 124,35 netto. Bei 124,36 stoppte die XML-Prüfung. Proteus speicherte den Nettobetrag der Rechnung von 124,35 im Entwurf. Beim zweiten Versuch blieb es bei diesem einen.' },
        { title: 'Entwürfe erneut lesen', body: 'Ein separates Lesewerkzeug (MCP) prüfte die drei Entwürfe. Es lehnte einen falschen Zugriffsbereich, eine nicht freigegebene Nummer und ein zusätzliches Feld ab. Die Prüfsumme der Datenbank blieb gleich.' },
        { title: 'Grenzen des Tests', body: 'Das Labor verwendete Tryton ohne Dolibarr. Ich habe keine Rechnung ausgestellt oder freigegeben, nichts verbucht, keine Zahlung ausgelöst und keine Ware bewegt. Gleichzeitige Importe bleiben offen.' },
      ] : [
        { title: 'Complaint rejected', body: 'The complaint test used a second order, MENZ-PO-001. Tryton rejected that draft as the source for the complaint. No complaint was saved.' },
        { title: 'One cent out', body: 'Supplier invoice LAB-2026-001 came from a separate XML file and was independent of the order. Two units at 50.00 plus 24.35 came to 124.35 net. The XML check rejected 124.36. Proteus saved one draft with a net invoice amount of 124.35. A second attempt found the same draft.' },
        { title: 'Read the drafts again', body: 'A separate read-only tool (MCP) checked the three drafts. It rejected an invalid scope, a reference outside the permitted list and an extra field. The database checksum stayed the same.' },
        { title: 'Test limits', body: 'This lab used Tryton without Dolibarr. I did not issue or approve an invoice, post entries, make payments or move stock. Concurrent imports remain untested.' },
      ],
      evidence: {
        src: '/workflow-evidence/tryton-readback.jpg', width: 1970, height: 292,
        alt: de
          ? 'MCP-Ausgabe mit drei gelesenen Entwürfen und drei abgelehnten Abfragen. Alle sechs Aufrufe zeigen null Schreibvorgänge.'
          : 'MCP output showing three draft reads and three denied requests. All six calls show zero writes.',
        caption: de
          ? 'Originalausgabe des Lesewerkzeugs. Die Beträge stehen in Cent. Der Wert 12435 steht für den Nettobetrag der Rechnung von 124,35. Die letzten beiden Zeilen zeigen die Prüfsumme vor und nach der Abfrage.'
          : 'Original output from the read-only tool. Amounts are in cents. The value 12435 represents the net invoice amount of 124.35. The last two lines show the checksum before and after the check.',
      },
      links: [{ label: de ? 'Prozesse automatisieren' : 'Workflow automation', href: PAGE_PAIRS.automation[de ? 0 : 1] }],
    }],
  });
});
