import { contactAction, PAGE_PAIRS, pageHeader, pageSeo } from './page.helpers';
import type { PageDefinition, PageLanguage } from './page.types';

function accountingPage(lang: PageLanguage): PageDefinition {
  const de = lang === 'de';
  const index = de ? 0 : 1;
  const path = PAGE_PAIRS.accounting[index];
  const title = de ? 'Buchhaltung' : 'Accounting';
  return {
    key: de ? 'buchhaltung-de' : 'buchhaltung-en',
    path, lang,
    locale: de ? 'de_DE' : 'en_GB',
    seo: pageSeo(lang, path,
      de ? 'Buchhaltung – Rechnungen und Belege prüfen | Hugo Martin'
        : 'Accounting – check invoices and reconcile statements | Hugo Martin',
      de ? 'Wie lassen sich falsche Zahlbeträge, fehlende Belege und doppelte Eingänge erkennen? Beispiele mit XRechnung, DATEV-XML und CAMT.053.'
        : 'Find duplicate invoices, explain an amount discrepancy and reconcile statement entries. See the results and limits of XRechnung, DATEV XML and CAMT.053 checks.',
      PAGE_PAIRS.accounting),
    header: pageHeader(lang, PAGE_PAIRS.accounting[1 - index], 'process-automation'),
    breadcrumbs: [
      { label: de ? 'Startseite' : 'Home', path: PAGE_PAIRS.home[index] },
      { label: 'Workflows', path: PAGE_PAIRS.cases[index] },
      { label: title, path },
    ],
    hero: {
      h1: title,
      lead: de ? 'Wir prüfen, warum.' : 'We check where the difference comes from.',
    },
    sections: [
      { id: 'pruefung', heading: de ? 'Rechnungseingang und Klärfälle' : 'Invoice exceptions' },
      { id: 'kosit', heading: de ? 'E-Rechnung prüfen' : 'Validate an e-invoice' },
      { id: 'n8n', heading: de ? 'Offene Posten' : 'Outstanding invoices' },
      { id: 'community', heading: de ? 'Belege zur Prüfung vorlegen' : 'Route documents for review' },
      { id: 'camt', heading: de ? 'Kontoauszug prüfen' : 'Check a statement' },
      { id: 'datev', heading: de ? 'Belegpakete' : 'Document packages' },
      { id: 'fava', heading: de ? 'Monatsabschluss' : 'Month-end close' },
      { id: 'logger', heading: de ? 'Eingangsprotokoll' : 'Intake log' },
      { id: 'studio', heading: de ? 'KI-Hinweise' : 'AI flags' },
      { id: 'umfang', heading: de ? 'Leistungsumfang' : 'Scope of work' },
    ],
    faq: {
      id: 'fragen',
      heading: de ? 'Fragen aus der Buchhaltung' : 'Questions from accounting teams',
      items: de ? [
        { question: 'Wann muss das Team eine Rechnung prüfen?',
          answer: 'Im XML-Beispiel passt der Zahlbetrag nicht zur Rechnungssumme. Das Team prüft Vorauszahlungen und Rundungen am Original und klärt offene Abweichungen mit dem Absender.' },
        { question: 'Kommt das geprüfte Paket bei DATEV an?',
          answer: 'Der Test endet vor dem Versand. Die lokale Prüfung bestätigt weder die Annahme durch DATEV noch eine Buchung.' },
        { question: 'Was wird im Test automatisch freigegeben?',
          answer: 'Nichts. Die Prüfungen liefern Hinweise. Für die Freigabe bleibt Ihr Team zuständig.' },
      ] : [
        { question: 'When should the team review an invoice?',
          answer: 'In the XML example the amount due differs from the invoice total. Check the original for prepayments and rounding, then ask the sender about any remaining difference.' },
        { question: 'Does DATEV receive the checked package?',
          answer: 'The test stops before transmission. Local validation cannot confirm acceptance by DATEV or a posting.' },
        { question: 'What gets approved automatically in the test?',
          answer: 'Nothing. The checks flag items for review. Your team remains responsible for approval.' },
      ],
    },
    finalCta: {
      heading: de ? 'Wo hängt Ihre Belegprüfung?' : 'Where do your invoices get stuck?',
      body: de ? 'Für das erste Gespräch genügen ein fiktiver Beleg und die Stelle, an der Ihr Team heute nachfragt.'
        : 'For a first conversation, bring a fictional invoice and show us where your team has to ask for clarification.',
      action: contactAction(lang, 'process-automation', de ? 'Ablauf besprechen' : 'Discuss the process'),
    },
    schemaKinds: ['BreadcrumbList', 'CollectionPage', 'FAQPage'],
  };
}

export const ACCOUNTING_DE = accountingPage('de');
export const ACCOUNTING_EN = accountingPage('en');
