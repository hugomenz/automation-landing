import { labImage } from './n8n-lab-image';
import { PAGE_PAIRS } from './page.helpers';
import type { PageLanguage, SectionItem } from './page.types';
import { workflowDetailPage } from './workflow-detail';

const paths = ['/workflows/n8n/verwalterwechsel/', '/en/cases/n8n/property-handover/'] as const;
const title = {
  de: 'Unterlagen beim Verwalterwechsel prüfen',
  en: 'Check property handover records',
};

export function handoverCard(lang: PageLanguage): SectionItem {
  const de = lang === 'de';
  return {
    id: 'property-handover',
    title: title[lang],
    body: de
      ? 'Fehlt der Wartungsbericht oder ist ein Unterordner noch ungeprüft? Ein lokaler n8n-Test mit 20 fiktiven Übergaben.'
      : 'Is the maintenance report missing, or is a subfolder still unchecked? A local n8n test with 20 fictional handovers.',
    link: { label: de ? 'Prüfliste ansehen' : 'See the checklist', href: paths[de ? 0 : 1] },
  };
}

export const PROPERTY_HANDOVER_PAGES = (['de', 'en'] as const).map(lang => {
  const de = lang === 'de';
  return workflowDetailPage(lang, {
    id: 'property-handover',
    platform: 'n8n',
    paths,
    title: title[lang],
    status: de ? 'Lokaler Test mit fiktiven Daten' : 'Local test with fictional data',
    summary: de
      ? 'Im Hausordner liegt der Vertrag. Fehlt der Wartungsbericht oder liegt er bei der Einheit? Vor der Rückfrage prüft das Team, welche Ordner noch offen sind.'
      : 'The contract is in the building folder. Is the maintenance report missing or filed under a unit? Before requesting it, the team checks which folders remain open.',
    overview: {
      evidenceKind: 'n8n-editor',
      image: labImage('handover', 2206, 769,
        de ? 'Prüfung der Ordner, Belege und Fallnummern in n8n' : 'n8n checks folders, records and case IDs'),
      parts: [
        labImage('handover-branch', 550, 478,
          de ? '4 zur Sichtprüfung, 16 zur Klärung' : '4 ready for review, 16 still open'),
        labImage('handover-rule', 1546, 235,
          de ? 'Wann liegen alle Belege vor?' : 'When are all records accounted for?'),
        labImage('handover-input', 472, 944,
          de ? 'Eingabe C02 · Vertrag im Hausordner H1' : 'Input C02 · contract in building folder H1'),
        labImage('handover-missing', 579, 787,
          de ? 'C04 · Bericht fehlt nach Prüfung aller drei Ordner · separater Kontrolllauf 7'
            : 'C04 · Report missing after all three checks · separate verification run 7'),
        labImage('handover-error', 725, 141,
          de ? 'Eigener Fehlertest mit zweimal C01 im selben Lauf' : 'Separate failure test with C01 twice in one batch'),
      ],
      featuredPart: 1,
      caption: de
        ? '20 fiktive Übergaben in n8n 2.50.7. Keine Verbindung zu etg24.'
        : '20 fictional handovers in n8n 2.50.7. No connection to etg24.',
      resultPanel: {
        label: de ? 'C02 · Wartungsbericht' : 'C02 · Maintenance report',
        outcome: de ? 'Zwei Ordner noch offen' : 'Two folders left to check',
        rows: de
          ? [['Geprüft', '1 von 3'], ['Noch offen', 'A1, K1'], ['Rückfrage', 'zurückgestellt']]
          : [['Checked', '1 of 3'], ['Unchecked', 'A1, K1'], ['Request', 'on hold']],
      },
    },
    use: {
      situation: de
        ? 'Das Team sucht Wartungsvertrag und Bericht.'
        : 'The team needs the maintenance contract and report.',
      finalStep: de
        ? ['Übernahme freigeben', 'Das Team prüft die Originale und entscheidet. n8n sendet keine Anfragen.']
        : ['Sign off the handover', 'Staff check the originals and decide. n8n sends no requests.'],
      integration: de
        ? 'Für einen Test genügen eine leere Ordnerstruktur und zwei Belegarten. Bitte keine Mieterdaten senden.'
        : 'An empty folder tree and two document types are enough. Please omit tenant data.',
    },
    steps: de ? [
      ['C02 · Nur der Hausordner ist geprüft', 'Der Vertrag liegt vor. A1 und K1 sind noch offen. Die Liste fehlender Belege bleibt leer.'],
      ['C04 · Alle drei Ordner sind geprüft', 'Der Vertrag steht in H1. Weder A1 noch K1 enthält den Bericht. Erst jetzt steht WARTUNG auf der Liste fehlender Belege.'],
      ['Der Bericht liegt im Unterordner', 'Ist der Ort vereinbart, muss das Team den Bericht nicht erneut anfordern.'],
    ] : [
      ['C02 · Only the building folder was checked', 'The contract is there. A1 and K1 remain unchecked. The list of missing records stays empty.'],
      ['C04 · All three folders were checked', 'H1 lists the contract. Neither A1 nor K1 lists the report. Only now does WARTUNG appear on the missing records list.'],
      ['The report is in the subfolder', 'If this location was agreed, the team can skip the request.'],
    ],
    sections: [{
      id: 'result',
      layout: 'list',
      captures: [
        labImage('handover-open', 883, 725,
          de ? 'C02 wartet auf Prüfung' : 'C02 awaits review',
          de ? 'Bei C02 ist erst H1 geprüft. Vor der Rückfrage prüft das Team A1 und K1.'
            : 'Only H1 has been checked for C02. Staff check A1 and K1 before asking for the report.'),
        labImage('handover-ready', 883, 725,
          de ? 'C01 und C05 sind für die Sichtprüfung bereit' : 'C01 and C05 are ready for a person to review',
          de ? 'C01 enthält den Bericht in A1, C05 im Unterordner K1.'
            : 'The report is in A1 for C01 and in subfolder K1 for C05.'),
      ],
      heading: de ? 'Von 20 Übergaben bleiben 16 offen' : '16 of 20 handovers still need work',
      intro: de
        ? 'Die Prüfung auf doppelte Fallnummern lieferte dieselben 20 Ergebnisse wie die drei ursprünglichen Läufe. n8n las das fiktive Verzeichnis, keine Dateien.'
        : 'Adding the ID check preserved all 20 results from three earlier runs. n8n read the inventory only.',
      items: de ? [
        { title: '8 Prüfungen offen', body: 'Ungelesene Seiten oder abweichende Eintragszahlen halten den Fall offen. Nur vereinbarte Ordner lassen sich prüfen.' },
        { title: '2 Übergaben mit fehlenden Belegen', body: 'Bei C04 fehlte der Bericht, bei C17 auch der Vertrag. Alle Ordner waren geprüft.' },
        { title: '6 weitere Abweichungen', body: 'Zwei Dublettenfälle, ein falscher Ablageort und drei ungültige Eingaben.' },
        { title: '4 Fälle bereit zur Sichtprüfung', body: 'Die Freigabe blieb selbst bei einer Zusage in den Eingabedaten offen.' },
        { title: 'Was bei einer doppelten Fallnummer passiert', body: 'Im Fehlertest stoppte die doppelte Fallnummer C01 die Ausgabe. Danach lief der Originalstapel wieder durch.' },
      ] : [
        { title: '8 checks still open', body: 'Unread pages or conflicting counts keep cases open. Only listed folders can be checked.' },
        { title: '2 handovers with missing records', body: 'C04 lacked the report. C17 lacked both records. All folders were checked.' },
        { title: '6 other issues', body: 'Two cases with duplicate records or IDs, one misplaced record and three invalid inputs.' },
        { title: '4 ready for a person to review', body: 'Even prior approval in the input left the decision pending.' },
        { title: 'What happens if two cases share an ID?', body: 'In the failure test, two C01 entries stopped all output. The original batch then succeeded.' },
      ],
      links: [{ label: de ? 'Prozessautomatisierung ansehen' : 'Explore process automation', href: PAGE_PAIRS.automation[de ? 0 : 1] }],
    }],
  });
});
