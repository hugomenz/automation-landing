import { labImage } from './n8n-lab-image';
import type { PageEvidence, PageLanguage, SectionItem } from './page.types';
import { N8N_WORKFLOW_PATHS, workflowDetailPage } from './workflow-detail';

const paths = ['/workflows/n8n/sets-je-lager/', '/en/cases/n8n/bundle-stock-by-location/'] as const;

function readback(lang: PageLanguage): PageEvidence {
  const de = lang === 'de';
  return {
    src: '/workflow-evidence/captures/bundle-stock-readback.png',
    width: 1520,
    height: 880,
    alt: de
      ? 'Drei lokale Läufe mit K02 und K05'
      : 'Three local runs with K02 and K05',
    caption: de
      ? 'Die Konsole und SQLite stimmten dreimal überein. All zählt Sets insgesamt, Local vor Ort, Single im stärksten Lager.'
      : 'Console and SQLite matched three times. All counts pooled bundles, Local those packable on site and Single the most at one warehouse.',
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
      image: labImage('bundles', 2049, 629,
        de ? 'n8n teilt zwölf Aufträge in zwei Gruppen' : 'n8n routes twelve orders into two groups'),
      parts: [
        labImage('bundles-branch', 801, 553,
          de ? 'Welche Aufträge kommen auf die Packliste?' : 'Which orders make the packing list?'),
        labImage('bundles-rule', 1698, 229,
          de ? '6 von 12 Aufträgen haben gültige Bestandsdaten' : '6 of 12 orders have usable stock data'),
        labImage('bundles-input', 508, 1092,
          de ? 'Eingabe für K05 mit Stückliste und Lagerbeständen' : 'K05 input with parts list and stock by location'),
      ],
      featuredPart: 1,
      caption: de
        ? 'Sechs Aufträge lassen sich berechnen. Fünf brauchen eine Prüfung, einer ist doppelt.'
        : 'Six orders can be calculated. Five need review and one is a repeat.',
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
        ? 'Welche Bestellungen kann ein Lager allein übernehmen?'
        : 'Which orders can one site fill on its own?',
      finalStep: de
        ? ['Versandentscheidung vorbereiten', 'Bei verteiltem Bestand entscheidet das Team über Umlagerung oder getrennten Versand.']
        : ['Leave the shipping decision to the team', 'The team decides whether to move stock or split the shipment.'],
      integration: de
        ? 'Für den Vergleich genügen Stückliste, Menge und Bestand je Lager. Bitte keine Kundendaten oder Passwörter senden.'
        : 'Send a sample parts list, quantity and stock per site. Please leave out customer details and credentials.',
    },
    steps: de ? [
      ['Bestellung prüfen', 'n8n prüft Stückliste, Mengen und Lager. Unklare Mengen oder doppelte Standorte gehen zur Klärung.'],
      ['Gesamtbestand berechnen', 'Vier Becher und zwei Kannen ergeben zusammen zwei Sets.'],
      ['Jedes Lager einzeln zählen', 'n8n vergleicht die Bestellmenge mit der höchsten Zahl packbarer Sets je Lager.'],
    ] : [
      ['Check the order', 'n8n checks parts, quantities and sites. Unclear quantities or duplicate sites need review.'],
      ['Pool the stock', 'Four cups and two pots make two complete bundles.'],
      ['Count each warehouse separately', 'n8n compares the order with the most bundles any single site can pack.'],
    ],
    sections: [
      {
        id: 'result',
        layout: 'list',
        heading: de ? 'Gleicher Bestand, drei verschiedene Ergebnisse' : 'The same stock, three different results',
        intro: de
          ? 'In drei lokalen Durchläufen mit n8n 2.50.7 lieferten die 12 Testfälle dieselben Ergebnisse wie in zwei Läufen mit dem neuen Prüfzweig.'
          : 'Three local runs of 12 test cases in n8n 2.50.7 matched both runs with the new review branch.',
        items: de ? [
          { title: 'K01 · Ein Lager reicht', body: 'Das Nordlager hat alle vier Becher und beide Kannen.' },
          { title: 'K02 · Die Teile liegen getrennt', body: 'Becher im Norden, Kannen im Süden. Kein Lager kann ein Set packen.' },
          { title: 'K05 · Die Sets liegen getrennt', body: 'Jedes Lager hat zwei Becher und eine Kanne, genug für je ein Set.' },
        ] : [
          { title: 'K01 · One warehouse is enough', body: 'The north warehouse holds all four cups and both pots.' },
          { title: 'K02 · Parts are split', body: 'Cups are in the north and pots in the south. Neither site can pack a bundle.' },
          { title: 'K05 · Complete bundles are split', body: 'Each warehouse has two cups and a pot, enough for one bundle each.' },
        ],
        captures: [
          labImage('bundles-output', 1059, 419,
            de ? 'Packliste mit sechs Aufträgen' : 'Packing list with six orders',
            de ? 'K02 ergibt rechnerisch zwei Sets, vor Ort keines. K05 ergibt zwei, je eines pro Lager.'
              : 'K02 has enough parts for two bundles but neither site can pack one. K05 has one complete bundle per site.'),
          labImage('bundles-errors', 875, 419,
            de ? 'Prüfliste mit K08 als Wiederholung' : 'Review list with K08 marked as a repeat',
            de ? 'Bei K06 fehlt eine gültige Menge. K11 und K12 widersprechen sich. K08 wiederholt K02.'
              : 'K06 lacks a valid quantity. K11 and K12 conflict. K08 repeats K02.'),
        ],
      },
      {
        id: 'limits',
        evidence: readback(lang),
        layout: 'text',
        heading: de ? 'Was der Test abdeckt' : 'What the test covers',
        paragraphs: de ? [
          'Bei zwei Aufträgen fehlt Bestand, bei zwei weiteren liegen die Teile getrennt. n8n erkennt Wiederholungen nur innerhalb desselben Laufs.',
          'Test ohne Verbindung zu Shopify. Keine Bestandsänderung, Reservierung oder Lieferung. Paketgröße, Laufzeit und Kosten blieben offen.',
        ] : [
          'Two orders lack stock and two have split parts. n8n detects repeats only within the same batch.',
          'The test had no Shopify connection. No stock changes, reservations or shipments. Parcel size, timing and costs remain open.',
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
