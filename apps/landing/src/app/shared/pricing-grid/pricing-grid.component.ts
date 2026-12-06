import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { SectionItem } from '../../content/page.types';
import { MzBadge } from '../menz-ui';
import { ContentLinkComponent } from '../content-link/content-link.component';

@Component({
  selector: 'app-pricing-grid',
  standalone: true,
  imports: [ContentLinkComponent, MzBadge],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pricing-grid.component.html',
  styleUrl: './pricing-grid.component.css',
})
export class PricingGridComponent {
  readonly items = input.required<readonly SectionItem[]>();
}
