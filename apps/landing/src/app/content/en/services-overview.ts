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
    'Automation and Angular Development Services | Hugo Martin',
    'n8n workflows, AI agents and MCP, plus Angular architecture and component libraries. See workflow tests and public source code.',
    PAGE_PAIRS.services,
  ),
  header: pageHeader('en', PAGE_PAIRS.services[0]),
  breadcrumbs: [
    { label: 'Home', path: '/en/' },
    { label: 'Services', path: '/en/services/' },
  ],
  hero: {
    kicker: 'IT services · Hugo Martin',
    h1: 'Automation and Angular development for your team',
    lead: 'I automate recurring work between your tools and help development teams extend their Angular applications and component libraries.',
    primaryCta: contactAction('en'),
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
          title: 'Angular architecture and component libraries',
          body: 'Extend existing Angular applications, define component APIs and implement design systems with tests and documentation.',
          link: { label: 'Angular projects and training', href: PAGE_PAIRS.angular[1] },
        },
      ],
      links: [
        { label: 'See tested workflows', href: PAGE_PAIRS.cases[1] },
        { label: 'AI agents & MCP', href: PAGE_PAIRS.copilot[1] },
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
