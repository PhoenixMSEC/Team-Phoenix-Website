// PHOENIX PUBLISH & SYNC CENTRE — Connected Accounts & Publishing Engine

export type IntegrationPlatformId = 'linkedin' | 'orcid' | 'scholar' | 'github' | 'institutional_portal';

export type IntegrationStatus = 
  | 'CONNECTED'
  | 'AWAITING_CREDENTIALS'
  | 'AWAITING_APPROVAL'
  | 'DISCONNECTED'
  | 'TOKEN_EXPIRED'
  | 'UNSUPPORTED';

export interface ConnectedAccountRecord {
  platformId: IntegrationPlatformId;
  name: string;
  iconName: string;
  accountIdentifier?: string;
  accountHandle?: string;
  connectedAt?: string;
  lastSyncedAt?: string;
  status: IntegrationStatus;
  statusLabel: string;
  statusDescription: string;
  scopesGranted: string[];
  supportedActions: string[];
  unsupportedActions: string[];
  honestApiNotes: string;
  authUrl?: string;
}

export type PublishRecordType = 
  | 'PROFILE_BIO' 
  | 'EXPERIENCE_APPOINTMENT' 
  | 'CAPSTONE_PROJECT' 
  | 'CREDENTIAL_CERTIFICATION' 
  | 'RESEARCH_PUBLICATION' 
  | 'TECHNICAL_SKILL';

export interface PublishDestinationOption {
  platformId: IntegrationPlatformId;
  platformName: string;
  eligible: boolean;
  ineligibilityReason?: string;
  supportsDirectPublish: boolean;
  actionType: 'API_POST' | 'GUIDED_DEEP_LINK' | 'MANUAL_PORTAL';
  proposedDraft: string;
  userEditedDraft?: string;
}

export interface PublishHistoryEntry {
  id: string; // e.g. "PUB-2026-001"
  timestamp: string;
  recordType: PublishRecordType;
  recordTitle: string;
  destinations: {
    platformId: IntegrationPlatformId;
    status: 'SUCCESS' | 'PARTIAL' | 'FAILED' | 'SKIPPED';
    statusMessage: string;
    publishedUrl?: string;
    idempotencyKey: string;
  }[];
  contentSnippet: string;
  canRetry: boolean;
}
