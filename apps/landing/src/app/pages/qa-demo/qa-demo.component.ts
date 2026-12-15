import { ChangeDetectionStrategy, Component, computed, input, signal, ElementRef, viewChild } from '@angular/core';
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
  readonly name = signal('');
  readonly reference = signal('');
  readonly error = signal(false);
  readonly complete = signal(false);
  readonly firstField = viewChild<ElementRef<HTMLInputElement>>('firstField');
  submit(): void { if (!this.name().trim() || !this.reference().trim()) { this.error.set(true); this.complete.set(false); (this.name().trim() ? this.referenceField() : this.firstField())?.nativeElement.focus(); return; } this.error.set(false); this.complete.set(true); }
  readonly referenceField = viewChild<ElementRef<HTMLInputElement>>('referenceField');
  reset(): void { this.name.set(''); this.reference.set(''); this.error.set(false); this.complete.set(false); this.firstField()?.nativeElement.focus(); }

}
