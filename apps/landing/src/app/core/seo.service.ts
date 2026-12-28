import type { LegalPage } from '../legal/legal.types';
import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { PageDefinition, SchemaKind } from '../content/page.types';
import { resolveAbsoluteUrl, siteConfig } from '../site.config';
import { PageLocaleService } from './page-locale.service';

type JsonLd = Record<string, unknown>;

const PERSON_ID = `${siteConfig.baseUrl}#person`;
const ORGANIZATION_ID = `${siteConfig.baseUrl}#organization`;

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);
  private readonly pageLocale = inject(PageLocaleService);

  applyPage(page: PageDefinition | LegalPage): void {
    const canonical = resolveAbsoluteUrl(page.seo.canonicalPath);
    const image = resolveAbsoluteUrl(page.seo.openGraph.imagePath);
    const oppositeHreflang = page.lang === 'de' ? 'en' : 'de-DE';
    const languagePath =
      page.header?.languagePath ??
      page.seo.alternates?.find((alternate) => alternate.hreflang === oppositeHreflang)?.path ??
      (page.lang === 'de' ? '/en/' : '/');

    this.pageLocale.setLanguage(page.lang, languagePath, page.key, page.path);
    this.document.documentElement.lang = page.lang;
    this.title.setTitle(page.seo.title);

    this.updateName('description', page.seo.description);
    this.updateName('robots', page.seo.robots);
    this.updateName('author', siteConfig.brandName);
    this.updateProperty('og:type', page.seo.openGraph.type);
    this.updateProperty('og:title', page.seo.openGraph.title);
    this.updateProperty('og:description', page.seo.openGraph.description);
    this.updateProperty('og:url', canonical);
    this.updateProperty('og:image', image);
    this.updateProperty('og:image:width', String(page.seo.openGraph.imageWidth ?? siteConfig.socialImage.width));
    this.updateProperty('og:image:height', String(page.seo.openGraph.imageHeight ?? siteConfig.socialImage.height));
    this.updateProperty('og:image:alt', page.seo.openGraph.imageAlt);
    this.updateProperty('og:site_name', page.seo.openGraph.siteName);
    this.updateProperty('og:locale', page.seo.openGraph.locale);
    this.updateName('twitter:card', page.seo.twitter.card);
    this.updateName('twitter:title', page.seo.twitter.title);
    this.updateName('twitter:description', page.seo.twitter.description);
    this.updateName('twitter:image', resolveAbsoluteUrl(page.seo.twitter.imagePath));
    this.updateName('twitter:image:alt', page.seo.twitter.imageAlt);

    this.replaceCanonical(canonical);
    this.replaceAlternates(page);
    this.replaceJsonLd(page, canonical);
  }

  private updateName(name: string, content: string): void {
    this.meta.updateTag({ name, content }, `name='${name}'`);
  }

  private updateProperty(property: string, content: string): void {
    this.meta.updateTag({ property, content }, `property='${property}'`);
  }

  private replaceCanonical(url: string): void {
    this.document.head.querySelectorAll('link[rel="canonical"]').forEach((node) => node.remove());
    const link = this.document.createElement('link');
    link.rel = 'canonical';
    link.href = url;
    this.document.head.appendChild(link);
  }

  private replaceAlternates(page: PageDefinition | LegalPage): void {
    this.document.head
      .querySelectorAll('link[rel="alternate"][hreflang]')
      .forEach((node) => node.remove());

    for (const alternate of page.seo.alternates ?? []) {
      const link = this.document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = alternate.hreflang;
      link.href = resolveAbsoluteUrl(alternate.path);
      this.document.head.appendChild(link);
    }
  }

  private replaceJsonLd(page: PageDefinition | LegalPage, canonical: string): void {
    this.document.head.querySelectorAll('script[data-page-schema]').forEach((node) => node.remove());

    if (!('schemaKinds' in page)) return;
    const script = this.document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-page-schema', page.key);
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': this.buildGraph(page, canonical),
    });
    this.document.head.appendChild(script);
  }

  private buildGraph(page: PageDefinition, canonical: string): JsonLd[] {
    const kinds = new Set<SchemaKind>(page.schemaKinds);
    const hasOrganization = kinds.has('Organization') || kinds.has('Service') || kinds.has('WebSite');
    const hasPerson = hasOrganization || kinds.has('Person') || kinds.has('ContactPage') ||
      kinds.has('ProfilePage') || kinds.has('CollectionPage') || kinds.has('WebPage');
    const graph: JsonLd[] = [];

    if (kinds.has('BreadcrumbList')) graph.push(this.breadcrumbSchema(page, canonical));
    if (hasPerson) graph.push(this.personSchema());
    if (hasOrganization) graph.push(this.organizationSchema(page));
    if (kinds.has('WebSite')) graph.push(this.websiteSchema());
    if (kinds.has('Service')) graph.push(this.serviceSchema(page, canonical));
    if (kinds.has('ContactPage')) graph.push(this.contactPageSchema(page, canonical));
    if (kinds.has('ProfilePage')) graph.push(this.profilePageSchema(page, canonical));
    if (kinds.has('CollectionPage')) graph.push(this.evidencePageSchema(page, canonical, 'CollectionPage'));
    if (kinds.has('WebPage')) graph.push(this.evidencePageSchema(page, canonical, 'WebPage'));
    if (kinds.has('FAQPage') && page.faq) graph.push(this.faqSchema(page, canonical));

    return graph;
  }

  private breadcrumbSchema(page: PageDefinition, canonical: string): JsonLd {
    const items = page.breadcrumbs.length
      ? page.breadcrumbs
      : [{ label: page.lang === 'de' ? 'Startseite' : 'Home', path: page.path }];

    return {
      '@type': 'BreadcrumbList',
      '@id': `${canonical}#breadcrumb`,
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.label,
        ...(item.path ? { item: resolveAbsoluteUrl(item.path) } : {}),
      })),
    };
  }

  private personSchema(): JsonLd {
    return {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: siteConfig.brandName,
      url: resolveAbsoluteUrl('/ueber-hugo-martin/'),
      image: resolveAbsoluteUrl(siteConfig.founder.portraitSrc),
      jobTitle: siteConfig.founder.jobTitle,
      sameAs: [siteConfig.social.linkedin],
      knowsAbout: siteConfig.knowsAbout,
    };
  }

  private organizationSchema(page: PageDefinition): JsonLd {
    return {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      name: siteConfig.brandName,
      url: siteConfig.baseUrl,
      description: page.lang === 'de'
        ? 'Prozessautomatisierung, Entwicklung von Webanwendungen und Testautomatisierung.'
        : 'Process automation, web application development and test automation.',
      image: resolveAbsoluteUrl(siteConfig.socialImage[page.lang].src),
      founder: { '@id': PERSON_ID },
    };
  }

  private websiteSchema(): JsonLd {
    return {
      '@type': 'WebSite',
      '@id': `${siteConfig.baseUrl}#website`,
      name: siteConfig.brandName,
      url: siteConfig.baseUrl,
      inLanguage: Object.keys(siteConfig.locales),
      publisher: { '@id': ORGANIZATION_ID },
    };
  }

  private serviceSchema(page: PageDefinition, canonical: string): JsonLd {
    return {
      '@type': 'Service',
      '@id': `${canonical}#service`,
      name: page.hero.h1,
      description: page.seo.description,
      url: canonical,
      areaServed: page.serviceAreaServed ?? siteConfig.areaServed,
      provider: { '@id': ORGANIZATION_ID },
    };
  }

  private contactPageSchema(page: PageDefinition, canonical: string): JsonLd {
    return {
      '@type': 'ContactPage',
      '@id': `${canonical}#contact-page`,
      name: page.hero.h1,
      description: page.seo.description,
      url: canonical,
      inLanguage: page.lang,
      about: { '@id': PERSON_ID },
    };
  }

  private profilePageSchema(page: PageDefinition, canonical: string): JsonLd {
    return {
      '@type': 'ProfilePage',
      '@id': `${canonical}#profile`,
      name: page.seo.title,
      description: page.seo.description,
      url: canonical,
      inLanguage: page.lang,
      mainEntity: { '@id': PERSON_ID },
    };
  }

  private evidencePageSchema(
    page: PageDefinition,
    canonical: string,
    type: 'CollectionPage' | 'WebPage',
  ): JsonLd {
    return {
      '@type': type,
      '@id': `${canonical}#page`,
      name: page.hero.h1,
      description: page.seo.description,
      url: canonical,
      inLanguage: page.lang,
      author: { '@id': PERSON_ID },
    };
  }

  private faqSchema(page: PageDefinition, canonical: string): JsonLd {
    return {
      '@type': 'FAQPage',
      '@id': `${canonical}#faq`,
      mainEntity: page.faq?.items.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    };
  }
}
