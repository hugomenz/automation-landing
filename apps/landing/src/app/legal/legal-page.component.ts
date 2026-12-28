import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SeoService } from '../core/seo.service';
import type { LegalPage } from './legal.types';

@Component({
  selector: 'app-legal-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="container">
      <h1>{{ page.title }}</h1>
      <p class="sample">{{ page.sampleWarning }}</p>
      @for (section of page.sections; track section.heading) {
        <h2>{{ section.heading }}</h2>
        @for (paragraph of section.paragraphs; track $index) {
          <p>{{ paragraph }}</p>
        }
      }
    </article>
  `,
  styles: `
    article { max-width: 68ch; padding-block: clamp(24px, 5vw, 64px); overflow-wrap: anywhere; }
    h1 { font-size: clamp(2rem, 5vw, 3rem); }
    h2 { margin-top: 1.5em; font-size: 1.25rem; }
    p { margin-top: .5em; line-height: 1.65; color: var(--text-secondary); }
    .sample { border-left: 3px solid var(--accent-warm); padding-left: 12px; color: var(--text); }
  `,
})
export default class LegalPageComponent {
  readonly page: LegalPage = inject(ActivatedRoute).snapshot.data['page'];

  constructor() {
    inject(SeoService).applyPage(this.page);
  }
}
