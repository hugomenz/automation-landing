import { Routes } from '@angular/router';
import { PAGE_PAIRS } from './content/page.helpers';
import { EAGER_PAGE_REGISTRY } from './content/runtime-pages';
import { legalNotices } from './legal/legal.config';
import legacyRedirects from './legacy-redirects.json';
import { ContentPageComponent } from './pages/content-page/content-page.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';

const routePath = (path: string): string => path.replace(/^\/+|\/+$/g, '');

export const loadEditorial = () => import('./content/wissen');

export const routes: Routes = [
  ...EAGER_PAGE_REGISTRY.map((page) => ({
    path: routePath(page.path),
    ...(page.key.startsWith('workflow-werk-17-')
      ? { loadComponent: () => import('./pages/werk-17/werk-17.component').then(m => m.Werk17Component) }
      : { component: ContentPageComponent }),
    data: { pageKey: page.key, page },
  })),
  ...PAGE_PAIRS.wissen.map((prefix) => ({
    path: routePath(prefix),
    loadChildren: async (): Promise<Routes> => {
      const { EDITORIAL_PAGES } = await loadEditorial();
      return EDITORIAL_PAGES.filter(page => page.path.startsWith(prefix)).map(page => ({
        path: routePath(page.path.slice(prefix.length)),
        pathMatch: 'full' as const,
        component: ContentPageComponent,
        data: { pageKey: page.key, page },
      }));
    },
  })),
  ...(legalNotices ? [legalNotices.de, legalNotices.en].flatMap(({ imprint, privacy }) =>
    [imprint, privacy].map(page => ({
      path: routePath(page.path),
      loadComponent: () => import('./legal/legal-page.component'),
      data: { pageKey: page.key, page },
    })),
  ) : []),
  ...legacyRedirects.map(({ from, to }) => ({
    path: routePath(from),
    redirectTo: to,
    pathMatch: 'full' as const,
  })),
  { path: '**', component: NotFoundComponent },
];
