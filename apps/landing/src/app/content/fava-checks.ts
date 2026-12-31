import type { PageImage, PagePath } from './page.types';
import { workflowDetailPage } from './workflow-detail';

interface Check {
  id: string;
  branch: 1 | 2 | 3 | 4 | 5;
  paths: readonly [PagePath, PagePath];
  de: Copy;
  en: Copy;
}

interface Copy {
  title: string;
  summary: string;
  rule: string;
  normal: string;
  review: string;
  finding: string;
  question: string;
}

const checks: readonly Check[] = [
  {
    id: 'fava-receipt', branch: 1,
    paths: ['/workflows/fava/beleg-zuordnen/', '/en/cases/fava/missing-receipt-link/'],
    de: {
      title: 'Fahrtkosten ohne verknüpften Beleg finden',
      summary: 'Zwei Bahnfahrten kosten je 35 €. Beide Dateien liegen vor. Im Journal fehlt die Zuordnung für B18.',
      rule: 'n8n vergleicht die Referenzen der Reisekosten mit den Dokumenteinträgen in Fava.',
      normal: 'B17 und B18 haben jeweils einen Dokumenteintrag.',
      review: 'Die Buchhaltung prüft, ob B18 zur zweiten Fahrt gehört, und ordnet den Beleg zu.',
      finding: 'B18 ohne Zuordnung',
      question: 'Wie verknüpfen Sie Fahrtkosten mit den passenden Belegen?',
    },
    en: {
      title: 'Find travel expenses without a linked receipt',
      summary: 'Two train fares cost €35 each. Both files exist. The journal has no link for B18.',
      rule: 'n8n compares travel expense references with document entries in Fava.',
      normal: 'B17 and B18 each have a document entry.',
      review: 'Accounting checks that B18 belongs to the second trip before linking the receipt.',
      finding: 'B18 needs a link',
      question: 'How do you match travel expenses to receipts?',
    },
  },
  {
    id: 'fava-licence', branch: 2,
    paths: ['/workflows/fava/fehlende-lizenzrate/', '/en/cases/fava/missing-licence-charge/'],
    de: {
      title: 'Fehlende Lizenzrate im August erkennen',
      summary: 'Die Ausgaben bleiben bei 24 €. Im Testbuch stehen L1 und L3. Die fällige Rate für L2 fehlt.',
      rule: 'n8n sucht die aktiven Verträge L1 und L2 in den Augustbuchungen. L4 pausiert.',
      normal: 'Für L1 und L2 sind jeweils 12 € gebucht.',
      review: 'Der Einkauf prüft, ob L2 gekündigt wurde oder die Abrechnung fehlt.',
      finding: 'L2 fehlt',
      question: 'Welche Verträge sollen jeden Monat im Buch erscheinen?',
    },
    en: {
      title: 'Spot a missing August licence charge',
      summary: 'Spending stays at €24. The ledger lists L1 and L3. The charge due for L2 is missing.',
      rule: 'n8n looks for the two active contracts, L1 and L2, in August. L4 is on hold.',
      normal: 'L1 and L2 each have a €12 charge.',
      review: 'Purchasing checks whether L2 was cancelled or the bill is missing.',
      finding: 'L2 missing',
      question: 'Which contracts should appear in the ledger each month?',
    },
  },
  {
    id: 'fava-transfer', branch: 3,
    paths: ['/workflows/fava/umbuchung-pruefen/', '/en/cases/fava/transfer-pairs/'],
    de: {
      title: 'Beide Seiten einer Umbuchung prüfen',
      summary: 'Das Verrechnungskonto steht auf null. Der Abgang über 80 € trägt T1, der Eingang T2.',
      rule: 'n8n sucht je Referenz genau zwei Gegenposten, die sich ausgleichen.',
      normal: 'Beide Seiten tragen T1. Die Beträge von +80 € und −80 € gleichen sich aus.',
      review: 'Die Buchhaltung vergleicht beide Kontoauszüge, bevor sie die Referenzen korrigiert.',
      finding: 'T1 und T2 offen',
      question: 'Welche Referenz verbindet Ihre internen Umbuchungen?',
    },
    en: {
      title: 'Check both sides of an internal transfer',
      summary: 'The clearing account balances to zero. The €80 going out carries T1 and the €80 coming in carries T2.',
      rule: 'n8n looks for exactly two offsetting entries under each transfer reference.',
      normal: 'Both sides carry T1. The +€80 and −€80 cancel out.',
      review: 'Accounting compares both statements before correcting the references.',
      finding: 'T1 and T2 unmatched',
      question: 'Which reference links the two sides of your transfers?',
    },
  },
  {
    id: 'fava-material', branch: 4,
    paths: ['/workflows/fava/materialbudget/', '/en/cases/fava/material-budget/'],
    de: {
      title: 'Materialkosten je Auftrag prüfen',
      summary: 'Die Werkstatt gibt insgesamt 170 € aus. Bei J31 kosten Holz und Farbe 120 €. Freigegeben sind 105 €.',
      rule: 'n8n summiert das Material je Auftrag und vergleicht die Beträge mit dem jeweiligen Limit.',
      normal: 'J31 bleibt mit 90 € und J32 mit 80 € im Budget.',
      review: 'Die Werkstattleitung prüft die Zuordnung und entscheidet über die Mehrkosten.',
      finding: 'J31 liegt 15 € darüber',
      question: 'Ab welchem Betrag brauchen Sie eine weitere Freigabe?',
    },
    en: {
      title: 'Check material costs against each job budget',
      summary: 'The workshop spends €170 in total. Wood and paint for J31 cost €120 against a €105 allowance.',
      rule: 'n8n adds up materials by job and compares each total with its own limit.',
      normal: 'J31 stays within budget at €90, as does J32 at €80.',
      review: 'The workshop manager checks the allocation and decides whether to approve the extra cost.',
      finding: 'J31 is €15 over budget',
      question: 'When does extra spending need approval?',
    },
  },
  {
    id: 'fava-open', branch: 5,
    paths: ['/workflows/fava/restbetrag/', '/en/cases/fava/overdue-balance/'],
    de: {
      title: 'Überfälligen Restbetrag ermitteln',
      summary: 'Von 120 € für R81 bleiben nach 40 € Teilzahlung und 20 € Gutschrift noch 60 € offen.',
      rule: 'n8n verrechnet die Buchungen je Rechnung. R82 wird erst am 10. September fällig.',
      normal: 'Eine weitere Zahlung über 60 € gleicht R81 vollständig aus.',
      review: 'Die Buchhaltung prüft den Zahlungseingang. Der Test verschickt keine Mahnung.',
      finding: 'R81 noch 60 € offen',
      question: 'Wie prüfen Sie Teilzahlungen vor einer Zahlungserinnerung?',
    },
    en: {
      title: 'Calculate the overdue balance after a credit',
      summary: 'Invoice R81 started at €120. A €40 payment and a €20 credit leave €60 outstanding.',
      rule: 'n8n nets entries by invoice and checks the due date. R82 falls due on 10 September.',
      normal: 'A further €60 payment clears R81 in full.',
      review: 'Accounting checks for a payment. The test sends no reminder.',
      finding: 'R81 has €60 overdue',
      question: 'How do you check partial payments before sending a reminder?',
    },
  },
];

// The table and node panels are from the repeatable lab run. R1 records the earlier HTTP response.
const sizes = {
  1: { table: [298, 88], input: [375, 531], output: [374, 600], query: [788, 225], http: [330, 365] },
  2: { table: [299, 88], input: [375, 593], output: [374, 660], query: [788, 225], http: [350, 410] },
  3: { table: [340, 88], input: [375, 770], output: [374, 838], query: [788, 225], http: [420, 470] },
  4: { table: [341, 117], input: [375, 676], output: [374, 742], query: [788, 251], http: [452, 455] },
  5: { table: [362, 146], input: [375, 676], output: [374, 742], query: [788, 277], http: [420, 455] },
} as const;

function capture(name: string, [width, height]: readonly [number, number], alt: string): PageImage {
  return { src: `/workflow-evidence/fava/${name}.png`, width, height, alt, doubleZoom: width < 800 };
}

export const FAVA_CHECK_PAGES = checks.flatMap(check => (['de', 'en'] as const).map(lang => {
  const de = lang === 'de';
  const copy = check[lang];
  const branch = check.branch;
  const size = sizes[branch];
  const run = branch * 3 - 1;
  const first = `R1-C${branch}-`;
  const second = `R2-C${branch}-`;
  const entry = de ? `Eingang ${branch}` : `Input ${branch}`;
  const refs = ['B18', 'L2', 'T1 / T2', 'J31', 'R81'][branch - 1];
  const count = branch === 3 ? 2 : 1;
  return workflowDetailPage(lang, {
    id: check.id, paths: check.paths, platform: 'Beancount / Fava',
    status: de ? 'n8n · Lokaler Test' : 'n8n · Local test',
    title: copy.title, summary: copy.summary,
    overview: {
      evidenceKind: 'n8n-editor',
      image: capture('R2-editor-graph', [1090, 720], de
        ? `n8n mit fünf Fava-Prüfungen. ${entry} prüft ${refs}.`
        : `Five Fava checks in n8n. ${entry} checks ${refs}.`),
      caption: de
        ? `${entry} · Fiktives Buch vom 31. August 2026. n8n liest Fava 1.31 lokal per HTTP.`
        : `${entry} · Sample ledger as at 31 August 2026. n8n reads Fava 1.31 over local HTTP.`,
      featuredPart: 1,
      parts: [
        capture(second + 'table', size.table, `Fava · ${copy.finding}`),
        capture(second + 'input', size.input, de ? `Prüfliste · Eingabedaten für ${refs}` : `Review list · Input for ${refs}`),
        capture(first + 'fava', size.query, de ? 'Fava · Abfrage und Buchungen in EUR' : 'Fava · Query and entries in EUR'),
        capture(first + 'http', size.http, de ? 'Chromium · HTTP-Antwort aus dem ersten Test' : 'Chromium · HTTP response from the earlier test'),
        capture('R2-editor-01-http', [309, 720], de ? 'n8n · Fünf Eingänge und Buchabfragen' : 'n8n · Five inputs and ledger queries'),
        capture('R2-editor-02-checks', [341, 720], de ? 'n8n · Dokumente und Prüfregeln' : 'n8n · Documents and checks'),
        capture('R2-editor-03-register', [325, 300], de ? 'n8n · Prüfliste und Entscheidung' : 'n8n · Review list and decision'),
        capture('R2-editor-04-responses', [329, 300], de ? 'n8n · Zur Prüfung oder ohne Befund' : 'n8n · Review or clear'),
      ],
    },
    steps: [
      [de ? 'Testbuch lesen' : 'Read the test ledger', de
        ? 'Ein lokaler Webhook startet n8n. Fava liest das Beancount-Testbuch mit Beanquery.'
        : 'A local webhook starts n8n. Fava queries the Beancount ledger with Beanquery.'],
      [de ? 'Regel anwenden' : 'Apply the rule', copy.rule],
      [de ? 'Zur Prüfung vormerken' : 'Flag for review', copy.finding],
    ],
    use: {
      situation: de ? 'Zwei fiktive Testbücher im Lesezugriff. Der Workflow nutzt nur Favas lokale HTTP-Schnittstelle.'
        : 'Two fictional ledgers in read-only mode. The workflow uses Fava’s local HTTP interface.',
      finalStep: [de ? 'Nächster Schritt im Betrieb' : 'Next step for the team', copy.review],
      integration: copy.question,
    },
    sections: [{
      id: 'result', layout: 'list',
      heading: de ? 'Ergebnis des lokalen Tests' : 'Local test results',
      captures: [
        {
          ...capture(second + 'output', size.output, de ? `Prüfliste · Lauf ${run} erfasst ${refs}` : `Review list · Run ${run} records ${refs}`),
          title: de ? 'Erste Prüfung' : 'First check',
          caption: de ? `Neue Einträge ${count} · Bereits erfasst 0` : `New entries ${count} · Already recorded 0`,
        },
        {
          ...capture(second + 'replay', size.output, de ? `Prüfliste · Lauf ${run + 1} erkennt ${refs} wieder` : `Review list · Run ${run + 1} recognises ${refs}`),
          title: de ? 'Wiederholung' : 'Repeat check',
          caption: de ? `Neue Einträge 0 · Bereits erfasst ${count}` : `New entries 0 · Already recorded ${count}`,
        },
      ],
      items: [
        { title: de ? 'Buch A' : 'Ledger A', body: copy.normal },
        { title: de ? 'Buch B' : 'Ledger B', body: copy.finding },
        { title: de ? 'Buch B erneut eingelesen' : 'Ledger B read again', body: de
          ? 'Die Prüfliste bleibt unverändert.'
          : 'The review list stays unchanged.' },
      ],
    }],
  });
}));
