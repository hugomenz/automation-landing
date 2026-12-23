import { accountingCards, homeWorkflowCards } from './case-gallery';
import { mistralWorkflowCards } from './mistral-cases';
import { POWER_AUTOMATE_SECTION, powerAutomateCards } from './power-automate-cases';
import { allWorkflowsLink } from './workflow-detail';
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
      de ? 'Workflow-Automatisierung aus Stuttgart | Hugo Martin' : 'Workflow automation and API integration | Hugo Martin',
      de ? 'Ich automatisiere Abläufe mit n8n und APIs, verbinde KI-Agenten mit Ihren Tools und entwickle Angular-Anwendungen. In Stuttgart und remote.'
        : 'I automate workflows with n8n and APIs, connect AI agents to your tools and develop Angular applications. Based in Stuttgart and available remotely.',
      PAGE_PAIRS.home),
    header: pageHeader(lang, PAGE_PAIRS.home[1 - index]),
    breadcrumbs: [{ label: de ? 'Startseite' : 'Home', path }],
    hero: {
      h1: de ? 'Workflows automatisieren. Systeme verbinden.' : 'Automate workflows. Connect your systems.',
      lead: de ? 'Ich automatisiere wiederkehrende Aufgaben und behebe Fehler in bestehenden Workflows. Von Rechnungen und Belegen bis zu internen Tools.'
        : 'I automate recurring tasks and fix problems in existing workflows, from processing invoices and receipts to connecting internal tools.',
      primaryCta: action,
      secondaryCta: { label: de ? 'Workflows ansehen' : 'See workflows', href: catalogue },
      services: [
        { label: de ? 'Buchhaltung automatisieren' : 'Accounting automation', href: PAGE_PAIRS.accounting[index] },
        { label: de ? 'KI-Agenten & MCP' : 'AI agents & MCP', href: PAGE_PAIRS.copilot[index] },
        { label: de ? 'n8n-Fehler beheben' : 'Fix n8n errors', href: de ? '/n8n-beratung-stuttgart/' : PAGE_PAIRS.automation[1] + '#n8n-repair-test' },
        { label: de ? 'Angular & Tests' : 'Angular & testing', href: PAGE_PAIRS.angular[index] },
      ],
      sectionLinks: [
        { label: 'n8n', href: catalogue + '#cases' },
        { label: 'Mistral', href: catalogue + '#mistral-workflows' },
        { label: 'Power Automate', href: catalogue + '#' + POWER_AUTOMATE_SECTION },
      ],
    },
    sections: [
      {
        id: 'examples',
        heading: de ? 'Drei Workflows im Test' : 'Three workflow tests',
        items: homeWorkflowCards(lang), layout: 'cards', links: [allWorkflowsLink(lang)],
        relatedWorkflows: [
          ...accountingCards(lang).filter(item => ['e-invoice', 'invoice-mail', 'receipt-journal'].includes(item.id!)),
          ...mistralWorkflowCards(lang, true),
          ...powerAutomateCards(lang, true),
        ].map(({ id, title, link }) => ({ id: id!, label: title!, href: link!.href })),
      },
      {
        id: de ? 'zusammenarbeit' : 'working-together',
        heading: de ? 'So arbeiten wir zusammen' : 'How we work together',
        layout: 'ledger', ordered: true,
        items: de ? [
          { id: 'einstieg', title: 'Ablauf klären', body: 'Sie zeigen mir einen konkreten Fall. Wir vereinbaren Ergebnis, Zugänge, Kosten und Zeitrahmen.' },
          { title: 'Mit Testdaten prüfen', body: 'Ich setze den Ablauf um. Wir testen, was ankommt und was bei fehlenden oder doppelten Daten passiert.' },
          { title: 'Übergeben', body: 'Sie erhalten die vereinbarten Dateien und eine Anleitung für Betrieb und Fehlerfälle.' },
        ] : [
          { id: 'starting-point', title: 'Agree on scope', body: 'Show me a specific task. We agree on the outcome, access, cost and timeline.' },
          { title: 'Test with sample data', body: 'I implement the workflow. We check the output and what happens with missing or duplicate data.' },
          { title: 'Hand over', body: 'You receive the agreed files and instructions for running the workflow and handling errors.' },
        ],
      },
      {
        id: de ? 'ueber-mich' : 'about-me', layout: 'profile',
        heading: 'Hugo Martin',
        paragraphs: [de ? 'Ich bin UX Engineer bei EPLAN und arbeite an einer Angular-Komponentenbibliothek. Ihre Projekte betreue ich persönlich und nebenberuflich, in Stuttgart oder remote.'
          : 'I work as a UX Engineer at EPLAN on an Angular component library. I take on independent projects part-time, in Stuttgart and remotely. You work directly with me.'],
        links: [
          { label: de ? 'Mehr über mich' : 'More about me', href: PAGE_PAIRS.about[index] },
          ...(de ? [{ label: 'Zusammenarbeit in Stuttgart', href: '/standorte/stuttgart/' }] : []),
          { label: de ? 'Alle Leistungen' : 'All services', href: PAGE_PAIRS.services[index] },
        ],
      },
    ],
    finalCta: {
      heading: de ? 'Welcher Schritt kostet Sie Zeit?' : 'Which step takes up your time?',
      body: de ? 'Beschreiben Sie kurz die Aufgabe, die beteiligten Tools und das gewünschte Ergebnis.'
        : 'Tell me about the task, the tools you use and the result you need.',
      action,
    },
    footer: pageFooter(lang),
    schemaKinds: ['Person', 'Organization', 'WebSite'],
  };
}

export const HOME_DE = home('de');
export const HOME_EN = home('en');
