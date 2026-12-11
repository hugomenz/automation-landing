import proof from './mistral-proof.fixture.json';
import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from './page.helpers';
import type { PageDefinition, PageLanguage, PageSection, SectionItem } from './page.types';

type Scenario = keyof typeof proof;

interface Copy {
  readonly title: readonly [string, string];
  readonly outcome: string;
  readonly detail: string;
  readonly action: string;
}

interface MistralCase {
  readonly id: Scenario;
  readonly level: 'basic' | 'intermediate' | 'advanced';
  readonly feature: string;
  readonly source: string;
  readonly de: Copy;
  readonly en: Copy;
}

const examples: readonly MistralCase[] = [
  {
    id: 'ticket-triage', level: 'basic', feature: 'Structured Outputs',
    source: 'https://docs.mistral.ai/inference/conversations/structured-output',
    de: {
      title: ['Anfragen', 'vorsortieren.'],
      outcome: 'Der Test ordnet eine Meldung über fehlende Kartons der Lieferprüfung zu.',
      detail: 'Ein JSON-Schema gibt die Vorgangsfelder vor. Der lokale Test prüft Ticket-ID und Kategorie. Bei einer falschen ID meldet der Ablauf, dass eine Person den Vorgang prüfen muss.',
      action: 'Ticket-Test öffnen',
    },
    en: {
      title: ['Route incoming', 'requests.'],
      outcome: 'The test marks a report about missing boxes for delivery review.',
      detail: 'A JSON schema specifies the ticket fields. The local test checks the ticket ID and category. An ID mismatch raises a manual review error.',
      action: 'Open ticket test',
    },
  },
  {
    id: 'delivery-note-ocr', level: 'basic', feature: 'Document AI OCR',
    source: 'https://docs.mistral.ai/studio/document-processing/basic-ocr',
    de: {
      title: ['Lieferscheine', 'auslesen.'],
      outcome: 'Aus dem Musterbeleg übernimmt der Ablauf LS-017 und fünf Kartons zur Prüfung.',
      detail: 'Document AI stellt den Seitentext als Markdown bereit. Der Adaptertest liest daraus Belegnummer und Anzahl. Ein fehlender Wert bleibt leer, damit die Person am Wareneingang den Originalbeleg prüfen kann.',
      action: 'OCR-Test öffnen',
    },
    en: {
      title: ['Read delivery', 'notes.'],
      outcome: 'The sample records delivery note LS-017 and five boxes for review.',
      detail: 'Document AI provides page text as Markdown. The adapter test extracts the note number and quantity from that response. Missing fields stay empty so the receiving team can check the original document.',
      action: 'Open OCR test',
    },
  },
  {
    id: 'field-audio', level: 'basic', feature: 'Voxtral',
    source: 'https://docs.mistral.ai/studio/audio/speech-to-text/transcribe-files',
    de: {
      title: ['Sprachnotizen', 'als Text.'],
      outcome: 'Eine deutsche Sprachnotiz über ein fehlendes Etikett liegt als Text zur Prüfung vor.',
      detail: 'Die WAV-Datei enthält eine synthetische Stimme. Der Adaptertest übernimmt das Transkript. Bleibt es leer, kann der Service die Aufnahme vor einem neuen Versuch prüfen.',
      action: 'Audiotest öffnen',
    },
    en: {
      title: ['Turn field notes', 'into text.'],
      outcome: 'A German voice memo about a missing label becomes a transcript for review.',
      detail: 'The WAV file uses a synthetic voice. The adapter test accepts the transcript. If it comes back empty, the service team can check the recording before trying again.',
      action: 'Open audio test',
    },
  },
  {
    id: 'knowledge-search', level: 'intermediate', feature: 'Mistral Embed',
    source: 'https://docs.mistral.ai/studio/search',
    de: {
      title: ['Anleitungen', 'mit Fundstelle.'],
      outcome: 'Die Frage zum beschädigten Paket führt zu Abschnitt 4.2 des Servicehandbuchs.',
      detail: 'Die Suche vergleicht Vektoren für Frage und Textabschnitte. Das Beispiel zeigt das wörtliche Zitat samt Fundstelle. Bei zu geringer Übereinstimmung bleibt das Ergebnis leer.',
      action: 'Suchtest öffnen',
    },
    en: {
      title: ['Find a procedure', 'with a source.'],
      outcome: 'The damaged parcel question points to section 4.2 of the sample service handbook.',
      detail: 'The search compares vectors for the question and the passages. The example returns the exact quote and its source. If similarity is too low, it returns an empty result.',
      action: 'Open search test',
    },
  },
  {
    id: 'order-tool', level: 'intermediate', feature: 'Function calling',
    source: 'https://docs.mistral.ai/inference/conversations/function-calling',
    de: {
      title: ['Auftragsstatus', 'gezielt abfragen.'],
      outcome: 'Die Abfrage zeigt fünf von acht gepackten Kartons für den Musterauftrag SO-18.',
      detail: 'Das Modell fordert ein Werkzeug an. Der Anwendungscode prüft Werkzeugname und Auftragsnummer, bevor er den Beispieldatensatz liest. Eine andere Nummer wird abgewiesen.',
      action: 'Tool-Test öffnen',
    },
    en: {
      title: ['Look up', 'an order status.'],
      outcome: 'The lookup returns five of eight packed boxes for sample order SO-18.',
      detail: 'The model requests a tool call. Application code checks the tool name and order ID before reading the sample record. Other orders are rejected.',
      action: 'Open tool test',
    },
  },
  {
    id: 'batch-review', level: 'intermediate', feature: 'Batch API',
    source: 'https://docs.mistral.ai/inference/batch-processing',
    de: {
      title: ['Tickets', 'im Stapel prüfen.'],
      outcome: 'Bei drei Testtickets erkennt die Auswertung je ein fertiges, fehlendes und fehlgeschlagenes Ergebnis.',
      detail: 'Die Batch API verarbeitet Anfragen im Hintergrund. Der lokale Test ordnet die zurückgegebenen Ergebnisse anhand der Ticket-ID zu. So kann das Team gezielt die betroffenen Fälle erneut prüfen.',
      action: 'Batch-Test öffnen',
    },
    en: {
      title: ['Review tickets', 'in batches.'],
      outcome: 'Three sample tickets produce one classified, one missing and one failed result.',
      detail: 'The Batch API processes requests in the background. The local test matches output rows by ticket ID so the team can review the affected items separately.',
      action: 'Open batch test',
    },
  },
  {
    id: 'support-agent', level: 'advanced', feature: 'Agents',
    source: 'https://docs.mistral.ai/studio/agents',
    de: {
      title: ['Supportantwort', 'vorbereiten.'],
      outcome: 'Der Ablauf prüft den Musterauftrag und legt einen Antwortentwurf für den Support vor.',
      detail: 'Der lokale Agentenablauf kombiniert Klassifikation, einen Lesezugriff und einen Entwurf. Die Person im Support entscheidet über die Antwort. Eine Vorlage für den Agents SDK liegt im Quellcode.',
      action: 'Agententest öffnen',
    },
    en: {
      title: ['Draft a reply', 'for support.'],
      outcome: 'The workflow checks the sample order and prepares a reply for a support reviewer.',
      detail: 'The local agent flow combines triage, a read-only lookup and a draft. The support reviewer controls the reply. The repository includes an Agents SDK template.',
      action: 'Open agent test',
    },
  },
  {
    id: 'approval-workflow', level: 'advanced', feature: 'Mistral Workflows',
    source: 'https://docs.mistral.ai/studio/workflows',
    de: {
      title: ['Freigabe', 'festhalten.'],
      outcome: 'Nach dem Neustart bleibt derselbe Prüfvorgang erhalten. Die Freigabe steht einmal im Verlauf.',
      detail: 'Der lokale Lauf prüft Wiederholung und Freigabe in SQLite. Die separate Studio-Vorlage wartet bei einer Abweichung auf ein Freigabesignal. Die Ausführung in Studio steht noch aus.',
      action: 'Freigabetest öffnen',
    },
    en: {
      title: ['Record', 'an approval.'],
      outcome: 'The same review survives a restart. Approval appears once in its history.',
      detail: 'The local run checks replay and approval in SQLite. The separate Studio template waits for a decision signal when counts differ. The Studio execution is pending.',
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
const codeUrl = 'https://github.com/hugomenz/automation-landing/tree/9503f584228a96944e74f97c41962559290ebc6a/examples/mistral';

function mistralPage(lang: PageLanguage): PageDefinition {
  const german = lang === 'de';
  const index = german ? 0 : 1;
  const path = PAGE_PAIRS.mistralCases[index];
  const alternate = PAGE_PAIRS.mistralCases[1 - index];
  const heading = german ? 'Workflows mit Mistral AI' : 'Workflows with Mistral AI';
  const cards: SectionItem[] = examples.map((entry) => ({
    title: entry[lang].title.join(' '),
    label: `${levels[entry.level][lang]} · ${proof[entry.id].status}`,
    body: entry[lang].outcome,
    cover: {
      title: entry[lang].title,
      image: { src: `/case-evidence/mistral-${entry.id}.webp`, width: 540, height: 720 },
      platform,
    },
    link: { label: entry[lang].action, href: `${path}#${entry.id}` },
  }));
  const details: PageSection[] = examples.map((entry) => ({
    id: entry.id,
    heading: entry[lang].title.join(' ').replace(/\.$/, ''),
    navigationLabel: entry[lang].action,
    intro: entry[lang].outcome,
    paragraphs: [entry[lang].detail],
    ...(entry.id === 'delivery-note-ocr' && {
      callout: german
        ? 'Test-account integration. Im OCR-Playground hat Mistral die eigene Musterrechnung verarbeitet und die Rechnungsnummer INV-2026-0142 als JSON ausgegeben.'
        : 'Test-account integration. The OCR playground processed Mistral’s sample invoice and returned the invoice number INV-2026-0142 in JSON.',
    }),
    codeExample: {
      label: german ? 'Lokale Testausgabe' : 'Local test output',
      code: JSON.stringify(proof[entry.id], null, 2),
    },
    links: [
      { label: entry.feature, href: entry.source, external: true },
      { label: german ? 'Zu den acht Beispielen' : 'Back to the eight examples', href: '#cases' },
    ],
    layout: 'text',
  }));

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
      { label: german ? 'Praxisbeispiele' : 'Workflow examples', path: PAGE_PAIRS.cases[index] },
      { label: 'Mistral AI', path },
    ],
    hero: {
      h1: heading,
      lead: german
        ? 'Acht Beispiele für Texte, Dokumente, Audio und Agenten. Mit lokalen Testdaten und einem OCR-Test in Mistral Studio.'
        : 'Eight examples for text, documents, audio and agents, with local sample runs and an OCR test in Mistral Studio.',
      secondaryCta: { label: german ? 'Quellcode und Testanleitung' : 'Source code and test guide', href: codeUrl, external: true },
    },
    sections: [
      { id: 'cases', heading: german ? 'Acht Workflow-Beispiele' : 'Eight workflow examples', items: cards, layout: 'cards' },
      ...details,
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
