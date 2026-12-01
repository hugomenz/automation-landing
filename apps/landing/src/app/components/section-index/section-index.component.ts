import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { PageLanguage } from '../../content/page.types';

export interface SectionNavigationItem {
  readonly href: `#${string}`;
  readonly label: string;
}

@Component({
  selector: 'app-section-index',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './section-index.component.html',
  styleUrl: './section-index.component.css',
})
export class SectionIndexComponent {
  readonly items = input.required<readonly SectionNavigationItem[]>();
  readonly language = input.required<PageLanguage>();
}
