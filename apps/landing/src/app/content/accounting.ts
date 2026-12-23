import { accountingCards, studioInvoiceCard } from './case-gallery';
import { contactAction, PAGE_PAIRS, pageFooter, pageHeader, pageSeo } from './page.helpers';
import type { PageDefinition, PageLanguage } from './page.types';
import { favaCard } from './fava';
import { WORKFLOW_CAPTURE_IMAGES } from './workflow-capture-images';
import { accountingNotes } from './test-notes';
import { N8N_WORKFLOW_PATHS } from './workflow-detail';

function accountingPage(lang: PageLanguage): PageDefinition {
  const de = lang === 'de';
  const index = de ? 0 : 1;
  const path = PAGE_PAIRS.accounting[index];
  const title = de ? 'Buchhaltung automatisieren' : 'Automate accounting workflows';
  const action = contactAction(lang, 'process-automation', de ? 'Ablauf besprechen' : 'Discuss a workflow');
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
        ? 'Ich automatisiere Rechnungsabgleich und Buchung nach Ihren freigegebenen Regeln. Abweichungen prüft Ihr Team.'
        : 'I automate invoice matching and posting under your approved rules. Your team reviews any discrepancies.',
      primaryCta: action,
      invoicePreview: {
        ...WORKFLOW_CAPTURE_IMAGES['review-draft'],
        alt: de ? 'Originalgröße öffnen. n8n zeigt den Prüfstatus KLÄREN und 1.500 Cent Abweichung für F-04.'
          : 'Open full size. The n8n draft flags F-04 for review with a 1,500-cent difference.',
        title: de ? 'Originalaufnahme · n8n · Testdaten' : 'Original screenshot · n8n · Test data',
        caption: de ? 'F-04 über 610 € statt 595 €. n8n meldet 15 € Differenz.'
          : 'F-04 totals 610 € instead of 595 €. n8n flags a 15 € difference.',
      },
      secondaryCta: {
        label: de ? '15 € Abweichung ansehen' : 'See the 15 € discrepancy',
        href: N8N_WORKFLOW_PATHS['invoice-review'][index],
      },
    },
    sections: [
      {
        id: 'n8n', heading: de ? 'Rechnungen prüfen mit n8n' : 'Invoice checks with n8n',
        intro: de ? 'Die Detailseiten zeigen Originalaufnahmen früherer n8n-Cloud-Tests.'
          : 'Each workflow page shows original screenshots from earlier n8n Cloud tests.',
        items: accountingCards(lang), initialItems: 3, layout: 'cards',
      },
      {
        id: 'fava', heading: de ? 'Vom Beleg zur Buchung' : 'From document to journal entry',
        items: [studioInvoiceCard(lang), favaCard(lang)], layout: 'cards',
        testNotes: accountingNotes(lang),
      },
    ],
    faq: {
      id: 'fragen',
      heading: de ? 'Freigabe und Buchung' : 'Approval and posting',
      items: de ? [
        { question: 'Was gehört zum Auftrag?',
          answer: 'Beim Ablaufcheck klären wir Zuständigkeiten. Im Prüfpiloten dokumentiere ich Sollwert, Ergebnis und Ausnahmen. Für die Anbindung prüfen wir mit autorisiertem Zugang die Bestätigung und lesen das Ergebnis zurück.' },
        { question: 'Wer legt die Buchungsregeln fest?',
          answer: 'Ihr fachlich verantwortliches Team bestimmt Kontierung und Freigaben. Ich setze diese Vorgaben technisch um und prüfe die Ergebnisse mit Ihnen. Ich biete keine Steuerberatung an.' },
        { question: 'Was ist in DATEV getestet?',
          answer: 'Ich habe das XML-Format lokal gegen das DATEV-Schema v060 geprüft. Ein Import oder eine Buchung in DATEV wurde dabei nicht getestet.' },
        { question: 'Wie prüfen wir die Übergabe?',
          answer: 'Wir vereinbaren den erwarteten Eintrag und prüfen ihn nach der Übergabe im Zielsystem. Dafür brauche ich einen autorisierten Zugang. Das Fava-Beispiel zeigt diesen Abgleich in einem lokalen Testbuch.' },
      ] : [
        { question: 'What does the work include?',
          answer: 'We map responsibilities first. A pilot records expected and actual results and exceptions. For an integration, we use authorised access to verify receipt and read back the result.' },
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
