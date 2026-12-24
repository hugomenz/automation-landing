import { siteConfig } from '../site.config';
import { dolibarrCard } from './dolibarr';
import { homeWorkflowCards } from './case-gallery';
import { n8nCaptures } from './workflow-captures';
import { N8N_WORKFLOW_PATHS } from './workflow-detail';
import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from './page.helpers';
import type { PageDefinition, PageLanguage } from './page.types';

function home(lang: PageLanguage): PageDefinition {
  const de = lang === 'de';
  const index = de ? 0 : 1;
  const path = PAGE_PAIRS.home[index];
  const catalogue = PAGE_PAIRS.cases[index];
  const [invoice] = homeWorkflowCards(lang);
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
        intro: de ? 'Mit Testdaten geprüft' : 'Checked with sample data',
        items: [
          { ...invoice, title: de ? 'Rechnungen gegen Bestellung prüfen (n8n)' : 'Match invoices to orders (n8n)',
            previewArea: { x: 785, y: 330, width: 332 },
            previewResult: de ? '+15 € Abweichung · nicht gebucht' : '+15 € discrepancy · not posted',
            body: de ? 'Der Ablauf vergleicht die Eingangsrechnung mit der Bestellung und markiert Abweichungen vor der Buchung. Die Freigabe bleibt beim Team.' : 'The workflow matches the incoming invoice to its order and flags discrepancies before posting. The team retains approval.' },
          { ...dolibarrCard(lang), previewArea: undefined,
            title: de ? 'Aufträge ins ERP übertragen (Dolibarr)' : 'Send orders to the ERP (Dolibarr)',
            previewResult: de ? '2 Übermittlungen · 1 Entwurf' : '2 submissions · 1 draft',
            body: de ? 'Dieselbe Bestellung zweimal gesendet; im lokalen ERP blieb genau ein Entwurf ohne Duplikat.' : 'The same order was submitted twice. Exactly one draft remained in the local ERP.' },
          { id: 'repair-example', title: de ? 'Workflow-Fehler bei Wiederholung beheben (n8n)' : 'Fix workflow retries (n8n)', label: de ? 'Lokaler Test · keine Editor-Aufnahme' : 'Local test · no editor capture',
            cover: { ...invoice.cover!, title: de ? ['n8n-Fehler', 'beheben'] : ['Fix n8n', 'errors'], image: n8nCaptures('retry-repair',lang)[3] },
            preview: n8nCaptures('retry-repair',lang)[3],
            previewResult: de ? '3 HTTP-Versuche · 1 Datensatz' : '3 HTTP attempts · 1 record',
            body: de ? 'Lokaler Reparaturtest mit Prüfprotokoll: Bei erneuten HTTP-Aufrufen bleibt der gespeicherte Datensatz eindeutig.' : 'Local repair test with a test record: repeated HTTP calls leave one unique stored record.',
            link: { label: de ? 'Retry-Reparatur ansehen' : 'See the retry repair', href: N8N_WORKFLOW_PATHS['retry-repair'][index] },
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
