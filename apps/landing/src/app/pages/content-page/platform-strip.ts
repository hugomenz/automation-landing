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

// Product identification only; examples and scope remain on case pages.
// Official marks already documented; all other items use MENZ neutral pictograms.
const platforms: readonly Platform[] = [
  { name: 'n8n', icon: 'n8n-lockup.svg', wordmark: true, width: 80, height: 16 },
  { name: 'Make', icon: 'make.svg' },
  { name: 'Telegram', icon: 'telegram-press.svg' },
  { name: 'Dolibarr', icon: 'dolibarr.png' },
  { name: 'Power Automate', icon: 'neutral-flow.svg' },
  { name: 'Gmail', icon: 'neutral-mail.svg' },
  { name: 'Lexware Office', icon: 'lexware-office.png', wordmark: true, width: 112, height: 49 },
  { name: 'WISO MeinBüro', icon: 'neutral-document.svg' },
  { name: 'sevdesk', icon: 'neutral-document.svg' },
  { name: 'Tryton', icon: 'tryton.svg' },
  { name: 'Proteus', icon: 'neutral-data.svg' },
  { name: 'HubSpot', icon: 'neutral-data.svg' },
  { name: 'Fava', icon: 'fava.png' },
  { name: 'Beancount', icon: 'neutral-document.svg' },
  { name: 'DATEV', icon: 'neutral-document.svg' },
  { name: 'WhatsApp', icon: 'neutral-chat.svg' },
  { name: 'Google Drive', icon: 'neutral-folder.svg' },
  { name: 'Slack', icon: 'neutral-chat.svg' },
  { name: 'Playwright', icon: 'neutral-check.svg' },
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
  private frame?: number;
  private stopped = false;
  private direction = 1;
  private lastTime = 0;
  private position = 0;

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
        if (this.stopped) return;
        if (entry.intersectionRatio < 0.5) {
          this.pauseFrame();
          return;
        }
        if (this.frame !== undefined) return;
        this.position = list.scrollLeft;
        this.lastTime = 0;
        list.title = this.de() ? 'Zum Anhalten klicken oder tippen' : 'Click or tap to stop';
        list.classList.add('moving');
        this.frame = requestAnimationFrame(this.tick);
      }, { threshold: 0.5 });
      this.observer.observe(list);
      this.destroy.onDestroy(() => {
        preference.removeEventListener('change', stop);
        this.observer?.disconnect();
        this.pauseFrame();
      });
    });
  }

  private readonly tick = (time: number): void => {
    this.frame = undefined;
    if (this.stopped) return;
    const list = this.rail().nativeElement;
    const end = Math.max(0, list.scrollWidth - list.clientWidth);
    const delta = this.lastTime ? Math.min(time - this.lastTime, 50) : 0;
    this.lastTime = time;
    this.position += this.direction * delta * 0.045;
    if (this.position >= end) {
      this.position = end;
      this.direction = -1;
    } else if (this.position <= 0) {
      this.position = 0;
      this.direction = 1;
    }
    list.scrollLeft = this.position;
    this.frame = requestAnimationFrame(this.tick);
  };

  private pauseFrame(): void {
    if (this.frame !== undefined) cancelAnimationFrame(this.frame);
    this.frame = undefined;
    this.lastTime = 0;
  }

  // Any deliberate interaction permanently stops automatic movement.
  protected stop(): void {
    if (this.stopped) return;
    this.stopped = true;
    this.observer?.disconnect();
    this.pauseFrame();
    const list = this.rail().nativeElement;
    list.classList.remove('moving');
    list.classList.add('settled');
    list.removeAttribute('title');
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
