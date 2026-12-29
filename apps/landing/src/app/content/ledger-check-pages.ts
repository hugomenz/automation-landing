import { DOLIBARR_CHECK_PAGES } from './dolibarr-draft-checks';
import { FAVA_CHECK_PAGES } from './fava-checks';

export const LEDGER_CHECK_PAGES = [...FAVA_CHECK_PAGES, ...DOLIBARR_CHECK_PAGES];
