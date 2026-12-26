import { afterRenderEffect, ChangeDetectionStrategy, Component, Directive, ElementRef, inject, Injectable, input, signal, viewChild } from '@angular/core';
import type { PageImage, PageLanguage } from '../../content/page.types';

interface CaptureSelection { image: PageImage; lang: PageLanguage; opener: HTMLElement; }
@Injectable({ providedIn: 'root' })
export class CaptureViewerService {
  readonly selection = signal<CaptureSelection | null>(null);
  open(image: PageImage, lang: PageLanguage, opener: HTMLElement): void {
    opener.focus({ preventScroll: true });
    this.selection.set({ image, lang, opener });
  }
  clear(): void { this.selection.set(null); }
}

@Directive({
  selector: 'button[appCapture]',
  standalone: true,
  host: {
    'class': 'capture-trigger',
    'type': 'button',
    '[attr.aria-label]': 'label()',
    '[attr.aria-haspopup]': '"dialog"',
    '[attr.data-capture-src]': 'appCapture().src',
    '(click)': 'open()',
  },
})
export class CaptureTriggerDirective {
  readonly appCapture = input.required<PageImage>();
  readonly captureLang = input<PageLanguage>('de');
  private readonly trigger = inject(ElementRef<HTMLButtonElement>);
  private readonly viewer = inject(CaptureViewerService);
  label(): string { return (this.captureLang() === 'de' ? 'Bild vergrößern: ' : 'Enlarge image: ') + this.appCapture().alt; }
  open(): void { this.viewer.open(this.appCapture(), this.captureLang(), this.trigger.nativeElement); }
}

@Component({
  selector: 'app-capture-viewer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './capture-viewer.component.html',
  styleUrl: './capture-viewer.component.css',
})
export class CaptureViewerComponent {
  readonly viewer = inject(CaptureViewerService);
  readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  readonly viewport = viewChild<ElementRef<HTMLElement>>('viewport');
  readonly closeButton = viewChild<ElementRef<HTMLButtonElement>>('closeButton');
  readonly actualSize = signal(false);
  private previous: CaptureSelection | null = null;

  constructor() {
    afterRenderEffect(() => {
      const selection = this.viewer.selection();
      const dialog = this.dialog().nativeElement;
      if (selection && selection !== this.previous) {
        this.previous = selection;
        this.actualSize.set(false);
        if (!dialog.open) dialog.showModal();
        this.viewport()?.nativeElement.scrollTo(0, 0);
        this.closeButton()?.nativeElement.focus({ preventScroll: true });
      }
    });
  }
  close(): void { this.dialog().nativeElement.close(); }
  onClose(): void {
    // Native dialog synchronously restores focus; its close event is queued.
    // Clear only the selection that was rendered in the closing dialog. A new
    // activation can already be pending before afterRenderEffect reopens it.
    if (!this.dialog().nativeElement.open && this.viewer.selection() === this.previous) {
      this.previous = null;
      this.viewer.clear();
      this.actualSize.set(false);
    }
  }
  toggleZoom(): void {
    this.actualSize.update(value => !value);
    this.viewport()?.nativeElement.scrollTo(0, 0);
  }
  trapTab(event: KeyboardEvent): void {
    if (event.key !== 'Tab') return;
    const dialog = this.dialog().nativeElement;
    const elements = Array.from(dialog.querySelectorAll<HTMLElement>('button:not([disabled]), [tabindex="0"]'));
    const first = elements[0], last = elements[elements.length - 1];
    if (event.shiftKey && dialog.ownerDocument.activeElement === first) { event.preventDefault(); last?.focus(); }
    else if (!event.shiftKey && dialog.ownerDocument.activeElement === last) { event.preventDefault(); first?.focus(); }
  }
  outside(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement || event.target === this.viewport()?.nativeElement) this.close();
  }
}
