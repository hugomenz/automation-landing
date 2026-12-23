import { accountingCards, studioInvoiceCard } from './case-gallery';
import { contactAction, PAGE_PAIRS, pageFooter, pageHeader, pageSeo } from './page.helpers';
import type { PageDefinition, PageLanguage } from './page.types';
import { FAVA_JOURNAL, favaCard } from './fava';
import { WORKFLOW_CAPTURE_IMAGES } from './workflow-capture-images';
import { expandedFlow } from './power-automate-designer';
import { powerAutomateCards } from './power-automate-cases';
import { mistralInvoiceCapture } from './workflow-captures';
import { accountingNotes } from './test-notes';
import { N8N_WORKFLOW_PATHS } from './workflow-detail';

function accountingPage(lang: PageLanguage): PageDefinition {
  const de = lang === 'de';
  const index = de ? 0 : 1;
  const path = PAGE_PAIRS.accounting[index];
  const title = de ? 'Buchhaltung automatisieren' : 'Automate accounting workflows';
  const action = {
    ...contactAction(lang, 'process-automation', de ? 'Prüfpilot besprechen' : 'Discuss a pilot'),
    contactFormVariant: 'invoice-review' as const,
  };
  const studio = studioInvoiceCard(lang);
  const fava = favaCard(lang);
  const reconciliation = powerAutomateCards(lang).find(item => item.id === 'power-automate-reconciliation')!;
  const designer = expandedFlow('reconciliation', lang, reconciliation.title!);
  const invoice = {
    label: de ? '15 € Abweichung ansehen' : 'See the 15 € discrepancy',
    href: N8N_WORKFLOW_PATHS['invoice-review'][index],
  };
  return {
    key: de ? 'buchhaltung-de' : 'buchhaltung-en',
    path, lang,
    locale: de ? 'de_DE' : 'en_GB',
    seo: pageSeo(lang, path, title + ' | Hugo Martin',
      de ? 'Rechnungen abgleichen, Dubletten erkennen und Buchungen nach Ihren Regeln umsetzen. Beispiele aus n8n, Mistral Studio und Fava mit Originalaufnahmen.'
        : 'Match invoices, flag duplicates and implement your posting rules. Explore workflows with original screenshots from n8n, Mistral Studio and Fava.',
      PAGE_PAIRS.accounting),
    header: pageHeader(lang, PAGE_PAIRS.accounting[1 - index], 'process-automation'),
    breadcrumbs: [
      { label: de ? 'Startseite' : 'Home', path: PAGE_PAIRS.home[index] },
      { label: 'Workflows', path: PAGE_PAIRS.cases[index] },
      { label: de ? 'Buchhaltung' : 'Accounting', path },
    ],
    hero: {
      h1: title,
      lead: de
        ? 'Ich gleiche Rechnungen ab und automatisiere Buchungen nach Ihren freigegebenen Regeln.'
        : 'I match invoices to orders and automate posting under your approved rules.',
      primaryCta: action,
      secondaryCta: invoice,
      platformCaptures: [
        {
          ...FAVA_JOURNAL,
          platform: 'Fava / Beancount', scope: de ? 'Lokales Testbuch' : 'Local test ledger',
          position: [58, 25],
          alt: de ? 'Fava-Journal mit Buchung und Storno über 124,35 €.' : 'Fava journal showing a 124.35 € posting and its reversal.',
          caption: de ? 'Beancount schreibt Buchung und Storno über 124,35 €. Fava zeigt beide Einträge.'
            : 'Beancount writes a 124.35 € entry and its reversal. Fava shows both transactions.',
          detail: fava.link!,
        },
        {
          ...WORKFLOW_CAPTURE_IMAGES['review-fields'],
          platform: 'n8n Cloud', scope: de ? 'Workflow · Archiv' : 'Archived workflow',
          position: [6, 64],
          alt: de ? 'n8n zeigt KLÄREN und 1.500 Cent Abweichung für F-04.'
            : 'The n8n draft flags F-04 for review with a 1,500-cent difference.',
          caption: de ? 'F-04 über 610 € statt 595 €. n8n meldet 15 € Differenz. Keine Buchung.'
            : 'F-04 totals 610 € instead of 595 €. n8n flags a 15 € difference. No posting.',
          detail: { ...invoice, label: de ? 'Rechnungsabgleich' : 'Invoice matching' },
        },
        {
          ...mistralInvoiceCapture(lang),
          platform: 'Mistral Studio', scope: de ? 'OCR manuell' : 'Manual OCR',
          position: [71, 0],
          caption: de ? 'Studio liest INV-2026-0142 aus der Musterrechnung. Manueller Test ohne API.'
            : 'Studio extracts INV-2026-0142 from the sample invoice. Manual test without an API.',
          detail: studio.link!,
        },
        {
          ...designer.parts[2],
          platform: 'Power Automate', scope: de ? 'Designer · Übung' : 'Designer practice',
          position: [50, 2],
          caption: de ? 'Der Designer zeigt den Referenzabgleich. Beim lokalen Test waren die Konnektoren simuliert.'
            : 'The designer shows a reference check. The local replay used simulated connectors.',
          detail: { ...reconciliation.link!, label: de ? 'Designer ansehen' : 'View designer' },
        },
      ],
    },
    sections: [
      {
        id: 'fava', heading: de ? 'Vom Beleg zur Buchung' : 'From document to journal entry',
        intro: de ? 'Drei getrennte Beispiele mit Testdaten. Die Detailseiten zeigen die Originalaufnahmen.'
          : 'Three separate examples with test data. Open each case to see the original screenshots.',
        layout: 'cards',
        items: [studio, {
          ...reconciliation,
          label: de ? 'Designer · Übung' : 'Designer practice',
          body: de ? 'Im Power Automate-Designer sehen Sie, wie Referenzen verglichen werden. Der lokale Test nutzt simulierte Konnektoren.'
            : 'See how the Power Automate designer compares references. The local replay uses simulated connectors.',
          link: { ...reconciliation.link!, label: de ? 'Designer ansehen' : 'View designer' },
        }, fava],
      },
      {
        id: 'n8n', heading: de ? 'Rechnungen prüfen mit n8n' : 'Invoice checks with n8n',
        intro: de ? 'Die Detailseiten zeigen Originalaufnahmen früherer n8n-Cloud-Tests.'
          : 'Each workflow page shows original screenshots from earlier n8n Cloud tests.',
        items: accountingCards(lang), initialItems: 3, layout: 'cards',
        testNotes: accountingNotes(lang),
      },
      {
        id: 'sevdesk', layout: 'text',
        eyebrow: de ? 'sevdesk · Manueller Test' : 'sevdesk · Manual test',
        heading: de ? 'Testbeleg als Entwurf speichern' : 'Save a sample expense as a draft',
        intro: de ? 'Ich habe den Testbeleg in sevdesk manuell gespeichert und die Ausgabenliste erneut geöffnet. Beleg 23456 steht dort als Entwurf mit 68,76 € offen.'
          : 'I saved the sample receipt manually in sevdesk and reopened the expenses list. Receipt 23456 appears as a draft with 68.76 € outstanding.',
        evidence: {
          src: '/workflow-evidence/sevdesk-entwurf.jpg', width: 1250, height: 250,
          alt: de ? 'sevdesk zeigt den Entwurf 23456 vom 01.12.2026, Muster, brutto −68,76 € und offen 68,76 €.'
            : 'sevdesk draft 23456 dated 1 December 2026 with supplier Muster, gross −68.76 € and 68.76 € outstanding.',
          caption: de ? 'Originalausschnitt der Ausgabenliste. Manueller UI-Test ohne API, Buchung oder Zahlung.'
            : 'Original excerpt from the expenses list. Manual UI test without an API, posting or payment.',
        },
        callout: de ? '„Muster“ steht vorläufig im Lieferantenfeld. Vor einer Freigabe muss das Team die Zuordnung am Beleg prüfen.'
          : '“Muster” is a provisional supplier. The team needs to check it against the receipt before approval.',
      },
    ],
    faq: {
      id: 'fragen',
      heading: de ? 'Freigabe und Buchung' : 'Approval and posting',
      items: de ? [
        { question: 'Was gehört zum Auftrag?',
          answer: 'Im Prüfpiloten testen wir einen passenden Beleg und eine Abweichung oder Dublette. Das Protokoll enthält die Belegreferenz, Sollwert und tatsächliches Ergebnis. Auf Wunsch automatisiere ich anschließend Buchungen nach Ihren freigegebenen Regeln.' },
        { question: 'Wer legt die Buchungsregeln fest?',
          answer: 'Ihr fachlich verantwortliches Team bestimmt Kontierung und Freigaben. Ich setze diese Vorgaben technisch um und prüfe die Ergebnisse mit Ihnen. Ich biete keine Steuerberatung an.' },
        { question: 'Was ist in DATEV getestet?',
          answer: 'Ich habe das XML-Format lokal gegen das DATEV-Schema v060 geprüft. Ein Import oder eine Buchung in DATEV wurde dabei nicht getestet.' },
        { question: 'Wie prüfen wir die Übergabe?',
          answer: 'Wir vereinbaren den erwarteten Eintrag und prüfen ihn nach der Übergabe im Zielsystem. Dafür brauche ich einen autorisierten Zugang. Das Fava-Beispiel zeigt diesen Abgleich in einem lokalen Testbuch.' },
      ] : [
        { question: 'What does the work include?',
          answer: 'The pilot covers a matching invoice and a discrepancy or duplicate. The report includes document references, expected values and actual results. I can then automate posting under your approved rules.' },
        { question: 'Who sets the posting rules?',
          answer: 'Your accounting team decides which accounts to use and who can approve transactions. I implement those rules and check the results with you. I do not provide tax advice.' },
        { question: 'What has been tested with DATEV?',
          answer: 'I checked the XML format locally against DATEV schema v060. The test did not cover importing or posting in DATEV.' },
        { question: 'How do we verify the handover?',
          answer: 'We agree on the expected entry and read it back from the target system. That requires authorised access. The Fava example shows this check in a local test ledger.' },
      ],
    },
    finalCta: {
      heading: de ? 'Wo bleibt eine Rechnung liegen?' : 'Where do invoices get stuck?',
      body: de ? 'Nennen Sie mir den Arbeitsschritt und Ihre Software. Eine Beispielrechnung mit erfundenen Daten genügt.'
        : 'Tell me which step holds you up and what software you use. A sample invoice with fictional data is enough.',
      action,
    },
    footer: pageFooter(lang),
    schemaKinds: ['BreadcrumbList', 'CollectionPage', 'FAQPage'],
  };
}

export const ACCOUNTING_DE = accountingPage('de');
export const ACCOUNTING_EN = accountingPage('en');
