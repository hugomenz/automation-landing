import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MzBadge } from '../menz-ui';
import type { ReceiptExample } from '../../content/page.types';

@Component({
  selector: 'app-service-flow',
  standalone: true,
  imports: [MzBadge],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './service-flow.component.html',
  styleUrl: './service-flow.component.css',
})
export class ServiceFlowComponent {
  readonly receipt = input.required<ReceiptExample>();
}
