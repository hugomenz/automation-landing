import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from './page.helpers';
import { workflowSteps, type WorkflowUse, type WorkflowWalkthrough } from './workflow-walkthrough';
import type { ContactFormVariant, ContentLink, FinalCta, PageDefinition, PageLanguage, PagePath, PageSection, WorkflowOverview } from './page.types';

export const N8N_WORKFLOW_PATHS = {
  'invoice-mail': ['/workflows/n8n/rechnungspostfach/', '/en/cases/n8n/invoice-mail/'],
  'invoice-intake': ['/workflows/n8n/rechnungsduplikate/', '/en/cases/n8n/duplicate-invoices/'],
  'invoice-review': ['/workflows/n8n/rechnungsabgleich/', '/en/cases/n8n/invoice-review/'],
  'receipt-journal': ['/workflows/n8n/telegram-belegjournal/', '/en/cases/n8n/telegram-receipt-journal/'],
  'retry-repair': ['/workflows/n8n/retry-reparatur/', '/en/cases/n8n/retry-repair/'],
  'webhook-replay': ['/workflows/n8n/bestellung-wiederholen/', '/en/cases/n8n/order-replay/'],
  hubspot: ['/workflows/hubspot/freigabeaufgabe/', '/en/cases/hubspot/review-task/'],
} as const satisfies Record<string, readonly [PagePath, PagePath]>;

export interface WorkflowDetail {
  readonly id: string;
  readonly platform: 'DATEV' | 'Dolibarr' | 'Tryton' | 'Beancount / Fava' | 'n8n' | 'Mistral AI' | 'HubSpot' | 'Microsoft Power Automate' | 'Make' | 'WISO MeinBüro' | 'sevdesk';
  readonly manualTest?: boolean;
  readonly paths: readonly [PagePath, PagePath];
  readonly title: string;
  readonly seoTitle?: string;
  readonly summary: string;
  readonly status: string;
  readonly overview: WorkflowOverview;
  readonly steps: WorkflowWalkthrough['steps'];
  readonly use: WorkflowUse;
  readonly sections: readonly PageSection[];
  readonly feature?: string;
}

export function allWorkflowsLink(lang: PageLanguage): ContentLink {
  return {
    label: lang === 'de' ? 'Alle Workflows' : 'All workflows',
    href: PAGE_PAIRS.cases[lang === 'de' ? 0 : 1],
  };
}

export function workflowContact(lang: PageLanguage, body: string, variant?: ContactFormVariant): FinalCta {
  const de = lang === 'de';
  const action = contactAction(lang, 'process-automation', de ? 'Hugo schreiben' : 'Message Hugo');
  return {
    heading: de ? 'Diesen Ablauf an Ihren Betrieb anpassen' : 'Adapt this workflow to your business',
    body,
    action: variant ? { ...action, contactFormVariant: variant } : action,
  };
}

export function workflowDetailPage(lang: PageLanguage, detail: WorkflowDetail): PageDefinition {
  const de = lang === 'de';
  const index = de ? 0 : 1;
  const path = detail.paths[index];
  const seo = pageSeo(
    lang,
    path,
    detail.seoTitle ?? (detail.manualTest ? `${detail.platform}: ${detail.title} | Hugo Martin` : `${detail.title} | ${detail.platform} Workflow`),
    detail.summary,
    detail.paths,
  );
  const nativeImage = (detail.platform === 'Dolibarr' || detail.platform === 'Beancount / Fava' || detail.id === 'werk-17')
    && 'image' in detail.overview ? detail.overview.image : undefined;
  const social = detail.platform === 'Mistral AI'
    ? { imagePath: '/og-mistral.png', imageAlt: detail.title } as const
    : nativeImage ? { imagePath: nativeImage.src, imageAlt: nativeImage.alt } : {};
  const proofDimensions = nativeImage ? { imageWidth: nativeImage.width, imageHeight: nativeImage.height } : {};
  const gallery = allWorkflowsLink(lang);
  return {
    key: `workflow-${detail.id}-${lang}`,
    path,
    lang,
    locale: de ? 'de_DE' : 'en_GB',
    seo: { ...seo, openGraph: { ...seo.openGraph, ...social, ...proofDimensions }, twitter: { ...seo.twitter, ...social } },
    breadcrumbs: [
      { label: de ? 'Startseite' : 'Home', path: PAGE_PAIRS.home[index] },
      { label: detail.manualTest ? (de ? 'Praxisbeispiele' : 'Case studies') : 'Workflows', path: PAGE_PAIRS.cases[index] },
      ...(['fava', 'wiso'].includes(detail.id)
        ? [{ label: de ? 'Buchhaltung' : 'Accounting', path: PAGE_PAIRS.accounting[index] }]
        : []),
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
      { ...workflowSteps(lang, detail.steps, detail.use), ...(detail.manualTest && { heading: de ? 'So wurde der Beleg geprüft' : 'How the expense was checked' }) },
      ...detail.sections.map((section, index) => index === detail.sections.length - 1
        ? { ...section, links: [...(section.links ?? []), gallery] }
        : section),
    ],
    finalCta: workflowContact(
      lang,
      detail.use.integration,
      detail.id === 'invoice-review' || detail.id === 'wiso' ? 'invoice-review' : undefined,
    ),
    footer: pageFooter(lang),
    schemaKinds: ['WebPage', 'BreadcrumbList'],
  };
}
