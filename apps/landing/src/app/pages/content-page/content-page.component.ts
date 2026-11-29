import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ContactFormComponent } from '../../components/contact-form/contact-form.component';
import { contactFormCopy } from '../../components/contact-form/contact-form.copy';
import {
  SectionIndexComponent,
  type SectionNavigationItem,
} from '../../components/section-index/section-index.component';
import { getPageByKey } from '../../content/page.registry';
import type { PageKey } from '../../content/page.types';
import { SeoService } from '../../core/seo.service';
import { BreadcrumbsComponent } from '../../shared/breadcrumbs/breadcrumbs.component';
import { ContentLinkComponent } from '../../shared/content-link/content-link.component';
import { ProjectPreviewComponent } from '../../shared/project-preview/project-preview.component';
import { ServiceFlowComponent } from '../../shared/service-flow/service-flow.component';
import { siteConfig } from '../../site.config';

@Component({
  selector: 'app-content-page',
  standalone: true,
  imports: [
    BreadcrumbsComponent,
    ContactFormComponent,
    ContentLinkComponent,
    ProjectPreviewComponent,
    SectionIndexComponent,
    ServiceFlowComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './content-page.component.html',
  styleUrl: './content-page.component.css',
})
export class ContentPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);

  readonly page = getPageByKey(this.route.snapshot.data['pageKey'] as PageKey);
  readonly isHome = this.page.key.startsWith('home-');
  readonly isContact = this.page.key.startsWith('contact-');
  readonly portrait = siteConfig.founder;
  readonly contactCopy = contactFormCopy[this.page.lang];
  readonly sectionNavigation: readonly SectionNavigationItem[] = this.page.sections.map(
    (section) => ({ href: `#${section.id}`, label: section.navLabel ?? section.heading }),
  );

  constructor() {
    this.seo.applyPage(this.page);
  }
}
