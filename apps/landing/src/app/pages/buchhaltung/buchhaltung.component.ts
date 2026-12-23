import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { getPageByKey } from '../../content/page.registry';
import { SeoService } from '../../core/seo.service';
import { BreadcrumbsComponent } from '../../shared/breadcrumbs/breadcrumbs.component';
import { ContentLinkComponent } from '../../shared/content-link/content-link.component';
import { evidence } from './evidence';
import { englishEvidence } from './evidence.en';
import { accountingCopy } from './copy';

@Component({
  selector: 'app-buchhaltung',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, BreadcrumbsComponent, ContentLinkComponent],
  templateUrl: './buchhaltung.component.html',
  styleUrls: ['../content-page/case-evidence.css', './buchhaltung.component.css'],
})
export class BuchhaltungComponent {
  readonly page = getPageByKey(inject(ActivatedRoute).snapshot.data['pageKey']);
  readonly de = this.page.lang === 'de';
  readonly copy = accountingCopy(this.de);
  readonly groups = this.de ? evidence : englishEvidence;
  readonly initial = 3;

  constructor() {
    inject(SeoService).applyPage(this.page);
  }
}
