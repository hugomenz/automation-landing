import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from './page.helpers';
import { workflowSteps, type WorkflowWalkthrough } from './workflow-walkthrough';
import type { ContentLink, PageDefinition, PageLanguage, PagePath, PageSection, WorkflowOverview } from './page.types';

export const N8N_WORKFLOW_PATHS = {
  'invoice-mail': ['/faelle/n8n/rechnungspostfach/', '/en/cases/n8n/invoice-mail/'],
  'invoice-intake': ['/faelle/n8n/rechnungsduplikate/', '/en/cases/n8n/duplicate-invoices/'],
  'invoice-review': ['/faelle/n8n/rechnungsabgleich/', '/en/cases/n8n/invoice-review/'],
  'receipt-journal': ['/faelle/n8n/telegram-belegjournal/', '/en/cases/n8n/telegram-receipt-journal/'],
  'retry-repair': ['/faelle/n8n/retry-reparatur/', '/en/cases/n8n/retry-repair/'],
  'webhook-replay': ['/faelle/n8n/bestellung-wiederholen/', '/en/cases/n8n/order-replay/'],
  hubspot: ['/faelle/hubspot/freigabeaufgabe/', '/en/cases/hubspot/review-task/'],
} as const satisfies Record<string, readonly [PagePath, PagePath]>;

export interface WorkflowDetail {
  readonly id: string;
  readonly platform: 'n8n' | 'Mistral AI' | 'HubSpot';
  readonly paths: readonly [PagePath, PagePath];
  readonly title: string;
  readonly summary: string;
  readonly status: string;
  readonly overview: WorkflowOverview;
  readonly steps: WorkflowWalkthrough['steps'];
  readonly sections: readonly PageSection[];
  readonly feature?: string;
}

export function allWorkflowsLink(lang: PageLanguage): ContentLink {
  return {
    label: lang === 'de' ? 'Alle Workflows' : 'All workflows',
    href: PAGE_PAIRS.cases[lang === 'de' ? 0 : 1],
  };
}

export function workflowDetailPage(lang: PageLanguage, detail: WorkflowDetail): PageDefinition {
  const de = lang === 'de';
  const index = de ? 0 : 1;
  const path = detail.paths[index];
  const seo = pageSeo(
    lang,
    path,
    `${detail.title} | ${detail.platform} Workflow`,
    detail.summary,
    detail.paths,
  );
  const social = detail.platform === 'Mistral AI'
    ? { imagePath: '/og-mistral.png', imageAlt: detail.title } as const
    : {};
  const gallery = allWorkflowsLink(lang);
  return {
    key: `workflow-${detail.id}-${lang}`,
    path,
    lang,
    locale: de ? 'de_DE' : 'en_GB',
    seo: { ...seo, openGraph: { ...seo.openGraph, ...social }, twitter: { ...seo.twitter, ...social } },
    breadcrumbs: [
      { label: de ? 'Startseite' : 'Home', path: PAGE_PAIRS.home[index] },
      { label: 'Workflows', path: PAGE_PAIRS.cases[index] },
      { label: detail.title, path },
    ],
    header: pageHeader(lang, detail.paths[1 - index], 'process-automation'),
    hero: {
      kicker: [detail.platform, detail.feature, detail.status].filter(Boolean).join(' · '),
      h1: detail.title,
      lead: detail.summary,
    },
    workflowOverview: detail.overview,
    sections: [
      workflowSteps(lang, detail.steps),
      ...detail.sections.map((section, index) => index === detail.sections.length - 1
        ? { ...section, links: [...(section.links ?? []), gallery] }
        : section),
    ],
    finalCta: {
      heading: de ? 'Workflow besprechen' : 'Discuss a workflow',
      body: de
        ? 'Welche Daten kommen an, und was soll Ihr Team danach prüfen?'
        : 'Which data arrives, and what should your team check next?',
      action: contactAction(lang, 'process-automation'),
    },
    footer: pageFooter(lang),
    schemaKinds: ['WebPage', 'BreadcrumbList'],
  };
}
