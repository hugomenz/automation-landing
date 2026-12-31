import { workflowDetailPage } from './workflow-detail';
import { workflowChecks } from './workflow-walkthrough';
import type { PageImage, PageLanguage, PagePath, SectionItem } from './page.types';
import proof from './make-batch-proof.json';

export const MAKE_BATCH_PATHS = {
  'make-installation': ['/workflows/make/montagetermin/', '/en/cases/make/installation-date/'],
  'make-extra-cleaning': ['/workflows/make/sonderreinigung/', '/en/cases/make/extra-cleaning/'],
  'make-drying': ['/workflows/make/trocknungsbelege/', '/en/cases/make/drying-records/'],
  'make-rental': ['/workflows/make/mietbuehne/', '/en/cases/make/shared-lift/'],
} as const satisfies Record<keyof typeof proof, readonly [PagePath, PagePath]>;

type Row = readonly [string, string];
type Text = {
  title: string;
  summary: string;
  situation: string;
  read: string;
  compare: string;
  review: string;
  check: Row;
  exception: Row;
  limit: string;
  question: string;
  output: readonly string[];
};

interface Batch {
  id: keyof typeof proof;
  labels: readonly string[];
  de: Text;
  en: Text;
}

// One duplicate in each synthetic batch. Values follow the order in the Make output.
const batches: readonly Batch[] = [
  {
    id: 'make-installation',
    labels: ['V7 r1 · 12.02', 'V7 r2 · 14.02', 'V7 r3 · 14.02', 'V7 r4 · 14.02'],
    de: {
      title: 'Gilt die Zusage für den neuen Montagetermin?',
      summary: 'Der Fenstereinbau verschiebt sich vom 12. auf den 14. Februar. Wer muss noch einmal bestätigen, dass der Zugang frei und der Putz fertig ist?',
      situation: 'Der Hausmeister schließt am vereinbarten Tag auf. Für den Putz gibt es eine eigene Fertigmeldung. Bei einer Verschiebung können beide Angaben unterschiedlich lange gelten.',
      read: 'Für Auftrag V7 enthält jede Zeile den Montagetermin, die Zusage für den Zugang und zwei vorgegebene Meldungen zum Putz.',
      compare: 'Beim Zugang müssen Datum und Terminstand stimmen. Von zwei vorgegebenen Meldungen zählt die höhere Revisionsnummer. Bei gleichem Stand mit widersprüchlichen Angaben bleibt eine Rückfrage.',
      review: 'Die Montageleitung klärt zuerst offene Vorarbeiten. Ist der Putz fertig, prüft sie die Zusage für den Zugang. Sie entscheidet selbst über die Fahrt.',
      check: ['Vom 12. auf den 14. Februar', 'In r1 stimmen die Angaben. In r2 gilt die Zusage noch für den 12. Februar. Nur beim Hausmeister muss das Büro erneut nachfragen.'],
      exception: ['Eine Korrektur zum Putz', 'In r3 ist der Zugang geklärt. Fassung 2 meldet den Putz als offen, Fassung 1 als fertig. Eine doppelte Eingabe im selben Stapel erzeugte nur eine Prüfzeile.'],
      limit: 'In r4 ändert sich nur der Terminstand. Auch dann verlangt die Testregel eine neue Zusage. Weder ein Kalender noch die zeitliche Reihenfolge eingehender Nachrichten wurden geprüft.',
      question: 'Welche Zusage müssen Sie beim Verschieben eines Montagetermins erneuern?',
      output: ['Leitung prüft', 'Zugang neu bestätigen', 'Putzstatus klären', 'Zugang neu bestätigen'],
    },
    en: {
      title: 'Does access still hold for the new installation date?',
      summary: 'A window installation moves from 12 to 14 February. The office checks which confirmation it needs again, site access or the plastering work.',
      situation: 'The caretaker agreed to unlock the building on a particular day. The plasterer reported separately. Changing the date affects each confirmation differently.',
      read: 'Each row for job V7 contains a date, an access confirmation and two supplied versions of the plastering report.',
      compare: 'Access must match the date and appointment revision. The higher of the two plastering revision numbers takes precedence. Conflicting reports at the same revision require clarification.',
      review: 'The installation lead checks unfinished work first, then verifies access and decides whether to send the team.',
      check: ['Moving the appointment', 'The details match in r1. In r2 the caretaker has confirmed access for 12 February, two days before the new date. Only access needs reconfirming.'],
      exception: ['Conflicting reports', 'In r3 access is confirmed. Revision 2 lists the plastering as pending while revision 1 says complete. The duplicate row generated one review line in the batch.'],
      limit: 'In r4 the day stays the same but the revision changes. This strict rule asks again. The test did not read a calendar or track the order in which messages arrived.',
      question: 'Which confirmations need renewing when an installation date changes?',
      output: ['Review by team lead', 'Reconfirm access', 'Check plastering status', 'Reconfirm access'],
    },
  },
  {
    id: 'make-extra-cleaning',
    labels: ['A · H1 Regel.1 W04', 'A · H1 E1.1 P8', 'B · H1 Regel.1 W04', 'B · H1 E1.1 —', 'C · H1 E1.1 P8', 'C · H1 E2.1 P8', 'D · H1 E1.2 P8', 'E · H1 Regel.1 W03', 'F · H1 E1.2 P9'],
    de: {
      title: 'Welchen Reinigungsauftrag deckt der Beleg ab?',
      summary: 'Der Wochenbeleg liegt vor. Zwei Zusatzleistungen verweisen auf denselben Nachweis P8. Die Prüfliste zeigt, welche Position noch offen ist.',
      situation: 'Zum Monatsabschluss braucht das Büro für dieses Beispiel einen Wochenbeleg für die laufende Reinigung und eine eigene Bestätigung je Zusatzleistung.',
      read: 'Die Beispiele A bis F betreffen Haus H1. Welche Position und welche Fassung ein Beleg abdeckt, ist für jede Zeile vorgegeben.',
      compare: 'Bei der Regelreinigung zählt die Woche. Für ein Extra vergleicht Make die angegebene Position und Fassung mit dem Auftrag. Ein Strich steht für einen fehlenden Beleg.',
      review: 'Das Büro kontrolliert die Originale vor dem Abschluss. „Extra prüfen“ heißt, dass die erfassten Angaben zusammenpassen.',
      check: ['Woche und Zusatzauftrag trennen', 'In A passen W04 zur Woche und P8 zur Position E1. In B liegt nur der Wochenbeleg vor. Für E1 fehlt die Bestätigung.'],
      exception: ['E2 verweist ebenfalls auf P8', 'In C gilt P8 nur für E1. Bei E2 gab es trotz doppelter Zeile im selben Stapel genau einen Prüfhinweis. In D passt die Fassung erst mit dem neuen Beleg aus F.'],
      limit: 'Der Test verwendet vorab eingetragene Zuordnungen. Make hat weder Belege ausgelesen noch Unterschriften geprüft oder eine Rechnung erstellt.',
      question: 'Wie ordnen Sie einen externen Beleg der richtigen Auftragsposition zu?',
      output: ['Woche prüfen', 'Extra prüfen', 'Woche prüfen', 'Abnahme fehlt', 'Extra prüfen', 'Position falsch', 'Stand falsch', 'KW falsch', 'Extra prüfen'],
    },
    en: {
      title: 'Which cleaning job does the sign-off cover?',
      summary: 'The weekly sheet is in. Two extra cleaning jobs refer to the same record, P8. The review list shows which line still needs its own evidence.',
      situation: 'In this example the office needs a weekly sheet for routine work and separate acceptance for each extra service before closing the month.',
      read: 'Examples A to F concern site H1. Each row specifies in advance which line and revision the record covers. Regel identifies routine cleaning.',
      compare: 'Routine work requires the right week. For extras, Make compares the supplied line and revision with the order. A dash marks missing evidence.',
      review: 'The office checks the originals before closing. “Review extra” means that the supplied references match.',
      check: ['Separate regular and extra work', 'In A, W04 matches the week and P8 covers E1. In B the weekly sheet is present but E1 still lacks a separate sign-off.'],
      exception: ['Two references to P8', 'In C, P8 only covers E1. The duplicate E2 row generated one flag in the same batch. In D the revision is wrong. F shows the matching record P9.'],
      limit: 'The scope of each record was entered in advance. There was no OCR, signature verification or invoicing.',
      question: 'How do you match a customer’s sign-off to the right order line?',
      output: ['Review week', 'Review extra', 'Review week', 'Sign-off missing', 'Review extra', 'Wrong line', 'Wrong revision', 'Wrong week', 'Review extra'],
    },
  },
  {
    id: 'make-drying',
    labels: ['S7 D1/T1 · 120 kWh', 'S7 D2/T2 · 120 kWh', 'S7 D3/T3 · 120 kWh', 'S7 D4/T4 · 120 kWh', 'S7 D5/T5 · 120 kWh', 'S7 D6/T6 · 120 kWh'],
    de: {
      title: 'Wenn der Tarif den Zeitraum nicht abdeckt',
      summary: 'Das Trocknungsprotokoll reicht bis zum 9. Dezember, der Tarifbeleg nur bis zum 7. Die Hausverwaltung sieht, welche Angaben sie klären muss.',
      situation: 'Nach der Trocknung liegen Verbrauch und Strompreis in getrennten Unterlagen vor. Für die Zuordnung braucht das Büro die Vorgangsnummer, den Zeitraum und die Einheit des Preises.',
      read: 'Sechs fiktive Belegpaare enthalten je 120 kWh für den 2. bis 9. Dezember. Die Zahl der möglichen Tarife ist pro Zeile vorgegeben.',
      compare: 'Make vergleicht die Referenzen, prüft die vollständige zeitliche Abdeckung und rechnet Cent je Kilowattstunde in Euro je Kilowattstunde um, wenn die Angaben eindeutig sind.',
      review: 'Die Verwaltung sieht im Original nach, welche Einheit fehlt oder für welche Tage ein weiterer Nachweis nötig ist.',
      check: ['Zwei gleichwertige Einheiten', 'Bei D1 stehen 32 ct/kWh, bei D6 ist der Wert bereits in Euro angegeben. Beide ergeben denselben Preis je Kilowattstunde. D2 verweist auf S8 statt S7.'],
      exception: ['Wann die Umrechnung ausbleibt', 'Bei D3 fehlt die Einheit. Die Kopie erscheint nur einmal. D4 nennt zwei mögliche Tarife. Bei D5 endet der Tarif am 7. Dezember und damit zu früh.'],
      limit: 'Make hat keine Tarife gesucht, Kosten berechnet oder Versicherungsleistungen bewertet. Der Test prüft nur die erfassten Belegdaten.',
      question: 'Welche Angaben fehlen Ihrem Büro bei der Zuordnung von Trocknungsbelegen?',
      output: ['0,32 EUR/kWh', 'Vorgänge trennen', 'Einheit fehlt/prüfen', 'Tarifzahl klären', 'Tarifzeit prüfen', '0,32 EUR/kWh'],
    },
    en: {
      title: 'When a tariff ends before the drying period does',
      summary: 'The drying record runs to 9 December. The tariff document ends on 7 December. The property manager can see which evidence still needs checking.',
      situation: 'Consumption and electricity prices come from separate documents. The office needs the case number, dates and price unit to match them.',
      read: 'Six fictional document pairs each list 120 kWh for 2 to 9 December. Each row includes a predefined count of possible tariffs.',
      compare: 'Make checks case references and coverage of the full period. Where the details are unambiguous it converts cents per kilowatt-hour to euros per kilowatt-hour.',
      review: 'The property manager checks the original documents for the missing unit or the dates that need further evidence.',
      check: ['Two ways to state the same rate', 'D1 lists 32 ct/kWh. D6 gives the rate in euros. Both yield the same unit price. D2 points to S8 instead of S7.'],
      exception: ['When to query the records', 'D3 lacks a unit and its duplicate appears only once. D4 lists two potential tariffs. The tariff for D5 ends two days early.'],
      limit: 'This checks supplied document fields only. It does not search for tariffs, calculate costs or decide insurance coverage.',
      question: 'Which details are hardest to match in your drying records?',
      output: ['0.32 EUR/kWh', 'Separate cases', 'Check missing unit', 'Check tariff count', 'Check tariff dates', '0.32 EUR/kWh'],
    },
  },
  {
    id: 'make-rental',
    labels: ['M3 V9 r1', 'M3 V9 r2', 'M3 V9 r3', 'M3 V9 r4', 'M3 V9 r5', 'M3 V9 r6', 'M3 V9 r7'],
    de: {
      title: 'Wer braucht die Mietbühne nach den Malern?',
      summary: 'Die Maler sind am 9. Dezember fertig. Die Glasreinigung hat die Bühne bis zum 10. reserviert. Was sollte das Büro vor der Abmeldung prüfen?',
      situation: 'Zwei Gewerke teilen sich eine Mietbühne. Im Büro liegt die Frist für die Meldung an den Vermieter vor. Der interne Belegungsplan steht an anderer Stelle.',
      read: 'Für die Bühne M3 und den Vertrag V9 gibt es sieben fiktive Varianten. Stichtag ist der 8. Dezember. Das geplante Mietende ist der 9. Dezember.',
      compare: 'Make vergleicht die Nutzungsdaten mit dem Mietende und unterscheidet zwischen aktiver und stornierter Reservierung. Meldung und Rückgabeprotokoll sind getrennte Angaben.',
      review: 'Das Büro klärt offene Reservierungen mit den Gewerken und prüft die vertraglichen Nachweise vor dem Abschluss.',
      check: ['Eine spätere Reservierung', 'In r1 bleibt der Konflikt sichtbar. In r2 steht die Buchung auf storniert. Das Büro soll die Meldung heute prüfen. Die identische Zeile ergab im selben Stapel nur eine Prüfzeile.'],
      exception: ['Die Meldung liegt vor', 'In r3 fehlt das im Beispiel geforderte Protokoll. In r4 zeigt Make die Schlussprüfung an. In r5 gehört der Beleg zur Bühne M8.'],
      limit: 'Fristen und Zustände waren vorgegeben. Der Test hat weder das Mietportal aufgerufen noch eine Abmeldung verschickt, Kosten berechnet oder das Gerät gesteuert.',
      question: 'Wer sieht die Buchungen aller Gewerke vor der Abmeldung?',
      output: ['Nutzungskonflikt', 'Meldung heute prüfen', 'Protokoll fehlt', 'Schlussprüfung', 'Geräte-ID klären', 'Frist vormerken', 'Reservierung klären'],
    },
    en: {
      title: 'Who needs the hired lift after the painters?',
      summary: 'The painters finish on 9 December. The window cleaners have the lift booked until the 10th. What should the office check before giving notice?',
      situation: 'Two trades share a lift. The office has a deadline for notifying the hire company, while another team keeps the internal booking schedule.',
      read: 'Seven fictional variants refer to lift M3 and contract V9. The review date is 8 December and the planned end of hire is 9 December.',
      compare: 'Make checks bookings against the planned end date and distinguishes active and cancelled bookings. Notice and a return report are separate fields.',
      review: 'The office checks outstanding bookings with the trades and verifies the required records before closing the file.',
      check: ['A later booking', 'In r1 the booking conflicts with the end date. In r2 it is marked cancelled and the office needs to review notice today. Two identical rows produced one review line in that batch.'],
      exception: ['Notice already given', 'In r3 the required return report is missing. In r4 the file goes to final review. In r5 the report belongs to lift M8.'],
      limit: 'Deadlines and statuses were supplied. The test did not access a rental portal, send notice, calculate charges or control any equipment.',
      question: 'Who checks bookings across trades before the office gives notice?',
      output: ['Booking conflict', 'Review notice today', 'Report missing', 'Final review', 'Check equipment ID', 'Note deadline', 'Check booking'],
    },
  },
];

function result(batch: Batch, de: boolean): string {
  const count = batch.labels.length;
  return de ? `${count + 1} Eingaben · ${count} Prüfzeilen` : `${count + 1} inputs · ${count} review lines`;
}

function original(image: { src: string; width: number; height: number }): Omit<PageImage, 'alt'> {
  const { src, width, height } = image;
  if (!src.startsWith('/workflow-evidence/make/')) throw new Error('Unexpected Make image path');
  return { src: src as PageImage['src'], width, height };
}

function canvas(batch: Batch, de: boolean) {
  const names = de ? 'Parse JSON, Text aggregator und Set variable' : 'Parse JSON, Text aggregator and Set variable';
  return { ...original(proof[batch.id].canvas), alt: `Make · ${batch[de ? 'de' : 'en'].title} · ${names}` };
}

export function makeBatchCards(lang: PageLanguage): readonly SectionItem[] {
  const de = lang === 'de';
  return batches.map(batch => ({
    id: batch.id,
    title: batch[lang].title,
    body: batch[lang].summary,
    label: de ? 'Make · Testdaten' : 'Make · Test data',
    preview: canvas(batch, de),
    previewResult: result(batch, de),
    link: { label: de ? 'Workflow und Test ansehen' : 'See workflow and test', href: MAKE_BATCH_PATHS[batch.id][de ? 0 : 1] },
  }));
}

export const MAKE_BATCH_PAGES = batches.flatMap(batch =>
  (['de', 'en'] as const).map(lang => {
    const de = lang === 'de';
    const copy = batch[lang];
    const steps: Row[] = [
      ['Parse JSON', copy.read],
      ['Text aggregator', copy.compare],
      ['Set variable', de
        ? 'Make legt die Prüfliste für diesen Lauf ab. Identische Ausgabezeilen erscheinen innerhalb des Stapels nur einmal.'
        : 'Make holds the list for this run. Identical output lines appear once within the batch.'],
    ];
    const checks: Row[] = [copy.check, copy.exception, [de ? 'Testgrenzen' : 'Test limits', copy.limit]];
    const run = result(batch, de) + (de
      ? ' pro Lauf. Zwei manuelle Tests mit denselben fiktiven Daten ergaben dieselbe Liste. Jeder Lauf verbrauchte drei Credits. Kein Speicher zwischen Läufen, keine KI und keine ERP-Anbindung.'
      : ' per run. Two manual runs with the same fictional data returned the same list. Each used three credits. No persistent state, AI or ERP connection.');
    const caption = de ? 'Ausgabe von Set variable im ersten Testlauf.' : 'Set variable output from the first run, in German.';
    return workflowDetailPage(lang, {
      id: batch.id,
      platform: 'Make',
      paths: MAKE_BATCH_PATHS[batch.id],
      title: copy.title,
      summary: copy.summary,
      status: de ? 'Cloud-Test mit fiktiven Daten' : 'Cloud test with fictional data',
      overview: {
        evidenceKind: 'make-editor',
        image: canvas(batch, de),
        caption: de ? 'Originalaufnahme der drei ausgeführten Module in Make.' : 'Original capture of the three modules run in Make.',
      },
      steps,
      use: {
        situation: copy.situation,
        finalStep: [de ? 'Prüfung im Büro' : 'Office review', copy.review],
        integration: copy.question,
      },
      sections: [{
        ...workflowChecks(lang, { steps, run, checks }),
        captures: [{ ...original(proof[batch.id].output), title: de ? 'Originalausgabe' : 'Original output', caption, alt: caption }],
        editorialProofTitle: de ? 'Prüfliste aus dem Testlauf' : 'Review list translated from German',
        editorialProof: batch.labels.map((label, i) => ({ label, value: copy.output[i] })),
      }],
    });
  }),
);
