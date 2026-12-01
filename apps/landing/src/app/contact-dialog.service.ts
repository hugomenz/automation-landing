import { DOCUMENT } from '@angular/common';
import { inject, Injectable, signal } from '@angular/core';
import type { ContactContext } from './content/page.types';

@Injectable({ providedIn: 'root' })
export class ContactDialogService {
  private readonly document = inject(DOCUMENT);
  private previouslyFocusedElement: HTMLElement | null = null;

  readonly isOpen = signal(false);
  readonly hasOpened = signal(false);
  readonly context = signal<ContactContext>('general');

  open(context: ContactContext, trigger: HTMLElement): void {
    this.previouslyFocusedElement = trigger;
    this.context.set(context);
    this.hasOpened.set(true);
    this.isOpen.set(true);
  }

  close(): void {
    this.isOpen.set(false);
    const elementToRestore = this.previouslyFocusedElement;
    this.previouslyFocusedElement = null;

    this.document.defaultView?.requestAnimationFrame(() => {
      if (!this.isOpen() && elementToRestore?.isConnected) elementToRestore.focus();
    });
  }
}
