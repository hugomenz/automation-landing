import { contactAction, pageHeader, pageSeo, PAGE_PAIRS } from '../page.helpers';
import type { PageDefinition } from '../page.types';
import { projectUrls } from '../projects';
import { serviceChoices } from '../service-choices';

export const HOME_EN = {
  key: 'home-en',
  path: '/en/',
  lang: 'en',
  locale: 'en_GB',
  seo: pageSeo(
    'en',
    '/en/',
    'Workflow automation, AI agents and web apps | Hugo Martin',
    'Hugo Martin connects your systems, automates manual work and builds AI agents and internal web apps. Independent software development in Stuttgart and remotely.',
    PAGE_PAIRS.home,
  ),
  header: pageHeader('en', '/'),
  breadcrumbs: [{ label: 'Home', path: '/en/' }],
  hero: {
    h1: 'Less manual work between your tools',
    lead: 'I connect tools, automate recurring tasks and build internal web apps for small businesses and development teams.',
    primaryCta: contactAction('en'),
    secondaryCta: { label: 'Explore services', href: '#services' },
    detail: 'Hugo Martin · Independent software developer in Stuttgart',
    project: 'automation-lab',
  },
  sections: [
    {
      id: 'services',
      heading: 'What I can help with',
      items: serviceChoices.en,
      layout: 'directory',
    },
    {
      id: 'projects',
      heading: 'Independent projects you can try',
      projects: ['automation-lab', 'menz-ui'],
      links: [{ label: 'All Automation Lab demos (German)', href: projectUrls.automationLab }],
    },
    {
      id: 'starting-point',
      heading: 'Where a first project can start',
      points: [
        'Connect a form to your CRM and make invalid entries easier to spot.',
        'Use an agent to collect information your team currently looks up by hand.',
        'Add a view to an Angular app where your team can check or edit data.',
      ],
    },
    {
      id: 'working-together',
      heading: 'How we work together',
      ordered: true,
      items: [
        { title: 'Describe the task', body: 'Tell me about the current workflow, the tools and what you want to improve.' },
        { title: 'Agree on the scope', body: 'We agree on what to deliver, how to check it, the cost and the schedule.' },
        { title: 'Build and hand over', body: 'We check the work using examples we agreed on. You get the agreed files and instructions for running or extending the work.' },
      ],
    },
    {
      id: 'about-me',
      heading: 'Hugo Martin',
      paragraphs: [
        'I moved from mechanical engineering into software development. My main role is UX Engineer at EPLAN, where I work on an Angular component library and developer tools.',
        'I take on independent projects alongside my main role, in Stuttgart and remotely. You work directly with me and we agree on availability before starting.',
      ],
      links: [{ label: 'About me', href: PAGE_PAIRS.about[1] }],
      layout: 'profile',
    },
  ],
  faq: {
    id: 'questions',
    heading: 'Before starting a project',
    items: [
      {
        question: 'What should I include in an enquiry?',
        answer: 'Describe the current workflow, the tools you use and what should change. You can get in touch with a short description before you have a full specification.',
      },
      {
        question: 'Can you work with my existing systems?',
        answer: 'Yes. An API connection, an agent for one task or a feature in an existing Angular project can be a good place to start. We check the available interfaces and access together.',
      },
      {
        question: 'How do you agree on cost and timing?',
        answer: 'Before you commission any work, I propose a scope, cost and schedule based on the task and my availability alongside my main role.',
      },
    ],
  },
  finalCta: {
    heading: 'Which workflow would you like to improve?',
    body: 'Tell me where your team loses time today and what would make the work easier.',
    action: contactAction('en'),
  },
  schemaKinds: ['Person', 'WebSite', 'FAQPage'],
} as const satisfies PageDefinition;
