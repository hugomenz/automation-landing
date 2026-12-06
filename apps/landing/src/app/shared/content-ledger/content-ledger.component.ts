import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { SectionItem } from '../../content/page.types';
import { ContentLinkComponent } from '../content-link/content-link.component';

@Component({
  selector: 'app-content-ledger',
  standalone: true,
  imports: [NgTemplateOutlet, ContentLinkComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './content-ledger.component.html',
  styleUrl: './content-ledger.component.css',
})
export class ContentLedgerComponent {
  readonly items = input.required<readonly SectionItem[]>();
  readonly ordered = input(false);
}
