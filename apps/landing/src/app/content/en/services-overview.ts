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
    h1: 'Where does work get stuck?',
    lead: 'Filing invoices, copying data or maintaining internal tools takes time. Choose the task you want help with.',
    primaryCta: contactAction('en', 'general', 'Discuss your task'),
  },
  sections: [
    {
      id: 'offer',
      heading: 'Choose a service by task',
      layout: 'directory',
      items: [
        { link: { label: 'Hand off invoices', href: '/leistungen/beleguebergabe-automatisieren/' }, body: 'From inbox to archive. Three setup and repair packages. Details in German.' },
        { link: { label: 'Automate work between tools', href: '/en/process-automation/' }, body: 'Connect forms, email and CRM records through APIs or webhooks.' },
        { link: { label: 'Connect an AI agent', href: '/en/github-copilot/' }, body: 'Give an agent access to the data and tools it needs through MCP.' },
        { link: { label: 'Build an internal web app', href: '/en/angular-development/' }, body: 'Create forms, approvals and data views in Angular.' },
        { link: { label: 'Set up GitHub Copilot', href: '/en/github-copilot/#development' }, body: 'Give Copilot project context and repeatable tasks in your repository.' },
      ],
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
