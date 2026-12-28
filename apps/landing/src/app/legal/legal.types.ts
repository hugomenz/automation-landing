import type { PageDefinition, PageLanguage, PageSeo } from '../content/page.types';

export interface LegalPage extends Pick<PageDefinition, 'key' | 'lang' | 'path' | 'header'> {
  readonly title: string;
  readonly sampleWarning: string;
  readonly seo: Omit<PageSeo, 'robots'> & { readonly robots: 'noindex,nofollow' };
  readonly sections: readonly { heading: string; paragraphs: readonly string[] }[];
}

export type LegalNotices = Readonly<Record<PageLanguage, {
  readonly imprint: LegalPage;
  readonly privacy: LegalPage;
}>>;
