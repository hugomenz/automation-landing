import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import type { PageLanguage } from '../../content/page.types';

@Component({
  selector: 'app-qa-demo',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './qa-demo.component.html',
  styleUrl: './qa-demo.component.css',
})
export class QaDemoComponent {
  readonly lang = input.required<PageLanguage>();
  readonly de = computed(() => this.lang() === 'de');
  readonly revealed = signal(false);
  readonly name = signal('');
  readonly email = signal('');
  readonly receipt = signal(false);
  readonly error = signal(false);
  fillSample(): void { this.name.set('Mara Beispiel'); this.email.set('mara@example.invalid'); this.revealed.set(true); this.receipt.set(false); this.error.set(false); }
  submit(): void { if (!this.name().trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email())) { this.error.set(true); this.receipt.set(false); return; } this.error.set(false); this.receipt.set(true); }

}
