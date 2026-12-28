import type { PageEvidence, PageLanguage, SectionItem } from './page.types';
import { N8N_WORKFLOW_PATHS, workflowDetailPage } from './workflow-detail';

const paths = ['/faelle/n8n/sets-je-lager/', '/en/cases/n8n/bundle-stock-by-location/'] as const;

function readback(lang: PageLanguage): PageEvidence {
  const de = lang === 'de';
  return {
    src: '/workflow-evidence/captures/bundle-stock-readback.png',
    width: 1520,
    height: 880,
    alt: de
      ? 'Testbericht mit drei erfolgreichen n8n-Läufen. K02 ergibt vor Ort kein Set, K05 je eines pro Lager.'
      : 'Test report showing three successful n8n runs. K02 has no complete bundles on site and K05 has one per warehouse.',
    caption: de
      ? 'Im ursprünglichen Test stimmten die Konsolenausgabe und die in SQLite gespeicherten Ergebnisse dreimal überein. Die Spalten zeigen den Gesamtbestand in Sets (All), die vor Ort packbaren Sets (Local) und das Maximum an einem Standort (Single).'
      : 'In the original test, the command line output matched the results stored in SQLite in all three runs. The columns show bundles from pooled stock (All), bundles packable on site (Local) and the most any one warehouse can pack (Single).',
  };
}

export function bundleStockCard(lang: PageLanguage): SectionItem {
  const de = lang === 'de';
  return {
    id: 'bundle-stock',
    title: de ? 'Produktsets aus einem Lager versenden' : 'Shipping bundles from one warehouse',
    body: de
      ? 'Vier Becher und zwei Kannen reichen für zwei Sets. Der lokale Test zeigt, wann trotzdem zwei Lager liefern müssten.'
      : 'Four cups and two pots make two bundles. This local test shows when the order would still need two dispatch locations.',
    preview: readback(lang),
    link: { label: de ? 'Lagervergleich ansehen' : 'Compare warehouses', href: paths[de ? 0 : 1] },
  };
}

function bundlePage(lang: PageLanguage) {
  const de = lang === 'de';
  return workflowDetailPage(lang, {
    id: 'bundle-stock',
    platform: 'n8n',
    paths,
    title: de ? 'Kann ein Lager beide Sets verschicken?' : 'Can one warehouse ship both bundles?',
    summary: de
      ? 'Ein Set braucht zwei Becher und eine Kanne. Der n8n-Test vergleicht den Gesamtbestand mit den Sets, die jedes Lager vor Ort packen kann.'
      : 'Each bundle needs two cups and a pot. This n8n test compares total stock with the number of complete bundles each warehouse can pack on site.',
    status: de ? 'Lokaler Test mit fiktiven Daten' : 'Local test with synthetic data',
    overview: {
      evidenceKind: 'n8n-editor',
      image: { src: '/workflow-evidence/n8n-lab/bundles.png', width: 2049, height: 629,
        alt: de ? 'Sechs Bestellungen gehen zur Berechnung, sechs in die Liste für Fehler und Wiederholungen' : 'Six orders go to the calculation and six to the list of errors and repeats' },
      parts: [
        { src: '/workflow-evidence/n8n-lab/bundles-branch.png', width: 801, height: 553,
          alt: de ? 'Welche Aufträge kommen auf die Packliste?' : 'Which orders make the packing list?' },
        { src: '/workflow-evidence/n8n-lab/bundles-rule.png', width: 1698, height: 229,
          alt: de ? '6 von 12 Aufträgen haben gültige Bestandsdaten' : '6 of 12 orders have usable stock data' },
        { src: '/workflow-evidence/n8n-lab/bundles-input.png', width: 508, height: 1092,
          alt: de ? 'Eingabe für K05 mit Stückliste und Lagerbeständen' : 'K05 input with parts list and stock by location' },
      ],
      featuredPart: 1,
      caption: de
        ? 'Der lokale Test trennt sechs berechenbare Aufträge von fünf Prüffällen und einer Wiederholung. Die Liste unten zeigt, wie viele Sets an einem Ort packbar sind.'
        : 'The local test separates six orders with usable counts from five that need review and one repeat. The packing list shows how many bundles can be packed at one site.',
      resultPanel: {
        label: de ? 'K05 · 2 Sets bestellt' : 'K05 · 2 bundles ordered',
        outcome: de ? 'Beide Lager müssten liefern' : 'Both warehouses would need to ship',
        rows: de
          ? [['Nordlager', '1 Set'], ['Südlager', '1 Set'], ['Ein Lager allein', 'max. 1 Set']]
          : [['North warehouse', '1 bundle'], ['South warehouse', '1 bundle'], ['Single warehouse', '1 bundle max.']],
      },
    },
    use: {
      situation: de
        ? 'Vor einer Verkaufsaktion will das Versandteam wissen, welche Bestellungen ein Standort allein übernehmen kann.'
        : 'Before a promotion, the dispatch team needs to know which orders a single warehouse can handle.',
      finalStep: de
        ? ['Versandentscheidung vorbereiten', 'Reicht kein einzelnes Lager aus, sieht das Team, ob Teile fehlen oder komplette Sets verteilt sind. Es entscheidet selbst, ob es umlagert oder getrennt versendet.']
        : ['Leave the shipping decision to the team', 'If no site can cover the order, the team can see whether parts are missing or complete bundles sit in different warehouses. It decides whether to move stock or ship separately.'],
      integration: de
        ? 'Welche Sets sollen aus einem Lager kommen? Für ein erstes Gespräch reichen ein fiktives Set, die Bestellmenge und der Bestand je Standort. Bitte keine Kundendaten oder Zugangsdaten senden.'
        : 'Which bundles need to ship from one site? A fictional bundle, the order quantity and stock per location are enough for a first discussion. Please leave out customer details and credentials.',
    },
    steps: de ? [
      ['Bestellung prüfen', 'Der Workflow liest die Stückliste, die Bestellmenge und den verfügbaren Bestand der zugelassenen Lager. Unklare Mengen oder doppelte Standortzuordnungen gehen zur Prüfung.'],
      ['Gesamtbestand berechnen', 'Vier Becher reichen für zwei Sets, zwei Kannen ebenfalls. Zusammen ergibt das höchstens zwei vollständige Sets.'],
      ['Jedes Lager einzeln zählen', 'n8n wiederholt die Rechnung je Standort. Es addiert die vor Ort packbaren Sets und vergleicht den höchsten Einzelwert mit der Bestellmenge.'],
    ] : [
      ['Check the order', 'The workflow reads the parts list, order quantity and available stock at eligible sites. Unclear quantities or duplicate location assignments go to review.'],
      ['Pool the stock', 'Four cups cover two bundles and two pots cover two bundles. Together the parts can make at most two complete bundles.'],
      ['Count each warehouse separately', 'n8n repeats the calculation for each site. It adds up the bundles each site can pack and compares the highest single count with the order quantity.'],
    ],
    sections: [
      {
        id: 'result',
        layout: 'list',
        heading: de ? 'Gleicher Bestand, drei verschiedene Ergebnisse' : 'The same stock, three different results',
        intro: de
          ? 'In drei lokalen Durchläufen mit n8n 2.50.7 ergaben die 12 Testfälle jeweils dieselben Entscheidungen. Der neue Prüfzweig trennt Wiederholungen und Fehler vor der Berechnung. In beiden neuen Läufen stimmen alle 12 Ergebnisse mit dem ersten Test überein.'
          : 'Three local runs of n8n 2.50.7 produced identical decisions for the same 12 test cases. The new branch separates repeats and errors before calculating capacity. Both new runs matched the original results for all 12 cases.',
        items: de ? [
          { title: 'K01 · Ein Lager reicht', body: 'Alle vier Becher und beide Kannen liegen im Nordlager. Es kann die zwei bestellten Sets allein packen.' },
          { title: 'K02 · Die Teile liegen getrennt', body: 'Alle Becher liegen im Norden, alle Kannen im Süden. Obwohl nur ein Set bestellt ist, kann kein Lager es allein packen.' },
          { title: 'K05 · Die Sets liegen getrennt', body: 'Jedes Lager hat zwei Becher und eine Kanne. Beide Sets sind vollständig, aber kein Lager kann beide zusammen versenden.' },
        ] : [
          { title: 'K01 · One warehouse is enough', body: 'All four cups and both pots are in the north warehouse. It can pack both bundles in the order.' },
          { title: 'K02 · Parts are split', body: 'All the cups are in the north and all the pots are in the south. The order is for just one bundle, yet neither site can pack it alone.' },
          { title: 'K05 · Complete bundles are split', body: 'Each warehouse holds two cups and one pot. Both bundles are complete, but neither site can ship both together.' },
        ],
        captures: [
          { src: '/workflow-evidence/n8n-lab/bundles-output.png', width: 1059, height: 419,
            alt: de ? 'Sechs berechnete Aufträge mit Gesamtmenge, packbaren Sets und höchstem Einzelbestand' : 'Six calculated orders with pooled, packable and single-site capacity',
            caption: de ? 'K01 passt vollständig ins Nordlager. K02 ergibt insgesamt zwei Sets, vor Ort aber keines. Bei K05 sind zwei Sets packbar, höchstens eines pro Lager.'
              : 'K01 fits in the north warehouse. K02 has enough parts for two bundles in total but none can be packed locally. K05 provides two complete bundles, at most one per warehouse.' },
          { src: '/workflow-evidence/n8n-lab/bundles-errors.png', width: 875, height: 419,
            alt: de ? 'Fehlende Mengen, widersprüchliche Bestellungen und Wiederholung K08' : 'Missing quantities, conflicting orders and repeat K08',
            caption: de ? 'Bei K06 fehlt eine gültige Menge. K11 und K12 widersprechen sich. K08 wiederholt K02 und zählt deshalb kein zweites Mal.'
              : 'K06 lacks a valid quantity. K11 and K12 disagree. K08 repeats K02, so the workflow skips the second calculation.' },
        ],
      },
      {
        id: 'limits',
        evidence: readback(lang),
        layout: 'text',
        heading: de ? 'Was der Test abdeckt' : 'What the test covers',
        paragraphs: de ? [
          'Pro Lauf reichte in einem Fall ein Lager. Zweimal waren die Teile verteilt, einmal die vollständigen Sets. Zweimal fehlte Bestand. Fünf Fälle erforderten eine Prüfung. Der Workflow erkannte eine Wiederholung innerhalb desselben Laufs.',
          'Der Test nutzte fiktive Daten ohne Verbindung zu Shopify. Er änderte keine Bestände, reservierte keine Ware und löste keinen Versand aus. Paketgröße, Lieferzeit und Versandkosten blieben offen.',
        ] : [
          'In each run, one order fit at a single site. Two cases had split parts and one had split bundles. Two had insufficient stock. Five needed review. The workflow detected one repeat within the same batch.',
          'The test used synthetic data with no Shopify connection. It made no inventory changes, reservations or shipments. It did not calculate parcel sizes, delivery times or shipping costs.',
        ],
        links: [{
          label: de ? 'Wiederholte Bestellungen in n8n prüfen' : 'Check repeated orders in n8n',
          href: N8N_WORKFLOW_PATHS['webhook-replay'][de ? 0 : 1],
        }],
      },
    ],
  });
}

export const BUNDLE_STOCK_PAGES = [bundlePage('de'), bundlePage('en')];
