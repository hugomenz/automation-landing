import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from '../page.helpers';
import type { PageDefinition } from '../page.types';

export const ABOUT_HUGO_MARTIN_EN = {
  key: 'about-hugo-martin-en',
  path: '/en/about/',
  lang: 'en',
  locale: 'en_GB',
  seo: pageSeo(
    'en',
    '/en/about/',
    'About Hugo Martin | Automation, Angular & QA',
    'Stuttgart-based UX Engineer with experience in Angular, process automation and reproducible tests. Direct collaboration and documented handover.',
    PAGE_PAIRS.about,
  ),
  header: pageHeader('en', PAGE_PAIRS.about[0]),
  breadcrumbs: [
    { label: 'Home', path: '/en/' },
    { label: 'About Hugo Martin', path: '/en/about/' },
  ],
  hero: {
    h1: 'About Hugo Martin',
    lead: 'I combine UX and Angular development with practical process automation and reproducible tests.',
    primaryCta: contactAction('en'),
    secondaryCta: {
      label: 'My LinkedIn profile',
      href: 'https://www.linkedin.com/in/hugomartin-menz/',
      external: true,
    },
    portrait: {
      src: '/hugo.jfif',
      alt: 'Portrait of Hugo Martin',
      width: 400,
      height: 400,
    },
  },
  sections: [
    {
      id: 'background',
      heading: 'My approach and technical background',
      paragraphs: [
        'My background is in mechanical engineering, and I now work in software development. As a UX Engineer I work with Angular, component libraries and internal tools. I start an automation project with one clear, testable use case.',
        'Depending on the workflow, I check retries, duplicates and approval boundaries with test data. The solution is handed over after agreed checks.',
      ],
      layout: 'text',
    },
    {
      id: 'services',
      heading: 'What you can ask me to build',
      items: [
        { title: 'Process & document automation', body: 'Check inputs, transfer draft orders and prevent duplicates.', link: { label: 'Process automation', href: '/en/process-automation/' } },
        { title: 'Improve Angular interfaces', body: 'Structure forms, navigation and components clearly and maintainably.', link: { label: 'Angular development', href: '/en/angular-development/' } },
        { title: 'QA & Playwright checks', body: 'Reproducible tests for critical user journeys and layout checks.', link: { label: 'QA automation', href: '/en/angular-development/#navigation-qa' } },
      ],
      links: [
        { label: 'See documented tests', href: '/en/cases/' },
        { label: 'AI agents & MCP', href: '/en/github-copilot/' },
      ],
      layout: 'list',
    },
    {
      id: 'working-together',
      heading: 'You work directly with me',
      paragraphs: ['I work independently alongside my main role. We agree on scope, availability, cost and handover before starting. We can communicate and prepare documentation in German, English or Spanish.'],
      links: [{ label: 'Working together in Stuttgart (German)', href: '/standorte/stuttgart/', lang: 'de' }],
      layout: 'text',
    },
  ],
  finalCta: {
    heading: 'Get in touch',
    body: 'Tell me briefly about your project. We can decide which first test step is useful.',
    action: contactAction('en', 'general', 'Get in touch'),
  },
  footer: pageFooter('en'),
  schemaKinds: ['ProfilePage', 'BreadcrumbList'],
} as const satisfies PageDefinition;

export const CONTACT_EN = {
  key: 'contact-en',
  path: '/en/contact/',
  lang: 'en',
  locale: 'en_GB',
  seo: pageSeo(
    'en',
    '/en/contact/',
    'Project Enquiry | Hugo Martin',
    'Describe a manual business process or an application that needs testing. Contact Hugo Martin directly in Stuttgart.',
    PAGE_PAIRS.contact,
  ),
  header: pageHeader('en', PAGE_PAIRS.contact[0]),
  breadcrumbs: [
    { label: 'Home', path: '/en/' },
    { label: 'Contact', path: '/en/contact/' },
  ],
  hero: { h1: 'Tell me about your workflow.', lead: 'Write a few sentences about the process that takes time today or the web application you would like to test.' },
  sections: [
    {
      id: 'enquiry-help',
      heading: 'What helps with a first assessment',
      items: [
        { title: 'Bottleneck', body: 'Which step takes time or causes errors today?' },
        { title: 'Tools', body: 'Which systems and data are involved?' },
        { title: 'Result', body: 'What needs to be ready for review or approval?' },
      ],
      links: [{ label: 'See practical examples', href: PAGE_PAIRS.cases[1] }],
      layout: 'list',
    },
  ],
  finalCta: {
    heading: 'Your project enquiry',
    body: 'One specific example with test data is enough. Please do not send confidential documents or credentials.',
    action: contactAction('en', 'general', 'Send an enquiry'),
  },
  footer: pageFooter('en'),
  schemaKinds: ['ContactPage', 'BreadcrumbList'],
} as const satisfies PageDefinition;
