import { ChangeDetectionStrategy, Component, input } from '@angular/core';

interface Platform {
  name: string;
  de: string;
  en: string;
  icon?: string;
  wordmark?: boolean;
}

// Each scope stays with its name, even when the viewport starts mid-list.
// Mistral Studio covers three manual checks. Six other exercises ran offline.
const manual = { de: 'Manuell geprüft', en: 'Manual check' };
const local = { de: 'Lokaler Test', en: 'Local test' };
const possible = { de: 'Ungeprüft', en: 'Untested' };
const file = { de: 'Dateitest lokal', en: 'Local file test' };
const platforms: readonly Platform[] = [
  { name: 'n8n', de: 'Testdaten', en: 'Sample data', icon: 'n8n-lockup.svg', wordmark: true },
  { name: 'Make', de: 'Cloud-Test', en: 'Cloud test', icon: 'make.svg' },
  { name: 'Telegram', de: 'Testeingang', en: 'Test intake', icon: 'telegram-press.svg' },
  { name: 'Dolibarr', de: 'API-Test lokal', en: 'Local API test', icon: 'dolibarr.png' },
  { name: 'Mistral Studio', ...manual },
  { name: 'Gmail', de: 'Testpostfach', en: 'Test inbox' },
  { name: 'Lexware Office', de: 'Kontaktsuche, nur lesend', en: 'Read-only contact search' },
  { name: 'Angular', de: 'Eigene Website', en: 'Own website', icon: 'angular.svg' },
  { name: 'Power Automate', de: 'Simulation', en: 'Simulation' },
  { name: 'WISO MeinBüro', ...manual },
  { name: 'sevdesk', ...manual },
  { name: 'Tryton', ...file },
  { name: 'Proteus', ...file },
  { name: 'Fava', ...local },
  { name: 'Beancount', ...local },
  { name: 'HubSpot', de: 'Testvorschau', en: 'Trial preview' },
  { name: 'DATEV', de: 'Nur XML-Schema', en: 'XML schema only' },
  { name: 'MCP', de: 'Lokale Tools', en: 'Local tools' },
  { name: 'Playwright', de: 'Website-Test', en: 'Website test' },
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

  // Keep one tab stop. Move to a real item boundary even after a partial touch scroll.
  protected navigate(event: KeyboardEvent, list: HTMLUListElement): void {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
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
