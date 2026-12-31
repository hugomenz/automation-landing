import { workflowDetailPage } from './workflow-detail';
import { workflowChecks } from './workflow-walkthrough';
import type { PageImage, PageLanguage, PagePath, SectionItem } from './page.types';

interface Copy {
  card: string;
  title: string;
  result: string;
  question: string;
  limit: string;
  contact: string;
  captions: readonly string[];
}

interface SalesCheck {
  id: string;
  paths: readonly [PagePath, PagePath];
  series: string;
  runs: string;
  sizes: readonly (readonly [number, number])[];
  de: Copy;
  en: Copy;
}

// Original n8n crops in display order. The first image is the graph.
const checks: readonly SalesCheck[] = [
  {
    id: 'hubspot-meeting-deadline',
    paths: ['/workflows/hubspot/termin-und-frist/', '/en/cases/hubspot/meeting-deadline/'],
    series: 'B',
    runs: '3 / 4',
    sizes: [[1285, 425], [285, 380], [473, 143], [285, 380], [473, 143]],
    de: {
      card: 'Termine mit Aufgabenfristen vergleichen',
      title: 'Liegt die Frist nach dem Termin?',
      result: 'T02 lag 73 Stunden vor dem geplanten Ende von M02. T03 lag zwei Stunden nach dem geplanten Ende von M03.',
      question: 'Passt die Frist zur geplanten Nachbereitung?',
      limit: 'Pro Kontakt genau ein Termin und eine Aufgabe. Die Zuordnung erfolgt über den Kontakt. Direkter Bezug und Teilnahme sind unbekannt.',
      contact: 'Welche Frist soll nach einem Termin gelten?',
      captions: [
        'Zwei Termine und zwei Aufgaben. Der Kontakt verbindet die Listen.',
        'K02 · Aufgabe fällig am 1. Dezember. Geplantes Terminende am 4. Dezember.',
        'T02 · Der Vertrieb prüft die frühe Frist.',
        'K03 · Terminende um 17:24 Uhr, Fälligkeit um 19:24 Uhr (UTC).',
        'T03 · Die Frist liegt zwei Stunden später.',
      ],
    },
    en: {
      card: 'Compare meetings and task deadlines',
      title: 'Is the task due after the meeting?',
      result: 'T02 was due 73 hours before the scheduled end of M02. T03 was due two hours after the scheduled end of M03.',
      question: 'Does the deadline leave time for follow-up?',
      limit: 'Each contact had one task and one meeting. The match uses the contact. A direct link and attendance remain unverified.',
      contact: 'When should a follow-up task be due?',
      captions: [
        'Two meetings and two tasks, matched by contact.',
        'K02 · Task due on 1 December. Meeting scheduled to end on 4 December.',
        'T02 · The early deadline needs review.',
        'K03 · Scheduled end at 17:24 and task due at 19:24 UTC.',
        'T03 · The task is due two hours later.',
      ],
    },
  },
  {
    id: 'hubspot-list-replay',
    paths: ['/workflows/hubspot/kontaktliste-wiederholen/', '/en/cases/hubspot/repeat-contact-list/'],
    series: 'C',
    runs: '9 / 10',
    sizes: [[1285, 425], [473, 225], [473, 198], [473, 198], [473, 198]],
    de: {
      card: 'Doppelte Kontaktzeilen vor der Übergabe erkennen',
      title: 'Was passiert beim zweiten Durchlauf?',
      result: 'Vier Zeilen, drei Schlüssel. Beim zweiten Lauf waren drei bekannt und null neu.',
      question: 'Würde eine erneute Übergabe dieselben Zeilen weiterreichen?',
      limit: 'K02 wurde nur in der lokalen Liste absichtlich wiederholt. n8n vergleicht exakte Kürzel mit bis zu 10.000 Schlüsseln im Knotenverlauf. Keine Dublettensuche im CRM.',
      contact: 'Welcher Schlüssel bleibt bei wiederholten Listen gleich?',
      captions: [
        'Erst die Liste prüfen, dann mit früheren Läufen vergleichen.',
        'K02 steht in Zeile 2 und in der zusätzlichen Testzeile 4.',
        'Die erste Zeile für K02 bleibt. Drei Kürzel sind übrig.',
        'Lauf 9 · Drei neue Kürzel.',
        'Lauf 10 · Drei bekannt, kein neues Kürzel.',
      ],
    },
    en: {
      card: 'Catch repeated rows in a contact list',
      title: 'What happens if the same list runs twice?',
      result: 'Four rows, three keys. The replay found three known keys and zero new ones.',
      question: 'Would rerunning the list pass the same rows on again?',
      limit: 'We deliberately repeated K02 in the local list. n8n checks exact aliases against up to 10,000 keys in the node history. This does not identify duplicate CRM contacts.',
      contact: 'Which key stays the same across lists?',
      captions: [
        'Check each batch, then compare it with previous runs.',
        'K02 appears in row 2 and the added test row 4.',
        'The first K02 row stays. Three keys remain.',
        'Run 9 · Three new keys.',
        'Run 10 · Three known keys, zero new ones.',
      ],
    },
  },
  {
    id: 'hubspot-overdue-tasks',
    paths: ['/workflows/hubspot/offene-aufgaben/', '/en/cases/hubspot/overdue-tasks/'],
    series: 'A',
    runs: '5 / 6',
    sizes: [[1285, 546], [285, 284], [473, 171], [473, 171], [473, 143]],
    de: {
      card: 'Überfällige Aufgaben ohne Zuständigkeit finden',
      title: 'Welche Aufgaben brauchen einen Verantwortlichen?',
      result: 'T02 und T03 waren am 28. Dezember um 05:00 Uhr (UTC) überfällig und ohne Zuständigkeit.',
      question: 'Welche Aufgaben muss das Team noch verteilen?',
      limit: 'Der HubSpot-Filter lieferte dieselben zwei Aufgaben. Die drei TEST-Zeilen sind lokale Kontrollen.',
      contact: 'Wer prüft offene Aufgaben in Ihrem Team?',
      captions: [
        'Fünf Zeilen verteilen sich auf drei Listen.',
        'T02 · Fällig am 1. Dezember, noch nicht begonnen.',
        'T02 und T03 · Zuständigkeit klären.',
        'TEST-zu ist erledigt. TEST-neu ist noch nicht fällig.',
        'TEST-Team · Die Aufgabe ist bereits vergeben.',
      ],
    },
    en: {
      card: 'Find overdue tasks without an owner',
      title: 'Which overdue tasks need an owner?',
      result: 'T02 and T03 were overdue and unassigned at 05:00 UTC on 28 December.',
      question: 'Which tasks still need an owner?',
      limit: 'The HubSpot filter found the same two tasks. The three TEST rows are local controls.',
      contact: 'Who checks outstanding tasks on your team?',
      captions: [
        'Five rows follow three routes.',
        'T02 · Due on 1 December and still unstarted.',
        'T02 and T03 · Review ownership.',
        'TEST-zu is complete. TEST-neu is due later.',
        'TEST-Team · This task already has an owner.',
      ],
    },
  },
  {
    id: 'hubspot-lead-owner',
    paths: ['/workflows/hubspot/lead-zustaendigkeit/', '/en/cases/hubspot/lead-ownership/'],
    series: 'D',
    runs: '1 / 2',
    sizes: [[1094, 440], [473, 198], [473, 171], [473, 143]],
    de: {
      card: 'Leads ohne zuständige Person finden',
      title: 'Wer übernimmt diese Leads?',
      result: 'K02 und K03 haben keine zuständige Person. K01 ist bereits zugeordnet.',
      question: 'Welche Kontakte sind noch niemandem zugeordnet?',
      limit: 'Der HubSpot-Filter fand dieselben zwei Kontakte in der Phase „Lead“. „Team A“ ist ein Platzhalter für eine vorhandene Zuweisung.',
      contact: 'Wer prüft neue Leads?',
      captions: [
        'Drei Kontakte mit und ohne Zuständigkeit.',
        'K01 ist zugeordnet. Bei K02 und K03 fehlt die zuständige Person.',
        'K02 und K03 · Zuständigkeit klären.',
        'K01 · Bestehende Zuweisung beibehalten.',
      ],
    },
    en: {
      card: 'Find leads without an owner',
      title: 'Which leads still need an owner?',
      result: 'K02 and K03 need an owner. K01 already has one.',
      question: 'Which contacts still need an owner?',
      limit: 'The HubSpot filter found the same two contacts in the lead stage. “Team A” is an alias for an existing owner.',
      contact: 'Who reviews new leads?',
      captions: [
        'Separate contacts by ownership.',
        'K01 has an owner. K02 and K03 have none.',
        'K02 and K03 · Review ownership.',
        'K01 · Keep the current assignment.',
      ],
    },
  },
  {
    id: 'hubspot-note-check',
    paths: ['/workflows/hubspot/notiz-und-aufgabe/', '/en/cases/hubspot/note-and-task/'],
    series: 'E',
    runs: '7 / 8',
    sizes: [[1285, 425], [285, 222], [473, 143], [473, 143]],
    de: {
      card: 'Offene Aufgaben zum Kontakt einer Notiz prüfen',
      title: 'Hat der Kontakt eine offene Aufgabe?',
      result: 'Der Kontakt K01 hat eine Notiz und keine Aufgabe. Ob etwas zu tun ist, entscheidet ein Mensch.',
      question: 'Muss jemand nachfassen?',
      limit: 'Die Prüfung verwendet den Kontakt und die Zeit der Notiz. Sie wertet den Text nicht aus. TEST-N und TEST-T sind lokale Vergleichsdaten.',
      contact: 'Wer entscheidet über den nächsten Schritt?',
      captions: [
        'Die Prüfung vergleicht Notizen und Aufgaben je Kontakt.',
        'N01 · Eine Notiz für K01 vom 1. Dezember.',
        'K01 · Keine Aufgabe gefunden. Nächsten Schritt klären.',
        'TEST-N · Im Vergleichsfall ist eine Aufgabe offen.',
      ],
    },
    en: {
      card: 'Check for an open task on a contact with a note',
      title: 'Does the contact have an open task?',
      result: 'K01 has a note and no task. A person decides whether to follow up.',
      question: 'Does someone need to follow up?',
      limit: 'The check uses the contact and note timestamp. It does not interpret the text. TEST-N and TEST-T are local controls.',
      contact: 'Who decides on the next step?',
      captions: [
        'Compare notes and tasks by contact.',
        'N01 · A note for K01 dated 1 December.',
        'K01 · No task found. Review the next step.',
        'TEST-N · The control has an open task.',
      ],
    },
  },
];

export function hubSpotCards(lang: PageLanguage): SectionItem[] {
  return checks.map(check => ({
    id: check.id,
    title: check[lang].card,
    link: {
      label: lang === 'de' ? 'Test ansehen' : 'See test',
      href: check.paths[lang === 'de' ? 0 : 1],
    },
  }));
}

export const HUBSPOT_PAGES = checks.flatMap(check =>
  (['de', 'en'] as const).map(lang => {
    const de = lang === 'de';
    const copy = check[lang];
    const [image, ...outputs] = check.sizes.map(([width, height], i): PageImage => ({
      src: `/workflow-evidence/hubspot/${check.series}0${i + 1}.png`,
      width, height, doubleZoom: true,
      alt: copy.captions[i],
    }));
    const steps = [
      [de ? 'Testdaten lesen' : 'Read test data', de
        ? 'Der Konnektor liest fiktive Daten aus einem HubSpot-Entwicklertestkonto.'
        : 'The connector reads fictional records from a HubSpot developer test account.'],
      [de ? 'Manuell übertragen' : 'Transfer by hand', de
        ? 'Wir ersetzen IDs durch Kürzel und übertragen die Testzeilen von Hand in n8n.'
        : 'We replace IDs with aliases and copy the test rows into n8n by hand.'],
    ] as const;
    const replay = check.series === 'C'
      ? (de ? 'Drei bekannte Schlüssel, null neue.' : 'Three known keys, zero new keys.')
      : (de ? 'Beide Läufe ergaben dieselbe Zuordnung.' : 'Both runs classified the rows the same way.');
    const results = workflowChecks(lang, {
      steps,
      run: `n8n 2.50.7 · ${de ? 'Läufe' : 'Runs'} ${check.runs}`,
      checks: [
        [de ? 'Zweiter Lauf' : 'Second run', replay],
        [de ? 'Testumfang' : 'Scope', de
          ? 'Keine direkte Anbindung, keine CRM-Änderung und kein Versand. Die Nachfrage wurde nicht geprüft.'
          : 'No direct connection, CRM changes or messages sent. Customer demand was not tested.'],
      ],
    });
    return workflowDetailPage(lang, {
      id: check.id,
      paths: check.paths,
      platform: 'n8n',
      status: de ? 'HubSpot DevTest · manuelle Übergabe' : 'HubSpot DevTest · manual transfer',
      title: copy.title,
      summary: copy.result,
      overview: {
        image, evidenceKind: 'n8n-editor',
        caption: de ? 'Alle Aufnahmen zeigen n8n. Die HubSpot-Oberfläche ist nicht abgebildet.'
          : 'All screenshots show n8n. The HubSpot interface is not shown.',
      },
      steps,
      use: {
        situation: copy.question,
        finalStep: [de ? 'Ergebnis prüfen' : 'Review the result', copy.limit],
        integration: copy.contact,
      },
      sections: [{ ...results, captures: outputs.map(output => ({ ...output, caption: output.alt })) }],
    });
  }),
);
