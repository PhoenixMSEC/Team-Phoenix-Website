export type RoleId =
  | 'FACULTY_COORDINATOR'
  | 'CHAIRPERSON'
  | 'EXECUTIVE_CHAIR'
  | 'VICE_CHAIRPERSON'
  | 'SECRETARY'
  | 'JOINT_SECRETARY'
  | 'TREASURER'
  | 'MEMBERSHIP_CHAIR'
  | 'PROGRAM_CHAIR'
  | 'RECEPTION_CHAIR'
  | 'PUBLICITY_CHAIR'
  | 'HEAD_OF_OPERATIONS'
  | 'HEAD_OF_FINANCE'
  | 'HEAD_OF_RESOURCE_MANAGEMENT'
  | 'HEAD_OF_HUMAN_CAPITAL'
  | 'HEAD_OF_EXTERNAL_RELATIONS'
  | 'HEAD_OF_TECHNICAL_AFFAIRS'
  | 'INTERNAL_MEMBER'
  | 'EXTERNAL_USER'
  | 'IT_ADMINISTRATOR';

export type ResourceDomain =
  | 'ORGANIZATION_ADMIN'
  | 'OFFICE_BEARERS'
  | 'MEMBERS'
  | 'PROJECTS'
  | 'FINANCES'
  | 'SPONSORSHIPS'
  | 'EVENTS'
  | 'GRIEVANCES'
  | 'DOCUMENTS'
  | 'INVENTORY'
  | 'AUDIT_LOGS';

export type PermissionAction =
  | 'view'
  | 'create'
  | 'edit'
  | 'submit'
  | 'review'
  | 'approve'
  | 'reject'
  | 'archive'
  | 'delete'
  | 'export'
  | 'manage_access';

export type UserStatus = 'ACTIVE' | 'SUSPENDED' | 'INVITED' | 'GRADUATED_ALUMNI';

export interface UserAccount {
  id: string; // e.g. "USR-001"
  memberId?: string; // Permanent Unique Member ID, e.g. "PHX-MEM-2026-0042"
  username?: string;
  email: string;
  fullName: string;
  rollNo?: string;
  department: string;
  academicYear?: string; // e.g. "Year 1", "Year 2", "Year 3", "Year 4"
  phone?: string;
  photoUrl: string;
  status: UserStatus;
  createdAt: string;
  lastLoginAt?: string;
  accountType?: 'INTERNAL_MEMBER' | 'EXTERNAL_PARTNER' | 'INSTITUTIONAL_STAFF';
  organizationName?: string; // For external partners & sponsors
  designation?: string; // For external partners
  division?: 'Aeris' | 'Velocis' | 'Ignis';
  subsystem?: string;
  bio?: string;
  isInstitutionalVerified: boolean;
  isProfileComplete?: boolean;
  passwordHash?: string;
  passwordSalt?: string;
  skills?: string[];
  toolsKnown?: string[];
  role?: string;
  cadTools?: string[];
  programmingLanguages?: string[];
  technicalSkills?: string[];
  linkedinUrl?: string;
  githubUrl?: string;
  portfolioUrl?: string;
  experiences?: import('./auth').CollegiateExperience[];
  projects?: import('./auth').CollegiateProject[];
  certifications?: import('./auth').CollegiateCertification[];
  technicalInterests?: string[];
  competitionInterests?: string[];
  contributionAreas?: string[];
  previousExperience?: string;
  // Centralized IT Admin & Dynamic Access Control
  enabledModules?: string[];
  disabledModules?: string[];
  customPermissions?: Partial<Record<string, PermissionAction[]>>;
  reportingSupervisorId?: string;
  subordinateUserIds?: string[];
  temporaryAccessGrants?: Array<{
    id: string;
    permission: string;
    grantedBy: string;
    grantedAt: string;
    expiresAt: string;
    reason: string;
  }>;
  activeSessions?: Array<{
    id: string;
    ipAddress?: string;
    userAgent?: string;
    loginTime: string;
    lastActive: string;
  }>;
}

export interface RoleDefinition {
  id: RoleId;
  order: number;
  title: string;
  alternateTitle?: string;
  category: 'Faculty Advisory' | 'Executive Council' | 'Secretariat' | 'Directorates' | 'Collegiate Members' | 'External Partners';
  charterRef: string;
  description: string;
  badgeColor: string;
  allowedActions: Partial<Record<ResourceDomain, PermissionAction[]>>;
}

export interface RoleAssignment {
  id: string; // e.g. "ASN-01"
  userId: string;
  roleId: RoleId;
  term: string; // e.g. "2026-2027"
  tenureStart: string;
  tenureEnd: string;
  appointedByUserId: string;
  appointmentRef: string;
  status: 'ACTIVE' | 'COMPLETED' | 'REVOKED';
  activatedAt: string;
}

export interface TenureRecord {
  id: string;
  roleId: RoleId;
  roleTitle: string;
  term: string;
  holderUserId: string;
  holderName: string;
  holderEmail: string;
  holderRollNo?: string;
  tenureStart: string;
  tenureEnd: string;
  status: 'ACTIVE' | 'COMPLETED' | 'REVOKED';
  appointedBy: string;
  appointmentRef: string;
  successorUserId?: string;
  successorName?: string;
  handoverNotes?: string;
  handoverCompletedAt?: string;
}

export interface ProjectUndertaking {
  id: string;
  division: 'Aeris' | 'Velocis' | 'Ignis';
  code: string;
  title: string;
  leadResearcher: string;
  teamMembers: string[];
  facultyMentor: string;
  pdrStatus: 'PENDING' | 'UNDER_REVIEW' | 'APPROVED' | 'REVISIONS_REQUESTED';
  cdrStatus: 'PENDING' | 'UNDER_REVIEW' | 'APPROVED' | 'REVISIONS_REQUESTED';
  safetyFactor: string;
  allocatedBudget: number;
  spentBudget: number;
  airfieldOrTrackClearance: boolean;
  status: 'DESIGN_PHASE' | 'SIMULATION_VALIDATED' | 'PHYSICAL_FABRICATION' | 'TRACK_TESTING' | 'COMPLETED';
  abstract: string;
  deliverables: string[];
}

export interface FinancialVoucher {
  id: string;
  voucherNumber: string;
  division: 'Aeris' | 'Velocis' | 'Ignis' | 'General';
  category: 'RAW_MATERIALS' | 'ELECTRONICS_MOTORS' | 'MACHINING_TOOLING' | 'COMPETITION_REGISTRATION' | 'TRAVEL_LOGISTICS';
  title: string;
  amount: number;
  requestedByUserId: string;
  requestedByName: string;
  requestedDate: string;
  status: 'DRAFT' | 'SUBMITTED_TO_TREASURER' | 'TREASURER_VERIFIED' | 'APPROVED_BY_FACULTY' | 'REJECTED' | 'DISBURSED';
  purpose: string;
  vendorName: string;
  quotationRef?: string;
  invoiceUrl?: string;
  facultyDecisionNotes?: string;
  disbursedDate?: string;
}

export interface GrievanceCaseRecord {
  id: string;
  caseRef: string;
  submittedByUserId: string;
  submittedByName: string;
  submittedByRollNo: string;
  category: 'ACADEMIC_CLASH' | 'FACILITY_MACHINE_TIME' | 'WELFARE_LOGISTICS' | 'INTERPERSONAL_MEDIATION' | 'SAFETY_CONCERN';
  subject: string;
  description: string;
  dateFiled: string;
  isConfidential: boolean;
  assignedReviewerRole: RoleId;
  status: 'FILED' | 'UNDER_REVIEW' | 'RESOLVED_BY_ADVISOR' | 'ESCALATED_TO_PRINCIPAL';
  advisorResolutionNotes?: string;
  resolvedAt?: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actorUserId: string;
  actorName: string;
  actorRole: RoleId;
  actionType: 'ROLE_ASSIGNED' | 'ROLE_TRANSFERRED' | 'ROLE_REVOKED' | 'BUDGET_APPROVED' | 'BUDGET_REJECTED' | 'PDR_CDR_APPROVED' | 'GRIEVANCE_RESOLVED' | 'LAB_PERMIT_GRANTED' | 'MEMBER_REGISTERED';
  resourceDomain: ResourceDomain;
  targetRef: string;
  description: string;
  ipAddress?: string;
}

export interface LaboratoryClearanceGate {
  code: string;
  name: string;
  category: string;
  is24x7Authorized: boolean;
  authorizedBy: string;
  safetyProtocol: string;
}

export type OrgHierarchyLevel = 0 | 1 | 2 | 3 | 4;

export type AppointmentType = 
  | 'PERMANENT_OFFICE_BEARER' 
  | 'FUNCTIONAL_COORDINATOR' 
  | 'PROJECT_LEAD' 
  | 'TEMPORARY_APPOINTMENT' 
  | 'EVENT_COORDINATOR' 
  | 'ACTING_APPOINTMENT' 
  | 'VOLUNTEER';

export interface OrgPosition {
  id: string; // e.g. "POS-FACULTY", "POS-CHAIR", "POS-SEC", "POS-JT-SEC", "POS-AERIS-LEAD"
  title: string;
  level: OrgHierarchyLevel;
  department: string;
  division?: 'Aeris' | 'Velocis' | 'Ignis' | 'General';
  reportsToPositionId: string | null; // Direct Supervisor Position ID
  functionalReportsToPositionId?: string | null; // Functional Supervisor Position ID
  assignedUserId: string | null;
  assignedUserName: string | null;
  assignedUserEmail: string | null;
  assignedUserRoll?: string | null;
  appointmentType: AppointmentType;
  tenureStart: string;
  tenureEnd: string;
  status: 'OCCUPIED' | 'VACANT' | 'PENDING_APPROVAL' | 'SUSPENDED';
  responsibilities: string[];
  decisionAuthority: string[];
  delegatedPermissions: string[];
  isOfficialOfficeBearer: boolean;
}

export interface MatrixRelationship {
  userId: string;
  userName: string;
  positionId: string;
  positionTitle: string;
  primarySupervisorPositionId: string;
  primarySupervisorName: string;
  primarySupervisorTitle: string;
  functionalSupervisorPositionId?: string;
  functionalSupervisorName?: string;
  functionalSupervisorTitle?: string;
  projectSupervisorPositionId?: string;
  projectSupervisorName?: string;
  projectSupervisorTitle?: string;
  escalationAuthorityPositionId: string;
  escalationAuthorityName: string;
}

export type TaskStatus = 
  | 'NOT_STARTED' 
  | 'ASSIGNED' 
  | 'ACKNOWLEDGED' 
  | 'IN_PROGRESS' 
  | 'AWAITING_REVIEW' 
  | 'REVISION_REQUIRED' 
  | 'APPROVED' 
  | 'COMPLETED' 
  | 'ON_HOLD' 
  | 'ESCALATED' 
  | 'CANCELLED';

export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface TaskSubItem {
  id: string;
  title: string;
  completed: boolean;
}

export interface DelegatedTask {
  id: string; // e.g. "TSK-1001"
  title: string;
  description: string;
  parentTaskId?: string;
  assignedByUserId: string;
  assignedByUserName: string;
  assignedByUserRole: string;
  assignedToUserId: string;
  assignedToUserName: string;
  assignedToUserRole: string;
  responsibleSupervisorId: string;
  responsibleSupervisorName: string;
  department: string;
  division?: 'Aeris' | 'Velocis' | 'Ignis' | 'General';
  relatedProjectOrEvent?: string;
  priority: TaskPriority;
  startDate: string;
  dueDate: string;
  status: TaskStatus;
  progressPercent: number;
  completionEvidence?: string;
  reviewComments?: string;
  subtasks?: TaskSubItem[];
  dependencies?: string[];
  createdAt: string;
  updatedAt: string;
}

export type ReportCategory = 
  | 'DAILY_OPERATIONAL' 
  | 'WEEKLY_PROGRESS' 
  | 'MONTHLY_PERFORMANCE' 
  | 'PROJECT_PROGRESS' 
  | 'EVENT_COMPLETION' 
  | 'FINANCIAL_REPORT' 
  | 'TECHNICAL_REVIEW' 
  | 'RESOURCE_UTILISATION' 
  | 'RISK_REPORT' 
  | 'HANDOVER_REPORT';

export interface ProgressReport {
  id: string; // e.g. "REP-501"
  reportCategory: ReportCategory;
  title: string;
  submittedByUserId: string;
  submittedByName: string;
  submittedByRole: string;
  subordinatePositionId: string;
  reviewerSupervisorId: string;
  reviewerSupervisorName: string;
  department: string;
  division?: 'Aeris' | 'Velocis' | 'Ignis' | 'General';
  dateSubmitted: string;
  keyAccomplishments: string[];
  challengesAndBlockers?: string[];
  nextMilestones: string[];
  status: 'SUBMITTED' | 'UNDER_REVIEW' | 'REVISION_REQUESTED' | 'APPROVED' | 'ESCALATED_TO_CHAIR' | 'ESCALATED_TO_FACULTY';
  supervisorComments?: string;
  reviewedAt?: string;
}

export interface OrganisationalIntervention {
  id: string;
  timestamp: string;
  initiatingAuthorityId: string;
  initiatingAuthorityName: string;
  actionType: 
    | 'REASSIGN_TASK' 
    | 'REQUEST_REPORT' 
    | 'ESCALATE_OVERDUE' 
    | 'SUSPEND_APPOINTMENT' 
    | 'CHANGE_REPORTING_LINE' 
    | 'ASSIGN_ACTING_SUPERVISOR' 
    | 'INITIATE_HANDOVER';
  targetPositionId?: string;
  targetUserId?: string;
  reason: string;
  affectedUsers: string[];
}

export interface AuthorityMatrixEntry {
  actionDomain: string;
  responsibleRole: string;
  reviewAuthority: string;
  approvalAuthority: string;
  vetoAuthority: string;
  separationOfDutiesRule: string;
}

export interface CouncilDirectiveEntry {
  id: string; // e.g. "DIR-2026-01"
  directiveNumber: number;
  text: string;
  issuedBy: string;
  issuedDate: string;
  priority: 'CRITICAL' | 'HIGH' | 'ROUTINE';
  targetDivision?: 'Aeris' | 'Velocis' | 'Ignis' | 'General';
  status: 'ACTIVE' | 'FULFILLED' | 'SUPERSEDED';
}

export interface SecretariatMinuteEntry {
  id: string; // e.g. "MOM-01"
  meetingRef: string;
  title: string;
  date: string;
  chairedBy: string;
  recordedBy: string;
  decisions: string[];
  attendeesCount: number;
}

export interface SecretariatCircularEntry {
  id: string; // e.g. "CIRC-01"
  circularNo: string;
  title: string;
  date: string;
  targetAudience: string;
  content: string;
  signedBy: string;
}

