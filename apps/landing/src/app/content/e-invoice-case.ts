import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from './page.helpers';
import type { PageDefinition, PageLanguage } from './page.types';

export const UBL_RESULT_IMAGE = { src: '/case-evidence/xrechnung.webp', width: 403, height: 343 } as const;
export const UBL_SAMPLE = '/case-evidence/demo-av-104-ubl.xml';

const invoice = { number: 'DEMO-AV-104', currency: 'EUR', gross: 595 };

function eInvoiceCase(lang: PageLanguage): PageDefinition {
  const german = lang === 'de';
  const [path, alternate, casesPath, home] = german
    ? [PAGE_PAIRS.eInvoice[0], PAGE_PAIRS.eInvoice[1], PAGE_PAIRS.cases[0], PAGE_PAIRS.home[0]]
    : [PAGE_PAIRS.eInvoice[1], PAGE_PAIRS.eInvoice[0], PAGE_PAIRS.cases[1], PAGE_PAIRS.home[1]];
  const money = new Intl.NumberFormat(german ? 'de-DE' : 'en-GB', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(invoice.gross);
  const caseLabel = german ? 'E-Rechnung auslesen' : 'Read an e-invoice';

  return {
    key: german ? 'e-invoice-de' : 'e-invoice-en',
    path,
    lang,
    locale: german ? 'de_DE' : 'en_GB',
    seo: pageSeo(
      lang,
      path,
      german ? 'E-Rechnung mit n8n auslesen | XRechnung im Test' : 'Read an e-invoice with n8n | XRechnung test',
      german
        ? 'So liest n8n Rechnungsnummer, Währung und Bruttobetrag aus einer validierten XRechnung im UBL-Format. Mit Beispiel-XML, Testergebnis und Fehlerbehandlung.'
        : 'See how n8n reads the invoice number, currency and gross amount from a validated XRechnung UBL file. Includes the sample XML, test output and error handling.',
      PAGE_PAIRS.eInvoice,
    ),
    header: pageHeader(lang, alternate, 'process-automation'),
    breadcrumbs: [
      { label: german ? 'Startseite' : 'Home', path: home },
      { label: german ? 'Getestete Workflows' : 'Tested workflows', path: casesPath },
      { label: caseLabel, path },
    ],
    hero: {
      h1: german ? 'Eine XRechnung mit n8n auslesen' : 'Read an XRechnung e-invoice with n8n',
      lead: german
        ? 'Der n8n-Workflow liest Rechnungsnummer, Währung und Bruttobetrag aus einer strukturierten UBL-Datei. Sie können das geprüfte Beispiel-XML herunterladen und die Werte mit der Ausgabe vergleichen.'
        : 'The n8n workflow reads the invoice number, currency and gross amount from a structured UBL file. Download the validated sample XML and compare it with the workflow output.',
      primaryCta: { label: german ? 'Beispiel-XML herunterladen' : 'Download sample XML', href: UBL_SAMPLE, download: true },
      secondaryCta: { label: german ? 'Zum Leseergebnis' : 'See the extracted values', href: '#result' },
    },
    sections: [
      {
        id: 'result',
        navigationLabel: german ? 'Leseergebnis' : 'Test output',
        heading: german ? 'Drei Felder aus einer XRechnung' : 'Three fields read from an XRechnung',
        intro: german
          ? 'Ich habe das Beispiel am 10. Dezember 2026 in n8n Cloud ausgeführt. Die KoSIT-Prüfung mit XRechnung 3.0.2 hat dieselbe Datei separat akzeptiert. Die Rechnung verwendet fiktive Daten.'
          : 'I ran the sample in n8n Cloud on 10 December 2026. A separate KoSIT validation with the XRechnung 3.0.2 configuration accepted the same file. The invoice uses fictitious data.',
        items: [
          { title: german ? 'Rechnungsnummer' : 'Invoice number', body: invoice.number },
          { title: german ? 'Währung' : 'Currency', body: invoice.currency },
          { title: german ? 'Bruttobetrag' : 'Gross amount', body: money },
        ],
        evidence: {
          ...UBL_RESULT_IMAGE,
          alt: german
            ? 'n8n-Ausgabe mit Rechnungsnummer DEMO-AV-104, Währung EUR, Bruttobetrag 595.00 und Lesestatus.'
            : 'n8n output showing invoice number DEMO-AV-104, currency EUR, gross amount 595.00 and read status.',
          caption: german
            ? 'n8n-Ausgabe beim ersten Test mit demselben XML am 6. Dezember 2026.'
            : 'n8n output from the first test with the same XML on 6 December 2026.',
        },
        links: [{
          label: german ? 'XRechnung bei KoSIT' : 'KoSIT’s XRechnung standard (German)',
          href: 'https://xeinkauf.de/xrechnung/',
          external: true,
        }],
        layout: 'list',
      },
      {
        id: 'workflow',
        heading: german ? 'Vom XML zur Buchhaltungsprüfung' : 'From XML to accounting review',
        items: german ? [
          { title: 'Datei entgegennehmen', body: 'Das Testformular nimmt eine Datei an. n8n erkennt das Format und verzweigt bei XML zur strukturierten Verarbeitung.' },
          { title: 'UBL-Felder übernehmen', body: 'Der XML-Knoten wandelt den Inhalt in Daten um. Edit Fields liest Rechnungsnummer, Währung und Bruttobetrag. Der Workflow prüft, ob alle drei Felder vorliegen.' },
          { title: 'Zur Prüfung vorlegen', body: 'Die Buchhaltung kann die Ausgabe mit dem Original vergleichen. Freigabe, Buchung und Zahlung bleiben bei den Verantwortlichen.' },
        ] : [
          { title: 'Receive the file', body: 'The test form accepts one file. n8n checks its format and routes XML to the structured-data branch.' },
          { title: 'Extract the UBL fields', body: 'The XML node converts the document into data. Edit Fields reads the invoice number, currency and gross amount. The workflow checks that all three fields are present.' },
          { title: 'Hand off for review', body: 'The accounting team can compare the output with the original. Authorised people retain control of approval, posting and payment.' },
        ],
        ordered: true,
        layout: 'ledger',
      },
      {
        id: 'read-error',
        navigationLabel: german ? 'Lesefehler' : 'Read errors',
        heading: german ? 'Was passiert bei einer beschädigten XML-Datei?' : 'What happens if the XML file is damaged?',
        paragraphs: [german
          ? 'Im Fehlertest gibt der Workflow DATEI_NICHT_LESBAR aus. Die Buchhaltung kann die Datei am Ursprung prüfen und eine lesbare Kopie bereitstellen. Andere XML-Profile gehen zur manuellen Prüfung.'
          : 'The error test returned DATEI_NICHT_LESBAR (file unreadable). Accounting can check the original and provide a readable copy. Other XML profiles go to manual review.'],
        evidence: {
          src: '/case-evidence/xrechnung-error.webp',
          width: 404,
          height: 291,
          alt: german ? 'n8n-Ausgabe mit DATEI_NICHT_LESBAR und Hinweis auf eine lesbare Kopie.' : 'n8n output showing FILE UNREADABLE and asking for a readable copy.',
          caption: german ? 'Ausgabe beim Test mit fehlerhaftem XML.' : 'Output from the malformed XML test.',
        },
        links: [
          { label: german ? 'Doppelte Rechnungen und Fälligkeiten prüfen' : 'See duplicate and due-date checks', href: casesPath + '#invoice-intake' },
          { label: german ? 'Abweichungen in Rechnungen prüfen' : 'See invoice discrepancy review', href: casesPath + '#invoice-review' },
        ],
        layout: 'text',
      },
    ],
    finalCta: {
      heading: german ? 'Wo stockt Ihre Rechnungsübergabe?' : 'Where does your invoice handover get stuck?',
      body: german
        ? 'Beschreiben Sie das Eingangsformat, den heutigen Prüfschritt und das Zielsystem. Für die erste Einschätzung genügt ein fiktives Beispiel.'
        : 'Describe the input format, the current review step and the destination system. A sample with fictitious data is enough for the first discussion.',
      action: contactAction(lang, 'process-automation', german ? 'Ablauf besprechen' : 'Discuss your workflow'),
    },
    footer: pageFooter(lang),
    schemaKinds: ['WebPage', 'BreadcrumbList'],
  };
}

export const E_INVOICE_DE = eInvoiceCase('de');
export const E_INVOICE_EN = eInvoiceCase('en');
