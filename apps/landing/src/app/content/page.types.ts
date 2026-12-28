export type PageLanguage = 'de' | 'en';

export type PageLocale = 'de_DE' | 'en_GB';

export type PagePath = '/' | `/${string}/`;
export type PageLinkTarget = PagePath | `${PagePath}#${string}`;

export type PageKey =
  | `imprint-${PageLanguage}`
  | `privacy-${PageLanguage}`
  | 'home-de'
  | 'services-overview-de'
  | 'angular-development-de'
  | 'github-copilot-de'
  | 'process-automation-de'
  | 'about-hugo-martin-de'
  | 'contact-de'
  | 'stuttgart'
  | 'stuttgart-en'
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
  | 'wissen-de'
  | 'wissen-en'
  | `article-${string}-${PageLanguage}`
  | `workflow-${string}-${PageLanguage}`;

export type ContactContext = 'general' | 'angular' | 'copilot' | 'process-automation';
export type ContactFormVariant = 'qa' | 'n8n-repair' | 'invoice-review' | 'erp-order' | 'angular' | 'copilot';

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
  readonly imageWidth?: number;
  readonly imageHeight?: number;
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
  /** Offer 2× zoom for small original excerpts that already fit at native size. */
  readonly doubleZoom?: boolean;
  readonly src: `/${string}`;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export interface PageEvidence extends PageImage {
  readonly caption: string;
  readonly title?: string;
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
  readonly platforms?: readonly ContentLink[];
}

export interface SectionItem {
  readonly contactLink?: ContentLink;
  readonly id?: string;
  readonly title?: string;
  readonly body?: string;
  readonly points?: readonly string[];
  readonly link?: ContentLink;
  readonly label?: string;
  readonly preview?: PageImage;
  /** One continuous area of the original file, in source pixels. */
  readonly previewArea?: { readonly x: number; readonly y: number; readonly width: number };
  readonly previewResult?: string;
  readonly cover?: {
    readonly title: readonly [string, string];
    readonly image: Omit<PageImage, 'alt'>;
    readonly platform?: Omit<PageImage, 'alt'> & { readonly name: string };
    readonly platformName?: string;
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
  readonly editorialCalloutKind?: 'practice' | 'note' | 'limit';
  readonly editorialProofTitle?: string;
  readonly editorialProof?: readonly { readonly label: string; readonly value: string }[];
  readonly editorialProofSource?: PageEvidence;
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
  readonly caption: string;
  readonly resultLinkLabel?: string;
  readonly accessCheck?: {
    readonly rows: readonly {
      readonly test: string;
      readonly http: number;
      readonly result: string;
      readonly detail: string;
    }[];
    readonly decision: string;
    readonly scope: string;
    readonly limits: string;
    readonly keyList: PageImage;
  };
  readonly resultPanel?: {
    readonly label: string;
    readonly outcome: string;
    readonly rows: readonly (readonly [string, string])[];
  };
  readonly evidenceKind?: 'n8n-editor' | 'make-editor' | 'local-check';
} & (
  | { readonly image: PageImage; readonly parts?: readonly PageImage[]; readonly featuredPart?: number }
  | { readonly stages: readonly (readonly string[])[] }
);

export interface EditorialDefinition {
  readonly kind: 'index' | 'article';
  readonly evidenceDate?: string;
  readonly byline?: string;
  readonly heroEvidence?: PageEvidence;
}

export interface PageDefinition {
  readonly editorial?: EditorialDefinition;
  readonly heroOnlyContact?: boolean;
  readonly serviceAreaServed?: readonly string[];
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
