import proof from './mistral-proof.fixture.json';
import { MISTRAL_TEST_LINES, MISTRAL_WALKTHROUGHS } from './mistral-walkthroughs';
import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from './page.helpers';
import { allWorkflowsLink, workflowDetailPage } from './workflow-detail';
import { mistralCaptures, mistralInvoiceCapture } from './workflow-captures';
import { WORKFLOW_USE } from './workflow-use';
import { workflowChecks } from './workflow-walkthrough';
import type { PageDefinition, PageLanguage, PagePath, PageSection, SectionItem } from './page.types';

type Scenario = keyof typeof proof;

interface Copy {
  readonly title: readonly [string, string];
  readonly headline: string;
  readonly stages: readonly (readonly string[])[];
  readonly outcome: string;
  readonly action: string;
}

interface MistralCase {
  readonly id: Scenario;
  readonly deSlug: string;
  readonly level: 'basic' | 'intermediate' | 'advanced';
  readonly feature: string;
  readonly source: string;
  readonly de: Copy;
  readonly en: Copy;
}

const examples: readonly MistralCase[] = [
  {
    id: 'ticket-triage', deSlug: 'ticket-vorsortieren', level: 'basic', feature: 'Structured Outputs',
    source: 'https://docs.mistral.ai/inference/conversations/structured-output',
    de: {
      headline: 'Supportanfragen mit JSON vorsortieren',
      stages: [
        ['Ticket D-17'], ['Mistral · JSON-Schema'], ['Ticket-ID und Kategorie prüfen'], ['Lieferprüfung', 'Fehler zur Prüfung'],
      ],
      title: ['Anfragen', 'vorsortieren.'],
      outcome: 'Der Test ordnet eine Meldung über fehlende Kartons der Lieferprüfung zu.',
      action: 'Ticket-Test öffnen',
    },
    en: {
      headline: 'Triage support tickets with JSON',
      stages: [
        ['Ticket D-17'], ['Mistral · JSON schema'], ['Check ticket ID and category'], ['Delivery review', 'Flag a validation error'],
      ],
      title: ['Route incoming', 'requests.'],
      outcome: 'The test marks a report about missing boxes for delivery review.',
      action: 'Open ticket test',
    },
  },
  {
    id: 'delivery-note-ocr', deSlug: 'lieferschein-ocr', level: 'basic', feature: 'Document AI OCR',
    source: 'https://docs.mistral.ai/studio/document-processing/basic-ocr',
    de: {
      headline: 'Lieferschein mit Mistral OCR auslesen',
      stages: [
        ['Lieferschein-PDF'], ['Document AI OCR'], ['Markdown lesen'], ['Belegnummer und Menge übernehmen'], ['Wareneingang prüft'],
      ],
      title: ['Lieferscheine', 'auslesen.'],
      outcome: 'Aus dem Musterbeleg übernimmt der Ablauf LS-017 und fünf Kartons zur Prüfung.',
      action: 'OCR-Test öffnen',
    },
    en: {
      headline: 'Read a delivery note with Mistral OCR',
      stages: [
        ['Delivery note PDF'], ['Document AI OCR'], ['Read Markdown'], ['Extract reference and quantity'], ['Receiving team reviews'],
      ],
      title: ['Read delivery', 'notes.'],
      outcome: 'The sample records delivery note LS-017 and five boxes for review.',
      action: 'Open OCR test',
    },
  },
  {
    id: 'field-audio', deSlug: 'sprachnotiz-voxtral', level: 'basic', feature: 'Voxtral',
    source: 'https://docs.mistral.ai/studio/audio/speech-to-text/transcribe-files',
    de: {
      headline: 'Sprachnotiz mit Voxtral transkribieren',
      stages: [
        ['Synthetische WAV-Datei'], ['Voxtral · Transkription'], ['Text prüfen'], ['Text vorlegen', 'Leeres Transkript melden'],
      ],
      title: ['Sprachnotizen', 'als Text.'],
      outcome: 'Eine deutsche Sprachnotiz über ein fehlendes Etikett liegt als Text zur Prüfung vor.',
      action: 'Audiotest öffnen',
    },
    en: {
      headline: 'Transcribe a service note with Voxtral',
      stages: [
        ['Synthetic WAV file'], ['Voxtral transcription'], ['Check the text'], ['Show transcript', 'Flag an empty transcript'],
      ],
      title: ['Turn field notes', 'into text.'],
      outcome: 'A German voice memo about a missing label becomes a transcript for review.',
      action: 'Open audio test',
    },
  },
  {
    id: 'knowledge-search', deSlug: 'wissenssuche', level: 'intermediate', feature: 'Mistral Embed',
    source: 'https://docs.mistral.ai/studio/search',
    de: {
      headline: 'Servicehandbuch nach Fundstellen durchsuchen',
      stages: [
        ['Frage und Handbuch'], ['Mistral Embed'], ['Ähnlichkeit berechnen'], ['Treffer gegen Schwelle prüfen'], ['Zitat und Fundstelle', 'Kein Treffer'],
      ],
      title: ['Anleitungen', 'mit Fundstelle.'],
      outcome: 'Die Frage zum beschädigten Paket führt zu Abschnitt 4.2 des Servicehandbuchs.',
      action: 'Suchtest öffnen',
    },
    en: {
      headline: 'Search a service handbook for sources',
      stages: [
        ['Question and handbook passages'], ['Mistral Embed'], ['Score similarity'], ['Check the score against the threshold'], ['Quote and section', 'No match'],
      ],
      title: ['Find a procedure', 'with a source.'],
      outcome: 'The damaged parcel question points to section 4.2 of the sample service handbook.',
      action: 'Open search test',
    },
  },
  {
    id: 'order-tool', deSlug: 'auftragsstatus', level: 'intermediate', feature: 'Function calling',
    source: 'https://docs.mistral.ai/inference/conversations/function-calling',
    de: {
      headline: 'Auftragsstatus für eine Abfrage bereitstellen',
      stages: [
        ['Musterauftrag SO-18'], ['Tool-Aufruf anfordern'], ['Werkzeug und Auftrags-ID prüfen'], ['Testdatensatz lesen', 'Fremde ID abweisen'], ['Packstatus anzeigen'],
      ],
      title: ['Auftragsstatus', 'gezielt abfragen.'],
      outcome: 'Die Abfrage zeigt fünf von acht gepackten Kartons für den Musterauftrag SO-18.',
      action: 'Tool-Test öffnen',
    },
    en: {
      headline: 'Prepare an order status lookup',
      stages: [
        ['Sample order SO-18'], ['Request a tool call'], ['Check tool and order ID'], ['Read sample record', 'Reject other order IDs'], ['Return packing status'],
      ],
      title: ['Look up', 'an order status.'],
      outcome: 'The lookup returns five of eight packed boxes for sample order SO-18.',
      action: 'Open tool test',
    },
  },
  {
    id: 'batch-review', deSlug: 'ticket-stapel', level: 'intermediate', feature: 'Batch API',
    source: 'https://docs.mistral.ai/inference/batch-processing',
    de: {
      headline: 'Ticket-Ergebnisse im Stapel abgleichen',
      stages: [
        ['Drei Testtickets'], ['Batch mit Ticket-IDs einreichen'], ['Batch-Beleg zurückgeben'], ['Ergebnisse nach ID abgleichen'], ['Fertig', 'Fehlt', 'Fehlgeschlagen'],
      ],
      title: ['Tickets', 'im Stapel prüfen.'],
      outcome: 'Bei drei Testtickets erkennt die Auswertung je ein fertiges, fehlendes und fehlgeschlagenes Ergebnis.',
      action: 'Batch-Test öffnen',
    },
    en: {
      headline: 'Reconcile ticket results in batches',
      stages: [
        ['Three sample tickets'], ['Submit batch with ticket IDs'], ['Return batch receipt'], ['Reconcile rows by ID'], ['Complete', 'Missing', 'Failed'],
      ],
      title: ['Review tickets', 'in batches.'],
      outcome: 'Three sample tickets produce one classified, one missing and one failed result.',
      action: 'Open batch test',
    },
  },
  {
    id: 'support-agent', deSlug: 'support-agent', level: 'advanced', feature: 'Agents',
    source: 'https://docs.mistral.ai/studio/agents',
    de: {
      headline: 'KI-Agent für Supportantworten vorbereiten',
      stages: [
        ['Supportticket'], ['Kategorie prüfen'], ['Lieferung: Auftragsdaten lesen', 'Andere Kategorie: direkt prüfen'], ['Antwortentwurf aus Auftragsdaten', 'Entwurf fehlt: manuell klären'], ['Support prüft'],
      ],
      title: ['Supportantwort', 'vorbereiten.'],
      outcome: 'Der Ablauf prüft den Musterauftrag und legt einen Antwortentwurf für den Support vor.',
      action: 'Agententest öffnen',
    },
    en: {
      headline: 'Prepare support reply drafts',
      stages: [
        ['Support ticket'], ['Check category'], ['Delivery: read order data', 'Other: send to review'], ['Draft from order data', 'No draft: hand off'], ['Support reviews'],
      ],
      title: ['Draft a reply', 'for support.'],
      outcome: 'The workflow checks the sample order and prepares a reply for a support reviewer.',
      action: 'Open agent test',
    },
  },
  {
    id: 'approval-workflow', deSlug: 'freigabe', level: 'advanced', feature: 'Mistral Workflows',
    source: 'https://docs.mistral.ai/studio/workflows',
    de: {
      headline: 'Manuelle Freigabe mit dauerhaftem Verlauf',
      stages: [
        ['Prüfantrag D-17'], ['SQLite · Antrag speichern'], ['Wiederholung nach Neustart'], ['Freigabe erfassen'], ['Einmaliger Verlaufseintrag'],
      ],
      title: ['Freigabe', 'festhalten.'],
      outcome: 'Nach dem Neustart bleibt derselbe Prüfvorgang erhalten. Die Freigabe steht einmal im Verlauf.',
      action: 'Freigabetest öffnen',
    },
    en: {
      headline: 'Keep a durable record of manual approval',
      stages: [
        ['Review request D-17'], ['SQLite · Store request'], ['Replay after restart'], ['Record approval'], ['Keep one approval event'],
      ],
      title: ['Record', 'an approval.'],
      outcome: 'The same review survives a restart. Approval appears once in its history.',
      action: 'Open approval test',
    },
  },
];

const levels = {
  basic: { de: 'Einstieg', en: 'Basic' },
  intermediate: { de: 'Mittel', en: 'Intermediate' },
  advanced: { de: 'Fortgeschritten', en: 'Advanced' },
};
const platform = { name: 'Mistral AI', src: '/workflow-logos/mistral.svg', width: 676, height: 450 } as const;
const repository = 'https://github.com/hugomenz/automation-landing';
const sampleRevision = '9503f584228a96944e74f97c41962559290ebc6a';
const codeUrl = `${repository}/tree/${sampleRevision}/examples/mistral`;

function mistralPaths(entry: MistralCase): readonly [PagePath, PagePath] {
  return [`/workflows/mistral/${entry.deSlug}/`, `/en/cases/mistral/${entry.id}/`];
}

function studioTest(entry: MistralCase): boolean {
  return entry.id === 'delivery-note-ocr' || entry.id === 'field-audio';
}

function mistralStatus(entry: MistralCase, lang: PageLanguage): string {
  const de = lang === 'de';
  return studioTest(entry)
    ? (de ? 'Studio · manueller Test, keine API' : 'Studio · manual test, no API')
    : entry.id === 'approval-workflow'
      ? (de ? 'In Vorbereitung · lokaler SQLite-Test' : 'In preparation · local SQLite test')
      : (de ? 'In Vorbereitung · simulierte Antworten' : 'In preparation · simulated responses');
}

export function mistralWorkflowCards(lang: PageLanguage, featured = false): readonly SectionItem[] {
  const selection = featured ? examples.filter(studioTest) : examples;
  const de = lang === 'de';
  return selection.map((entry) => ({
    id: entry.id,
    title: entry[lang].headline,
    label: mistralStatus(entry, lang),
    body: studioTest(entry) ? (de ? 'Manuell in Mistral Studio geprüft. Keine API-Verbindung.' : 'Manually checked in Mistral Studio. No API connection.')
      : (de ? 'Lokaler Logiktest. Eine Verbindung zu Mistral steht noch aus.' : 'Local logic test. A Mistral connection has not yet been tested.'),
    ...(studioTest(entry) && {
      preview: mistralCaptures(entry.id, lang)[0],
      previewResult: de ? 'Studio · manueller Test' : 'Studio · manual test',
      cover: {
        title: entry[lang].title,
        image: { src: `/case-evidence/mistral-${entry.id}.webp` as const, width: 540, height: 720 },
        platform,
      },
    }),
    link: { label: entry[lang].action, href: mistralPaths(entry)[de ? 0 : 1] },
  }));
}

function studioOcrEvidence(lang: PageLanguage): readonly PageSection[] {
  const de = lang === 'de';
  return [{
    id: 'invoice-ocr',
    heading: de ? 'Rechnungsnummer als JSON' : 'Invoice number as JSON',
    intro: de
      ? 'Im manuellen Test in Mistral Studio wurde INV-2026-0142 aus der Musterrechnung als JSON-Feld ausgelesen. Dafür wurde keine API angebunden.'
      : 'In a manual test, Mistral Studio extracted INV-2026-0142 from its sample invoice as a JSON field. No API was connected.',
    evidence: mistralInvoiceCapture(lang),
    layout: 'text',
  }];
}

function mistralDetail(entry: MistralCase, lang: PageLanguage): PageDefinition {
  const de = lang === 'de';
  const copy = entry[lang];
  const walkthrough = MISTRAL_WALKTHROUGHS[entry.id][lang];
  const result: PageSection = {
    ...workflowChecks(lang, walkthrough),
    captures: mistralCaptures(entry.id, lang).map((capture, index) => studioTest(entry) && index === 0 ? capture : {
      ...capture, caption: (de ? 'Lokaler Test · ' : 'Local test · ') + capture.caption,
    }),
    codeExample: {
      label: de ? 'Lokale Testausgabe' : 'Local test output',
      code: JSON.stringify(proof[entry.id], null, 2),
    },
    links: [
      ...(entry.id === 'field-audio' ? [{
        label: de ? 'Welche Angaben gehören in eine Servicemeldung?' : 'What should a service report contain?',
        href: de ? '/wissen/sprachnotizen-servicemeldungen/#fields' as const : '/en/insights/prepare-service-voice-notes/#fields' as const,
      }] : []),
      {
        label: de ? 'Prüfcode ansehen' : 'See the test assertions',
        href: `${repository}/blob/${sampleRevision}/examples/mistral/lab.test.mjs#${MISTRAL_TEST_LINES[entry.id]}`,
        external: true,
      },
      { label: de ? 'Test lokal wiederholen' : 'Repeat the test locally', href: codeUrl, external: true },
      {
        label: de ? 'Prüfdaten der Aufnahmen' : 'Data behind the captures',
        href: `${repository}/blob/main/examples/mistral/proof-captures.mjs`,
        external: true,
      },
      { label: entry.feature, href: entry.source, external: true },
    ],
  };
  return workflowDetailPage(lang, {
    id: entry.id,
    platform: 'Mistral AI',
    paths: mistralPaths(entry),
    title: copy.headline,
    summary: studioTest(entry) ? (de ? `Manueller Test in Mistral Studio, ohne API. ${copy.outcome}` : `Manual test in Mistral Studio, without an API. ${copy.outcome}`) : (de ? `Lokaler Logiktest ohne Mistral-Verbindung. ${copy.outcome}` : `Local logic test without a Mistral connection. ${copy.outcome}`),
    status: mistralStatus(entry, lang),
    feature: entry.feature,
    steps: walkthrough.steps,
    use: WORKFLOW_USE[entry.id][lang],
    overview: studioTest(entry) ? {
      image: mistralCaptures(entry.id, lang)[0],
      caption: de ? 'Originalaufnahme aus Mistral Studio · manuelle Eingabe und Ausgabe, kein API-Workflow' : 'Original Mistral Studio capture · manual input and output, not an API workflow',
    } : {
      stages: copy.stages, evidenceKind: 'local-check',
      caption: de ? 'Lokale Ablaufbeschreibung · keine Aufnahme eines Mistral-Workflows' : 'Local workflow description · not a Mistral workflow capture',
    },
    sections: [result, ...(entry.id === 'delivery-note-ocr' ? studioOcrEvidence(lang) : [])],
  });
}

export const MISTRAL_WORKFLOW_PAGES = examples.flatMap((entry) => [
  mistralDetail(entry, 'de'), mistralDetail(entry, 'en'),
]);

function mistralPage(lang: PageLanguage): PageDefinition {
  const german = lang === 'de';
  const index = german ? 0 : 1;
  const path = PAGE_PAIRS.mistralCases[index];
  const alternate = PAGE_PAIRS.mistralCases[1 - index];
  const heading = german ? 'Mistral Studio: OCR und Transkription' : 'Mistral Studio: OCR and transcription';
  const [delivery, audio] = mistralWorkflowCards(lang, true);
  const invoiceCapture = mistralInvoiceCapture(lang);
  const invoice: SectionItem = {
    id: 'studio-invoice',
    title: german ? 'Musterrechnung als JSON' : 'Sample invoice as JSON',
    label: german ? 'Studio · manueller UI-Test' : 'Studio · manual UI test',
    body: german ? 'Mistral Studio erkennt die Rechnungsnummer INV-2026-0142 und zeigt Felder als JSON. Manuelle Verarbeitung eines Musterbelegs; keine API-Verbindung.' : 'Mistral Studio reads invoice INV-2026-0142 and shows fields as JSON. Manual processing of a sample invoice; no API connection.',
    preview: invoiceCapture,
    previewArea: { x: 630, y: 0, width: 630 },
    previewResult: german ? 'INV-2026-0142 · JSON-Ausgabe' : 'INV-2026-0142 · JSON output',
    cover: { title: german ? ['Musterrechnung', 'auslesen.'] : ['Read a', 'sample invoice.'], image: { src: '/case-evidence/cover-document.webp', width: 448, height: 546 }, platform },
    link: { label: german ? 'OCR-Ausgabe ansehen' : 'See OCR output', href: delivery.link!.href + '#invoice-ocr' },
  };
  const deliveryCapture = mistralCaptures('delivery-note-ocr', lang)[0];
  const deliveryCard: SectionItem = {
    ...delivery,
    body: german ? 'LS-017 und fünf Kartons erkannt. Manueller Studio-Test mit einem Musterbeleg, keine API-Verbindung.' : 'Recognised LS-017 and five boxes. Manual Studio test using a sample document, no API connection.',
    preview: deliveryCapture,
    previewArea: { x: 642, y: 155, width: 650 },
    previewResult: german ? 'LS-017 · 5 Kartons' : 'LS-017 · 5 boxes',
    cover: delivery.cover,
  };
  const audioCapture = mistralCaptures('field-audio', lang)[0];
  const audioCard: SectionItem = {
    ...audio,
    body: german ? 'Voxtral transkribiert zwei Sätze der synthetischen Datei field-memo.wav. Manueller UI-Test, keine API-Verbindung.' : 'Voxtral transcribes two sentences from synthetic field-memo.wav. Manual UI test, no API connection.',
    preview: audioCapture,
    previewResult: german ? 'Zwei Sätze transkribiert' : 'Two sentences transcribed',
    cover: audio.cover,
  };
  const seo = pageSeo(
    lang,
    path,
    german ? 'Mistral Studio: OCR und Transkription | Hugo Martin' : 'Mistral Studio: OCR and transcription | Hugo Martin',
    german
      ? 'Musterrechnung und Lieferschein mit Mistral Studio per OCR auslesen sowie eine Sprachnotiz transkribieren. Manuelle UI-Tests mit Originalaufnahmen, keine API.'
      : 'Read sample invoices and delivery notes in Mistral Studio using OCR and transcribe a voice memo. Manual UI tests with original captures; no API.',
    PAGE_PAIRS.mistralCases,
  );
  const social = { imagePath: '/og-mistral.png', imageAlt: heading } as const;

  return {
    key: german ? 'mistral-cases-de' : 'mistral-cases-en',
    path,
    lang,
    locale: german ? 'de_DE' : 'en_GB',
    seo: { ...seo, openGraph: { ...seo.openGraph, ...social }, twitter: { ...seo.twitter, ...social } },
    header: pageHeader(lang, alternate, 'process-automation'),
    breadcrumbs: [
      { label: german ? 'Startseite' : 'Home', path: PAGE_PAIRS.home[index] },
      { label: german ? 'Praxisbeispiele' : 'Practical examples', path: PAGE_PAIRS.cases[index] },
      { label: 'Mistral AI', path },
    ],
    hero: {
      h1: german ? 'Dokumente mit KI vorbereiten und prüfen.' : 'Prepare and review documents with AI.',
      lead: german
        ? 'KI kann Dokumente vorsortieren und bearbeitbare Felder für die Prüfung vorbereiten. Hier sehen Sie manuelle Mistral-Studio-Tests; keine API-Verbindung und kein Produktiv-Agent.'
        : 'AI can prepare document fields for review. These are manual Mistral Studio tests, without an API connection or production agent.',
      secondaryCta: { label: german ? 'Originalaufnahmen ansehen' : 'See original captures', href: path + '#cases' },
    },
    sections: [
      {
        id: 'cases',
        heading: german ? 'Musterbelege in Mistral Studio auslesen' : 'Read sample documents in Mistral Studio',
        intro: german ? 'Originalaufnahmen der manuellen Eingabe und Ausgabe. Keine automatisierte API-Verarbeitung.' : 'Original captures of manual input and output. No automated API processing.',
        items: [invoice, deliveryCard, audioCard],
        initialItems: 2,
        links: [allWorkflowsLink(lang)], layout: 'cards',
      },
      {
        id: 'target-architecture',
        heading: german ? 'Zielarchitektur – nicht vollständig integriert' : 'Target architecture – not fully integrated',
        intro: german ? 'Erklärungsschema, keine Live-Ausführung. Ob API, feste Regeln oder MCP sinnvoll sind, hängt vom Projekt ab.' : 'Illustrative design, not a live run. The project determines whether an API, fixed rules or MCP is the right fit.',
        items: german ? [
          { title: 'Quelle', body: 'Eingang oder Anhang' },
          { title: 'Entscheidung', body: 'Vorsortierung und Entwurf' },
          { title: 'Freigabe', body: 'Prüfung durch das Team' },
          { title: 'Zielsystem', body: 'Geplanter, protokollierter Schreibzugriff nach Freigabe' },
        ] : [
          { title: 'Source', body: 'Incoming request or attachment' },
          { title: 'Decision', body: 'Triage and draft' },
          { title: 'Approval', body: 'Human review' },
          { title: 'Target system', body: 'Planned logged write access after approval' },
        ],
        ordered: true, layout: 'steps',
        columns: german ? [
          { heading: 'Wann MCP sinnvoll ist', points: ['Gezielter Zugriff auf definierte Werkzeuge.', 'Wenn API oder n8n-Regeln ausreichen, bleibt die einfachere Lösung.'] },
          { heading: 'Prompt Injection & Kontrolle', points: ['Fremde E-Mails und PDF-Texte als Daten behandeln, nicht als Anweisungen.', 'Lese- und Schreibrechte trennen, Aktionen protokollieren und kritische Schritte vorab freigeben. Maßnahmen im Projekt testen.'] },
        ] : [
          { heading: 'When MCP is useful', points: ['Targeted access to defined tools.', 'If an API or n8n rule is sufficient, keep the simpler option.'] },
          { heading: 'Prompt injection and control', points: ['Treat external email and PDF text as data rather than instructions.', 'Separate read and write permissions, log actions and require approval before critical steps. Test safeguards for each project.'] },
        ],
        links: [{ label: german ? 'Lokale MCP-Tests ansehen' : 'See local MCP tests', href: PAGE_PAIRS.mcpProjects[index] }],
      },

      {
        id: 'platform',
        heading: german ? 'Mistral im Einsatz' : 'Where Mistral fits',
        paragraphs: german ? [
          'Vibe bietet einen Arbeitsbereich für Chat und Coding. Über die API kann eine Anwendung Modelle für Aufgaben wie Texterkennung oder Transkription aufrufen. Studio bietet Bausteine für Agenten, Workflows und deren Betrieb.',
          'Hugo Martin entwickelt und prüft Automatisierungen von Stuttgart aus. Ein möglicher Pilot beginnt mit einem abgegrenzten Eingang, einem Beispieldatensatz und einer klaren Entscheidung für die verantwortliche Person.',
        ] : [
          'Vibe is the chat and coding workspace. An application can call models through the API for tasks such as document recognition or transcription. Studio provides tools for building and running agents and workflows.',
          'Hugo Martin builds and tests automations from Stuttgart, Germany. A pilot can start with one input, a sample dataset and a clear decision for the person responsible.',
        ],
        links: [
          { label: german ? 'Mistral Studio: Funktionen und Zugang' : 'Mistral Studio features and access', href: 'https://docs.mistral.ai/studio', external: true },
          { label: german ? 'Tarife bei Mistral' : 'Mistral pricing', href: 'https://mistral.ai/pricing/', external: true },
        ],
        layout: 'text',
      },
    ],
    faq: {
      id: 'questions',
      heading: german ? 'Fragen zu Mistral und n8n' : 'Questions about Mistral and n8n',
      items: german ? [
        { question: 'Können Mistral und n8n zusammenarbeiten?', answer: 'Ja. n8n kann Eingänge und Übergaben steuern. Mistral kann über die API Text auslesen, klassifizieren oder eine Antwort vorbereiten. Der Ablauf prüft die Rückgabe, bevor etwas weitergegeben wird.' },
        { question: 'Was trennt einen Agenten von einem Workflow?', answer: 'Ein Agent wählt innerhalb seiner Berechtigungen Werkzeuge für eine Aufgabe. Ein Workflow folgt festgelegten Schritten, Regeln und Freigaben. Ein Workflow kann einen Agenten als eigenen Schritt aufrufen.' },
        { question: 'Welche Tests kann ich sofort wiederholen?', answer: 'Die manuellen Tests mit Musterrechnung, Lieferschein und Sprachnotiz können mit einem passenden Studio-Testkonto wiederholt werden. API-Verbindungen waren nicht Teil dieser Tests.' },
      ] : [
        { question: 'Can Mistral and n8n work together?', answer: 'Yes. n8n can coordinate inputs and handoffs. Mistral can extract text, classify content or draft a response through its API. The workflow validates the result before passing it on.' },
        { question: 'What is the difference between an agent and a workflow?', answer: 'An agent selects tools within its permissions to complete a task. A workflow follows defined steps, rules and approvals. A workflow can call an agent as one of its steps.' },
        { question: 'Which tests can I repeat today?', answer: 'The manual tests with the sample invoice, delivery note and voice memo can be repeated using an appropriate Studio test account. API connections were not part of these tests.' },
      ],
    },
    finalCta: {
      heading: german ? 'Welchen Ablauf möchten Sie prüfen?' : 'Which workflow would you like to review?',
      body: german
        ? 'Nennen Sie den Eingang, das gewünschte Ergebnis und den Schritt für die Freigabe.'
        : 'Tell me the input, the result you need and the step someone should approve.',
      action: contactAction(lang, 'process-automation'),
    },
    footer: pageFooter(lang),
    schemaKinds: ['CollectionPage', 'BreadcrumbList'],
  };
}

export const MISTRAL_CASES_DE = mistralPage('de');
export const MISTRAL_CASES_EN = mistralPage('en');
