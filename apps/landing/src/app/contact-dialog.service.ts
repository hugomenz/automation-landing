import { DOCUMENT } from '@angular/common';
import { inject, Injectable, signal } from '@angular/core';

import type { ContactContext, ContactFormVariant } from './content/page.types';

import { DraftBook, resolveTopic, type ContactTopic } from './contact-intent';
import { PageLocaleService } from './core/page-locale.service';

interface ContactDialogOptions {
  readonly restoreFocusTo?: HTMLElement | null;
  readonly formVariant?: ContactFormVariant;
}

@Injectable({ providedIn: 'root' })
export class ContactDialogService {
  private readonly document = inject(DOCUMENT);
  private previouslyFocusedElement: HTMLElement | null = null;

  private readonly locale = inject(PageLocaleService);
  readonly drafts = new DraftBook();
  readonly isOpen = signal(false);
  readonly topic = signal<ContactTopic>('general');
  readonly pendingTopic = signal<ContactTopic | null>(null);

  open(context?: ContactContext, options: ContactDialogOptions = {}): void {
    if (this.locale.pageKey()?.startsWith('contact-')) {
      const field = this.document.getElementById('contact-dialog-title');
      field?.scrollIntoView({block:'start'}); field?.focus({preventScroll:true});
      return;
    }
    if (!this.isOpen()) {
      const activeElement = this.document.activeElement;
      this.previouslyFocusedElement =
        options.restoreFocusTo ??
        (activeElement && 'focus' in activeElement ? (activeElement as HTMLElement) : null);
    }

    this.topic.set(resolveTopic(this.locale.pageKey(),context,options.formVariant));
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
