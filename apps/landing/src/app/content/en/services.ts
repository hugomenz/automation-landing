import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from '../page.helpers';
import type { PageDefinition } from '../page.types';
import { projectUrls } from '../projects';

export const ANGULAR_DEVELOPMENT_EN = {
  key: 'angular-development-en',
  path: '/en/angular-development/',
  lang: 'en',
  locale: 'en_GB',
  seo: pageSeo(
    'en',
    '/en/angular-development/',
    'Custom Web Applications with Angular | Hugo Martin',
    'Technical support for Angular applications, internal tools and implementing existing design systems as component libraries. Hugo Martin, based in Stuttgart.',
    PAGE_PAIRS.angular,
  ),
  header: pageHeader('en', PAGE_PAIRS.angular[0], 'angular'),
  breadcrumbs: [
    { label: 'Home', path: '/en/' },
    { label: 'Angular development', path: '/en/angular-development/' },
  ],
  hero: {
    h1: 'Web applications and Angular development',
    lead: 'I build internal tools and extend existing Angular apps. Your team can check and update data in one place or use shared components across applications.',
    project: 'menz-ui',
    primaryCta: contactAction('en', 'angular'),
    secondaryCta: { label: 'Explore possible tasks', href: '#tasks' },
  },
  sections: [
    {
      id: 'tasks',
      navLabel: 'Tasks',
      heading: 'Support for a specific part of your application',
      items: [
        {
          title: 'Applications and internal tools',
          body: 'Build forms, data views and internal workflows with Angular. This includes states, validation and connections to existing APIs.',
        },
        {
          title: 'Component libraries',
          body: 'Develop or extend reusable Angular components. Inputs, events, states and usage examples are clearly documented.',
        },
        {
          title: 'Extend existing applications',
          body: 'Add a focused feature, improve a component or complete a technical task in your existing repository.',
        },
      ],
      layout: 'list',
    },
    {
      id: 'design-systems',
      navLabel: 'Design systems',
      heading: 'Turn existing design rules into Angular components',
      columns: [
        {
          heading: 'What you bring',
          points: [
            'Existing design rules or a component library.',
            'Examples of how your team needs to use the components.',
          ],
        },
        {
          heading: 'What I build',
          points: [
            'Components with clear inputs, events and states.',
            'Tests, usage examples and documentation for developers.',
          ],
        },
      ],
      links: [{ label: 'Try an example in Menz UI', href: projectUrls.menzUi }],
    },
    {
      id: 'deliverables',
      navLabel: 'Deliverables',
      heading: 'What we can agree to deliver',
      intro: 'We define the deliverables before starting. A small project could include:',
      points: [
        'An implemented feature or a defined set of Angular components.',
        'The required connection to existing interfaces.',
        'Relevant tests and a joint review of the agreed use case.',
        'Source code, examples and notes for future maintenance.',
      ],
      layout: 'list',
    },
    {
      id: 'getting-started',
      navLabel: 'Getting started',
      heading: 'Start with the task and its technical context',
      paragraphs: [
        'A short description of the application, its Angular version, existing design guidelines and the behaviour you need is helpful. We discuss access to code and systems in the next step.',
        'I work directly with you alongside my main role. We plan a clearly defined task and agree on availability, cost and handover.',
      ],
      links: [
        { label: 'My technical background', href: '/en/about/' },
        { label: 'AI agents for your development workflows', href: '/en/github-copilot/' },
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
    heading: 'Which Angular task do you need help with?',
    body: 'Briefly describe the application, the feature or component you need and your existing technical setup.',
    action: contactAction('en', 'angular'),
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
    'AI Agents, MCP & GitHub Copilot | Hugo Martin',
    'Connect AI agents to tools and data: MCP and API integration, custom skills, agent orchestration and development workflows with GitHub Copilot.',
    PAGE_PAIRS.copilot,
  ),
  header: pageHeader('en', PAGE_PAIRS.copilot[0], 'copilot'),
  breadcrumbs: [
    { label: 'Home', path: '/en/' },
    { label: 'Services', path: '/en/services/' },
    { label: 'AI agents & MCP', path: '/en/github-copilot/' },
  ],
  hero: {
    h1: 'AI agents that work with your tools',
    lead: 'An AI agent can collect, check and prepare information for your team. I set it up for a specific task and agree with you on what it can read and when a person should make the decision.',
    primaryCta: contactAction('en', 'copilot'),
    secondaryCta: { label: 'GitHub Copilot for your team', href: '#development' },
  },
  sections: [
    {
      id: 'scope',
      navLabel: 'Access and approval',
      heading: 'What access does the agent need?',
      intro: 'MCP stands for Model Context Protocol. It lets an AI agent find and use tools from other systems. Depending on the task, I connect a suitable MCP server or an existing API.',
      columns: [
        {
          heading: 'Read and prepare',
          points: [
            'Give the agent access to the information and tools it needs for the task.',
            'Show sources and uncertainties where your team can check them.',
          ],
        },
        {
          heading: 'Review and approve',
          points: [
            'Agree who can approve actions that change data.',
            'Test missing data, denied access and failed tool calls using examples.',
          ],
        },
      ],
    },
    {
      id: 'development',
      navLabel: 'GitHub Copilot',
      heading: 'AI-assisted development workflows with GitHub Copilot',
      paragraphs: [
        'I adapt GitHub Copilot to your repository. Project conventions, documentation, custom skills, agents and suitable tools become part of a clear development workflow.',
        'Possible tasks include work on Angular components, preparing tests and maintaining technical documentation. We agree on which steps to automate and where a developer reviews the result.',
      ],
      points: [
        'Organize project knowledge and instructions in the repository.',
        'Set up custom skills and agents for recurring tasks.',
        'Connect suitable MCP tools and other existing tools.',
        'Coordinate agent tasks and automate recurring steps.',
      ],
      layout: 'text',
    },
    {
      id: 'project-example',
      navLabel: 'Demo',
      heading: 'An agent prepares the order. Your team reviews it.',
      intro: 'The Industrial Automation Lab uses sample data. You can see how the demo flags a price difference and puts the draft up for review.',
      links: [{ label: 'Try the Automation Lab order review (German)', href: projectUrls.orderIntake }],
    },
    {
      id: 'handover',
      navLabel: 'Handover',
      heading: 'A setup you can continue using',
      points: [
        'The agreed agent configurations, instructions and skills.',
        'Documented MCP or API connections and their requirements.',
        'Example tasks, review criteria and known limitations.',
        'An explanation of how to use and maintain the setup.',
      ],
      paragraphs: [
        'The features used depend on your environment, existing interfaces and the task. I work directly with you alongside my main role. We agree on scope, cost and availability before starting.',
      ],
      links: [
        { label: 'My technical background', href: '/en/about/' },
        { label: 'All services', href: '/en/services/' },
      ],
      layout: 'list',
    },
  ],
  faq: {
    id: 'questions',
    heading: 'Questions about agents, MCP and Copilot',
    items: [
      {
        question: 'Do I need an existing agent or Copilot setup?',
        answer: 'We can extend an existing setup or start with a first specific task. We first clarify your environment, available tools and intended result.',
      },
      {
        question: 'When is an MCP connection useful?',
        answer: 'When an agent needs suitable tools or context from another system. We check whether an appropriate MCP server is available or an API connection fits the agreed workflow better.',
      },
      {
        question: 'Does every task need several agents?',
        answer: 'The number of agents depends on the task. We split work when responsibilities, handovers and review steps can be described clearly.',
      },
    ],
  },
  finalCta: {
    heading: 'Which task should your agent support?',
    body: 'Describe the task, the tools and data available, and the result you need. We can then discuss a useful starting point.',
    action: contactAction('en', 'copilot'),
  },
  footer: pageFooter('en'),
  schemaKinds: ['Service', 'BreadcrumbList', 'FAQPage'],
} as const satisfies PageDefinition;

export const PROCESS_AUTOMATION_EN = {
  key: 'process-automation-en',
  path: '/en/process-automation/',
  lang: 'en',
  locale: 'en_GB',
  seo: pageSeo(
    'en',
    '/en/process-automation/',
    'Process Automation with n8n, Make & APIs | Hugo Martin',
    'Automate business processes and connect systems through APIs. Workflows with n8n, Make or Power Automate. Personal support from Hugo Martin in Stuttgart.',
    PAGE_PAIRS.automation,
  ),
  header: pageHeader('en', PAGE_PAIRS.automation[0], 'process-automation'),
  breadcrumbs: [
    { label: 'Home', path: '/en/' },
    { label: 'Process automation', path: '/en/process-automation/' },
  ],
  hero: {
    h1: 'Process automation for your existing tools',
    lead: 'I connect forms, email, your CRM and other systems. Your team can automate routine handovers and see when information is missing or a step needs review.',
    diagram: {
      fileLabel: 'Example: connect a form to your CRM',
      nodes: [
        { stage: 'Receive', label: 'Collect a new enquiry from a form' },
        { stage: 'Check', label: 'Check required details and existing records' },
        { stage: 'Hand over', label: 'Update the CRM or send the case for review' },
      ],
      footer: 'If a step fails, your team can see where it happened.',
    },
    primaryCta: contactAction('en', 'process-automation'),
    secondaryCta: { label: 'Explore possible workflows', href: '#workflows' },
  },
  sections: [
    {
      id: 'workflows',
      navLabel: 'Examples',
      heading: 'Possible tasks for a first automation project',
      items: [
        {
          title: 'Connect a form to your CRM',
          body: 'Check new submissions, match them to a record and notify the responsible person. Include missing information and duplicate entries in the workflow.',
        },
        {
          title: 'Move information between tools',
          body: 'Read data through APIs or webhooks, convert it to the required format and pass it on using agreed rules.',
        },
        {
          title: 'Internal notifications and documents',
          body: 'Prepare status updates, reminders or documents from existing data. Required reviews can be included as a separate step.',
        },
      ],
      layout: 'list',
    },
    {
      id: 'order-intake-demo',
      navLabel: 'Demo',
      heading: 'Order intake in the Industrial Automation Lab',
      projects: ['automation-lab'],
    },
    {
      id: 'tools',
      navLabel: 'Tools',
      heading: 'Choose the tool around the process and your setup',
      paragraphs: [
        'Depending on the task, I work with n8n, Make or Power Automate. APIs and webhooks connect the systems involved. We also consider who will run and maintain the workflow.',
        'Before development, we clarify the available interfaces, required data and error handling. Your existing systems are the starting point.',
      ],
      links: [{ label: 'n8n support in Stuttgart (German)', href: '/n8n-beratung-stuttgart/', lang: 'de' }],
      layout: 'text',
    },
    {
      id: 'process',
      navLabel: 'Process',
      heading: 'From a manual step to a documented workflow',
      items: [
        {
          title: 'Map the current process',
          body: 'Describe the trigger, data, tools, responsibilities and exceptions together.',
        },
        {
          title: 'Build a focused workflow',
          body: 'Connect the agreed steps and check them with selected examples.',
        },
        {
          title: 'Agree on operation and handover',
          body: 'Document the workflow, error messages, access requirements and responsibilities for ongoing operation.',
        },
      ],
      ordered: true,
      layout: 'ledger',
    },
    {
      id: 'deliverables',
      navLabel: 'Deliverables',
      heading: 'A result you can work with',
      points: [
        'A workflow with the agreed trigger and required actions.',
        'Checks covering normal cases and relevant exceptions.',
        'Documented connections, rules and maintenance notes.',
        'A joint handover with clear next steps.',
      ],
      paragraphs: [
        'I work independently alongside my main job. We agree on scope, cost, availability and any further support for the specific project.',
      ],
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
        question: 'Who maintains the workflow after handover?',
        answer: 'We agree on this before starting. I document the agreed solution. Further changes or support can be arranged with a separate scope and suitable availability.',
      },
    ],
  },
  finalCta: {
    heading: 'Which manual process would you like to simplify?',
    body: 'Describe the trigger, the tools involved and the result you need. A specific example helps with the initial discussion.',
    action: contactAction('en', 'process-automation'),
  },
  footer: pageFooter('en'),
  schemaKinds: ['Service', 'BreadcrumbList', 'FAQPage'],
} as const satisfies PageDefinition;
