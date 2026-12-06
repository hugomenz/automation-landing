export type PageLanguage = 'de' | 'en';

export type PageLocale = 'de_DE' | 'en_GB';

export type PagePath = '/' | `/${string}/`;

export type PageKey =
  | 'home-de'
  | 'services-overview-de'
  | 'angular-development-de'
  | 'github-copilot-de'
  | 'process-automation-de'
  | 'beleguebergabe-de'
  | 'about-hugo-martin-de'
  | 'contact-de'
  | 'stuttgart'
  | 'n8n-consulting-stuttgart'
  | 'home-en'
  | 'services-overview-en'
  | 'angular-development-en'
  | 'github-copilot-en'
  | 'process-automation-en'
  | 'about-hugo-martin-en'
  | 'contact-en';

export type ContactContext = 'general' | 'angular' | 'copilot' | 'process-automation';

export type HandoffPackage = 'Start' | 'Workflow' | 'Prozess';

export type SchemaKind =
  | 'BreadcrumbList'
  | 'ContactPage'
  | 'FAQPage'
  | 'Organization'
  | 'Person'
  | 'Service'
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
  readonly handoffPackage?: HandoffPackage;
  readonly external?: boolean;
}

export interface BreadcrumbItem {
  readonly label: string;
  readonly path?: PagePath;
}

export interface ReceiptExample {
  readonly caption: string;
  readonly sampleLabel: string;
  readonly documentLabel: string;
  readonly filename: string;
  readonly referenceLabel: string;
  readonly reference: string;
  readonly events: readonly {
    readonly time: string;
    readonly title: string;
    readonly detail: string;
    readonly tone?: 'warning' | 'accent';
  }[];
}

export interface PagePortrait {
  readonly src: `/${string}`;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export interface PageHero {
  readonly kicker?: string;
  readonly h1: string;
  readonly lead?: string;
  readonly primaryCta?: ContentLink;
  readonly secondaryCta?: ContentLink;
  readonly trustLine?: string;
  readonly receipt?: ReceiptExample;
  readonly portrait?: PagePortrait;
}

export interface SectionItem {
  readonly price?: string;
  readonly featured?: boolean;
  readonly title?: string;
  readonly body?: string;
  readonly points?: readonly string[];
  readonly link?: ContentLink;
  readonly label?: string;
}

export interface SectionColumn {
  readonly heading: string;
  readonly intro?: string;
  readonly points: readonly string[];
}

export type SectionLayout =
  | 'cards'
  | 'comparison'
  | 'directory'
  | 'contact'
  | 'list'
  | 'ledger'
  | 'pricing'
  | 'profile'
  | 'steps'
  | 'text';

export interface PageSection {
  readonly id: string;
  readonly eyebrow?: string;
  readonly heading: string;
  readonly intro?: string;
  readonly paragraphs?: readonly string[];
  readonly points?: readonly string[];
  readonly items?: readonly SectionItem[];
  readonly columns?: readonly SectionColumn[];
  readonly links?: readonly ContentLink[];
  readonly callout?: string;
  readonly ordered?: boolean;
  readonly layout?: SectionLayout;
  readonly receipt?: ReceiptExample;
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
  readonly cta: ContentLink;
}

export interface PageFooterCopy {
  readonly left: string;
  readonly right: string;
  readonly secondaryLink?: ContentLink;
}

export interface PageDefinition {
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
