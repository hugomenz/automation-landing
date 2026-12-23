import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from '../page.helpers';
import type { PageDefinition } from '../page.types';

export const SERVICES_OVERVIEW_EN = {
  key: 'services-overview-en',
  path: '/en/services/',
  lang: 'en',
  locale: 'en_GB',
  seo: pageSeo(
    'en',
    '/en/services/',
    'Workflow Automation Services | Hugo Martin',
    'Automate manual steps, investigate n8n failures and connect AI agents to the tools you use. Explore workflows tested with sample data.',
    PAGE_PAIRS.services,
  ),
  header: pageHeader('en', PAGE_PAIRS.services[0]),
  breadcrumbs: [
    { label: 'Home', path: '/en/' },
    { label: 'Services', path: '/en/services/' },
  ],
  hero: {
    kicker: 'IT services · Hugo Martin',
    h1: 'Automation for the workflows you already use',
    lead: 'I connect your existing tools and use a specific test case to check that the handover works as agreed.',
    primaryCta: contactAction('en', 'process-automation', 'Discuss a workflow'),
    secondaryCta: { label: 'See workflows', href: PAGE_PAIRS.cases[1] },
    trustLine: 'Stuttgart and remote · direct contact · clear project scope',
  },
  sections: [
    {
      id: 'offer',
      heading: 'How I can help',
      items: [
        {
          title: 'Automation with n8n, APIs and AI agents',
          body: 'Process inputs such as forms and invoices, move data between tools and surface exceptions for review. Connect AI agents through MCP for specific tasks.',
          link: { label: 'Automation', href: PAGE_PAIRS.automation[1] },
        },
        {
          title: 'Repair an existing n8n workflow',
          body: 'Find out why records are missing or duplicated and check the fix with a test case.',
          link: { label: 'See the n8n repair test', href: '/en/process-automation/#n8n-repair-test' },
        },
        {
          title: 'Connect AI agents to tools',
          body: 'Give an agent the data and interfaces it needs for a specific task and decide where a person reviews its output.',
          link: { label: 'AI agents & MCP', href: PAGE_PAIRS.copilot[1] },
        },
        {
          title: 'Accounting automation',
          body: 'Match invoices with orders and flag differences before approval.',
          link: { label: 'Accounting workflows', href: PAGE_PAIRS.accounting[1] },
        },
        {
          title: 'Angular development and testing',
          body: 'Build components for internal applications and test how they behave.',
          link: { label: 'Angular development', href: PAGE_PAIRS.angular[1] },
        },
      ],
      layout: 'list',
    },
    {
      id: 'working-together',
      heading: 'From a specific task to a useful solution',
      paragraphs: [
        'We start with your workflow, existing systems and intended result. We then agree on the scope, review criteria, cost and timing.',
        'The agreed result includes implementation, suitable checks and a clear handover. Source code, workflows or agent configurations are documented for continued use.',
        'I work directly with you alongside my main role. We agree on availability and further support for each project.',
      ],
      links: [{ label: 'About my technical background', href: '/en/about/' }],
      layout: 'text',
    },
  ],
  finalCta: {
    heading: 'Which task would you like to work on?',
    body: 'Briefly describe the current workflow, your tools and the result you need. A specific task is enough for an initial discussion.',
    action: contactAction('en'),
  },
  footer: pageFooter('en'),
  schemaKinds: ['Service', 'BreadcrumbList'],
} as const satisfies PageDefinition;
