import {
  afterNextRender, ChangeDetectionStrategy, ChangeDetectorRef, Component, DestroyRef,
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
  protected items = platforms;
  private readonly rail = viewChild.required<ElementRef<HTMLUListElement>>('rail');
  private readonly change = inject(ChangeDetectorRef);
  private readonly destroy = inject(DestroyRef);
  private animations: Animation[] = [];
  private observer?: ResizeObserver;
  private stopped = false;

  constructor() {
    afterNextRender(() => {
      const list = this.rail().nativeElement;
      const preference = matchMedia('(prefers-reduced-motion: reduce)');
      if (this.stopped || preference.matches || !list.animate || list.scrollLeft) return;

      const stop = () => this.stop();
      preference.addEventListener('change', stop);
      this.observer = new ResizeObserver(() => this.start(list));
      this.observer.observe(list);
      for (const item of Array.from(list.children)) this.observer.observe(item);
      this.destroy.onDestroy(() => {
        preference.removeEventListener('change', stop);
        this.observer?.disconnect();
        for (const a of this.animations) a.cancel();
      });
    });
  }

  // Each real item wraps outside the viewport. One list, no cloned names or IDs.
  private start(list: HTMLUListElement): void {
    if (this.stopped) return;
    const elapsed = Number(this.animations[0]?.currentTime ?? 0);
    for (const a of this.animations) a.cancel();
    this.animations = [];
    const nodes = Array.from(list.children);
    const boxes = nodes.map(node => node.getBoundingClientRect());
    const gap = parseFloat(getComputedStyle(list).columnGap);
    const length = boxes[boxes.length - 1].right - boxes[0].left + gap;
    if (length < list.clientWidth + Math.max(...boxes.map(b => b.width))) return;

    const msPerPixel = 1000 / 32;
    this.animations = nodes.map((node, index) => {
      const end = boxes[0].left - boxes[index].right;
      const start = end + length;
      return node.animate([
        { transform: `translateX(${start}px)` },
        { transform: `translateX(${end}px)` },
      ], {
        duration: length * msPerPixel, delay: (gap * 0.75 - start) * msPerPixel - elapsed,
        iterations: Infinity, easing: 'linear',
      });
    });
  }

  // Hand the same position to native scrolling, even when the last and first
  // items are on screen together. Interaction never restarts the animation.
  protected stop(): void {
    if (this.stopped) return;
    this.stopped = true;
    this.observer?.disconnect();
    if (!this.animations.length) return;
    const list = this.rail().nativeElement;
    const left = list.getBoundingClientRect().left;
    const positions = Array.from(list.children, node => node.getBoundingClientRect().left - left);
    const index = positions.indexOf(Math.min(...positions));
    const first = list.children[index] as HTMLElement;
    for (const a of this.animations) a.cancel();
    this.animations = [];
    const target = first.offsetLeft - positions[index];
    if (target < 0 || target > list.scrollWidth - list.clientWidth) {
      const pivot = (index + platforms.length - 1) % platforms.length;
      this.items = [...platforms.slice(pivot), ...platforms.slice(0, pivot)];
      this.change.detectChanges();
    }
    list.scrollLeft = first.offsetLeft - positions[index];
  }

  protected navigate(event: KeyboardEvent): void {
    this.stop();
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if ((event.key === 'Home' || event.key === 'End') && this.items !== platforms) {
      this.items = platforms;
      this.change.detectChanges();
    }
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
