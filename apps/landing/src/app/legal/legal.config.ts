import type { LegalNotices } from './legal.types';

// HOLD. Each null needs an explicit decision, including "not applicable" where appropriate.
// Never put private evidence here. No runtime switch or default copy can enable publication.
export const pendingReview = {
  providerName: null,
  establishmentAddress: null,
  businessEmailAndDirectContact: null,
  legalFormRepresentationRegisterAndSupervision: null,
  applicableBusinessIdentifiers: null,
  controllerAndDpo: null,
  hostingLogsAndDeviceStorage: null,
  purposesLegalBasesAndInterests: null,
  recipientsContractsAndTransfers: null,
  retentionAndDeletion: null,
  rightsComplaintsAndAutomatedDecisions: null,
  ownerApproval: null,
  legalReviewDeAndEn: null,
} as const;

// Replaced only in the isolated local build. Approval needs a separate reviewed change.
export const legalNotices: LegalNotices | null = null;
