import { workflowDetailPage } from './workflow-detail';
import { workflowChecks, type WorkflowUse, type WorkflowWalkthrough } from './workflow-walkthrough';
import type { PageEvidence, PageImage, PageLanguage, PagePath, SectionItem } from './page.types';
import proof from './make-proof.json';
import { MAKE_BATCH_PAGES, MAKE_BATCH_PATHS, makeBatchCards } from './make-batches';

const originalPaths = {
  'make-order-review': ['/workflows/make/bestellungen-pruefen/', '/en/cases/make/order-review/'],
  'make-document-review': ['/workflows/make/rechnungsdaten-pruefen/', '/en/cases/make/invoice-data-review/'],
} as const satisfies Record<string, readonly [PagePath, PagePath]>;

export const MAKE_WORKFLOW_PATHS = { ...originalPaths, ...MAKE_BATCH_PATHS };

type CaseId = keyof typeof originalPaths;
type Copy = {
  title: string;
  cover: readonly [string, string];
  summary: string;
  result: string;
  steps: WorkflowWalkthrough['steps'];
  use: WorkflowUse;
  run: string;
  checks: WorkflowWalkthrough['checks'];
  canvasAlt: string;
  captureLabels: readonly (readonly [string, string])[];
};

type MakeCase = {
  id: CaseId;
  coverImage: Omit<PageImage, 'alt'>;
  de: Copy;
  en: Copy;
};

const cases: readonly MakeCase[] = [
  {
    id: 'make-order-review',
    coverImage: { src: '/case-evidence/cover-order-replay.webp', width: 540, height: 720 },
    de: {
      title: 'Bestellungen prüfen und zur Bearbeitung vormerken',
      cover: ['Bestellungen', 'prüfen.'],
      summary: 'Zwei KI-Agenten prüfen strukturierte Bestelldaten in Make. Ein Testauftrag landet zur manuellen Prüfung im Data Store. Im Test erzeugten vier weitere Eingaben keinen neuen Datensatz.',
      result: '1 gespeicherter Prüffall · 4 weitere Eingaben ohne Eintrag',
      steps: [
        ['Eingabe absichern', 'Make validiert die strukturierten Eingabedaten und prüft, ob die Vorgangs-ID bereits gespeichert ist. In vier Negativfällen wurde kein neuer Datensatz angelegt.'],
        ['Bestellung einordnen', 'Der erste KI-Agent erkennt die Bestellung und liefert die Referenz und eine Begründung.'],
        ['Zuordnung gegenprüfen', 'Der zweite KI-Agent überprüft die Zuordnung. Im Test liefert er MATCH.'],
      ],
      use: {
        situation: 'Eine Bestellung soll vor der Übernahme in weitere Systeme geprüft und nicht mehrfach erfasst werden.',
        finalStep: ['Prüffall speichern und auslesen', 'Make speichert den Vorgang mit REVIEW_PENDING im eigenen Data Store und liest ihn zur Kontrolle erneut aus. Die Entscheidung bleibt beim Menschen.'],
        integration: 'Welche Bestelldaten liegen in Ihrem Betrieb vor und wer prüft Ausnahmen?',
      },
      run: 'Make-Cloud-Test mit fiktiven, bereits strukturierten Daten. Zwei Ausführungen mit insgesamt fünf Eingaben.',
      checks: [
        ['Ein geprüfter Vorgang', 'MF-ORDER-003, PO-MK-003, 170,00 € als vorgegebener Betrag: ORDER → MATCH → REVIEW_PENDING. Ein Datensatz gespeichert und erneut ausgelesen.'],
        ['Vier weitere Eingaben ohne neuen Datensatz', 'Duplikat, Konflikt, verdächtige Anweisung und ungültige Daten wurden abgefangen.'],
        ['Grenzen des Tests', 'Keine Extraktion von Beträgen oder Positionen durch KI, kein ERP-Auftrag, keine Buchung, kein Versand und keine menschliche Freigabe ausgeführt.'],
      ],
      canvasAlt: 'Make-Szenario mit 20 Modulen, Prüfzweigen, zwei KI-Agenten und Data Store.',
      captureLabels: [['Make-Ausführung', 'Ausschnitt aus dem Protokoll des Testlaufs in Make.'], ['KI-Einordnung', 'Die Ausgabe des ersten KI-Agenten.'], ['KI-Gegenprüfung', 'Die Ausgabe des zweiten KI-Agenten.'], ['Prüfstatus', 'Ausschnitt der Testzeile MF-ORDER-003 aus dem gemeinsamen Make Data Store.'], ['Duplikatkontrolle', 'Make meldet DUPLICATE; der ursprüngliche Datensatz bleibt unverändert.']],
    },
    en: {
      title: 'Check orders and queue them for review',
      cover: ['Check', 'orders.'],
      summary: 'Two AI agents check structured order data in Make. A test order is queued for manual review in the Data Store. In the test, four additional inputs created no new record.',
      result: '1 record queued · 4 additional inputs without a write',
      steps: [
        ['Check the input', 'Make validates the structured input and checks whether the event ID is already recorded. Four exception inputs created no new record in the test.'],
        ['Classify the order', 'The first AI agent recognizes the order and returns the reference and an explanation.'],
        ['Cross-check the classification', 'The second AI agent checks the classification, returning MATCH in the test.'],
      ],
      use: {
        situation: 'An order needs to be reviewed before it reaches other systems and must not be recorded twice.',
        finalStep: ['Save and read back the review record', 'Make saves the record as REVIEW_PENDING in its own Data Store and reads it back. A person remains responsible for the decision.'],
        integration: 'What order data is available in your company and who reviews exceptions?',
      },
      run: 'Make Cloud test with fictional, previously structured data. Two runs covering five inputs.',
      checks: [
        ['One checked record', 'MF-ORDER-003, PO-MK-003, 170.00 € as the supplied amount: ORDER → MATCH → REVIEW_PENDING. One record saved and read back.'],
        ['Four additional inputs without a new record', 'Duplicate, conflicting, suspicious and invalid inputs were blocked.'],
        ['Test limits', 'No AI extraction of amounts or line items, no ERP order, no accounting entry, no message sent and no human approval performed.'],
      ],
      canvasAlt: 'Make scenario with 20 modules, check branches, two AI agents and a Data Store.',
      captureLabels: [['Make execution', 'Excerpt from the actual Make test run log.'], ['AI classification', 'The output from the first AI agent.'], ['AI cross-check', 'The output from the second AI agent.'], ['Review status', 'Excerpt of test row MF-ORDER-003 from the shared Make Data Store.'], ['Duplicate check', 'Make reports DUPLICATE; the original record remains unchanged.']],
    },
  },
  {
    id: 'make-document-review',
    coverImage: { src: '/case-evidence/cover-document.webp', width: 448, height: 546 },
    de: {
      title: 'Rechnungsdaten prüfen und zur Bearbeitung vormerken',
      cover: ['Rechnungsdaten', 'vorsortieren.'],
      summary: 'Make ordnet strukturierte Dokumentendaten mit einem KI-Agenten ein, erstellt einen kurzen Prüfvorschlag und speichert den Vorgang. Im Test erzeugten vier weitere Eingaben keinen neuen Datensatz.',
      result: '1 Datensatz vorgemerkt · 4 weitere Eingaben ohne Eintrag',
      steps: [
        ['Vorgaben und Referenz prüfen', 'Die Eingabedaten werden vor der KI-Einordnung geprüft. In vier Negativfällen wurde kein neuer Datensatz angelegt.'],
        ['Dokument einordnen', 'Ein KI-Agent ordnet die bereits strukturierten Dokumentendaten einer Kategorie zu. Im Test liefert er INVOICE.'],
        ['Prüfvorschlag erstellen', 'Der Agent erstellt einen kurzen Prüfhinweis zu der Rechnung.'],
      ],
      use: {
        situation: 'Strukturierte Rechnungsdaten sollen geordnet für die Prüfung bereitstehen, bevor jemand sie weiterverarbeitet.',
        finalStep: ['Vorgang in der Prüfablage kontrollieren', 'Make speichert den Prüffall und liest ihn wieder aus. Die Prüfung selbst bleibt offen.'],
        integration: 'Welche Rechnungsdaten und Prüfregeln sind für Ihr Team relevant?',
      },
      run: 'Make-Cloud-Test mit fiktiven JSON-Daten. Zwei Ausführungen mit insgesamt fünf Eingaben.',
      checks: [
        ['Ein Prüffall gespeichert', 'INV-MF-001: 100,00 € netto + 19,00 € USt = 119,00 € (vorgegebene Eingabe). Agent: INVOICE. Der Datensatz wurde gespeichert und erneut ausgelesen. Status: PENDING_REVIEW / NOT_REVIEWED.'],
        ['Vier weitere Eingaben ohne Eintrag', 'Die vier Negativfälle erzeugten keinen weiteren Datensatz.'],
        ['Grenzen des Tests', 'Kein PDF/OCR, kein E-Mail-Eingang, keine Buchung und keine menschliche Prüfung oder Freigabe ausgeführt. Bestätigt wurde nur die Speicherung.'],
      ],
      canvasAlt: 'Make-Szenario mit 21 Modulen für die Dokumentenprüfung, KI-Agent und Data Store.',
      captureLabels: [['Make-Ausführungen', 'Ausschnitt aus dem Verlauf der beiden echten Testläufe in Make.'], ['KI-Ausgabe', 'Die Dokumentenkategorie und der Prüfhinweis.'], ['Prüfablage', 'Ausschnitt der Testzeile MF-DOC-001 aus dem gemeinsamen Make Data Store.'], ['Ausnahmefälle', 'Die Testausführung für die vier weiteren Eingaben.'], ['Duplikatkontrolle', 'Prüfung der wiederholten Eingabe ohne weiteren Datensatz.']],
    },
    en: {
      title: 'Check invoice data and queue it for review',
      cover: ['Sort structured', 'invoice data.'],
      summary: 'Make classifies structured document data with an AI agent, drafts a short review note and saves the record. In the test, four additional inputs created no new record.',
      result: '1 record queued · 4 additional inputs without a write',
      steps: [
        ['Check the inputs and reference', 'Inputs are checked before AI classification. Four exception inputs created no new record in the test.'],
        ['Classify the document', 'An AI agent classifies previously structured document data, returning INVOICE in the test.'],
        ['Draft a review note', 'The agent drafts a short note for a person to check the invoice.'],
      ],
      use: {
        situation: 'Structured invoice data should be organized for review before someone processes it further.',
        finalStep: ['Check the saved review record', 'Make saves the review record in its own store and reads it back. Review is still pending.'],
        integration: 'What invoice data and review rules matter to your team?',
      },
      run: 'Make Cloud test with fictional JSON data. Two runs covering five inputs.',
      checks: [
        ['One review record saved', 'INV-MF-001: 100.00 € net + 19.00 € VAT = 119.00 € (supplied input). Agent: INVOICE. The record was saved and read back as PENDING_REVIEW / NOT_REVIEWED.'],
        ['Four additional inputs without a write', 'The four negative cases created no additional record.'],
        ['Test limits', 'No PDF/OCR, no email intake, no accounting entry and no human review or approval performed. Only the storage was confirmed.'],
      ],
      canvasAlt: 'Make scenario with 21 modules for document screening, an AI agent and a Data Store.',
      captureLabels: [['Make executions', 'Excerpt from the history of the two actual Make test runs.'], ['AI output', 'The document category and review note.'], ['Review store', 'Excerpt of test row MF-DOC-001 from the shared Make Data Store.'], ['Exception checks', 'Test run for the four additional inputs.'], ['Duplicate check', 'The repeat input without a further record.']],
    },
  },
];

type ImageData = Omit<PageImage, 'alt'>;
const evidence = proof as unknown as Record<CaseId, { canvas: ImageData; parts: readonly ImageData[]; captures: readonly ImageData[] }>;

export function makeWorkflowCards(lang: PageLanguage): readonly SectionItem[] {
  const original = cases.map(({ id, coverImage, [lang]: copy }) => ({
    id,
    label: lang === 'de' ? 'Make · Testdaten' : 'Make · Test data',
    title: copy.title,
    body: copy.summary,
    preview: { ...evidence[id].canvas, alt: copy.canvasAlt },
    previewResult: copy.result,
    cover: { title: copy.cover, image: coverImage, platformName: 'Make' },
    link: { label: lang === 'de' ? 'Workflow und Test ansehen' : 'See workflow and test', href: MAKE_WORKFLOW_PATHS[id][lang === 'de' ? 0 : 1] },
  }));
  return [...original, ...makeBatchCards(lang)];
}

const originalPages = cases.flatMap(({ id, de, en }) =>
  (['de', 'en'] as const).map(lang => {
    const copy = lang === 'de' ? de : en;
    const captures: readonly PageEvidence[] = evidence[id].captures.map((image, index) => {
      const [title, caption] = copy.captureLabels[index];
      return { ...image, title, caption, alt: caption };
    });
    const page = workflowDetailPage(lang, {
      id,
      platform: 'Make',
      paths: MAKE_WORKFLOW_PATHS[id],
      title: copy.title,
      summary: copy.summary,
      status: lang === 'de' ? 'Cloud-Test mit fiktiven Daten' : 'Cloud test with fictional data',
      overview: {
        image: { ...evidence[id].canvas, alt: copy.canvasAlt },
        evidenceKind: 'make-editor',
        caption: lang === 'de' ? 'Originalaufnahme aus dem Make-Szenario, zugeschnitten.' : 'Cropped original Make scenario capture.',
        parts: evidence[id].parts.map((part, index) => ({
          ...part, alt: lang === 'de'
            ? (index === 0 ? 'Eingangsprüfung und Kontrollzweige' : 'KI-Prüfung und Make Data Store')
            : (index === 0 ? 'Intake checks and control branches' : 'AI checks and Make Data Store'),
        })),
        featuredPart: 1,
      },
      steps: copy.steps,
      use: copy.use,
      sections: [{ ...workflowChecks(lang, { steps: copy.steps, run: copy.run, checks: copy.checks }), captures }],
    });
    if (id !== 'make-order-review') return page;
    const isDe = lang === 'de';
    const contact = { ...page.finalCta.action, label: isDe ? 'Workflow besprechen' : 'Discuss a workflow' };
    return {
      ...page,
      heroOnlyContact: true,
      hero: {
        ...page.hero,
        h1: isDe ? 'Bestellungen prüfen und doppelte Einträge vermeiden' : 'Check orders and prevent duplicate entries',
        lead: isDe
          ? 'Make prüft strukturierte Bestelldaten mit zwei KI-Agenten. Ein Testauftrag wurde zur manuellen Prüfung gespeichert; vier weitere Eingaben erzeugten keinen neuen Datensatz.'
          : 'Make checks structured order data with two AI agents. One sample order was saved for human review; four additional inputs created no new record.',
        primaryCta: contact,
      },
      finalCta: { ...page.finalCta, action: contact },
    };
  }),
);

export const MAKE_WORKFLOW_PAGES = [...originalPages, ...MAKE_BATCH_PAGES];
