import { PAGE_PAIRS } from './page.helpers';
import type { PageLanguage, SectionItem } from './page.types';
import { workflowDetailPage } from './workflow-detail';

export function favaCard(lang: PageLanguage): SectionItem {
  const de = lang === 'de';
  return {
    id: 'storno',
    title: de ? 'Buchung und Storno im Journal' : 'Posting and reversal in the journal',
    label: de ? 'Beancount und Fava · Testbuch' : 'Beancount and Fava · Test ledger',
    body: de ? 'Das Storno gleicht die 124,35 € im Testbuch aus. Beide Buchungen bleiben im Journal.'
      : 'The reversal offsets 124.35 € in the test ledger. Both entries stay in the journal.',
    preview: {
      ...FAVA_JOURNAL,
      alt: de ? 'Fava-Journal mit Buchung und Storno über 124,35 €.' : 'Fava journal with a 124.35 € entry and its reversal.',
    },
    cover: {
      platformName: 'Fava / Beancount',
      title: de ? ['Buchung', 'stornieren.'] : ['Reverse', 'a posting.'],
      image: { src: '/case-evidence/cover-filing.webp', width: 438, height: 560 },
    },
    link: { label: de ? 'Fava-Journal öffnen' : 'Open the Fava journal', href: PAGE_PAIRS.fava[de ? 0 : 1] },
  };
}

export const FAVA_JOURNAL = { src: '/workflow-evidence/fava-journal.png', width: 1370, height: 660 } as const;

export const FAVA_PAGES = (['de', 'en'] as const).map(lang => {
  const de = lang === 'de';
  return workflowDetailPage(lang, {
    id: 'fava', platform: 'Beancount / Fava', paths: PAGE_PAIRS.fava,
    title: de ? 'Eine Buchung stornieren und prüfen' : 'Reverse a posting and verify the result',
    summary: de ? 'Beancount schreibt die Buchung und das Storno ins lokale Testbuch. Fava zeigt beide Einträge und den XML-Beleg im Journal.'
      : 'Beancount writes the entry and its reversal to the local test ledger. Fava displays both transactions and the XML document in the journal.',
    status: de ? 'Lokaler Test' : 'Local test',
    overview: {
      image: {
        ...FAVA_JOURNAL,
        alt: de ? 'Fava-Journal mit LAB-2026-001 über 124,35 €, XML-Beleg und Storno am Folgetag.'
          : 'Fava journal showing LAB-2026-001 for 124.35 €, the XML document and a reversal the next day.',
      },
      caption: de ? 'Echte Fava-Oberfläche · synthetische Testdaten' : 'Original Fava interface · synthetic test data',
    },
    steps: de ? [
      ['Beleg zuordnen', 'Der Test ordnet die XML-Datei dem Vorgang LAB-2026-001 zu.'],
      ['Buchen', 'Die Testregel erfasst 124,35 € Materialaufwand und eine gleich hohe Verbindlichkeit.'],
      ['Stornieren', 'Am Folgetag erhält die Buchung einen separaten Gegenposten. Das Original bleibt im Journal.'],
    ] : [
      ['Link the document', 'The test links the XML file to LAB-2026-001.'],
      ['Post the entry', 'A test rule records 124.35 € in materials expense and a matching liability.'],
      ['Reverse it', 'A separate transaction reverses both amounts the next day. The original remains in the journal.'],
    ],
    use: {
      situation: de ? 'Was bleibt nach einer Korrektur im Buch sichtbar?' : 'What remains visible after a correction?',
      finalStep: de ? ['Nachlesen', 'In Fava lassen sich Betrag, Gegenbetrag und Beleg gemeinsam prüfen.']
        : ['Read back the entries', 'Check the amount, its reversal and the document together in Fava.'],
      integration: de ? 'Welche Buchungsregel und welchen Korrekturfall wollen Sie mit Ihrem System prüfen?'
        : 'Which posting rule and correction would you like to test in your system?',
    },
    sections: [{
      id: 'result', layout: 'list',
      heading: de ? 'Was im Testbuch steht' : 'What the ledger shows',
      intro: de ? 'Drei Testläufe mit Beancount 3.2.3. Die Regel galt nur für das Testbuch. Keine Zahlung, kein DATEV- oder ERP-Zugriff.'
        : 'Three runs using Beancount 3.2.3. The rule applied only to this test ledger. No payment, DATEV or ERP access.',
      items: de ? [
        { title: 'Saldo null', body: 'Zwei Buchungen und ein XML-Beleg. Nach dem Storno beträgt der Saldo auf beiden Testkonten 0,00 €.' },
        { title: 'Sieben Sperrfälle', body: 'In allen sieben Fällen blieb das Testbuch unverändert.' },
      ] : [
        { title: 'Zero balance', body: 'Two entries and one XML document. After the reversal, both test accounts have a zero balance.' },
        { title: 'Seven blocked cases', body: 'All seven left the test ledger unchanged.' },
      ],
      links: [
        { label: de ? 'Zur Buchhaltung' : 'Back to accounting', href: PAGE_PAIRS.accounting[de ? 0 : 1] },
        {
          label: de ? 'Welche Lizenzrate fehlt trotz gleicher Summe?' : 'Which licence charge is missing despite the matching total?',
          href: de ? '/workflows/fava/fehlende-lizenzrate/#result' : '/en/cases/fava/missing-licence-charge/#result',
        },
      ],
    }],
  });
});
