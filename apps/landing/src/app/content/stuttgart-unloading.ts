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
    run: 'In 3 getrennten lokalen Profilen lief derselbe Test je zweimal. Alle 6 Ausführungen mit 8 Knoten wurden aus der Datenbank von n8n 2.50.7 ausgelesen.',
    checks: [
      ['35 Eingaben, 32 Entscheidungen', 'Bei jedem ersten Lauf zählte ein identisches Paar nur einmal. Zwei weitere Paare enthielten je zwei verschiedene Ankunftszeiten für dieselbe Version. Jedes dieser Paare ergab einen Prüffall.'],
      ['27 zur Prüfung, 5 ohne Hinweis', 'Die Testdaten enthielten absichtlich viele Fehler. Die Verteilung sagt nichts darüber aus, wie oft solche Probleme im Betrieb auftreten.'],
      ['0 neue Hinweise bei der Wiederholung', 'Beim zweiten Lauf im selben Profil erkannte n8n alle 32 Entscheidungen wieder. Auch nach dem Neustart entstand kein neuer Prüffall.'],
    ],
  },
  en: {
    steps: [
      ['Compare arrival times', 'In test case R04 the truck is running 50 minutes late. Its new arrival time falls 15 minutes after the slot ends. For this test, 09:00 is on time and 10:00 is already late.'],
      ['Check the documents', 'Does the hall match the booking? Is there an entry pass? A reservation slip alone triggers a review, as does information older than 30 minutes. This age limit is a test rule for both sources.'],
      ['Show the reason', 'For R04, n8n records the reason LATE. Dispatch can see the project, booking reference, both arrival times and the 30 minutes left before the slot starts.'],
    ],
    run: 'The same test ran twice in each of 3 separate local profiles. We read all 6 executions of the workflow with 8 nodes back from the n8n 2.50.7 database.',
    checks: [
      ['35 inputs, 32 decisions', 'On each first run, an identical pair counted once. Two other pairs each gave conflicting arrival times for the same revision. Each of those pairs produced one review item.'],
      ['27 for review, 5 without a flag', 'The test set deliberately included many errors. These counts tell us little about how often such problems occur in practice.'],
      ['0 new flags on replay', 'On the second run in the same profile, n8n recognised all 32 decisions. Even after a restart, none generated a new review item.'],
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
      evidenceKind: 'local-check',
      caption: de
        ? 'Schematische Darstellung der gespeicherten Testergebnisse je Profil. Keine Aufnahme des n8n-Editors.'
        : 'Diagram based on the saved results for each profile. This is not an n8n editor screenshot.',
      stages: de
        ? [['35 Eingaben'], ['32 Entscheidungen'], ['27 zur Prüfung', '5 ohne Hinweis'], ['Wiederholung', '0 neue Hinweise']]
        : [['35 inputs'], ['32 decisions'], ['27 for review', '5 without a flag'], ['Replay', '0 new flags']],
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
      links: [{
        label: de ? 'VisiFair-Leitfaden der Messe Stuttgart' : 'Messe Stuttgart VisiFair guide (German)',
        href: guide,
        external: true,
      }],
    }],
  });
}

export const UNLOADING_PAGES = [unloadingPage('de'), unloadingPage('en')];
