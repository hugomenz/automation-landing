import { labImage } from './n8n-lab-image';
import { workflowDetailPage } from './workflow-detail';
import { workflowChecks, type WorkflowWalkthrough } from './workflow-walkthrough';
import type { PageLanguage, PageSection } from './page.types';

const paths = ['/workflows/n8n/messe-stuttgart-zeitfenster/', '/en/cases/n8n/stuttgart-unloading-slot/'] as const;
const guide = 'https://www.messe-stuttgart.de/ausstellerservice/logistik/auf-abbaulogistik-einfahrtregelung/visifair-leitfaden/';

export function unloadingSection(lang: PageLanguage): PageSection {
  const de = lang === 'de';
  return {
    id: 'trade-fair',
    heading: de ? 'Messelogistik' : 'Trade fair logistics',
    layout: 'cards',
    items: [{
      id: 'stuttgart-unloading',
      title: de ? 'Entladezeit an der Messe Stuttgart prüfen' : 'Check an unloading slot at Messe Stuttgart',
      body: de
        ? 'Der Lkw kommt um 10:15 Uhr. Das Zeitfenster endet um 10:00 Uhr. Wie früh erkennt die Disposition den Konflikt im lokalen Test?'
        : 'The truck is due at 10:15. Its slot ends at 10:00. How much time does dispatch have to act in this local test?',
      link: { label: de ? 'Zeitvergleich ansehen' : 'Compare arrival times', href: paths[de ? 0 : 1] },
    }],
  };
}

const walkthroughs: Record<PageLanguage, WorkflowWalkthrough> = {
  de: {
    steps: [
      ['Ankunft vergleichen', 'R04 verspätet sich um 50 Minuten. 09:00 Uhr gilt als pünktlich, 10:00 Uhr als zu spät.'],
      ['Belege prüfen', 'Halle und Buchung müssen passen. Ein Reservierungsschein ersetzt keinen Einfahrtsschein. Beide Quellen dürfen im Test höchstens 30 Minuten alt sein.'],
      ['Grund anzeigen', 'R04 erscheint mit LATE, Buchungsreferenz, beiden Ankunftszeiten und 30 Minuten Vorlauf.'],
    ],
    run: 'In 3 getrennten lokalen Profilen ergaben 6 Ausführungen mit 8 Knoten dieselben Ergebnisse wie die zwei gezeigten Läufe mit 9 Knoten in n8n 2.50.7.',
    checks: [
      ['35 Eingaben, 32 Entscheidungen', 'Ein identisches Paar zählt einmal. Zwei Paare mit widersprüchlichen Zeiten für dieselbe Version ergeben je einen Prüffall.'],
      ['27 zur Prüfung, 5 ohne Hinweis', 'Die vielen Fehler sind Teil des Tests. Daraus lässt sich keine Fehlerquote ableiten.'],
      ['0 neue Hinweise bei der Wiederholung', 'Der Knoten speichert bis zu 10.000 Werte. Alle 32 Schlüssel waren noch vorhanden.'],
    ],
  },
  en: {
    steps: [
      ['Compare arrival times', 'R04 slips by 50 minutes. The test accepts 09:00 but flags 10:00 as late.'],
      ['Check the documents', 'The hall must match the booking. An entry pass is required. The test flags either source if older than 30 minutes.'],
      ['Show the reason', 'Dispatch sees LATE for R04, the booking reference, both arrival times and 30 minutes to act.'],
    ],
    run: 'Across 3 separate local profiles, 6 executions with 8 nodes matched the two runs shown here with 9 nodes in n8n 2.50.7.',
    checks: [
      ['35 inputs, 32 decisions', 'An identical pair counts once. Two pairs with conflicting times for the same revision each need one review.'],
      ['27 for review, 5 without a flag', 'Deliberate errors in this sample cannot predict real error rates.'],
      ['0 new flags on replay', 'The node stores up to 10,000 values. All 32 keys were still present.'],
    ],
  },
};

function unloadingPage(lang: PageLanguage) {
  const de = lang === 'de';
  const walkthrough = walkthroughs[lang];
  return workflowDetailPage(lang, {
    id: 'stuttgart-unloading',
    platform: 'n8n',
    paths,
    title: de ? 'Passt der Lkw noch ins Zeitfenster?' : 'Will the truck still make its unloading slot?',
    summary: de
      ? 'Um 08:30 Uhr erfährt die Disposition, dass der Lkw um 10:15 statt um 09:25 Uhr an der Messe Stuttgart ankommt. Gebucht ist die Entladung von 09:00 bis 10:00 Uhr.'
      : 'At 08:30, dispatch learns that a truck due at Messe Stuttgart at 09:25 will arrive at 10:15. Its unloading slot runs from 09:00 to 10:00.',
    status: de ? 'Lokaler Test mit fiktiven Daten' : 'Local test with synthetic data',
    overview: {
      evidenceKind: 'n8n-editor',
      image: labImage('unloading', 2029, 809,
        de ? 'n8n prüft Zeitmeldungen und erkennt Wiederholungen' : 'n8n checks arrival updates and detects repeats'),
      parts: [
        labImage('unloading-branch', 609, 501,
          de ? '27 Fälle zur Prüfung, 5 ohne Hinweis' : '27 for review, 5 without a flag'),
        labImage('unloading-rule', 1422, 193,
          de ? 'Warum sieht die Disposition R03 und R04?' : 'Why does dispatch see R03 and R04?'),
        labImage('unloading-input', 567, 704,
          de ? 'Berechnete Entscheidung R04 vor der Wiederholungsprüfung' : 'Calculated R04 decision before the repeat check'),
      ],
      featuredPart: 1,
      caption: de
        ? '35 Meldungen ergeben 32 Entscheidungen. Wiederholungen folgen dem unteren Zweig.'
        : '35 updates lead to 32 decisions. Repeats take the lower branch.',
      resultPanel: {
        label: de ? 'R04 · Messe Stuttgart' : 'R04 · Messe Stuttgart',
        outcome: de ? '15 Minuten zu spät' : '15 minutes too late',
        rows: de
          ? [['Zeitfenster', '09:00–10:00'], ['Neue Ankunft', '10:15'], ['Grund', 'LATE']]
          : [['Slot', '09:00–10:00'], ['New arrival', '10:15'], ['Reason', 'LATE']],
      },
    },
    steps: walkthrough.steps,
    use: {
      situation: de
        ? 'Bis zum Beginn bleiben 30 Minuten. Laut Leitfaden der Messe Stuttgart lässt sich die Buchung bis dahin je nach Verfügbarkeit ändern.'
        : 'Dispatch has 30 minutes before the slot starts. The venue guide allows changes until then, subject to availability.',
      finalStep: de
        ? ['Verfügbarkeit selbst klären', 'Rentman und VisiFair waren nicht angebunden. Der Test nahm keine Buchungen vor, verschickte keine Nachrichten und erteilte keine Einfahrtserlaubnis.']
        : ['Check availability manually', 'Rentman and VisiFair were not connected. The test made no bookings, sent no messages and did not authorise entry.'],
      integration: de
        ? 'Wo sieht Ihre Disposition die neue Ankunftszeit und Änderungen an der Buchung?'
        : 'Where can dispatch check delays, new arrival times and booking changes?',
    },
    sections: [{
      ...workflowChecks(lang, walkthrough),
      captures: [
        labImage('unloading-late', 885, 537,
          de ? 'R03 und R04 mit LATE' : 'R03 and R04 flagged LATE',
          de ? 'R03 kommt um 10:00 Uhr, R04 um 10:15 Uhr. Beide verpassen das Zeitfenster.'
            : 'R03 at 10:00 and R04 at 10:15 both miss the slot.'),
        labImage('unloading-replay', 1148, 552,
          de ? '32 Wiederholungen im Verlauf' : '32 matching entries in the node history',
          de ? 'Im zweiten Lauf kommt kein neuer Prüffall hinzu.'
            : 'The second run adds no new review items.'),
      ],
      links: [{
        label: de ? 'VisiFair-Leitfaden der Messe Stuttgart' : 'Messe Stuttgart VisiFair guide (German)',
        href: guide,
        external: true,
      }],
    }],
  });
}

export const UNLOADING_PAGES = [unloadingPage('de'), unloadingPage('en')];
