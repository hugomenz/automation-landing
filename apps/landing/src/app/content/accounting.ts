import { accountingCards, studioInvoiceCard } from './case-gallery';
import { contactAction, PAGE_PAIRS, pageFooter, pageHeader, pageSeo } from './page.helpers';
import type { PageDefinition, PageLanguage } from './page.types';
import { favaCard } from './fava';
import { expandedFlow } from './power-automate-designer';
import { powerAutomateCards } from './power-automate-cases';
import { accountingNotes } from './test-notes';
import { N8N_WORKFLOW_PATHS } from './workflow-detail';

function accountingPage(lang: PageLanguage): PageDefinition {
  const de = lang === 'de';
  const index = de ? 0 : 1;
  const path = PAGE_PAIRS.accounting[index];
  const title = de ? 'Buchhaltung' : 'Accounting workflows';
  const action = {
    ...contactAction(lang, 'process-automation', de ? 'Prüfpilot besprechen' : 'Discuss a pilot'),
    contactFormVariant: 'invoice-review' as const,
  };
  const studio = studioInvoiceCard(lang);
  const fava = favaCard(lang);
  const reconciliation = powerAutomateCards(lang).find(item => item.id === 'power-automate-reconciliation')!;
  const [match, xml, ...otherChecks] = accountingCards(lang);
  const expense = {
    src: '/workflow-evidence/sevdesk-entwurf.jpg' as const, width: 1250, height: 250,
    alt: de ? 'sevdesk zeigt den Testbeleg 23456 als Entwurf. 68,76 € sind offen. Die Lieferantenzuordnung „Muster“ steht noch aus.'
      : 'sevdesk shows test expense 23456 as a draft with 68.76 € outstanding. The provisional supplier “Muster” needs review.',
  };
  const designer = expandedFlow('reconciliation', lang, reconciliation.title!);
  const invoice = {
    label: de ? '15 € Abweichung ansehen' : 'See the 15 € discrepancy',
    href: N8N_WORKFLOW_PATHS['invoice-review'][index],
  };
  return {
    key: de ? 'buchhaltung-de' : 'buchhaltung-en',
    path, lang,
    locale: de ? 'de_DE' : 'en_GB',
    seo: pageSeo(lang, path, (de ? 'Buchhaltung automatisieren' : title) + ' | Hugo Martin',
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
      lead: de ? 'Im Prüfpiloten gleiche ich Rechnungen mit Bestellungen ab. Sie erhalten ein Prüfprotokoll. Buchungen nach Ihren freigegebenen Regeln.'
        : 'The pilot matches invoices to orders and delivers a test report. Posting follows the rules your team approves.',
      primaryCta: action,
      secondaryCta: invoice,
    },
    sections: [
      {
        id: 'pruefung', heading: de ? 'Beispiele mit Testdaten' : 'Examples with test data',
        layout: 'cards', initialItems: 3,
        items: [
          { ...match, previewArea: { x: 785, y: 330, width: 332 } },
          { ...fava, previewArea: { x: 181, y: 103, width: 395 } },
          studio,
          {
            ...reconciliation, preview: designer.parts[0],
            cover: { ...reconciliation.cover!, title: de ? ['Excel-Listen', 'abgleichen.'] : ['Compare', 'Excel tables.'] },
            body: de ? 'Excel-Abgleich im Power-Automate-Designer. Im lokalen Test waren die Konnektoren simuliert.'
              : 'Excel comparison in the Power Automate designer. The local test used simulated connectors.',
            link: { ...reconciliation.link!, label: de ? 'Designer ansehen' : 'View designer' },
          },
          {
            id: 'sevdesk', title: de ? 'Ausgabe als Entwurf' : 'Draft expense',
            body: de ? 'Testbeleg 23456 manuell als Entwurf gespeichert. 68,76 € offen. Lieferant „Muster“ noch zu prüfen. Ohne API, Buchung oder Zahlung.'
              : 'Saved test receipt 23456 manually as a draft. 68.76 € outstanding. Supplier “Muster” needs review. No API, posting or payment.',
            preview: expense, previewArea: { x: 24, y: 31, width: 404 },
            cover: { title: de ? ['Beleg', 'vormerken.'] : ['Save a', 'draft expense.'], platformName: 'sevdesk', image: expense },
            link: { label: de ? 'Entwurf ansehen' : 'View draft', href: expense.src, download: true },
          },
          xml,
        ],
        relatedWorkflows: otherChecks.map(({ id, title, link }) => ({ id: id!, label: title!, href: link!.href })),
        testNotes: accountingNotes(lang),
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
