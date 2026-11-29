import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { ContactDialogService } from '../../contact-dialog.service';
import { PAGE_PAIRS } from '../../content/page.helpers';
import type { ContentLink } from '../../content/page.types';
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
  private readonly pageLocale = inject(PageLocaleService);

  readonly link = input.required<ContentLink>();
  readonly variant = input<'primary' | 'secondary' | 'text'>('text');
  readonly className = computed(() =>
    this.variant() === 'text' ? 'content-link' : `btn btn-${this.variant()}`,
  );
  readonly contactAction = computed(() => this.link().href === '#contact-form');
  readonly href = computed(() => this.contactAction()
    ? `${PAGE_PAIRS.contact[this.pageLocale.language() === 'de' ? 0 : 1]}#contact-form`
    : this.link().href,
  );

  follow(event: MouseEvent): void {
    if (!this.contactAction() || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    this.contactDialog.open(this.link().contactContext ?? 'general', event.currentTarget as HTMLElement);
  }
}
