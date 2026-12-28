import { PAGE_PAIRS } from './page.helpers';
import type { PageLanguage, SectionItem } from './page.types';
import { workflowDetailPage } from './workflow-detail';

const paths = PAGE_PAIRS.dolibarrPartial;
const id = 'dolibarr-partial';
const title = (de: boolean) => de
  ? 'Teillieferung vor dem Kommissionieren prüfen'
  : 'Check a partial delivery before picking';

export function partialDeliveryCard(lang: PageLanguage): SectionItem {
  const de = lang === 'de';
  return {
    id, title: title(de),
    body: de ? 'Fünf Stück eines Artikels. Auf welche Positionen darf das Lager sie verteilen?'
      : 'Five units of one item. Which order lines can the warehouse pick them against?',
    link: { label: de ? 'Packlisten vergleichen' : 'Compare pick lists', href: paths[de ? 0 : 1] },
  };
}

export const PARTIAL_DELIVERY_PAGES = (['de', 'en'] as const).map(lang => {
  const de = lang === 'de';
  return workflowDetailPage(lang, {
    id, platform: 'Dolibarr', feature: 'n8n', paths, title: title(de),
    status: de ? 'Lokaler Test' : 'Local test',
    summary: de
      ? 'Zweimal derselbe Winkel, einmal fünf Stück und einmal drei. Der Kunde will nur ganze Positionen. 5 + 0 passt. Bei 4 + 1 muss das Lager nachsehen.'
      : 'The same bracket appears on two lines for five and three units. The customer wants whole lines only. A pick of 5 + 0 fits. A pick of 4 + 1 needs review.',
    overview: {
      evidenceKind: 'n8n-editor',
      image: {
        src: '/workflow-evidence/dolibarr-lines/flow.png', width: 1295, height: 380,
        alt: de ? 'n8n liest die CSV und den Auftrag. Zwei unvollständige Positionen ergeben einen Prüfhinweis.'
          : 'n8n reads the CSV and the order. Two incomplete lines produce one review item.',
      },
      caption: de ? 'Testdaten · n8n 2.50.7 und Dolibarr 24.0.4 · Ausschnitt aus dem zweiten Lauf'
        : 'Sample data · n8n 2.50.7 and Dolibarr 24.0.4 · Crop from the second run',
    },
    steps: de ? [
      ['Packliste einlesen', 'Die CSV enthält die vorgeschlagene Menge und die ID der Auftragsposition.'],
      ['Auftrag nachlesen', 'n8n liest Status, Mengen und die Regel per GET aus Dolibarr. Ein Entwurf bleibt außen vor.'],
      ['Positionen abgleichen', 'Die ID trennt die beiden Zeilen für Artikel AA. Eine Prüfung allein nach Artikel ergäbe beide Male fünf.'],
    ] : [
      ['Read the pick list', 'The CSV gives the proposed quantity and order line ID.'],
      ['Look up the order', 'n8n reads the status, quantities and rule from Dolibarr via GET. It excludes the draft.'],
      ['Match the lines', 'The ID distinguishes the two lines for item AA. Adding up the units by item would give five in both cases.'],
    ],
    use: {
      situation: de ? 'Für die erste Teillieferung gilt hier eine Vereinbarung im Zusatzfeld des Auftrags. Jede angefangene Position muss vollständig sein.'
        : 'A custom field on the order records the agreed rule for the first delivery. Pick the entire quantity on each line you start.',
      finalStep: de ? ['Vorschlag prüfen', 'Das Lager sieht beide Teilmengen zusammen und entscheidet, ob es die Packliste ändert.']
        : ['Review the proposal', 'The warehouse sees both partial quantities together and decides whether to change the pick list.'],
      integration: de ? 'Welche Positionen dürfen Sie bei einer Teillieferung aufteilen?'
        : 'Which order lines can your warehouse split across deliveries?',
    },
    sections: [
      {
        id: 'result', layout: 'list',
        heading: de ? 'Zwei Packlisten für je fünf Stück' : 'Two pick lists, five units each',
        intro: de ? 'n8n verglich die CSV mit drei freigegebenen Testaufträgen und einem Entwurf. Zwei Läufe mit insgesamt 18 GET-Anfragen lieferten dasselbe Ergebnis.'
          : 'n8n checked the CSV against three confirmed sample orders and one draft. Two runs produced the same result with 18 GET requests in total.',
        items: de ? [
          { title: '5 + 0 passt', body: 'Position 1 ist vollständig. Position 2 bleibt offen.' },
          { title: '4 + 1 prüfen', body: 'Beide Positionen sind angebrochen. Auch mit den wiederholten Zeilen gab es pro Lauf nur einen Hinweis.' },
        ] : [
          { title: '5 + 0 fits', body: 'Line 1 is complete. Line 2 stays open.' },
          { title: 'Review 4 + 1', body: 'Both lines are incomplete. Even with duplicate rows, each run produced one review item.' },
        ],
        captures: [
          {
            src: '/workflow-evidence/dolibarr-lines/whole.png', width: 400, height: 161,
            title: 'A24-N · 5/5',
            alt: de ? 'n8n meldet Position 1 mit fünf von fünf Stück als vollständig.' : 'n8n shows line 1 as complete with five of five units.',
            caption: de ? 'P8-N übernimmt die erste Position ganz.' : 'P8-N takes all five units on the first line.',
          },
          {
            src: '/workflow-evidence/dolibarr-lines/review.png', width: 400, height: 180,
            title: 'A24-X · 4/5 + 1/3',
            alt: de ? 'Ein Hinweis für P8-X nennt L1 mit 4/5 und L2 mit 1/3.' : 'One review item for P8-X lists L1 at 4/5 and L2 at 1/3.',
            caption: de ? 'Der Hinweis gilt für beide Zeilen zusammen.' : 'The review item covers both lines.',
          },
        ],
      },
      {
        id: 'screenshots', layout: 'list',
        heading: de ? 'Welche Regel gilt im Auftrag?' : 'Which rule applies to the order?',
        intro: de ? 'Ein eigens eingerichtetes Zusatzfeld legt fest, ob Teilmengen erlaubt sind. n8n liest den Auftrag und gibt einen Hinweis. Es wird keine Lieferung angelegt, verschickt oder gesperrt.'
          : 'An extra field added for this test says whether partial quantities are allowed. n8n reads the order and flags it for review. It does not create, send or block a shipment.',
        captures: [
          {
            src: '/workflow-evidence/dolibarr-lines/order.png', width: 1128, height: 756,
            title: de ? 'Auftrag A24-X' : 'Order A24-X',
            alt: de ? 'Freigegebener Dolibarr-Auftrag mit dem Zusatzfeld Teilregel TEST und zwei Zeilen für AA.' : 'Confirmed Dolibarr order with a custom delivery rule and two lines for AA.',
            caption: de ? 'AA steht auf zwei Positionen mit fünf und drei Stück.' : 'AA appears on two lines for five and three units.',
          },
          {
            src: '/workflow-evidence/dolibarr-lines/policy.png', width: 306, height: 421,
            title: de ? 'Status und Regel' : 'Status and rule',
            alt: de ? 'n8n ordnet jeder CSV-Zeile die gelesene Regel und den Auftragsstatus zu.' : 'n8n associates each CSV row with the order status and rule.',
            caption: de ? 'A24-P erlaubt Teilmengen. A24-B ist ein Entwurf.' : 'A24-P allows partial quantities. A24-B is a draft.',
          },
          {
            src: '/workflow-evidence/dolibarr-lines/exceptions.png', width: 400, height: 249,
            title: de ? 'Weitere Prüffälle' : 'Other checks',
            alt: de ? 'Vier Zeilen mit erlaubten Teilmengen, Entwurf und Mengenfehler.' : 'Four rows showing permitted partial picks, a draft and a quantity error.',
            caption: de ? 'Sechs statt fünf Stück erfordern eine eigene Mengenprüfung.' : 'Proposing six units against five ordered calls for a separate quantity check.',
          },
        ],
        callout: de ? 'Offen bleiben frühere Lieferungen und die Erkennung von Wiederholungen über mehrere Läufe hinweg.'
          : 'The test did not cover earlier deliveries or deduplication across runs.',
      },
    ],
  });
});
