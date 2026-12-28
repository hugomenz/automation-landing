import { serviceAreas } from '../service-areas';
import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from '../page.helpers';
import { sectorExamples } from '../sector-examples';
import type { PageDefinition } from '../page.types';

export const SERVICES_OVERVIEW_EN = {
  key: 'services-overview-en',
  path: '/en/services/',
  lang: 'en',
  locale: 'en_GB',
  seo: pageSeo(
    'en',
    '/en/services/',
    'Process automation, web applications & QA | Hugo Martin',
    'Automate order entry and invoice checks, extend Angular applications and run browser tests. Explore examples by industry using sample data.',
    PAGE_PAIRS.services,
  ),
  header: pageHeader('en', PAGE_PAIRS.services[0]),
  breadcrumbs: [
    { label: 'Home', path: '/en/' },
    { label: 'Services', path: '/en/services/' },
  ],
  hero: {
    h1: 'Services',
    lead: 'I automate office tasks, build web applications and check that they still work after an update.',
    primaryCta: contactAction('en', 'general', 'Discuss your project'),
  },
  sections: [
    {
      id: 'offer',
      heading: 'What I can do for you',
      items: serviceAreas('en'),
      layout: 'list',
    },
    sectorExamples('en'),
  ],
  finalCta: {
    heading: 'Where does work get held up?',
    body: 'Tell me what you need. We agree on the scope, acceptance criteria, cost and timing before we start.',
    action: contactAction('en', 'general', 'Discuss your project'),
  },
  footer: pageFooter('en'),
  schemaKinds: ['Service', 'CollectionPage', 'BreadcrumbList'],
} as const satisfies PageDefinition;
