import { UBL_RESULT_IMAGE } from './e-invoice-case';
import { mistralWorkflowCards } from './mistral-cases';
import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from './page.helpers';
import { N8N_WORKFLOW_PATHS, workflowDetailPage } from './workflow-detail';
import type { PageDefinition, PageImage, PageLanguage, SectionItem, WorkflowOverview } from './page.types';

interface CaseCopy {
  readonly title: string;
  readonly cover: readonly [string, string];
  readonly result: string;
  readonly action: string;
  readonly alt?: string;
  readonly detail?: string;
  readonly caption?: string;
}

type WorkflowId = keyof typeof N8N_WORKFLOW_PATHS;

interface WorkflowCase {
  readonly id: 'e-invoice' | WorkflowId;
  readonly status: 'Built and testable' | 'Test-account integration';
  readonly platform?: 'n8n';
  readonly coverImage: Omit<PageImage, 'alt'>;
  readonly image?: Omit<PageImage, 'alt'>;
  readonly de: CaseCopy;
  readonly en: CaseCopy;
}

const workflows: readonly WorkflowCase[] = [
  {
    id: 'e-invoice',
    status: 'Built and testable',
    platform: 'n8n',
    coverImage: { src: '/case-evidence/cover-xrechnung.webp', width: 540, height: 720 },
    image: UBL_RESULT_IMAGE,
    de: {
      title: 'E-Rechnung auslesen',
      cover: ['E-Rechnung', 'auslesen.'],
      result: 'n8n liest Nummer, Währung und Bruttobetrag aus einem UBL-Beispiel, das die KoSIT-Prüfung bestanden hat.',
      action: 'XRechnung-Test ansehen',
      alt: 'n8n-Ausgabe mit Nummer DEMO-AV-104, Währung EUR und Bruttobetrag 595.00.',
    },
    en: {
      title: 'Read an e-invoice',
      cover: ['E-invoice', 'fields from XML.'],
      result: 'n8n reads the invoice number, currency and gross amount from a UBL sample that passed KoSIT validation.',
      action: 'See the XRechnung test',
      alt: 'n8n output with invoice number DEMO-AV-104, currency EUR and gross amount 595.00.',
    },
  },
  {
    id: 'invoice-mail',
    status: 'Test-account integration',
    platform: 'n8n',
    coverImage: { src: '/case-evidence/cover-invoice-inbox.webp', width: 540, height: 720 },
    de: {
      title: 'Rechnungseingang im Postfach prüfen',
      cover: ['Rechnung', 'im Postfach.'],
      result: 'n8n findet eine Testmail anhand ihres Betreffs in einem verbundenen Gmail-Postfach.',
      action: 'Postfachtest ansehen',
      alt: 'Workflow Gmail-Testeingang in der n8n-Ordneransicht.',
      detail: 'Lauf 5 findet genau eine E-Mail mit dem Betreff „Buchhaltung n8n TEST BK-20261206-01“. Die Ausgabe lautet TESTMAIL_GEFUNDEN. Anhänge bleiben im Testpostfach.',
    },
    en: {
      title: 'Find a test email for invoice intake',
      cover: ['Invoice intake', 'in the test inbox.'],
      result: 'n8n finds a test email by subject in a connected Gmail inbox.',
      action: 'See the inbox test',
      alt: 'Gmail test intake workflow in the n8n folder view.',
      detail: 'Run 5 finds exactly one email with the subject ‘Buchhaltung n8n TEST BK-20261206-01’ and returns TESTMAIL_GEFUNDEN. Attachments stay in the test inbox.',
    },
  },
  {
    id: 'invoice-intake',
    status: 'Built and testable',
    platform: 'n8n',
    coverImage: { src: '/case-evidence/cover-duplicate-invoices.webp', width: 540, height: 720 },
    image: { src: '/case-evidence/invoice-intake.webp', width: 515, height: 308 },
    de: {
      title: 'Doppelte Rechnungen und Fälligkeiten prüfen',
      cover: ['Doppelte Rechnungen', 'erkennen.'],
      result: 'Der Workflow ordnet offene Rechnungen nach Fälligkeit. Ist eine Rechnung schon erfasst, meldet er sie zur Prüfung.',
      action: 'Rechnungscheck ansehen',
      alt: 'Auszug aus n8n mit einem Hinweis auf eine möglicherweise doppelt erfasste Rechnung.',
      detail: 'Neun vorbereitete Datensätze durchliefen den Fristen-Workflow. R-01 landete im Ausgabefach für die nächsten sieben Tage. Bei R-02 findet der Ablauf die passende Referenz im Beispielregister und fordert einen Abgleich mit dem Original. Das Register enthält Übungsdaten.',
      caption: 'Die Testausgabe verweist auf die bereits erfasste Rechnung.',
    },
    en: {
      title: 'Check due dates and duplicates',
      cover: ['Spot duplicate', 'invoices.'],
      result: 'The workflow groups outstanding invoices by due date and sends a possible duplicate for review.',
      action: 'See the invoice checks',
      alt: 'n8n output excerpt showing a suspected duplicate and the next review step.',
      detail: 'Nine prepared records went through the due-date workflow. R-01 reached the bucket for the next seven days. For R-02, the workflow finds a matching reference in the sample register and asks for a check against the original. The register uses fictitious data.',
      caption: 'The duplicate test points to an existing register entry.',
    },
  },
  {
    id: 'invoice-review',
    status: 'Built and testable',
    platform: 'n8n',
    coverImage: { src: '/case-evidence/cover-invoice-reconciliation.webp', width: 540, height: 720 },
    image: { src: '/case-evidence/invoice-review.webp', width: 716, height: 180 },
    de: {
      title: 'Rechnung und Leistung abgleichen',
      cover: ['Rechnungen', 'abgleichen.'],
      result: 'Regeln vergleichen Beträge. Bei einer Abweichung formuliert GPT-6 Luna einen Entwurf für die Rückfrage.',
      action: 'Rechnungsprüfung ansehen',
      alt: 'n8n zeigt einen Rückfrageentwurf für den fiktiven Rechnungsfall F-04.',
      detail: 'Für F-04 berechnen Standardknoten 1.500 Cent Differenz. GPT-6 Luna formuliert daraus eine Rückfrage für die Prüfung. Testfall F-07 behält nach einem simulierten 403 die Referenz und den nächsten Schritt im Vorfallprotokoll.',
      caption: 'Entwurf zur Klärung des im Workflow berechneten Unterschieds.',
    },
    en: {
      title: 'Match invoices to work delivered',
      cover: ['Match invoices', 'to orders.'],
      result: 'Rules compare the amounts. When they differ, GPT-6 Luna drafts a question for the reviewer.',
      action: 'See the invoice review',
      alt: 'n8n shows a clarification draft for sample invoice case F-04.',
      detail: 'Standard nodes calculate a 1,500-cent difference for F-04. GPT-6 Luna prepares a question for the reviewer. After a simulated 403, case F-07 keeps the reference and the next step in the incident log.',
      caption: 'The draft asks about the difference calculated by the workflow.',
    },
  },
  {
    id: 'receipt-journal',
    status: 'Test-account integration',
    platform: 'n8n',
    coverImage: { src: '/case-evidence/cover-receipt-journal.webp', width: 540, height: 720 },
    image: { src: '/case-evidence/receipt-journal.webp', width: 834, height: 187 },
    de: {
      title: 'Belegfotos aus Telegram im Journal erfassen',
      cover: ['Belegfoto aus Telegram', 'ins Journal.'],
      result: 'Ein Telegram-Testbot nimmt Belegfotos entgegen. Die ausgelesenen Werte stehen im Belegjournal zur Prüfung bereit.',
      action: 'Belegjournal ansehen',
      alt: 'Belegjournal mit dem ausgelesenen Musterbeleg DEMO-AV-105.',
      detail: 'Ein Foto einer Musterrechnung und ein Lieferschein wurden über den privaten Testchat in das Journal übernommen. Die Beispieldaten zeigen Rechnungsnummer, Betrag und Verarbeitungsstatus. Beim Lieferschein blieb der Betrag leer, weil der Beleg keinen Preis enthielt.',
      caption: 'Ausgelesene Musterrechnung im Belegjournal.',
    },
    en: {
      title: 'Read receipt photos from Telegram into a journal',
      cover: ['Telegram receipt photo', 'into the journal.'],
      result: 'A Telegram test bot receives receipt photos. The extracted fields appear in the receipt journal for review.',
      action: 'See the receipt journal',
      alt: 'Receipt journal showing the extracted sample invoice DEMO-AV-105.',
      detail: 'A sample invoice photo and a delivery note were received in the journal through a private test chat. The sample data shows the invoice number, amount and processing status. The delivery note amount stayed blank because the document contained no price.',
      caption: 'Sample invoice after extraction in the receipt journal.',
    },
  },
  {
    id: 'retry-repair',
    status: 'Built and testable',
    platform: 'n8n',
    coverImage: { src: '/case-evidence/cover-workflow-retry.webp', width: 540, height: 720 },
    image: { src: '/case-evidence/retry-repair.webp', width: 426, height: 298 },
    de: {
      title: 'Doppelte Einträge bei Neuversuchen beheben',
      cover: ['n8n wiederholt.', 'Ein Eintrag.'],
      result: 'Nach der Korrektur ergeben drei HTTP-Versuche einen gespeicherten Eintrag.',
      action: 'Reparaturtest ansehen',
      alt: 'Prüfprotokoll der drei Versuche mit einem Eintrag nach der Korrektur.',
      detail: 'Der Empfänger speichert den Testauftrag O-123, antwortet aber zunächst mit HTTP 503. Nach der Korrektur liefern 503, 200 und 200 zusammen einen Eintrag und null Duplikate. Die Rückkehr zur vorherigen Version wurde im Labor geprüft.',
      caption: 'Vergleich der gespeicherten Lieferungen vor und nach der Korrektur.',
    },
    en: {
      title: 'Prevent retries from creating duplicates',
      cover: ['n8n retry', 'one record.'],
      result: 'After the fix, three HTTP attempts leave one stored record.',
      action: 'See the repair test',
      alt: 'Test summary showing three attempts and one record after the fix.',
      detail: 'The receiver stores sample order O-123 and initially returns HTTP 503. With the fix, responses 503, 200 and 200 leave one stored record and zero duplicates. The lab also verified rollback to the previous version.',
      caption: 'Stored deliveries before and after the fix.',
    },
  },
  {
    id: 'webhook-replay',
    status: 'Built and testable',
    platform: 'n8n',
    coverImage: { src: '/case-evidence/cover-order-replay.webp', width: 540, height: 720 },
    image: { src: '/case-evidence/replay-receipt.webp', width: 773, height: 182 },
    de: {
      title: 'Testbestellung ohne doppelten Eintrag wiederholen',
      cover: ['Bestellung', 'erneut zustellen.'],
      result: 'Zwei nacheinander gestartete Läufe derselben Testbestellung behalten einen Eintrag und denselben Beleg.',
      action: 'Tests zur Zuverlässigkeit ansehen',
      alt: 'n8n Data Table mit einem Eintrag und einem Beleg für die Testbestellung.',
      detail: 'Die Läufe 41 und 42 speichern einen gültigen Musterauftrag und weisen zwei unvollständige Eingaben ab. Die Data Table enthält danach eine Zeile mit dem Beleg R-PED-017-CLOUD.',
      caption: 'Die Tabelle enthält nach beiden Läufen einen Eintrag.',
    },
    en: {
      title: 'Replay a test order without duplication',
      cover: ['Replay an order', 'keep the receipt.'],
      result: 'Two sequential runs of the same sample order keep one record and the same receipt.',
      action: 'See the reliability tests',
      alt: 'n8n Data Table with one record and one receipt for the sample order.',
      detail: 'Runs 41 and 42 store one valid sample order and reject two incomplete inputs. The Data Table ends with one row and receipt R-PED-017-CLOUD.',
      caption: 'The table contains one record after both runs.',
    },
  },
  {
    id: 'hubspot',
    status: 'Test-account integration',
    coverImage: { src: '/case-evidence/cover-crm-task.webp', width: 540, height: 810 },
    image: { src: '/case-evidence/hubspot-review.webp', width: 383, height: 140 },
    de: {
      title: 'HubSpot-Aufgabe vor der Ausführung prüfen',
      cover: ['HubSpot-Aufgabe', 'vorab prüfen.'],
      result: 'Die HubSpot-Testansicht zeigt, welche Aufgabe bei manueller Aufnahme eines fiktiven Leads entstehen würde.',
      action: 'CRM-Vorschau ansehen',
      alt: 'HubSpot-Testergebnis mit der vorhergesagten Aufgabe für die manuelle Prüfung.',
      detail: 'Die Vorschau im HubSpot-Testkonto prüft einen vorbereiteten Kontakt und zeigt die vorgesehene Aufgabe an. Für die Verarbeitung von Ereignissen lief eine separate lokale Prüfung mit simuliertem n8n-Adapter, Status Mocked adapter. Die gezeigte CRM-Aufgabe ist eine Vorschau.',
      caption: 'Die HubSpot-Testansicht zeigt die vorhergesagte Aufgabe.',
    },
    en: {
      title: 'Preview a HubSpot review task',
      cover: ['HubSpot task', 'preview the review.'],
      result: 'HubSpot’s test view shows which task manual enrolment of a fictitious lead would create.',
      action: 'See the CRM preview',
      alt: 'HubSpot test result showing the suggested task for manual review.',
      detail: 'The HubSpot test account checks a prepared contact and shows the intended task. A separate local event-handling test used a simulated n8n adapter, status Mocked adapter. The CRM task shown is a preview.',
      caption: 'The predicted task in the HubSpot test view.',
    },
  },
];

function workflowCard(workflow: WorkflowCase, lang: PageLanguage): SectionItem {
  const index = lang === 'de' ? 0 : 1;
  const copy = workflow[lang];
  const paths = workflow.id === 'e-invoice' ? PAGE_PAIRS.eInvoice : N8N_WORKFLOW_PATHS[workflow.id];
  return {
    id: workflow.id,
    label: workflow.status,
    title: copy.title,
    body: copy.result,
    cover: {
      title: copy.cover,
      image: workflow.coverImage,
      ...(workflow.platform && { platform: { name: workflow.platform, src: '/workflow-logos/n8n.svg', width: 240, height: 96 } }),
    },
    link: {
      label: copy.action,
      href: paths[index],
    },
  };
}

const featuredWorkflows = workflows.filter(({ id }) =>
  ['e-invoice', 'invoice-mail', 'receipt-journal'].includes(id),
);

export function featuredWorkflowCards(lang: PageLanguage): readonly SectionItem[] {
  return featuredWorkflows.map((workflow) => workflowCard(workflow, lang));
}

const canvasImages = {
  'invoice-mail': { src: '/workflow-evidence/n8n-gmail.webp', width: 697, height: 264 },
  'invoice-intake': { src: '/workflow-evidence/n8n-invoice-intake.webp', width: 1192, height: 676 },
  'invoice-review': { src: '/workflow-evidence/n8n-invoice-review.webp', width: 1117, height: 763 },
  'receipt-journal': { src: '/workflow-evidence/n8n-belegjournal.webp', width: 937, height: 249 },
  'webhook-replay': { src: '/workflow-evidence/n8n-replay.webp', width: 700, height: 363 },
  hubspot: { src: '/workflow-evidence/hubspot-review.webp', width: 735, height: 757 },
} as const;
const canvasLabels = {
  'invoice-mail': {
    de: 'Gmail-Workflow vom manuellen Start über die Suche bis zur Ausgabe für gefundene oder fehlende Testmails.',
    en: 'Gmail workflow from manual trigger through search to the found or missing test email output.',
  },
  'invoice-intake': {
    de: 'n8n-Workflow mit Testdaten, Registerabgleich und Zweigen für Duplikate, Fehler und Fälligkeiten.',
    en: 'n8n workflow with sample data, register matching and branches for duplicates, errors and due dates.',
  },
  'invoice-review': {
    de: 'n8n-Workflow mit Vergleich, Ausnahmezweigen, Vorfallprotokoll und KI-Rückfrage.',
    en: 'n8n workflow with reconciliation, exception branches, an incident log and a draft AI question.',
  },
  'receipt-journal': {
    de: 'n8n-Workflow vom Telegram-Eingang und Teststart über Dateiprüfung und Auslesen bis zum Belegjournal.',
    en: 'n8n workflow from Telegram and manual test input through file checks and extraction to the receipt journal.',
  },
  'webhook-replay': {
    de: 'n8n-Ausführung mit manueller Eingabe, drei Testaufträgen, Prüfung und Zweigen für Beleg oder Ablehnung.',
    en: 'n8n run with a manual trigger, three sample orders, validation and branches for a receipt or rejection.',
  },
  hubspot: {
    de: 'HubSpot-Editor mit manueller Kontaktaufnahme und einer Aufgabe für die Prüfung.',
    en: 'HubSpot editor with manual contact enrolment and a review task.',
  },
} as const;

function overviewFor(id: WorkflowId, lang: PageLanguage): WorkflowOverview {
  const de = lang === 'de';
  if (id === 'retry-repair') {
    return {
      caption: de
        ? 'Diagramm zum Reparaturtest in n8n 2.50.7 nach der Korrektur'
        : 'Diagram of the corrected flow in the n8n 2.50.7 repair test',
      stages: de
        ? [['Testauftrag O-123'], ['n8n · HTTP-Anfrage mit Idempotency-Key'], ['Empfänger · SQLite'], ['503 → gleicher Schlüssel beim Retry', '200 → gespeicherten Beleg zurückgeben']]
        : [['Sample order O-123'], ['n8n · HTTP request with Idempotency-Key'], ['Receiver · SQLite'], ['503 → retry with the same key', '200 → return the saved receipt']],
    };
  }
  const caption = id === 'hubspot'
    ? (de ? 'Vollständiger Workflow im HubSpot-Testkonto' : 'Complete workflow in the HubSpot test account')
    : id === 'webhook-replay'
      ? (de ? 'Vollständiger Workflow in n8n Cloud · Ausführung 41' : 'Complete workflow in n8n Cloud · Execution 41')
      : (de ? 'Vollständiger Workflow im Editor von n8n Cloud' : 'Complete workflow in the n8n Cloud editor');
  return { image: { ...canvasImages[id], alt: canvasLabels[id][lang] }, caption };
}

export const N8N_WORKFLOW_PAGES = workflows.flatMap((workflow) => {
  if (workflow.id === 'e-invoice') return [];
  const id = workflow.id;
  return (['de', 'en'] as const).map((lang) => {
    const de = lang === 'de';
    const copy = workflow[lang];
    return workflowDetailPage(lang, {
      id,
      platform: workflow.platform ?? 'HubSpot',
      paths: N8N_WORKFLOW_PATHS[id],
      title: copy.title,
      summary: copy.result,
      status: workflow.status,
      overview: overviewFor(id, lang),
      sections: [{
        id: 'result',
        heading: de ? 'Ergebnis und Checks' : 'Results and checks',
        intro: copy.detail,
        ...(workflow.image && copy.caption && copy.alt && { evidence: { ...workflow.image, alt: copy.alt, caption: copy.caption } }),
        ...(id === 'retry-repair' && { links: [{
          label: de ? 'Zur n8n-Reparaturberatung' : 'About n8n repairs',
          href: de ? '/n8n-beratung-stuttgart/#n8n-reparatur-test' : '/en/process-automation/#n8n-repair-test',
        }] }),
        layout: 'text',
      }],
    });
  });
});

function casesPage(lang: PageLanguage): PageDefinition {
  const de = lang === 'de';
  const index = de ? 0 : 1;
  const path = PAGE_PAIRS.cases[index];
  const title = de ? 'Workflows mit n8n und Mistral AI' : 'n8n and Mistral AI Workflows';
  return {
    key: de ? 'cases-de' : 'cases-en',
    path,
    lang,
    locale: de ? 'de_DE' : 'en_GB',
    seo: pageSeo(
      lang,
      path,
      `${title} | Hugo Martin`,
      de
        ? 'Workflows für E-Rechnung, Belegverarbeitung, OCR, KI-Agenten und Freigaben. Mit n8n-Editoransichten, Studio-Aufnahmen und Ergebnissen aus Stuttgart.'
        : 'Workflows for e-invoicing, document processing, OCR, AI agents and approvals. Explore n8n canvases, Studio captures and results from Stuttgart.',
      PAGE_PAIRS.cases,
    ),
    header: pageHeader(lang, PAGE_PAIRS.cases[1 - index], 'process-automation'),
    breadcrumbs: [
      { label: de ? 'Startseite' : 'Home', path: PAGE_PAIRS.home[index] },
      { label: 'Workflows', path },
    ],
    hero: {
      h1: title,
      lead: de
        ? 'E-Rechnung, Belege, KI-Agenten und Freigaben. Jeder Workflow zeigt den Ablauf und die Ergebnisse mit Beispieldaten.'
        : 'E-invoicing, receipts, AI agents and approvals. Each workflow shows the full flow and results with sample data.',
      sectionLinks: [
        { label: 'n8n Workflows', href: '#cases' },
        { label: 'Mistral Workflows', href: '#mistral-workflows' },
      ],
    },
    sections: [
      {
        id: 'cases',
        heading: 'n8n Workflows',
        items: workflows.filter((workflow) => workflow.platform === 'n8n').map((workflow) => workflowCard(workflow, lang)),
        layout: 'cards',
      },
      {
        id: 'mistral-workflows',
        heading: 'Mistral Workflows',
        items: mistralWorkflowCards(lang),
        layout: 'cards',
      },
      {
        id: 'crm-workflow',
        heading: 'HubSpot Workflow',
        items: workflows.filter((workflow) => !workflow.platform).map((workflow) => workflowCard(workflow, lang)),
        layout: 'cards',
      },
      {
        id: 'lab',
        heading: de ? 'Weitere Beispiele im Automation Lab' : 'More examples in the Automation Lab',
        links: [{ label: de ? 'Automation Lab öffnen (Englisch)' : 'Open the Automation Lab', href: 'https://hugomenz.github.io/automation-portfolio/', external: true }],
        layout: 'text',
      },
    ],
    finalCta: {
      heading: de ? 'Welchen Workflow möchten Sie prüfen?' : 'Which workflow would you like to review?',
      body: de
        ? 'Beschreiben Sie Ihren Eingang, das beteiligte System und das Ergebnis, das Sie brauchen.'
        : 'Describe the input, the system involved and the result you need.',
      action: contactAction(lang, 'process-automation'),
    },
    footer: pageFooter(lang),
    schemaKinds: ['CollectionPage', 'BreadcrumbList'],
  };
}

export const CASES_DE = casesPage('de');
export const CASES_EN = casesPage('en');
