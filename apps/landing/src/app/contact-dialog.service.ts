import { DOCUMENT } from '@angular/common';
import { inject, Injectable, signal } from '@angular/core';
import type { ContactContext, HandoffPackage } from './content/page.types';

export type ContactDialogContext = ContactContext;

@Injectable({ providedIn: 'root' })
export class ContactDialogService {
  private readonly document = inject(DOCUMENT);
  private previouslyFocusedElement: HTMLElement | null = null;

  readonly isOpen = signal(false);
  readonly handoffPackage = signal<HandoffPackage | null>(null);
  readonly context = signal<ContactDialogContext>('general');

  open(
    context: ContactDialogContext = 'general',
    restoreFocusTo: HTMLElement | null = null,
    handoffPackage: HandoffPackage | null = null,
  ): void {
    if (!this.isOpen()) {
      const activeElement = this.document.activeElement;
      this.previouslyFocusedElement =
        restoreFocusTo ??
        (activeElement && 'focus' in activeElement ? (activeElement as HTMLElement) : null);
    }

    this.handoffPackage.set(handoffPackage);
    this.context.set(context);
    this.isOpen.set(true);
  }

  close(): void {
    this.isOpen.set(false);
    this.handoffPackage.set(null);

    const elementToRestore = this.previouslyFocusedElement;
    this.previouslyFocusedElement = null;

    setTimeout(() => {
      if (!this.isOpen() && elementToRestore?.isConnected) {
        elementToRestore.focus();
      }
    }, 0);
  }
}
