import { Routes } from '@angular/router';
import { DATEV_CASE_ROOTS } from './content/datev-paths';
import { PAGE_PAIRS } from './content/page.helpers';
import { EAGER_PAGE_REGISTRY } from './content/runtime-pages';
import legacyRedirects from './legacy-redirects.json';
import { ContentPageComponent } from './pages/content-page/content-page.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';

const routePath = (path: string): string => path.replace(/^\/+|\/+$/g, '');

export const loadEditorial = () => import('./content/wissen');

const ledgerCheckPrefixes = ['/workflows/fava/', '/en/cases/fava/', '/workflows/dolibarr/', '/en/cases/dolibarr/'];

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
  ...legacyRedirects.map(({ from, to }) => ({
    path: routePath(from),
    redirectTo: to,
    pathMatch: 'full' as const,
  })),
  ...ledgerCheckPrefixes.map(prefix => ({
    path: routePath(prefix),
    loadChildren: async (): Promise<Routes> => {
      const { LEDGER_CHECK_PAGES } = await import('./content/ledger-check-pages');
      return LEDGER_CHECK_PAGES.filter(page => page.path.startsWith(prefix)).map(page => ({
        path: routePath(page.path.slice(prefix.length)),
        pathMatch: 'full',
        component: ContentPageComponent,
        data: { pageKey: page.key, page },
      }));
    },
  })),
  ...DATEV_CASE_ROOTS.map(prefix => ({
    path: routePath(prefix),
    loadChildren: async (): Promise<Routes> => {
      const { DATEV_WORKFLOW_PAGES } = await import('./content/datev-cases');
      return DATEV_WORKFLOW_PAGES.filter(page => page.path.startsWith(prefix)).map(page => ({
        path: routePath(page.path.slice(prefix.length)),
        pathMatch: 'full',
        component: ContentPageComponent,
        data: { pageKey: page.key, page },
      }));
    },
  })),
  { path: '**', component: NotFoundComponent },
];
