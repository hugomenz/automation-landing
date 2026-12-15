import { ChangeDetectionStrategy, Component, computed, input, signal, afterNextRender } from '@angular/core';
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
  readonly done = signal(false);
  readonly storageError = signal(false);
  private readonly storageKey = 'menz-qa-drag-fixture-v1';
  constructor() { afterNextRender(() => { try { this.done.set(localStorage.getItem(this.storageKey) === 'done'); } catch { this.storageError.set(true); } }); }
  move(): void { this.done.set(true); try { localStorage.setItem(this.storageKey, 'done'); this.storageError.set(false); } catch { this.storageError.set(true); } }
  reset(): void { this.done.set(false); try { localStorage.removeItem(this.storageKey); this.storageError.set(false); } catch { this.storageError.set(true); } }
  drop(event: DragEvent): void { event.preventDefault(); this.move(); }
  drag(event: DragEvent): void { event.dataTransfer?.setData('text/plain', 'QA-017'); }

}
