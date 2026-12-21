// PHOENIX CONNECT: Integrated Email, LinkedIn Recognition & Financial Transaction Automation

export type EmailProviderType = 'GMAIL_WORKSPACE' | 'MICROSOFT_GRAPH' | 'INSTITUTIONAL_SMTP';

export type EmailConnectionStatus = 'CONNECTED' | 'DISCONNECTED' | 'EXPIRED' | 'SANDBOX_ACTIVE';

export interface EmailAccountConfig {
  userId: string;
  provider: EmailProviderType;
  connectedEmail: string;
  status: EmailConnectionStatus;
  scopes: string[];
  connectedAt: string;
  expiresAt: string;
  accessToken?: string;
  refreshToken?: string;
  isSandbox: boolean;
  rateLimitRemaining?: number;
}

export type EmailDomainContext = 
  | 'PROJECT' 
  | 'ORGANIZATION' 
  | 'FINANCE' 
  | 'GRIEVANCE' 
  | 'SPONSORSHIP' 
  | 'GENERAL';

export interface EmailAttachment {
  filename: string;
  size: string;
  mimeType: string;
  dataUrl?: string;
}

export interface OutgoingEmailRecord {
  id: string; // e.g. "MSG-2026-1001"
  senderUserId: string;
  fromEmail: string;
  fromName: string;
  to: string[];
  cc?: string[];
  bcc?: string[];
  subject: string;
  bodyText: string;
  bodyHtml?: string;
  attachments?: EmailAttachment[];
  relatedDomain: EmailDomainContext;
  relatedRefId?: string; // e.g. Project ID, Voucher ID, Grievance ID
  relatedRefTitle?: string;
  status: 'DRAFT' | 'QUEUED' | 'SENT' | 'DELIVERED' | 'FAILED';
  providerMessageId?: string;
  timestamp: string;
  deliveredAt?: string;
  isConfidentialGrievance?: boolean;
  errorDetails?: string;
  deliveryTelemetry?: {
    smtpResponseCode?: number;
    latencyMs?: number;
    tlsCipher?: string;
  };
}

// =========================================================================
// MODULE 2: LINKEDIN PROFESSIONAL RECOGNITION & DIGITAL CREDENTIALS
// =========================================================================

export type CredentialType = 
  | 'OFFICE_BEARER_APPOINTMENT'
  | 'DIVISION_LEADERSHIP'
  | 'PROJECT_LEADERSHIP'
  | 'PROJECT_CONTRIBUTION'
  | 'TECHNICAL_COMPLETION'
  | 'COMPETITION_PARTICIPATION'
  | 'COMPETITION_ACHIEVEMENT'
  | 'WORKSHOP_ORGANISATION'
  | 'TECHNICAL_TRAINING'
  | 'RESEARCH_PUBLICATION'
  | 'MENTORSHIP';

export type CredentialVerificationStatus = 
  | 'SUBMITTED' 
  | 'UNDER_DIVISION_REVIEW' 
  | 'TECH_AFFAIRS_VERIFIED' 
  | 'FACULTY_APPROVED' 
  | 'ISSUED' 
  | 'REVOKED';

export interface DigitalCredential {
  id: string; // e.g. "PHX-CERT-2026-001"
  recipientUserId: string;
  recipientName: string;
  recipientRollNo: string;
  recipientEmail: string;
  recipientPhotoUrl?: string;
  title: string;
  category: CredentialType;
  division?: 'Aeris' | 'Velocis' | 'Ignis' | 'General';
  projectName?: string;
  competitionName?: string;
  issueDate: string;
  expiryDate?: string;
  issuingAuthorityName: string;
  issuingAuthorityRole: string;
  verificationUrl: string;
  cryptographicSignature: string;
  status: CredentialVerificationStatus;
  skillsAcquired: string[];
  description: string;
  certificatePdfUrl?: string;
  reviewedByDivisionLead?: string;
  verifiedByTechAffairs?: string;
  approvedByFaculty?: string;
  revocationReason?: string;
  revokedAt?: string;
  linkedInShareCount?: number;
}

// =========================================================================
// MODULE 3: FINANCIAL TRANSACTION, PAYMENT GATEWAY & UNIFIED LEDGER
// =========================================================================

export type PaymentGatewayProvider = 
  | 'RAZORPAY' 
  | 'CASHFREE' 
  | 'DIRECT_UPI_QR' 
  | 'MANUAL_BANK_TRANSFER'
  | 'INSTITUTIONAL_CASH';

export type PaymentCategory = 
  | 'MEMBERSHIP_FEE'
  | 'EVENT_REGISTRATION'
  | 'WORKSHOP_REGISTRATION'
  | 'BOOTCAMP_REGISTRATION'
  | 'COMPETITION_CONTRIBUTION'
  | 'SPONSORSHIP_PAYMENT'
  | 'PROJECT_SPECIFIC_CONTRIBUTION'
  | 'COMPONENT_PURCHASE'
  | 'WORKSHOP_EXPENSE'
  | 'TRAVEL_LOGISTICS'
  | 'VENDOR_PAYMENT'
  | 'LAB_REIMBURSEMENT'
  | 'MATERIAL_PURCHASE'
  | 'TOOLING_HARDWARE'
  | 'COMPETITION_REGISTRATION'
  | 'ELECTRONICS_AVIONICS';

export type PaymentDirection = 'INCOME' | 'EXPENDITURE';

export type PaymentStatus = 
  | 'INITIATED' 
  | 'PENDING_WEBHOOK' 
  | 'PAID_CONFIRMED' 
  | 'FAILED' 
  | 'REFUNDED' 
  | 'RECONCILED_MANUAL';

export interface PaymentRequest {
  id: string; // e.g. "PHX-PAY-2026-101"
  orderId: string; // Provider order ID e.g. "order_Rz98Xy7..."
  userId: string;
  payerName: string;
  payerEmail: string;
  payerPhone?: string;
  amountGross: number; // in INR
  gatewayFee: number;
  amountNet: number;
  currency: 'INR';
  category: PaymentCategory;
  direction: PaymentDirection;
  division?: 'Aeris' | 'Velocis' | 'Ignis' | 'General';
  projectOrEvent?: string;
  paymentMethod: 'UPI' | 'NETBANKING' | 'CARD' | 'BANK_NEFT_RTGS' | 'CASH' | 'CHEQUE';
  status: PaymentStatus;
  dueDate?: string;
  createdAt: string;
  paidAt?: string;
  providerPaymentId?: string; // e.g. "pay_N4k29..." or UTR
  providerSignature?: string;
  webhookIdProcessed?: string;
  receiptNumber: string;
  reconciledBy?: string;
  reconciliationNotes?: string;
  supportingDocumentUrl?: string;
}

export interface UnifiedLedgerEntry {
  id: string; // e.g. "LED-2026-0042"
  date: string;
  direction: PaymentDirection;
  amountGross: number;
  gatewayFee: number;
  amountNet: number;
  currency: 'INR';
  category: PaymentCategory;
  counterpartyName: string;
  counterpartyEmail?: string;
  division: 'Aeris' | 'Velocis' | 'Ignis' | 'General';
  projectOrEvent?: string;
  paymentMethod: string;
  providerReferenceId: string; // UTR or rzp payment ID
  paymentRequestId?: string;
  voucherId?: string;
  approvalStatus: 'VERIFIED_AND_SETTLED' | 'PENDING_AUDIT' | 'REVERSED';
  reconciliationStatus: 'AUTOMATICALLY_MATCHED' | 'MANUALLY_RECONCILED' | 'EXCEPTION_FLAGGED';
  receiptUrl?: string;
  createdBy: string;
  verifiedBy: string;
  auditTrailNotes: string;
}

// =========================================================================
// MODULE 4: UNIFIED INTEGRATION CENTRE (PHOENIX CONNECT)
// =========================================================================

export type ServiceIntegrationState = 
  | 'NOT_CONFIGURED'
  | 'CONFIGURATION_REQUIRED'
  | 'AWAITING_AUTHORISATION'
  | 'SANDBOX_CONNECTED'
  | 'PRODUCTION_CONNECTED'
  | 'CONNECTION_ERROR'
  | 'DISABLED';

export interface ConnectServiceStatus {
  id: string; // e.g. "SRV-GMAIL", "SRV-LINKEDIN", "SRV-RAZORPAY", "SRV-PAYOUT"
  name: string;
  category: 'EMAIL' | 'PROFESSIONAL' | 'PAYMENT' | 'PAYOUT';
  provider: string;
  state: ServiceIntegrationState;
  environment: 'SANDBOX_TEST' | 'PRODUCTION_LIVE';
  configuredAccountId?: string;
  webhookEndpoint?: string;
  webhookSecretSet?: boolean;
  lastVerifiedAt?: string;
  lastError?: string;
  permissionsGranted: string[];
  docsUrl: string;
}
