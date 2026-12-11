import proof from './mistral-proof.fixture.json';
import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from './page.helpers';
import { allWorkflowsLink, workflowDetailPage } from './workflow-detail';
import type { PageDefinition, PageLanguage, PagePath, PageSection, SectionItem } from './page.types';

type Scenario = keyof typeof proof;

interface Copy {
  readonly title: readonly [string, string];
  readonly headline: string;
  readonly stages: readonly (readonly string[])[];
  readonly check: string;
  readonly outcome: string;
  readonly detail: string;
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
      check: 'D-17 landet bei der Lieferprüfung. Eine Antwort mit fremder Ticket-ID löst einen Prüffehler aus.',
      stages: [
        ['Ticket D-17'], ['Mistral · JSON-Schema'], ['Ticket-ID und Kategorie prüfen'], ['Lieferprüfung', 'Fehler zur Prüfung'],
      ],
      title: ['Anfragen', 'vorsortieren.'],
      outcome: 'Der Test ordnet eine Meldung über fehlende Kartons der Lieferprüfung zu.',
      detail: 'Ein JSON-Schema gibt die Vorgangsfelder vor. Der lokale Test prüft Ticket-ID und Kategorie. Bei einer falschen ID meldet der Ablauf, dass eine Person den Vorgang prüfen muss.',
      action: 'Ticket-Test öffnen',
    },
    en: {
      headline: 'Triage support tickets with JSON',
      check: 'D-17 routes to delivery review. A response with a different ticket ID raises a review error.',
      stages: [
        ['Ticket D-17'], ['Mistral · JSON schema'], ['Check ticket ID and category'], ['Delivery review', 'Flag a validation error'],
      ],
      title: ['Route incoming', 'requests.'],
      outcome: 'The test marks a report about missing boxes for delivery review.',
      detail: 'A JSON schema specifies the ticket fields. The local test checks the ticket ID and category. An ID mismatch raises a manual review error.',
      action: 'Open ticket test',
    },
  },
  {
    id: 'delivery-note-ocr', deSlug: 'lieferschein-ocr', level: 'basic', feature: 'Document AI OCR',
    source: 'https://docs.mistral.ai/studio/document-processing/basic-ocr',
    de: {
      headline: 'Lieferschein mit Mistral OCR auslesen',
      check: 'Studio las LS-017 und fünf Kartons aus dem Muster-PDF. Im lokalen Adaptertest bleibt die Menge leer, wenn sie im Text fehlt.',
      stages: [
        ['Lieferschein-PDF'], ['Document AI OCR'], ['Markdown lesen'], ['Belegnummer und Menge übernehmen'], ['Wareneingang prüft'],
      ],
      title: ['Lieferscheine', 'auslesen.'],
      outcome: 'Aus dem Musterbeleg übernimmt der Ablauf LS-017 und fünf Kartons zur Prüfung.',
      detail: 'Document AI stellt den Seitentext als Markdown bereit. Der Adaptertest liest daraus Belegnummer und Anzahl. Ein fehlender Wert bleibt leer, damit die Person am Wareneingang den Originalbeleg prüfen kann.',
      action: 'OCR-Test öffnen',
    },
    en: {
      headline: 'Read a delivery note with Mistral OCR',
      check: 'Studio read LS-017 and five boxes from the sample PDF. In the local adapter test, the quantity stays blank when missing from the text.',
      stages: [
        ['Delivery note PDF'], ['Document AI OCR'], ['Read Markdown'], ['Extract reference and quantity'], ['Receiving team reviews'],
      ],
      title: ['Read delivery', 'notes.'],
      outcome: 'The sample records delivery note LS-017 and five boxes for review.',
      detail: 'Document AI provides page text as Markdown. The adapter test extracts the note number and quantity from that response. Missing fields stay empty so the receiving team can check the original document.',
      action: 'Open OCR test',
    },
  },
  {
    id: 'field-audio', deSlug: 'sprachnotiz-voxtral', level: 'basic', feature: 'Voxtral',
    source: 'https://docs.mistral.ai/studio/audio/speech-to-text/transcribe-files',
    de: {
      headline: 'Sprachnotiz mit Voxtral transkribieren',
      check: 'Voxtral schrieb „Am Tor 3 fehlt das Etikett“. Der lokale Test weist ein leeres Transkript zurück.',
      stages: [
        ['Synthetische WAV-Datei'], ['Voxtral · Transkription'], ['Text prüfen'], ['Text vorlegen', 'Leeres Transkript melden'],
      ],
      title: ['Sprachnotizen', 'als Text.'],
      outcome: 'Eine deutsche Sprachnotiz über ein fehlendes Etikett liegt als Text zur Prüfung vor.',
      detail: 'Die WAV-Datei enthält eine synthetische Stimme. Der Adaptertest übernimmt das Transkript. Bleibt es leer, kann der Service die Aufnahme vor einem neuen Versuch prüfen.',
      action: 'Audiotest öffnen',
    },
    en: {
      headline: 'Transcribe a service note with Voxtral',
      check: 'Voxtral transcribed ‘Am Tor 3 fehlt das Etikett’. The local test rejects an empty transcript.',
      stages: [
        ['Synthetic WAV file'], ['Voxtral transcription'], ['Check the text'], ['Show transcript', 'Flag an empty transcript'],
      ],
      title: ['Turn field notes', 'into text.'],
      outcome: 'A German voice memo about a missing label becomes a transcript for review.',
      detail: 'The WAV file uses a synthetic voice. The adapter test accepts the transcript. If it comes back empty, the service team can check the recording before trying again.',
      action: 'Open audio test',
    },
  },
  {
    id: 'knowledge-search', deSlug: 'wissenssuche', level: 'intermediate', feature: 'Mistral Embed',
    source: 'https://docs.mistral.ai/studio/search',
    de: {
      headline: 'Servicehandbuch mit Mistral Embed durchsuchen',
      check: 'Der lokale Test liefert das wörtliche Zitat aus Abschnitt 4.2. Bei zu geringer Ähnlichkeit bleibt die Fundstelle leer.',
      stages: [
        ['Frage und Handbuchabschnitte'], ['Mistral Embed'], ['Ähnlichkeit berechnen'], ['Treffer gegen Schwelle prüfen'], ['Zitat und Fundstelle', 'Kein Treffer'],
      ],
      title: ['Anleitungen', 'mit Fundstelle.'],
      outcome: 'Die Frage zum beschädigten Paket führt zu Abschnitt 4.2 des Servicehandbuchs.',
      detail: 'Die Suche vergleicht Vektoren für Frage und Textabschnitte. Das Beispiel zeigt das wörtliche Zitat samt Fundstelle. Bei zu geringer Übereinstimmung bleibt das Ergebnis leer.',
      action: 'Suchtest öffnen',
    },
    en: {
      headline: 'Search a service handbook with Mistral Embed',
      check: 'The local test returns the exact quote from section 4.2. Below the threshold, it returns no source.',
      stages: [
        ['Question and handbook passages'], ['Mistral Embed'], ['Score similarity'], ['Check the score against the threshold'], ['Quote and section', 'No match'],
      ],
      title: ['Find a procedure', 'with a source.'],
      outcome: 'The damaged parcel question points to section 4.2 of the sample service handbook.',
      detail: 'The search compares vectors for the question and the passages. The example returns the exact quote and its source. If similarity is too low, it returns an empty result.',
      action: 'Open search test',
    },
  },
  {
    id: 'order-tool', deSlug: 'auftragsstatus', level: 'intermediate', feature: 'Function calling',
    source: 'https://docs.mistral.ai/inference/conversations/function-calling',
    de: {
      headline: 'Auftragsstatus mit Function Calling abfragen',
      check: 'SO-18 liefert fünf von acht gepackten Kartons. Die Probe mit SO-19 wird abgewiesen.',
      stages: [
        ['Musterauftrag SO-18'], ['Tool-Aufruf anfordern'], ['Werkzeug und Auftrags-ID prüfen'], ['Testdatensatz lesen', 'Fremde ID abweisen'], ['Packstatus anzeigen'],
      ],
      title: ['Auftragsstatus', 'gezielt abfragen.'],
      outcome: 'Die Abfrage zeigt fünf von acht gepackten Kartons für den Musterauftrag SO-18.',
      detail: 'Das Modell fordert ein Werkzeug an. Der Anwendungscode prüft Werkzeugname und Auftragsnummer, bevor er den Beispieldatensatz liest. Eine andere Nummer wird abgewiesen.',
      action: 'Tool-Test öffnen',
    },
    en: {
      headline: 'Look up an order with function calling',
      check: 'SO-18 returns five of eight packed boxes. The SO-19 check is rejected.',
      stages: [
        ['Sample order SO-18'], ['Request a tool call'], ['Check tool and order ID'], ['Read sample record', 'Reject other order IDs'], ['Return packing status'],
      ],
      title: ['Look up', 'an order status.'],
      outcome: 'The lookup returns five of eight packed boxes for sample order SO-18.',
      detail: 'The model requests a tool call. Application code checks the tool name and order ID before reading the sample record. Other orders are rejected.',
      action: 'Open tool test',
    },
  },
  {
    id: 'batch-review', deSlug: 'ticket-stapel', level: 'intermediate', feature: 'Batch API',
    source: 'https://docs.mistral.ai/inference/batch-processing',
    de: {
      headline: 'Tickets mit der Mistral Batch API abgleichen',
      check: 'Die Auswertung erkennt je ein fertiges, fehlendes und fehlgeschlagenes Ergebnis. Eine wiederholte Ausgabe-ID löst einen Fehler aus.',
      stages: [
        ['Drei Testtickets'], ['Batch mit Ticket-IDs einreichen'], ['Batch-Beleg zurückgeben'], ['Ergebnisse nach ID abgleichen'], ['Fertig', 'Fehlt', 'Fehlgeschlagen'],
      ],
      title: ['Tickets', 'im Stapel prüfen.'],
      outcome: 'Bei drei Testtickets erkennt die Auswertung je ein fertiges, fehlendes und fehlgeschlagenes Ergebnis.',
      detail: 'Die Batch API verarbeitet Anfragen im Hintergrund. Der lokale Test ordnet die zurückgegebenen Ergebnisse anhand der Ticket-ID zu. So kann das Team gezielt die betroffenen Fälle erneut prüfen.',
      action: 'Batch-Test öffnen',
    },
    en: {
      headline: 'Reconcile tickets with the Mistral Batch API',
      check: 'Reconciliation identifies one complete, one missing and one failed result. A repeated output ID raises an error.',
      stages: [
        ['Three sample tickets'], ['Submit batch with ticket IDs'], ['Return batch receipt'], ['Reconcile rows by ID'], ['Complete', 'Missing', 'Failed'],
      ],
      title: ['Review tickets', 'in batches.'],
      outcome: 'Three sample tickets produce one classified, one missing and one failed result.',
      detail: 'The Batch API processes requests in the background. The local test matches output rows by ticket ID so the team can review the affected items separately.',
      action: 'Open batch test',
    },
  },
  {
    id: 'support-agent', deSlug: 'support-agent', level: 'advanced', feature: 'Agents',
    source: 'https://docs.mistral.ai/studio/agents',
    de: {
      headline: 'KI-Agent für Supportantworten vorbereiten',
      check: 'Beim Musterauftrag SO-18 übernimmt der Entwurf fünf von acht gepackten Kartons. Beim Fall zur Abrechnung überspringt der Ablauf die Auftragsabfrage.',
      stages: [
        ['Supportticket'], ['Kategorie prüfen'], ['Lieferung: Auftragsdaten lesen', 'Andere Kategorie: direkt prüfen'], ['Antwortentwurf aus Auftragsdaten', 'Entwurf fehlt: manuell klären'], ['Support prüft'],
      ],
      title: ['Supportantwort', 'vorbereiten.'],
      outcome: 'Der Ablauf prüft den Musterauftrag und legt einen Antwortentwurf für den Support vor.',
      detail: 'Der lokale Agentenablauf kombiniert Klassifikation, einen Lesezugriff und einen Entwurf. Die Person im Support entscheidet über die Antwort. Eine Vorlage für den Agents SDK liegt im Quellcode.',
      action: 'Agententest öffnen',
    },
    en: {
      headline: 'Use an AI agent to draft support replies',
      check: 'For SO-18, the draft uses five of eight packed boxes. The billing test skips the order lookup.',
      stages: [
        ['Support ticket'], ['Check category'], ['Delivery: read order data', 'Other: send to review'], ['Draft from order data', 'No draft: hand off'], ['Support reviews'],
      ],
      title: ['Draft a reply', 'for support.'],
      outcome: 'The workflow checks the sample order and prepares a reply for a support reviewer.',
      detail: 'The local agent flow combines triage, a read-only lookup and a draft. The support reviewer controls the reply. The repository includes an Agents SDK template.',
      action: 'Open agent test',
    },
  },
  {
    id: 'approval-workflow', deSlug: 'freigabe', level: 'advanced', feature: 'Mistral Workflows',
    source: 'https://docs.mistral.ai/studio/workflows',
    de: {
      headline: 'Manuelle Freigabe mit dauerhaftem Verlauf',
      check: 'Nach dem Neustart öffnet sich derselbe Vorgang. Eine wiederholte Freigabeanforderung erzeugt keinen weiteren Verlaufseintrag.',
      stages: [
        ['Prüfantrag D-17'], ['SQLite · Antrag speichern'], ['Wiederholung nach Neustart'], ['Freigabe erfassen'], ['Einmaliger Verlaufseintrag'],
      ],
      title: ['Freigabe', 'festhalten.'],
      outcome: 'Nach dem Neustart bleibt derselbe Prüfvorgang erhalten. Die Freigabe steht einmal im Verlauf.',
      detail: 'Der lokale Lauf prüft Wiederholung und Freigabe in SQLite. Die separate Studio-Vorlage wartet bei einer Abweichung auf ein Freigabesignal. Die Ausführung in Studio steht noch aus.',
      action: 'Freigabetest öffnen',
    },
    en: {
      headline: 'Keep a durable record of manual approval',
      check: 'The same review opens after restart. A repeated approval creates no extra event.',
      stages: [
        ['Review request D-17'], ['SQLite · Store request'], ['Replay after restart'], ['Record approval'], ['Keep one approval event'],
      ],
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
    heading: de ? 'Zweiter OCR-Check: Rechnung als JSON' : 'Second OCR check: invoice as JSON',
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
  const result: PageSection = {
    id: 'result',
    heading: de ? 'Ergebnis und Checks' : 'Results and checks',
    intro: copy.check,
    paragraphs: [copy.detail],
    codeExample: {
      label: de ? 'Lokale Testausgabe' : 'Local test output',
      code: JSON.stringify(proof[entry.id], null, 2),
    },
    links: [
      { label: de ? 'Quellcode und Testanleitung' : 'Source code and test guide', href: codeUrl, external: true },
      { label: entry.feature, href: entry.source, external: true },
    ],
    layout: 'text',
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
