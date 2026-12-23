import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { ContactDialogService } from '../../contact-dialog.service';
import { ContentLink } from '../../content/page.types';
import { PageLocaleService } from '../../core/page-locale.service';

@Component({
  selector: 'app-content-link',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './content-link.component.html',
  styleUrl: './content-link.component.css',
})
export class ContentLinkComponent {
  private readonly contactDialog = inject(ContactDialogService);
  private readonly pagePath = inject(PageLocaleService).pagePath;

  readonly link = input.required<ContentLink>();
  readonly variant = input<'primary' | 'secondary' | 'text'>('text');
  readonly className = computed(() =>
    this.variant() === 'text' ? 'content-link' : `btn btn-${this.variant()}`,
  );
  readonly opensDialog = computed(() => this.link().href === '#contact-form');
  readonly href = computed(() => {
    const destination = this.link().href;
    return destination.startsWith('#') ? this.pagePath() + destination : destination;
  });

  openContactForm(event: Event): void {
    const { contactContext, contactFormVariant } = this.link();
    this.contactDialog.open(contactContext, {
      formVariant: contactFormVariant,
      restoreFocusTo: event.currentTarget instanceof HTMLElement ? event.currentTarget : null,
    });
  }
}
