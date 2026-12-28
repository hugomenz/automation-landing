import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from '../page.helpers';
import type { PageDefinition } from '../page.types';

export const ANGULAR_DEVELOPMENT_EN = {
  key: 'angular-development-en',
  path: '/en/angular-development/',
  lang: 'en',
  locale: 'en_GB',
  seo: pageSeo(
    'en',
    '/en/angular-development/',
    'Angular Development & QA Automation | Hugo Martin',
    'Improve existing Angular applications and use reproducible Playwright regression tests to check forms, navigation and critical user journeys.',
    PAGE_PAIRS.angular,
  ),
  header: pageHeader('en', PAGE_PAIRS.angular[0], 'angular'),
  breadcrumbs: [
    { label: 'Home', path: '/en/' },
    { label: 'Applications', path: '/en/angular-development/' },
  ],
  hero: {
    h1: 'Improve web applications and test them reliably.',
    lead: 'I build forms and data views with Angular. I use Playwright to check, for example, that users can save and reopen an order.',
    primaryCta: contactAction('en', 'angular', 'Discuss your application'),
    secondaryCta: { label: 'Explore Menz UI', href: '#design-systems' },
  },
  sections: [
    {
      id: 'tasks',
      heading: 'Applications',
      intro: 'Improve and maintain existing business applications.',
      items: [
        { title: 'Forms and data views', body: 'Validation, clear errors and existing API connections.' },
        { title: 'Navigation and component libraries', body: 'Maintainable components and clear user journeys in your existing repository.' },
        { title: 'Responsive layout', body: 'Find and address layout issues across mobile and desktop.' },
      ],
      layout: 'list',
    },
    { id: 'navigation-qa',
      heading: 'QA & test automation',
      intro: 'For an agreed user journey, you receive a repeatable Playwright test script with instructions to run it and documented results. If a test fails, we investigate the agreed journey using a trace or other failure evidence. We need an authorised test environment and the expected outcome.',
      items: [
        { title: 'Regression tests', body: 'Forms, routes, calculations and defined user journeys.' },
        { title: 'Fix and retest', body: 'Reproduce an error, fix it and run a test to check the correction.' },
        { title: 'Responsive checks', body: 'Find overflowing content and layout issues across agreed viewport widths.' },
      ],
      links: [{ label: 'Read the test script', href: 'https://github.com/hugomenz/automation-landing/blob/4f590c97b99a4518818a296f64ab04000652d446/apps/landing/scripts/browser-mobile-navigation.cjs#L45-L91', external: true }],
      layout: 'list',
    },
    {
      id: 'deliverables',
      heading: 'Automated tests of the MENZ website',
      intro: 'Historical PR42 CI run of the MENZ website itself, not a client project.',
      items: [
        { title: '81 tests passed', body: 'Automated tests from the public CI run.' },
        { title: '16 language and viewport checks', body: 'German and English at eight viewport widths: 320, 360, 390, 430, 768, 1024, 1366 and 1920 px. Checked routes and layout without overflow; no physical devices or live form delivery.' },
      ],
      links: [{ label: 'View PR42 CI run on GitHub', href: 'https://github.com/hugomenz/automation-landing/actions/runs/51535508884', external: true }],
      layout: 'list',
    },
    {
      id: 'design-systems',
      navigationLabel: 'Menz UI',
      heading: 'Try the components in Menz UI',
      paragraphs: ['My independent open-source project demonstrates components for chat, approvals and error states using sample data.'],
      links: [
        { label: 'Try Menz UI', href: 'https://hugomenz.github.io/menz-design-system/', external: true },
        { label: 'View source on GitHub', href: 'https://github.com/hugomenz/menz-design-system', external: true },
      ],
      layout: 'text',
    },
    {
      id: 'training',
      navigationLabel: 'Training',
      heading: 'Training with Angular Architects',
      intro: 'Certificates of attendance for two workshops with Manfred Steyer: Enterprise Architectures (June 2024) and Module Federation (September 2024).',
      links: [{ label: 'View workshop certificates on LinkedIn', href: 'https://www.linkedin.com/in/hugomartin-menz/details/certifications/', external: true }],
      layout: 'text',
    },
    {
      id: 'getting-started',
      heading: 'What I need to get started',
      paragraphs: ['For a test, describe the steps and expected result. For development work, please include your Angular version too. We agree on scope, availability, cost and handover before starting.'],
      links: [
        { label: 'My technical background', href: '/en/about/' },
      ],
      layout: 'text',
    },
  ],
  faq: {
    id: 'questions',
    heading: 'Questions about Angular support',
    items: [
      {
        question: 'Can I commission a single component or feature?',
        answer: 'Yes. A clearly defined component, form or API connection can be a suitable first project. We agree on behaviour, boundaries and review criteria beforehand.',
      },
      {
        question: 'How do you work with an existing design system?',
        answer: 'I implement existing guidelines in Angular. This includes components, TypeScript interfaces, behaviour, tests and developer documentation.',
      },
      {
        question: 'Can you work in an existing repository?',
        answer: 'Yes. I first review its structure, conventions and development workflows. We plan the task and handover around them.',
      },
    ],
  },
  finalCta: {
    heading: 'Test or extend your application?',
    body: 'For a test, start with one workflow, such as going from the shopping cart to the order confirmation.',
    action: {
      ...contactAction('en', 'general', 'Request an application test'),
      contactFormVariant: 'qa',
      dataCta: 'contact-qa-en',
    },
  },
  footer: pageFooter('en'),
  schemaKinds: ['Service', 'BreadcrumbList', 'FAQPage'],
} as const satisfies PageDefinition;

export const GITHUB_COPILOT_EN = {
  key: 'github-copilot-en',
  path: '/en/github-copilot/',
  lang: 'en',
  locale: 'en_GB',
  seo: pageSeo(
    'en',
    '/en/github-copilot/',
    'Testing AI in process automation | Hugo Martin',
    'Manual Mistral Studio checks, three local MCP examples and a Make test with AI agents. See what still needs human review for invoices and orders.',
    PAGE_PAIRS.copilot,
  ),
  header: pageHeader('en', PAGE_PAIRS.copilot[0], 'process-automation'),
  breadcrumbs: [
    { label: 'Home', path: '/en/' },
    { label: 'Process automation', path: PAGE_PAIRS.automation[1] },
    { label: 'Tests with sample data', path: PAGE_PAIRS.copilot[1] },
  ],
  hero: {
    h1: 'Testing document and order checks',
    lead: 'Can AI read an invoice? What happens when an order contains a suspicious instruction? I ran the following tests separately using sample data.',
    primaryCta: contactAction('en', 'process-automation', 'Discuss your workflow'),
    secondaryCta: { label: 'Back to process automation', href: PAGE_PAIRS.automation[1] },
  },
  sections: [
    {
      id: 'scope',
      heading: 'What I tested',
      items: [
        {
          id: 'development',
          title: 'Reading an invoice and a delivery note',
          body: 'I uploaded sample documents manually in Mistral Studio and also tested audio transcription. I did not connect an API.',
          link: { label: 'See original screenshots', href: PAGE_PAIRS.mistralCases[1] },
        },
        {
          id: 'project-example',
          title: 'Comparing records and logging approvals',
          body: 'In three local MCP tests I looked up a procedure, compared two CSV files and recorded an approval.',
          link: { label: 'Local tests and source code', href: PAGE_PAIRS.mcpProjects[1] },
        },
        {
          id: 'handover',
          title: 'A suspicious instruction in an order',
          body: 'A rule in Make stopped the sample order before the AI call. No new record was created. The test covered structured order data only. It did not cover emails or PDFs.',
          link: { label: 'See the Make test result', href: '/en/cases/make/order-review/#result' },
        },
      ],
      layout: 'list',
      links: [
        { label: 'My technical background', href: '/en/about/' },
        { label: 'All services', href: '/en/services/' },
      ],
    },
  ],
  faq: {
    id: 'questions',
    heading: 'What still needs checking?',
    items: [
      {
        question: 'Do invoice checks need AI?',
        answer: 'A simple rule can compare two amounts. When invoice layouts vary, AI can help locate the amount. A person checks the suggested value.',
      },
      {
        question: 'Do these steps already run together?',
        answer: 'No. The tests cover separate steps. We would first need to agree on the data source, access rights and who approves each entry before it is saved.',
      },
    ],
  },
  finalCta: {
    heading: 'Which document do you check by hand?',
    body: 'Tell me which details you compare and who reviews discrepancies. Please leave out real documents.',
    action: contactAction('en', 'process-automation', 'Discuss your workflow'),
  },
  footer: pageFooter('en'),
  schemaKinds: ['CollectionPage', 'BreadcrumbList', 'FAQPage'],
} as const satisfies PageDefinition;

export const PROCESS_AUTOMATION_EN = {
  key: 'process-automation-en',
  path: '/en/process-automation/',
  lang: 'en',
  locale: 'en_GB',
  seo: pageSeo(
    'en',
    '/en/process-automation/',
    'Automate Order Entry and Office Workflows | Hugo Martin',
    'Enter customer orders in your ERP and detect duplicates. In a local Dolibarr test, submitting the same order twice left one draft.',
    PAGE_PAIRS.automation,
  ),
  header: pageHeader('en', PAGE_PAIRS.automation[0], 'process-automation'),
  breadcrumbs: [
    { label: 'Home', path: '/en/' },
    { label: 'Process automation', path: '/en/process-automation/' },
  ],
  hero: {
    h1: 'Automate business and administrative processes.',
    lead: 'I automate draft order entry in your ERP and match invoices to orders. Your team decides what to approve and send.',
    primaryCta: contactAction('en', 'process-automation'),
    secondaryCta: { label: 'See workflows', href: PAGE_PAIRS.cases[1] },
  },
  sections: [
    {
      id: 'process',
      heading: 'From accepted order to approval',
      items: [
        { title: 'Order accepted', body: 'Take the lines and amounts of a confirmed order.' },
        { title: 'Detect duplicates', body: 'Recognise and check repeats using the same reference.' },
        { title: 'Draft ready for approval', body: 'Prepare a draft for review without sending anything or collecting payment.' },
      ],
      layout: 'list',
    },
    {
      id: 'examples',
      heading: 'What happens if the same order arrives twice?',
      intro: '2 submissions · 1 draft',
      paragraphs: [
        'In a local Dolibarr test, two consecutive submissions left one draft with two line items totalling 170.00 € net. Nothing was sent, paid or posted. Concurrent requests were not tested.',
        'In a separate Make test, two AI agents checked a structured sample order. It remained pending human review.',
      ],
      evidence: {
        src: '/workflow-evidence/dolibarr-order.png',
        width: 1290,
        height: 691,
        alt: 'Dolibarr sample order MENZ-PO-001 with two lines and draft status.',
        caption: 'Original screenshot from the local Dolibarr API test with sample data.',
      },
      items: [
        { title: 'n8n workflow repair', body: 'Three HTTP attempts, one record: a local retry test.', link: { label: 'See the repair test', href: '/en/process-automation/#n8n-repair-test' } },
        { title: 'Receipts and e-invoices', body: 'Read invoice information and flag discrepancies for approval.', link: { label: 'Accounting automation', href: PAGE_PAIRS.accounting[1] } },
        { title: 'Extract details from documents', body: 'When document layouts vary, AI can suggest field values. Your team checks them before import.', link: { label: 'Tests with sample data', href: PAGE_PAIRS.copilot[1] } },
      ],
      links: [
        { label: 'View the Dolibarr test', href: PAGE_PAIRS.dolibarr[1] },
        { label: 'Check order data with Make', href: '/en/cases/make/order-review/' },
      ],
      layout: 'list',
    },
    {
      id: 'workflows',
      heading: 'Further use cases',
      intro: 'Connections to be agreed for each project.',
      items: [
        { title: 'Complaints & support requests', body: 'Sort messages by topic and provide the related order for review.' },
        { title: 'Attachments & delivery notes', body: 'Name PDF attachments consistently and link them to the appropriate record.' },
        { title: 'Internal approvals & questions', body: 'Prepare status updates or draft questions for the responsible person.' },
      ],
      layout: 'list',
    },
    {
      id: 'tools',
      heading: 'Communication & storage',
      intro: 'WhatsApp, Gmail, Google Drive and Slack: options after project review rather than end-to-end live integrations.',
      paragraphs: ['Gmail was tested separately with a specified test subject. Telegram intake and the receipt journal were tested in separate runs. Run 51 shows a sample delivery note reaching the journal, not a production ERP connection.'],
      evidence: {
        src: '/workflow-evidence/captures/telegram-run51.webp',
        width: 565,
        height: 254,
        alt: 'n8n run 51 showing a delivery note reaching the receipt journal.',
        caption: 'Original screenshot of the sample delivery note in run 51.',
      },
      links: [
        { label: 'See the Telegram receipt test', href: '/en/cases/n8n/telegram-receipt-journal/' },
        { label: 'n8n workflow repair in Stuttgart (German)', href: '/n8n-beratung-stuttgart/', lang: 'de' },
        { label: 'Read an e-invoice with n8n', href: PAGE_PAIRS.eInvoice[1] },
      ],
      layout: 'text',
    },
    {
      id: 'n8n-repair-test',
      heading: 'Why can an n8n retry create duplicate records?',
      navigationLabel: 'n8n repair test',
      intro: 'If the receiver saves a record and then returns HTTP 503, the next attempt can write the same record again. In the test, a stable event key let the receiver recognise the retry and return the existing record.',
      paragraphs: [
        'Hugo Martin ran the same synthetic event twice per variant with n8n 2.50.7 and a local SQLite receiver.',
      ],
      items: [
        {
          title: 'Before the fix',
          body: 'The receiver saved the first record and then returned HTTP 503. The automatic retry and the second run created new records. The three attempts (503 → 201 → 201) left three records, two of them duplicates.',
        },
        {
          title: 'After the fix',
          body: 'n8n sent the same key each time for that event. The receiver recognised repeats and returned the original record. Three HTTP attempts (503 → 200 → 200) left one stored record and zero duplicates.',
        },
        {
          title: 'Rollback',
          body: 'I restored the original workflow configuration in the test environment. The log still showed the three attempts and the single stored record.',
        },
      ],
      evidence: {
        src: '/case-evidence/retry-repair.webp',
        width: 426,
        height: 298,
        alt: 'Test summary showing one HTTP 503 response and two successful responses.',
        caption: 'Summary of the three attempts using synthetic data.',
      },
      links: [
        {
          ...contactAction('en', 'process-automation', 'Describe the error'),
          contactFormVariant: 'n8n-repair',
        },
        {
          label: 'n8n-Reparaturtest auf Deutsch',
          href: '/n8n-beratung-stuttgart/#n8n-reparatur-test',
          lang: 'de',
        },
        {
          label: 'Automatic retries in the n8n documentation',
          href: 'https://docs.n8n.io/build/understand-workflows/workflow-components/work-with-nodes#node-settings',
          external: true,
        },
      ],
      callout: 'For a repair, we agree on one workflow and a test case. You receive the results and rollback steps so you can decide when to apply the change.',
      layout: 'list',
    },
    {
      id: 'deliverables',
      heading: 'Handover',
      points: ['An agreed workflow with normal and exception test cases.', 'Documented connections and rules for future maintenance.'],
      paragraphs: ['We agree on scope, cost, availability and ongoing support before starting.'],
      layout: 'list',
    },
  ],
  faq: {
    id: 'questions',
    heading: 'Questions about process automation',
    items: [
      {
        question: 'Can we start with a single manual step?',
        answer: 'Yes. A clear step between two tools can be a good starting point. We check which data and interfaces are available and what should happen in exceptional cases.',
      },
      {
        question: 'Do I need to use n8n, Make or Power Automate already?',
        answer: 'An existing setup can be the starting point. If you have not chosen a tool, we first clarify requirements, existing systems and future maintenance.',
      },
      {
        question: 'What should I share about a failing n8n workflow?',
        answer: 'Share the failing node, the error message and the result you expected. An example with test data helps me reproduce the failure.',
      },
      {
        question: 'Who maintains the workflow after handover?',
        answer: 'We agree on this before starting. I document the agreed solution. Further changes or support can be arranged with a separate scope and suitable availability.',
      },
    ],
  },
  finalCta: {
    heading: 'Which business process takes the most time?',
    body: 'We can review a specific task from input to approval and agree on the smallest useful first test.',
    action: contactAction('en', 'process-automation'),
  },
  footer: pageFooter('en'),
  schemaKinds: ['Service', 'BreadcrumbList', 'FAQPage'],
} as const satisfies PageDefinition;
