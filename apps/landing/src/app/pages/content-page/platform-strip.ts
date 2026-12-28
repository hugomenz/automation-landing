import {
  afterNextRender, ChangeDetectionStrategy, Component, DestroyRef,
  ElementRef, inject, input, viewChild,
} from '@angular/core';

interface Platform {
  name: string;
  icon?: string;
  wordmark?: boolean;
  width?: number;
  height?: number;
}

// Only tools in the documented workflows. Evidence and permissions: PLATFORM-MARKS.md.
const platforms: readonly Platform[] = [
  { name: 'n8n', icon: 'n8n-lockup.svg', wordmark: true, width: 80, height: 16 },
  { name: 'Make', icon: 'make.svg' },
  { name: 'Telegram', icon: 'telegram-press.svg' },
  { name: 'Dolibarr', icon: 'dolibarr.png' },
  { name: 'Power Automate' },
  { name: 'Gmail' },
  { name: 'Lexware Office', icon: 'lexware-office.png', wordmark: true, width: 112, height: 49 },
  { name: 'WISO MeinBüro' },
  { name: 'sevdesk' },
  { name: 'Tryton', icon: 'tryton.svg' },
  { name: 'Proteus' },
  { name: 'HubSpot' },
  { name: 'Fava', icon: 'fava.png' },
  { name: 'Beancount' },
];

@Component({
  selector: 'app-platform-strip',
  templateUrl: './platform-strip.html',
  styleUrl: './platform-strip.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlatformStrip {
  readonly de = input.required<boolean>();
  protected readonly items = platforms;
  private readonly rail = viewChild.required<ElementRef<HTMLUListElement>>('rail');
  private readonly destroy = inject(DestroyRef);
  private observer?: IntersectionObserver;
  private stopped = false;

  constructor() {
    afterNextRender(() => {
      const list = this.rail().nativeElement;
      const preference = matchMedia('(prefers-reduced-motion: reduce)');
      if (this.stopped || preference.matches || list.scrollLeft || !window.IntersectionObserver) {
        this.stop();
        return;
      }

      const stop = () => this.stop();
      preference.addEventListener('change', stop);
      this.observer = new IntersectionObserver(([entry]) => {
        if (this.stopped || entry.intersectionRatio < 0.5) return;
        this.observer?.disconnect();
        list.title = this.de() ? 'Zum Anhalten klicken oder tippen' : 'Click or tap to stop';
        list.classList.add('moving');
      }, { threshold: 0.5 });
      this.observer.observe(list);
      this.destroy.onDestroy(() => {
        preference.removeEventListener('change', stop);
        this.observer?.disconnect();
      });
    });
  }

  // Transfer the current position to native scrolling. Nothing restarts on blur or resize.
  protected stop(): void {
    if (this.stopped) return;
    this.stopped = true;
    this.observer?.disconnect();
    const list = this.rail().nativeElement;
    const offset = list.getBoundingClientRect().left - list.children[0].getBoundingClientRect().left;
    list.classList.remove('moving');
    list.classList.add('settled');
    list.removeAttribute('title');
    list.scrollLeft = offset;
  }

  protected navigate(event: KeyboardEvent): void {
    this.stop();
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const list = this.rail().nativeElement;
    const end = list.scrollWidth - list.clientWidth;
    const offsets = Array.from(list.children, item => (item as HTMLElement).offsetLeft);
    let left: number;
    switch (event.key) {
      case 'Home': left = 0; break;
      case 'End': left = end; break;
      case 'ArrowRight': left = offsets.find(x => x > list.scrollLeft + 1) ?? end; break;
      case 'ArrowLeft': left = offsets.reverse().find(x => x < list.scrollLeft - 1) ?? 0; break;
      default: return;
    }
    event.preventDefault();
    list.scrollTo({ left, behavior: 'instant' });
  }
}
