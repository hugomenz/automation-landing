import { PAGE_PAIRS } from './page.helpers';
import type { PageLanguage, SectionItem } from './page.types';
import { workflowDetailPage } from './workflow-detail';

const paths = ['/faelle/n8n/verwalterwechsel/', '/en/cases/n8n/property-handover/'] as const;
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
      evidenceKind: 'local-check',
      stages: de
        ? [['20 Übergaben'], ['Haus, Einheit und Unterordner'], ['Prüfliste in n8n'], ['4 Fälle zur Sichtprüfung', '16 Fälle zur Klärung']]
        : [['20 handovers'], ['Building, unit and subfolder'], ['n8n checklist'], ['4 ready for review', '16 need clarification']],
      caption: de
        ? 'Ablaufschema des lokalen Tests mit n8n 2.50.7. Keine Verbindung zu etg24. Alle 20 Entscheidungen bleiben beim Übernahmeteam.'
        : 'Diagram of the local n8n 2.50.7 test. No connection to etg24. The handover team makes all 20 decisions.',
    },
    use: {
      situation: de
        ? 'Das Team erwartet je einen Wartungsvertrag und einen Bericht. Drei Beispiele zeigen, wann es sich lohnt, noch einmal nachzusehen.'
        : 'The team expects one maintenance contract and one service report. Three examples show when to keep looking.',
      finalStep: de
        ? ['Übernahme freigeben', 'Eine Person prüft die Originale und entscheidet außerhalb von n8n über die Freigabe. Der Workflow versendet keine Anfragen.']
        : ['Sign off the handover', 'A person checks the originals and decides whether to sign off outside n8n. The workflow sends no requests.'],
      integration: de
        ? 'Welche Unterlagen erwarten Sie bei der Übergabe? Für das erste Gespräch genügen eine leere Ordnerstruktur und zwei Dokumentarten. Bitte keine Mieterdaten senden.'
        : 'Which records do you expect at handover? An empty folder structure and two document types are enough for a first conversation. Please leave out tenant data.',
    },
    steps: de ? [
      ['Nur der Hausordner ist geprüft', 'Dort liegt der Vertrag. Solange die Einheit und ihr Unterordner offen sind, bleibt die Suche nach dem Bericht unvollständig.'],
      ['Alle drei Ordner sind geprüft', 'Ist der Bericht nirgends verzeichnet, erscheint er als fehlend auf der Prüfliste. Das Team gleicht den Eintrag mit den Originalen ab.'],
      ['Der Bericht liegt im Unterordner', 'Ist dieser Ablageort vereinbart, sind beide Belege im Verzeichnis vorhanden. Eine Rückfrage zum fehlenden Bericht erübrigt sich.'],
    ] : [
      ['Only the building folder was checked', 'It contains the contract. The unit and its subfolder are still unchecked, so the search for the report remains open.'],
      ['All three folders were checked', 'If the report is absent from the inventory, the checklist flags it as missing. The team checks the entry against the originals.'],
      ['The report is in the subfolder', 'If the team agreed to file reports here, both records are accounted for. There is no need to request the report again.'],
    ],
    sections: [{
      id: 'result',
      layout: 'list',
      heading: de ? '20 Übergaben in drei Testläufen' : '20 handovers across three runs',
      intro: de
        ? 'Die gespeicherten Ergebnisse waren in allen drei Läufen gleich. n8n verglich die vereinbarte Ordnerstruktur mit einem fiktiven Verzeichnis. Die Dateien selbst wurden nicht geöffnet.'
        : 'All three saved result sets matched. n8n compared an agreed folder structure with a fictional inventory. It did not open any files.',
      items: de ? [
        { title: '8 Prüfungen offen', body: 'Bei einer ungelesenen Seite oder einer abweichenden Anzahl von Einträgen bleibt der Fall offen. Einen ausgelassenen Ordner erkennt n8n nur, wenn er auf der vereinbarten Liste steht.' },
        { title: '2 Übergaben mit fehlenden Belegen', body: 'In einem Verzeichnis fehlte der Bericht. Im zweiten fehlten Vertrag und Bericht. In beiden Fällen waren alle drei Ordner geprüft.' },
        { title: '6 weitere Abweichungen', body: 'Zwei Fälle mit doppelten Belegen oder Kennungen, ein unerwarteter Ablageort und drei ungültige Eingaben gingen zur Klärung an das Team.' },
        { title: '4 Fälle bereit zur Sichtprüfung', body: 'Auch eine bereits in den Testdaten eingetragene Freigabe änderte daran nichts. Die Entscheidung blieb offen.' },
        { title: 'Was bei einer doppelten Fallnummer passiert', body: 'In einem separaten Fehlertest stoppte n8n den gesamten Stapel vor der Ausgabe. Der ursprüngliche Stapel lief danach wieder vollständig durch.' },
      ] : [
        { title: '8 checks still open', body: 'An unread page or a mismatch in entry counts keeps a case open. An omitted folder can only be detected if it appears on the agreed list.' },
        { title: '2 handovers with missing records', body: 'One inventory lacked the report. The other lacked both the contract and the report. All three folders had been checked in each case.' },
        { title: '6 other issues', body: 'Two cases involved duplicate records or identifiers, one involved an unexpected location and three had invalid input. The team reviews each issue.' },
        { title: '4 ready for a person to review', body: 'Even an approval included in the test input left the decision pending.' },
        { title: 'What happens if two cases share an ID?', body: 'In a separate failure test, n8n stopped the whole batch before producing a checklist. The original batch then ran successfully again.' },
      ],
      links: [{ label: de ? 'Prozessautomatisierung ansehen' : 'Explore process automation', href: PAGE_PAIRS.automation[de ? 0 : 1] }],
    }],
  });
});
