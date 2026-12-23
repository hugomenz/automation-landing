import { accountingCards, homeWorkflowCards } from './case-gallery';
import { mistralWorkflowCards } from './mistral-cases';
import { POWER_AUTOMATE_SECTION, powerAutomateCards } from './power-automate-cases';
import { allWorkflowsLink, N8N_WORKFLOW_PATHS } from './workflow-detail';
import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from './page.helpers';
import type { PageDefinition, PageLanguage } from './page.types';

function home(lang: PageLanguage): PageDefinition {
  const de = lang === 'de';
  const index = de ? 0 : 1;
  const path = PAGE_PAIRS.home[index];
  const catalogue = PAGE_PAIRS.cases[index];
  const [invoice, , studio] = homeWorkflowCards(lang);
  const designer = powerAutomateCards(lang).find(card => card.id === 'power-automate-reconciliation')!;
  const action = contactAction(lang, 'general', de ? 'Projekt besprechen' : 'Discuss a project');
  return {
    key: de ? 'home-de' : 'home-en',
    path, lang, locale: de ? 'de_DE' : 'en_GB',
    seo: pageSeo(lang, path,
      de ? 'Workflow-Automatisierung & Buchhaltung | Hugo Martin' : 'Workflow automation & accounting | Hugo Martin',
      de ? 'Ich prüfe Rechnungsabläufe, repariere n8n-Workflows und verbinde interne Tools über APIs. KI-Agenten und Angular-Entwicklung aus Stuttgart, auch remote.'
        : 'I test invoice workflows, repair n8n automations and connect internal tools via APIs. AI agents and Angular development in Stuttgart and remotely.',
      PAGE_PAIRS.home),
    header: pageHeader(lang, PAGE_PAIRS.home[1 - index]),
    breadcrumbs: [{ label: de ? 'Startseite' : 'Home', path }],
    hero: {
      h1: de ? 'Workflow-Automatisierung für Buchhaltung und Geschäftsprozesse' : 'Workflow automation for accounting and business operations',
      lead: de ? 'Ich prüfe Rechnungsdaten, repariere n8n-Workflows und verbinde Ihre Systeme über APIs. Interne Tools entwickle ich mit Angular.'
        : 'I check invoice data, fix n8n workflows and connect your systems via APIs. I build internal tools in Angular.',
      primaryCta: action,
      secondaryCta: { label: de ? 'Workflows ansehen' : 'See workflows', href: catalogue },
      services: [
        { label: de ? 'Buchhaltung automatisieren' : 'Accounting automation', href: PAGE_PAIRS.accounting[index] },
        { label: de ? 'KI-Agenten & MCP' : 'AI agents & MCP', href: PAGE_PAIRS.copilot[index] },
        { label: de ? 'n8n-Fehler beheben' : 'Fix n8n errors', href: de ? '/n8n-beratung-stuttgart/' : PAGE_PAIRS.automation[1] + '#n8n-repair-test' },
        { label: 'Angular & Playwright', href: PAGE_PAIRS.angular[index] },
      ],
      platforms: [
        { label: 'n8n Cloud', task: de ? 'Abgleich · Archiv' : 'Matching · archive', href: invoice.link!.href },
        { label: 'Mistral Studio', task: de ? 'OCR · manuell' : 'Manual OCR', href: studio.link!.href },
        { label: 'Power Automate', task: de ? 'Designer · Übung' : 'Designer practice', href: designer.link!.href },
        { label: 'Fava / Beancount', task: de ? 'Storno · Testbuch' : 'Reversal · test ledger', href: PAGE_PAIRS.fava[index] },
        { label: 'sevdesk', task: de ? 'Manueller Test · Belegentwurf' : 'Manual test · draft expense', href: PAGE_PAIRS.accounting[index] + '#sevdesk' },
      ],
      tools: [
        { label: de ? 'Gmail-Test' : 'Gmail test', href: N8N_WORKFLOW_PATHS['invoice-mail'][index] },
        { label: de ? 'Telegram-Testbot' : 'Telegram test bot', href: N8N_WORKFLOW_PATHS['receipt-journal'][index] },
        { label: de ? 'HubSpot-Vorschau' : 'HubSpot preview', href: N8N_WORKFLOW_PATHS.hubspot[index] },
      ],
      sectionLinks: [
        { label: 'n8n', href: catalogue + '#cases' },
        { label: 'Mistral', href: catalogue + '#mistral-workflows' },
        { label: 'Power Automate', href: catalogue + '#' + POWER_AUTOMATE_SECTION },
      ],
    },
    sections: [
      {
        id: de ? 'zusammenarbeit' : 'working-together',
        heading: de ? 'Wobei brauchen Sie Hilfe?' : 'What do you need help with?',
        layout: 'comparison',
        items: [
          {
            id: de ? 'einstieg' : 'starting-point',
            title: de ? 'Rechnungsprozess prüfen' : 'Test an invoice workflow',
            body: de ? 'Ich gleiche Rechnung und Bestellung ab. Wir testen einen passenden Beleg und eine Abweichung oder Dublette. Ihr Team erhält das Prüfprotokoll mit Belegreferenz, Soll und Ist und entscheidet über die Freigabe.'
              : 'I match invoices to orders. We test a match and a discrepancy or duplicate. Your team gets a report with the document reference, expected and actual values, and decides what to approve.',
            link: { ...contactAction(lang, 'process-automation', de ? 'Prüfpilot besprechen' : 'Discuss a pilot'), contactFormVariant: 'invoice-review' },
          },
          {
            title: de ? 'n8n-Workflow reparieren' : 'Repair an n8n workflow',
            body: de ? 'Ich reproduziere den Fehler und korrigiere den Workflow. Mit Ihrer Freigabe prüfe ich das Ergebnis im Zielsystem, auch nach einem erneuten Versuch. Sie erhalten die Änderung und eine Anleitung zum Zurücksetzen.'
              : 'I reproduce the error and fix the workflow. With authorised access, I check the destination after a normal run and a retry. You get the change and instructions for rolling it back.',
            link: { ...contactAction(lang, 'process-automation', de ? 'Fehler beschreiben' : 'Describe the error'), contactFormVariant: 'n8n-repair' },
          },
        ],
      },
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
