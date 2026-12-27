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
      de ? 'Bestellungen im ERP erfassen und Rechnungen prüfen. Hugo Martin zeigt Tests mit Dolibarr und n8n, Originalaufnahmen und offene Prüfschritte.'
        : 'Record orders in an ERP and check invoices. See Hugo Martin’s Dolibarr and n8n tests, original screenshots and the steps that still need human review.',
      PAGE_PAIRS.home),
    header: pageHeader(lang, PAGE_PAIRS.home[1 - index]),
    breadcrumbs: [{ label: de ? 'Startseite' : 'Home', path }],
    hero: {
      h1: de ? 'Geschäftsprozesse automatisieren.' : 'Automate business processes.',
      lead: de ? 'Tippen Sie Rechnungen, Aufträge und Anfragen von Hand ab? Ich verbinde Ihre Systeme und zeige im Test, was Ihr Team noch prüfen muss.'
        : 'Still retyping invoices, orders and requests? I connect your systems and use a sample run to show what your team still needs to review.',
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
        heading: de ? 'Praxisbeispiele mit Testdaten' : 'Case studies with sample data',
        items: [
          { ...dolibarrCard(lang), previewArea: undefined,
            label: de ? 'Onlinehandel · Dolibarr' : 'E-commerce · Dolibarr',
            title: de ? 'Was passiert bei einer doppelten Bestellung?' : 'What if an order arrives twice?',
            previewResult: de ? '2 Übermittlungen · 1 Entwurf' : '2 submissions · 1 draft',
            body: de ? 'Ich habe dieselbe Bestellung zweimal nacheinander an das lokale Dolibarr-System gesendet. Ein Entwurf mit zwei Positionen (170,00 € netto) blieb zur Freigabe offen.' : 'I sent the same order twice in succession to a local Dolibarr instance. It kept one draft with two items (170.00 € net), awaiting approval.' },
          { id: 'e-invoice-home', title: de ? 'Welche Daten stehen in der E-Rechnung?' : 'What’s in the e-invoice?',
            label: de ? 'Steuerkanzlei · n8n' : 'Tax practice · n8n',
            cover: { title: de ? ['E-Rechnungen', 'auslesen und prüfen'] : ['Read and validate', 'e-invoices'], platformName: 'n8n', image: { src: '/case-evidence/cover-xrechnung.webp', width: 540, height: 720 } },
            preview: n8nCaptures('e-invoice',lang)[1],
            previewResult: de ? '3 Felder ausgelesen' : '3 fields extracted',
            body: de ? 'n8n las Nummer, Währung und Bruttobetrag (595,00 €) aus der Musterrechnung. Die Datei bestand die separate KoSIT-Prüfung. Es gab keine Buchung.' : 'n8n read the number, currency and gross amount (595.00 €) from a sample invoice. The file passed a separate KoSIT check. Nothing was posted.',
            link: { label: de ? 'E-Rechnungs-Test ansehen' : 'See the e-invoice test', href: PAGE_PAIRS.eInvoice[index] },
          },
          { id: 'journal-delivery-home', title: de ? 'Was tun, wenn der Preis fehlt?' : 'What if the price is missing?',
            label: de ? 'Logistik · n8n' : 'Logistics · n8n',
            cover: { title: de ? ['Lieferscheine', 'im Belegjournal prüfen'] : ['Review delivery notes', 'in the receipt journal'], platformName: 'n8n / Telegram', image: { src: '/case-evidence/cover-receipt-journal.webp', width: 540, height: 720 } },
            preview: n8nCaptures('receipt-journal',lang)[1],
            previewResult: de ? 'Lieferschein ohne Betrag erfasst' : 'Delivery note saved without a price',
            body: de ? 'Das Betragsfeld blieb im Testjournal leer. Den Fotoeingang über Telegram und den Eintrag im Journal habe ich getrennt getestet.' : 'The amount field stayed blank in the test journal. I tested photo intake via Telegram and the journal entry separately.',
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
        paragraphs: [de ? 'Welchen Schritt möchten Sie abgeben? Beschreiben Sie kurz, was bei Ihnen ankommt, welches Programm Sie nutzen und wer das Ergebnis prüft.' : 'Which step takes up your time? Tell me what comes in, which software you use and who checks the result.'],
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
    schemaKinds: ['Person', 'Organization', 'WebSite', 'WebPage'],
  };
}

export const HOME_DE = home('de');
export const HOME_EN = home('en');
