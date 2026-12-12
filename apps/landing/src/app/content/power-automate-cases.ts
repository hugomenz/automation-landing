import { PAGE_PAIRS } from './page.helpers';
import type { ContentLink, PageDefinition, PageLanguage, PagePath, PageSection, SectionItem } from './page.types';
import { practiceCaptures } from './power-automate-captures';
import replay from './power-automate-proof.fixture.json';
import { workflowDetailPage } from './workflow-detail';
import { workflowChecks, type WorkflowUse, type WorkflowWalkthrough } from './workflow-walkthrough';

export const POWER_AUTOMATE_SECTION = 'power-automate-workflows';
const platform = {
  name: 'Microsoft Power Automate',
  src: '/workflow-logos/power-automate.svg',
  width: 96,
  height: 96,
} as const;
const status = 'Mocked adapter';

interface ScenarioCopy {
  readonly title: string;
  readonly cover: readonly [string, string];
  readonly summary: string;
  readonly stages: readonly (readonly string[])[];
  readonly steps: WorkflowWalkthrough['steps'];
  readonly use: WorkflowUse;
  readonly checks: WorkflowWalkthrough['checks'];
}

interface Scenario {
  readonly id: keyof typeof replay;
  readonly deSlug: string;
  readonly connectors: string;
  readonly source: string;
  readonly de: ScenarioCopy;
  readonly en: ScenarioCopy;
}

const scenarios: readonly Scenario[] = [
  {
    id: 'form-intake',
    deSlug: 'formular-anfragen',
    connectors: 'Microsoft Forms · Microsoft Lists',
    source: 'https://learn.microsoft.com/en-us/power-automate/forms/overview',
    de: {
      title: 'Formularanfragen in Microsoft Lists erfassen',
      cover: ['Anfragen', 'aus Formularen.'],
      summary: 'Eine Anfrage für ein Druckeretikett kommt zweimal an. Einer zweiten fehlt die Beschreibung. Nur ein Eintrag landet in Microsoft Lists.',
      stages: [['Antworten 1, 2, 1 abrufen'], ['Titel und Details lesen'], ['Felder und ID prüfen'], ['Offen erfassen', 'Mit Grund auslassen']],
      steps: [
        ['Antworten manuell abrufen', 'Die Abfrage liest in Forms zuerst Antwort 1, dann 2 und noch einmal 1. So lässt sich eine Wiederholung prüfen.'],
        ['Beschreibung prüfen', 'Nach dem Entfernen von Leerzeichen müssen Titel und Beschreibung ausgefüllt sein. Sonst endet die Prüfung vor dem Eintrag.'],
        ['Schlüssel suchen', 'Formularname und Antwortnummer bilden den Schlüssel für die Suche in Microsoft Lists.'],
      ],
      use: {
        situation: 'Am Empfang fehlt ein Druckeretikett. Das Team braucht eine genaue Beschreibung und möchte jede Anfrage nur einmal bearbeiten.',
        finalStep: ['Liste kontrollieren', 'Das Team prüft den Eintrag und seinen Status. Die Anfrage zum Etikett darf nur einmal erscheinen.'],
        integration: 'Welche Angaben braucht Ihr Team, um eine Anfrage zu bearbeiten?',
      },
      checks: [
        ['Ein offener Eintrag', 'Aus Antwort 1 entstand FORM-PORTFOLIO-1 mit den Angaben zum Druckeretikett.'],
        ['Fehlende Details', 'Bei Antwort 2 war die Beschreibung leer. Die Liste blieb unverändert.'],
        ['Wiederholung erkannt', 'Die letzte Abfrage fand den vorhandenen Eintrag. Es blieb bei einer Zeile.'],
      ],
    },
    en: {
      title: 'Capture form requests in Microsoft Lists',
      cover: ['Capture', 'form requests.'],
      summary: 'A printer label request comes in twice. A second request has no details. Only one item reaches Microsoft Lists.',
      stages: [['Look up IDs 1, 2, 1'], ['Read title and details'], ['Check fields and ID'], ['Create open item', 'Skip and explain why']],
      steps: [
        ['Read three responses manually', 'Look up Forms responses 1, 2 and 1 again. Using the same ID twice lets us check the repeat path.'],
        ['Check the description', 'Trim the title and details. A blank field stops the request before it reaches Lists.'],
        ['Find the request key', 'Combine the form name and response ID. Look for that key in the worklist before adding a row.'],
      ],
      use: {
        situation: 'Reception needs a new printer label. The team needs enough detail to act and a way to spot the same request twice.',
        finalStep: ['Check the worklist', 'Read the saved item and its status. The team should see the label request once.'],
        integration: 'Which fields does your team need before it can act on a request?',
      },
      checks: [
        ['One open request', 'Response 1 created FORM-PORTFOLIO-1 with the printer label details.'],
        ['Missing details', 'Response 2 had a blank description. It added no row.'],
        ['Repeat skipped', 'The last lookup found the original request. The list still held one item.'],
      ],
    },
  },
  {
    id: 'attachment-intake',
    deSlug: 'outlook-anhaenge',
    connectors: 'Microsoft Outlook · SharePoint',
    source: 'https://learn.microsoft.com/en-us/connectors/office365/',
    de: {
      title: 'Outlook-Anhänge in SharePoint ablegen',
      cover: ['Anhänge', 'aus Outlook.'],
      summary: 'Die Datei liegt schon in SharePoint, als die Protokollierung abbricht. Der nächste Versuch ergänzt das Protokoll und vermeidet eine zweite Kopie.',
      stages: [['Zwei Entwürfe lesen'], ['Typ und Inhalt prüfen'], ['Dateinamen suchen'], ['Datei und Ziel erfassen', 'CSV zur Prüfung geben']],
      steps: [
        ['Mit Entwürfen beginnen', 'Zwei fiktive Outlook-Entwürfe ohne Empfänger enthalten visitor-guide.txt und visitor-inventory.csv.'],
        ['Anhänge prüfen', 'Nur eine gefüllte .txt-Datei mit dem Typ text/plain darf direkt in die Ablage. Bei einem Prüffall bleibt das Ziel leer.'],
        ['Nach dem Abbruch fortsetzen', 'Der erste Versuch endet nach dem Speichern der Textdatei. Beim nächsten Versuch findet die Suche nach dem Dateinamen die vorhandene Kopie.'],
      ],
      use: {
        situation: 'Der Besucherleitfaden gehört in die Bibliothek. Die Tabelle aus demselben Ordner muss vorher jemand prüfen.',
        finalStep: ['Protokoll ergänzen', 'Für jeden Entwurf werden Referenz, Status und gegebenenfalls Ziel erfasst. Zum Schluss werden Ablage und Protokoll geprüft.'],
        integration: 'Welche Anhänge dürfen direkt in die Ablage und wer prüft die übrigen?',
      },
      checks: [
        ['Eine Datei ohne Protokoll', 'Nach dem Abbruch lag visitor-guide.txt in der Bibliothek. Das Protokoll war leer.'],
        ['Eine Kopie nach dem Neustart', 'Der zweite Versuch nutzte die Datei erneut und erfasste MAIL-601 als Saved.'],
        ['Zwei Protokolleinträge', 'MAIL-602 erhielt den Status Review und ein leeres Ziel. Beide Nachrichten blieben Entwürfe.'],
      ],
    },
    en: {
      title: 'File Outlook attachments in SharePoint',
      cover: ['File Outlook', 'attachments.'],
      summary: 'The visitor guide reached SharePoint before the log failed. A retry fills in the missing entry and keeps one copy.',
      stages: [['Read two drafts'], ['Check type and content'], ['Check for a saved copy'], ['Log the saved file', 'Log CSV for review']],
      steps: [
        ['Start with unsent drafts', 'Read visitor-guide.txt and visitor-inventory.csv from two fictional Outlook drafts. Both have empty recipient lists.'],
        ['Check each attachment', 'Accept a nonempty .txt file with the type text/plain. Leave the destination blank for files that need review.'],
        ['Recover a partial save', 'Stop after the text file reaches the library. On retry, check the file name first and reuse the copy already there.'],
      ],
      use: {
        situation: 'A visitor guide belongs in the shared library. A spreadsheet in the same folder needs a person to check it first.',
        finalStep: ['Complete the log', 'Record each draft reference, its status and the destination when there is one. Check both the file count and the log.'],
        integration: 'Which attachments can go straight to your library, and who checks the rest?',
      },
      checks: [
        ['One file, no log entry', 'The interrupted attempt left visitor-guide.txt in the library and zero rows in the log.'],
        ['One copy after retry', 'The second pass reused the file and recorded MAIL-601 as Saved.'],
        ['Two rows in the log', 'MAIL-602 went to Review with an empty destination. Both messages stayed in drafts.'],
      ],
    },
  },
  {
    id: 'document-routing',
    deSlug: 'dateien-pruefen',
    connectors: 'SharePoint · Microsoft Lists',
    source: 'https://learn.microsoft.com/en-us/connectors/sharepointonline/',
    de: {
      title: 'Dateien aus SharePoint prüfen und zuordnen',
      cover: ['JSON-Dateien', 'prüfen.'],
      summary: 'Eine JSON-Datei ist vollständig, einer fehlt die Beschreibung und eine ist unlesbar. Zu jeder Datei braucht das Team einen eigenen Eintrag.',
      stages: [['Drei Dateien lesen'], ['JSON prüfen'], ['Felder und Datum prüfen'], ['Als gültig erfassen', 'Prüfgrund speichern']],
      steps: [
        ['Dateikennung behalten', 'Die Kennung aus SharePoint bleibt erhalten. Damit lässt sich auch eine unlesbare Datei zuordnen.'],
        ['Dateien einzeln lesen', 'Scheitert das Einlesen des JSON, wird der Grund zur Dateikennung gespeichert. Die nächste Datei bleibt bearbeitbar.'],
        ['Vier Felder prüfen', 'Referenz, Datum, Lieferant und Beschreibung müssen vorhanden sein. Das Datum muss lesbar sein.'],
      ],
      use: {
        situation: 'Eine fehlerhafte Datei kann eine ganze Lieferung aufhalten. Ein Ergebnis je Datei zeigt, wo das Team nacharbeiten muss.',
        finalStep: ['Register ergänzen', 'Vor dem Schreiben wird nach der Kennung gesucht. Der vorhandene Prüffall bleibt erhalten, die fehlenden Ergebnisse kommen hinzu.'],
        integration: 'Welche Angaben brauchen Ihre Dateien und wer soll welche Fehler sehen?',
      },
      checks: [
        ['Vollständiger Datensatz', 'Bei DOC-301 waren alle vier Felder vorhanden und das Datum lesbar.'],
        ['Zwei verschiedene Fehler', 'Bei DOC-302 fehlte die Beschreibung. Bei DOC-303 war die JSON-Struktur defekt.'],
        ['Von einer auf drei Zeilen', 'Der Eintrag zu DOC-303 blieb erhalten. Am Ende gab es eine gültige Datei und zwei Prüffälle.'],
      ],
    },
    en: {
      title: 'Validate and route files from SharePoint',
      cover: ['Validate', 'JSON files.'],
      summary: 'One JSON file is valid. Two need review. The log shows which file needs a description and which has broken JSON.',
      stages: [['Read three files'], ['Try to read JSON'], ['Check fields and date'], ['Mark valid', 'Record a review reason']],
      steps: [
        ['Keep the file reference', 'Use the source file key from SharePoint so a broken document can still be identified.'],
        ['Read each file separately', 'Try to parse the JSON. If that fails, record the reason against the file key and continue.'],
        ['Check four fields', 'Require a reference, a date, a supplier and a description. Check that the date can be read.'],
      ],
      use: {
        situation: 'A bad file can stop a whole batch. A separate result for each file lets the team fix just the records that need attention.',
        finalStep: ['Fill the register', 'Look for an existing row before writing. Keep the earlier review entry and add the two missing results.'],
        integration: 'Which fields are required for your files, and who should see each review reason?',
      },
      checks: [
        ['Complete record', 'DOC-301 passed all four field checks and the date check.'],
        ['Two different fixes', 'DOC-302 needed a description. DOC-303 needed a repair to the JSON itself.'],
        ['One row became three', 'The earlier entry for DOC-303 stayed in place. The register ended with one valid file and two for review.'],
      ],
    },
  },
  {
    id: 'reconciliation',
    deSlug: 'excel-tabellen-abgleichen',
    connectors: 'Microsoft Excel · Microsoft Lists',
    source: 'https://learn.microsoft.com/en-us/connectors/excelonlinebusiness/',
    de: {
      title: 'Soll und Ist in Excel nach Referenz abgleichen',
      cover: ['Excel-Tabellen', 'abgleichen.'],
      summary: 'Beide Excel-Tabellen haben drei Zeilen. Eine Lieferung steht doppelt darin, eine andere fehlt. Der Vergleich je Referenz zeigt beide Fehler.',
      stages: [['Tabellen lesen'], ['IDs bereinigen'], ['Je ID beidseitig zählen'], ['Summen und Abweichungen speichern']],
      steps: [
        ['Expected und Delivered lesen', 'Die Zeilen werden je Fall getrennt. So kann eine andere Lieferung keine Lücke verdecken.'],
        ['Referenzen bereinigen', 'Leerzeichen am Rand entfernen und alle Buchstaben großschreiben. So gehören „ r-101 “ und „R-101“ zusammen.'],
        ['Vorkommen zählen', 'Wie oft steht jede Referenz in beiden Tabellen? Auch Kennungen, die nur in Delivered stehen, zählen mit.'],
      ],
      use: {
        situation: 'Der Wareneingang muss wissen, welche Lieferung zu prüfen ist. Gleiche Zeilenzahlen können einen fehlenden Eintrag verdecken.',
        finalStep: ['Abweichungen erfassen', 'Pro Fall entsteht eine Übersicht. Zu jeder Abweichung kommen Referenz und beide Anzahlen in eine eigene Zeile.'],
        integration: 'Welche Spalte kennzeichnet eine Lieferung und wann darf eine Referenz mehrfach vorkommen?',
      },
      checks: [
        ['Je drei Zeilen', 'Bei REC-401 stand R-101 zweimal in der Lieferung, R-102 fehlte. R-103 stimmte überein.'],
        ['Unerwartete Lieferung', 'Bei REC-402 fehlte R-202. R-209 erschien nur in Delivered.'],
        ['Vier Abweichungen prüfen', 'Im Register standen zwei Übersichten und vier Abweichungen. Passende Referenzen blieben außen vor.'],
      ],
    },
    en: {
      title: 'Reconcile expected and delivered Excel rows',
      cover: ['Reconcile', 'Excel tables.'],
      summary: 'Both Excel tables have three rows. Counting each reference reveals a duplicate delivery and a missing one.',
      stages: [['Read both tables'], ['Clean reference IDs'], ['Count each ID on both sides'], ['Save totals and differences']],
      steps: [
        ['Read Expected and Delivered', 'Group the Excel rows by case so a reference in one delivery cannot hide a gap in another.'],
        ['Clean each reference', 'Trim extra spaces and use uppercase. The values “ r-101 ” and “R-101” now refer to the same item.'],
        ['Count each ID', 'Compare how often each reference appears in both tables. Include IDs that appear only in Delivered.'],
      ],
      use: {
        situation: 'The receiving team wants to know which deliveries need a check. Matching totals alone can hide a missing item.',
        finalStep: ['Save a list of differences', 'Write a summary for each case. Add a row for each difference with the reference and the two counts.'],
        integration: 'Which column identifies a delivery, and when do you expect a reference to appear more than once?',
      },
      checks: [
        ['Three rows on each side', 'In REC-401, R-101 appeared twice and R-102 was missing. R-103 matched.'],
        ['An unexpected delivery', 'In REC-402, R-202 was missing and R-209 appeared only in Delivered.'],
        ['Four differences to review', 'The register held two summaries and four differences. Matching references needed no follow-up.'],
      ],
    },
  },
  {
    id: 'review-queue',
    deSlug: 'pruefentscheidungen',
    connectors: 'Microsoft Lists',
    source: 'https://learn.microsoft.com/en-us/connectors/sharepointonline/',
    de: {
      title: 'Prüfentscheidungen in Microsoft Lists protokollieren',
      cover: ['Prüfung', 'protokollieren.'],
      summary: 'Vier Entscheidungen treffen zu drei Anfragen ein. Zwei ändern den Status, eine ist ungültig und eine wurde bereits erfasst.',
      stages: [['Entscheidung lesen'], ['Entscheidungs-ID suchen'], ['Status prüfen'], ['Ändern und erfassen', 'Ohne Änderung beenden']],
      steps: [
        ['Entscheidung zuordnen', 'Jede manuelle Eingabe enthält Anfrage, Entscheidungsnummer und Grund. Zuerst wird die Nummer im Verlauf gesucht.'],
        ['Status prüfen', 'Nur wartende Anfragen dürfen geändert werden. Erlaubt sind Accept und Return.'],
        ['Entscheidung übernehmen', 'Accept setzt den Status auf Accepted. Return setzt ihn auf More information und hält fest, was noch fehlt.'],
      ],
      use: {
        situation: 'Eine Prüferin kann eine Anfrage annehmen oder weitere Angaben anfordern. Im Verlauf soll jede Änderung einmal erscheinen.',
        finalStep: ['Verlauf abgleichen', 'Das Team vergleicht Liste und Verlauf. Ungültige und wiederholte Eingaben dürfen beide nicht verändern.'],
        integration: 'Wer darf eine Anfrage ändern und welcher Grund gehört bei einer Rückgabe ins Protokoll?',
      },
      checks: [
        ['Angenommen', 'REV-501 erhielt den Status Accepted und einen Eintrag im Verlauf.'],
        ['Zurückgegeben', 'Bei REV-502 fehlte der Lagerort. Die Anfrage wechselte zu More information.'],
        ['Zwei Einträge insgesamt', 'Resolve ließ REV-503 in der Warteschlange. Die erneute Eingabe von REV-501-01 blieb ohne Wirkung.'],
      ],
    },
    en: {
      title: 'Record review decisions in Microsoft Lists',
      cover: ['Record review', 'decisions.'],
      summary: 'Four review decisions arrive for three requests. Two change the queue, one is invalid and one is a repeat.',
      stages: [['Read a decision'], ['Look up decision ID'], ['Check current status'], ['Update queue and history', 'Skip invalid or repeat']],
      steps: [
        ['Read the decision key', 'Each manual choice has a request ID, a decision ID and a reason. Check whether the decision is already in the history.'],
        ['Check the current state', 'Only requests awaiting review can change. Accept and Return are the two allowed choices.'],
        ['Apply the change', 'Accept marks the item Accepted. Return moves it to More information and records what is missing.'],
      ],
      use: {
        situation: 'A reviewer can accept a request or ask for more information. The history should show each real change once.',
        finalStep: ['Read the history', 'Compare the queue with the decision log. Repeated and unsupported choices should leave both unchanged.'],
        integration: 'Who can change a request, and what reason should they record when sending it back?',
      },
      checks: [
        ['Accepted', 'REV-501 moved to Accepted and gained one history entry.'],
        ['Sent back', 'REV-502 needed a storage location. Its status changed to More information.'],
        ['Two entries in total', 'Resolve left REV-503 awaiting review. Repeating REV-501-01 added nothing.'],
      ],
    },
  },
  {
    id: 'duplicate-recovery',
    deSlug: 'dubletten-und-retry',
    connectors: 'Microsoft Lists',
    source: 'https://learn.microsoft.com/en-us/connectors/sharepointonline/',
    de: {
      title: 'Doppelte Listeneinträge bei Wiederholungen vermeiden',
      cover: ['Dubletten', 'vermeiden.'],
      summary: 'Doppelte Eingaben und Schreibfehler brauchen unterschiedliche Antworten. Vor einem neuen Versuch prüft der Ablauf den Schlüssel der Anfrage.',
      stages: [['Schlüssel lesen'], ['In Lists suchen'], ['Nach Fehler erneut prüfen'], ['Zeile behalten', 'Fehlenden Eintrag anlegen']],
      steps: [
        ['Schlüssel beibehalten', 'Dieselbe Anfrage behält bei jedem Versuch ihren RequestKey. Vor dem Schreiben wird dieser in der Liste gesucht.'],
        ['Wiederholung erkennen', 'GUARD-601 kommt zweimal an. Beim zweiten Versuch sollte der erste Eintrag schon vorhanden sein.'],
        ['Schreibfehler auslösen', 'Für GUARD-602 wird eine falsche Spalte verwendet. Nach dem Fehler zeigt die Suche, ob trotzdem eine Zeile entstanden ist.'],
      ],
      use: {
        situation: 'Eine Anfrage kann zweimal ankommen. Nach einem Schreibfehler ist außerdem unklar, ob der Eintrag bereits existiert.',
        finalStep: ['Gezielt wiederholen', 'Fehlt der Eintrag, wird die Spalte korrigiert und einmal geschrieben. Zum Schluss prüft das Team beide Schlüssel.'],
        integration: 'Welche Kennung lässt sich nach einem Schreibfehler prüfen und wann muss jemand eingreifen?',
      },
      checks: [
        ['Wiederholung blockiert', 'Beim zweiten Versuch für GUARD-601 war die Zeile bereits vorhanden.'],
        ['Leeres Suchergebnis', 'Die falsche Spalte stoppte GUARD-602. Die Suche nach diesem Schlüssel ergab null Treffer.'],
        ['Ein erfolgreicher neuer Versuch', 'Nach der Korrektur gab es zwei offene Anfragen, eine je Schlüssel.'],
      ],
    },
    en: {
      title: 'Prevent duplicate list entries on retries',
      cover: ['One list entry', 'after a retry.'],
      summary: 'A second submission and a failed write need different responses. Check the request key before trying to save again.',
      stages: [['Read request key'], ['Look in Lists'], ['Recheck after a failed write'], ['Keep existing row', 'Retry only if absent']],
      steps: [
        ['Keep the original key', 'Use the same RequestKey each time a request arrives. Look it up before writing.'],
        ['Skip a repeat', 'Submit GUARD-601 twice. The second attempt should find the row saved by the first.'],
        ['Cause a write error', 'Use an invalid column for GUARD-602. After the failure, look up that key again to see whether a row was saved.'],
      ],
      use: {
        situation: 'A person may submit the same request twice. A failed save can also leave the team unsure whether the item exists.',
        finalStep: ['Retry once if needed', 'When the lookup is empty, correct the column and write once. Read both keys back to check for duplicates.'],
        integration: 'What stable ID can you check after a failed save, and when should a person step in?',
      },
      checks: [
        ['Repeat blocked', 'The second GUARD-601 submission found the existing row.'],
        ['Empty lookup', 'The invalid column stopped GUARD-602. The lookup found zero rows for that key.'],
        ['One successful retry', 'The corrected write left two open requests, one for each key.'],
      ],
    },
  },
  {
    id: 'overdue-tasks',
    deSlug: 'ueberfaellige-aufgaben',
    connectors: 'Microsoft Lists',
    source: 'https://learn.microsoft.com/en-us/connectors/sharepointonline/',
    de: {
      title: 'Überfällige Aufgaben in Microsoft Lists markieren',
      cover: ['Überfällige', 'Aufgaben sehen.'],
      summary: 'Eine offene Aufgabe war gestern fällig, eine andere ist es heute. Nur die erste ist überfällig.',
      stages: [['10. Dez. 2026 setzen'], ['Drei Aufgaben lesen'], ['Offen und überfällig?'], ['Einmal markieren', 'Unverändert lassen']],
      steps: [
        ['Stichtag festlegen', 'Für beide Durchläufe gilt der 10. Dezember 2026. So bleibt das Ergebnis auch bei späterer Wiederholung vergleichbar.'],
        ['Drei Aufgaben lesen', 'Jede Aufgabe hat einen Status, ein Fälligkeitsdatum und eine Markierung. Anfangs ist keine Markierung gesetzt.'],
        ['Frist prüfen', 'Nur offene Aufgaben mit Frist vor dem Stichtag zählen. Bereits markierte Aufgaben werden übersprungen.'],
      ],
      use: {
        situation: 'Bei der täglichen Kontrolle sollen verspätete Aufgaben auffallen. Erledigte und heute fällige Aufgaben bleiben unmarkiert.',
        finalStep: ['Prüfung wiederholen', 'Nach dem ersten Durchlauf liest der Ablauf die Markierungen und zählt die Änderungen beim zweiten Durchlauf.'],
        integration: 'Ab wann gilt eine Aufgabe als verspätet und wer prüft sie?',
      },
      checks: [
        ['Eine Markierung', 'TASK-701 war offen und am 9. Dezember fällig. Nur diese Aufgabe erhielt eine Markierung.'],
        ['Zwei ohne Markierung', 'TASK-702 war erledigt. TASK-703 war erst am 10. Dezember fällig.'],
        ['Keine weitere Änderung', 'Die Markierung war schon gesetzt. Beim zweiten Durchlauf blieb die Liste unverändert.'],
      ],
    },
    en: {
      title: 'Flag overdue tasks in Microsoft Lists',
      cover: ['Flag', 'overdue tasks.'],
      summary: 'An open task was due yesterday. Another is due today. Only the first needs an overdue flag.',
      stages: [['Set 10 Dec 2026'], ['Read three tasks'], ['Open and past due?'], ['Flag once', 'Leave unchanged']],
      steps: [
        ['Set a fixed date', 'Use 10 December 2026 for both checks. The answer stays the same whenever the example runs.'],
        ['Read the three tasks', 'Each item has a status, a due date and an overdue flag. Start with all three flags clear.'],
        ['Check the deadline', 'Keep only open tasks due before the test date. Skip any task that already has the flag.'],
      ],
      use: {
        situation: 'A daily review should draw attention to late work without marking a closed task or flagging work that is still on time.',
        finalStep: ['Run the same check again', 'Read the flags after the first pass. Count changes on a second pass with the same date.'],
        integration: 'When should a task count as late, and who should review it?',
      },
      checks: [
        ['One flag set', 'TASK-701 was open and due on 9 December. It was the only task marked overdue.'],
        ['Two left clear', 'TASK-702 was closed. TASK-703 was due on 10 December and still had time.'],
        ['Zero changes on repeat', 'The second check found the flag already set and wrote nothing.'],
      ],
    },
  },
  {
    id: 'operations-summary',
    deSlug: 'tagesuebersicht',
    connectors: 'Microsoft Lists · SharePoint',
    source: 'https://learn.microsoft.com/en-us/connectors/sharepointonline/',
    de: {
      title: 'Tagesübersicht aus Microsoft Lists in SharePoint ablegen',
      cover: ['Tagesübersicht', 'ablegen.'],
      summary: 'Aus drei Aufgaben entsteht eine Datei für die Übergabe. Ein zweiter Durchlauf für denselben Tag behält den ersten Bericht.',
      stages: [['Stichtag wählen'], ['Aufgaben lesen'], ['Status zählen und offene IDs sammeln'], ['Datei anlegen', 'Datei behalten']],
      steps: [
        ['Berichtstag wählen', 'Der 10. Dezember 2026 steht im Dateinamen. Derselbe Tag verweist dadurch immer auf denselben Bericht.'],
        ['Aufgaben zählen', 'Aus drei Zeilen entstehen die Summen für offene und erledigte Aufgaben sowie die Liste der offenen Kennungen.'],
        ['Nach dem Bericht suchen', 'Vor dem Schreiben prüft der Ablauf die Bibliothek. Ein vorhandener Bericht bleibt erhalten.'],
      ],
      use: {
        situation: 'Die nächste Schicht braucht eine kurze Liste offener Aufgaben. Der Tagesstand soll auch nach einer Wiederholung erhalten bleiben.',
        finalStep: ['Gespeicherten Bericht lesen', 'Das Team vergleicht Summen und offene Aufgaben mit der Quelle. Nach der Wiederholung zählt es die Dateien zum Stichtag.'],
        integration: 'Welche Aufgaben und Summen braucht die nächste Schicht für die Übergabe?',
      },
      checks: [
        ['Drei Aufgaben', 'Der Bericht zählte zwei offene und eine erledigte Aufgabe.'],
        ['Zwei offene Punkte', 'TASK-701 und TASK-703 standen auf der Liste für die nächste Schicht. Die erledigte Aufgabe blieb außen vor.'],
        ['Eine Tagesdatei', 'Der zweite Durchlauf behielt Operations-2026-12-10.txt. Es blieb bei einer Datei.'],
      ],
    },
    en: {
      title: 'Archive an operations summary in SharePoint',
      cover: ['Archive a', 'daily report.'],
      summary: 'Turn three tasks into one dated handover file. A second run for the same day keeps the first report.',
      stages: [['Set report date'], ['Read tasks in Lists'], ['Count tasks and list open IDs'], ['Create daily file', 'Keep existing file']],
      steps: [
        ['Choose the reporting day', 'Use 10 December 2026. Include the date in the file name so the same day always points to the same report.'],
        ['Count tasks by status', 'Read the three source rows. Count open and closed items, then collect the IDs of all open tasks.'],
        ['Look for a report', 'Check the library for the dated file before writing. If a copy already exists, keep it.'],
      ],
      use: {
        situation: 'The next shift needs a short list of unfinished work. The day’s report should stay available even when someone runs the flow again.',
        finalStep: ['Read the saved report', 'Compare the totals and open IDs with the source. Run again for the same date and count matching files.'],
        integration: 'Which open items and totals should the next shift see in its handover?',
      },
      checks: [
        ['Three tasks', 'The report counted two open items and one closed item.'],
        ['Two items to follow up', 'TASK-701 and TASK-703 appeared in the open list. The closed task stayed out.'],
        ['One dated file', 'The second pass kept Operations-2026-12-10.txt. The file count stayed at one.'],
      ],
    },
  },
];

export function supportDesigns(lang: PageLanguage): PageSection {
  const de = lang === 'de';
  return {
    id: 'power-automate-reviews',
    eyebrow: 'Microsoft Power Automate · Architecture only',
    heading: de ? 'Zwei Abläufe für den Teams-Support' : 'Two support workflows in Teams',
    intro: de
      ? 'Beide Abläufe wurden nur lesend geprüft. Die Beispiele verwenden fiktive Angaben.'
      : 'Both designs were reviewed in read-only mode. These examples use fictional data.',
    columns: [
      {
        heading: 'Support Channel Tracker',
        intro: de
          ? 'Ein neuer Beitrag zur blockierten Druckerwarteschlange wird in Excel als Pending erfasst. Der Link führt zurück zum Beitrag.'
          : 'A new post about a stuck print queue gets a Pending row in Excel with a link back to the post.',
        points: de
          ? ['Antworten im selben Verlauf lösen keinen neuen Eintrag aus.', 'Die nächste Zeilennummer erkennt keinen doppelt verarbeiteten Beitrag.']
          : ['Replies in the thread do not start a new row.', 'A row number alone cannot catch the same post twice.'],
      },
      {
        heading: 'Sprint Support Rotation',
        intro: de
          ? 'Alle 14 Tage nennt eine Teams-Karte den nächsten Support Engineer on Duty. Eine datierte Änderung im Chat kann den Dienstplan ersetzen.'
          : 'Every 14 days, a Teams card names the next Support Engineer on Duty. A dated change in chat can override the roster.',
        points: de
          ? ['Die jüngste gültige Änderung hat Vorrang.', 'Das Team muss die Verfügbarkeit selbst prüfen.']
          : ['The latest valid change takes priority.', 'The team still needs to check availability.'],
      },
    ],
  };
}

const featured = new Set(['form-intake', 'attachment-intake', 'reconciliation']);

function pathsFor(scenario: Scenario): readonly [PagePath, PagePath] {
  return [`/faelle/power-automate/${scenario.deSlug}/`, `/en/cases/power-automate/${scenario.id}/`];
}

export function powerAutomateCatalogueLink(lang: PageLanguage): ContentLink {
  return {
    label: lang === 'de' ? 'Alle Power Automate Workflows' : 'All Power Automate workflows',
    href: `${PAGE_PAIRS.cases[lang === 'de' ? 0 : 1]}#${POWER_AUTOMATE_SECTION}`,
  };
}

export function powerAutomateCards(lang: PageLanguage, featuredOnly = false): readonly SectionItem[] {
  const items = featuredOnly ? scenarios.filter(({ id }) => featured.has(id)) : scenarios;
  return items.map((scenario) => {
    const copy = scenario[lang];
    return {
      id: `power-automate-${scenario.id}`,
      title: copy.title,
      body: copy.summary,
      label: status,
      cover: {
        title: copy.cover,
        image: { src: `/case-evidence/power-automate-${scenario.id}.webp`, width: 540, height: 720 },
        platform,
      },
      link: {
        label: lang === 'de' ? 'Ablauf ansehen' : 'See workflow',
        href: pathsFor(scenario)[lang === 'de' ? 0 : 1],
      },
    };
  });
}

function detail(scenario: Scenario, lang: PageLanguage): PageDefinition {
  const german = lang === 'de';
  const copy = scenario[lang];
  return workflowDetailPage(lang, {
    id: `power-automate-${scenario.id}`,
    platform: platform.name,
    paths: pathsFor(scenario),
    title: copy.title,
    summary: copy.summary,
    status,
    feature: scenario.connectors,
    overview: {
      stages: copy.stages,
      caption: german ? 'Rekonstruktion mit fiktiven Daten' : 'Reconstructed workflow with fictional data',
      resultLinkLabel: german ? 'Zum lokalen Test' : 'See the local test',
    },
    steps: copy.steps,
    use: copy.use,
    sections: [
      {
        ...workflowChecks(lang, {
          steps: copy.steps,
          run: german
            ? 'Dieser lokale Test verwendet fiktive Daten und simuliert die Microsoft-Verbindungen.'
            : 'This local test uses fictional data and simulates the Microsoft connectors.',
          checks: copy.checks,
        }),
        heading: german ? 'Ergebnis des lokalen Tests' : 'What the local test showed',
        codeExample: {
          label: german ? 'Lokale Ausgabe (JSON)' : 'Local output (JSON)',
          code: JSON.stringify(replay[scenario.id], null, 2),
        },
      },
      {
        id: 'screenshots',
        heading: german ? 'Aufnahmen aus der Übung' : 'Practice screenshots',
        intro: german
          ? 'Die Aufnahmen stammen aus einer Power Automate-Übung vom 11. Dezember 2026. Ein Agent nutzte dafür fiktive Daten in einer separaten Umgebung.'
          : 'These screenshots come from an agent’s Power Automate exercise on 11 December 2026. The agent used fictional data in a separate environment.',
        captures: practiceCaptures(scenario.id, lang),
        links: [{
          label: german ? 'Dokumentation bei Microsoft Learn' : 'Documentation on Microsoft Learn',
          href: scenario.source,
          external: true,
        }, powerAutomateCatalogueLink(lang)],
      },
    ],
  });
}

export const POWER_AUTOMATE_WORKFLOW_PAGES = scenarios.flatMap((scenario) => [
  detail(scenario, 'de'), detail(scenario, 'en'),
]);
