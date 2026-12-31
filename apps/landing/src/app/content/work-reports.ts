import type { PageEvidence, PageLanguage, SectionItem } from './page.types';
import { workflowDetailPage } from './workflow-detail';

const paths = ['/workflows/n8n/arbeitsnachweise/', '/en/cases/n8n/work-reports/'] as const;

function captures(de: boolean): readonly PageEvidence[] {
  function shot(file: string, width: number, height: number, alt: string, caption: string): PageEvidence {
    return { src: `/workflow-evidence/work-reports/${file}.png`, width, height, alt, caption };
  }
  return [
    shot('input', 316, 302, de ? 'Eingabedatei' : 'Input file',
      de ? 'input.json enthält Aufträge und Nachweise.' : 'input.json contains orders and reports.'),
    shot('check', 390, 488, de ? 'B-02 nennt Haus 8' : 'B-02 says Building 8',
      de ? 'A-02 gilt für Haus 7. Daher meldet n8n SITE_MISMATCH.' : 'A-02 specifies Building 7, so n8n flags SITE_MISMATCH.'),
    shot('queue', 366, 365, de ? 'Zuständig für B-02' : 'Who checks B-02?',
      de ? 'Die Prüfliste nennt die Einsatzleitung.' : 'The queue names the scheduling team (Einsatzleitung).'),
    shot('copy', 366, 275, de ? 'Kopie erkannt' : 'Duplicate detected',
      de ? 'R06 wiederholt R01 und zählt nicht erneut.' : 'R06 repeats R01 and does not count twice.'),
    shot('versions', 315, 292, de ? 'Zwei Fassungen' : 'Two versions',
      de ? 'Der Innendienst klärt R11 und R12 gemeinsam.' : 'The office reviews R11 and R12 together.'),
    shot('base', 369, 275, de ? 'Erster Lauf' : 'First run',
      de ? 'Neun Zeilen ergeben acht Rückfragen.' : 'Nine rows make eight review cases.'),
    shot('write', 316, 193, de ? 'Datei schreiben' : 'Write file',
      de ? 'Alle Ergebnisse stehen in result.json.' : 'All outcomes go into result.json.'),
    shot('read', 316, 302, de ? 'Datei lesen' : 'Read file',
      de ? 'n8n öffnet result.json erneut.' : 'n8n reopens result.json.'),
    shot('failure', 383, 275, de ? 'Prüfung gestoppt' : 'Check stopped',
      de ? 'Eine separate Testdatei enthält denselben Auftrag zweimal.' : 'A separate file lists one order twice.'),
    shot('corrected', 390, 468, de ? 'Ort korrigiert' : 'Site corrected',
      de ? 'Mit Haus 7 besteht B-02 die Prüfung.' : 'B-02 passes with Building 7.'),
    shot('seven', 366, 318, de ? 'Sieben offene Fälle' : 'Seven open cases',
      de ? 'Drei Nachweise kommen zur Endkontrolle.' : 'Three reports now await a final check.'),
    shot('replay', 366, 318, de ? 'Ausgangsdaten wiederholt' : 'Original input restored',
      de ? 'Wieder acht Fälle. exactReadback bestätigt den Dateivergleich.' : 'Eight cases again. The exactReadback flag confirms the file matches.'),
  ];
}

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
  const shots = captures(de);
  return workflowDetailPage(lang, {
    id: 'work-reports', platform: 'n8n', paths,
    title: de ? 'Arbeitsnachweise vor der Ablage prüfen' : 'Check work reports before filing',
    summary: de
      ? 'Die Auftragsnummer stimmt, das Gebäude weicht ab. Im lokalen Test mit zwölf fiktiven Arbeitsnachweisen markiert n8n den Fall für die Einsatzleitung.'
      : 'The order number matches, but the building is wrong. In a local test with twelve fictional work reports, n8n flags the mismatch for the scheduling team.',
    status: de ? 'Lokaler Test mit Beispieldaten' : 'Local test with fictional data',
    overview: {
      evidenceKind: 'n8n-editor',
      image: { src: '/workflow-evidence/work-reports/canvas.png', width: 2173, height: 244,
        alt: de ? 'n8n vom manuellen Start bis zum Dateivergleich'
          : 'n8n from manual start to file comparison' },
      parts: [shots[1], shots[2], shots[10]], featuredPart: 1,
      caption: de ? 'Die zehn Schritte im lokalen Test. Die Einsatzleitung klärt die Hausnummer.'
        : 'Ten steps in the local test. Scheduling checks the building number.',
    },
    steps: de ? [
      ['Einsatz zuordnen', 'n8n prüft Auftrag, Gebäude, Projekt, Datum und Tätigkeit.'],
      ['Arbeitszeit nachrechnen', 'Von 8 bis 10 Uhr mit 15 Minuten Pause bleiben 105 Minuten. In einem anderen Nachweis stehen 135 Minuten für zwei Stunden ohne Pause. Diesen Fall erhält die Teamleitung.'],
      ['Kopien von Änderungen unterscheiden', 'Eine identische Kopie zählt nur einmal. Für B-11 liegen zwei Endzeiten vor, 10 Uhr und 10.30 Uhr. Beide Fassungen bleiben gemeinsam zur Klärung sichtbar.'],
    ] : [
      ['Match the visit', 'n8n checks the order, building, project, date and task.'],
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
      intro: de ? 'Lokaler Test mit n8n 2.50.7 und fiktiven JSON-Daten. Alle Ergebnisse stehen in einer Datei. Der Ablauf liest keine PDFs, greift auf kein Kundensystem zu und versendet nichts.'
        : 'Local test with n8n 2.50.7 and fictional JSON data. All outcomes go into one file. The workflow reads no PDFs, connects to no customer systems and sends no messages.',
      captures: shots,
      items: de ? [
        { title: '2 zur Endkontrolle, 1 Kopie, 9 auffällige Einträge', body: 'Beide Fassungen von B-11 bilden einen Fall. Auch fehlende Freigaben und Einwände bleiben offen.' },
        { title: 'Stopp bei doppelter Auftragsnummer', body: 'Für diese Probe legte ich die vorige Datei beiseite. Es entstand keine neue.' },
        { title: 'Sieben Fälle nach der Korrektur', body: 'Mit eindeutigen Aufträgen und Haus 7 für B-02 lief die Prüfung durch. Die ursprünglichen Eingaben ergaben erneut eine bytegleiche Datei.' },
      ] : [
        { title: '2 ready for a final check, 1 copy, 9 flagged entries', body: 'Both versions of B-11 form one case. Missing approvals and objections also require review.' },
        { title: 'A duplicate order number stopped the run', body: 'I set the previous file aside for this test. No new file appeared.' },
        { title: 'Seven cases after correction', body: 'With unique orders and Building 7 for B-02 the run succeeded. Repeating the original input gave a byte-for-byte match.' },
      ],
    }],
  });
});
