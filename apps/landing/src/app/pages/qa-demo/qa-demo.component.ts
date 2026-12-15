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
  readonly state = signal<'ready' | 'pending' | 'error' | 'saved'>('ready');
  readonly count = signal(0);
  readonly failNext = signal(false);
  save(): void { if (this.state() === 'pending' || this.state() === 'saved') return; this.state.set('pending'); setTimeout(() => { if (this.failNext()) { this.failNext.set(false); this.state.set('error'); } else { this.count.set(1); this.state.set('saved'); } }, 700); }
  reset(): void { this.state.set('ready'); this.count.set(0); this.failNext.set(false); }

}
