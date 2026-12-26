import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import type { PageDefinition } from '../../content/page.types';
import { ContentLinkComponent } from '../../shared/content-link/content-link.component';

@Component({
  selector: 'app-editorial-page',
  standalone: true,
  imports: [NgTemplateOutlet, ContentLinkComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './editorial-page.component.html',
  styleUrl: './editorial-page.component.css',
})
export class EditorialPageComponent {
  readonly page = input.required<PageDefinition>();
  readonly evidenceDateLabel = computed(() => {
    const date = this.page().editorial?.evidenceDate;
    return date ? new Intl.DateTimeFormat(this.page().lang === 'de' ? 'de-DE' : 'en-GB',
      { day: '2-digit', month: this.page().lang === 'de' ? '2-digit' : 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(date)) : '';
  });
}
