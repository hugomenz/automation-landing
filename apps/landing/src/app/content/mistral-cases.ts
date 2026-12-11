import proof from './mistral-proof.fixture.json';
import { MISTRAL_TEST_LINES, MISTRAL_WALKTHROUGHS } from './mistral-walkthroughs';
import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from './page.helpers';
import { allWorkflowsLink, workflowDetailPage } from './workflow-detail';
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
      headline: 'Servicehandbuch mit Mistral Embed durchsuchen',
      stages: [
        ['Frage und Handbuchabschnitte'], ['Mistral Embed'], ['Ähnlichkeit berechnen'], ['Treffer gegen Schwelle prüfen'], ['Zitat und Fundstelle', 'Kein Treffer'],
      ],
      title: ['Anleitungen', 'mit Fundstelle.'],
      outcome: 'Die Frage zum beschädigten Paket führt zu Abschnitt 4.2 des Servicehandbuchs.',
      action: 'Suchtest öffnen',
    },
    en: {
      headline: 'Search a service handbook with Mistral Embed',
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
      headline: 'Auftragsstatus mit Function Calling abfragen',
      stages: [
        ['Musterauftrag SO-18'], ['Tool-Aufruf anfordern'], ['Werkzeug und Auftrags-ID prüfen'], ['Testdatensatz lesen', 'Fremde ID abweisen'], ['Packstatus anzeigen'],
      ],
      title: ['Auftragsstatus', 'gezielt abfragen.'],
      outcome: 'Die Abfrage zeigt fünf von acht gepackten Kartons für den Musterauftrag SO-18.',
      action: 'Tool-Test öffnen',
    },
    en: {
      headline: 'Look up an order with function calling',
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
      headline: 'Tickets mit der Mistral Batch API abgleichen',
      stages: [
        ['Drei Testtickets'], ['Batch mit Ticket-IDs einreichen'], ['Batch-Beleg zurückgeben'], ['Ergebnisse nach ID abgleichen'], ['Fertig', 'Fehlt', 'Fehlgeschlagen'],
      ],
      title: ['Tickets', 'im Stapel prüfen.'],
      outcome: 'Bei drei Testtickets erkennt die Auswertung je ein fertiges, fehlendes und fehlgeschlagenes Ergebnis.',
      action: 'Batch-Test öffnen',
    },
    en: {
      headline: 'Reconcile tickets with the Mistral Batch API',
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
      headline: 'Use an AI agent to draft support replies',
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
  return [`/faelle/mistral/${entry.deSlug}/`, `/en/cases/mistral/${entry.id}/`];
}

function mistralStatus(entry: MistralCase): string {
  return entry.id === 'delivery-note-ocr' || entry.id === 'field-audio'
    ? 'Test-account integration'
    : proof[entry.id].status;
}

export function mistralWorkflowCards(lang: PageLanguage, featured = false): readonly SectionItem[] {
  const featuredIds = ['delivery-note-ocr', 'support-agent', 'approval-workflow'] as const;
  const selection = featured ? featuredIds.map((id) => examples.find((entry) => entry.id === id)!) : examples;
  return selection.map((entry) => ({
    id: entry.id,
    title: entry[lang].headline,
    label: `${levels[entry.level][lang]} · ${mistralStatus(entry)}`,
    body: entry[lang].outcome,
    cover: {
      title: entry[lang].title,
      image: { src: `/case-evidence/mistral-${entry.id}.webp`, width: 540, height: 720 },
      platform,
    },
    link: { label: entry[lang].action, href: mistralPaths(entry)[lang === 'de' ? 0 : 1] },
  }));
}

function studioOcrEvidence(lang: PageLanguage): readonly PageSection[] {
  const de = lang === 'de';
  return [{
    id: 'invoice-ocr',
    heading: de ? 'Rechnungsnummer als JSON' : 'Invoice number as JSON',
    intro: de
      ? 'Aus der Musterrechnung von Mistral las Studio zusätzlich die Rechnungsnummer INV-2026-0142 als JSON-Feld.'
      : 'Studio also returned the invoice number INV-2026-0142 as a JSON field from Mistral’s sample invoice.',
    evidence: {
      src: '/workflow-evidence/mistral-studio-invoice.webp', width: 1260, height: 545,
      alt: de ? 'Mistral Studio zeigt Musterrechnung und JSON-Feld invoice_number mit INV-2026-0142.' : 'Mistral Studio shows the sample invoice and the invoice_number JSON field with INV-2026-0142.',
      caption: de ? 'Document AI in Mistral Studio. Links die Musterrechnung, rechts die JSON-Ausgabe.' : 'Document AI in Mistral Studio. The sample invoice is on the left and JSON output is on the right.',
    },
    layout: 'text',
  }];
}

function mistralDetail(entry: MistralCase, lang: PageLanguage): PageDefinition {
  const de = lang === 'de';
  const copy = entry[lang];
  const walkthrough = MISTRAL_WALKTHROUGHS[entry.id][lang];
  const result: PageSection = {
    ...workflowChecks(lang, walkthrough),
    codeExample: {
      label: de ? 'Lokale Testausgabe' : 'Local test output',
      code: JSON.stringify(proof[entry.id], null, 2),
    },
    links: [
      {
        label: de ? 'Prüfcode ansehen' : 'See the test assertions',
        href: `${repository}/blob/${sampleRevision}/examples/mistral/lab.test.mjs#${MISTRAL_TEST_LINES[entry.id]}`,
        external: true,
      },
      { label: de ? 'Test lokal wiederholen' : 'Repeat the test locally', href: codeUrl, external: true },
      { label: entry.feature, href: entry.source, external: true },
    ],
    ...(entry.id === 'delivery-note-ocr' && { evidence: {
      src: '/workflow-evidence/mistral-studio-delivery.webp', width: 1250, height: 420,
      alt: de ? 'Mistral Studio zeigt den Musterlieferschein links. Rechts stehen LS-017 und Kartons: 5 im OCR-Ergebnis.' : 'Mistral Studio shows the sample delivery note on the left. The OCR result on the right contains LS-017 and 5 boxes.',
      caption: de ? 'Document AI in Mistral Studio mit dem Lieferschein aus dem Labor.' : 'Document AI in Mistral Studio using the delivery note from the lab.',
    } }),
    ...(entry.id === 'field-audio' && { evidence: {
      src: '/workflow-evidence/mistral-studio-voxtral.webp', width: 1240, height: 380,
      alt: de ? 'Speech to Text in Mistral Studio zeigt zwei transkribierte Sätze aus field-memo.wav.' : 'Speech to Text in Mistral Studio shows two transcribed sentences from field-memo.wav.',
      caption: de ? 'Voxtral transkribierte die fünf Sekunden lange synthetische Aufnahme in Studio.' : 'Voxtral transcribed the five-second synthetic recording in Studio.',
    } }),
  };
  return workflowDetailPage(lang, {
    id: entry.id,
    platform: 'Mistral AI',
    paths: mistralPaths(entry),
    title: copy.headline,
    summary: copy.outcome,
    status: mistralStatus(entry),
    feature: entry.feature,
    steps: walkthrough.steps,
    overview: {
      stages: copy.stages,
      caption: de ? 'Workflow vom Eingang bis zur Ausgabe · Diagramm zum lokalen Quellcode' : 'Workflow from input to output · Diagram of the local source code',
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
  const heading = german ? 'Mistral AI Workflows und Agenten' : 'Mistral AI Workflows and Agents';
  const seo = pageSeo(
    lang,
    path,
    german ? 'Mistral AI für Workflows und KI-Agenten | Hugo Martin' : 'Mistral AI Workflows and Agents | Hugo Martin',
    german
      ? 'Acht Mistral-AI-Beispiele aus Stuttgart zu OCR, Voxtral, Wissenssuche, KI-Agenten und Workflow-Freigaben. Mit lokalen Tests und Quellcode.'
      : 'Eight Mistral AI workflow examples from Stuttgart covering OCR, Voxtral, knowledge search, agents and human approvals, with local tests and source code.',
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
      { label: 'Workflows', path: PAGE_PAIRS.cases[index] },
      { label: 'Mistral AI', path },
    ],
    hero: {
      h1: heading,
      lead: german
        ? 'Acht Beispiele für Texte, Dokumente, Audio und Agenten. Mit lokalen Tests sowie OCR- und Sprachaufnahmen aus Mistral Studio.'
        : 'Eight examples for text, documents, audio and agents, with local checks and captures of OCR and transcription in Mistral Studio.',
      secondaryCta: { label: german ? 'Quellcode und Testanleitung' : 'Source code and test guide', href: codeUrl, external: true },
    },
    sections: [
      {
        id: 'cases', heading: 'Mistral Workflows', items: mistralWorkflowCards(lang),
        links: [allWorkflowsLink(lang)], layout: 'cards',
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
        { question: 'Welche Tests kann ich sofort wiederholen?', answer: 'Alle acht lokalen Läufe lassen sich mit Beispieldaten wiederholen. Für Modellaufrufe und verwaltete Ausführungen braucht der Workspace die jeweilige API- oder Studio-Berechtigung.' },
      ] : [
        { question: 'Can Mistral and n8n work together?', answer: 'Yes. n8n can coordinate inputs and handoffs. Mistral can extract text, classify content or draft a response through its API. The workflow validates the result before passing it on.' },
        { question: 'What is the difference between an agent and a workflow?', answer: 'An agent selects tools within its permissions to complete a task. A workflow follows defined steps, rules and approvals. A workflow can call an agent as one of its steps.' },
        { question: 'Which tests can I repeat today?', answer: 'All eight local runs can be repeated with sample data. Model calls and managed executions require the corresponding API or Studio access in the workspace.' },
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
