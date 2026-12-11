import { XRECHNUNG_STEPS } from './n8n-walkthroughs';
import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from './page.helpers';
import { allWorkflowsLink, N8N_WORKFLOW_PATHS } from './workflow-detail';
import { workflowSteps } from './workflow-walkthrough';
import type { PageDefinition, PageLanguage } from './page.types';

export const UBL_RESULT_IMAGE = { src: '/case-evidence/xrechnung.webp', width: 403, height: 343 } as const;
export const UBL_SAMPLE = '/case-evidence/demo-av-104-ubl.xml';

const invoice = { number: 'DEMO-AV-104', currency: 'EUR', gross: 595 };

function eInvoiceCase(lang: PageLanguage): PageDefinition {
  const german = lang === 'de';
  const index = german ? 0 : 1;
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
      { label: 'Workflows', path: casesPath },
      { label: caseLabel, path },
    ],
    hero: {
      kicker: 'n8n · Built and testable',
      h1: german ? 'Eine XRechnung mit n8n auslesen' : 'Read an XRechnung e-invoice with n8n',
      lead: german
        ? 'Der n8n-Workflow liest Rechnungsnummer, Währung und Bruttobetrag aus einer strukturierten UBL-Datei.'
        : 'The n8n workflow reads the invoice number, currency and gross amount from a structured UBL file.',
    },
    workflowOverview: {
      image: {
        src: '/workflow-evidence/n8n-xrechnung.webp',
        width: 776, height: 327,
        alt: german
          ? 'n8n-Editor mit Testformular, Dateiformat-Weiche und den vollständigen Zweigen für PDF, UBL-XML, OCR und Fehler.'
          : 'n8n editor with the test form, file switch and the complete branches for PDF, UBL XML, OCR and errors.',
      },
      caption: german ? 'Vollständiger Workflow im Editor von n8n Cloud' : 'Complete workflow in the n8n Cloud editor',
    },
    sections: [
      workflowSteps(lang, XRECHNUNG_STEPS[lang]),
      {
        id: 'result',
        navigationLabel: german ? 'Leseergebnis' : 'Test output',
        heading: german ? 'Drei Felder aus einer XRechnung' : 'Three fields read from an XRechnung',
        intro: german
          ? 'n8n Cloud · Lauf 52 vom 10. Dezember 2026 mit einer fiktiven Rechnung. n8n meldete XML_UBL_FELDER_GELESEN. Die separate KoSIT-Prüfung mit XRechnung 3.0.2 akzeptierte dieselbe Datei.'
          : 'n8n Cloud · Run 52 on 10 December 2026 with a fictitious invoice. n8n returned XML_UBL_FELDER_GELESEN. A separate KoSIT validation using XRechnung 3.0.2 accepted the same file.',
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
          label: german ? 'Beispiel-XML herunterladen' : 'Download sample XML',
          href: UBL_SAMPLE,
          download: true,
        }, {
          label: german ? 'XRechnung bei KoSIT' : 'KoSIT’s XRechnung standard (German)',
          href: 'https://xeinkauf.de/xrechnung/',
          external: true,
        }],
        layout: 'list',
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
          { label: german ? 'Doppelte Rechnungen und Fälligkeiten prüfen' : 'See duplicate and due-date checks', href: N8N_WORKFLOW_PATHS['invoice-intake'][index] },
          { label: german ? 'Abweichungen in Rechnungen prüfen' : 'See invoice discrepancy review', href: N8N_WORKFLOW_PATHS['invoice-review'][index] },
          allWorkflowsLink(lang),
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
