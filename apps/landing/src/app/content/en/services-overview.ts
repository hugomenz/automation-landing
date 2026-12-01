import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from '../page.helpers';
import type { PageDefinition } from '../page.types';
import { serviceChoices } from '../service-choices';

export const SERVICES_OVERVIEW_EN = {
  key: 'services-overview-en',
  path: '/en/services/',
  lang: 'en',
  locale: 'en_GB',
  seo: pageSeo(
    'en',
    '/en/services/',
    'IT Services: AI Agents, MCP & Automation | Hugo Martin',
    'My services: AI agents, MCP and API integration, process automation, Angular web applications and development workflows with GitHub Copilot.',
    PAGE_PAIRS.services,
  ),
  header: pageHeader('en', PAGE_PAIRS.services[0]),
  breadcrumbs: [
    { label: 'Home', path: '/en/' },
    { label: 'Services', path: '/en/services/' },
  ],
  hero: {
    h1: 'AI agents, automation and web applications',
    lead: 'I support small businesses and development teams with technical implementation: connecting agents to tools, automating manual workflows and building suitable applications.',
    primaryCta: contactAction('en'),
  },
  sections: [
    {
      id: 'offer',
      heading: 'How I can help',
      items: serviceChoices.en,
      layout: 'directory',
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
