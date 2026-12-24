import type { PageLanguage } from './page.types';
import type { WorkflowUse } from './workflow-walkthrough';

export const WORKFLOW_USE = {
  'e-invoice': {
    de: {
      situation: 'Die Buchhaltung bekommt eine XRechnung als Datei. Der Workflow bereitet die drei Werte vor, die bei der Erfassung zuerst gebraucht werden. Für den Beleg DEMO-AV-104 lässt sich der Weg vom Upload bis zum Ausgabefeld verfolgen.',
      finalStep: ['Leseergebnis an die Buchhaltung geben', 'Die Ausgabe führt Rechnungsnummer, Betrag, Währung und Lesestatus zusammen. Bei einer kaputten XML-Datei bleibt der Vorgang beim Team. Für die XRechnung-Konformität wurde dieselbe Musterdatei separat mit KoSIT geprüft.'],
      integration: 'Beschreiben Sie das Eingangsformat, den heutigen Prüfschritt und das Zielsystem. Für die erste Einschätzung genügt ein fiktives Beispiel.',
    },
    en: {
      situation: 'Accounting receives an XRechnung file. This workflow prepares the three fields staff need first when entering it. Follow DEMO-AV-104 from upload to structured output.',
      finalStep: ['Hand the result to accounting', 'The output combines invoice number, amount, currency and read status. A malformed XML file stays with the team for follow-up. The same sample passed a separate KoSIT XRechnung validation.'],
      integration: 'Describe the input format, the current review step and the destination system. A sample with fictitious data is enough for the first discussion.',
    },
  },
  'invoice-mail': {
    de: {
      situation: 'Vor einer Anbindung an die Buchhaltung lässt sich der Zugriff auf ein freigegebenes Postfach gezielt prüfen. Dafür reicht eine bekannte Testmail. Der Lauf prüft, ob die Verbindung genau diesen Betreff findet.',
      finalStep: ['Fehlenden Treffer zuordnen', 'Bei TESTMAIL_FEHLT kann das Team zuerst Ordner und Betreff am Ursprung prüfen. Der Test endet mit einem Suchstatus. Die weitere Belegverarbeitung bekommt einen eigenen Eingang und eigene Prüfregeln.'],
      integration: 'Nennen Sie Postfachanbieter, Ablageordner und das Merkmal, das einen Beleg eindeutig macht. Ein fiktiver Betreff reicht für den ersten Test.',
    },
    en: {
      situation: 'Before connecting accounting, verify that the workflow can read the approved inbox. One known test email is enough to check whether the connection finds the exact subject.',
      finalStep: ['Investigate a missing match', 'TESTMAIL_FEHLT gives the team a clear starting point for checking the folder and original subject. The lookup ends with a search status. Document processing has its own intake and rules.'],
      integration: 'Tell me the mailbox provider, folder and the field that identifies a document. A fictitious subject is enough for the first test.',
    },
  },
  'invoice-intake': {
    de: {
      situation: 'Wenn Rechnungen aus mehreren Eingängen zusammenlaufen, braucht die Buchhaltung eine Arbeitsliste. Das Beispiel nimmt bereits erfasste Belegdaten und zeigt, welche Einträge dringend sind, zu einem Registertreffer passen oder Angaben vermissen lassen.',
      finalStep: ['Prüfliste mit Registerbezug nutzen', 'Für einen möglichen Doppelbeleg bleibt die gefundene Registerreferenz am Ergebnis. Das Team kann damit Original und Eingang nebeneinander prüfen. Offene Werte und Lesefehler behalten ihre eigenen Prüfschritte.'],
      integration: 'Für einen passenden Abgleich brauche ich die Felder Ihres Belegregisters und die Regeln für Fälligkeiten. Ein anonymisiertes Beispiel mit einem Registertreffer zeigt schnell, wie beide Seiten zusammenpassen.',
    },
    en: {
      situation: 'When invoices arrive from several sources, accounting needs a worklist. This example starts from structured invoice data and flags urgent items, possible register matches and records with missing values.',
      finalStep: ['Review the worklist with register references', 'A possible duplicate keeps the matched register reference in its output so the team can compare the original and the incoming invoice. Missing values and read failures keep their own review paths.'],
      integration: 'The first review needs the invoice register fields and your due-date rules. An anonymised example with one register match is enough to map the two sides.',
    },
  },
  'invoice-review': {
    de: {
      situation: 'Die Buchhaltung soll klären können, warum Rechnung und Auftrag voneinander abweichen. Sie bekommt dafür den berechneten Unterschied, die Belegreferenz und bei Bedarf einen Entwurf für die Rückfrage.',
      finalStep: ['Klärung mit Originalen übernehmen', 'Die Buchhaltung sieht Prüfstatus, Rechnung und Sollwert zusammen. Sie vergleicht den Entwurf mit Auftrag und Originalbeleg und entscheidet über die Rückfrage. Ein protokollierter Quellenfehler bleibt mit Referenz zur Nachverfolgung offen.'],
      integration: 'Für einen ersten Abgleich genügen eine Musterrechnung, der zugehörige Auftrag und ein Beispiel, das bei Ihnen zur Klärung geht.',
    },
    en: {
      situation: 'Accounting needs to know why an invoice differs from the purchase order. This workflow makes the calculated difference and document reference available, with a draft question for follow-up when useful.',
      finalStep: ['Resolve the discrepancy against the originals', 'Accounting sees the review status, invoice and expected amount together. A reviewer checks the draft against the order and original invoice and chooses whether to ask the supplier. A logged source failure remains traceable by its reference.'],
      integration: 'A sample invoice, its purchase order and one example you would escalate are enough for a first reconciliation review.',
    },
  },
  'receipt-journal': {
    de: {
      situation: 'Ein Team schickt Belegfotos über einen festgelegten Telegram-Eingang. Die erkannten Angaben sollen im Journal neben dem Original stehen, damit Rechnung und Lieferschein mit demselben Verfahren geprüft werden können.',
      finalStep: ['Eintrag in der Sichtprüfung öffnen', 'Der Test zeigt Belegnummer und Original im privaten Journal. Bei einer Rechnung kommt der gelesene Betrag hinzu. Der Lieferschein bleibt ohne Preisfeld und kann trotzdem geprüft werden. Der Journalstatus gibt dem Team die nächste Aufgabe.'],
      integration: 'Beschreiben Sie den vorgesehenen Eingang, die Dokumenttypen und die Pflichtfelder für Ihre Sichtprüfung. Eine fiktive Rechnung und ein Lieferschein zeigen die unterschiedlichen Felder.',
    },
    en: {
      situation: 'A team shares document photos through a designated Telegram intake. The goal is to show extracted fields next to the original in the journal so staff can review invoices and delivery notes in the same place.',
      finalStep: ['Open the journal item for review', 'The test shows the document number and original in the private journal. An invoice also shows the extracted amount. The delivery note can be reviewed with the price field empty. Its journal status tells the team what to check next.'],
      integration: 'Tell me the intended intake, document types and the fields reviewers need. One fictitious invoice and one delivery note illustrate the differences.',
    },
  },
  'retry-repair': {
    de: {
      situation: 'Ein empfangendes System kann einen Auftrag speichern und danach mit einem Fehler antworten. Beim nächsten Sendeversuch darf dabei keine zweite Buchung entstehen. Im Labor wird genau dieser Fall gezielt ausgelöst.',
      finalStep: ['Dauerhaft gespeicherten Zustand prüfen', 'Für die Abnahme zählt die Zeile im Zielsystem. Der Test spielt den Auftrag erneut ein und vergleicht die HTTP-Antworten mit SQLite. Erst diese Prüfung zeigt, ob die Reparatur eine einzige Buchung hinterlässt.'],
      integration: 'Bringen Sie ein Beispiel für den fehlerhaften Aufruf, die Kennung und den erwarteten Zustand im Zielsystem mit. Daraus lässt sich ein sicherer Wiederholungstest ableiten.',
    },
    en: {
      situation: 'A receiver can store an order and then return an error. When the sender tries again, the second request must leave one record for that order. The lab deliberately triggers this situation.',
      finalStep: ['Inspect the persisted state', 'Acceptance depends on the record in the destination. The test replays the order and compares the HTTP responses with SQLite. The table shows whether the repair leaves exactly one order record.'],
      integration: 'Bring an example of the failing request, its identifier and the expected state in the destination. Those are the inputs for a controlled replay test.',
    },
  },
  'webhook-replay': {
    de: {
      situation: 'Schnittstellen können eine Bestellung nach einem Timeout erneut zustellen. Das Beispiel prüft erst den Inhalt und ordnet jede gültige Wiederholung über die Auftrags-ID ihrem vorhandenen Beleg zu.',
      finalStep: ['Speicherung mit Wiederholung prüfen', 'Die Data Table beginnt leer. Nach der ersten Lieferung und dem erneuten Lauf wird die Tabelle für dieselbe Auftrags-ID kontrolliert. Fehlerhafte Eingaben behalten ihren Ablehnungsgrund und erscheinen nicht als Beleg.'],
      integration: 'Für einen Test brauche ich Ihre Auftragskennung, die Pflichtfelder und das Ziel für den Verarbeitungsbeleg. Wir können eine Wiederholung und zwei ungültige Fälle mit Beispieldaten nachstellen.',
    },
    en: {
      situation: 'An integration can deliver an order again after a timeout. This example validates the payload first and uses the order ID to tie a valid replay to an existing receipt.',
      finalStep: ['Check storage after a replay', 'The test table begins empty. After the first delivery and a second run, the same order ID is checked in the table. Invalid entries retain their rejection reasons and never become receipts.'],
      integration: 'For a first test, share the order ID format, required fields and receipt destination. A replay and two invalid inputs can be reproduced with sample data.',
    },
  },
  hubspot: {
    de: {
      situation: 'Ein neuer Kontakt soll zuerst einer Person zur Prüfung vorliegen. Die HubSpot-Testansicht zeigt die beabsichtigte Übergabe anhand eines fiktiven Leads.',
      finalStep: ['Entscheidung beim Lead-Verantwortlichen lassen', 'Die konfigurierte Aufgabe nennt den Prüfanlass. Der Mitarbeiter kann die CRM-Notiz lesen und über Antwort oder Deal entscheiden. Die getrennte n8n-Prüfung behandelt doppelte Ereignisse und CRM-Fehler mit Beispieldaten.'],
      integration: 'Nennen Sie den Aufnahmeanlass, die zuständige Rolle und die Informationen, die vor einer Antwort geprüft werden müssen.',
    },
    en: {
      situation: 'A new contact should reach an owner for review first. HubSpot’s test view shows the intended handoff using a fictitious lead.',
      finalStep: ['Let the contact owner decide', 'The configured task states the reason for review. The owner can read the CRM note and decide whether to reply or create a deal. A separate local n8n check covers repeated events and CRM failures using sample data.'],
      integration: 'Describe the enrolment event, the owner role and the information that person should check before replying.',
    },
  },
  'ticket-triage': {
    de: {
      situation: 'Im Support sollen Lieferfragen, Abrechnung und Technik schneller bei der richtigen Prüfstelle ankommen. Der Versuch nutzt das konkrete Beispiel D-17, in dem Kartons fehlen.',
      finalStep: ['Nächsten Schritt im Ticket prüfen', 'Das Team sieht Kategorie und Handlungsvorschlag zusammen mit der ursprünglichen Ticket-ID. Für D-17 lautet der Vorschlag „Lieferschein prüfen“. Ein unklarer oder widersprüchlicher Fall bleibt zur Sichtprüfung.'],
      integration: 'Für Ihren Test genügen einige anonymisierte Tickets und die Kategorien, nach denen Ihr Team heute verteilt.',
    },
    en: {
      situation: 'Support needs to route delivery, billing and technical issues to the right reviewer. The example uses D-17, a ticket about missing boxes.',
      finalStep: ['Review the suggested next action', 'The team sees the category and suggested action beside the original ticket ID. For D-17, it is to check the delivery note. An unclear or inconsistent case stays with a reviewer.'],
      integration: 'A few anonymised tickets and the categories your team uses today are enough for a first test.',
    },
  },
  'delivery-note-ocr': {
    de: {
      situation: 'Im Wareneingang kommen Lieferscheine als PDF an. Die Belegnummer soll in der Arbeitsliste stehen und die Menge muss am Original nachvollziehbar bleiben. Das Beispiel nutzt einen Lieferschein mit fünf Kartons.',
      finalStep: ['Felder für die Sichtprüfung ausgeben', 'Die Ausgabe enthält die Seite, die Belegnummer, die Kartonzahl und den Hinweis zur Prüfung. Fehlt im erkannten Text die Mengenzeile, sieht das Team ein leeres Feld und kann den Beleg aufrufen.'],
      integration: 'Für die erste Besprechung genügen eine anonymisierte Musterseite und die Felder, die im Wareneingang gebraucht werden.',
    },
    en: {
      situation: 'Delivery notes arrive as PDFs. Receiving needs the document number in its worklist and the ability to check the quantity against the original. This example uses a delivery note for five boxes.',
      finalStep: ['Return fields for visual review', 'The output includes the page number, delivery-note reference, box count and a review flag. If the quantity line is missing from OCR, the reviewer sees a blank field and can open the original.'],
      integration: 'An anonymised sample page and the fields your receiving team needs are enough for a first discussion.',
    },
  },
  'field-audio': {
    de: {
      situation: 'Ein Servicetechniker meldet vor Ort einen kurzen Hinweis. Die Disposition braucht für die Übergabe einen Text, in dem Ort und benötigte Tätigkeit nachvollziehbar sind.',
      finalStep: ['Hinweis mit der Aufnahme abgleichen', 'Der Text bleibt der Audiodatei zugeordnet und trägt einen Prüfhinweis. Die Disposition vergleicht Tor und Aufgabe mit der Meldung. Eine leere Transkription liefert einen Fehlerstatus für die Klärung.'],
      integration: 'Für einen ersten Test reichen eine synthetische Sprachmeldung, die Arbeitssprache und die Informationen, die Ihr Team aus jeder Meldung übernehmen soll.',
    },
    en: {
      situation: 'A field technician leaves a short spoken note. Dispatch needs text with the location and required action so the next team can follow up.',
      finalStep: ['Compare the note with its recording', 'The transcript stays associated with the audio and carries a review flag. Dispatch checks the gate and action against the recording. An empty transcript raises a clear error for follow-up.'],
      integration: 'A synthetic voice memo, the working language and the fields your team needs from each note are enough for the first test.',
    },
  },
  'knowledge-search': {
    de: {
      situation: 'Der Service möchte eine Frage beantworten und dabei den passenden Abschnitt der Arbeitsanweisung finden. Im Beispiel geht es um ein beschädigtes Paket und die erste Maßnahme laut Handbuch.',
      finalStep: ['Fundstelle öffnen oder nachfragen', 'Mit Dateiname, Abschnitt und wörtlichem Zitat kann der Mitarbeiter die Anweisung direkt prüfen. Bleibt die Fundstelle leer, kann er die Frage präzisieren oder im aktuellen Handbuch nachsehen.'],
      integration: 'Bringen Sie ein freigegebenes Beispielhandbuch und zwei typische Fragen mit. Eine davon darf bewusst ohne passende Antwort sein.',
    },
    en: {
      situation: 'Service staff need to answer a question and find the relevant procedure. The example asks what to do first when a package arrives damaged.',
      finalStep: ['Open the citation or ask for clarification', 'The filename, section and quotation let the reviewer check the procedure directly. If there is no match, the reviewer can refine the question or check the current handbook.'],
      integration: 'Bring a handbook approved for testing and two typical questions. One can deliberately have no matching answer.',
    },
  },
  'order-tool': {
    de: {
      situation: 'Im Support kommt die Frage auf, wie viel zu einem Auftrag schon gepackt ist. Der Ablauf gestattet genau eine Leseabfrage für den freigegebenen Musterauftrag.',
      finalStep: ['Packstand mit Auftragsbezug nutzen', 'Die Ausgabe führt Auftragsnummer, bestellte und gepackte Menge zusammen. Der Support kann daraus eine Antwort vorbereiten. Eine fremde Auftragsnummer wird an der Zugriffsgrenze zurückgewiesen.'],
      integration: 'Für die ersten Tests brauche ich das freigegebene Lesefeld, die Auftragskennung und die Regeln dafür, wer welchen Auftrag sehen darf.',
    },
    en: {
      situation: 'Support needs to tell a caller how much of an order has been packed. The workflow permits one read-only lookup of the authorised sample order.',
      finalStep: ['Use quantities with the order reference', 'The result pairs the order number with ordered and packed counts so support can prepare an answer. An out-of-scope order ID is rejected at the access check.'],
      integration: 'A field approved for lookup, the order identifier and your access rules are enough to define the first tests.',
    },
  },
  'batch-review': {
    de: {
      situation: 'Wenn mehrere Tickets gesammelt verarbeitet werden, muss das Team später sehen können, welche Antworten angekommen sind. Das Beispiel prüft die Liste der erwarteten Kennungen gegen die zurückgegebenen Datensätze.',
      finalStep: ['Offene Fälle nach Ticket-ID übernehmen', 'Der Bericht liefert je erwarteter Kennung einen Status. Das Team kann ein fehlendes Ergebnis vom technischen Fehler unterscheiden und anhand der ursprünglichen Ticket-ID gezielt nacharbeiten.'],
      integration: 'Für einen Pilottest eignen sich eine kleine Liste mit stabilen Kennungen und Beispiele für vollständige, fehlende und fehlerhafte Ausgaben.',
    },
    en: {
      situation: 'When tickets are processed in groups, the team needs to know which responses came back. This example compares the expected IDs with the returned records.',
      finalStep: ['Follow up by original ticket ID', 'The report returns a status for each expected ID. The team can distinguish a missing result from a technical failure and follow up on the original ticket.'],
      integration: 'A small list of stable identifiers and examples of complete, missing and failed outputs are enough for a first test.',
    },
  },
  'support-agent': {
    de: {
      situation: 'Bei einer Lieferfrage will der Support schnell einen Antwortentwurf mit den richtigen Auftragsdaten. Im Beispiel wird außerdem geprüft, dass eine Abrechnungsfrage direkt zum Menschen geht.',
      finalStep: ['Entwurf am Auftrag gegenlesen', 'Der Ergebnisstatus bleibt needs_review. Der Mitarbeiter kann die Mengenangabe mit dem Auftrag abgleichen und über den Versand entscheiden. Bei Abrechnung erscheint ein Prüfstatus ohne Entwurf.'],
      integration: 'Nennen Sie die Anliegen, die einen Entwurf bekommen dürfen, die freigegebenen Daten und wer Antworten abnimmt.',
    },
    en: {
      situation: 'On a delivery enquiry, support needs a draft grounded in the right order record. The example also checks that a billing issue goes directly to a reviewer.',
      finalStep: ['Review the draft against the order', 'The result stays in needs_review. The reviewer can compare the quantities with the order before deciding whether to send. A billing issue shows a review status with no draft.'],
      integration: 'Tell me which enquiries should receive drafts, which data may be read and who signs off on replies.',
    },
  },
  'approval-workflow': {
    de: {
      situation: 'Eine Freigabe soll auch dann nachvollziehbar bleiben, wenn ein Worker neu startet oder die Entscheidung erneut ankommt. Der lokale Test nutzt einen Antrag zu einem teilweise gepackten Auftrag.',
      finalStep: ['Freigabeverlauf nachvollziehen', 'Die Anwendung liest den Verlauf aus derselben SQLite-Datei zurück. Der Antrag ist freigegeben und enthält genau die Ereignisse für Eingang und Freigabe. Der Verlauf zeigt, dass die Wiederholung keine zweite Freigabe erzeugt hat.'],
      integration: 'Für die Planung genügen der Auslöser, die freigabeberechtigte Rolle und das Ereignis, das bei einer Wiederholung nur einmal erfasst werden darf.',
    },
    en: {
      situation: 'An approval needs to stay traceable if a worker restarts or the decision arrives twice. The local test uses an approval request for a partially packed order.',
      finalStep: ['Read the approval history', 'The application reads the history back from the same SQLite file. The approved request contains the submission and approval events. The history shows that the replay did not record a second approval.'],
      integration: 'Describe the trigger, the approval role and the event that must be recorded once even if it is replayed.',
    },
  },
} as const satisfies Record<string, Record<PageLanguage, WorkflowUse>>;
