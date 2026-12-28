import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { PAGE_PAIRS } from '../../content/page.helpers';
import type { PageLanguage } from '../../content/page.types';
import { legalNotices } from '../../legal/legal.config';
import { PageLocaleService } from '../../core/page-locale.service';
import { siteConfig } from '../../site.config';

interface FooterLink {
  readonly label: string;
  readonly href: string;
}

interface FooterGroup {
  readonly label: string;
  readonly links: readonly FooterLink[];
}

export const FOOTER_GROUPS: Record<PageLanguage, readonly FooterGroup[]> = {
  de: [
    {
      label: 'Leistungen',
      links: [
        { label: 'Alle Leistungen', href: PAGE_PAIRS.services[0] },
        { label: 'Automatisierung', href: PAGE_PAIRS.automation[0] },
        { label: 'Web-Apps & QA', href: PAGE_PAIRS.angular[0] },
        { label: 'Workflows', href: PAGE_PAIRS.cases[0] },
        { label: 'Wissen', href: PAGE_PAIRS.wissen[0] },
      ],
    },
    {
      label: 'Zusammenarbeit',
      links: [
        { label: 'Über Hugo Martin', href: '/ueber-hugo-martin/' },
        { label: 'Standort Stuttgart', href: PAGE_PAIRS.stuttgart[0] },
        { label: 'Kontakt', href: '/kontakt/' },
      ],
    },
  ],
  en: [
    {
      label: 'Services',
      links: [
        { label: 'All services', href: PAGE_PAIRS.services[1] },
        { label: 'Automation', href: PAGE_PAIRS.automation[1] },
        { label: 'Web apps & QA', href: PAGE_PAIRS.angular[1] },
        { label: 'Workflows', href: PAGE_PAIRS.cases[1] },
        { label: 'Insights', href: PAGE_PAIRS.wissen[1] },
      ],
    },
    {
      label: 'Working together',
      links: [
        { label: 'About Hugo Martin', href: '/en/about/' },
        { label: 'Stuttgart', href: PAGE_PAIRS.stuttgart[1] },
        { label: 'Contact', href: '/en/contact/' },
      ],
    },
  ],
};

@Component({
  selector: 'app-site-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './site-footer.component.html',
  styleUrl: './site-footer.component.css',
})
export class SiteFooterComponent {
  private readonly pageLocale = inject(PageLocaleService);

  readonly language = this.pageLocale.language;
  readonly languagePath = this.pageLocale.languagePath;
  readonly legal = computed(() => legalNotices?.[this.language()]);
  readonly onContact = computed(() => this.pageLocale.pageKey()?.startsWith('contact-'));
  readonly linkedin = siteConfig.social.linkedin;
  readonly copy = computed(() =>
    this.language() === 'de'
      ? {
          groups: FOOTER_GROUPS.de,
          languageLabel: this.languagePath() === '/en/' && this.pageLocale.pageKey() !== 'home-de'
            ? 'English home'
            : 'English',
        }
      : {
          groups: FOOTER_GROUPS.en,
          languageLabel: 'Deutsch',
        },
  );
}
