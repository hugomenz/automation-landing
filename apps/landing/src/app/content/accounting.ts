import { dolibarrCard } from './dolibarr';
import { accountingCards, studioInvoiceCard } from './case-gallery';
import { contactAction, PAGE_PAIRS, pageFooter, pageHeader, pageSeo } from './page.helpers';
import type { PageDefinition, PageLanguage } from './page.types';
import { favaCard } from './fava';
import { wisoCard } from './wiso';
import { accountingNotes } from './test-notes';
import { N8N_WORKFLOW_PATHS } from './workflow-detail';

function accountingPage(lang: PageLanguage): PageDefinition {
  const de = lang === 'de';
  const index = de ? 0 : 1;
  const path = PAGE_PAIRS.accounting[index];
  const title = de ? 'Vorbereitende Buchhaltung & Belegkontrolle.' : 'Preliminary accounting and document checks.';
  const action = {
    ...contactAction(lang, 'process-automation', de ? 'Belegprüfung besprechen' : 'Discuss invoice checks'),
    contactFormVariant: 'invoice-review' as const,
  };
  const studio = studioInvoiceCard(lang);
  const fava = favaCard(lang);
  const [match, xml, ...otherChecks] = accountingCards(lang);
  const expense = {
    src: '/workflow-evidence/sevdesk-entwurf.jpg' as const, width: 1250, height: 250,
    alt: de ? 'sevdesk zeigt den Testbeleg 23456 als Entwurf. 68,76 € sind offen. Die Lieferantenzuordnung „Muster“ steht noch aus.'
      : 'sevdesk shows test expense 23456 as a draft with 68.76 € outstanding. The provisional supplier “Muster” needs review.',
  };
  const invoice = {
    label: de ? '15 € Abweichung ansehen' : 'See the 15 € discrepancy',
    href: N8N_WORKFLOW_PATHS['invoice-review'][index],
  };
  return {
    key: de ? 'buchhaltung-de' : 'buchhaltung-en',
    path, lang,
    locale: de ? 'de_DE' : 'en_GB',
    seo: pageSeo(lang, path, (de ? 'Buchhaltung automatisieren' : title) + ' | Hugo Martin',
      de ? 'Belege und Bestellungen vor der Freigabe prüfen, Dubletten melden und nachvollziehbare Testbuchungen zeigen. Originalaufnahmen aus n8n, Dolibarr, Fava und WISO MeinBüro.'
        : 'Review documents against orders before approval, flag duplicates and verify test postings. Original screenshots from n8n, Dolibarr, Fava and WISO MeinBüro.',
      PAGE_PAIRS.accounting),
    header: pageHeader(lang, PAGE_PAIRS.accounting[1 - index], 'process-automation'),
    breadcrumbs: [
      { label: de ? 'Startseite' : 'Home', path: PAGE_PAIRS.home[index] },
      { label: de ? 'Praxisbeispiele' : 'Practical examples', path: PAGE_PAIRS.cases[index] },
      { label: de ? 'Buchhaltung' : 'Accounting', path },
    ],
    hero: {
      h1: title,
      lead: de ? 'Ich automatisiere die Vorprüfung von Belegen, Bestellabgleichen und Freigaben. Ihr Team legt Regeln und Freigaben fest. Buchungsanbindungen prüfen wir gesondert. Ich biete keine Steuerberatung an.'
        : 'I automate checks of documents, order matches and approvals. Your team sets rules and approvals. We review posting connections separately. I do not provide tax advice.',
      primaryCta: action,
      secondaryCta: invoice,
    },
    sections: [
      {
        id: 'pruefung', heading: de ? 'Belege, Rechnungen und Freigaben' : 'Documents, invoices and approvals',
        intro: de ? 'Belege erfassen, Rechnungen prüfen, Freigaben vorbereiten sowie Buchung und Storno im Testsystem nachvollziehen.' : 'Capture documents, review invoices, prepare approvals and verify posting and reversal in a test system.',
        layout: 'cards', initialItems: 4,
        items: [
          {
            ...match, previewArea: { x: 785, y: 330, width: 332 },
            label: de ? 'n8n · Testdaten' : 'n8n · test data',
            previewResult: de ? '+15 € Abweichung · nicht gebucht' : '+15 € discrepancy · not posted',
            body: de ? 'n8n erkennt die Preisabweichung bei Testrechnung F-04. Die Buchung bleibt aus; ein Mensch entscheidet über die Freigabe.' : 'n8n flags the price discrepancy in sample invoice F-04. No posting takes place; a person decides whether to approve.',
          },
          { ...dolibarrCard(lang), previewArea: undefined,
            previewResult: de ? '2 Übermittlungen · 1 Entwurf' : '2 submissions · 1 draft',
            body: de ? 'Lokaler API-Test mit zwei aufeinanderfolgenden Übergaben. Ein Auftragsentwurf mit zwei Positionen bleibt erhalten; keine Buchung oder Zahlung.' : 'Local API test with two sequential submissions. One order draft with two lines remains; no posting or payment.',
          },
          { ...fava, previewArea: undefined, previewResult: de ? 'Buchung und Storno · lokales Testbuch' : 'Posting and reversal · local test ledger',
          },
          wisoCard(lang),
          {
            id: 'sevdesk', title: de ? 'Ausgabe als Entwurf' : 'Draft expense',
            label: de ? 'sevdesk · manueller UI-Test' : 'sevdesk · manual UI test',
            previewResult: de ? '68,76 € offen · manueller Entwurf' : '68.76 € outstanding · manual draft',
            body: de ? 'Testbeleg 23456 manuell als Entwurf gespeichert. 68,76 € offen. Lieferant „Muster“ noch zu prüfen. Ohne API, Buchung oder Zahlung.'
              : 'Saved test receipt 23456 manually as a draft. 68.76 € outstanding. Supplier “Muster” needs review. No API, posting or payment.',
            preview: expense,
            cover: { title: de ? ['Beleg', 'vormerken.'] : ['Save a', 'draft expense.'], platformName: 'sevdesk', image: { src: '/case-evidence/cover-document.webp', width: 448, height: 546 } },
            link: { label: de ? 'Entwurf ansehen' : 'View draft', href: expense.src, download: true },
          },
          studio,
          xml,
        ],
        links: [{ label: de ? 'Power Automate: Designerarchiv, kein Live-Konnektor' : 'Power Automate: designer archive, no live connector', href: PAGE_PAIRS.cases[index]+'#power-automate-workflows' }],
        relatedWorkflows: otherChecks.map(({ id, title, link }) => ({ id: id!, label: title!, href: link!.href })),
        testNotes: accountingNotes(lang),
      },
      {
        id: 'systemgrenzen',
        heading: de ? 'DATEV und WISO MeinBüro' : 'DATEV and WISO MeinBüro',
        layout: 'list',
        items: de ? [
          { title: 'DATEV · Formatprüfung', body: 'XML lokal gegen das DATEV-Schema v060 geprüft. Kein Import und keine Buchung in DATEV.' },
          { title: 'WISO MeinBüro · manueller Test', body: 'Kein API-Import und keine automatisierte Übergabe geprüft.', link: { label: 'Buchungssätze ansehen', href: PAGE_PAIRS.wiso[index] } },
        ] : [
          { title: 'DATEV · format validation', body: 'XML checked locally against DATEV schema v060. No import or posting in DATEV.' },
          { title: 'WISO MeinBüro · manual test', body: 'No API import or automated handover has been tested.', link: { label: 'See the entries', href: PAGE_PAIRS.wiso[index] } },
        ],
      },
    ],
    faq: {
      id: 'fragen',
      heading: de ? 'Freigabe und Buchung' : 'Approval and posting',
      items: de ? [
        { question: 'Was gehört zum Auftrag?',
          answer: 'Im Prüfpiloten testen wir einen passenden Beleg und eine Abweichung oder Dublette. Das Protokoll enthält die Belegreferenz, Sollwert und tatsächliches Ergebnis. Eine Buchungsanbindung prüfen wir separat mit Ihren freigegebenen Regeln und einem autorisierten Testzugang.' },
        { question: 'Wer legt die Buchungsregeln fest?',
          answer: 'Ihr fachlich verantwortliches Team bestimmt Kontierung und Freigaben. Ich setze diese Vorgaben technisch um und prüfe die Ergebnisse mit Ihnen. Ich biete keine Steuerberatung an.' },
        { question: 'Was ist in DATEV getestet?',
          answer: 'Ich habe das XML-Format lokal gegen das DATEV-Schema v060 geprüft. Ein Import oder eine Buchung in DATEV wurde dabei nicht getestet.' },
        { question: 'Was wurde in WISO MeinBüro geprüft?',
          answer: 'Eine Ausgabe über 17,85 € wurde im Demo-Mandanten manuell erfasst. Die Buchungsübersicht zeigt zwei Buchungssätze für Nettobetrag und Vorsteuer. Kein API-Import und keine automatisierte Übergabe.' },
        { question: 'Wie prüfen wir die Übergabe?',
          answer: 'Wir vereinbaren den erwarteten Eintrag und prüfen ihn nach der Übergabe im Zielsystem. Dafür brauche ich einen autorisierten Zugang. Das Fava-Beispiel zeigt diesen Abgleich in einem lokalen Testbuch.' },
      ] : [
        { question: 'What does the work include?',
          answer: 'The pilot covers a matching invoice and a discrepancy or duplicate. The report includes document references, expected values and actual results. A posting connection requires a separate review using your approved rules and authorised test access.' },
        { question: 'Who sets the posting rules?',
          answer: 'Your accounting team decides which accounts to use and who can approve transactions. I implement those rules and check the results with you. I do not provide tax advice.' },
        { question: 'What has been tested with DATEV?',
          answer: 'I checked the XML format locally against DATEV schema v060. The test did not cover importing or posting in DATEV.' },
        { question: 'What was tested in WISO MeinBüro?',
          answer: 'A 17.85 € expense was entered manually in the demo tenant. The ledger displays two entries for the net amount and input VAT. No API import or automated handover.' },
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
