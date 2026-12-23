import { accountingCards, studioInvoiceCard } from './case-gallery';
import { contactAction, PAGE_PAIRS, pageFooter, pageHeader, pageSeo } from './page.helpers';
import type { PageDefinition, PageLanguage } from './page.types';
import { favaCard } from './fava';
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
        ? 'Ich verbinde Rechnungseingang, Abgleich und Freigabe. Die Buchung setze ich nach Ihren freigegebenen Regeln um. Weicht ein Betrag ab, bekommt Ihr Team den Beleg zur Prüfung.'
        : 'I connect invoice intake, matching and approval, then implement posting under your approved rules. When amounts differ, your team gets the invoice for review.',
      primaryCta: action,
      secondaryCta: {
        label: de ? '15 € Abweichung ansehen' : 'See the 15 € discrepancy',
        href: N8N_WORKFLOW_PATHS['invoice-review'][index],
      },
    },
    sections: [
      {
        id: 'n8n', heading: de ? 'Rechnungen prüfen mit n8n' : 'Invoice checks with n8n',
        aliases: ['beleg', 'weg', 'pruefung', 'kosit', 'community', 'logger'],
        intro: de ? 'Originalaufnahmen aus früheren n8n-Cloud-Läufen mit Testdaten.' : 'Original screenshots from past n8n Cloud runs using test data.',
        items: accountingCards(lang), initialItems: 3, layout: 'cards',
      },
      {
        id: 'fava', heading: de ? 'Vom Beleg zur Buchung' : 'From document to journal entry',
        items: [studioInvoiceCard(lang), favaCard(lang)], layout: 'cards',
      },
    ],
    faq: {
      id: 'fragen',
      heading: de ? 'Freigabe und Buchung' : 'Approval and posting',
      items: de ? [
        { question: 'Wer legt die Buchungsregeln fest?',
          answer: 'Ihr fachlich verantwortliches Team bestimmt Kontierung und Freigaben. Ich setze diese Vorgaben technisch um und prüfe die Ergebnisse mit Ihnen. Ich biete keine Steuerberatung an.' },
        { question: 'Was ist in DATEV getestet?',
          answer: 'Ich habe das XML-Format lokal gegen das DATEV-Schema v060 geprüft. Ein Import oder eine Buchung in DATEV wurde dabei nicht getestet.' },
        { question: 'Wie prüfen wir die Übergabe?',
          answer: 'Wir vereinbaren den erwarteten Eintrag und prüfen ihn nach der Übergabe im Zielsystem. Dafür brauche ich einen autorisierten Zugang. Das Fava-Beispiel zeigt diesen Abgleich in einem lokalen Testbuch.' },
      ] : [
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
