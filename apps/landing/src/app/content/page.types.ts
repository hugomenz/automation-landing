export type PageLanguage = 'de' | 'en';

export type PageLocale = 'de_DE' | 'en_GB';

export type PagePath = '/' | `/${string}/`;
export type PageLinkTarget = PagePath | `${PagePath}#${string}`;

export type PageKey =
  | 'home-de'
  | 'services-overview-de'
  | 'angular-development-de'
  | 'github-copilot-de'
  | 'process-automation-de'
  | 'about-hugo-martin-de'
  | 'contact-de'
  | 'stuttgart'
  | 'n8n-consulting-stuttgart'
  | 'cases-de'
  | 'buchhaltung-de'
  | 'buchhaltung-en'
  | 'e-invoice-de'
  | 'mcp-projects-de'
  | 'mistral-cases-de'
  | 'home-en'
  | 'services-overview-en'
  | 'angular-development-en'
  | 'github-copilot-en'
  | 'process-automation-en'
  | 'about-hugo-martin-en'
  | 'contact-en'
  | 'cases-en'
  | 'e-invoice-en'
  | 'mcp-projects-en'
  | 'mistral-cases-en'
  | `workflow-${string}-${PageLanguage}`;

export type ContactContext = 'general' | 'angular' | 'copilot' | 'process-automation';
export type ContactFormVariant = 'n8n-repair' | 'invoice-review';

export type SchemaKind =
  | 'BreadcrumbList'
  | 'CollectionPage'
  | 'ContactPage'
  | 'FAQPage'
  | 'Organization'
  | 'Person'
  | 'ProfilePage'
  | 'Service'
  | 'WebPage'
  | 'WebSite';

export interface HreflangAlternate {
  readonly hreflang: 'de-DE' | 'en' | 'x-default';
  readonly path: PagePath;
}

export interface OpenGraphDefinition {
  readonly title: string;
  readonly description: string;
  readonly type: 'website';
  readonly locale: PageLocale;
  readonly imagePath: PagePath | `/${string}`;
  readonly imageAlt: string;
  readonly siteName: 'Hugo Martin';
}

export interface TwitterDefinition {
  readonly card: 'summary_large_image';
  readonly title: string;
  readonly description: string;
  readonly imagePath: PagePath | `/${string}`;
  readonly imageAlt: string;
}

export interface PageSeo {
  readonly title: string;
  readonly description: string;
  readonly canonicalPath: PagePath;
  readonly robots: 'index,follow';
  readonly openGraph: OpenGraphDefinition;
  readonly twitter: TwitterDefinition;
  readonly alternates?: readonly HreflangAlternate[];
}

export interface ContentLink {
  readonly label: string;
  readonly href: string;
  readonly lang?: PageLanguage;
  readonly dataCta?: string;
  readonly contactContext?: ContactContext;
  readonly contactFormVariant?: ContactFormVariant;
  readonly external?: boolean;
  readonly download?: boolean;
}

export interface BreadcrumbItem {
  readonly label: string;
  readonly path?: PagePath;
}

export interface HeroDiagramNode {
  readonly stage: string;
  readonly label: string;
}

export interface HeroDiagram {
  readonly caption: string;
  readonly result: string;
  readonly nodes: readonly HeroDiagramNode[];
}

export interface PageImage {
  readonly src: `/${string}`;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export interface PageEvidence extends PageImage {
  readonly caption: string;
  readonly title?: string;
}

export interface PlatformCapture extends PageEvidence {
  readonly platform: string;
  readonly scope: string;
  readonly position: readonly [number, number];
  readonly detail: ContentLink;
}

export interface PageHero {
  readonly kicker?: string;
  readonly h1: string;
  readonly lead?: string;
  readonly primaryCta?: ContentLink;
  readonly secondaryCta?: ContentLink;
  readonly trustLine?: string;
  readonly services?: readonly ContentLink[];
  readonly sectionLinks?: readonly ContentLink[];
  readonly diagram?: HeroDiagram;
  readonly portrait?: PageImage;
  readonly platformCaptures?: readonly PlatformCapture[];
  readonly platforms?: readonly (ContentLink & { readonly task: string })[];
  readonly tools?: readonly ContentLink[];
}

export interface SectionItem {
  readonly id?: string;
  readonly title?: string;
  readonly body?: string;
  readonly points?: readonly string[];
  readonly link?: ContentLink;
  readonly label?: string;
  readonly cover?: {
    readonly title: readonly [string, string];
    readonly image: Omit<PageImage, 'alt'>;
    readonly platform?: Omit<PageImage, 'alt'> & { readonly name: string };
  };
}

export interface SectionColumn {
  readonly heading: string;
  readonly intro?: string;
  readonly points: readonly string[];
}

export type SectionLayout =
  | 'cards'
  | 'comparison'
  | 'contact'
  | 'list'
  | 'ledger'
  | 'profile'
  | 'steps'
  | 'text';

export interface TestNoteGroup {
  readonly id?: string;
  readonly headingId: string;
  readonly title: string;
  readonly scope: string;
  readonly results: readonly (readonly [id: string, text: string])[];
}

export interface PageSection {
  readonly initialItems?: number;
  readonly relatedWorkflows?: readonly (ContentLink & { readonly id: string })[];
  readonly testNotes?: readonly TestNoteGroup[];
  readonly id: string;
  readonly eyebrow?: string;
  readonly heading: string;
  readonly navigationLabel?: string;
  readonly evidence?: PageEvidence;
  readonly captures?: readonly PageEvidence[];
  readonly codeExample?: { readonly label: string; readonly code: string };
  readonly intro?: string;
  readonly paragraphs?: readonly string[];
  readonly points?: readonly string[];
  readonly items?: readonly SectionItem[];
  readonly columns?: readonly SectionColumn[];
  readonly links?: readonly ContentLink[];
  readonly callout?: string;
  readonly ordered?: boolean;
  readonly layout?: SectionLayout;
}

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export interface FaqBlock {
  readonly id: string;
  readonly eyebrow?: string;
  readonly heading: string;
  readonly items: readonly FaqItem[];
}

export interface FinalCta {
  readonly eyebrow?: string;
  readonly heading: string;
  readonly body: string;
  readonly action: ContentLink;
  readonly note?: string;
}

export interface PageHeaderCopy {
  readonly brand: string;
  readonly subtitle: string;
  readonly navigation: readonly ContentLink[];
  readonly languagePath: PageLinkTarget;
  readonly cta: ContentLink;
}

export interface PageFooterCopy {
  readonly left: string;
  readonly right: string;
  readonly secondaryLink?: ContentLink;
}

export type WorkflowOverview = {
  readonly detailCapture?: PageEvidence & { readonly position: string };
  readonly caption: string;
  readonly resultLinkLabel?: string;
} & (
  | { readonly image: PageImage; readonly parts?: readonly PageImage[]; readonly featuredPart?: number }
  | { readonly stages: readonly (readonly string[])[] }
);

export interface PageDefinition {
  readonly workflowOverview?: WorkflowOverview;
  readonly key: PageKey;
  readonly path: PagePath;
  readonly lang: PageLanguage;
  readonly locale: PageLocale;
  readonly seo: PageSeo;
  readonly breadcrumbs: readonly BreadcrumbItem[];
  readonly hero: PageHero;
  readonly sections: readonly PageSection[];
  readonly faq?: FaqBlock;
  readonly finalCta: FinalCta;
  readonly schemaKinds: readonly SchemaKind[];
  readonly header?: PageHeaderCopy;
  readonly footer?: PageFooterCopy;
}
