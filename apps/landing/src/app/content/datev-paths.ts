import type { PageLanguage, PagePath, SectionItem } from './page.types';

export const DATEV_CASE_ROOTS = ['/workflows/datev/', '/en/cases/datev/'] as const;

const DATEV_CASES = {
  'purchase-match': {
    slug: ['bestellung-lieferschein-rechnung', 'match-order-receipt-invoice'],
    category: 'orders',
    title: {
      de: 'Bestellung, Lieferung und Rechnung abgleichen',
      en: 'Match purchase orders, receipts and invoices',
    },
  },
  'sales-review': {
    slug: ['offene-kundenrechnungen-pruefen', 'check-outstanding-customer-invoices'],
    category: 'accounting',
    title: {
      de: 'Offene Kundenrechnungen vor dem Mahnlauf prüfen',
      en: 'Check outstanding invoices before sending reminders',
    },
  },
  'month-close': {
    slug: ['monatsabschluss-vorbereiten', 'prepare-month-end-package'],
    category: 'accounting',
    title: {
      de: 'Offene Posten für den Monatsabschluss prüfen',
      en: 'Check open items for month-end',
    },
  },
  'purchase-release': {
    slug: ['einkaufsrechnung-freigeben', 'approve-supplier-invoice'],
    category: 'accounting',
    title: {
      de: 'Geprüfte Einkaufsrechnung fürs Büro freigeben',
      en: 'Approve a checked supplier invoice for the office',
    },
  },
  intake: {
    slug: ['rechnungseingang-pruefen', 'check-invoice-intake'],
    category: 'accounting',
    title: {
      de: 'Rechnungsdaten und Beleg vorprüfen',
      en: 'Check invoice data and its attachment',
    },
  },
  preflight: {
    slug: ['rechnungsstapel-pruefen', 'check-invoice-batch'],
    category: 'accounting',
    title: {
      de: 'Doppelte Belege im Rechnungsstapel erkennen',
      en: 'Detect duplicates in an invoice batch',
    },
  },
  'review-export': {
    slug: ['geprueften-stapel-exportieren', 'export-reviewed-invoice-batch'],
    category: 'accounting',
    title: {
      de: 'Geprüften Rechnungsstapel lokal exportieren',
      en: 'Export a reviewed invoice batch locally',
    },
  },
} as const;

export type DatevCaseId = keyof typeof DATEV_CASES;
export const DATEV_CASE_IDS = Object.keys(DATEV_CASES) as readonly DatevCaseId[];

export function datevPaths(id: DatevCaseId): readonly [PagePath, PagePath] {
  const [de, en] = DATEV_CASES[id].slug;
  return [`${DATEV_CASE_ROOTS[0]}${de}/`, `${DATEV_CASE_ROOTS[1]}${en}/`];
}

export function datevCategory(id: DatevCaseId): string {
  return DATEV_CASES[id].category;
}

export function datevCard(id: DatevCaseId, lang: PageLanguage): SectionItem {
  const de = lang === 'de';
  return {
    id: `datev-${id}`,
    title: DATEV_CASES[id].title[lang],
    link: { label: de ? 'Fall ansehen' : 'View case', href: datevPaths(id)[de ? 0 : 1] },
  };
}
