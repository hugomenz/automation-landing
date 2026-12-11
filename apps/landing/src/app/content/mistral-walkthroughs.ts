
import proof from './mistral-proof.fixture.json';
import type { PageLanguage } from './page.types';
import type { WorkflowWalkthrough } from './workflow-walkthrough';

const ticket = proof['ticket-triage'].result;
const document = proof['delivery-note-ocr'].result;
const source = proof['knowledge-search'].result.match;
const order = proof['order-tool'].result.order;
const draft = proof['support-agent'].result.draft;
const history = proof['approval-workflow'].result.history.join(' → ');

const adapterRun = {
  de: 'Lokaler Test mit Beispieldaten und simulierter Modellantwort.',
  en: 'Local test with sample data and a simulated model response.',
} as const;

export const MISTRAL_WALKTHROUGHS = {
  'ticket-triage': {
    de: {
      steps: [
        ['Ticket und Schema übergeben', 'Das Beispielticket meldet fehlende Kartons. Structured Outputs erwartet eine Ticket-ID, eine Kategorie und einen kurzen nächsten Schritt.'],
        ['Antwort abgleichen', 'Der Anwendungscode prüft die Kategorie, den nächsten Schritt und die Übereinstimmung mit der ursprünglichen Ticket-ID.'],
        ['Zur Prüfung zuordnen', 'Bei gültiger Antwort gibt der Ablauf die Kategorie aus. Bei einer falschen ID stoppt er mit TRIAGE_NEEDS_REVIEW.'],
      ],
      run: adapterRun.de,
      checks: [
        ['Fehlende Kartons', `Ticket ${ticket.ticketId} wurde als ${ticket.route} eingeordnet. Nächster Schritt im Ergebnis war „${ticket.nextStep}“.`],
        ['Fremde Ticket-ID', 'Eine Antwort für D-18 wurde bei der Prüfung von D-17 abgewiesen.'],
      ],
    },
    en: {
      steps: [
        ['Pass the ticket and schema', 'The sample ticket reports missing boxes. Structured Outputs expects a ticket ID, category and a short next step.'],
        ['Check the response', 'Application code checks the category, the next step and whether the returned ID matches the original ticket.'],
        ['Route for review', 'A valid response returns the category. A mismatched ID stops with TRIAGE_NEEDS_REVIEW.'],
      ],
      run: adapterRun.en,
      checks: [
        ['Missing boxes', `Ticket ${ticket.ticketId} was routed to ${ticket.route}. The next step was to check the delivery note.`],
        ['Unexpected ticket ID', 'A response for D-18 was rejected when checking D-17.'],
      ],
    },
  },
  'delivery-note-ocr': {
    de: {
      steps: [
        ['Lieferschein-PDF an OCR geben', 'Document AI liest das PDF und gibt den Text seitenweise zurück. In Studio sieht man die Vorlage und die erkannte Seite nebeneinander.'],
        ['Belegnummer und Menge übernehmen', 'Der lokale Parser liest die Zeilen „Lieferschein“ und „Kartons“ aus der Markdown-Antwort. Er übernimmt die Nummer und wandelt die Menge in eine Zahl um.'],
        ['Werte am Original prüfen', 'Fehlt die Menge, bleibt das Feld leer. Der Wareneingang kann Nummer und Kartons auf dem Originalbeleg prüfen.'],
      ],
      run: 'Document AI in Mistral Studio mit Muster-PDF · separater lokaler Parser-Test.',
      checks: [
        ['Muster in Studio', `Die erkannte Seite zeigt ${document.deliveryNote} und ${document.cartons} Kartons. Die Aufnahme unten zeigt Vorlage und OCR-Ausgabe.`],
        ['Menge fehlt im Text', 'Beim lokalen Test mit unvollständiger Markdown-Antwort war das Mengenfeld null.'],
      ],
    },
    en: {
      steps: [
        ['Send the delivery note to OCR', 'Document AI reads the PDF and returns text by page. Studio shows the sample next to the recognised content.'],
        ['Extract the reference and quantity', 'The local parser reads the delivery-note and carton lines from the Markdown response. It keeps the reference and turns the quantity into a number.'],
        ['Compare with the original', 'A missing carton count stays blank. The receiving team can check the reference and quantity on the original.'],
      ],
      run: 'Document AI in Mistral Studio with the sample PDF · separate local parser test.',
      checks: [
        ['Sample in Studio', `The OCR page shows ${document.deliveryNote} and ${document.cartons} boxes. The screenshot below shows the sample and the OCR output.`],
        ['Missing quantity', 'In the local test with an incomplete Markdown response, the quantity field was null.'],
      ],
    },
  },
  'field-audio': {
    de: {
      steps: [
        ['Synthetische Aufnahme übergeben', 'Die WAV-Datei enthält einen kurzen deutschen Hinweis zu einem fehlenden Etikett. Der lokale Aufruf übergibt die Audiodatei mit deutschem Sprachhinweis an Voxtral.'],
        ['Transkript übernehmen', 'Die Antwort liefert Text. Der Ablauf kürzt Rand-Leerzeichen und stoppt mit TRANSCRIPT_EMPTY, wenn kein Text übrig bleibt.'],
        ['Ort und Auftrag prüfen', 'Die Transkription geht zur Sichtprüfung. Das Serviceteam kann Tor und Aufgabe mit der Aufnahme abgleichen.'],
      ],
      run: 'Voxtral in Mistral Studio mit dem Labor-WAV · separater lokaler Test für leeren Text.',
      checks: [
        ['Transkript in Studio', '„Am Tor 3 fehlt das Etikett. Das Serviceteam soll ein neues Etikett anbringen.“'],
        ['Leere Modellantwort', 'Eine Antwort nur aus Leerzeichen löste im lokalen Test TRANSCRIPT_EMPTY aus.'],
      ],
    },
    en: {
      steps: [
        ['Pass the synthetic recording', 'The WAV file contains a short German note about a missing label. The local request sends the audio file to Voxtral with German as the language hint.'],
        ['Read the transcript', 'The response returns text. The workflow trims whitespace and stops with TRANSCRIPT_EMPTY if nothing remains.'],
        ['Check the location and task', 'The transcript goes to the service team so they can compare the gate and the task with the recording.'],
      ],
      run: 'Voxtral in Mistral Studio with the lab WAV · separate local check for empty text.',
      checks: [
        ['Transcript from Studio', '“Am Tor 3 fehlt das Etikett. Das Serviceteam soll ein neues Etikett anbringen.” The note asks the service team to replace the label at gate 3.'],
        ['Empty model response', 'A whitespace-only response triggered TRANSCRIPT_EMPTY in the local test.'],
      ],
    },
  },
  'knowledge-search': {
    de: {
      steps: [
        ['Frage und Handbuchabschnitte übergeben', 'Das Labor fragt nach einem beschädigten Paket. Der Embed-Aufruf ordnet der Frage und jedem Textabschnitt einen Vektor zu.'],
        ['Ähnlichsten Abschnitt suchen', 'Der Ablauf vergleicht den Fragevektor mit den Textvektoren. Im Lab gilt ein Ähnlichkeitswert von 0,6 als Mindestwert.'],
        ['Fundstelle ausgeben', 'Die Antwort übernimmt das Zitat direkt aus dem gespeicherten Abschnitt und gibt Datei und Abschnitt mit. Unterhalb des Grenzwerts bleibt die Fundstelle leer.'],
      ],
      run: 'Lokaler Test mit vorbereiteten Vektoren aus dem Beispielhandbuch.',
      checks: [
        ['Gefundener Abschnitt', `${source.file}, Abschnitt ${source.section}. „${source.quote}“`],
        ['Zu geringe Ähnlichkeit', 'Mit den Vektoren des Gegentests gab der Ablauf null als Fundstelle zurück.'],
      ],
    },
    en: {
      steps: [
        ['Pass a question and handbook passages', 'The lab asks about a damaged parcel. The embedding request associates a vector with the question and each passage.'],
        ['Find the closest passage', 'The workflow compares the question vector with the passage vectors. The lab uses a minimum similarity score of 0.6.'],
        ['Return the source', 'The response copies the exact quote from the stored passage and returns the file and section. Below the threshold there is no result.'],
      ],
      run: 'Local test with prepared vectors and a sample handbook.',
      checks: [
        ['Matching passage', `${source.file}, section ${source.section}. The quoted passage asks the reviewer to obtain a photo of the damaged parcel first.`],
        ['Similarity below the threshold', 'The low-similarity test returned null for the source.'],
      ],
    },
  },
  'order-tool': {
    de: {
      steps: [
        ['Auftragsabfrage vorbereiten', 'Die Modellanfrage enthält den freigegebenen Musterauftrag und das Lesewerkzeug lookup_demo_order.'],
        ['Werkzeugaufruf prüfen', 'Die Anwendung erwartet einen einzelnen Werkzeugaufruf mit der erlaubten Auftrags-ID. Ein anderer Aufruf wird vor dem Zugriff blockiert.'],
        ['Packstatus zurückgeben', 'Das Werkzeug liest den Testdatensatz und gibt gepackte und bestellte Menge zurück. Die Auftragsdaten bleiben im Lesemodus.'],
      ],
      run: adapterRun.de,
      checks: [
        ['Freigegebener Auftrag', `Für ${order.id} waren ${order.packed} von ${order.ordered} Kartons gepackt. Der Zugriff ist als read_only markiert.`],
        ['Andere Auftrags-ID', 'Die Probe mit SO-19 wurde mit ORDER_OUTSIDE_SCOPE gestoppt.'],
      ],
    },
    en: {
      steps: [
        ['Prepare the order lookup', 'The model request includes the authorised sample order and one read tool, lookup_demo_order.'],
        ['Validate the tool call', 'The application expects a single tool call with the permitted order ID. Other calls stop before any lookup.'],
        ['Return the packing status', 'The tool reads the sample record and returns packed and ordered quantities. The order data is read-only.'],
      ],
      run: adapterRun.en,
      checks: [
        ['Authorised order', `${order.id} had ${order.packed} of ${order.ordered} boxes packed. The lookup was marked read_only.`],
        ['Different order ID', 'The SO-19 test stopped with ORDER_OUTSIDE_SCOPE.'],
      ],
    },
  },
  'batch-review': {
    de: {
      steps: [
        ['Tickets mit Kennung einreichen', 'Jede Anfrage im Batch trägt die ursprüngliche Ticket-ID als custom_id. Der erste Schritt liefert die Job-ID und den Annahmestatus zurück.'],
        ['Ergebnisse mit Eingang abgleichen', 'Der Abgleich ordnet jede Antwort über ihre ID zu. Damit kann eine Zeile auch dann gefunden werden, wenn die Ergebnisse in anderer Reihenfolge eintreffen.'],
        ['Fehlende und fehlerhafte Fälle zeigen', 'Fehlende, fehlgeschlagene und ungeklärte Antworten erhalten einen eigenen Status. Eine doppelte Ergebnis-ID stoppt den Abgleich.'],
      ],
      run: 'Lokaler Test mit simulierter Batch-Annahme und vorbereiteten Ausgabezeilen.',
      checks: [
        ['Drei Ticket-IDs', 'D-17 war klassifiziert. Für B-05 fehlte die Ausgabe. T-09 war fehlgeschlagen.'],
        ['Doppelte Ausgabereihe', 'Eine wiederholte custom_id löste DUPLICATE_BATCH_ID aus.'],
      ],
    },
    en: {
      steps: [
        ['Submit tickets with IDs', 'Each batch request carries the original ticket ID as custom_id. The submission step returns the job ID and acceptance status.'],
        ['Match outputs to inputs', 'The reconciliation uses ticket IDs so each response can be matched even if it arrives in a different order.'],
        ['Show missing and failed cases', 'Missing, failed and invalid responses receive separate statuses. A duplicate output ID stops reconciliation.'],
      ],
      run: 'Local test with simulated batch acceptance and prepared output rows.',
      checks: [
        ['Three ticket IDs', 'D-17 was classified. B-05 had no result. T-09 failed.'],
        ['Duplicate output row', 'A repeated custom_id triggered DUPLICATE_BATCH_ID.'],
      ],
    },
  },
  'support-agent': {
    de: {
      steps: [
        ['Kategorie prüfen', 'Die Klassifikation prüft die Ticket-ID und unterscheidet Lieferung, Abrechnung und andere Anliegen. Nur Lieferfälle gehen zur Auftragsabfrage.'],
        ['Auftrag lesen', 'Der Lesezugriff prüft Werkzeug und Auftragsnummer. Für SO-18 erhält der Entwurf die gepackte und bestellte Menge aus dem Testdatensatz.'],
        ['Entwurf zur Freigabe vorlegen', 'Der Ablauf prüft den Antworttext und gibt ihn an den Support weiter. Der Support prüft Fakten und Versand. Andere Kategorien gehen direkt zur Sichtprüfung.'],
      ],
      run: adapterRun.de,
      checks: [
        ['Entwurf für SO-18', `„${draft}“ Die Ausgabe enthält sent=false.`],
        ['Ticket zur Abrechnung', 'Der lokale Gegentest endete mit needs_review, ohne Auftragsabfrage und ohne Antwortentwurf.'],
      ],
    },
    en: {
      steps: [
        ['Check the category', 'Triage validates the ticket ID and distinguishes delivery, billing and other issues. Only delivery cases proceed to the order lookup.'],
        ['Read the order', 'The lookup validates the tool and order ID. For SO-18, the draft receives packed and ordered quantities from the sample record.'],
        ['Hand off the draft', 'The workflow checks the response text and passes it to support. Support checks the facts and controls sending. Other categories go straight to human review.'],
      ],
      run: adapterRun.en,
      checks: [
        ['Draft for SO-18', `The German test output reads “${draft}” The result records sent=false.`],
        ['Billing ticket', 'The local billing test ended with needs_review, without an order lookup or a draft.'],
      ],
    },
  },
  'approval-workflow': {
    de: {
      steps: [
        ['Prüfantrag speichern', 'Der Fall D-17 beginnt als pending. Eine stabile Antragskennung verknüpft jede Wiederholung mit dem gespeicherten Prüfvorgang.'],
        ['Datenbank neu öffnen und wiederholen', 'Der Test schließt SQLite und öffnet dieselbe Datei erneut. Anschließend reicht er denselben Prüfantrag noch einmal ein.'],
        ['Freigabe einmal festhalten', 'Der Test gibt den Antrag frei und wiederholt die Entscheidung. Der Verlauf soll genau eine Freigabe enthalten.'],
      ],
      run: 'Lokaler Test mit SQLite. Die separate Vorlage für Mistral Studio wartet auf eine Freigabe und muss dort noch ausgeführt werden.',
      checks: [
        ['Nach dem Neustart', 'Die Antrags-ID blieb gleich. Die Anwendung erkannte den erneut eingereichten Antrag als Wiederholung.'],
        ['Nach der zweiten Entscheidung', `Der Vorgang war approved. Der gespeicherte Verlauf war ${history}.`],
      ],
    },
    en: {
      steps: [
        ['Store the review request', 'Case D-17 starts as pending. A stable request key associates each replay with the stored review.'],
        ['Reopen the database and replay', 'The test closes SQLite, reopens the same file and submits the same review request again.'],
        ['Record approval once', 'The test approves the request and repeats the decision. The history should contain exactly one approval.'],
      ],
      run: 'Local SQLite test. The separate Mistral Studio template waits for approval and is pending a managed run.',
      checks: [
        ['After reopening', 'The request ID stayed the same. The application recognised the resubmission as a replay.'],
        ['After the second decision', `The case was approved. Its stored history was ${history}.`],
      ],
    },
  },
} as const satisfies Record<keyof typeof proof, Record<PageLanguage, WorkflowWalkthrough>>;

export const MISTRAL_TEST_LINES = {
  'ticket-triage': 'L10-L14',
  'delivery-note-ocr': 'L16-L21',
  'field-audio': 'L23-L26',
  'knowledge-search': 'L28-L32',
  'order-tool': 'L34-L39',
  'batch-review': 'L41-L50',
  'support-agent': 'L52-L57',
  'approval-workflow': 'L59-L66',
} as const satisfies Record<keyof typeof proof, string>;
