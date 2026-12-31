import { MAKE_WORKFLOW_PATHS } from './make-cases';
import { PAGE_PAIRS } from './page.helpers';
import type { PageLanguage, PageSection } from './page.types';
import { N8N_WORKFLOW_PATHS } from './workflow-detail';

export function sectorExamples(lang: PageLanguage): PageSection {
  const de = lang === 'de';
  const i = de ? 0 : 1;
  return {
    id: de ? 'branchen' : 'industries',
    heading: de ? 'Beispiele nach Branche' : 'Examples by industry',
    intro: de
      ? 'So könnten Sie die getesteten Schritte in Ihrem Betrieb nutzen. Alle Tests liefen mit Beispieldaten.'
      : 'These tests use sample data. Each example shows how one step could fit into a business process.',
    layout: 'list',
    items: [
      {
        title: de ? 'Handwerk' : 'Skilled trades',
        body: de
          ? 'Wohin mit dem Belegfoto von der Baustelle? Ein Telegram-Testbot empfing ein Musterfoto. Die Ablage im n8n-Journal wurde separat geprüft.'
          : 'Where should a photo of a receipt from a job site go? A Telegram test bot received a sample photo. The n8n journal was tested separately.',
        link: de
          ? { label: 'Belegfotos erfassen', href: '/wissen/belegfotos-journal-erfassen/' }
          : { label: 'Record receipt photos', href: '/en/insights/record-document-photos/' },
      },
      {
        title: de ? 'Steuerkanzlei' : 'Tax practices',
        body: de
          ? 'Ist die Rechnung schon erfasst? n8n verglich Firma, Lieferant und Rechnungsnummer mit einem Musterregister und markierte einen möglichen Doppelbeleg.'
          : 'Has the invoice already been recorded? n8n compared the company, supplier and invoice number with a sample register and flagged a possible duplicate.',
        link: { label: de ? 'Dublettenprüfung' : 'Duplicate check', href: N8N_WORKFLOW_PATHS['invoice-intake'][i] },
      },
      {
        title: de ? 'Onlinehandel' : 'E-commerce',
        body: de
          ? 'Eine Bestellung geht zweimal ein. Make speicherte sie einmal zur Prüfung. Es entstand kein ERP-Auftrag.'
          : 'An order arrives twice. Make saved it once for review. The test did not create an ERP order.',
        link: { label: de ? 'Bestellung prüfen' : 'Review an order', href: MAKE_WORKFLOW_PATHS['make-order-review'][i] },
      },
      {
        title: de ? 'Logistik' : 'Logistics',
        body: de
          ? 'Wie viele Kartons stehen auf dem Lieferschein? Im manuellen Test las Mistral Studio die Belegnummer und fünf Kartons aus dem Muster-PDF.'
          : 'How many boxes are on the delivery note? In a manual test, Mistral Studio read the reference and five boxes from a sample PDF.',
        link: de
          ? { label: 'Lieferschein lesen', href: '/workflows/mistral/lieferschein-ocr/' }
          : { label: 'Read a delivery note', href: '/en/cases/mistral/delivery-note-ocr/' },
      },
      {
        title: de ? 'Gebäudeservice' : 'Facilities management',
        body: de
          ? 'Am Tor fehlt ein Etikett. Im manuellen Test wandelte Voxtral die Sprachnotiz in Text um. Das Ticket müsste das Team selbst anlegen.'
          : 'A label is missing at the gate. In a manual test, Voxtral transcribed a voice note. A staff member could use the text to open a ticket.',
        link: de
          ? { label: 'Servicemeldung', href: '/wissen/sprachnotizen-servicemeldungen/' }
          : { label: 'Prepare a report', href: '/en/insights/prepare-service-voice-notes/' },
      },
    ],
    links: [
      { label: de ? 'Kontaktsuche in Lexware Office' : 'Lexware Office contact search', href: PAGE_PAIRS.lexware[i] },
      { label: de ? 'Alle Workflows' : 'All workflows', href: PAGE_PAIRS.cases[i] },
      { label: de ? 'Alle Fachartikel' : 'All articles', href: PAGE_PAIRS.wissen[i] },
    ],
  };
}
