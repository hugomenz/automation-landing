import {
  afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, input, signal, viewChild,
} from '@angular/core';

interface Platform {
  name: string;
  de: string;
  en: string;
  logo?: string;
  width?: number;
}

// The caption travels with the name, including when a swipe crosses evidence levels.
// Mistral Studio covers the three manual checks, not the six unconnected local exercises.
const manual = { de: 'Manuell geprüft', en: 'Manual check' };
const local = { de: 'Lokaler Test', en: 'Local test' };
const possible = { de: 'Ungeprüft', en: 'Untested' };
const file = { de: 'Dateitest lokal', en: 'Local file test' };
const platforms: readonly Platform[] = [
  { name: 'n8n', de: 'Testdaten', en: 'Sample data', logo: 'n8n.svg', width: 40 },
  { name: 'Make', de: 'Cloud-Test', en: 'Cloud test' },
  { name: 'Dolibarr', de: 'API-Test lokal', en: 'Local API test', logo: 'dolibarr.png' },
  { name: 'Gmail', de: 'Testpostfach', en: 'Test inbox' },
  { name: 'Telegram', de: 'Testeingang', en: 'Test intake', logo: 'telegram.svg' },
  { name: 'Lexware Office', de: 'Kontaktsuche, nur lesend', en: 'Read-only contact search' },
  { name: 'Tryton', ...file },
  { name: 'Proteus', ...file },
  { name: 'Fava', ...local },
  { name: 'Beancount', ...local },
  { name: 'MCP', ...local },
  { name: 'Angular', de: 'Eigene Website', en: 'Own website', logo: 'angular.svg' },
  { name: 'Playwright', de: 'Website-Test', en: 'Website test' },
  { name: 'Mistral Studio', ...manual, logo: 'mistral.svg', width: 24 },
  { name: 'sevdesk', ...manual },
  { name: 'WISO MeinBüro', ...manual },
  { name: 'HubSpot', de: 'Testvorschau', en: 'Trial preview' },
  { name: 'Power Automate', de: 'Simulation', en: 'Simulation', logo: 'power-automate.svg' },
  { name: 'DATEV', de: 'Nur XML-Schema', en: 'XML schema only' },
  { name: 'WhatsApp', ...possible },
  { name: 'Google Drive', ...possible },
  { name: 'Slack', ...possible },
];

@Component({
  selector: 'app-platform-strip',
  templateUrl: './platform-strip.html',
  styleUrl: './platform-strip.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlatformStrip {
  readonly de = input.required<boolean>();
  protected readonly platforms = platforms;
  protected readonly playing = signal(false);
  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');

  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      const rail = this.track().nativeElement;
      const motion = matchMedia('(prefers-reduced-motion: reduce)');
      const stop = () => this.playing.set(false);
      this.playing.set(!motion.matches && !location.hash && !rail.matches(':focus-within'));
      motion.addEventListener('change', stop);

      let timer: number | undefined;
      const observer = new IntersectionObserver(([entry]) => {
        window.clearInterval(timer);
        if (entry.intersectionRatio < 0.8) return;
        timer = window.setInterval(() => {
          if (this.playing() && !document.hidden && !rail.parentElement?.matches(':hover')) this.step(1);
        }, 7000);
      }, { threshold: 0.8 });
      observer.observe(rail);
      destroy.onDestroy(() => {
        observer.disconnect();
        window.clearInterval(timer);
        motion.removeEventListener('change', stop);
      });
    });
  }

  protected step(direction: number): void {
    const rail = this.track().nativeElement;
    const end = rail.scrollWidth - rail.clientWidth;
    const wrap = direction > 0 ? rail.scrollLeft >= end - 1 : rail.scrollLeft <= 1;
    if (wrap) {
      // Avoid animating backwards across the entire inventory.
      rail.scrollTo({ left: direction > 0 ? 0 : end, behavior: 'instant' });
    } else {
      rail.scrollBy({ left: direction * rail.clientWidth });
    }
  }

  protected key(event: KeyboardEvent): void {
    const rail = this.track().nativeElement;
    switch (event.key) {
      case 'ArrowRight': this.step(1); break;
      case 'ArrowLeft': this.step(-1); break;
      case 'Home': rail.scrollLeft = 0; break;
      case 'End': rail.scrollLeft = rail.scrollWidth; break;
      default: return;
    }
    this.playing.set(false);
    event.preventDefault();
  }
}
