import { workflowDetailPage } from './workflow-detail';
import { workflowChecks, type WorkflowWalkthrough } from './workflow-walkthrough';
import type { PageLanguage, PageSection } from './page.types';

const paths = ['/faelle/n8n/messe-stuttgart-zeitfenster/', '/en/cases/n8n/stuttgart-unloading-slot/'] as const;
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
      ['Ankunft vergleichen', 'Im Testfall R04 verschiebt sich die Ankunft um 50 Minuten. Die neue Zeit liegt 15 Minuten nach dem Ende des Zeitfensters. Der Test zählt 09:00 Uhr noch als pünktlich, 10:00 Uhr bereits als zu spät.'],
      ['Belege prüfen', 'Stimmen Halle und Buchung überein? Liegt ein Einfahrtsschein vor? Ein Reservierungsschein allein oder Daten, die älter als 30 Minuten sind, führen zur Prüfung. Diese Altersgrenze gilt im Test für beide Quellen.'],
      ['Grund anzeigen', 'Bei R04 vermerkt n8n den Grund LATE. Die Disposition sieht Projekt, Buchungsreferenz, beide Ankunftszeiten und die verbleibenden 30 Minuten bis zum Beginn des Zeitfensters.'],
    ],
    run: 'In 3 getrennten lokalen Profilen haben wir je zwei Läufe von n8n 2.50.7 verglichen. Die 6 Ausführungen der ersten Version mit 8 Knoten lieferten dieselben Ergebnisse wie die beiden Läufe im Bild. Hier trennen zwei n8n-Knoten die Eingabe in einzelne Meldungen.',
    checks: [
      ['35 Eingaben, 32 Entscheidungen', 'Bei jedem ersten Lauf zählte ein identisches Paar nur einmal. Zwei weitere Paare enthielten je zwei verschiedene Ankunftszeiten für dieselbe Version. Jedes dieser Paare ergab einen Prüffall.'],
      ['27 zur Prüfung, 5 ohne Hinweis', 'Die Testdaten enthielten absichtlich viele Fehler. Die Verteilung sagt nichts darüber aus, wie oft solche Probleme im Betrieb auftreten.'],
      ['0 neue Hinweise bei der Wiederholung', 'Beim zweiten Lauf im selben Profil erkannte n8n alle 32 Entscheidungen wieder. Der Verlauf gilt für diesen Knoten und enthält höchstens 10.000 Werte.'],
    ],
  },
  en: {
    steps: [
      ['Compare arrival times', 'In test case R04 the truck is running 50 minutes late. Its new arrival time falls 15 minutes after the slot ends. For this test, 09:00 is on time and 10:00 is already late.'],
      ['Check the documents', 'Does the hall match the booking? Is there an entry pass? A reservation slip alone triggers a review, as does information older than 30 minutes. This age limit is a test rule for both sources.'],
      ['Show the reason', 'For R04, n8n records the reason LATE. Dispatch can see the project, booking reference, both arrival times and the 30 minutes left before the slot starts.'],
    ],
    run: 'We ran this n8n 2.50.7 test twice in each of 3 separate local profiles. The 6 executions of the original workflow with 8 nodes gave the same results as the two runs shown here. The updated workflow uses two native nodes to load and split the updates.',
    checks: [
      ['35 inputs, 32 decisions', 'On each first run, an identical pair counted once. Two other pairs each gave conflicting arrival times for the same revision. Each of those pairs produced one review item.'],
      ['27 for review, 5 without a flag', 'The test set deliberately included many errors. These counts tell us little about how often such problems occur in practice.'],
      ['0 new flags on replay', 'On the second run in the same profile, n8n recognised all 32 decisions. The history belongs to this node and holds up to 10,000 values.'],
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
      image: { src: '/workflow-evidence/n8n-lab/unloading.png', width: 2029, height: 809,
        alt: de ? 'n8n prüft 35 Zeitmeldungen und teilt die 32 Entscheidungen auf zwei Wege auf' : 'n8n checks 35 updates and routes the 32 decisions to two destinations' },
      parts: [
        { src: '/workflow-evidence/n8n-lab/unloading-branch.png', width: 609, height: 501,
          alt: de ? '27 Fälle zur Prüfung, 5 ohne Hinweis' : '27 for review, 5 without a flag' },
        { src: '/workflow-evidence/n8n-lab/unloading-rule.png', width: 1422, height: 193,
          alt: de ? 'Warum sieht die Disposition R03 und R04?' : 'Why does dispatch see R03 and R04?' },
        { src: '/workflow-evidence/n8n-lab/unloading-input.png', width: 567, height: 704,
          alt: de ? 'Eingabe für die Prüfung von R04 mit Zeitfenster und Ankunft' : 'R04 review input with slot and arrival' },
      ],
      featuredPart: 1,
      caption: de
        ? '35 Meldungen ergeben 32 Entscheidungen. Im ersten Lauf gehen 27 an die Disposition, 5 bleiben ohne Hinweis. Der untere Zweig greift bei der Wiederholung.'
        : '35 updates produce 32 decisions. The first run sends 27 to the dispatch review list and leaves 5 unflagged. Repeats take the lower branch.',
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
        ? 'Wie erfährt Ihre Disposition von einer Verspätung? Für einen Test mit Ihrem Ablauf klären wir, wo die Ankunft am Gelände steht und wie Sie eine geänderte Buchung erkennen.'
        : 'How does your team find out about delays? To test your process, we first identify where you record arrival at the venue and how you recognise a revised booking.',
    },
    sections: [{
      ...workflowChecks(lang, walkthrough),
      captures: [
        { src: '/workflow-evidence/n8n-lab/unloading-late.png', width: 885, height: 537,
          alt: de ? 'R03 und R04 gehen mit dem Grund LATE an die Disposition' : 'R03 and R04 reach dispatch with the reason LATE',
          caption: de ? 'R03 kommt genau um 10:00 Uhr, R04 um 10:15 Uhr. Beide liegen außerhalb des Zeitfensters. Die Disposition prüft den Fall.'
            : 'R03 arrives at 10:00 sharp and R04 at 10:15. Both fall outside the slot. Dispatch reviews the case.' },
        { src: '/workflow-evidence/n8n-lab/unloading-replay.png', width: 1148, height: 552,
          alt: de ? 'Bei der Wiederholung erkennt n8n 32 Entscheidungen und behält keine neue' : 'On replay n8n recognises all 32 decisions and keeps no new ones',
          caption: de ? 'Der zweite Lauf erkennt alle 32 Schlüssel im Verlauf des Knotens wieder. Die Disposition erhält keinen weiteren Prüffall.'
            : 'The second run finds all 32 keys in the node history. No new item reaches dispatch.' },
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
