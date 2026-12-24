import { siteConfig } from '../site.config';
import { dolibarrCard } from './dolibarr';
import { accountingCards, homeWorkflowCards } from './case-gallery';
import { mistralWorkflowCards } from './mistral-cases';
import { POWER_AUTOMATE_SECTION, powerAutomateCards } from './power-automate-cases';
import { n8nCaptures } from './workflow-captures';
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
  const action = contactAction(lang, 'general', de ? 'Ablauf besprechen' : 'Discuss a workflow');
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
      lead: de ? 'Weniger manuelle Arbeit in Buchhaltung, Auftragsbearbeitung und Freigaben. Ich verbinde Ihre Systeme mit n8n, APIs und KI.'
        : 'Less manual work in accounting, order processing and approvals. I connect your systems with n8n, APIs and AI.',
      portrait: { src: siteConfig.founder.portraitSrc, alt: 'Hugo Martin', width: 400, height: 400 },
      primaryCta: action,
      services: [
        { label: de ? 'Buchhaltung & ERP' : 'Accounting & ERP', href: PAGE_PAIRS.accounting[index] },
        { label: de ? 'KI-Agenten' : 'AI agents', href: PAGE_PAIRS.copilot[index] },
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
        heading: de ? 'Getestete Abläufe' : 'Tested examples',
        items: [
          { ...invoice, cover: { ...invoice.cover!, title: de ? ['Rechnungen', 'prüfen'] : ['Check', 'invoices'] },
            previewArea: { x: 785, y: 330, width: 332 },
            previewResult: de ? '+15 € Abweichung · nicht gebucht' : '+15 € discrepancy · not posted',
            contactLink: { ...contactAction(lang, 'process-automation', de ? 'Ähnlichen Ablauf besprechen' : 'Discuss a similar workflow'), contactFormVariant: 'invoice-review' } },
          { ...dolibarrCard(lang), cover: { ...dolibarrCard(lang).cover!, title: de ? ['Aufträge ins ERP', 'übertragen'] : ['Send orders', 'to ERP'] },
            contactLink: contactAction(lang, 'process-automation', de ? 'Ähnlichen Ablauf besprechen' : 'Discuss a similar workflow') },
          { id: 'repair-example', title: de ? 'n8n-Fehler beheben' : 'Fix n8n errors', label: de ? 'Lokaler Test · keine Editor-Aufnahme' : 'Local test · no editor capture',
            cover: { ...invoice.cover!, title: de ? ['n8n-Fehler', 'beheben'] : ['Fix n8n', 'errors'], image: n8nCaptures('retry-repair',lang)[3] },
            preview: n8nCaptures('retry-repair',lang)[3],
            previewResult: de ? '3 HTTP-Versuche → 1 Datensatz' : '3 HTTP attempts → 1 record',
            body: de ? 'Lokaler Reparaturtest · Prüfprotokoll, keine Editor-Aufnahme.' : 'Local repair test · test record, no editor capture.',
            link: { label: de ? 'Reparaturtest ansehen' : 'See the repair test', href: N8N_WORKFLOW_PATHS['retry-repair'][index] },
            contactLink: { ...contactAction(lang, 'process-automation', de ? 'Ähnlichen Fehler besprechen' : 'Discuss a similar error'), contactFormVariant: 'n8n-repair' } },
        ], layout: 'cards', links: [allWorkflowsLink(lang)],
        relatedWorkflows: [
          ...accountingCards(lang).filter(item => ['e-invoice', 'invoice-mail', 'receipt-journal', 'webhook-replay'].includes(item.id!)),
          ...mistralWorkflowCards(lang, true),
          ...powerAutomateCards(lang, true),
        ].map(({ id, title, link }) => ({ id: id!, label: title!, href: link!.href })),
      },
      {
        id: de ? 'zusammenarbeit' : 'working-together',
        heading: de ? 'So starten wir' : 'How we start',
        intro: de ? 'Umfang und Preis vereinbaren wir vorab.' : 'We agree on scope and price before work starts.',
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
