import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PAGE_PAIRS } from '../../content/page.helpers';
import { getPageByKey } from '../../content/page.registry';
import type { PageKey, SectionItem } from '../../content/page.types';
import { SeoService } from '../../core/seo.service';
import { ContentLinkComponent } from '../../shared/content-link/content-link.component';

@Component({
  selector: 'app-workflow-home',
  standalone: true,
  imports: [ContentLinkComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './workflow-home.component.html',
  styleUrl: './workflow-home.component.css',
})
export class WorkflowHomeComponent {
  readonly page = getPageByKey(inject(ActivatedRoute).snapshot.data['pageKey'] as PageKey);
  readonly de = this.page.lang === 'de';
  readonly groups = this.page.sections.map((section) => ({
    id: section.id,
    platform: section.items?.[0]?.cover?.platform,
    catalogue: section.links?.[0],
    items: section.items?.map((item) => ({
      ...item,
      title: this.shortTitle(item),
      status: item.label?.split(' · ').at(-1),
    })),
  }));

  // Retain bookmarks for the former service and profile sections.
  readonly bookmarks = this.de ? [
    ['leistungen', 'Leistungen', PAGE_PAIRS.services[0]],
    ['einstieg', 'Projekt anfragen', PAGE_PAIRS.contact[0]],
    ['zusammenarbeit', 'Zusammenarbeit', PAGE_PAIRS.services[0]],
    ['ueber-mich', 'Über mich', PAGE_PAIRS.about[0]],
    ['fragen', 'Fragen zur Automatisierung', `${PAGE_PAIRS.automation[0]}#fragen`],
  ] : [
    ['services', 'Services', PAGE_PAIRS.services[1]],
    ['starting-point', 'Start a project', PAGE_PAIRS.contact[1]],
    ['working-together', 'Working together', PAGE_PAIRS.services[1]],
    ['about-me', 'About me', PAGE_PAIRS.about[1]],
    ['questions', 'Automation questions', `${PAGE_PAIRS.automation[1]}#questions`],
  ];

  constructor() {
    inject(SeoService).applyPage(this.page);
  }

  private shortTitle(item: SectionItem): string | undefined {
    switch (item.id) {
      case 'e-invoice': return this.de ? item.title : 'Read an e‑invoice';
      case 'invoice-mail': return this.de ? 'Gmail nach Betreff filtern' : 'Search Gmail by subject';
      case 'receipt-journal': return this.de ? 'Telegram-Belege erfassen' : 'Log Telegram receipts';
      case 'power-automate-form-intake': return this.de ? 'Anfragen aus Forms' : 'Capture form requests';
      case 'power-automate-attachment-intake': return this.de ? 'Outlook-Anhänge ablegen' : 'File Outlook attachments';
      default: return item.cover?.title.join(' ').replace(/\.$/, '') ?? item.title;
    }
  }
}
