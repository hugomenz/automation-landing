import { bundleStockCard } from './bundle-stock';
import { kitCard } from './kit-check';
import { lexwareCard } from './lexware';
import { unloadingSection } from './stuttgart-unloading';
import { workReportCard } from './work-reports';
import { handoverCard } from './property-handover';
import { werk17Card } from './werk-17';
import { trytonCard } from './tryton';
import { trytonOperationsCards } from './tryton-operations';
import { trytonCheckCards } from './tryton-checks';
import { trytonInvoiceCard } from './tryton-invoice';
import { wisoCard } from './wiso';
import { dolibarrCard } from './dolibarr';
import { partialDeliveryCard } from './dolibarr-partial';
import { makeWorkflowCards } from './make-cases';
import { mistralWorkflowCards } from './mistral-cases';
import { N8N_WALKTHROUGHS } from './n8n-walkthroughs';
import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from './page.helpers';
import { POWER_AUTOMATE_SECTION, powerAutomateCards } from './power-automate-cases';
import { N8N_WORKFLOW_PATHS, workflowDetailPage } from './workflow-detail';
import { mistralInvoiceCapture, n8nCaptures, n8nNodeParts } from './workflow-captures';
import { WORKFLOW_USE } from './workflow-use';
import { workflowChecks } from './workflow-walkthrough';
import type { PageDefinition, PageImage, PageLanguage, SectionItem, WorkflowOverview } from './page.types';

interface CaseCopy {
  readonly title: string;
  readonly cover: readonly [string, string];
  readonly result: string;
  readonly action: string;
}

type WorkflowId = keyof typeof N8N_WORKFLOW_PATHS;

interface WorkflowCase {
  readonly id: 'e-invoice' | WorkflowId;
  readonly status: 'Built and testable' | 'Test-account integration';
  readonly platform?: 'n8n';
  readonly coverImage: Omit<PageImage, 'alt'>;
  readonly de: CaseCopy;
  readonly en: CaseCopy;
}

const workflows: readonly WorkflowCase[] = [
  {
    id: 'e-invoice',
    status: 'Built and testable',
    platform: 'n8n',
    coverImage: { src: '/case-evidence/cover-xrechnung.webp', width: 540, height: 720 },
    de: {
      title: 'E-Rechnung auslesen',
      cover: ['E-Rechnung', 'auslesen.'],
      result: 'n8n liest Nummer, Währung und Bruttobetrag aus einem UBL-Beispiel, das die KoSIT-Prüfung bestanden hat.',
      action: 'XRechnung-Test ansehen',
    },
    en: {
      title: 'Read an e-invoice',
      cover: ['E-invoice', 'fields from XML.'],
      result: 'n8n reads the invoice number, currency and gross amount from a UBL sample that passed KoSIT validation.',
      action: 'See the XRechnung test',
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
    },
    en: {
      title: 'Find a test email for invoice intake',
      cover: ['Invoice intake', 'in the test inbox.'],
      result: 'n8n finds a test email by subject in a connected Gmail inbox.',
      action: 'See the inbox test',
    },
  },
  {
    id: 'invoice-intake',
    status: 'Built and testable',
    platform: 'n8n',
    coverImage: { src: '/case-evidence/cover-duplicate-invoices.webp', width: 540, height: 720 },
    de: {
      title: 'Doppelte Rechnungen und Fälligkeiten prüfen',
      cover: ['Doppelte Rechnungen', 'erkennen.'],
      result: 'Der Workflow ordnet offene Rechnungen nach Fälligkeit. Ist eine Rechnung schon erfasst, meldet er sie zur Prüfung.',
      action: 'Rechnungscheck ansehen',
    },
    en: {
      title: 'Check due dates and duplicates',
      cover: ['Spot duplicate', 'invoices.'],
      result: 'The workflow groups outstanding invoices by due date and sends a possible duplicate for review.',
      action: 'See the invoice checks',
    },
  },
  {
    id: 'invoice-review',
    status: 'Built and testable',
    platform: 'n8n',
    coverImage: { src: '/case-evidence/cover-invoice-reconciliation.webp', width: 540, height: 720 },
    de: {
      title: 'Rechnung und Leistung abgleichen',
      cover: ['Rechnungen', 'abgleichen.'],
      result: 'Regeln vergleichen Beträge. Bei einer Abweichung formuliert ein KI-Modell einen Entwurf für die Rückfrage.',
      action: 'Rechnungsprüfung ansehen',
    },
    en: {
      title: 'Match invoices to work delivered',
      cover: ['Match invoices', 'to orders.'],
      result: 'Rules compare the amounts. When they differ, an AI model drafts a question for the reviewer.',
      action: 'See the invoice review',
    },
  },
  {
    id: 'receipt-journal',
    status: 'Test-account integration',
    platform: 'n8n',
    coverImage: { src: '/case-evidence/cover-receipt-journal.webp', width: 540, height: 720 },
    de: {
      title: 'Telegram-Eingang und Belegjournal prüfen',
      cover: ['Telegram-Eingang', 'und Belegjournal.'],
      result: 'Zwei getrennte Tests: Ein Telegram-Testbot empfing ein Belegfoto; Musterbelege wurden separat im Journal erfasst. Kein durchgängiger Telegram-Workflow geprüft.',
      action: 'Belegjournal ansehen',
    },
    en: {
      title: 'Check Telegram intake and the receipt journal',
      cover: ['Telegram intake', 'and receipt journal.'],
      result: 'Two separate tests: a Telegram test bot received a document photo; sample documents were recorded in the journal separately. No end-to-end Telegram workflow was tested.',
      action: 'See the receipt journal',
    },
  },
  {
    id: 'retry-repair',
    status: 'Built and testable',
    platform: 'n8n',
    coverImage: { src: '/case-evidence/cover-workflow-retry.webp', width: 540, height: 720 },
    de: {
      title: 'Doppelte Einträge bei Neuversuchen beheben',
      cover: ['n8n wiederholt.', 'Ein Eintrag.'],
      result: 'Nach der Korrektur ergeben drei HTTP-Versuche einen gespeicherten Eintrag.',
      action: 'Reparaturtest ansehen',
    },
    en: {
      title: 'Prevent retries from creating duplicates',
      cover: ['n8n retry', 'one record.'],
      result: 'After the fix, three HTTP attempts leave one stored record.',
      action: 'See the repair test',
    },
  },
  {
    id: 'webhook-replay',
    status: 'Built and testable',
    platform: 'n8n',
    coverImage: { src: '/case-evidence/cover-order-replay.webp', width: 540, height: 720 },
    de: {
      title: 'Testbestellung ohne doppelten Eintrag wiederholen',
      cover: ['Bestellung', 'erneut zustellen.'],
      result: 'Zwei nacheinander gestartete Läufe derselben Testbestellung behalten einen Eintrag und denselben Beleg.',
      action: 'Tests zur Zuverlässigkeit ansehen',
    },
    en: {
      title: 'Replay a test order without duplication',
      cover: ['Replay an order', 'keep the receipt.'],
      result: 'Two sequential runs of the same sample order keep one record and the same receipt.',
      action: 'See the reliability tests',
    },
  },
  {
    id: 'hubspot',
    status: 'Test-account integration',
    coverImage: { src: '/case-evidence/cover-crm-task.webp', width: 540, height: 810 },
    de: {
      title: 'HubSpot-Aufgabe vor der Ausführung prüfen',
      cover: ['HubSpot-Aufgabe', 'vorab prüfen.'],
      result: 'Die HubSpot-Testansicht zeigt, welche Aufgabe bei manueller Aufnahme eines fiktiven Leads entstehen würde.',
      action: 'CRM-Vorschau ansehen',
    },
    en: {
      title: 'Preview a HubSpot review task',
      cover: ['HubSpot task', 'preview the review.'],
      result: 'HubSpot’s test view shows which task manual enrolment of a fictitious lead would create.',
      action: 'See the CRM preview',
    },
  },
];

function workflowCard(workflow: WorkflowCase, lang: PageLanguage): SectionItem {
  const index = lang === 'de' ? 0 : 1;
  const copy = workflow[lang];
  const paths = workflow.id === 'e-invoice' ? PAGE_PAIRS.eInvoice : N8N_WORKFLOW_PATHS[workflow.id];
  return {
    id: workflow.id,
    label: workflow.id === 'retry-repair' ? (lang === 'de' ? 'Lokaler n8n-Test' : 'Local n8n test') : workflow.id === 'hubspot' ? (lang === 'de' ? 'Testansicht · keine ausgeführte Aufgabe' : 'Test preview · no task executed')
    : workflow.status === 'Built and testable' ? (lang === 'de' ? 'Getestet' : 'Tested') : (lang === 'de' ? 'Testkonto' : 'Test account'),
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

export function selectedWorkflow(id: WorkflowCase['id'], lang: PageLanguage): SectionItem {
  const workflow = workflows.find(item => item.id === id)!;
  const item = workflowCard(workflow, lang);
  const de = lang === 'de';
  const descriptions: Partial<Record<WorkflowCase['id'], string>> = {
    'invoice-review': de ? 'n8n prüft die Testrechnung F-04. Die KI entwirft eine Rückfrage zur Abweichung.'
      : 'n8n checks test invoice F-04. AI drafts a question about the discrepancy.',
    'webhook-replay': de ? 'Zwei Testläufe, ein Eintrag über 12,50 €. Beim zweiten Versuch findet n8n die Bestellung wieder.'
      : 'Two test runs leave one 12.50 € entry. The second run finds the order already on file.',
    'e-invoice': de ? 'n8n liest Rechnungsnummer, Währung und Bruttobetrag aus dem UBL-XML. Die Formatprüfung erfolgt separat.'
      : 'n8n extracts the invoice number, currency and gross amount from UBL XML. Validation is a separate step.',
    'invoice-intake': de ? 'Zu R-02 findet n8n einen Eintrag im Register und meldet die mögliche Dublette.'
      : 'n8n finds a matching entry for R-02 in the register and flags a possible duplicate.',
    'invoice-mail': de ? 'Die Suche im Gmail-Testkonto findet genau die Nachricht mit dem vereinbarten Betreff.'
      : 'A search in the Gmail test account finds the message with the specified subject.',
    'receipt-journal': de ? 'Zwei getrennte Tests zeigen den Telegram-Eingang und eine Musterrechnung im Journal.'
      : 'Separate runs show the Telegram intake and a sample invoice in the journal.',
  };
  const preview = id === 'e-invoice'
    ? { src: '/workflow-evidence/n8n-xrechnung.webp' as const, width: 776, height: 327, alt: item.title! }
    : id === 'retry-repair' ? undefined : { ...canvasImages[id], alt: canvasLabels[id][lang] };
  return {
    ...item, preview, body: descriptions[id] ?? item.body, label: de ? 'Testdaten' : 'Test data',
    ...(id === 'invoice-review' && {
      previewArea: { x: 10, y: 138, width: 310 },
      previewResult: de ? '610 € vs. 595 € (+15 €), nicht gebucht' : '610 € vs 595 € (+15 €), not posted.',
    }),
  };
}

export function studioInvoiceCard(lang: PageLanguage): SectionItem {
  const item = mistralWorkflowCards(lang).find(card => card.id === 'delivery-note-ocr')!;
  const de = lang === 'de';
  return {
    ...item, id: 'studio', preview: mistralInvoiceCapture(lang),
    previewArea: { x: 310, y: 23, width: 339 },
    title: de ? 'Rechnungsnummer auslesen' : 'Read the invoice number',
    label: de ? 'Mistral Studio · manueller Test' : 'Mistral Studio · manual test',
    body: de ? 'Mistral Studio liest INV-2026-0142 im manuellen OCR-Test aus der Rechnung.'
      : 'Mistral Studio reads INV-2026-0142 from a sample invoice in a manual OCR test.',
    cover: { ...item.cover!, platformName: 'Mistral Studio', title: de ? ['Rechnung', 'auslesen.'] : ['Read', 'an invoice.'] },
    link: { label: de ? 'OCR-Ausgabe ansehen' : 'See the OCR output', href: item.link!.href + '#invoice-ocr' },
  };
}

export function homeWorkflowCards(lang: PageLanguage): readonly SectionItem[] {
  return [selectedWorkflow('invoice-review', lang), studioInvoiceCard(lang), selectedWorkflow('webhook-replay', lang)];
}

export function accountingCards(lang: PageLanguage): readonly SectionItem[] {
  return (['invoice-review', 'e-invoice', 'invoice-intake', 'invoice-mail', 'webhook-replay', 'receipt-journal'] as const)
    .map(id => selectedWorkflow(id, lang));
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
    de: 'n8n-Testworkflow mit Telegram-Eingang und separatem Testpfad zur Erfassung von Musterbelegen im Belegjournal.',
    en: 'n8n test workflow with Telegram intake and a separate test path for recording sample documents in the receipt journal.',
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
      evidenceKind: 'local-check',
      caption: de
        ? 'n8n 2.50.7 · Ablauf der Wiederholung'
        : 'n8n 2.50.7 · retry sequence',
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
  const image = { ...canvasImages[id], alt: canvasLabels[id][lang] };
  if (id === 'hubspot') return { image, caption };
  const parts = n8nNodeParts(id, lang);
  if (id === 'receipt-journal') {
    const chat = {
      src: '/workflow-evidence/captures/telegram-photos.jpg' as const,
      width: 656,
      height: 979,
      alt: de ? 'Telegram · Rechnung um 23:46 Uhr und Lieferschein um 23:48 Uhr'
        : 'Telegram · Invoice at 23:46 and delivery note at 23:48',
    };
    return {
      image, evidenceKind: 'n8n-editor', parts: [parts[0], chat], featuredPart: 2,
      caption: de ? 'Telegram Web · Fotos vom 7. Dezember 2026. Der n8n-Editor zeigt den separaten Journaltest.'
        : 'Telegram Web · Photos from 7 December 2026. The n8n editor shows the separate journal test.',
    };
  }
  return { image, caption, evidenceKind: 'n8n-editor', parts, featuredPart: 1 };
}

export const N8N_WORKFLOW_PAGES = workflows.flatMap((workflow) => {
  if (workflow.id === 'e-invoice') return [];
  const id = workflow.id;
  return (['de', 'en'] as const).map((lang) => {
    const de = lang === 'de';
    const copy = workflow[lang];
    const walkthrough = N8N_WALKTHROUGHS[id][lang];
    return workflowDetailPage(lang, {
      id,
      platform: workflow.platform ?? 'HubSpot',
      paths: N8N_WORKFLOW_PATHS[id],
      title: id === 'retry-repair'
        ? (de ? 'Doppelte Einträge bei Wiederholungen vermeiden' : 'Prevent duplicate orders on retry')
        : copy.title,
      summary: id === 'invoice-review'
        ? (de ? 'Testrechnung F-04 über 610 € statt 595 €. n8n meldet +15 € Differenz. Die KI entwirft eine Rückfrage. Es wurde nichts gebucht.'
          : 'Test invoice F-04 totals 610 € instead of 595 €. n8n flags a +15 € difference. AI drafts a question. No entry was posted.')
        : id === 'receipt-journal'
          ? (de ? 'Rechnung und Lieferschein im Telegram-Testchat. Im separaten Journaltest bleibt der Lieferschein ohne Betrag. Kein durchgängiger Telegram-Workflow geprüft.'
            : 'Two photos in the Telegram test chat. In the separate journal test, only the invoice shows an amount. No end-to-end Telegram workflow was tested.')
          : copy.result,
      status: id !== 'retry-repair' && id !== 'hubspot'
        ? (de ? 'Archivierter Testlauf' : 'Archived test run')
        : id === 'retry-repair' ? (de ? 'Lokaler n8n-Test' : 'Local n8n test') : (de ? 'Testansicht · keine ausgeführte Aufgabe' : 'Test preview · no task executed'),
      overview: overviewFor(id, lang),
      steps: walkthrough.steps,
      use: WORKFLOW_USE[id][lang],
      sections: [{
        ...workflowChecks(lang, walkthrough),
        captures: n8nCaptures(id, lang),
        ...(id !== 'retry-repair' && id !== 'hubspot' && {
          links: [{ label: de ? 'Zur Buchhaltung' : 'Back to accounting', href: PAGE_PAIRS.accounting[de ? 0 : 1] }],
        }),
        ...(id === 'retry-repair' && { links: [{
          label: de ? 'Aufträge mit n8n automatisieren' : 'How the receiver detects retries',
          href: de ? '/n8n-beratung-stuttgart/#n8n-reparatur-test' : '/en/process-automation/#n8n-repair-test',
        }] }),
      }],
    });
  });
});

function casesPage(lang: PageLanguage): PageDefinition {
  const de = lang === 'de';
  const index = de ? 0 : 1;
  const path = PAGE_PAIRS.cases[index];
  const title = de
    ? 'Workflows für Rechnungen, Belege und Aufträge'
    : 'Workflows for invoices, receipts and orders';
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
        ? 'Eine Rechnungsabweichung prüfen, einen Auftrag in Dolibarr erfassen und doppelte Einträge bei n8n-Wiederholungen vermeiden. Beispiele mit Originalaufnahmen.'
        : 'Check an invoice discrepancy, create an order in Dolibarr and avoid duplicate records on an n8n retry. Examples with original captures.',
      PAGE_PAIRS.cases,
    ),
    header: pageHeader(lang, PAGE_PAIRS.cases[1 - index], 'process-automation'),
    breadcrumbs: [
      { label: de ? 'Startseite' : 'Home', path: PAGE_PAIRS.home[index] },
      { label: 'Workflows', path },
    ],
    hero: {
      h1: 'Workflows',
      lead: de ? 'Workflows nach Plattform und Aufgabe' : 'Workflows by platform and task',

      secondaryCta: { label: de ? 'Buchhaltung automatisieren' : 'Accounting automation', href: PAGE_PAIRS.accounting[index] },
      sectionLinks: [
        { label: de ? 'Belege und Wiederholungen' : 'Documents and retries', href: '#cases' },
        { label: de ? 'Aufträge' : 'Orders', href: '#dolibarr' },
        { label: de ? 'Dokumente auslesen' : 'Read documents', href: '#mistral-workflows' },
      ],
    },
    sections: [
      {
        id: 'cases',
        heading: de ? 'Belege verarbeiten und Wiederholungen prüfen' : 'Process documents and check retries',
        intro: de ? 'Sechs archivierte Editor-Aufnahmen aus n8n Cloud. Der Reparaturtest und die Prüfung der Montagesets liefen auf einer lokalen n8n-Instanz.' : 'Six archived editor captures from n8n Cloud. The repair and assembly kit checks ran on a local n8n instance.',
        items: [
          kitCard(lang),
          ...workflows.filter((workflow) => workflow.platform === 'n8n').map((workflow) => workflow.id === 'retry-repair' ? { ...workflowCard(workflow, lang), preview: n8nCaptures('retry-repair', lang)[0], previewResult: de ? 'Lokaler Reparaturtest · n8n' : 'Local repair test · n8n' } : selectedWorkflow(workflow.id, lang)),
        ],
        layout: 'cards',
      },
      {
        id: 'workshop',
        heading: de ? 'Aufträge und Lagerbestand' : 'Orders and stock',
        items: [werk17Card(lang), bundleStockCard(lang)],
        layout: 'cards',
      },
      {
        id: 'service-reports',
        heading: de ? 'Arbeitsnachweise im Gebäudeservice' : 'Work reports in facility services',
        items: [workReportCard(lang)],
        layout: 'cards',
      },
      unloadingSection(lang),
      {
        id: 'property-management',
        heading: de ? 'Hausverwaltung' : 'Property management',
        items: [handoverCard(lang)],
        layout: 'cards',
      },
      {
        id: 'make-workflows',
        heading: de ? 'Aufträge und Nachweise in Make prüfen' : 'Check jobs and records in Make',
        items: makeWorkflowCards(lang),
        layout: 'cards',
      },
      {
        id: 'dolibarr',
        heading: de ? 'Auftragsbearbeitung im ERP' : 'ERP order processing',
        layout: 'cards',
        items: [dolibarrCard(lang), partialDeliveryCard(lang)],
      },
      {
        id: 'lexware-access',
        heading: de ? 'Zugriff auf Lexware Office prüfen' : 'Check access to Lexware Office',
        items: [lexwareCard(lang)],
        layout: 'cards',
      },
      {
        id: 'tryton-drafts',
        heading: de ? 'Aufträge und Wareneingang in Tryton' : 'Orders and goods receipt in Tryton',
        items: [trytonCard(lang), ...trytonOperationsCards(lang)],
        layout: 'cards',
      },
      {
        id: 'tryton-checks',
        heading: de ? 'Auftragsfreigabe und Einkaufsbedarf in Tryton' : 'Order approval and purchasing in Tryton',
        items: trytonCheckCards(lang),
        layout: 'cards',
      },
      {
        id: 'tryton-invoice-reversal',
        heading: de ? 'Eingangsrechnung in Tryton' : 'Supplier invoice in Tryton',
        items: [trytonInvoiceCard(lang)],
        layout: 'cards',
      },
      {
        id: 'wiso-manual',
        heading: de ? 'WISO MeinBüro · Buchungssätze' : 'WISO MeinBüro · ledger entries',
        items: [wisoCard(lang)],
        layout: 'cards',
      },
      {
        id: 'mistral-workflows',
        heading: de ? 'Dokumente in Mistral Studio auslesen' : 'Read documents in Mistral Studio',
        intro: de ? 'Zwei manuelle Studio-Tests. Keine API-Anbindung.' : 'Two manual Studio tests. No API connection.',
        items: mistralWorkflowCards(lang, true),
        layout: 'cards',
      },
      {
        id: POWER_AUTOMATE_SECTION,
        heading: de ? 'Archiv: Power-Automate-Designer' : 'Archive: Power Automate designer',
        intro: de
          ? 'Acht Designerübungen mit fiktiven Daten und simulierten Microsoft-Verbindungen. Keine getestete Live-Anbindung.'
          : 'Eight designer exercises with sample data and simulated Microsoft connectors. No live connection was tested.',
        items: powerAutomateCards(lang),
        layout: 'cards',
      },
    ],
    finalCta: {
      heading: de ? 'Welchen Workflow möchten Sie prüfen?' : 'Which workflow would you like to review?',
      body: de
        ? 'Beschreiben Sie Ihren Eingang, das beteiligte System und das Ergebnis, das Sie brauchen.'
        : 'Describe the input, the system involved and the result you need.',
      action: contactAction(lang, 'process-automation', de ? 'Eigenen Ablauf besprechen' : 'Discuss your workflow'),
    },
    footer: pageFooter(lang),
    schemaKinds: ['CollectionPage', 'BreadcrumbList'],
  };
}

export const CASES_DE = casesPage('de');
export const CASES_EN = casesPage('en');
