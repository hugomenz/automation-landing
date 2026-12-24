import type { PageLanguage } from './page.types';
import type { WorkflowWalkthrough } from './workflow-walkthrough';

export const N8N_WALKTHROUGHS = {
  'invoice-mail': {
    de: {
      steps: [
        ['Gmail abfragen', 'Der manuelle Start sucht im Testpostfach nach dem vereinbarten Betreff. Der Gmail-Knoten liest Nachrichten, die Anhänge bleiben im Postfach.'],
        ['Betreff stimmt', 'Der IF-Knoten vergleicht den tatsächlichen Betreff Zeichen für Zeichen. Eine ähnliche oder leere Antwort gilt als fehlender Treffer.'],
        ['Suchstatus zurückgeben', 'Der letzte Knoten reicht Test-ID, Lauf-ID und TESTMAIL_GEFUNDEN oder TESTMAIL_FEHLT weiter. Das Team kann gezielt im Lauf nachsehen.'],
      ],
      run: 'n8n Cloud · Lauf 5 vom 6. Dezember 2026 · verbundenes Testpostfach.',
      checks: [
        ['Gesuchter Betreff', 'Buchhaltung n8n TEST BK-20261206-01'],
        ['Beobachtete Ausgabe', 'Genau ein Element erreichte „Testmail gefunden“. Der Ergebnisstatus war TESTMAIL_GEFUNDEN.'],
      ],
    },
    en: {
      steps: [
        ['Query Gmail', 'The manual trigger searches the test inbox for the agreed subject. The Gmail node reads messages and leaves attachments in the inbox.'],
        ['Match the exact subject', 'The IF node compares the actual subject character by character. An empty or similar response counts as a missing match.'],
        ['Return the search status', 'The final node passes on the test ID, run ID and either TESTMAIL_GEFUNDEN or TESTMAIL_FEHLT so the team can trace the result.'],
      ],
      run: 'n8n Cloud · Run 5 on 6 December 2026 · connected test inbox.',
      checks: [
        ['Subject searched', 'Buchhaltung n8n TEST BK-20261206-01'],
        ['Observed output', 'Exactly one item reached the email-found branch. The result status was TESTMAIL_GEFUNDEN.'],
      ],
    },
  },
  'invoice-intake': {
    de: {
      steps: [
        ['Rechnungen und Register laden', 'Edit Fields legt zwei Beispieldatensätze an. Split Out macht aus jeder Rechnung und jedem Registereintrag ein eigenes Element.'],
        ['Belegregister abgleichen', 'Der Merge-Knoten sucht dieselbe Gesellschaft, denselben Lieferanten und dieselbe Rechnungsnummer im Register. Eine vorhandene Referenz landet in der Dublettenprüfung.'],
        ['Fälligkeit einordnen', 'Fehler beim Abruf und fehlende Werte gehen auf eigene Zweige. Die übrigen offenen Rechnungen werden relativ zu einem festen Prüfstichtag nach Frist sortiert.'],
      ],
      run: 'n8n Cloud · Lauf 17 · neun strukturierte Testfälle mit separatem Beispielregister.',
      checks: [
        ['Frist bis sieben Tage', 'R-01 ist am 8. Dezember fällig. Beim Prüfstichtag 6. Dezember landet der Datensatz in „Heute bis 7 Tage“.'],
        ['Dublettenverdacht', 'R-02 findet REG-DEMO-105 und meldet DUBLETTENVERDACHT. Die Buchhaltung vergleicht die Rechnung mit dem Originaleintrag.'],
      ],
    },
    en: {
      steps: [
        ['Load invoices and a register', 'Edit Fields provides two sample lists. Split Out turns each invoice and register entry into a separate item.'],
        ['Match against the register', 'The Merge node matches company, supplier and invoice number. An existing reference goes to the duplicate-review branch.'],
        ['Route by due date', 'Read failures and missing fields have their own branches. The other open invoices are grouped by due date relative to a fixed review date.'],
      ],
      run: 'n8n Cloud · Run 17 · nine structured test cases and a separate sample register.',
      checks: [
        ['Due within seven days', 'R-01 is due on 8 December. Against the 6 December review date, it lands in the next-seven-days group.'],
        ['Possible duplicate', 'R-02 finds REG-DEMO-105 and reports DUBLETTENVERDACHT. Accounting checks the invoice against the original register entry.'],
      ],
    },
  },
  'invoice-review': {
    de: {
      steps: [
        ['Rechnungen einzeln bereitstellen', 'Split Out gibt jeden Musterbeleg mit der Lauf-ID an den Teilworkflow „Belege prüfen“. Dort werden Pflichtwerte und Beträge in Cent geprüft.'],
        ['Prüfstatus bestimmen', 'Der Switch trennt Betragsabweichung, fehlende Pflichtwerte und Quellenfehler. Quellenfehler gehen mit Belegreferenz an das Vorfallprotokoll.'],
        ['Prüfkarte erstellen', 'Ein KI-Modell formuliert aus der bereits berechneten Differenz eine Rückfrage. Ohne brauchbaren Text geht die Prüfkarte direkt an die Buchhaltung zur Klärung.'],
      ],
      run: 'n8n Cloud · Lauf 19 für F-04 · Teilworkflow-Lauf 8 für den simulierten Quellenfehler F-07.',
      checks: [
        ['Betrag weicht ab', 'F-04 hat 61.000 Cent brutto und 59.500 Cent Sollbrutto. Die Regeln berechneten 1.500 Cent Abweichung. Der Entwurf übernahm diese Zahl und verwies auf Originalbeleg und Auftrag.'],
        ['Fehler mit Referenz', 'Bei F-07 folgte auf den simulierten Timeout ein 403. Das Vorfallprotokoll hielt die Belegreferenz und den nächsten Schritt fest.'],
      ],
    },
    en: {
      steps: [
        ['Process invoices one at a time', 'Split Out passes each sample invoice and its run ID to the review subworkflow. That subworkflow checks required fields and amounts in cents.'],
        ['Route by review status', 'The Switch separates amount mismatches, missing fields and source errors. Source errors go to the incident log with the document reference.'],
        ['Prepare the review card', 'An AI model drafts a question from the calculated difference. If the draft is missing, the card goes to accounting for manual review.'],
      ],
      run: 'n8n Cloud · Run 19 for F-04 · subworkflow run 8 for the simulated source error F-07.',
      checks: [
        ['Amount mismatch', 'F-04 has a gross amount of 61,000 cents and an expected gross of 59,500. The rules found a 1,500-cent difference. The draft used that number and referred the reviewer to the original and the order.'],
        ['Error with a reference', 'For F-07, a simulated timeout was followed by a 403. The incident log kept the document reference and the next step.'],
      ],
    },
  },
  'receipt-journal': {
    de: {
      steps: [
        ['Anhang aus Telegram holen', 'Der Eingang prüft den erlaubten Testchat. n8n holt den Anhang und prüft die Dateisignatur, bevor das Bild an den Leser geht.'],
        ['Bild lesen und Felder prüfen', 'Ein KI-Modell liest die sichtbaren Angaben. „Extraktion prüfen“ kontrolliert die Rückgabe. Ein Lieferschein ohne Preis bleibt ohne Betrag.'],
        ['Belegjournal bestätigen lassen', 'n8n sendet den Eintrag mit einem stabilen Schlüssel an das Testjournal. Erst die Antwort des Journals bestätigt die Ablage. Das Team prüft die Werte am Original.'],
      ],
      run: 'n8n Cloud und privates Belegjournal · Läufe 50 und 51 vom 7. Dezember 2026.',
      checks: [
        ['Musterrechnung als Foto', 'Lauf 50 endete erfolgreich. Der Journaleintrag für DEMO-AV-105 zeigte 595,00 als EUR-Betrag.'],
        ['Lieferschein ohne Preis', 'Lauf 51 endete erfolgreich. LS-DEMO-27 erschien im Journal mit „Ohne Preisangabe“.'],
      ],
    },
    en: {
      steps: [
        ['Get the Telegram attachment', 'The intake checks the allowed test chat. n8n fetches the attachment and checks its file signature before passing the image to the reader.'],
        ['Read the image and check fields', 'An AI model reads the visible fields. The extraction check validates the response. A delivery note without a price keeps its amount blank.'],
        ['Confirm delivery to the journal', 'n8n sends the entry to the test journal with a stable key. The journal response confirms storage. The reviewer compares the fields with the original.'],
      ],
      run: 'n8n Cloud and a private receipt journal · Runs 50 and 51 on 7 December 2026.',
      checks: [
        ['Sample invoice photo', 'Run 50 succeeded. The journal entry for DEMO-AV-105 showed an amount of 595.00 in EUR.'],
        ['Delivery note without a price', 'Run 51 succeeded. LS-DEMO-27 appeared in the journal with the amount blank.'],
      ],
    },
  },
  'retry-repair': {
    de: {
      steps: [
        ['Musterauftrag senden', 'Ein lokaler n8n-Lauf sendet den Auftrag O-123 an einen Testempfänger mit SQLite. Der Empfänger speichert die erste Lieferung und antwortet absichtlich mit 503.'],
        ['Mit derselben Kennung wiederholen', 'Der HTTP-Knoten sendet bei der Korrektur immer denselben Idempotency-Key. Der Empfänger prüft die Kennung und gibt bei Wiederholung die schon vorhandene ID zurück.'],
        ['Versuche mit Einträgen abgleichen', 'Der Check zählt die HTTP-Versuche und liest danach die gespeicherten Lieferungen. Eine Antwort mit 200 bestätigt für sich allein noch keine einmalige Ablage.'],
      ],
      run: 'Lokaler Test mit n8n 2.50.7 und SQLite · je zwei Workflow-Läufe vor und nach der Korrektur.',
      checks: [
        ['Vor der Korrektur', 'Drei HTTP-Versuche hinterließen drei Einträge. Zwei davon waren Duplikate desselben Auftrags.'],
        ['Nach der Korrektur', '503, 200 und 200 hinterließen einen Eintrag und null Duplikate. Die Rückkehr zur vorherigen Workflow-Version wurde separat geprüft.'],
      ],
    },
    en: {
      steps: [
        ['Send a sample order', 'A local n8n run sends order O-123 to a test receiver backed by SQLite. The receiver stores the first delivery and deliberately responds with 503.'],
        ['Retry with the same key', 'The corrected HTTP node sends the same Idempotency-Key each time. The receiver checks the key and returns the existing ID on replay.'],
        ['Reconcile attempts with stored records', 'The check counts HTTP attempts and then reads the stored deliveries. A 200 response alone cannot confirm that there was exactly one record.'],
      ],
      run: 'Local test with n8n 2.50.7 and SQLite · two workflow runs for each version.',
      checks: [
        ['Before the fix', 'Three HTTP attempts left three records. Two were duplicates of the same order.'],
        ['After the fix', '503, 200 and 200 left one record and zero duplicates. Rollback to the earlier workflow version was checked separately.'],
      ],
    },
  },
  'webhook-replay': {
    de: {
      steps: [
        ['Drei Bestellungen einspielen', 'Der manuelle Lauf legt einen gültigen Auftrag, einen Auftrag ohne Kennung und einen mit negativem Betrag vor.'],
        ['Auftrag prüfen', 'Der IF-Knoten lässt nur den vollständigen Auftrag zum Speicherschritt. Die beiden anderen Elemente landen mit einem Ablehnungsgrund auf dem Fehlerzweig.'],
        ['Beleg in der Data Table speichern', '„Guardar recibo“ speichert nach Auftragskennung. Beim zweiten Lauf wird derselbe Auftrag derselben Zeile zugeordnet.'],
      ],
      run: 'n8n Cloud · Läufe 41 und 42 · dieselben Testdaten nacheinander in einer Labor-Data-Table.',
      checks: [
        ['Eingabeprüfung', 'Ein Auftrag war gültig. Der fehlende Schlüssel und der negative Betrag wurden abgewiesen.'],
        ['Tabelle nach Lauf 42', 'Eine Zeile für PED-017-CLOUD mit dem vorhandenen Beleg R-PED-017-CLOUD. Vor der ersten Ausführung war die Tabelle leer.'],
      ],
    },
    en: {
      steps: [
        ['Load three orders', 'The manual run supplies one valid order, one with a missing ID and one with a negative amount.'],
        ['Validate orders', 'The IF node sends the complete order to storage. The other two items go down the reject branch with a reason.'],
        ['Store the receipt in the Data Table', 'The receipt node stores by order ID. The second run matches the same order to the same row.'],
      ],
      run: 'n8n Cloud · Runs 41 and 42 · sequential replay of the same data in a lab Data Table.',
      checks: [
        ['Input validation', 'One order passed. The missing key and negative amount were rejected.'],
        ['Table after run 42', 'One row for PED-017-CLOUD with the existing receipt R-PED-017-CLOUD. The table was empty before the first run.'],
      ],
    },
  },
  hubspot: {
    de: {
      steps: [
        ['Musterkontakt auswählen', 'Im HubSpot-Testkonto liegt ein fiktiver Kontakt mit der Lifecycle-Phase Lead. Eine Notiz hält den Prüfanlass fest.'],
        ['Manuelle Aufnahme simulieren', 'Die Testansicht prüft, welchen Weg der Kontakt bei manueller Aufnahme nehmen würde. Der Workflow ist im Testkonto ausgeschaltet.'],
        ['Aufgabe für die Prüfung anzeigen', 'Als nächster Schritt ist eine Aufgabe für die zuständige Person definiert. Sie prüft den Lead vor einer Antwort oder einem Deal.'],
      ],
      run: 'Testansicht im HubSpot-Entwicklerkonto · manueller Probelauf mit einem fiktiven Lead.',
      checks: [
        ['Vorhersage in HubSpot', 'Für den Musterkontakt zeigte HubSpot die Aufgabe zur manuellen Prüfung an. Die Ansicht zeigte den erwarteten Weg, ohne die Aufgabe anzulegen.'],
        ['Separater lokaler Test', 'Die n8n-Logik lief mit einem simulierten Adapter über sechs Musterfälle, darunter ein doppeltes Ereignis und ein CRM-Ausfall.'],
      ],
    },
    en: {
      steps: [
        ['Select a sample contact', 'The HubSpot test account contains one fictitious contact at the Lead lifecycle stage. An activity note records the reason for review.'],
        ['Simulate manual enrolment', 'The Test view checks the route the contact would take after manual enrolment. The workflow is off in the test account.'],
        ['Preview the review task', 'The configured next step is a task for the contact owner, who can review the lead before replying or creating a deal.'],
      ],
      run: 'HubSpot developer test account · manual preview for one fictitious lead.',
      checks: [
        ['HubSpot prediction', 'HubSpot predicted a review task for the sample contact. The Test view showed the expected path without creating the task.'],
        ['Separate local test', 'The n8n logic ran against six sample cases with a mocked adapter, including replay and a CRM outage.'],
      ],
    },
  },
} as const satisfies Record<string, Record<PageLanguage, WorkflowWalkthrough>>;

export const XRECHNUNG_STEPS = {
  de: [
    ['Dateiformat wählen', 'Das Testformular nimmt eine Datei entgegen. Der Switch schickt die XRechnung in den XML-Zweig. Der PDF-Zweig und der OCR-Ausgang behandeln andere Dateitypen.'],
    ['XML in Felder umwandeln', 'Extract from File liest den Inhalt als Text. Der XML-Knoten macht daraus strukturierte Daten. Edit Fields übernimmt cbc:ID, die Dokumentwährung und den Bruttobetrag aus dem UBL-Beleg.'],
    ['Drei UBL-Angaben prüfen', 'Die Nummer muss vorhanden sein, der Betrag muss lesbar sein und die Währungen müssen übereinstimmen. Andere XML-Profile gehen zur Klärung. Die Buchhaltung prüft die Ausgabe am Original.'],
  ],
  en: [
    ['Route by file type', 'The test form accepts one file. The Switch sends the XRechnung to the XML branch. The PDF branch and OCR exit handle other file types.'],
    ['Convert XML into fields', 'Extract from File reads the contents as text. The XML node turns it into structured data. Edit Fields takes cbc:ID, document currency and the gross amount from the UBL invoice.'],
    ['Check the three UBL fields', 'The number must be present, the amount must be readable and the currency codes must agree. Other XML profiles go to review. Accounting checks the output against the original.'],
  ],
} as const satisfies Record<PageLanguage, WorkflowWalkthrough['steps']>;
