import { PAGE_PAIRS } from './page.helpers';
import { N8N_WORKFLOW_PATHS, workflowDetailPage } from './workflow-detail';
import type { PageLanguage, SectionItem } from './page.types';

const ORDER = { src: '/workflow-evidence/dolibarr-order.png', width: 1290, height: 691 } as const;
const LIST = { src: '/workflow-evidence/dolibarr-order-list.png', width: 1280, height: 315 } as const;
const API = { src: '/workflow-evidence/dolibarr-order-api.png', width: 430, height: 178 } as const;
const orderAlt = (de: boolean) => de
  ? 'Dolibarr: Testauftrag MENZ-PO-001, zwei Positionen, 170,00 € netto und Status Entwurf.'
  : 'Dolibarr: sample order MENZ-PO-001, two lines, 170.00 € net, draft status.';

export function dolibarrListPreview(lang: PageLanguage) {
  return {...LIST, alt: lang==='de' ? 'Dolibarr-Auftragsliste: Kundenaufträge (1), Referenz MENZ-PO-001.' : 'Dolibarr order list: one customer order, reference MENZ-PO-001.'};
}

export function dolibarrCard(lang: PageLanguage): SectionItem {
  const de = lang === 'de';
  return {
    id: 'dolibarr-order',
    label: de ? 'Dolibarr · API-Test' : 'Dolibarr · API test',
    title: de ? 'Kundenauftrag im ERP erfassen' : 'Enter a customer order in the ERP',
    body: de
      ? 'Ein Testauftrag wird in Dolibarr als Entwurf angelegt. Bei erneuter Übergabe bleibt es bei einem Auftrag.'
      : 'A sample order is saved as a draft in Dolibarr. Submitting it again leaves one order.',
    cover: {
      platformName: 'Dolibarr',
      title: de ? ['Kundenauftrag', 'erfassen.'] : ['Enter a', 'customer order.'],
      image: { src: "/case-evidence/cover-order-replay.webp", width: 540, height: 720 },
    },
    preview: { ...ORDER, alt: orderAlt(de) },
    previewArea: { x: 660, y: 100, width: 620 },
    previewResult: de ? '170,00 € netto · 1 Entwurf' : '170.00 € net · 1 draft',
    link: { label: de ? 'Auftragstest ansehen' : 'See the order test', href: PAGE_PAIRS.dolibarr[de ? 0 : 1] },
  };
}

export const DOLIBARR_PAGES = (['de', 'en'] as const).map(lang => {
  const de = lang === 'de';
  const index = de ? 0 : 1;
  return workflowDetailPage(lang, {
    id: 'dolibarr-order', platform: 'Dolibarr', paths: PAGE_PAIRS.dolibarr,
    title: de ? 'Kundenaufträge automatisch in Dolibarr erfassen' : 'Enter customer orders automatically in Dolibarr',
    summary: de
      ? 'Ein Testauftrag wird per API als Entwurf erfasst. Eine Wiederholung ergibt keinen zweiten Auftrag; Preis- oder Mengenänderungen werden zur Prüfung markiert.'
      : 'A sample order is entered via API as a draft. A repeat creates no duplicate; price or quantity changes are flagged for review.',
    status: de ? 'Lokaler API-Test' : 'Local API test',
    overview: {
      image: { ...ORDER, alt: orderAlt(de) },
      caption: de ? 'Dolibarr 24.0.4 · echter API-Test mit Testdaten, Aufnahme zugeschnitten'
        : 'Dolibarr 24.0.4 · real API test with sample data, cropped screenshot',
    },
    steps: de ? [
      ['Auftrag übernehmen', 'Die Testdaten enthalten eine Auftragsreferenz und zwei Positionen. Es handelt sich um einen bereits vereinbarten Auftrag.'],
      ['Daten prüfen', 'Die Logik vergleicht Referenz, Preise und Mengen. Abweichungen werden zur Prüfung markiert.'],
      ['Entwurf anlegen', 'Die Dolibarr-API speichert MENZ-PO-001 als Kundenauftrag: 170,00 € netto und 202,30 € brutto.'],
      ['Erneut übergeben', 'Beim nächsten Versuch findet die Logik denselben Auftrag. Es wird kein zweiter angelegt.'],
    ] : [
      ['Take the order', 'The sample data contains a customer reference and two line items. The order has already been agreed.'],
      ['Check the data', 'The logic compares the reference, prices and quantities. Discrepancies are flagged for review.'],
      ['Create a draft', 'The Dolibarr API saves MENZ-PO-001 as a customer order: 170.00 € net and 202.30 € gross.'],
      ['Submit again', 'The next attempt finds the same order. No second order is created.'],
    ],
    use: {
      situation: de ? 'Ein Auftrag wird nach der Annahme aus einem anderen System ins ERP übertragen. Die Sachbearbeitung kann Abweichungen gezielt prüfen und Entwürfe freigeben.'
        : 'An accepted order needs to move from another system to the ERP. The order processing team can review discrepancies and approve drafts.',
      finalStep: de ? ['Im ERP nachsehen', 'Die API liefert die gespeicherte ID 1. In der Auftragsliste steht ein Entwurf, der von einer Person freigegeben werden kann.']
        : ['Read back from the ERP', 'The API returns stored ID 1. The order list shows one draft awaiting human approval.'],
      integration: de ? 'Sie erhalten Aufträge in einem anderen System? Wir besprechen Ihren Eingang, die Schnittstelle und die Fälle, die zur Prüfung vorgelegt werden sollen.'
        : 'Do you receive orders in another system? We can discuss the source, the interface and which cases should go for review.',
    },
    sections: [
      {
        id: 'result', layout: 'list',
        heading: de ? 'Was der Test gezeigt hat' : 'What the test showed',
        links: [{
          label: de ? 'Auftragserfassung automatisieren' : 'Automate order entry',
          href: PAGE_PAIRS.automation[index],
        }],
        intro: de
          ? 'Lokale Dolibarr-Installation, Version 24.0.4, mit synthetischen Testdaten. Die API schreibt und liest den Auftrag. Freigabe, Versand, Zahlung und Buchung wurden nicht ausgeführt.'
          : 'Local Dolibarr installation, version 24.0.4, using synthetic test data. The API writes and reads back the order. Approval, sending, payment and posting were not performed.',
        items: de ? [
          { title: '1 Auftrag statt 2', body: 'Vor dem Test: 0 Aufträge. Danach: 1 Entwurf mit zwei Positionen. Eine Wiederholung nacheinander liefert dieselbe ID 1.' },
          { title: 'Zwei Abweichungen', body: 'Ein geänderter Preis und eine geänderte Menge wurden jeweils zur Prüfung markiert. Der bestehende Entwurf blieb unverändert.' },
          { title: 'Grenzen des Tests', body: 'Keine gleichzeitigen Anfragen, kein produktiver Betrieb. Die Freigabe bleibt ein separater Arbeitsschritt.' },
        ] : [
          { title: '1 order instead of 2', body: 'Before the test: 0 orders. After: 1 draft with two lines. A sequential repeat returns the same ID 1.' },
          { title: 'Two discrepancies', body: 'A price change and a quantity change were both flagged for review. The existing draft remained unchanged.' },
          { title: 'Test limits', body: 'No concurrent requests or production use. Approval remains a separate step.' },
        ],
      },
      {
        id: 'screenshots', layout: 'list',
        heading: de ? 'Auftragsliste und API-Ausgabe' : 'Order list and API output',
        captures: [
          { ...LIST, alt: de ? 'Dolibarr-Auftragsliste: ein Entwurf, Referenz MENZ-PO-001, 170,00 € netto.' : 'Dolibarr order list with one draft, reference MENZ-PO-001 and 170.00 € net.',
            title: de ? 'Ein gespeicherter Auftrag' : 'One stored order',
            caption: de ? 'Auftragsliste nach den Testläufen. Originalaufnahme, zugeschnitten.' : 'Order list after the test runs. Cropped original screenshot.' },
          { ...API, alt: de ? 'XML-Ausgabe der Dolibarr-API mit ID 1, Status 0 und 202,30 € Gesamtbetrag.' : 'Dolibarr API XML output with ID 1, status 0 and total 202.30 €.',
            title: de ? 'Gespeicherte ID und Status' : 'Stored ID and status',
            caption: de ? 'Antwort beim Lesen des Auftrags. Status 0 bedeutet Entwurf. Originalaufnahme, zugeschnitten.' : 'Response when reading the order. Status 0 means draft. Cropped original screenshot.' },
        ],
        links: [
          { label: de ? 'Gmail-Eingang separat getestet' : 'Separate Gmail inbox test', href: N8N_WORKFLOW_PATHS['invoice-mail'][index] },
          { label: de ? 'Telegram-Belege separat getestet' : 'Separate Telegram receipts test', href: N8N_WORKFLOW_PATHS['receipt-journal'][index] },
        ],
        intro: de ? 'Eine Anbindung dieses Auftragsablaufs an E-Mail oder Telegram ist noch nicht geprüft. Die verlinkten Beispiele sind eigenständige n8n-Tests.'
          : 'Connecting this order flow to email or Telegram has not yet been tested. The linked examples are independent n8n tests.',
      },
    ],
  });
});
