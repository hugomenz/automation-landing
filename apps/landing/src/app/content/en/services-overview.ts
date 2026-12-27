import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from '../page.helpers';
import { sectorExamples } from '../sector-examples';
import type { PageDefinition } from '../page.types';

export const SERVICES_OVERVIEW_EN = {
  key: 'services-overview-en',
  path: '/en/services/',
  lang: 'en',
  locale: 'en_GB',
  seo: pageSeo(
    'en',
    '/en/services/',
    'Process Automation, Accounting, Angular & QA | Hugo Martin',
    'Automation, Angular and QA services. Explore n8n, Make and Mistral Studio tests for trades, tax practices, e-commerce and logistics using sample data.',
    PAGE_PAIRS.services,
  ),
  header: pageHeader('en', PAGE_PAIRS.services[0]),
  breadcrumbs: [
    { label: 'Home', path: '/en/' },
    { label: 'Services', path: '/en/services/' },
  ],
  hero: {
    h1: 'Services',
    lead: 'I automate routine office tasks and test web applications. We use a sample workflow to decide which steps need your team’s approval.',
    secondaryCta: { label: 'Examples by industry', href: '#industries' },
    primaryCta: contactAction('en', 'process-automation', 'Discuss your project'),
  },
  sections: [
    {
      id: 'offer',
      heading: 'Service areas',
      items: [
        { title: 'Orders and approvals', body: 'Transfer accepted orders into your ERP without duplicates and prepare internal approvals.', link: { label: 'Business processes', href: PAGE_PAIRS.automation[1] } },
        { title: 'Accounting automation', body: 'Match receipts to purchase orders, flag differences for approval and read electronic invoices.', link: { label: 'Accounting', href: PAGE_PAIRS.accounting[1] } },
        { title: 'AI agents & MCP', body: 'Sort incoming requests and prepare drafts. We agree on tool permissions and approval boundaries first.', link: { label: 'AI agents & MCP', href: PAGE_PAIRS.copilot[1] } },
        { title: 'Angular development', body: 'Improve existing business applications, forms and navigation with maintainable code.', link: { label: 'Angular development', href: PAGE_PAIRS.angular[1] } },
        { title: 'QA & Playwright tests', body: 'Use Playwright to check that forms and order entry still work after an update.', link: { label: 'QA automation', href: PAGE_PAIRS.angular[1] + '#navigation-qa' } },
      ],
      layout: 'list',
      links: [{ label: 'See practical examples', href: PAGE_PAIRS.cases[1] }],
    },
    sectorExamples('en'),
    {
      id: 'working-together',
      heading: 'Working together',
      paragraphs: ['You work with me directly. We agree on scope, review criteria, cost and availability before starting.'],
      links: [
        { label: 'About Hugo Martin', href: '/en/about/' },
        { label: 'n8n repair test', href: '/en/process-automation/#n8n-repair-test' },
      ],
      layout: 'text',
    },
  ],
  finalCta: {
    heading: 'Where does work get held up?',
    body: 'One example is enough. What comes in, which software do you use and who checks the result?',
    action: contactAction('en', 'general', 'Discuss your project'),
  },
  footer: pageFooter('en'),
  schemaKinds: ['Service', 'CollectionPage', 'BreadcrumbList'],
} as const satisfies PageDefinition;
