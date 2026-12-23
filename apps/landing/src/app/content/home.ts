import { siteConfig } from '../site.config';
import { dolibarrCard } from './dolibarr';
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
  const [invoice, studio] = homeWorkflowCards(lang);
  const designer = powerAutomateCards(lang).find(card => card.id === 'power-automate-reconciliation')!;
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
      h1: de ? 'Geschäftsprozesse automatisieren' : 'Automate business processes',
      lead: de ? 'Von der Buchhaltung über die Auftragsbearbeitung bis zur internen Freigabe. Ich automatisiere kaufmännische Abläufe und verbinde Ihre bestehenden Systeme.'
        : 'From accounting and order processing to internal approvals, I automate day-to-day operations and connect the systems you already use.',
      portrait: { src: siteConfig.founder.portraitSrc, alt: 'Hugo Martin', width: 400, height: 400 },
      primaryCta: action,
      services: [
        { label: de ? 'Prüfpilot Buchhaltung' : 'Accounting pilot', href: PAGE_PAIRS.accounting[index] },
        { label: de ? 'KI-Agenten & MCP' : 'AI agents & MCP', href: PAGE_PAIRS.copilot[index] },
        { label: de ? 'n8n reparieren' : 'Repair n8n', href: de ? '/n8n-beratung-stuttgart/' : PAGE_PAIRS.automation[1] + '#n8n-repair-test' },
        { label: 'Angular & Playwright', href: PAGE_PAIRS.angular[index] },
      ],
      platforms: [
        { label: 'n8n', href: invoice.link!.href },
        { label: 'Mistral Studio', href: studio.link!.href },
        { label: 'Power Automate', href: designer.link!.href },
        { label: 'sevdesk', href: PAGE_PAIRS.accounting[index] + '#sevdesk' },
        { label: 'Fava / Beancount', href: PAGE_PAIRS.fava[index] },
        { label: 'Telegram', href: N8N_WORKFLOW_PATHS['receipt-journal'][index] },
        { label: 'Dolibarr', href: PAGE_PAIRS.dolibarr[index] },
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
        heading: de ? 'Ausgewählte Workflows' : 'Selected workflows',
        items: [...homeWorkflowCards(lang).slice(0, 2), dolibarrCard(lang)], layout: 'cards', links: [allWorkflowsLink(lang)],
        relatedWorkflows: [
          ...accountingCards(lang).filter(item => ['e-invoice', 'invoice-mail', 'receipt-journal', 'webhook-replay'].includes(item.id!)),
          ...mistralWorkflowCards(lang, true),
          ...powerAutomateCards(lang, true),
        ].map(({ id, title, link }) => ({ id: id!, label: title!, href: link!.href })),
      },
      {
        id: de ? 'zusammenarbeit' : 'working-together',
        heading: de ? 'Zusammenarbeit' : 'Working together',
        layout: 'comparison',
        items: [
          {
            id: de ? 'einstieg' : 'starting-point',
            title: de ? 'Rechnungsprozess prüfen' : 'Test an invoice workflow',
            body: de ? 'Ich teste eine passende Rechnung und eine Abweichung. Sie erhalten das Prüfprotokoll mit Belegnummer, Soll und Ist. Ihr Team entscheidet über die Freigabe.'
              : 'I test a matching invoice and an exception. You get a report with the reference, expected amount and actual amount. Your team decides what to approve.',
            link: { ...contactAction(lang, 'process-automation', de ? 'Prüfpilot besprechen' : 'Discuss a pilot'), contactFormVariant: 'invoice-review' },
          },
          {
            id: 'retry-repair', title: de ? 'n8n-Workflow reparieren' : 'Repair an n8n workflow',
            body: de ? 'Ich behebe den Fehler und prüfe mit Ihrer Freigabe, was nach einem zweiten Versuch ankommt. Sie erhalten die Korrektur und eine Anleitung zum Zurücksetzen.'
              : 'I fix the error and, with your permission, check the destination after a retry. I hand over the change and instructions for rolling it back.',
            link: { ...contactAction(lang, 'process-automation', de ? 'Fehler beschreiben' : 'Describe the error'), contactFormVariant: 'n8n-repair' },
          },
        ],
        links: [{ label: de ? 'Reparaturbeispiel mit drei Zustellversuchen' : 'Repair example with three delivery attempts', href: N8N_WORKFLOW_PATHS['retry-repair'][index] }],
      },
      {
        id: de ? 'ueber-mich' : 'about-me', layout: 'text',
        heading: 'Hugo Martin · Stuttgart',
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
      heading: de ? 'Ihr Projekt' : 'Your project',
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
