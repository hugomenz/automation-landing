import type { PageLanguage, SectionItem } from './page.types';
import { workflowDetailPage } from './workflow-detail';

const paths = ['/faelle/n8n/arbeitsnachweise/', '/en/cases/n8n/work-reports/'] as const;

export function workReportCard(lang: PageLanguage): SectionItem {
  const de = lang === 'de';
  return {
    id: 'work-reports',
    title: de ? 'Arbeitsnachweise vor der Ablage prüfen' : 'Check work reports before filing',
    body: de
      ? 'Auftrag A-02 gilt für Haus 7. Im Arbeitsnachweis steht Haus 8. Wie erkennt das Büro den Fehler, obwohl die Auftragsnummer stimmt?'
      : 'Order A-02 is for Building 7. The work report says Building 8. How does the office spot the error when the order number matches?',
    link: { label: de ? 'Prüfung ansehen' : 'See the checks', href: paths[de ? 0 : 1] },
  };
}

export const WORK_REPORT_PAGES = (['de', 'en'] as const).map(lang => {
  const de = lang === 'de';
  return workflowDetailPage(lang, {
    id: 'work-reports', platform: 'n8n', paths,
    title: de ? 'Arbeitsnachweise vor der Ablage prüfen' : 'Check work reports before filing',
    summary: de
      ? 'Die Auftragsnummer stimmt, das Gebäude weicht ab. Im lokalen Test mit zwölf fiktiven Arbeitsnachweisen markiert n8n den Fall für die Einsatzleitung.'
      : 'The order number matches, but the building is wrong. In a local test with twelve fictional work reports, n8n flags the mismatch for the scheduling team.',
    status: de ? 'Lokaler Test mit Beispieldaten' : 'Local test with fictional data',
    overview: {
      evidenceKind: 'local-check',
      stages: de ? [
        ['Auftrag A-02 · Haus 7', 'Nachweis B-02 · Haus 8'],
        ['Einsatzleitung klärt den Ort'],
        ['Korrektur auf Haus 7', 'Zur Endkontrolle im Büro'],
      ] : [
        ['Order A-02 · Building 7', 'Report B-02 · Building 8'],
        ['Scheduling checks the site'],
        ['Corrected to Building 7', 'Ready for a final human check'],
      ],
      caption: de
        ? 'Erst als ich Haus 7 eintrug, bestand B-02 die Vorprüfung.'
        : 'B-02 passed after I changed Building 8 to Building 7.',
    },
    steps: de ? [
      ['Einsatz zuordnen', 'Für jeden Nachweis sucht n8n den Auftrag und prüft Gebäude, Projekt, Datum und Tätigkeit. Zwei Aufträge mit derselben Nummer stoppen den Lauf.'],
      ['Arbeitszeit nachrechnen', 'Von 8 bis 10 Uhr mit 15 Minuten Pause bleiben 105 Minuten. In einem anderen Nachweis stehen 135 Minuten für zwei Stunden ohne Pause. Diesen Fall erhält die Teamleitung.'],
      ['Kopien von Änderungen unterscheiden', 'Eine identische Kopie zählt nur einmal. Für B-11 liegen zwei Endzeiten vor, 10 Uhr und 10.30 Uhr. Beide Fassungen bleiben gemeinsam zur Klärung sichtbar.'],
    ] : [
      ['Match the visit', 'For each report, n8n checks the site, project, date and task against the order or required fields. Two orders with the same number stop the run.'],
      ['Recalculate time', 'A shift from 8 to 10 with a 15-minute break leaves 105 minutes. Another report claims 135 minutes for two hours without a break. That one goes to the team lead.'],
      ['Separate copies from revisions', 'An identical copy counts once. B-11 has two end times, 10 am and 10.30 am. The office sees both versions together in one review case.'],
    ],
    use: {
      situation: de ? 'Ein Reinigungsteam betreut mehrere Häuser. Das Büro will vor der Ablage wissen, bei wem es nachfragen muss.'
        : 'A cleaning team works across several buildings. The office needs to know whom to ask before filing a report.',
      finalStep: de ? ['Ergebnis kontrollieren', 'n8n liest die gespeicherte Prüfdatei erneut und vergleicht sie mit dem Ergebnis im Ablauf. Die Freigabe bleibt beim Büro.']
        : ['Verify the saved result', 'n8n reads the saved file back and compares it with the workflow output. The office retains final approval.'],
      integration: de ? 'Welches Feld führt bei Ihren Arbeitsnachweisen zu Rückfragen? Für den ersten Schritt reicht ein erfundenes Beispiel.'
        : 'Which field causes questions in your reports? A fictional example is enough to start.',
    },
    sections: [{
      id: 'result', layout: 'list',
      heading: de ? 'Zwölf Nachweise, acht Rückfragen' : 'Twelve reports, eight review cases',
      intro: de ? 'Lokaler Test mit n8n 2.50.7 und strukturierten Testdaten. Keine PDF-Erkennung, keine Anbindung an Kundensysteme und kein Versand.'
        : 'Local test with n8n 2.50.7 and structured test data. No PDF extraction, customer systems or outbound messages.',
      items: de ? [
        { title: '2 zur Endkontrolle, 1 Kopie, 9 auffällige Einträge', body: 'Die neun Einträge ergeben acht Rückfragen, weil die zwei Fassungen von B-11 zusammengehören. Auch fehlende Freigaben und offene Einwände führen zur Prüfung.' },
        { title: 'Nach der Korrektur blieben sieben Fälle offen', body: 'Mit Haus 7 für B-02 kamen drei Nachweise zur Endkontrolle. Bei unveränderten Eingaben war die Ergebnisdatei Byte für Byte identisch.' },
        { title: 'Ein absichtlich doppelt angelegter Auftrag stoppte den Lauf', body: 'Bei dieser separaten Fehlerprobe entstand keine neue Ergebnisdatei. Nach der Bereinigung lief die Prüfung wieder durch.' },
      ] : [
        { title: '2 ready for final review, 1 copy, 9 flagged entries', body: 'Nine entries made eight review cases because both versions of B-11 belong together. Missing approvals and open objections also require review.' },
        { title: 'Seven cases remained after correction', body: 'With B-02 corrected to Building 7, three reports reached the final check. Repeating the same input produced a byte-for-byte identical result file.' },
        { title: 'A deliberately duplicated work order stopped the run', body: 'This separate error test produced no new result file. The workflow ran successfully again after the duplicate order was removed.' },
      ],
    }],
  });
});
