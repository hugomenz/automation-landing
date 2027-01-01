import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { type FilmId, WORKFLOW_VIDEOS } from './workflow-videos';

@Component({
  selector: 'app-workflow-film',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './workflow-film.component.html',
  styleUrl: './workflow-film.component.css',
})
export class WorkflowFilmComponent {
  readonly film = input.required<FilmId>();
  readonly de = input.required<boolean>();
  readonly titleText = input.required<string>();
  readonly base = computed(() => '/workflow-videos/' + this.film());
  readonly seconds = computed(() => WORKFLOW_VIDEOS[this.film()]);
  readonly failed = signal(false);

  open(trigger: HTMLButtonElement, dialog: HTMLDialogElement, video: HTMLVideoElement): void {
    trigger.focus({ preventScroll: true });
    this.failed.set(false);
    dialog.showModal();
    // preload="none" alone is advisory. Only attach the MP4 on user activation.
    video.src = this.base() + '.mp4';
    void video.play().catch(() => {
      if (dialog.open && video.error) this.failed.set(true);
    });
  }

  release(dialog: HTMLDialogElement, video: HTMLVideoElement): void {
    if (dialog.open) return;
    video.pause();
    video.removeAttribute('src');
    video.load();
  }
}
