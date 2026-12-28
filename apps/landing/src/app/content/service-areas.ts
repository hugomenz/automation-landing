import { PAGE_PAIRS } from './page.helpers';
import type { PageLanguage } from './page.types';

export function serviceAreas(lang: PageLanguage) {
  const de = lang === 'de';
  const i = de ? 0 : 1;
  return [
    {
      title: de ? 'Prozessautomatisierung' : 'Process automation',
      summary: de ? 'Aufträge erfassen und Rechnungen prüfen.' : 'Enter orders and check invoices.',
      mobile: de ? 'Rechnungen' : 'Invoices',
      body: de
        ? 'Ich übertrage Bestellungen ins ERP und gleiche Rechnungen mit den Bestelldaten ab. Ihre Buchhaltung prüft die Abweichungen.'
        : 'I automate order entry in your ERP and match invoices to orders. Your accounting team reviews any differences.',
      link: { label: de ? 'Vom Auftrag zur Freigabe' : 'From order to approval', href: PAGE_PAIRS.automation[i] },
    },
    {
      title: de ? 'Anwendungen' : 'Applications',
      summary: de ? 'Formulare und interne Werkzeuge entwickeln.' : 'Build forms and internal tools.',
      mobile: de ? 'Formulare' : 'Forms',
      body: de
        ? 'Ich entwickle Webanwendungen mit Angular. In einem Auftragsformular kann Ihr Team zum Beispiel fehlende Angaben ergänzen, bevor es den Auftrag speichert.'
        : 'I build web applications with Angular. For example, your team can use a form to fill in missing details and save an order.',
      link: { label: de ? 'Webanwendungen erweitern' : 'Extend a web application', href: PAGE_PAIRS.angular[i] },
    },
    {
      title: de ? 'QA & Testautomatisierung' : 'QA & test automation',
      summary: de ? 'Bestellabläufe nach Änderungen testen.' : 'Test order entry after an update.',
      mobile: de ? 'Bestelltests' : 'Order tests',
      body: de
        ? 'Ich teste im Browser, ob Kunden nach einem Update noch bestellen können. Sie erhalten ein Testskript und die Ergebnisse.'
        : 'I check that customers can still place an order after an update. You get a browser test you can run again and a record of the results.',
      link: { label: de ? 'Testablauf ansehen' : 'See how testing works', href: PAGE_PAIRS.angular[i] + '#navigation-qa' },
    },
  ] as const;
}

export function serviceLinks(lang: PageLanguage) {
  return serviceAreas(lang).map(({ title, link }) => ({ label: title, href: link.href }));
}
