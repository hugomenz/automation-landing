import type { PageEvidence, PageLanguage } from './page.types';
import type replay from './power-automate-proof.fixture.json';

const labels = {
  input: ['Input', 'Eingang'],
  decision: ['Decision', 'Entscheidung'],
  before: ['Before', 'Vorher'],
  after: ['After', 'Nachher'],
  run: ['Run summary', 'Durchlauf'],
  edge: ['Edge case', 'Sonderfall'],
} as const;

type Capture = readonly [keyof typeof labels, number, number, string, string];

const excerpts: Record<keyof typeof replay, readonly Capture[]> = {
  'form-intake': [
    ['input', 593, 129, 'Response 1 asks for a printer label at reception.', 'Antwort 1 meldet ein fehlendes Druckeretikett am Empfang.'],
    ['decision', 516, 120, 'The three paths are create, missing information and duplicate.', 'Drei Fälle führen zu einem Eintrag, einer Rückfrage oder einer erkannten Dublette.'],
    ['before', 593, 57, 'The list has no matching row yet.', 'Die Liste enthält noch keinen Treffer.'],
    ['after', 621, 183, 'FORM-PORTFOLIO-1 appears once with the status Open.', 'FORM-PORTFOLIO-1 erscheint einmal mit dem Status Open.'],
    ['run', 581, 201, 'Three lookups produced one saved row.', 'Drei Abfragen ergaben eine gespeicherte Zeile.'],
    ['edge', 594, 111, 'Reading response 1 again found one existing row.', 'Beim erneuten Abruf von Antwort 1 gab es bereits einen Eintrag.'],
  ],
  'attachment-intake': [
    ['input', 594, 345, 'Two unsent drafts contain a text file and a CSV file.', 'Zwei Entwürfe enthalten eine Textdatei und eine CSV-Datei.'],
    ['decision', 581, 93, 'The text rule accepts one file and leaves one for review.', 'Die Regel akzeptiert eine Datei und gibt eine zur Prüfung.'],
    ['before', 501, 81, 'The library already holds a file while the log is empty.', 'In der Bibliothek liegt eine Datei, das Protokoll ist leer.'],
    ['after', 501, 80, 'The first log entry shows MAIL-601 as Saved.', 'Der erste Eintrag zeigt MAIL-601 mit dem Status Saved.'],
    ['run', 501, 201, 'The summary lists two drafts read and one saved file.', 'Die Übersicht zeigt zwei gelesene Entwürfe und eine gespeicherte Datei.'],
    ['edge', 621, 93, 'The CSV from MAIL-602 has the status Review.', 'Die CSV-Datei aus MAIL-602 hat den Status Review.'],
  ],
  'document-routing': [
    ['input', 593, 453, 'The file list names three examples and four required fields.', 'Die Liste zeigt drei Beispiele und vier Pflichtfelder.'],
    ['decision', 593, 93, 'The field and date checks separate one valid file from two review cases.', 'Die Prüfung trennt eine gültige Datei von zwei Prüffällen.'],
    ['before', 516, 40, 'One matching row already exists.', 'Ein passender Eintrag ist schon vorhanden.'],
    ['after', 501, 120, 'The register has three matches. DOC-301 is Valid.', 'Das Register enthält drei Treffer. DOC-301 trägt den Status Valid.'],
    ['run', 593, 111, 'Three saved rows include two marked for review.', 'Zwei der drei gespeicherten Zeilen erfordern eine Prüfung.'],
    ['edge', 501, 160, 'The review list identifies DOC-302 and DOC-303.', 'Die Prüfliste nennt DOC-302 und DOC-303.'],
  ],
  'reconciliation': [
    ['input', 593, 183, 'Expected and Delivered use the Reference ID column.', 'Expected und Delivered verwenden die Spalte Reference ID.'],
    ['decision', 621, 273, 'R-101 occurs twice. R-102 has no delivery.', 'R-101 kommt zweimal vor. Zu R-102 fehlt die Lieferung.'],
    ['before', 594, 57, 'The register starts with zero matches.', 'Das Register enthält anfangs keinen Treffer.'],
    ['after', 581, 633, 'Six rows show both comparisons and the four differences.', 'Sechs Zeilen zeigen beide Vergleiche und vier Abweichungen.'],
    ['run', 593, 111, 'The summary names both tables and the six recorded rows.', 'Die Übersicht nennt beide Tabellen und sechs gespeicherte Zeilen.'],
    ['edge', 581, 291, 'Both totals are three, even with two different IDs out of balance.', 'Trotz zweier Abweichungen beträgt die Summe auf beiden Seiten drei.'],
  ],
  'review-queue': [
    ['input', 594, 579, 'Four manual choices include the same decision key twice.', 'Unter vier Eingaben kommt dieselbe Entscheidungsnummer zweimal vor.'],
    ['decision', 593, 111, 'Accept and Return pass. Resolve and the repeat do not.', 'Accept und Return sind zulässig. Resolve und die Wiederholung werden übersprungen.'],
    ['before', 593, 309, 'All three requests start in Awaiting review.', 'Alle drei Anfragen warten auf Prüfung.'],
    ['after', 581, 525, 'Two statuses changed. REV-503 is still waiting.', 'Zwei Status haben sich geändert. REV-503 wartet weiter.'],
    ['run', 581, 183, 'The history contains two entries for the four choices.', 'Zu vier Eingaben enthält der Verlauf zwei Einträge.'],
    ['edge', 516, 120, 'The invalid transition and repeat leave the count at two.', 'Nach ungültiger Eingabe und Wiederholung bleibt es bei zwei Einträgen.'],
  ],
  'duplicate-recovery': [
    ['input', 593, 129, 'GUARD-601 is submitted twice. GUARD-602 uses an invalid column.', 'GUARD-601 kommt zweimal an. GUARD-602 verwendet eine falsche Spalte.'],
    ['decision', 593, 93, 'One existing GUARD-601 row stops the second write.', 'Ein vorhandener Eintrag für GUARD-601 verhindert die zweite Anlage.'],
    ['before', 593, 75, 'Neither request is in the register yet.', 'Beide Anfragen fehlen anfangs im Register.'],
    ['after', 593, 237, 'One open row appears for each key.', 'Zu jedem Schlüssel steht eine offene Zeile im Register.'],
    ['run', 593, 111, 'The summary records the failed write and two final rows.', 'Die Übersicht zeigt den Schreibfehler und zwei Zeilen am Ende.'],
    ['edge', 594, 183, 'GUARD-602 had zero matches before the successful retry.', 'Vor dem erfolgreichen zweiten Versuch gab es für GUARD-602 keinen Treffer.'],
  ],
  'overdue-tasks': [
    ['input', 593, 111, 'The test date is 10 December 2026 for all three tasks.', 'Der Stichtag für alle drei Aufgaben ist der 10. Dezember 2026.'],
    ['decision', 501, 120, 'The filter selects TASK-701.', 'Der Filter wählt TASK-701 aus.'],
    ['before', 593, 435, 'All three flags start as false.', 'Anfangs stehen alle drei Markierungen auf false.'],
    ['after', 593, 417, 'Only TASK-701 has its overdue flag set.', 'Nur TASK-701 trägt die Markierung für überfällige Aufgaben.'],
    ['run', 581, 93, 'The first pass changed one of three tasks.', 'Der erste Durchlauf änderte eine von drei Aufgaben.'],
    ['edge', 501, 120, 'The same date now gives zero changes.', 'Am selben Stichtag gibt es jetzt keine Änderung mehr.'],
  ],
  'operations-summary': [
    ['input', 593, 93, 'The reporting date sets the name Operations-2026-12-10.txt.', 'Aus dem Stichtag ergibt sich der Name Operations-2026-12-10.txt.'],
    ['decision', 593, 75, 'The first pass chooses to create the daily report.', 'Beim ersten Durchlauf soll der Tagesbericht angelegt werden.'],
    ['before', 593, 75, 'No file matches the date yet.', 'Zum Stichtag gibt es noch keine Datei.'],
    ['after', 593, 93, 'One file matches the dated name.', 'Eine Datei trägt den Namen mit dem Stichtag.'],
    ['run', 581, 183, 'The report lists TASK-701 and TASK-703 as open.', 'Der Bericht nennt TASK-701 und TASK-703 als offen.'],
    ['edge', 595, 111, 'The repeat keeps the original file. Both counts are one.', 'Die Wiederholung behält das Original. Vorher und nachher ist es eine Datei.'],
  ],
};

export function practiceCaptures(id: keyof typeof replay, lang: PageLanguage): readonly PageEvidence[] {
  return excerpts[id].map(([role, width, height, en, de]) => {
    const title = labels[role][lang === 'en' ? 0 : 1];
    const caption = lang === 'en' ? en : de;
    return {
      src: `/workflow-evidence/power-automate/${id}-${role}.png`,
      width,
      height,
      title,
      caption,
      alt: `${title} — ${caption}`,
    };
  });
}
