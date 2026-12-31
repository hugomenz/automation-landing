import type { PageEvidence, PageLanguage, PagePath, SectionItem } from './page.types';
import { workflowDetailPage } from './workflow-detail';

const paths = ['/workflows/n8n/montagesets-pruefen/', '/en/cases/n8n/kit-check/'] as const satisfies readonly [PagePath, PagePath];
const id = 'kit-check';
const title = (de: boolean) => de ? 'Montagesets vor dem Versand prüfen' : 'Check assembly kits before shipping';

function evidence(lang: PageLanguage): readonly PageEvidence[] {
  const de = lang === 'de';
  return [
    { src: '/workflow-evidence/captures/kit-input.png', width: 414, height: 828,
      alt: de ? 'Zählliste für P-101' : 'Parts count for P-101',
      caption: de ? 'Für sechs Sets wurden 12 Halter, 6 Deckel und 23 Schrauben erfasst.' : 'The count for six kits lists 12 brackets, 6 covers and 23 screws.' },
    { src: '/workflow-evidence/captures/kit-check.png', width: 625, height: 393,
      alt: de ? 'Doppelte Aufträge erkennen' : 'Detect duplicate order numbers',
      caption: de ? 'n8n prüft vor der Berechnung, ob eine Auftragsnummer mehrfach in der Liste steht.' : 'Before calculating quantities, n8n checks for repeated order numbers in the batch.' },
    { src: '/workflow-evidence/captures/kit-counts.png', width: 316, height: 502,
      alt: de ? 'Wie viele Sets sind möglich?' : 'How many kits can be packed?',
      caption: de ? 'Für P-101 reichen die Schrauben für fünf Sets. Bei P-102 reichen alle Teile für sechs.' : 'P-101 has enough screws for five kits. P-102 has all the parts for six.' },
    { src: '/workflow-evidence/captures/kit-match.png', width: 523, height: 175,
      alt: de ? 'Zwei Aufträge mit genug Teilen' : 'Two orders with enough parts',
      caption: de ? 'Bei P-102 geht die Menge genau auf. Bei P-108 reichen die Teile sogar für ein siebtes Set.' : 'P-102 has exactly enough parts. P-108 has enough for a seventh kit.' },
    { src: '/workflow-evidence/captures/kit-review.png', width: 523, height: 410,
      alt: de ? 'Prüfliste mit fehlenden Teilen und Datenfehlern' : 'Review list showing shortages and data issues',
      caption: de ? 'Die Prüfliste nennt für P-101 die fehlende Schraube. Beide Zeilen mit der Nummer P-109 bleiben ebenfalls zur Prüfung offen.' : 'The list flags the missing screw for P-101. Both rows with the same order number, P-109, also need review.' },
  ];
}

export function kitCard(lang: PageLanguage): SectionItem {
  const de = lang === 'de';
  return {
    id, title: title(de),
    label: de ? 'Lokaler n8n-Test' : 'Local n8n test',
    body: de ? 'Für fünf Sets reichen die Teile. Beim sechsten fehlt eine Schraube. Die Prüfliste zeigt, welcher Auftrag betroffen ist.'
      : 'There are enough parts for five kits. The sixth is one screw short. The review list identifies the order.',
    preview: evidence(lang)[4],
    link: { label: de ? 'Prüfliste ansehen' : 'See the review list', href: paths[de ? 0 : 1] },
  };
}

export const KIT_PAGES = (['de', 'en'] as const).map(lang => {
  const de = lang === 'de';
  const shots = evidence(lang);
  return workflowDetailPage(lang, {
    id, platform: 'n8n', paths, title: title(de),
    summary: de ? 'Sechs Sets sind bestellt. Auf der Zählliste stehen 23 Schrauben. Bei vier Schrauben pro Set reicht das für fünf. n8n zeigt dem Packteam, was fehlt.'
      : 'The order calls for six kits. The count shows 23 screws. At four screws per kit, that covers five. n8n shows the packing team what is missing.',
    status: de ? 'Lokaler Test mit Beispieldaten' : 'Local test with sample data',
    overview: {
      evidenceKind: 'n8n-editor',
      image: { src: '/workflow-evidence/n8n-kits.png', width: 1356, height: 428,
        alt: de ? 'n8n teilt zwölf Zeilen in zwei passende und zehn zu prüfende auf' : 'n8n routes two rows to complete and ten to review' },
      caption: de ? 'Ausschnitte aus dem lokalen Test mit n8n 2.50.7 und fiktiven Packaufträgen.' : 'Screenshots cropped from a local run in n8n 2.50.7 using fictional packing orders.',
      parts: [shots[4], shots[3]], featuredPart: 1,
    },
    steps: de ? [
      ['Stückliste lesen', 'Für jedes Set sind zwei Halter, ein Deckel und vier Schrauben nötig. Der Auftrag P-101 umfasst sechs Sets.'],
      ['Zählwerte prüfen', 'Die Liste enthält 12 Halter, 6 Deckel und 23 Schrauben. Fehlt ein Wert oder ist ein Teil doppelt erfasst, bleibt die Anzahl möglicher Sets offen.'],
      ['Vollständige Sets berechnen', 'Halter und Deckel reichen für sechs Sets. Mit 23 Schrauben lassen sich fünf Sets packen. Drei Schrauben bleiben übrig.'],
    ] : [
      ['Read the parts list', 'Each kit needs two brackets, one cover and four screws. Order P-101 calls for six kits.'],
      ['Check the counts', 'The list shows 12 brackets, 6 covers and 23 screws. If a count is missing or a part appears twice, the number of possible kits stays blank.'],
      ['Count complete kits', 'There are enough brackets and covers for six kits. The 23 screws cover five kits with three screws left over.'],
    ],
    use: {
      situation: de ? 'Vor dem Verpacken will das Team wissen, ob die gezählten Teile für den ganzen Auftrag reichen.' : 'Before packing, the team needs to know whether the counted parts cover the whole order.',
      finalStep: de ? ['Fehlteil nachzählen', 'Das Team kann die Schrauben für P-101 nachzählen und die fehlende Schraube ergänzen. Über den Versand entscheidet es selbst.']
        : ['Recount the screws', 'The team can check P-101 and add the missing screw. The shipping decision stays with the team.'],
      integration: de ? 'Welche Teile gehören bei Ihnen in ein Set? Eine anonymisierte Stückliste und ein Beispiel für ein fehlendes Teil reichen für das erste Gespräch.'
        : 'What goes into one of your kits? An anonymised parts list and one example of a shortage are enough for a first conversation.',
    },
    sections: [{
      id: 'result', layout: 'list',
      heading: de ? 'Zwei Aufträge vollständig, zehn Zeilen zur Prüfung' : 'Two orders covered, ten rows to review',
      intro: de ? 'Im Test mit zwölf Zeilen fehlten dreimal Teile. Sieben Zeilen enthielten unklare oder doppelte Angaben.' : 'Of the twelve sample rows, three showed shortages and seven had invalid, missing or duplicate data.',
      items: de ? [
        { title: 'Keine Schraube oder kein Zählwert?', body: 'Bei P-107 sind null Schrauben erfasst. Es fehlen 24. Bei P-104 fehlt der Zählwert. Hier muss das Team zuerst zählen.' },
        { title: 'Was der Test abdeckt', body: 'n8n prüft die eingegebenen Mengen je Auftrag. Es gibt keine ERP-Anbindung, keine Bestandsbuchung und keine Versandfreigabe.' },
      ] : [
        { title: 'No screws or no count?', body: 'P-107 records zero screws, so 24 are missing. P-104 has no screw count. The team needs to count them first.' },
        { title: 'Scope of the test', body: 'n8n checks the supplied counts for each order. The workflow has no ERP connection and neither changes stock nor authorises shipping.' },
      ],
      captures: shots,
    }],
  });
});