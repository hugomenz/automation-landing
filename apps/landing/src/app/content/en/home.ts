import { featuredWorkflowCards } from '../case-gallery';
import { mistralWorkflowCards } from '../mistral-cases';
import { POWER_AUTOMATE_SECTION, powerAutomateCards, powerAutomateCatalogueLink } from '../power-automate-cases';
import { allWorkflowsLink } from '../workflow-detail';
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
    'Workflow Automation for E-invoices and Receipts | Hugo Martin',
    'Workflow automation from Stuttgart. Explore n8n for e-invoices, Mistral for OCR and AI agents, and Power Automate for Microsoft 365.',
    PAGE_PAIRS.home,
  ),
  header: pageHeader('en', '/'),
  breadcrumbs: [{ label: 'Home', path: '/en/' }],
  hero: {
    h1: 'Capture e-invoices and receipts',
    lead: 'I prepare invoice data and receipt photos for review. A test run shows which fields arrive and which items need someone to check them.',
    primaryCta: contactAction('en', 'process-automation', 'Discuss a workflow'),
    sectionLinks: [
      { label: 'n8n Workflows', href: '#examples' },
      { label: 'Mistral Workflows', href: '#mistral-workflows' },
      { label: 'Power Automate Workflows', href: `#${POWER_AUTOMATE_SECTION}` },
    ],
  },
  sections: [
    {
      id: 'examples',
      heading: 'n8n Workflows',
      items: featuredWorkflowCards('en'),
      layout: 'cards',
    },
    {
      id: 'mistral-workflows',
      heading: 'Mistral Workflows',
      items: mistralWorkflowCards('en', true),
      links: [allWorkflowsLink('en')],
      layout: 'cards',
    },
    {
      id: POWER_AUTOMATE_SECTION,
      heading: 'Power Automate Workflows',
      items: powerAutomateCards('en', true),
      links: [powerAutomateCatalogueLink('en')],
      layout: 'cards',
    },
    {
      id: 'services',
      heading: 'Where I can help',
      items: [
        {
          title: 'Move data between existing tools',
          body: 'Prepare invoice data for review or pass an enquiry from a form to your CRM.',
          link: { label: 'Explore automation', href: PAGE_PAIRS.automation[1] },
        },
        {
          title: 'Repair a failing n8n workflow',
          body: 'Trace failures, missing handovers or duplicate records. Check the fix with a test case.',
          link: { label: 'See the n8n repair test', href: '/en/process-automation/#n8n-repair-test' },
        },
        {
          title: 'Prepare replies to incoming messages',
          body: 'An AI agent can sort chat enquiries by topic and prepare replies for someone to approve. It uses the tools and data sources you agree on.',
          link: { label: 'AI agents & MCP', href: PAGE_PAIRS.copilot[1] },
        },
      ],
      layout: 'list',
    },
    {
      id: 'starting-point',
      heading: 'What helps in the first conversation',
      points: [
        'Which step keeps repeating or getting stuck?',
        'Where does the workflow start and where does the result need to go?',
        'How does the team know the handover worked?',
      ],
      layout: 'text',
    },
    {
      id: 'working-together',
      heading: 'Clear scope and direct collaboration',
      paragraphs: [
        'Before starting, we agree on scope, cost and timing. We then build and review one specific part. The handover includes the agreed files or workflows and clear documentation.',
        'I work independently and offer these services alongside my main job. We agree on availability and any further support for each project.',
      ],
      layout: 'text',
    },
    {
      id: 'about-me',
      heading: 'Hugo Martin. Technical background, practical development.',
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
        answer: 'Yes. We can check how to connect the tools you use or where a current workflow is getting stuck.',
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
    note: 'A short description is enough for the first contact.',
  },
  footer: pageFooter('en'),
  schemaKinds: ['Person', 'Organization', 'WebSite', 'FAQPage'],
} as const satisfies PageDefinition;
