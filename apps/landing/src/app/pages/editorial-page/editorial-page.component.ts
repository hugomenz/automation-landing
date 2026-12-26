import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CaptureTriggerDirective } from '../../shared/capture-viewer/capture-viewer.component';
import { NgTemplateOutlet } from '@angular/common';
import type { PageDefinition } from '../../content/page.types';
import { ContentLinkComponent } from '../../shared/content-link/content-link.component';

@Component({
  selector: 'app-editorial-page',
  standalone: true,
  imports: [NgTemplateOutlet, ContentLinkComponent, CaptureTriggerDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './editorial-page.component.html',
  styleUrl: './editorial-page.component.css',
})
export class EditorialPageComponent {
  readonly page = input.required<PageDefinition>();
}
