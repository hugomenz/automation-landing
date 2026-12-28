import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';
import { loadEditorial } from './app/app.routes';
import { PAGE_PAIRS } from './app/content/page.helpers';

async function bootstrap() {
  // Wait before hydration so a failed import leaves the prerendered article readable.
  if (PAGE_PAIRS.wissen.some(prefix => (location.pathname + '/').startsWith(prefix))) {
    await loadEditorial();
  }
  return bootstrapApplication(AppComponent, appConfig);
}

bootstrap().catch(error => console.error(error));
