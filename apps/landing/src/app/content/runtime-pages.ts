import { ACCOUNTING_DE, ACCOUNTING_EN } from './accounting';
import { CASES_DE, CASES_EN, N8N_WORKFLOW_PAGES } from './case-gallery';
import { ABOUT_HUGO_MARTIN_DE, CONTACT_DE } from './de/company-pages';
import { PROPERTY_HANDOVER_PAGES } from './property-handover';
import { STUTTGART_PAGES } from './stuttgart';
import { HOME_DE, HOME_EN } from './home';
import { SERVICES_OVERVIEW_DE } from './de/services-overview';
import { N8N_CONSULTING_STUTTGART } from './de/n8n-page';
import {
  ANGULAR_DEVELOPMENT_DE,
  GITHUB_COPILOT_DE,
  PROCESS_AUTOMATION_DE,
} from './de/services';
import { ABOUT_HUGO_MARTIN_EN, CONTACT_EN } from './en/company-pages';
import { DOLIBARR_PAGES } from './dolibarr';
import { PARTIAL_DELIVERY_PAGES } from './dolibarr-partial';
import { LEXWARE_PAGES } from './lexware';
import { TRYTON_PAGES } from './tryton';
import { TRYTON_OPERATIONS_PAGES } from './tryton-operations';
import { TRYTON_INVOICE_PAGES } from './tryton-invoice';
import { TRYTON_CHECK_PAGES } from './tryton-checks';
import { FAVA_PAGES } from './fava';
import { BUNDLE_STOCK_PAGES } from './bundle-stock';
import { KIT_PAGES } from './kit-check';
import { WERK17_PAGES } from './werk-17';
import { UNLOADING_PAGES } from './stuttgart-unloading';
import { WORK_REPORT_PAGES } from './work-reports';
import { WISO_PAGES } from './wiso';
import { SEVDESK_PAGES } from './sevdesk';
import { E_INVOICE_DE, E_INVOICE_EN } from './e-invoice-case';
import { MCP_PROJECTS_DE, MCP_PROJECTS_EN } from './mcp-projects';
import { MAKE_WORKFLOW_PAGES } from './make-cases';
import { HUBSPOT_PAGES } from './hubspot-checks';
import { MISTRAL_CASES_DE, MISTRAL_CASES_EN, MISTRAL_WORKFLOW_PAGES } from './mistral-cases';
import { POWER_AUTOMATE_WORKFLOW_PAGES } from './power-automate-cases';
import { SERVICES_OVERVIEW_EN } from './en/services-overview';
import {
  ANGULAR_DEVELOPMENT_EN,
  GITHUB_COPILOT_EN,
  PROCESS_AUTOMATION_EN,
} from './en/services';
import type { PageDefinition } from './page.types';

export const EAGER_PAGE_REGISTRY: readonly PageDefinition[] = [
  HOME_DE,
  SERVICES_OVERVIEW_DE,
  ANGULAR_DEVELOPMENT_DE,
  GITHUB_COPILOT_DE,
  PROCESS_AUTOMATION_DE,
  ABOUT_HUGO_MARTIN_DE,
  CONTACT_DE,
  ...STUTTGART_PAGES,
  N8N_CONSULTING_STUTTGART,
  CASES_DE,
  ACCOUNTING_DE,
  E_INVOICE_DE,
  MCP_PROJECTS_DE,
  MISTRAL_CASES_DE,
  HOME_EN,
  SERVICES_OVERVIEW_EN,
  ANGULAR_DEVELOPMENT_EN,
  GITHUB_COPILOT_EN,
  PROCESS_AUTOMATION_EN,
  ABOUT_HUGO_MARTIN_EN,
  CONTACT_EN,
  CASES_EN,
  ACCOUNTING_EN,
  E_INVOICE_EN,
  MCP_PROJECTS_EN,
  MISTRAL_CASES_EN,
  ...PROPERTY_HANDOVER_PAGES,
  ...DOLIBARR_PAGES,
  ...PARTIAL_DELIVERY_PAGES,
  ...LEXWARE_PAGES,
  ...TRYTON_PAGES,
  ...TRYTON_OPERATIONS_PAGES,
  ...TRYTON_INVOICE_PAGES,
  ...TRYTON_CHECK_PAGES,
  ...FAVA_PAGES,
  ...BUNDLE_STOCK_PAGES,
  ...KIT_PAGES,
  ...UNLOADING_PAGES,
  ...WORK_REPORT_PAGES,
  ...WISO_PAGES,
  ...SEVDESK_PAGES,
  ...WERK17_PAGES,
  ...N8N_WORKFLOW_PAGES,
  ...MAKE_WORKFLOW_PAGES,
  ...HUBSPOT_PAGES,
  ...MISTRAL_WORKFLOW_PAGES,
  ...POWER_AUTOMATE_WORKFLOW_PAGES,
];
