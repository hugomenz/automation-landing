import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { ContactDialogService } from '../../contact-dialog.service';
import { PageLocaleService } from '../../core/page-locale.service';
import { ContactFormComponent } from '../contact-form/contact-form.component';
import { contactFormCopy } from '../contact-form/contact-form.copy';

@Component({
  selector: 'app-contact-dialog',
  standalone: true,
  imports: [ContactFormComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact-dialog.component.html',
  styleUrl: './contact-dialog.component.css',
})
export class ContactDialogComponent {
  protected readonly contactDialog = inject(ContactDialogService);
  protected readonly language = inject(PageLocaleService).language;
  protected readonly copy = contactFormCopy;
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    afterRenderEffect(() => {
      const dialog = this.dialog().nativeElement;
      if (this.contactDialog.isOpen() && !dialog.open) dialog.showModal();
      if (!this.contactDialog.isOpen() && dialog.open) dialog.close();
    });
  }

  close(event?: Event): void {
    event?.preventDefault();
    this.contactDialog.close();
  }

  closeOnBackdrop(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.close();
  }
}
