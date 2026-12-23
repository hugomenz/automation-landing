import type { EvidenceGroup } from './evidence';

export const englishEvidence: readonly EvidenceGroup[] = [
  {
    id: 'n8n',
    platform: 'n8n Cloud',
    title: 'Trace problems with incoming invoices',
    scope: 'Archived n8n Cloud runs used test data. Access has since expired. These results do not establish a current connection or access to an ERP system.',
    cases: [
      {
        id: 'stapel', task: 'Find missing invoices', value: '100 rows',
        observation: 'The row count was correct. Comparing the references revealed that F-100 was missing and F-006 appeared twice.',
        action: 'Request F-100 and check both entries for F-006 against the original.',
        reference: 'n8n Cloud · Archiv · Lauf 36',
      },
      {
        id: 'offene-posten', task: 'Review outstanding invoices', value: '2 days',
        observation: 'R-01 was due on 8 December, two days after the review date. R-02 already had an entry in the register.',
        action: 'Add R-01 to the due date list. Compare R-02 with REG-DEMO-105 before proceeding.',
        reference: 'n8n Cloud · Archiv · Lauf 17',
      },
      {
        id: 'xml', task: 'Read an e-invoice', value: '3 fields',
        observation: 'The UBL file yielded invoice number DEMO-AV-104, currency EUR and a gross amount of 595.00 €.',
        action: 'Check the number, currency and amount against the original. Extraction alone does not establish formal validity.',
        reference: 'n8n Cloud · Archiv · Lauf 16',
      },
      {
        id: 'belegfoto', task: 'Sort receipt photos', value: '6 of 7',
        observation: 'The workflow extracted details from six receipts submitted via the Telegram test bot. One receipt still needed review.',
        action: 'Check the outstanding receipt against the original. Extracting the details does not constitute approval.',
        reference: 'n8n Cloud · Archiv · Läufe 45–51',
      },
      {
        id: 'wiedervorlage', task: 'Spot repeat submissions', value: '1 record',
        observation: 'After two consecutive runs for the same sample order, the Data Table contained one row for 12.50 €.',
        action: 'Look up the order before retrying. The test did not cover concurrent access.',
        reference: 'n8n Cloud · Archiv · Läufe 41 und 42',
        capture: {
          src: '/workflow-evidence/captures/replay-readback.webp', width: 986, height: 184,
          alt: 'Data Table after run 42 showing one row for PED-017-CLOUD for 1,250 cents.',
        },
      },
      {
        id: 'abbruch', task: 'Trace failed runs', value: 'Error handling',
        observation: 'The Cloud history showed the error trigger and, in a separate test, a failed run followed by a correction.',
        action: 'Identify the affected run and check the last saved state before retrying.',
        reference: 'n8n Cloud · Archiv · Error Trigger 33/34 · Korrektur 39/40',
      },
    ],
  },
  {
    id: 'community',
    platform: 'n8n Community',
    title: 'Which documents need clarification?',
    scope: 'A separate n8n Community 2.49.9 lab run applied fixed rules to five fictional document texts. All five results were read back from SQLite. Nobody approved a document. Posting was disabled. No AI or ERP system was involved.',
    cases: [
      {
        id: 'review-required', task: 'Review a complete invoice', value: '1 awaiting approval',
        observation: 'The invoice for 42.50 € passed the basic checks. It still required manual approval.',
        action: 'The reviewer compares the invoice with the order before deciding whether to approve it.',
        reference: 'CLI 1 · FORMAL_OK',
      },
      {
        id: 'clarify-input', task: 'Set unclear documents aside', value: '3 exceptions',
        observation: 'A quote, an invoice with no recognised amount and an ambiguous text were flagged for clarification.',
        action: 'Check the document type and the missing amount against the original. For a quote, request the corresponding invoice.',
        reference: 'CLI 1 · KEINE_RECHNUNG / PFLICHTFELD / MEHRDEUTIG',
      },
      {
        id: 'batch-repeat', task: 'Spot a repeated entry', value: '1 duplicate',
        observation: 'Invoice DEMO-01 appeared twice in the same batch. The second occurrence was flagged as a duplicate.',
        action: 'Compare the two entries. The test only checked for duplicates within a single batch.',
        reference: 'CLI 1 · DUPLIKAT',
      },
    ],
  },
  {
    id: 'camt',
    platform: 'CAMT.053',
    title: 'Check a bank statement',
    scope: 'Local checks on published sample files from Nordea and the Bundesbank covered 22 entries with 24 details. There was no bank connection or posting.',
    cases: [
      {
        id: 'standard', task: 'Reconcile opening and closing balances', value: '6 entries',
        observation: 'The Nordea Standard file passed schema validation. The six details accounted for the change in balance.',
        action: 'Match each outstanding invoice separately. A balanced statement alone cannot confirm payment of a specific invoice.',
        reference: 'Nordea · Finland Standard · camt.053.001.02',
      },
      {
        id: 'extended', task: 'Spot a mismatch in valid XML', value: '0.50 €',
        observation: 'The five entries with seven details in the Nordea Extended example gave a balance of 491.99 €. The file reported 491.49 € and passed schema validation.',
        action: 'Hold the five entries for review and reconcile the movements against the statement.',
        reference: 'Nordea · Finland Extended · camt.053.001.02',
      },
      {
        id: 'format', task: 'Identify an unsupported file', value: '0 rows',
        observation: 'The camt.053 check took no rows from the Bundesbank camt.052 example. In separate example 11 the namespace and one detail amount differed from expectations.',
        action: 'Check the message type before reading the file. The rejection is specific to this check.',
        reference: 'Bundesbank · EBICS · 01 / 11',
      },
    ],
  },
  {
    id: 'datev',
    platform: 'DATEV',
    title: 'Check document packages before handover',
    scope: 'This local test used two sample documents. Only the XML check used the DATEV schema. MENZ ran all other checks locally. Nothing was imported into DATEV.',
    cases: [
      {
        id: 'manifest', task: 'Validate the XML', value: 'XSD v060',
        observation: 'The document list passed schema validation. The same XML file failed when given an invalid date.',
        action: 'Check the date at source and regenerate the document list.',
        reference: 'DXSO · Document_v060.xsd',
      },
      {
        id: 'abgleich', task: 'Find missing documents', value: '2 discrepancies',
        observation: 'One test package lacked an attachment. Another contained an extra file.',
        action: 'Match the filenames against the document list. Only pass on the complete package.',
        reference: 'DXSO · MISSING / EXTRA',
      },
      {
        id: 'ziel', task: 'Check the client and year', value: '3 reasons to block release',
        observation: 'A different client, an incorrect year and a mismatched profile version each blocked local release.',
        action: 'Check the destination details against the order. Keep the package on site until the issue is resolved.',
        reference: 'DXSO · TARGET / YEAR / REVISION',
      },
      {
        id: 'originale', task: 'Detect file changes', value: 'Modified PDF',
        observation: 'The comparison flagged a modified PDF and a reused document ID.',
        action: 'Compare both versions with the original and check which document the ID belongs to.',
        reference: 'DXSO · HASH / GUID',
      },
      {
        id: 'archiv', task: 'Check the archive', value: 'ZIP blocked',
        observation: 'Duplicate filenames and unsafe paths stopped the check before extraction.',
        action: 'Request a corrected archive. Do not use any files from the rejected package.',
        reference: 'DXSO · DUPLICATE / PATH',
      },
    ],
  },
  {
    id: 'fava',
    platform: 'Fava',
    title: 'Prepare for the month-end close',
    scope: 'A private lab used Fava 1.31 with two fictional ledgers. Each of the 13 queries returned the same response on both runs (26 requests in total). Access was read-only.',
    cases: [
      {
        id: 'monatsende', task: 'Compare month-end balances', value: '989.25 €',
        observation: 'The balance was 774.50 € at the end of January and 989.25 € at the end of February.',
        action: 'Check the February transactions in the journal to reconcile the balances.',
        reference: 'Fava · balance_sheet',
      },
      {
        id: 'differenz', task: 'Find a balance discrepancy', value: '1.00 €',
        observation: 'Fava reported a discrepancy on line 5 of the faulty test ledger even though the request succeeded.',
        action: 'Check line 5 against the supporting document. The HTTP status alone cannot confirm that the balance is correct.',
        reference: 'Fava · errors · HTTP 200 · bean-check 1',
      },
      {
        id: 'dokument', task: 'Compare the original document', value: '67 bytes',
        observation: 'The downloaded attachment matched the test file byte for byte.',
        action: 'If the contents differ, check the link to the original. The comparison does not assess whether the contents are correct.',
        reference: 'Fava · documents · SHA-256',
      },
      {
        id: 'journal', task: 'Identify transactions', value: '4 transactions',
        observation: 'The journal also listed three account openings, one document and two balance checks.',
        action: 'Count only transactions when comparing months. Review account openings separately.',
        reference: 'Fava · journal',
      },
      {
        id: 'aufwand', task: 'Reconcile expenses', value: '210.75 €',
        observation: 'Income totalled 1,200.00 €. Fava reported income as a negative amount.',
        action: 'Check the sign conventions in the income statement and trial balance before comparing figures.',
        reference: 'Fava · income_statement / trial_balance',
      },
      {
        id: 'konten', task: 'Check account totals', value: '0.00 €',
        observation: 'Assets of 989.25 € and expenses of 210.75 € balanced income of −1,200.00 €.',
        action: 'If the totals differ, open the accounts concerned and narrow the date range.',
        reference: 'Fava · trial_balance',
      },
    ],
  },
  {
    id: 'logger',
    platform: 'MENZ Logger',
    title: 'Trace incoming events',
    scope: 'A separate session sent test events directly to this private logging service. The test did not cover connections to DATEV or Mistral.',
    cases: [
      {
        id: 'speichern', task: 'Confirm receipt', value: '7 events',
        observation: 'All seven test events were still on record at the follow-up check.',
        action: 'Match the entry to the correct test company. It confirms only that the logger received the event.',
        reference: 'MENZ Logger · Nachprüfung',
      },
      {
        id: 'wiederholung', task: 'Avoid duplicate entries', value: '0 duplicates',
        observation: 'Four messages were sent again. All four requests succeeded without creating new entries.',
        action: 'If receipt is uncertain, check the existing entry first.',
        reference: 'MENZ Logger · 4 POST-Wiederholungen · HTTP 200',
      },
      {
        id: 'rollen', task: 'Keep approval separate', value: 'HTTP 403',
        observation: 'The service account that sent the events could neither read the entries nor grant approval.',
        action: 'An authorised person must decide. Sending an event does not grant approval.',
        reference: 'MENZ Logger · Rechteprüfung',
      },
    ],
  },
  {
    id: 'studio',
    platform: 'Mistral Studio',
    title: 'Check invoice alerts',
    scope: 'The tests used manual input in Studio Free. The plan did not include Managed Agents. There was no API connection or automated decision-making.',
    cases: [
      {
        id: 'felder', task: 'Extract invoice details', value: '6 fields',
        observation: 'In one manual test, Studio correctly extracted six fields from a fictional invoice.',
        action: 'Check the values against the original before entering them. One example cannot establish an overall accuracy rate.',
        reference: 'Studio Free · Einzeltest · Extraktion',
      },
      {
        id: 'rueckfrage', task: 'Assess a discrepancy', value: '1.00 €',
        observation: 'Studio spotted the difference and suggested a team review.',
        action: 'Recalculate the difference yourself. The suggestion did not trigger approval.',
        reference: 'Studio Free · Einzeltest · Prüfung',
      },
      {
        id: 'fehlalarm', task: 'Review alerts', value: '7 of 9',
        observation: 'In version 1.3, two harmless inputs triggered false alarms.',
        action: 'Check each alert against the document. In the first series of 17 runs, seven of eight final cases passed. The two series were assessed separately.',
        reference: 'Studio Free · Eingabetest 1.3',
      },
    ],
  },
];
