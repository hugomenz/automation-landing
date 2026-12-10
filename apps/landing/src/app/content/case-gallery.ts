import { UBL_RESULT_IMAGE } from './e-invoice-case';
import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from './page.helpers';
import type { PageDefinition, PageImage, PageLanguage, PageSection, SectionItem } from './page.types';

interface CaseCopy {
  readonly title: string;
  readonly cover: readonly [string, string];
  readonly result: string;
  readonly action: string;
  readonly alt: string;
  readonly detail?: string;
  readonly caption?: string;
}

interface WorkflowCase {
  readonly id: string;
  readonly status: 'Built and testable' | 'Test-account integration';
  readonly coverImage: Omit<PageImage, 'alt'>;
  readonly image: Omit<PageImage, 'alt'>;
  readonly href?: readonly [string, string];
  readonly de: CaseCopy;
  readonly en: CaseCopy;
}

const workflows: readonly WorkflowCase[] = [
  {
    id: 'e-invoice',
    status: 'Built and testable',
    coverImage: { src: '/case-evidence/cover-xrechnung.webp', width: 540, height: 720 },
    image: UBL_RESULT_IMAGE,
    href: PAGE_PAIRS.eInvoice,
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
    id: 'invoice-intake',
    status: 'Built and testable',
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
    coverImage: { src: '/case-evidence/cover-invoice-reconciliation.webp', width: 540, height: 720 },
    image: { src: '/case-evidence/invoice-review.webp', width: 716, height: 180 },
    de: {
      title: 'Rechnung und Leistung abgleichen',
      cover: ['Rechnungen', 'abgleichen.'],
      result: 'Regeln vergleichen Beträge. Bei einer Abweichung formuliert GPT-6 Luna einen Entwurf für die Rückfrage.',
      action: 'Rechnungsprüfung ansehen',
      alt: 'n8n zeigt einen Rückfrageentwurf für den fiktiven Rechnungsfall F-04.',
      detail: 'Ein Workflow vergleicht Rechnungen, Aufträge und Leistungsnachweise. Fälle mit abweichenden Beträgen, Währungen oder fehlendem Nachweis gehen zur Klärung. In einem weiteren Workflow berechnen Standardknoten die Differenz für F-04, bevor GPT-6 Luna die Rückfrage entwirft. Ein eigener Teilworkflow hält Vorfälle und den nächsten Schritt fest.',
      caption: 'Entwurf zur Klärung des im Workflow berechneten Unterschieds.',
    },
    en: {
      title: 'Match invoices to work delivered',
      cover: ['Match invoices', 'to orders.'],
      result: 'Rules compare the amounts. When they differ, GPT-6 Luna drafts a question for the reviewer.',
      action: 'See the invoice review',
      alt: 'n8n shows a clarification draft for sample invoice case F-04.',
      detail: 'One workflow compares invoices, orders and delivery records. Amount or currency mismatches and missing evidence go to review. In a separate workflow, standard nodes calculate the difference for F-04 before GPT-6 Luna drafts a clarification. A subworkflow records incidents and the next step.',
      caption: 'The draft asks about the difference calculated by the workflow.',
    },
  },
  {
    id: 'invoice-mail',
    status: 'Test-account integration',
    coverImage: { src: '/case-evidence/cover-invoice-inbox.webp', width: 540, height: 720 },
    image: { src: '/case-evidence/invoice-mail.webp', width: 483, height: 69 },
    de: {
      title: 'Rechnungseingang im Postfach prüfen',
      cover: ['Rechnung', 'im Postfach.'],
      result: 'n8n findet eine Testmail anhand ihres Betreffs in einem verbundenen Gmail-Postfach.',
      action: 'Postfachtest ansehen',
      alt: 'Workflow Gmail-Testeingang in der n8n-Ordneransicht.',
      detail: 'Der Gmail-Knoten sucht nach einem exakt vereinbarten Testbetreff. In diesem Lauf findet er genau eine Testmail und gibt TESTMAIL_GEFUNDEN aus. Damit ist der Lesezugriff für den Test bestätigt. Die Zuordnung von Rechnungsanhängen ist ein eigener Arbeitsschritt.',
      caption: 'Der Gmail-Workflow in der Ordneransicht des Buchhaltungslabors.',
    },
    en: {
      title: 'Find a test email for invoice intake',
      cover: ['Invoice intake', 'in the test inbox.'],
      result: 'n8n finds a test email by subject in a connected Gmail inbox.',
      action: 'See the inbox test',
      alt: 'Gmail test intake workflow in the n8n folder view.',
      detail: 'The Gmail node searches for an exact test subject. In this run it finds one test email and reports TESTMAIL_GEFUNDEN. This confirms read access for the test. Routing invoice attachments is a separate step.',
      caption: 'The Gmail workflow in the accounting lab folder.',
    },
  },
  {
    id: 'receipt-journal',
    status: 'Test-account integration',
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
    coverImage: { src: '/case-evidence/cover-workflow-retry.webp', width: 540, height: 720 },
    image: { src: '/case-evidence/retry-repair.webp', width: 426, height: 298 },
    href: ['/n8n-beratung-stuttgart/#n8n-reparatur-test', '/en/process-automation/#n8n-repair-test'],
    de: {
      title: 'Doppelte Einträge bei Neuversuchen beheben',
      cover: ['n8n wiederholt.', 'Ein Eintrag.'],
      result: 'Nach der Korrektur ergeben drei HTTP-Versuche einen gespeicherten Eintrag.',
      action: 'Reparaturtest ansehen',
      alt: 'Prüfprotokoll der drei Versuche mit einem Eintrag nach der Korrektur.',
    },
    en: {
      title: 'Prevent retries from creating duplicates',
      cover: ['n8n retry', 'one record.'],
      result: 'After the fix, three HTTP attempts leave one stored record.',
      action: 'See the repair test',
      alt: 'Test summary showing three attempts and one record after the fix.',
    },
  },
  {
    id: 'webhook-replay',
    status: 'Built and testable',
    coverImage: { src: '/case-evidence/cover-order-replay.webp', width: 540, height: 720 },
    image: { src: '/case-evidence/replay-receipt.webp', width: 773, height: 182 },
    de: {
      title: 'Wiederholung und Fehlerprotokoll prüfen',
      cover: ['Bestellung', 'erneut zustellen.'],
      result: 'Zwei nacheinander gestartete Läufe derselben Testbestellung behalten einen Eintrag und denselben Beleg.',
      action: 'Tests zur Zuverlässigkeit ansehen',
      alt: 'n8n Data Table mit einem Eintrag und einem Beleg für die Testbestellung.',
      detail: 'Ein Versuch speichert eine Testbestellung in einer n8n Data Table. Der zweite Lauf erhält denselben Beleg. Weitere Läufe im Labor protokollieren einen Fehler über den Error Trigger, unterscheiden leere Ergebnisse von fehlenden Daten und erkennen doppelte Ausgaben selbst bei gleicher Gesamtzahl.',
      caption: 'Die Tabelle enthält nach beiden Läufen einen Eintrag.',
    },
    en: {
      title: 'Check replay and error logging',
      cover: ['Replay an order', 'keep the receipt.'],
      result: 'Two sequential runs of the same sample order keep one record and the same receipt.',
      action: 'See the reliability tests',
      alt: 'n8n Data Table with one record and one receipt for the sample order.',
      detail: 'One run stores a sample order in an n8n Data Table. The second run receives the same receipt. Separate lab runs log a failure with Error Trigger, distinguish empty results from missing data and detect duplicate outputs even when the overall count matches.',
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
  return {
    label: workflow.status,
    title: copy.title,
    body: copy.result,
    cover: { title: copy.cover, image: workflow.coverImage },
    link: {
      label: copy.action,
      href: workflow.href?.[index] ?? `${PAGE_PAIRS.cases[index]}#${workflow.id}`,
    },
  };
}

const featuredWorkflows = workflows.filter(({ id }) =>
  ['e-invoice', 'invoice-intake', 'receipt-journal'].includes(id),
);

export function featuredWorkflowCards(lang: PageLanguage): readonly SectionItem[] {
  return featuredWorkflows.map((workflow) => workflowCard(workflow, lang));
}

function casesPage(lang: PageLanguage): PageDefinition {
  const german = lang === 'de';
  const languageIndex = german ? 0 : 1;
  const path = PAGE_PAIRS.cases[languageIndex];
  const alternate = PAGE_PAIRS.cases[german ? 1 : 0];
  const entries = workflows.map((workflow) => ({
    ...workflow[lang],
    id: workflow.id,
    image: { ...workflow.image, alt: workflow[lang].alt },
  }));
  const detailSections: PageSection[] = entries.flatMap((entry) => entry.detail && entry.caption ? [{
    id: entry.id,
    heading: entry.title,
    navigationLabel: entry.action,
    paragraphs: [entry.detail],
    evidence: { ...entry.image, caption: entry.caption },
    links: [{ label: german ? 'Zur Workflow-Übersicht' : 'Back to the workflow gallery', href: '#cases' }],
    layout: 'text',
  }] : []);

  return {
    key: german ? 'cases-de' : 'cases-en',
    path,
    lang,
    locale: german ? 'de_DE' : 'en_GB',
    seo: pageSeo(
      lang,
      path,
      german ? 'Automatisierung im Test | n8n-Praxisfälle' : 'Automation in practice | n8n workflow cases',
      german
        ? 'Praxisfälle zu E-Rechnung, Buchhaltung, Belegfotos, Webhooks und CRM. Mit Testdaten, Ergebnissen und Screenshots.'
        : 'Workflow tests for e-invoicing, accounting, receipt photos, webhooks and CRM. See sample data, results and screenshots.',
      PAGE_PAIRS.cases,
    ),
    header: pageHeader(lang, alternate, 'process-automation'),
    breadcrumbs: [
      { label: german ? 'Startseite' : 'Home', path: PAGE_PAIRS.home[languageIndex] },
      { label: german ? 'Automatisierung' : 'Automation', path: PAGE_PAIRS.automation[languageIndex] },
      { label: german ? 'Getestete Workflows' : 'Tested workflows', path },
    ],
    hero: {
      h1: german ? 'Automatisierung im Test' : 'Automation in practice',
      lead: german
        ? 'E-Rechnungen lesen, Belege zur Prüfung vorlegen und doppelte Einträge erkennen. Die Fälle zeigen den getesteten Ablauf, die Ausgabe und den nächsten Prüfschritt.'
        : 'Read e-invoices, prepare documents for review and catch duplicate records. The cases show what went into each test, what came out and where someone needs to review it.',
      secondaryCta: {
        label: german ? 'Drei MCP-Projekte ansehen' : 'See three MCP projects',
        href: PAGE_PAIRS.mcpProjects[languageIndex],
      },
    },
    sections: [
      {
        id: 'cases',
        navigationLabel: german ? 'Workflow-Übersicht' : 'Workflow gallery',
        heading: german ? 'Buchhaltung, Zustellung und CRM' : 'Accounting, delivery and CRM',
        items: workflows.map((workflow) => workflowCard(workflow, lang)),
        layout: 'cards',
      },
      ...detailSections,
      {
        id: 'lab',
        heading: german ? 'Weitere Beispiele im Automation Lab' : 'More examples in the Automation Lab',
        paragraphs: [german
          ? 'Im Lab finden Sie weitere Demos zu CRM, Webhooks, Nachrichten und Abläufen mit manueller Freigabe. Die jeweiligen Seiten zeigen, welche Teile umgesetzt und welche simuliert sind.'
          : 'The lab contains further demos for CRM, webhooks, messaging and workflows with human approval. Each demo describes its implementation and which parts use simulated inputs.'],
        links: [{ label: german ? 'Automation Lab öffnen (Englisch)' : 'Open the Automation Lab', href: 'https://hugomenz.github.io/automation-portfolio/', external: true }],
        layout: 'text',
      },
    ],
    finalCta: {
      heading: german ? 'Welchen Ablauf möchten Sie prüfen?' : 'Which workflow would you like to review?',
      body: german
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
