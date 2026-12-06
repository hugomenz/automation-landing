import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from '../page.helpers';
import type { PageDefinition } from '../page.types';

export const HOME_EN = {
  key: 'home-en',
  path: '/en/',
  lang: 'en',
  locale: 'en_GB',
  seo: pageSeo(
    'en',
    '/en/',
    'AI Agents & Process Automation | Hugo Martin',
    'AI agents, MCP and API integration, process automation and custom web applications. IT services from Hugo Martin in Stuttgart and remotely.',
    PAGE_PAIRS.home,
  ),
  header: pageHeader('en', '/'),
  breadcrumbs: [{ label: 'Home', path: '/en/' }],
  hero: {
    h1: 'Automation and web development',
    lead: 'I’m Hugo Martin, a software developer in Stuttgart. I build internal web apps and connect the tools your team uses every day.',
    primaryCta: contactAction('en'),
    secondaryCta: { label: 'Invoice handoff example', href: '/en/#starting-point' },
  },
  sections: [
    {
      id: 'services',
      heading: 'Services',
      layout: 'directory',
      items: [
        { link: { label: 'Process automation', href: '/en/process-automation/' }, body: 'Move data between your inbox, forms and CRM.' },
        { link: { label: 'Angular development', href: '/en/angular-development/' }, body: 'Build internal apps, forms and reusable components.' },
        { link: { label: 'AI agents and MCP', href: '/en/github-copilot/' }, body: 'Connect agents to your data and tools.' },
        { link: { label: 'GitHub Copilot', href: '/en/github-copilot/#development' }, body: 'Set up repeatable development tasks in your repository.' },
      ],
    },
    {
      id: 'starting-point',
      heading: 'From inbox to invoice archive',
      paragraphs: [
        'When invoices arrive by email, someone often has to file each attachment by hand. I can connect your inbox to your archive and add a check that confirms each invoice arrived.',
      ],
      links: [{ label: 'Invoice handoff and prices (in German)', href: '/leistungen/beleguebergabe-automatisieren/' }],
      layout: 'text',
    },
    {
      id: 'working-together',
      heading: 'Working together',
      paragraphs: [
        'You describe the task, the tools involved and the result you want. We identify a practical scope and any information needed before development.',
        'Before starting, we agree on scope, cost and timing. We then build and review one specific part. The handover includes the agreed files or workflows and clear documentation.',
        'I work independently and offer these services alongside my main job. We agree on availability and any further support for each project.',
      ],
      layout: 'text',
    },
    {
      id: 'about-me',
      heading: 'About me',
      paragraphs: [
        'I moved from mechanical engineering into software development. Today, I work as a UX Engineer at EPLAN on a shared Angular component library and tools for developers.',
        'A main focus is AI-assisted development with GitHub Copilot: custom skills and agents, MCP connections and coordination of recurring tasks. This technical experience also shapes my independent work.',
      ],
      links: [{ label: 'More about me', href: '/en/about/' }],
      layout: 'profile',
    },
  ],
  faq: {
    id: 'questions',
    heading: 'Before your first project',
    items: [
      {
        question: 'Do I need a complete specification?',
        answer: 'A short description is enough for the first contact: what happens today, which tools are involved and what should change? We use that to define a suitable first scope.',
      },
      {
        question: 'Can you help with an existing system?',
        answer: 'Yes. An MCP or API connection, an agent workflow, a feature or an Angular component can be a useful starting point.',
      },
      {
        question: 'How do we agree on price and availability?',
        answer: 'Both depend on the task, access requirements and effort. Before you commission the work, I provide a clear proposal for scope, cost and timing. We plan around my part-time availability.',
      },
    ],
  },
  finalCta: {
    heading: 'Which task would you like to work on?',
    body: 'Briefly describe your current workflow, the tools you use and the result you want. We can then discuss a practical next step.',
    action: contactAction('en'),
  },
  footer: pageFooter('en'),
  schemaKinds: ['Person', 'Organization', 'WebSite', 'FAQPage'],
} as const satisfies PageDefinition;
