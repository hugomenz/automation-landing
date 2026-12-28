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
      evidenceKind: 'n8n-editor',
      image: { src: '/workflow-evidence/n8n-lab/handover.png', width: 2206, height: 769,
        alt: de ? 'n8n trennt Übergaben mit vollständigem Verzeichnis von offenen Fällen' : 'n8n separates complete inventories from unresolved handovers' },
      parts: [
        { src: '/workflow-evidence/n8n-lab/handover-branch.png', width: 550, height: 478,
          alt: de ? '4 zur Sichtprüfung, 16 zur Klärung' : '4 ready for review, 16 still open' },
        { src: '/workflow-evidence/n8n-lab/handover-rule.png', width: 1546, height: 235,
          alt: de ? 'Wann liegen alle Belege vor?' : 'When are all records accounted for?' },
        { src: '/workflow-evidence/n8n-lab/handover-input.png', width: 472, height: 944,
          alt: de ? 'Eingabe C02 · Vertrag im Hausordner H1' : 'Input C02 · contract in building folder H1' },
        { src: '/workflow-evidence/n8n-lab/handover-error.png', width: 725, height: 141,
          alt: de ? 'Eigener Fehlertest mit zweimal C01 im selben Lauf' : 'Separate failure test with C01 twice in one batch' },
      ],
      featuredPart: 1,
      caption: de
        ? 'Lokaler Lauf mit 20 fiktiven Übergaben in n8n 2.50.7. Keine Verbindung zu etg24. Das Team entscheidet über alle Freigaben.'
        : 'Local n8n 2.50.7 run with 20 fictional handovers. No connection to etg24. The team decides whether to sign off each handover.',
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
      captures: [
        { src: '/workflow-evidence/n8n-lab/handover-open.png', width: 883, height: 725,
          alt: de ? 'C02 mit zwei ungeprüften Ordnern und offener Freigabe' : 'C02 has two unchecked folders and is awaiting review',
          caption: de ? 'C02 bleibt offen, weil nur ein Ordner geprüft ist. A1 und K1 sind noch offen. Das Team prüft dort weiter, bevor es den Bericht anfordert.'
            : 'C02 stays open because only one folder has been checked. A1 and K1 are still unchecked. The team looks there before requesting a copy of the report.' },
        { src: '/workflow-evidence/n8n-lab/handover-ready.png', width: 883, height: 725,
          alt: de ? 'C01 und C05 sind für die Sichtprüfung bereit' : 'C01 and C05 are ready for a person to review',
          caption: de ? 'Bei C01 liegt der Bericht in der Einheit A1, bei C05 im Unterordner K1. Das Team prüft die Originale vor jeder Freigabe.'
            : 'In C01 the report is in unit A1. In C05 it is in subfolder K1. The team checks the originals before signing off.' },
      ],
      heading: de ? 'Von 20 Übergaben bleiben 16 offen' : '16 of 20 handovers still need work',
      intro: de
        ? 'Der erste Test lieferte dreimal dieselben Ergebnisse. Auch mit der neuen Prüfung auf doppelte Fallnummern blieben alle 20 Ergebnisse gleich. n8n verglich die vereinbarte Ordnerstruktur mit einem fiktiven Verzeichnis. Die Dateien selbst wurden nicht geöffnet.'
        : 'All three saved result sets from the original test matched. The new check for duplicate case IDs preserved all 20 results. n8n compared an agreed folder structure with a fictional inventory. It did not open any files.',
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
