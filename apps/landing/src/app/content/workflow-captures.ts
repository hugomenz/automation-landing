import type { PageEvidence, PageLanguage } from './page.types';
import { WORKFLOW_CAPTURE_IMAGES as images } from './workflow-capture-images';

type CaptureId = keyof typeof images;
type Copy = readonly [german: string, english: string];
type Capture = readonly [image: CaptureId, title: Copy, caption: Copy];

const n8n = {
  'e-invoice': [
    ['xrechnung-fields', ['Ausgelesene Eingabefelder', 'Extracted input fields'], ['Lauf 16 übergibt die drei UBL-Felder an den Prüfzweig. Die Dokument- und Betragswährung lauten EUR.', 'Run 16 passes three UBL fields to the validation branch. Both currency fields are EUR.']],
    ['xrechnung-result', ['Erste n8n-Ausgabe', 'First n8n output'], ['Lauf 16 zeigt DEMO-AV-104 mit Bruttobetrag 595.00, Währung EUR und Lesestatus.', 'Run 16 shows DEMO-AV-104 with gross amount 595.00, currency EUR and read status.']],
    ['ubl-cloud', ['Gleiche Datei erneut gelesen', 'Same file read again'], ['Protokollauszug aus Lauf 52. Die drei Werte und der Lesestatus stimmen mit dem ersten Test überein.', 'Recorded output from run 52. The three fields and read status match the first run.']],
    ['ubl-validator', ['Ergebnistabelle · separate KoSIT-Prüfung', 'Summary table · separate KoSIT validation'], ['Dokumentiertes Prüfergebnis für dieselbe Musterdatei nach XRechnung 3.0.2.', 'Recorded XRechnung 3.0.2 validation outcome for the same sample file.']],
    ['xrechnung-error', ['Fehlerfall im XML-Zweig', 'XML branch on an unreadable file'], ['Lauf 15 gibt DATEI_NICHT_LESBAR mit einem Hinweis auf eine lesbare Kopie zurück.', 'Run 15 returns DATEI_NICHT_LESBAR and asks the reviewer for a readable copy.']],
  ],
  'invoice-mail': [
    ['gmail-execution', ['Ausführung 5', 'Execution 5'], ['Der grüne Zweig zeigt ein Element auf dem Weg zu „Testmail gefunden“.', 'The green path shows one item reaching the email-found branch.']],
    ['gmail-json', ['Ausgabe des letzten Knotens', 'Final node output'], ['Das Ergebnis enthält BK-20261206-01, TESTMAIL_GEFUNDEN und die Lauf-ID 5.', 'The result contains BK-20261206-01, TESTMAIL_GEFUNDEN and run ID 5.']],
    ['gmail-search', ['Konfiguration im Überblick · Gmail-Suche', 'Configuration summary · Gmail search'], ['Die Tabelle zeigt die Suche im Posteingang nach dem vereinbarten Testbetreff.', 'The table summarises the inbox search for the agreed test subject.']],
    ['gmail-rule', ['Konfiguration im Überblick · Betreff im IF-Knoten', 'Configuration summary · IF node subject check'], ['Der IF-Knoten prüft den Betreff Zeichen für Zeichen und beachtet die Groß- und Kleinschreibung.', 'The IF node checks the subject for an exact, case-sensitive match.']],
    ['gmail-fallback', ['Konfiguration im Überblick · Kein Treffer', 'Configuration summary · No match'], ['Für einen fehlenden Treffer ist TESTMAIL_FEHLT vorgesehen. Lauf 5 nahm diesen Zweig nicht.', 'The no-match branch is configured to return TESTMAIL_FEHLT. Run 5 did not take this branch.']],
  ],
  'invoice-intake': [
    ['intake-input', ['R-01 am Eingang', 'R-01 at intake'], ['Der strukturierte Beleg enthält Rechnungsnummer, Fälligkeit, Währung und Beträge in Cent.', 'The structured input contains the invoice number, due date, currency and amounts in cents.']],
    ['intake-due', ['R-01 in der Fristengruppe', 'R-01 in the due-date group'], ['n8n zeigt den Eintrag unter „Heute bis 7 Tage“.', 'n8n shows the record in the next-seven-days group.']],
    ['intake-duplicate', ['R-02 auf dem Dublettenzweig', 'R-02 on the duplicate path'], ['Die gespeicherte Ausgabe weist R-02 als möglichen Doppelbeleg aus.', 'The stored result flags R-02 as a possible duplicate.']],
    ['intake-match', ['Grund für den Treffer', 'Why the register matched'], ['Der Testbeleg und REG-DEMO-105 stimmen bei Gesellschaft, Lieferant und Rechnungsnummer überein.', 'The sample invoice and REG-DEMO-105 match on company, supplier and invoice number.']],
    ['intake-retry', ['Zwei Abrufverläufe im Test', 'Two simulated read outcomes'], ['R-06 bleibt offen. R-09 kommt nach dem zweiten simulierten Versuch in die Prüfung.', 'R-06 stays open. R-09 returns to review after the second simulated attempt.']],
  ],
  'invoice-review': [
    ['review-calculation', ['Rechenbeispiel · Ergebnistabelle', 'Calculation summary · table'], ['Die Regel berechnet die Abweichung von 1.500 Cent für F-04.', 'The rule calculates a difference of 1,500 cents for F-04.']],
    ['review-fields', ['Prüffelder von F-04', 'F-04 review fields'], ['Der n8n-Datensatz verbindet Beleg, Status und nächste Prüfung.', 'The n8n item keeps the document reference, state and next check together.']],
    ['review-draft', ['Text für die Rückfrage', 'Draft question text'], ['Der Entwurf übernimmt 1.500 Cent Abweichung und verlangt den Vergleich mit Original und Auftrag.', 'The draft uses the 1,500-cent difference and asks for a check against the original and the order.']],
    ['review-luna', ['Ausgabe mit KI-Entwurf', 'Output with the AI draft'], ['Die strukturierte Ausgabe enthält den Prüfstatus und den Text des Entwurfs.', 'The structured output contains both the review status and the draft text.']],
    ['review-incident', ['Quellenfehler im Vorfallprotokoll', 'Source failure in the incident record'], ['F-07 hält Referenz und nächsten Schritt für die Buchhaltung fest.', 'F-07 keeps the reference and the next step for accounting.']],
  ],
  'receipt-journal': [
    ['journal-invoice', ['Musterrechnung aus Lauf 50', 'Sample invoice from run 50'], ['Das private Testjournal zeigt für DEMO-AV-105 den Bruttobetrag 595,00 in der Rechnungswährung EUR.', 'The private test journal shows a gross amount of 595.00 in invoice currency EUR for DEMO-AV-105.']],
    ['journal-delivery', ['Lieferschein im Journal', 'Delivery note in the journal'], ['Beim Test LS-DEMO-27 trägt der Eintrag „Ohne Preisangabe“.', 'Test entry LS-DEMO-27 appears without an amount.']],
    ['telegram-run51', ['Lieferschein in Lauf 51', 'Delivery note in run 51'], ['Ein anderer Lauf zeigt die Übergabe des Lieferscheins an das Journal.', 'A separate run shows the delivery note reaching the journal.']],
    ['journal-recovery', ['Lokaler Fehler und erneuter Lauf', 'Local failure and replay'], ['Im Lauf mit Testadaptern war zuerst der Leser gestört. Der zweite Lauf füllte dieselbe Journalzeile.', 'With local test adapters, the first reader call failed. The second run recovered the same journal row.']],
    ['journal-ack', ['Eine Zeile nach der Wiederholung', 'One row after replay'], ['Der lokale Kontrolllauf für DEMO-AV-104 hinterließ eine Zeile mit 59.500 Cent.', 'The local DEMO-AV-104 check left one row containing 59,500 cents.']],
  ],
  'retry-repair': [
    ['o123-history', ['Ausführungsverlauf', 'Execution history'], ['Zwei erfolgreiche Ausführungen mit drei grünen Knoten im lokalen n8n-Labor.', 'Two successful runs with three green nodes in the local n8n lab.']],
    ['o123-editor', ['Workflow im Editor', 'Workflow in the editor'], ['Drei Knoten: manueller Start, Ereignisdaten und HTTP-Anfrage an den lokalen Empfänger.', 'Three nodes: manual start, event data and HTTP request to the local receiver.']],
    ['o123-settings', ['Retry On Fail', 'Retry On Fail'], ['Zwei Versuche und 250 ms Wartezeit sind konfiguriert.', 'Two attempts and a 250 ms wait are configured.']],
    ['o123-retry', ['Gleicher Schlüssel, vorhandene Lieferung', 'Same key, existing delivery'], ['Versuch 2 verwendet O-123 und erhält delivery_id 1 zurück.', 'Attempt 2 uses O-123 and returns delivery_id 1.']],
    ['o123-key', ['Stabile Ereignis-ID im Header', 'Stable event ID in the header'], ['Der HTTP-Header Idempotency-Key übernimmt die Ereignis-ID. Die Ausführungs-ID wird separat übertragen.', 'The Idempotency-Key header uses the event ID. The execution ID is sent separately.']],
    ['o123-replay', ['Wiederholung mit derselben Lieferung', 'Replay with the same delivery'], ['Der zweite Workflow-Lauf zeigt Versuch 3, dieselbe delivery_id 1 und already_delivered.', 'The second workflow run shows attempt 3, the same delivery_id 1 and already_delivered.']],
    ['retry-before', ['Drei Einträge vor der Änderung (Protokoll)', 'Three records before the change (test log)'], ['Historisches lokales Prüfprotokoll: drei HTTP-Versuche hinterließen drei Zeilen, davon zwei Duplikate.', 'Historical local test record: three HTTP attempts left three rows, including two duplicates.']],
    ['retry-rollback', ['Rückkehr zur vorherigen Version (Protokoll)', 'Restoring the previous version (test log)'], ['Das historische Prüfprotokoll dokumentiert die Rückkehr zur vorherigen Workflow-Version.', 'The historical test record documents restoring the earlier workflow version.']],
  ],
  'webhook-replay': [
    ['replay-empty', ['Tabelle vor dem ersten Lauf', 'Table before the first run'], ['Die Data Table zeigt vor Lauf 41 keine Zeilen.', 'The Data Table contains no rows before run 41.']],
    ['replay-first', ['Erste Zustellung', 'First delivery'], ['Lauf 41 verarbeitet drei Eingaben. Ein Element erreicht den Speicherknoten.', 'Run 41 handles three inputs. One item reaches storage.']],
    ['replay-upsert', ['Beleg aus dem Speicherknoten', 'Receipt from the storage node'], ['Die Ausgabe ordnet PED-017-CLOUD dem Beleg R-PED-017-CLOUD zu.', 'The output links PED-017-CLOUD to receipt R-PED-017-CLOUD.']],
    ['replay-second', ['Dieselben Eingaben erneut', 'Same inputs replayed'], ['Lauf 42 schickt dieselben drei Fälle erneut durch die Prüfung.', 'Run 42 checks the same three cases again.']],
    ['replay-readback', ['Tabelle nach Lauf 42', 'Table after run 42'], ['Die Rückleseprüfung zeigt genau eine Zeile mit demselben Beleg.', 'The readback shows one row with the same receipt.']],
  ],
  hubspot: [
    ['crm-contact', ['Fiktiver Kontakt im Testkonto', 'Fictitious contact in the test account'], ['HubSpot zeigt den fiktiven Kontakt Alex Demo im Testkonto.', 'HubSpot shows the fictitious contact Alex Demo in the test account.']],
    ['crm-setup', ['Aufnahme und Zuständigkeit', 'Enrolment and ownership'], ['Konfigurationsansicht des HubSpot-Entwurfs. Die Aufgabe geht an den Kontaktverantwortlichen.', 'Configuration view of the HubSpot draft. The review task is assigned to the contact owner.']],
    ['crm-preview', ['Aufgabenvorschau in HubSpot', 'Task preview in HubSpot'], ['Die Testansicht zeigt die erwartete Aufgabe als Vorschau.', 'The HubSpot Test view shows the predicted review task.']],
    ['crm-local', ['Sechs Fälle mit Testadapter', 'Six cases using the local adapter'], ['Ein getrennter lokaler Test führt die n8n-Knotenlogik für sechs Musterfälle aus.', 'A separate local test executes the n8n node logic for six sample events.']],
    ['crm-boundary', ['Schreibgrenze des lokalen Tests', 'Write boundary in the local test'], ['Der simulierte HubSpot-Adapter blieb deaktiviert. Der Test erfasste null externe Schreibvorgänge.', 'The HubSpot adapter stayed disabled in the local rehearsal. It recorded zero external writes.']],
  ],
} as const satisfies Record<string, readonly Capture[]>;

const mistral = {
  'ticket-triage': [
    [['Beispielticket am Eingang', 'Sample ticket at intake'], ['D-17 meldet drei fehlende Kartons.', 'D-17 reports three missing boxes.']],
    [['Zulässige Felder und Kategorien', 'Required fields and accepted categories'], ['Das Antwortschema verlangt Ticket-ID, Kategorie und Vorschlag.', 'The reply schema requires the ticket ID, category and suggested action.']],
    [['D-17 mit Kategorie und nächstem Schritt', 'D-17 with category and next action'], ['Der Lieferfall bleibt mit reviewRequired zur Prüfung offen.', 'The delivery case stays open with reviewRequired set.']],
    [['Abgewiesene fremde Ticket-ID', 'Mismatched ticket ID rejected'], ['D-18 passt nicht zum Eingang D-17. Der Ablauf meldet TRIAGE_NEEDS_REVIEW.', 'D-18 fails the identity check for D-17 and triggers TRIAGE_NEEDS_REVIEW.']],
    [['Abgewiesene Kategorie', 'Unsupported category rejected'], ['Der Wert other liegt außerhalb der vier zulässigen Kategorien.', 'The value other falls outside the four permitted categories.']],
  ],
  'delivery-note-ocr': [
    [['PDF in der OCR-Anfrage', 'PDF sent to the OCR adapter'], ['Die Anfrage übergibt die Musterdatei als PDF.', 'The request passes the sample as a PDF.']],
    [['Markdown-Seite im Parser-Test', 'Markdown page in the parser test'], ['Der Parser erhält Belegnummer und Menge als Textzeilen.', 'The parser receives the reference and quantity as text lines.']],
    [['Ausgabe zur Prüfung im Wareneingang', 'Fields returned for receiving inspection'], ['Die Seite und die geprüften Feldwerte bleiben in derselben Ausgabe.', 'The page number and extracted fields remain in the same result.']],
    [['Mengenangabe fehlt', 'Quantity missing from the text'], ['LS-017 bleibt verfügbar. Das Mengenfeld wird null.', 'LS-017 remains available. The quantity field becomes null.']],
    [['Leere OCR-Seite stoppt', 'Empty OCR response stops parsing'], ['Der Parser nimmt OCR_PAGE_EMPTY als Fehler auf.', 'An empty page list triggers OCR_PAGE_EMPTY.']],
  ],
  'field-audio': [
    [['Datei vor der Transkription', 'File prepared for transcription'], ['Die Testdatei wird als audio/wav eingelesen.', 'The sample is loaded as audio/wav.']],
    [['Anfrage mit Sprachhinweis', 'Request with German language hint'], ['Der Adapter erhält de als Sprachhinweis für Voxtral.', 'The adapter receives de as the language hint for Voxtral.']],
    [['Lokaler Text zur Prüfung', 'Local transcript for review'], ['Der Text enthält Tor und Aufgabe. Die Sichtprüfung ist gesetzt.', 'The text carries the gate and task, with review requested.']],
    [['Bereinigte Rand-Leerzeichen', 'Surrounding spaces removed'], ['Der lokale Ablauf entfernt Leerzeichen am Rand und behält die Wörter.', 'The local flow removes surrounding whitespace and keeps the words intact.']],
    [['Antwort ohne verwendbaren Text', 'Response without usable text'], ['Ein Leerzeichen löst TRANSCRIPT_EMPTY aus.', 'A single space triggers TRANSCRIPT_EMPTY.']],
  ],
  'knowledge-search': [
    [['Frage und Handbuchabschnitte', 'Query and handbook passages'], ['Der Test vergleicht die Paketfrage mit zwei Passagen.', 'The test compares the damaged-package question with two passages.']],
    [['Vorbereitete Vektoren', 'Prepared input vectors'], ['Die vorbereiteten Vektoren liegen in der Reihenfolge der Anfrage vor.', 'The prepared vectors follow the request order.']],
    [['Fundstelle und Zitat', 'Source section and quotation'], ['Abschnitt 4.2 empfiehlt, zuerst ein Foto anzufordern.', 'Section 4.2 says to request a photo first.']],
    [['Ergebnis unter der Schwelle', 'Result below the similarity threshold'], ['Bei zu geringer Ähnlichkeit bleibt match leer.', 'Low similarity leaves match empty.']],
    [['Unpassende Vektorlängen', 'Incompatible vector dimensions'], ['Unterschiedliche Dimensionen stoppen den Vergleich.', 'Different dimensions stop the comparison.']],
  ],
  'order-tool': [
    [['Freigegebene Auftragsnummer', 'Order ID authorised for lookup'], ['Der Versuch erlaubt genau den Musterauftrag SO-18.', 'The test authorises only sample order SO-18.']],
    [['Werkzeug und gültiges Argument', 'Tool and validated argument'], ['Der zugelassene Zugriff trägt read_only.', 'The permitted lookup is marked read_only.']],
    [['Packstatus des Musterauftrags', 'Sample order packing status'], ['Der Datensatz zeigt fünf gepackte von acht bestellten Kartons.', 'The record shows five boxes packed out of eight ordered.']],
    [['Abgewiesener Auftrag SO-19', 'Order SO-19 rejected'], ['Der Zugriff auf SO-19 endet mit ORDER_OUTSIDE_SCOPE.', 'The SO-19 attempt ends with ORDER_OUTSIDE_SCOPE.']],
    [['Abgewiesenes Schreibwerkzeug', 'Write tool rejected'], ['update_order endet mit TOOL_NOT_ALLOWED.', 'The update_order call ends with TOOL_NOT_ALLOWED.']],
  ],
  'batch-review': [
    [['Drei Ticket-IDs in einer Anfrage', 'Three ticket IDs in one request'], ['D-17, B-05 und T-09 behalten ihre Kennungen.', 'D-17, B-05 and T-09 keep their original identifiers.']],
    [['Annahmebeleg des Testadapters', 'Receipt returned by the sample adapter'], ['Der Testadapter gibt QUEUED und die Demo-Job-ID zurück.', 'The sample adapter returns QUEUED and the demo job ID.']],
    [['Vorhandene, fehlende und fehlerhafte Ausgabe', 'Returned, missing and failed results'], ['Die Prüfliste zeigt den Status aller drei erwarteten Fälle.', 'The review list shows one status for each of the three expected cases.']],
    [['Doppelte Ergebnis-ID', 'Duplicate result ID'], ['D-17 zweimal in der Ausgabe löst DUPLICATE_BATCH_ID aus.', 'Two output rows for D-17 trigger DUPLICATE_BATCH_ID.']],
    [['Unbekannte Ticket-ID', 'Unknown ticket ID'], ['Eine zusätzliche ID wird mit BATCH_ID_UNKNOWN abgewiesen.', 'An extra ID is rejected with BATCH_ID_UNKNOWN.']],
  ],
  'support-agent': [
    [['Lieferfrage an den Agenten', 'Delivery enquiry sent to the agent'], ['Die Anfrage nennt die Teilmenge und bittet um Prüfung des Lieferscheins.', 'The enquiry gives the partial quantity and asks about the delivery note.']],
    [['Abfragezweig für den Auftrag', 'Order lookup on the delivery route'], ['Der Lieferzweig ruft das freigegebene Lesewerkzeug für SO-18 auf.', 'The delivery path calls the permitted read tool for SO-18.']],
    [['Auftragsdaten für den Entwurf', 'Order facts supplied to the draft'], ['Der Entwurf bekommt den Packstatus aus dem Musterauftrag.', 'The draft receives the packing status from the sample order.']],
    [['Entwurf wartet auf Prüfung', 'Draft in human review'], ['Der Entwurf enthält die Mengenangabe. sent bleibt false.', 'The draft includes the quantity. sent stays false.']],
    [['Abrechnung bleibt ohne Abfrage', 'Billing case skips lookup'], ['Der Abrechnungsfall endet nach einer Anfrage mit draft=null.', 'The billing case ends after one adapter call with draft=null.']],
  ],
  'approval-workflow': [
    [['Gespeicherter Prüfantrag', 'Pending request stored in SQLite'], ['Die SQLite-Prüfung beginnt mit einem Antrag im Status pending.', 'The SQLite check starts with a pending request.']],
    [['Identischer Antrag nach Neustart', 'Same request after reopening'], ['Die eine gespeicherte Antrags-ID übersteht das erneute Öffnen.', 'The same stored request ID survives reopening.']],
    [['Gespeicherte Entscheidung', 'Decision persisted'], ['Die Entscheidung setzt denselben Antrag auf approved.', 'The decision sets the same request to approved.']],
    [['Wiederholte Entscheidung erkannt', 'Repeated approval detected'], ['Die zweite identische Entscheidung wird als Wiederholung erkannt.', 'The second identical decision is recognised as a replay.']],
    [['Zurückgelesener Verlauf', 'Event history read back from SQLite'], ['Die Tabelle liefert genau submitted und approved zurück.', 'The database returns exactly submitted and approved.']],
  ],
} as const satisfies Record<string, readonly (readonly [Copy, Copy])[]>;

const studioDelivery = ['studio-delivery', ['Lieferschein in Document AI', 'Delivery note in Document AI'], [
  'Mistral Studio zeigt den Musterbeleg und die erkannte Seite mit LS-017 und fünf Kartons.',
  'Mistral Studio shows the sample next to the recognised page, with LS-017 and five boxes.',
]] as const satisfies Capture;
const studioAudio = ['studio-voxtral', ['Transkription in Mistral Studio', 'Transcription in Mistral Studio'], [
  'Voxtral hat beide Sätze aus der synthetischen Datei field-memo.wav transkribiert.',
  'Voxtral transcribed both sentences from the synthetic recording field-memo.wav.',
]] as const satisfies Capture;
const studioInvoice = ['studio-invoice', ['Musterrechnung als JSON', 'Sample invoice as JSON'], [
  'Ausschnitt aus Mistral Studio. Das Feld invoice_number enthält INV-2026-0142.',
  'A detail from Mistral Studio. The invoice_number field contains INV-2026-0142.',
]] as const satisfies Capture;

function capture([asset, title, caption]: Capture, lang: PageLanguage): PageEvidence {
  const index = lang === 'de' ? 0 : 1;
  return { ...images[asset], title: title[index], alt: title[index], caption: caption[index] };
}

export function n8nCaptures(id: keyof typeof n8n, lang: PageLanguage): readonly PageEvidence[] {
  return n8n[id].map((image) => capture(image, lang));
}

export function mistralCaptures(id: keyof typeof mistral, lang: PageLanguage): readonly PageEvidence[] {
  const positions = [1, 2, 3, 4, 5] as const;
  const captures = positions.map((position) => capture([
    `mistral-${id}-${position}`, ...mistral[id][position - 1],
  ], lang));
  const [input, intermediate, output, alternate, last] = captures;
  const local = id === 'support-agent' || id === 'approval-workflow'
    ? [alternate, last, input, intermediate, output]
    : [output, alternate, input, intermediate, last];
  if (id === 'delivery-note-ocr') return [capture(studioDelivery, lang), ...local];
  if (id === 'field-audio') return [capture(studioAudio, lang), ...local];
  return local;
}

export function mistralInvoiceCapture(lang: PageLanguage): PageEvidence {
  return capture(studioInvoice, lang);
}


// Native-pixel crops from existing archived n8n editor captures, followed by
// unchanged original node-output captures. No generated workflow screenshots.
const nodeParts = {
  'e-invoice': ['n8n-xrechnung-nodes', 506, 105, 'Dateiformat und Verarbeitungszweige', 'File format and processing branches', 'xrechnung-fields'],
  'invoice-mail': ['n8n-gmail-nodes', 510, 185, 'Gmail-Suche und IF-Zweige', 'Gmail search and IF branches', 'gmail-json'],
  'invoice-intake': ['n8n-invoice-intake-nodes', 480, 255, 'Prüfzweige im Registerabgleich', 'Register matching branches', 'intake-duplicate'],
  'invoice-review': ['n8n-invoice-review-nodes', 332, 150, 'KI-Knoten und Prüfzweig', 'AI node and review branch', 'review-fields'],
  'receipt-journal': ['n8n-belegjournal-nodes', 505, 167, 'Auslesen und Journal-Übergabe', 'Extraction and journal handoff', 'telegram-run51'],
  'webhook-replay': ['n8n-replay-nodes', 462, 261, 'Prüfung und Speichern im grünen Lauf', 'Validation and storage in the green run', 'replay-upsert'],
} as const;

export function n8nNodeParts(id: keyof typeof nodeParts, lang: PageLanguage) {
  const [name, width, height, german, english, asset] = nodeParts[id];
  const output = n8nCaptures(id, lang).find(c => c.src.endsWith('/' + asset + '.webp'))!;
  return [{ src: `/workflow-evidence/${name}.png` as const, width, height, alt: lang === 'de' ? german : english }, output];
}
