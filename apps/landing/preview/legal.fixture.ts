import { pageSeo } from '../src/app/content/page.helpers';
import type { PageLanguage } from '../src/app/content/page.types';
import type { LegalNotices, LegalPage } from '../src/app/legal/legal.types';

const paths = {
  imprint: ['/impressum/', '/en/legal/'],
  privacy: ['/datenschutz/', '/en/privacy/'],
} as const;

function notice(lang: PageLanguage, kind: keyof typeof paths, title: string,
  description: string, sections: LegalPage['sections']): LegalPage {
  const de = lang === 'de';
  const path = paths[kind][de ? 0 : 1];
  return {
    key: `${kind}-${lang}`, path, lang, title, sections,
    sampleWarning: de
      ? 'Lokale Vorschau mit Beispieldaten. Der Versand ist deaktiviert.'
      : 'Local preview with sample data. Sending is disabled.',
    seo: { ...pageSeo(lang, path, title, description, paths[kind]), robots: 'noindex,nofollow' },
  };
}

export const legalNotices: LegalNotices = {
  de: {
    imprint: notice('de', 'imprint', 'Impressum', 'Anbieter und Kontaktmöglichkeiten dieser Website.', [
      { heading: 'Anbieter', paragraphs: ['Beispielbetrieb', 'Geschäftsanschrift im Muster ausgelassen.'] },
      { heading: 'Kontakt', paragraphs: ['kontakt@example.invalid'] },
    ]),
    privacy: notice('de', 'privacy', 'Datenschutz', 'Angaben zum Besuch der Website und zum Kontaktformular.', [
      { heading: 'Verantwortlicher', paragraphs: ['Beispielbetrieb, datenschutz@example.invalid'] },
      { heading: 'Kontaktformular', paragraphs: [
        'Für den Versand brauchen Sie Ihren Namen, Ihre E-Mail-Adresse und eine Nachricht mit 20 bis 1.000 Zeichen. Die Telefonnummer ist freiwillig.',
        'Das Formular ergänzt das Thema der Anfrage, die Quelle und die aufgerufene Seite. Es übernimmt nur bestimmte Sprungmarken und keine Suchparameter.',
        'Der Browser hält Ihren Entwurf im Arbeitsspeicher. Zur Begrenzung der Anfragen nutzt das Formular Zeitpunkte und einen Zähler im Sitzungsspeicher.',
      ] },
      { heading: 'Offene Angaben', paragraphs: [
        'Die Prüfung von Hosting, Zwecken, Rechtsgrundlagen, Empfängern, Übermittlungen und Löschfristen steht noch aus.',
        'Die Angaben zu Ihren Rechten und zur Beschwerde bei einer Aufsichtsbehörde folgen nach der Prüfung.',
      ] },
    ]),
  },
  en: {
    imprint: notice('en', 'imprint', 'Legal notice', 'Website provider and contact details.', [
      { heading: 'Provider', paragraphs: ['Sample business', 'Business address omitted from this sample.'] },
      { heading: 'Contact', paragraphs: ['contact@example.invalid'] },
    ]),
    privacy: notice('en', 'privacy', 'Privacy notice', 'Information about site visits and the contact form.', [
      { heading: 'Controller', paragraphs: ['Sample business, privacy@example.invalid'] },
      { heading: 'Contact form', paragraphs: [
        'To send an enquiry, enter your name, email address and a message of 20 to 1,000 characters. Your phone number is optional.',
        'The form includes the enquiry topic, source and page you visited. It includes only selected section links and omits query parameters.',
        'Your browser keeps your draft in memory. The form uses timestamps and a counter in session storage to limit submissions.',
      ] },
      { heading: 'Pending review', paragraphs: [
        'Hosting, purposes, legal bases, recipients, transfers and retention periods still need review.',
        'Details of your rights and how to complain to a supervisory authority will follow after review.',
      ] },
    ]),
  },
};
