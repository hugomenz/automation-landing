import { PlatformLocation } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { ContactDialogService } from '../../contact-dialog.service';
import type { ContentLink } from '../../content/page.types';
import { MzButton } from '../menz-ui';

@Component({
  selector: 'app-content-link',
  standalone: true,
  imports: [MzButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './content-link.component.html',
  styleUrl: './content-link.component.css',
})
export class ContentLinkComponent {
  private readonly contactDialog = inject(ContactDialogService);

  private readonly location = inject(PlatformLocation);

  readonly link = input.required<ContentLink>();
  readonly variant = input<'primary' | 'secondary' | 'text'>('text');
  readonly appearance = computed(() => {
    const variant = this.variant();
    return variant === 'text' ? 'quiet' : variant;
  });
  readonly href = computed(() => {
    const { href } = this.link();
    if (!href.startsWith('#')) return href;
    // Angular's static renderer reports the route without the public directory slash.
    const path = this.location.pathname.replace(/\/?$/, '/');
    return path + this.location.search + href;
  });
  readonly opensDialog = computed(() => this.link().href === '#contact-form');

  openContactForm(opener: HTMLButtonElement): void {
    const link = this.link();
    this.contactDialog.open(link.contactContext ?? 'general', opener, link.handoffPackage);
  }
}
