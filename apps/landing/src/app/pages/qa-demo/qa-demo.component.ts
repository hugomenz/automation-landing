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
  readonly step = signal(1);
  readonly name = signal('');
  readonly request = signal('');
  readonly state = signal<'ready' | 'error' | 'success'>('ready');
  readonly attempts = signal(0);
  next(): void { if (this.name().trim() && this.request().trim()) { this.step.set(2); this.state.set('ready'); } }
  submit(): void { if (this.state() === 'success') return; this.attempts.update(n => n + 1); this.state.set(this.attempts() === 1 ? 'error' : 'success'); }
  reset(): void { this.step.set(1); this.name.set(''); this.request.set(''); this.state.set('ready'); this.attempts.set(0); }

}
