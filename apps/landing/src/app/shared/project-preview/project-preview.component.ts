import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import type { PageLanguage } from '../../content/page.types';
import { type ProjectKey, projects } from '../../content/projects';

@Component({
  selector: 'app-project-preview',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-preview.component.html',
  styleUrl: './project-preview.component.css',
})
export class ProjectPreviewComponent {
  readonly projectKey = input.required<ProjectKey>();
  readonly language = input.required<PageLanguage>();
  readonly featured = input(false);
  readonly project = computed(() => projects[this.projectKey()][this.language()]);
}
