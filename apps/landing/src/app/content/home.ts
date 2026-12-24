import { siteConfig } from '../site.config';
import { dolibarrCard } from './dolibarr';
import { n8nCaptures } from './workflow-captures';
import { N8N_WORKFLOW_PATHS } from './workflow-detail';
import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from './page.helpers';
import type { PageDefinition, PageLanguage } from './page.types';

function home(lang: PageLanguage): PageDefinition {
  const de = lang === 'de';
  const index = de ? 0 : 1;
  const path = PAGE_PAIRS.home[index];
  const catalogue = PAGE_PAIRS.cases[index];
  const action = contactAction(lang, 'general', de ? 'Projekt besprechen' : 'Discuss a project');
  return {
    key: de ? 'home-de' : 'home-en',
    path, lang, locale: de ? 'de_DE' : 'en_GB',
    seo: pageSeo(lang, path,
      de ? 'Workflow-Automatisierung & Buchhaltung | Hugo Martin' : 'Workflow automation & accounting | Hugo Martin',
      de ? 'Auftragsbearbeitung und Buchhaltung automatisieren, n8n-Workflows reparieren und Systeme verbinden. KI-Agenten und Angular aus Stuttgart, auch remote.'
        : 'Automate order processing and accounting, repair n8n workflows and connect systems. AI agents and Angular development in Stuttgart and remotely.',
      PAGE_PAIRS.home),
    header: pageHeader(lang, PAGE_PAIRS.home[1 - index]),
    breadcrumbs: [{ label: de ? 'Startseite' : 'Home', path }],
    hero: {
      h1: de ? 'Geschäftsprozesse automatisieren.' : 'Automate business processes.',
      lead: de ? 'Weniger manuelle Arbeit bei Rechnungen, Aufträgen und Anfragen. Ich verbinde Ihre Systeme und entwickle und teste passende Webanwendungen.'
        : 'Less manual work with invoices, orders and requests. I connect your systems and develop and test suitable web applications.',
      portrait: { src: siteConfig.founder.portraitSrc, alt: 'Hugo Martin', width: 400, height: 400 },
      primaryCta: action,
      services: [
        { label: de ? 'Workflow-Automatisierung' : 'Workflow automation', href: PAGE_PAIRS.automation[index] },
        { label: de ? 'Buchhaltungsautomatisierung' : 'Accounting automation', href: PAGE_PAIRS.accounting[index] },
        { label: de ? 'KI-Agenten' : 'AI agents', href: PAGE_PAIRS.mistralCases[index] },
        { label: 'Angular', href: PAGE_PAIRS.angular[index] },
        { label: 'QA / Playwright', href: PAGE_PAIRS.angular[index] + '#navigation-qa' },
      ],
    },
    sections: [
      {
        id: 'examples',
        heading: de ? 'Praxisbeispiele' : 'Case studies',
        intro: de ? 'Mit Testdaten geprüft · Titelbilder: Illustrationen' : 'Checked with sample data · illustrative covers',
        items: [
          { ...dolibarrCard(lang), previewArea: undefined,
            title: de ? 'Kundenaufträge ohne Dubletten ins ERP übernehmen' : 'Transfer customer orders to ERP without duplicates',
            previewResult: de ? '2 Übermittlungen · 1 Entwurf' : '2 submissions · 1 draft',
            body: de ? 'Testbestellung zweimal nacheinander gesendet. Ein ERP-Entwurf (2 Positionen, 170,00 € netto), nicht freigegeben.' : 'Sample order submitted twice in succession. One ERP draft (2 lines, 170.00 € net), not approved.' },
          { id: 'e-invoice-home', title: de ? 'E-Rechnungen auslesen und prüfen' : 'Read and validate e-invoices',
            label: de ? 'n8n · separate KoSIT-Prüfung' : 'n8n · separate KoSIT validation',
            cover: { title: de ? ['E-Rechnungen', 'auslesen und prüfen'] : ['Read and validate', 'e-invoices'], platformName: 'n8n', image: { src: '/case-evidence/cover-xrechnung.webp', width: 540, height: 720 } },
            preview: n8nCaptures('e-invoice',lang)[1],
            previewResult: de ? '3 UBL-Felder gelesen · KoSIT separat bestanden' : '3 UBL fields read · separate KoSIT validation passed',
            body: de ? 'n8n las Rechnungsnummer, EUR und 595,00 € brutto aus der Musterrechnung. Dieselbe Datei bestand separat die KoSIT-Prüfung; keine Buchung.' : 'n8n read the invoice number, EUR and 595.00 € gross from the sample invoice. The same file passed separate KoSIT validation; no posting.',
            link: { label: de ? 'E-Rechnungs-Test ansehen' : 'See the e-invoice test', href: PAGE_PAIRS.eInvoice[index] },
          },
          { id: 'journal-delivery-home', title: de ? 'Lieferscheine aus Belegfotos erfassen' : 'Capture delivery notes from document photos',
            label: de ? 'Telegram / n8n · getrennte Testschritte' : 'Telegram / n8n · separate test steps',
            cover: { title: de ? ['Lieferscheine', 'aus Belegfotos erfassen'] : ['Capture delivery notes', 'from document photos'], platformName: 'n8n / Telegram', image: { src: '/case-evidence/cover-receipt-journal.webp', width: 540, height: 720 } },
            preview: n8nCaptures('receipt-journal',lang)[1],
            previewResult: de ? 'LS-DEMO-27 · ohne Preisangabe' : 'LS-DEMO-27 · no amount',
            body: de ? 'Der Lieferschein erscheint ohne Preis im privaten Testjournal. Telegram-Eingang und Journal wurden getrennt getestet.' : 'The delivery note appears without an amount in the private test journal. Telegram intake and the journal were tested separately.',
            link: { label: de ? 'Lieferschein-Test ansehen' : 'See the delivery note test', href: N8N_WORKFLOW_PATHS['receipt-journal'][index] },
          },
        ], layout: 'cards', links: [{ label: de ? 'Alle Praxisbeispiele ansehen' : 'See all case studies', href: catalogue }],
      },
      {
        id: de ? 'zusammenarbeit' : 'working-together', layout: 'text',
        heading: de ? 'So arbeiten wir zusammen' : 'How we work together',
        paragraphs: [de ? 'Wir legen Umfang und Preis vorab fest. Ich teste den Ablauf an einem vereinbarten Beispiel. Sie bekommen das Ergebnis und eine Anleitung für Ihr Team.'
          : 'We agree on the scope and price first. I test the workflow on an example we choose together. You get the result and instructions for your team.'],
      },
      {
        id: de ? 'ueber-mich' : 'about-me', layout: 'text', heading: 'Hugo Martin',
        paragraphs: [de ? 'Ich entwickle und teste Automatisierungen und Webanwendungen für mittelständische Betriebe: persönlich abgestimmt, mit klarem Umfang und nachvollziehbarer Übergabe.' : 'I develop and test automations and web applications for small and medium-sized businesses, with a clear scope and practical handover.'],
        links: [{ label: de ? 'Mehr über Hugo Martin' : 'More about Hugo Martin', href: PAGE_PAIRS.about[index] }],
      },
    ],
    finalCta: {
      heading: de ? 'Ihr Projekt' : 'Your project',
      body: de ? 'Beschreiben Sie kurz die Aufgabe, die beteiligten Tools und das gewünschte Ergebnis.'
        : 'Tell me about the task, the tools you use and the result you need.',
      action: contactAction(lang, 'general', de ? 'Kontakt aufnehmen' : 'Get in touch'),
    },
    footer: pageFooter(lang),
    schemaKinds: ['Person', 'Organization', 'WebSite'],
  };
}

export const HOME_DE = home('de');
export const HOME_EN = home('en');
