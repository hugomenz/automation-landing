import proof from './mcp-proof.fixture.json';
import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from './page.helpers';
import type { ContentLink, PageDefinition, PageLanguage, PageSection } from './page.types';

const quickstart = 'https://github.com/hugomenz/automation-landing/blob/86b195f1c2582ec7a7a89014ad939134b5e83e8b/examples/mcp/README.md';

function sourceLink(label: string, anchor = ''): ContentLink {
  return { label, href: quickstart + anchor, lang: 'en', external: true };
}

function projectsPage(lang: PageLanguage): PageDefinition {
  const de = lang === 'de';
  const index = de ? 0 : 1;
  const path = PAGE_PAIRS.mcpProjects[index];
  const alternate = PAGE_PAIRS.mcpProjects[1 - index];
  const runbook = proof.runbooks.result;
  const { change, duplicate } = proof.csv.result;
  const [quantity] = change.fields;
  const sections: PageSection[] = [
    {
      id: 'runbook-search',
      heading: de ? 'Runbook Search für Arbeitsanweisungen' : 'Runbook Search for team procedures',
      navigationLabel: 'Runbook Search',
      intro: de
        ? 'Was soll der Support bei einem beschädigten Paket tun? Die Suche liefert die passende Stelle aus einem lokalen Markdown-Ordner.'
        : 'What should support do about a damaged parcel? Search the team’s Markdown procedures and get a passage you can check.',
      paragraphs: [de
        ? `Im Test verweist die Antwort auf returns.md, Zeilen ${runbook.startLine}–${runbook.endLine}. Dort steht, dass der Support um ein Foto bitten soll. Der Client liest die Datei über MCP und prüft das Zitat. Eine Suche ohne Treffer ergibt eine leere Liste.`
        : `In the test, lines ${runbook.startLine}–${runbook.endLine} of returns.md tell support to ask for a photo. The client reads the document as an MCP resource to verify the quote. A search with no match returns an empty list.`],
      codeExample: {
        label: de ? 'Suchanfrage und Fundstelle' : 'Search request and cited passage',
        code: JSON.stringify(proof.runbooks, null, 2),
      },
      links: [sourceLink(de ? 'Anleitung für Runbook Search (Englisch)' : 'Runbook Search setup', '#runbook-search')],
      layout: 'text',
    },
    {
      id: 'csv-reconcile',
      heading: de ? 'CSV Reconcile für zwei Datenexporte' : 'CSV Reconcile for two exports',
      navigationLabel: 'CSV Reconcile',
      intro: de
        ? 'Zwei Systeme melden unterschiedliche Bestände. Der Server vergleicht ausgewählte Spalten anhand der Artikelnummer.'
        : 'Two systems report different stock counts. Compare the selected columns by SKU before making corrections.',
      paragraphs: [de
        ? `Im Test sind für Artikel ${change.key} einmal ${quantity.left} und einmal ${quantity.right} Stück erfasst. Artikel ${duplicate.key} erscheint im ersten Export ${duplicate.leftCount}-mal und wird zur Prüfung markiert. Bei fehlerhaften CSV-Daten meldet der Server, was zu prüfen ist. Danach lässt sich der korrigierte Export vergleichen.`
        : `In the test, SKU ${change.key} has a quantity of ${quantity.left} in one export and ${quantity.right} in the other. SKU ${duplicate.key} appears twice in the first export and is flagged for review. The server reports malformed CSV so you can correct it and repeat the comparison.`],
      codeExample: {
        label: de ? 'Vergleichsergebnis und CSV-Fehler' : 'Comparison result and CSV error',
        code: JSON.stringify(proof.csv, null, 2),
      },
      links: [sourceLink(de ? 'Anleitung für CSV Reconcile (Englisch)' : 'CSV Reconcile setup', '#csv-reconcile')],
      layout: 'text',
    },
    {
      id: 'action-review',
      heading: de ? 'Action Review für Freigaben' : 'Action Review for human approval',
      navigationLabel: 'Action Review',
      intro: de
        ? 'Ein Agent legt eine geplante Aktion zur Prüfung vor. Eine Person erfasst die Freigabe oder Ablehnung über einen separaten Befehl.'
        : 'An agent submits a proposed action. A reviewer uses a separate command to approve or reject it.',
      paragraphs: [de
        ? 'Im Test liefert die wiederholte Einreichung dieselbe Vorgangs-ID. Nach der Freigabe liest der Client die Entscheidung samt Verlauf aus SQLite. Die Freigabe schließt die Prüfung ab. Die Ausführung der Aktion liegt außerhalb dieses Projekts.'
        : 'In the test, submitting the proposal again returns the original request ID. After approval, the client reads the decision and history from SQLite. The workflow ends with the recorded decision.'],
      codeExample: {
        label: de ? 'Antrag, Wiederholung und Freigabe' : 'Submission, retry and approval',
        code: JSON.stringify(proof.review, null, 2),
      },
      links: [sourceLink(de ? 'Anleitung für Action Review (Englisch)' : 'Action Review setup', '#action-review')],
      layout: 'text',
    },
  ];

  return {
    key: de ? 'mcp-projects-de' : 'mcp-projects-en',
    path,
    lang,
    locale: de ? 'de_DE' : 'en_GB',
    seo: pageSeo(
      lang,
      path,
      de ? 'Drei MCP-Projekte mit Quellcode | Hugo Martin' : 'Three MCP projects with source code | Hugo Martin',
      de
        ? 'Drei lokal getestete MCP-Server in TypeScript. Arbeitsanweisungen mit Fundstelle suchen, CSV-Exporte abgleichen und Freigaben dokumentieren.'
        : 'Three locally tested TypeScript MCP servers. Search runbooks with citations, reconcile CSV exports and record human approval decisions.',
      PAGE_PAIRS.mcpProjects,
    ),
    header: pageHeader(lang, alternate, 'process-automation'),
    breadcrumbs: [
      { label: de ? 'Startseite' : 'Home', path: PAGE_PAIRS.home[index] },
      { label: de ? 'Prozessautomatisierung' : 'Process automation', path: PAGE_PAIRS.automation[index] },
      { label: de ? 'Tests mit Beispieldaten' : 'Tests with sample data', path: PAGE_PAIRS.copilot[index] },
      { label: de ? 'MCP-Projekte' : 'MCP projects', path },
    ],
    hero: {
      h1: de ? 'Drei MCP-Projekte' : 'Three MCP projects',
      lead: de
        ? 'Arbeitsanweisungen finden, Exporte abgleichen und Freigaben festhalten. Alle drei Server sind lokal mit Beispieldaten getestet. Die Antworten stammen aus MCP-Aufrufen.'
        : 'Find a procedure, compare two exports and record an approval. Three locally runnable MCP servers with results from tests using synthetic data.',
      secondaryCta: sourceLink(de ? 'Quellcode und Schnellstart (Englisch)' : 'Source code and quickstart'),
    },
    sections,
    finalCta: {
      heading: de ? 'Welchen Schritt möchten Sie automatisieren?' : 'Which step would you like to automate?',
      body: de
        ? 'Nennen Sie die Datenquelle, das gewünschte Ergebnis und den Schritt, den eine Person prüfen soll.'
        : 'Tell me the data source, the result you need and the step a person should review.',
      action: contactAction(lang, 'process-automation'),
    },
    footer: pageFooter(lang),
    schemaKinds: ['CollectionPage', 'BreadcrumbList'],
  };
}

export const MCP_PROJECTS_DE = projectsPage('de');
export const MCP_PROJECTS_EN = projectsPage('en');
