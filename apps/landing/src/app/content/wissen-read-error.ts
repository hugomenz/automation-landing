import { contactAction, pageFooter, pageHeader, PAGE_PAIRS, pageSeo } from './page.helpers';
import { WORKFLOW_CAPTURE_IMAGES as images } from './workflow-capture-images';
import type { PageDefinition, PageLanguage, PageSection, SectionItem } from './page.types';

const PATHS = ['/wissen/xrechnung-datei-nicht-lesbar/', '/en/insights/xrechnung-unreadable-file/'] as const;
const PROOF = [
  { label: 'laufId', value: '15' },
  { label: 'dateiname', value: 'xml-fehler-demo.xml' },
  { label: 'status', value: 'DATEI_NICHT_LESBAR' },
  { label: 'naechsterSchritt', value: 'Datei lokal prüfen und eine lesbare Beispielkopie hochladen.' },
] as const;

function sections(de: boolean): readonly PageSection[] {
  return [
    {
      id: 'lesen-und-pruefen',
      heading: de ? 'Lesen und Prüfen sind verschiedene Schritte' : 'Reading and checking are different steps',
      navigationLabel: de ? 'Lesen oder prüfen?' : 'Read or check?',
      intro: de
        ? 'Kann die Software das XML einlesen? Sind die benötigten Felder vorhanden? Stimmen die Werte und erfüllen sie die Prüfregeln? Das sind verschiedene Fragen.'
        : 'Can the software read the XML? Are the required fields present? Do the values agree and satisfy the validation rules? These are different questions.',
      paragraphs: [de ? 'Wenn sich die Datei nicht lesen lässt, erfassen Sie zuerst den Lesefehler. Ändern Sie dabei keine Rechnungsdaten.' : 'If the file cannot be read, record the read error first. Do not change any invoice data.'],
      editorialCalloutKind: 'note',
      callout: de ? 'Ein Lesefehler bedeutet noch nicht, dass die Rechnung fachlich falsch ist. Der Verarbeitungsschritt hat keine lesbaren Daten geliefert.' : 'An unreadable file does not establish that the invoice data is wrong. The processing step did not deliver readable data.',
    },
    {
      id: 'testergebnis',
      heading: de ? 'Was der Workflow zurückgegeben hat' : 'What the workflow returned',
      navigationLabel: de ? 'Testergebnis' : 'Test result',
      intro: de
        ? 'In einem n8n-Cloud-Test mit einer unlesbaren Musterdatei gab der XML-Zweig einen Fehlerstatus und einen Hinweis für den nächsten Schritt zurück.'
        : 'In an n8n Cloud test with an unreadable sample file, the XML branch returned an error status and a suggested next step.',
      editorialProofTitle: de ? 'Originalwerte aus der Testausgabe' : 'Original values from the test output',
      editorialProof: PROOF,
      editorialProofSource: {
        ...images['xrechnung-error'],
        alt: de
          ? 'Originalausgabe aus n8n: Lauf 15, xml-fehler-demo.xml, DATEI_NICHT_LESBAR und Hinweis, die Datei lokal zu prüfen und eine lesbare Beispielkopie hochzuladen.'
          : 'Original n8n output: run 15, xml-fehler-demo.xml, DATEI_NICHT_LESBAR (file unreadable), and a suggestion to check the file locally and upload a readable sample copy.',
        caption: de ? 'Originalaufnahme aus n8n Cloud: Fehlerstatus und Hinweis im XML-Zweig.' : 'Original n8n Cloud capture: error status and next-step message from the XML branch.',
      },
      paragraphs: [de
        ? 'Ein grünes Häkchen neben der n8n-Ausgabe bedeutet nicht, dass die Rechnungsdaten lesbar sind. Prüfen Sie auch das zurückgegebene Ergebnis.'
        : 'DATEI_NICHT_LESBAR means file unreadable. The message asks for a local check and a readable sample copy. A green check next to the n8n output does not mean the invoice data is readable.'],
      editorialCalloutKind: 'limit',
      callout: de
        ? 'Der Test belegt den Fehlerstatus und den Hinweis. Eine automatische Reparatur, eine abgesendete E-Mail an den Lieferanten, ein erneuter Import, eine ERP-Anbindung und eine Buchung wurden nicht getestet.'
        : 'The test demonstrates the error status and the message. Automatic repair, an email sent to the supplier, a new import, an ERP connection and an accounting entry were not tested.',
    },
    {
      id: 'bueroablauf',
      heading: de ? 'So könnte die Prüfung im Büro ablaufen' : 'How a review could work in the office',
      navigationLabel: de ? 'Prüfung im Büro' : 'Office review',
      intro: de
        ? 'Behalten Sie die Originaldatei und vermerken Sie, welcher Eingang den Fehler ausgelöst hat. Eine zuständige Person prüft die Datei in einer freigegebenen Anwendung oder bittet den Absender um eine lesbare Kopie.'
        : 'Keep the original file and record which incoming item produced the error. A responsible person checks it in an approved application or asks the sender for a readable copy.',
      editorialCalloutKind: 'practice',
      callout: de
        ? 'Verknüpfen Sie eine Ersatzdatei mit dem ursprünglichen Eingang. So kann Ihr Team entscheiden, ob sie erneut verarbeitet werden soll, ohne sie einfach als neuen Geschäftsvorgang anzulegen.'
        : 'Link a replacement file to the original incoming item. Your team can then decide whether to process it again instead of simply creating a new transaction.',
    },
    {
      id: 'erste-pruefung',
      heading: de ? 'Die erste Prüfung für Ihren Rechnungseingang' : 'The first check for your invoice intake',
      navigationLabel: de ? 'Erste Prüfung' : 'First check',
      points: de ? [
        'Einen lesbaren und einen unlesbaren Musterbeleg ohne personenbezogene Daten auswählen.',
        'Prüfen, ob der Fehler bereits beim Lesen oder erst bei einer fachlichen Prüfung entsteht.',
        'Festlegen, wer den Eintrag sieht und wie das Original gespeichert bleibt.',
        'Eine lesbare Ersatzdatei getrennt verarbeiten und ihre Zuordnung zum ursprünglichen Eingang prüfen.',
      ] : [
        'Select one readable and one unreadable sample document without personal data.',
        'Establish whether the error occurs while reading or during a later business-level check.',
        'Decide who sees the review item and how the original remains available.',
        'Process a readable replacement separately and check its link to the original incoming item.',
      ],
      ordered: true,
      layout: 'steps',
    },
    {
      id: 'praxisfall',
      heading: de ? 'Lesefehler in n8n' : 'Read errors in n8n',
      links: [{
        label: de ? 'Eine XRechnung mit n8n auslesen: Lesefehler' : 'Read an XRechnung e-invoice with n8n: read errors',
        href: `${PAGE_PAIRS.eInvoice[de ? 0 : 1]}#read-error`,
      }],
    },
  ];
}

export function readErrorReading(lang: PageLanguage): { item: SectionItem; page: PageDefinition } {
  const de = lang === 'de', i = de ? 0 : 1;
  const title = de
    ? 'XRechnung lässt sich nicht öffnen: Lesefehler im Rechnungseingang behandeln'
    : 'An XRechnung file cannot be opened: handling unreadable invoice XML';
  const description = de
    ? 'Eine unlesbare XML-Rechnung gehört in die Prüfung. So bleiben Original, Fehlerstatus, Zuständigkeit und nächste Aktion nachvollziehbar.'
    : 'Keep an unreadable invoice XML available for review with a visible status, ownership and next step.';
  const teaser = de
    ? 'Eine XML-Datei lässt sich nicht einlesen. Der n8n-Test zeigt, welche Meldung der Workflow zurückgibt und was Ihr Team als Nächstes prüfen kann.'
    : 'An XML file cannot be read. The n8n test shows the returned message and what your team can check next.';
  const lead = de
    ? 'Eine Rechnung ist angekommen, doch die Software kann ihre XML-Datei nicht lesen. Behalten Sie das Original, machen Sie den Fehler sichtbar und geben Sie eine nächste Aktion vor.'
    : 'An invoice has arrived, but the software cannot read its XML file. Keep the original, make the error visible and specify the next action.';
  const cta = de ? 'Rechnungseingang besprechen' : 'Discuss your invoice intake';
  const path = PATHS[i];
  return {
    item: { id: 'xrechnung-read-error', label: de ? 'n8n · E-Rechnung' : 'n8n · E-invoicing', title, body: teaser, link: { label: title, href: path } },
    page: {
      key: `article-xrechnung-read-error-${lang}`,
      path, lang, locale: de ? 'de_DE' : 'en_GB',
      editorial: { kind: 'article' },
      seo: pageSeo(lang, path, title + ' | MENZ', description, PATHS),
      header: pageHeader(lang, PATHS[1-i], 'process-automation'),
      breadcrumbs: [
        { label: de ? 'Startseite' : 'Home', path: PAGE_PAIRS.home[i] },
        { label: de ? 'Wissen' : 'Insights', path: PAGE_PAIRS.wissen[i] },
        { label: de ? 'XRechnung: Lesefehler' : 'XRechnung: read errors' },
      ],
      hero: { h1: title, lead },
      sections: sections(de),
      finalCta: {
        heading: cta,
        body: de ? 'Nennen Sie den Arbeitsschritt, die Fehlermeldung und das beteiligte System. Ein Musterbeleg ohne personenbezogene Daten genügt.' : 'Describe the step, error message and system involved. A sample document without personal data is enough.',
        action: { ...contactAction(lang, 'process-automation', cta), contactFormVariant: 'invoice-review' },
      },
      footer: pageFooter(lang),
      schemaKinds: ['WebPage', 'BreadcrumbList', 'Person'],
    },
  };
}
