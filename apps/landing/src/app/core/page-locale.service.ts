import { Injectable, signal } from '@angular/core';
import type { PageKey, PageLinkTarget, PagePath } from '../content/page.types';
import { SupportedLanguage } from '../site.config';

@Injectable({ providedIn: 'root' })
export class PageLocaleService {
  readonly language = signal<SupportedLanguage>('de');
  readonly languagePath = signal<PageLinkTarget>('/en/');
  readonly pageKey = signal<PageKey | null>(null);
  readonly pagePath = signal<PagePath>('/');

  setLanguage(
    language: SupportedLanguage,
    languagePath: PageLinkTarget = language === 'de' ? '/en/' : '/',
    pageKey: PageKey | null = null,
    pagePath: PagePath = language === 'de' ? '/' : '/en/',
  ): void {
    this.language.set(language);
    this.languagePath.set(languagePath);
    this.pageKey.set(pageKey);
    this.pagePath.set(pagePath);
  }
}
