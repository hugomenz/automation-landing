import type { PageLanguage, PagePath, SectionItem } from './page.types';
import { workflowDetailPage } from './workflow-detail';

interface Check {
  id: string;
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
    id: 'fava-receipt',
    paths: ['/faelle/fava/beleg-zuordnen/', '/en/cases/fava/missing-receipt-link/'],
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
    id: 'fava-licence',
    paths: ['/faelle/fava/fehlende-lizenzrate/', '/en/cases/fava/missing-licence-charge/'],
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
    id: 'fava-transfer',
    paths: ['/faelle/fava/umbuchung-pruefen/', '/en/cases/fava/transfer-pairs/'],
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
    id: 'fava-material',
    paths: ['/faelle/fava/materialbudget/', '/en/cases/fava/material-budget/'],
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
    id: 'fava-open',
    paths: ['/faelle/fava/restbetrag/', '/en/cases/fava/overdue-balance/'],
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

export function favaChecks(lang: PageLanguage): SectionItem[] {
  return checks.map(check => ({
    id: check.id, title: check[lang].title, body: check[lang].summary,
    link: { label: check[lang].title, href: check.paths[lang === 'de' ? 0 : 1] },
  }));
}

export const FAVA_CHECK_PAGES = checks.flatMap(check => (['de', 'en'] as const).map(lang => {
  const de = lang === 'de';
  const copy = check[lang];
  return workflowDetailPage(lang, {
    id: check.id, paths: check.paths, platform: 'Beancount / Fava',
    status: de ? 'n8n · Lokaler Test' : 'n8n · Local test',
    title: copy.title, summary: copy.summary,
    overview: {
      stages: [['Fava'], ['n8n'], [copy.finding]],
      evidenceKind: 'local-check',
      caption: de ? 'Testdaten vom 31. August 2026 · Ablauf im Überblick' : 'Sample data as at 31 August 2026 · Process overview',
    },
    steps: [
      [de ? 'Testbuch lesen' : 'Read the test ledger', de
        ? 'Ein lokaler Webhook startet n8n. Über die HTTP-Schnittstelle von Fava fragt n8n mit Beanquery das Beancount-Testbuch ab.'
        : 'A local webhook starts n8n. It runs Beanquery through the Fava HTTP API to read the Beancount test ledger.'],
      [de ? 'Regel anwenden' : 'Apply the rule', copy.rule],
      [de ? 'Zur Prüfung vormerken' : 'Flag for review', copy.finding],
    ],
    use: {
      situation: de ? 'Der Test liest zwei fiktive Bücher. Die Buchungen bleiben unverändert.'
        : 'The test reads two fictional ledgers. All entries stay unchanged.',
      finalStep: [de ? 'Nächster Schritt im Betrieb' : 'Next step for the team', copy.review],
      integration: copy.question,
    },
    sections: [{
      id: 'result', layout: 'list',
      heading: de ? 'Ergebnis des lokalen Tests' : 'Local test results',
      items: [
        { title: de ? 'Buch A' : 'Ledger A', body: copy.normal },
        { title: de ? 'Buch B' : 'Ledger B', body: copy.finding },
        { title: de ? 'Buch B erneut eingelesen' : 'Ledger B read again', body: de
          ? 'n8n erkennt denselben Befund. Die Prüfliste erhält keinen weiteren Eintrag.'
          : 'n8n finds the same issue again. The review list gains no duplicate entries.' },
      ],
    }],
  });
}));
