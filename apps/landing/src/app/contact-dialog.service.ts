import { DOCUMENT } from '@angular/common';
import { inject, Injectable, signal } from '@angular/core';

import type { ContactContext, ContactFormVariant } from './content/page.types';

interface ContactDialogOptions {
  readonly restoreFocusTo?: HTMLElement | null;
  readonly formVariant?: ContactFormVariant;
}

@Injectable({ providedIn: 'root' })
export class ContactDialogService {
  private readonly document = inject(DOCUMENT);
  private previouslyFocusedElement: HTMLElement | null = null;

  readonly isOpen = signal(false);
  readonly context = signal<ContactContext>('general');
  readonly formVariant = signal<ContactFormVariant | undefined>(undefined);

  open(context: ContactContext = 'general', options: ContactDialogOptions = {}): void {
    if (!this.isOpen()) {
      const activeElement = this.document.activeElement;
      this.previouslyFocusedElement =
        options.restoreFocusTo ??
        (activeElement && 'focus' in activeElement ? (activeElement as HTMLElement) : null);
    }

    this.context.set(context);
    this.formVariant.set(options.formVariant);
    this.isOpen.set(true);
  }

  close(): void {
    this.isOpen.set(false);

    const elementToRestore = this.previouslyFocusedElement;
    this.previouslyFocusedElement = null;

    setTimeout(() => {
      if (!this.isOpen() && elementToRestore?.isConnected) {
        elementToRestore.focus();
      }
    }, 0);
  }
}
