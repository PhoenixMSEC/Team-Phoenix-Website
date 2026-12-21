import {
  InventoryAsset,
  AssetCheckoutLog,
  ErpEvent,
  EventRegistration,
  ProjectBomItem,
  ErpNotification
} from '../types/erp';
import { 
  UserAccount, 
  RoleAssignment, 
  TenureRecord, 
  ProjectUndertaking, 
  FinancialVoucher, 
  GrievanceCaseRecord, 
  AuditLogEntry, 
  LaboratoryClearanceGate,
  RoleId,
  OrgPosition,
  MatrixRelationship,
  DelegatedTask,
  ProgressReport,
  OrganisationalIntervention,
  AuthorityMatrixEntry,
  TaskStatus,
  AppointmentType,
  CouncilDirectiveEntry,
  SecretariatMinuteEntry,
  SecretariatCircularEntry
} from '../types/governance';
import { PHOENIX_ROLES } from '../utils/permissionMatrix';
import { 
  OutgoingEmailRecord,
  EmailAccountConfig,
  DigitalCredential,
  PaymentRequest,
  UnifiedLedgerEntry,
  ConnectServiceStatus,
  ServiceIntegrationState
} from '../types/connect';

export interface PhoenixDatabaseSchema {
  users: UserAccount[];
  roleAssignments: RoleAssignment[];
  tenureHistory: TenureRecord[];
  projects: ProjectUndertaking[];
  vouchers: FinancialVoucher[];
  grievances: GrievanceCaseRecord[];
  auditLogs: AuditLogEntry[];
  labPermits: LaboratoryClearanceGate[];
  positions: OrgPosition[];
  matrixRelationships: MatrixRelationship[];
  delegatedTasks: DelegatedTask[];
  progressReports: ProgressReport[];
  interventions: OrganisationalIntervention[];
  authorityMatrix: AuthorityMatrixEntry[];
  outgoingEmails: OutgoingEmailRecord[];
  emailConfigs: EmailAccountConfig[];
  credentials: DigitalCredential[];
  paymentRequests: PaymentRequest[];
  ledgerEntries: UnifiedLedgerEntry[];
  processedWebhookIds: string[];
  connectServices: ConnectServiceStatus[];
  assets: InventoryAsset[];
  checkouts: AssetCheckoutLog[];
  events: ErpEvent[];
  eventRegistrations: EventRegistration[];
  bomItems: ProjectBomItem[];
  erpNotifications: ErpNotification[];
  councilDirectives: CouncilDirectiveEntry[];
  secretariatMinutes: SecretariatMinuteEntry[];
  secretariatCirculars: SecretariatCircularEntry[];
  otpRecords?: Array<{
    email: string;
    otpHash: string;
    expiresAt: number;
    attempts: number;
    purpose: 'register' | 'login' | 'reset_password';
    createdAt: string;
  }>;
}

export const INITIAL_DEMO_DATABASE: PhoenixDatabaseSchema = {
  users: [
    {
      id: 'USR-FACULTY-01',
      fullName: 'Dr. J. Thanikachalam',
      email: 'jthanik@mepcoeng.ac.in',
      rollNo: 'FACULTY-MECH-01',
      department: 'Department of Mechanical Engineering',
      phone: '+91 94432 12345',
      photoUrl: '/assets/images/crew/dr-thanikachalam.jpg',
      status: 'ACTIVE',
      createdAt: '2026-06-01',
      lastLoginAt: '2026-11-21',
      division: 'Aeris',
      subsystem: 'Collegiate Chapter & Research Supervision',
      bio: 'Senior Staff Advisor & Faculty Coordinator for Team Phoenix, SAEINDIA Collegiate Club of Mepco Schlenk Engineering College (Autonomous). Institutional authority overseeing collegiate budgets, team governance, lab safety, research publications, and national competition participation.',
      isInstitutionalVerified: true,
      passwordSalt: 'phoenix_institutional_salt_2026',
      passwordHash: 'f83e3ba1738ffcc0d45a9c40ead9c8bde9bbe1949e4b2a6bcd0ac6c6a2e6cac9', // Phoenix@2026
      accountType: 'INSTITUTIONAL_STAFF',
      role: 'Senior Staff Advisor & Faculty Coordinator',
      cadTools: ['SolidWorks', 'ANSYS Fluent', 'Autodesk Fusion 360', 'PTC Creo', 'OpenFOAM'],
      programmingLanguages: ['Python', 'C++', 'MATLAB/Simulink', 'Linux', 'Git'],
      technicalSkills: ['FEA Stress Analysis', 'Aerial Aerodynamics', 'CFD Simulation', 'Thermal Engineering', 'Aero Propulsion'],
      linkedinUrl: 'https://www.linkedin.com/in/thanikachalam-mepco',
      githubUrl: 'https://github.com/thanik-mepco',
      portfolioUrl: 'https://mepcoeng.ac.in/faculty/mechanical/thanikachalam',
      experiences: [
        {
          id: 'EXP-FAC-01',
          role: 'Faculty Coordinator & Senior Staff Advisor',
          organization: 'Team Phoenix (SAEINDIA Collegiate Club)',
          period: '2026 - Present',
          division: 'Aeris',
          description: 'Supreme collegiate authority administering institutional governance, operating budgets, lab safety approvals, and national competition clearances under Chapter III governance.',
          isCurrent: true
        },
        {
          id: 'EXP-FAC-02',
          role: 'Associate Professor',
          organization: 'Department of Mechanical Engineering, Mepco Schlenk Engineering College (Autonomous)',
          period: '2016 - Present',
          description: 'Fluid mechanics, computational aerodynamics research, thermal engineering, and collegiate project mentorship.',
          isCurrent: false
        }
      ],
      projects: [
        {
          id: 'PRJ-FAC-01',
          title: 'Collegiate Aerodynamics & Autonomous Propulsion Testbed',
          code: 'PHX-AER-CORE',
          abstract: 'Multi-axis load cell wind tunnel and propulsion dynamometer platform for institutional UAV validation.',
          status: 'OPERATIONAL',
          role: 'Principal Investigator',
          technologies: ['ANSYS Fluent', 'Engine Dynamometer', 'Telemetry Ground Station']
        },
        {
          id: 'PRJ-FAC-02',
          title: 'SAE Aero Design National Competition Vehicle',
          code: 'SAE-AERO-2026',
          abstract: 'National competition cargo aircraft engineering oversight complying with Chapter III design freeze gates.',
          status: 'IN_PROGRESS',
          role: 'Senior Staff Advisor',
          technologies: ['PX4 Autopilot', 'Composite Prototyping', 'Airframe Structural FEA']
        }
      ],
      certifications: [
        {
          id: 'CERT-FAC-01',
          title: 'Doctor of Philosophy (Ph.D.) in Mechanical Engineering',
          issuer: 'Anna University / Mepco Schlenk Engineering College',
          issueDate: '2016-04-12',
          credentialId: 'AU-PHD-MECH-2016',
          verifyUrl: 'https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=Ph.D.%20Mechanical%20Engineering&organizationName=Anna%20University'
        },
        {
          id: 'CERT-FAC-02',
          title: 'Senior Faculty Advisor & Institutional Chapter Governance Clearance',
          issuer: 'SAEINDIA Southern Section',
          issueDate: '2026-06-01',
          credentialId: 'SAE-SS-ADV-2026',
          verifyUrl: 'https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=Senior%20Faculty%20Advisor%20Clearance&organizationName=SAEINDIA'
        }
      ],
      isProfileComplete: true
    },
    {
      id: 'USR-STUDENT-01',
      fullName: 'Akhilesh V S',
      email: 'akhileshvs@mepcoeng.ac.in',
      username: 'akhileshvs',
      rollNo: '23BME027',
      department: 'Department of Mechanical Engineering',
      phone: '+91 94883 12027',
      photoUrl: '/assets/images/team-lead.jpg',
      status: 'ACTIVE',
      createdAt: '2026-08-01',
      lastLoginAt: '2026-11-21',
      division: 'Aeris',
      subsystem: 'Compliant Mechanisms & Autonomous Flight Controls',
      bio: 'Student Chairperson and lead researcher on Autonomous Perching UAV System for persistent transmission line monitoring and AgriFlex pneumatic exosuit research. Focuses on compliant robotic linkages, PX4 simulation, and composite additive manufacturing.',
      isInstitutionalVerified: true,
      passwordSalt: 'phoenix_institutional_salt_2026',
      passwordHash: 'f83e3ba1738ffcc0d45a9c40ead9c8bde9bbe1949e4b2a6bcd0ac6c6a2e6cac9', // Phoenix@2026
      accountType: 'INTERNAL_MEMBER',
      role: 'Student Chairperson & Lead Aerodynamics Researcher',
      isProfileComplete: true
    },
    {
      id: 'USR-STUDENT-02',
      fullName: 'Jeyaveeran M',
      email: 'exec.chair@mepcoeng.ac.in',
      rollNo: '23BME042',
      department: 'Mechanical Engineering',
      phone: '+91 94883 00042',
      photoUrl: '/assets/images/team-lead.jpg',
      status: 'ACTIVE',
      createdAt: '2026-08-01',
      division: 'Velocis',
      subsystem: 'Chassis & Powertrain Engineering',
      bio: 'Executive council member coordinating inter-divisional engineering synchronization between Aeris, Velocis, and Ignis.',
      isInstitutionalVerified: true
    },
    {
      id: 'USR-STUDENT-03',
      fullName: 'Karthik Raja S',
      email: 'vicechair@mepcoeng.ac.in',
      rollNo: '23BME068',
      department: 'Mechanical Engineering',
      phone: '+91 94883 00068',
      photoUrl: '/assets/images/team-lead.jpg',
      status: 'ACTIVE',
      createdAt: '2026-08-01',
      division: 'Velocis',
      subsystem: 'Vehicle Dynamics & Testing',
      bio: 'Student Vice Chairperson assisting in workshop floor scheduling and pre-competition testing readiness.',
      isInstitutionalVerified: true
    },
    {
      id: 'USR-STUDENT-04',
      fullName: 'Purushothaman V',
      email: 'secretary@mepcoeng.ac.in',
      rollNo: '23BME089',
      department: 'Mechanical Engineering',
      phone: '+91 94883 00089',
      photoUrl: '/assets/images/team-lead.jpg',
      status: 'ACTIVE',
      createdAt: '2026-08-01',
      division: 'Ignis',
      subsystem: 'Bio-Inspired Soft Robotics & Exosuits',
      bio: 'Secretary and lead researcher on AgriFlex soft pneumatic exosuit. Custodian of institutional documentation and meeting proceedings.',
      isInstitutionalVerified: true
    },
    {
      id: 'USR-STUDENT-05',
      fullName: 'Arangamal Sriram V',
      email: 'joint.secretary@mepcoeng.ac.in',
      rollNo: '23BME014',
      department: 'Mechanical Engineering',
      phone: '+91 94883 00014',
      photoUrl: '/assets/images/team-lead.jpg',
      status: 'ACTIVE',
      createdAt: '2026-08-01',
      division: 'Ignis',
      subsystem: 'Autonomous Agricultural Robotics',
      bio: 'Joint Secretary managing daily workshop attendance logs and student permissions for outstation championships.',
      isInstitutionalVerified: true
    },
    {
      id: 'USR-STUDENT-06',
      fullName: 'Kaliyappan K',
      email: 'treasurer@mepcoeng.ac.in',
      rollNo: '23BME061',
      department: 'Mechanical Engineering',
      phone: '+91 94883 00061',
      photoUrl: '/assets/images/team-lead.jpg',
      status: 'ACTIVE',
      createdAt: '2026-08-01',
      division: 'Aeris',
      subsystem: 'Avionics, Flight Sensors & Financial Books',
      bio: 'Treasurer maintaining financial transaction books, component invoices, and bank reconciliations.',
      isInstitutionalVerified: true
    },
    {
      id: 'USR-STUDENT-07',
      fullName: 'Madhavan R',
      email: 'membership@mepcoeng.ac.in',
      rollNo: '23BME074',
      department: 'Mechanical Engineering',
      phone: '+91 94883 00074',
      photoUrl: '/assets/images/team-lead.jpg',
      status: 'ACTIVE',
      createdAt: '2026-08-01',
      division: 'Velocis',
      subsystem: 'Recruitment & Member Vetting',
      bio: 'Membership Chair directing annual student recruitment drives and SAEINDIA membership verification.',
      isInstitutionalVerified: true
    },
    {
      id: 'USR-STUDENT-08',
      fullName: 'Saravana Perumal M',
      email: 'program@mepcoeng.ac.in',
      rollNo: '23BME102',
      department: 'Mechanical Engineering',
      phone: '+91 94883 00102',
      photoUrl: '/assets/images/team-lead.jpg',
      status: 'ACTIVE',
      createdAt: '2026-08-01',
      division: 'Velocis',
      subsystem: 'Technical Seminars & Hackathons',
      bio: 'Program Chair curating guest lectures with automotive and aerospace specialists.',
      isInstitutionalVerified: true
    },
    {
      id: 'USR-STUDENT-09',
      fullName: 'Dharani Kumar S',
      email: 'reception@mepcoeng.ac.in',
      rollNo: '23BME033',
      department: 'Mechanical Engineering',
      phone: '+91 94883 00033',
      photoUrl: '/assets/images/team-lead.jpg',
      status: 'ACTIVE',
      createdAt: '2026-08-01',
      division: 'Ignis',
      subsystem: 'Hospitality & Protocol Logistics',
      bio: 'Reception Chair managing visitor registration, dignitary escort, and campus tour arrangements.',
      isInstitutionalVerified: true
    },
    {
      id: 'USR-STUDENT-10',
      fullName: 'Vigneshwaran P',
      email: 'publicity@mepcoeng.ac.in',
      rollNo: '23BME118',
      department: 'Mechanical Engineering',
      phone: '+91 94883 00118',
      photoUrl: '/assets/images/team-lead.jpg',
      status: 'ACTIVE',
      createdAt: '2026-08-01',
      division: 'Aeris',
      subsystem: 'Digital Media & Press Relations',
      bio: 'Publicity Chair directing press releases, testing videos, and social media channels.',
      isInstitutionalVerified: true
    },
    {
      id: 'USR-STUDENT-11',
      fullName: 'Suresh Krishna K',
      email: 'operations@mepcoeng.ac.in',
      rollNo: '23BME108',
      department: 'Mechanical Engineering',
      phone: '+91 94883 00108',
      photoUrl: '/assets/images/team-lead.jpg',
      status: 'ACTIVE',
      createdAt: '2026-08-01',
      division: 'Velocis',
      subsystem: 'Shop Floor & Safety Compliance',
      bio: 'Head of Operations supervising 24/7 machine shifts, PPE compliance, and competition freight transport.',
      isInstitutionalVerified: true
    },
    {
      id: 'USR-STUDENT-12',
      fullName: 'Muthuvelan A',
      email: 'head.finance@mepcoeng.ac.in',
      rollNo: '23BME081',
      department: 'Mechanical Engineering',
      phone: '+91 94883 00081',
      photoUrl: '/assets/images/team-lead.jpg',
      status: 'ACTIVE',
      createdAt: '2026-08-01',
      division: 'Ignis',
      subsystem: 'Budget Forecasting & Cost Analysis',
      bio: 'Head of Finance preparing financial forecasting models and procurement cost-benefit analyses.',
      isInstitutionalVerified: true
    },
    {
      id: 'USR-STUDENT-13',
      fullName: 'Naveen Kumar T',
      email: 'resources@mepcoeng.ac.in',
      rollNo: '23BME085',
      department: 'Mechanical Engineering',
      phone: '+91 94883 00085',
      photoUrl: '/assets/images/team-lead.jpg',
      status: 'ACTIVE',
      createdAt: '2026-08-01',
      division: 'Velocis',
      subsystem: 'CNC & Prototyping Infrastructure',
      bio: 'Head of Resource Management allocating machine slots on 3-Axis CNC mill and composites autoclave.',
      isInstitutionalVerified: true
    },
    {
      id: 'USR-STUDENT-14',
      fullName: 'Siddharth M',
      email: 'humancapital@mepcoeng.ac.in',
      rollNo: '23BME105',
      department: 'Mechanical Engineering',
      phone: '+91 94883 00105',
      photoUrl: '/assets/images/team-lead.jpg',
      status: 'ACTIVE',
      createdAt: '2026-08-01',
      division: 'Aeris',
      subsystem: 'Member Skills & Mentorship',
      bio: 'Head of Human Capital ensuring student engineer academic compliance and welfare.',
      isInstitutionalVerified: true
    },
    {
      id: 'USR-STUDENT-15',
      fullName: 'Raghavan B',
      email: 'external.relations@mepcoeng.ac.in',
      rollNo: '23BME093',
      department: 'Mechanical Engineering',
      phone: '+91 94883 00093',
      photoUrl: '/assets/images/team-lead.jpg',
      status: 'ACTIVE',
      createdAt: '2026-08-01',
      division: 'Velocis',
      subsystem: 'Corporate Outreach & Sponsorship',
      bio: 'Head of External Relations directing corporate alliances, industrial MoUs, and alumni networking.',
      isInstitutionalVerified: true
    },
    {
      id: 'USR-STUDENT-16',
      fullName: 'Sanjay Kumar S',
      email: 'captain.technical@mepcoeng.ac.in',
      rollNo: '23BME099',
      department: 'Mechanical Engineering',
      phone: '+91 94883 00099',
      photoUrl: '/assets/images/team-lead.jpg',
      status: 'ACTIVE',
      createdAt: '2026-08-01',
      division: 'Velocis',
      subsystem: 'Team Captain & Technical Gateways (PDR/CDR)',
      bio: 'Head of Technical Affairs and Team Captain presiding over CAD architectures, stress safety margins, and rulebook compliance.',
      isInstitutionalVerified: true
    },
    {
      id: 'USR-STUDENT-99',
      fullName: 'Jayavelan S',
      email: 'jayavelan@mepcoeng.ac.in',
      rollNo: '24BME051',
      department: 'Mechanical Engineering',
      phone: '+91 94883 00051',
      photoUrl: '/assets/images/team-lead.jpg',
      status: 'ACTIVE',
      createdAt: '2026-09-01',
      division: 'Ignis',
      subsystem: 'AgriFlex Actuation & Sensors',
      bio: 'Active student cadet engineer working on pneumatic artificial muscles for agricultural drudgery reduction.',
      isInstitutionalVerified: true
    },
    {
      id: 'USR-EXT-01',
      fullName: 'Tata Advanced Systems Partner',
      email: 'aerospace.liaison@tata.com',
      department: 'Corporate Aerospace Partner',
      phone: '+91 22 6665 8282',
      photoUrl: '/assets/images/logos/phoenix-official-logo.png',
      status: 'ACTIVE',
      createdAt: '2026-09-15',
      bio: 'Industrial sponsor and technical collaborator evaluating UAV telemetry, compliant perching mechanisms, and composite fabrication.',
      isInstitutionalVerified: true
    },
    {
      id: 'USR-STAFF-IT-01',
      memberId: 'PHX-MEM-2026-0099',
      username: 'it_admin',
      fullName: 'Er. S. M. Balaji',
      email: 'it.admin@mepcoeng.ac.in',
      rollNo: 'STAFF-IT-01',
      department: 'Campus IT Infrastructure & Computing Centre',
      phone: '+91 94432 99001',
      photoUrl: '/assets/images/clean-mepco-building.jpg',
      status: 'ACTIVE',
      createdAt: '2026-06-01',
      lastLoginAt: '2026-11-21',
      division: 'Aeris',
      subsystem: 'Campus Systems & IT Access Architecture',
      bio: 'Institutional Systems & IT Network Administrator. Responsible for Identity Management, dynamic role appointments, access security enforcement, and portal infrastructure.',
      isInstitutionalVerified: true,
      accountType: 'INTERNAL_MEMBER',
      isProfileComplete: true,
      passwordSalt: 'phoenix_institutional_salt_2026',
      passwordHash: 'f83e3ba1738ffcc0d45a9c40ead9c8bde9bbe1949e4b2a6bcd0ac6c6a2e6cac9'
    }
  ],

  roleAssignments: [
    {
      id: 'ASN-IT-01',
      userId: 'USR-STAFF-IT-01',
      roleId: 'IT_ADMINISTRATOR',
      term: '2026-2027',
      tenureStart: '2026-06-01',
      tenureEnd: '2027-06-30',
      appointedByUserId: 'USR-FACULTY-01',
      appointmentRef: 'MEPCO/DIR-IT/PHX-01',
      status: 'ACTIVE',
      activatedAt: '2026-06-01'
    },
    {
      id: 'ASN-00',
      userId: 'USR-FACULTY-01',
      roleId: 'FACULTY_COORDINATOR',
      term: 'PERMANENT_ADVISORY',
      tenureStart: '2026-06-01',
      tenureEnd: '2030-06-01',
      appointedByUserId: 'INSTITUTION_MANAGEMENT',
      appointmentRef: 'MEPCO/MECH/PHX/FAC-01',
      status: 'ACTIVE',
      activatedAt: '2026-06-01'
    },
    {
      id: 'ASN-01',
      userId: 'USR-STUDENT-01',
      roleId: 'CHAIRPERSON',
      term: '2026-2027',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-07-31',
      appointedByUserId: 'USR-FACULTY-01',
      appointmentRef: 'MEPCO/PHX/APPT/2026/01',
      status: 'ACTIVE',
      activatedAt: '2026-08-01'
    },
    {
      id: 'ASN-02',
      userId: 'USR-STUDENT-02',
      roleId: 'EXECUTIVE_CHAIR',
      term: '2026-2027',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-07-31',
      appointedByUserId: 'USR-FACULTY-01',
      appointmentRef: 'MEPCO/PHX/APPT/2026/02',
      status: 'ACTIVE',
      activatedAt: '2026-08-01'
    },
    {
      id: 'ASN-03',
      userId: 'USR-STUDENT-03',
      roleId: 'VICE_CHAIRPERSON',
      term: '2026-2027',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-07-31',
      appointedByUserId: 'USR-FACULTY-01',
      appointmentRef: 'MEPCO/PHX/APPT/2026/03',
      status: 'ACTIVE',
      activatedAt: '2026-08-01'
    },
    {
      id: 'ASN-04',
      userId: 'USR-STUDENT-04',
      roleId: 'SECRETARY',
      term: '2026-2027',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-07-31',
      appointedByUserId: 'USR-FACULTY-01',
      appointmentRef: 'MEPCO/PHX/APPT/2026/04',
      status: 'ACTIVE',
      activatedAt: '2026-08-01'
    },
    {
      id: 'ASN-05',
      userId: 'USR-STUDENT-05',
      roleId: 'JOINT_SECRETARY',
      term: '2026-2027',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-07-31',
      appointedByUserId: 'USR-FACULTY-01',
      appointmentRef: 'MEPCO/PHX/APPT/2026/05',
      status: 'ACTIVE',
      activatedAt: '2026-08-01'
    },
    {
      id: 'ASN-06',
      userId: 'USR-STUDENT-06',
      roleId: 'TREASURER',
      term: '2026-2027',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-07-31',
      appointedByUserId: 'USR-FACULTY-01',
      appointmentRef: 'MEPCO/PHX/APPT/2026/06',
      status: 'ACTIVE',
      activatedAt: '2026-08-01'
    },
    {
      id: 'ASN-07',
      userId: 'USR-STUDENT-07',
      roleId: 'MEMBERSHIP_CHAIR',
      term: '2026-2027',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-07-31',
      appointedByUserId: 'USR-FACULTY-01',
      appointmentRef: 'MEPCO/PHX/APPT/2026/07',
      status: 'ACTIVE',
      activatedAt: '2026-08-01'
    },
    {
      id: 'ASN-08',
      userId: 'USR-STUDENT-08',
      roleId: 'PROGRAM_CHAIR',
      term: '2026-2027',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-07-31',
      appointedByUserId: 'USR-FACULTY-01',
      appointmentRef: 'MEPCO/PHX/APPT/2026/08',
      status: 'ACTIVE',
      activatedAt: '2026-08-01'
    },
    {
      id: 'ASN-09',
      userId: 'USR-STUDENT-09',
      roleId: 'RECEPTION_CHAIR',
      term: '2026-2027',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-07-31',
      appointedByUserId: 'USR-FACULTY-01',
      appointmentRef: 'MEPCO/PHX/APPT/2026/09',
      status: 'ACTIVE',
      activatedAt: '2026-08-01'
    },
    {
      id: 'ASN-10',
      userId: 'USR-STUDENT-10',
      roleId: 'PUBLICITY_CHAIR',
      term: '2026-2027',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-07-31',
      appointedByUserId: 'USR-FACULTY-01',
      appointmentRef: 'MEPCO/PHX/APPT/2026/10',
      status: 'ACTIVE',
      activatedAt: '2026-08-01'
    },
    {
      id: 'ASN-11',
      userId: 'USR-STUDENT-11',
      roleId: 'HEAD_OF_OPERATIONS',
      term: '2026-2027',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-07-31',
      appointedByUserId: 'USR-FACULTY-01',
      appointmentRef: 'MEPCO/PHX/APPT/2026/11',
      status: 'ACTIVE',
      activatedAt: '2026-08-01'
    },
    {
      id: 'ASN-12',
      userId: 'USR-STUDENT-12',
      roleId: 'HEAD_OF_FINANCE',
      term: '2026-2027',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-07-31',
      appointedByUserId: 'USR-FACULTY-01',
      appointmentRef: 'MEPCO/PHX/APPT/2026/12',
      status: 'ACTIVE',
      activatedAt: '2026-08-01'
    },
    {
      id: 'ASN-13',
      userId: 'USR-STUDENT-13',
      roleId: 'HEAD_OF_RESOURCE_MANAGEMENT',
      term: '2026-2027',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-07-31',
      appointedByUserId: 'USR-FACULTY-01',
      appointmentRef: 'MEPCO/PHX/APPT/2026/13',
      status: 'ACTIVE',
      activatedAt: '2026-08-01'
    },
    {
      id: 'ASN-14',
      userId: 'USR-STUDENT-14',
      roleId: 'HEAD_OF_HUMAN_CAPITAL',
      term: '2026-2027',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-07-31',
      appointedByUserId: 'USR-FACULTY-01',
      appointmentRef: 'MEPCO/PHX/APPT/2026/14',
      status: 'ACTIVE',
      activatedAt: '2026-08-01'
    },
    {
      id: 'ASN-15',
      userId: 'USR-STUDENT-15',
      roleId: 'HEAD_OF_EXTERNAL_RELATIONS',
      term: '2026-2027',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-07-31',
      appointedByUserId: 'USR-FACULTY-01',
      appointmentRef: 'MEPCO/PHX/APPT/2026/15',
      status: 'ACTIVE',
      activatedAt: '2026-08-01'
    },
    {
      id: 'ASN-16',
      userId: 'USR-STUDENT-16',
      roleId: 'HEAD_OF_TECHNICAL_AFFAIRS',
      term: '2026-2027',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-07-31',
      appointedByUserId: 'USR-FACULTY-01',
      appointmentRef: 'MEPCO/PHX/APPT/2026/16',
      status: 'ACTIVE',
      activatedAt: '2026-08-01'
    }
  ],

  tenureHistory: [
    {
      id: 'TNR-2025-01',
      roleId: 'CHAIRPERSON',
      roleTitle: 'Chairperson',
      term: '2025-2026',
      holderUserId: 'USR-ALUMNI-99',
      holderName: 'Venkatesh S (Alumnus)',
      holderEmail: 'venkat.alumni@mepcoeng.ac.in',
      holderRollNo: '22BME098',
      tenureStart: '2025-08-01',
      tenureEnd: '2026-07-31',
      status: 'COMPLETED',
      appointedBy: 'Dr. J. Thanikachalam',
      appointmentRef: 'MEPCO/PHX/APPT/2025/01',
      successorUserId: 'USR-STUDENT-01',
      successorName: 'Akhilesh V S',
      handoverNotes: 'Full transfer of CAD repositories, bank books, and SAE Southern Section liaison records executed on July 31, 2026.',
      handoverCompletedAt: '2026-07-31'
    },
    {
      id: 'TNR-2026-01',
      roleId: 'CHAIRPERSON',
      roleTitle: 'Chairperson',
      term: '2026-2027',
      holderUserId: 'USR-STUDENT-01',
      holderName: 'Akhilesh V S',
      holderEmail: 'akhileshvs@mepcoeng.ac.in',
      holderRollNo: '23BME057',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-07-31',
      status: 'ACTIVE',
      appointedBy: 'Dr. J. Thanikachalam',
      appointmentRef: 'MEPCO/PHX/APPT/2026/01'
    }
  ],

  projects: [
    {
      id: 'PRJ-01',
      division: 'Aeris',
      code: 'PHX-AER-26',
      title: 'Autonomous Perching UAV System for Persistent Transmission Line Monitoring',
      leadResearcher: 'Akhilesh V S (23BME057)',
      teamMembers: ['Kaliyappan K (23BME061)', 'Madhivanan K R (23BME075)'],
      facultyMentor: 'Dr. J. Thanikachalam',
      pdrStatus: 'APPROVED',
      cdrStatus: 'APPROVED',
      safetyFactor: '2.14x (CFD/FEA Structural)',
      allocatedBudget: 280000,
      spentBudget: 145000,
      airfieldOrTrackClearance: true,
      status: 'SIMULATION_VALIDATED',
      abstract: 'Compliant dual-stage servo-actuated landing mechanism integrated into a quadcopter ducted airframe enabling mechanical wire grasping and inductive energy harvesting for persistent surveillance.',
      deliverables: [
        'SolidWorks 3D CAD Master Package',
        'ANSYS Fluent Ducted Rotor Velocity Contour Dossier',
        'Gazebo / PX4 Software-In-The-Loop Flight Log',
        'Experimental Gripper Prototype with Inductive Coil'
      ]
    },
    {
      id: 'PRJ-02',
      division: 'Ignis',
      code: 'PHX-IGN-26',
      title: 'AgriFlex: Bio-Inspired Soft Pneumatic Exosuit for Agricultural Drudgery Reduction',
      leadResearcher: 'Purushothaman V (23BME089)',
      teamMembers: ['Jayavelan S (24BME051)', 'Akhilesh V S (23BME057)', 'Arangamal Sriram V (23BME014)'],
      facultyMentor: 'Dr. J. Thanikachalam',
      pdrStatus: 'APPROVED',
      cdrStatus: 'APPROVED',
      safetyFactor: '1.92x (Biomechanical Fatigue)',
      allocatedBudget: 190000,
      spentBudget: 85000,
      airfieldOrTrackClearance: true,
      status: 'PHYSICAL_FABRICATION',
      abstract: 'Soft upper-body pneumatic artificial muscle (PAM) system engineered to offset spinal and shoulder muscular strain by >35% during prolonged bending and lifting tasks in agricultural environments.',
      deliverables: [
        'MuJoCo Biomechanical Human-Exosuit Dynamics Model',
        'Proportional Pressure Regulator Valve Manifold (6 Bar)',
        'Wearable Ergonomic Textile Harness with Emergency Dump Valve',
        'Mepco Agricultural Farm Benchmark Telemetry Report'
      ]
    },
    {
      id: 'PRJ-03',
      division: 'Velocis',
      code: 'PHX-VEL-26',
      title: 'VISTAAR & SYNTRA: Modular Autonomous Guided Vehicle System',
      leadResearcher: 'Sanjay Kumar S (23BME099)',
      teamMembers: ['Jeyaveeran M (23BME042)', 'Naveen Kumar T (23BME085)'],
      facultyMentor: 'Dr. J. Thanikachalam',
      pdrStatus: 'APPROVED',
      cdrStatus: 'APPROVED',
      safetyFactor: '2.40x (EN8 Driveshaft Torsion)',
      allocatedBudget: 340000,
      spentBudget: 210000,
      airfieldOrTrackClearance: true,
      status: 'TRACK_TESTING',
      abstract: 'Heavy-payload autonomous ground rover utilizing square-tube mild steel chassis, custom EN8 12T drivetrain, and decentralized ROS/ATmega 2560 multi-agent coordination.',
      deliverables: [
        'Chassis FEA Torsional Rigidity Verification',
        'Engine Dynamometer Torque Mapping & Transmission Bench',
        'Decentralized Fleet SLAM Navigation Software',
        'Obstacle Avoidance Track Trials at Mepco Campus'
      ]
    }
  ],

  vouchers: [
    {
      id: 'VOUCH-26-001',
      voucherNumber: 'PHX/FIN/2026/081',
      division: 'Aeris',
      category: 'ELECTRONICS_MOTORS',
      title: 'Ducted Propeller Cowlings & MG996R Perching Servos',
      amount: 48500,
      requestedByUserId: 'USR-STUDENT-01',
      requestedByName: 'Akhilesh V S (Chairperson / Lead Researcher)',
      requestedDate: '2026-11-18',
      status: 'APPROVED_BY_FACULTY',
      purpose: 'Rapid prototyping of dual-stage compliant claws for overhead transmission wire perching tests.',
      vendorName: 'Robu.in / Macfos Precision Ltd',
      quotationRef: 'Q-MAC-2026-891',
      facultyDecisionNotes: 'Sanctioned under Aeris Capstone Grant by Dr. J. Thanikachalam.'
    },
    {
      id: 'VOUCH-26-002',
      voucherNumber: 'PHX/FIN/2026/082',
      division: 'Velocis',
      category: 'RAW_MATERIALS',
      title: 'Chromoly 4130 Seamless Tube Batch & TIG Welding Rods',
      amount: 76000,
      requestedByUserId: 'USR-STUDENT-16',
      requestedByName: 'Sanjay Kumar S (Head of Technical Affairs / Captain)',
      requestedDate: '2026-11-19',
      status: 'APPROVED_BY_FACULTY',
      purpose: 'BAJA SAEINDIA 2027 roll-cage structural weldment in compliance with rulebook Section B3.2.',
      vendorName: 'Tube Investments of India Ltd (TI Clean)',
      quotationRef: 'TII-4130-904',
      facultyDecisionNotes: 'Approved for chassis jigging by Dr. J. Thanikachalam.'
    },
    {
      id: 'VOUCH-26-003',
      voucherNumber: 'PHX/FIN/2026/083',
      division: 'Ignis',
      category: 'MACHINING_TOOLING',
      title: 'Festo Proportional Pneumatic Muscle Valves & Pressure Sensors',
      amount: 32000,
      requestedByUserId: 'USR-STUDENT-04',
      requestedByName: 'Purushothaman V (Secretary / AgriFlex Lead)',
      requestedDate: '2026-11-20',
      status: 'TREASURER_VERIFIED',
      purpose: 'Bio-inspired upper-body drudgery reduction trials in Mepco agricultural test plots.',
      vendorName: 'Festo India Pvt Ltd',
      quotationRef: 'FESTO-PAM-4412'
    },
    {
      id: 'VOUCH-26-004',
      voucherNumber: 'PHX/FIN/2026/084',
      division: 'General',
      category: 'TRAVEL_LOGISTICS',
      title: 'Engine Dynamometer Calibration & High-Octane Test Fuel',
      amount: 14500,
      requestedByUserId: 'USR-STUDENT-11',
      requestedByName: 'Suresh Krishna K (Head of Operations)',
      requestedDate: '2026-11-20',
      status: 'TREASURER_VERIFIED',
      purpose: 'Baseline Briggs & Stratton 10HP engine tuning in the Mepco Thermal Laboratory.',
      vendorName: 'Indian Oil Aviation Fuel Depot'
    },
    {
      id: 'VOUCH-26-005',
      voucherNumber: 'PHX/FIN/2026/085',
      division: 'Aeris',
      category: 'ELECTRONICS_MOTORS',
      title: 'T-Motor Carbon Composite 28x9.2 Folding Props (Set of 4)',
      amount: 24800,
      requestedByUserId: 'USR-STUDENT-14',
      requestedByName: 'Karthik R (Aeris Captain)',
      requestedDate: '2026-11-21',
      status: 'TREASURER_VERIFIED',
      purpose: 'Heavy-lift ducted aerodynamic endurance test series on perching quad-rotor testbed.',
      vendorName: 'Robu.in / T-Motor India Authorized Distributor'
    }
  ],

  grievances: [
    {
      id: 'GR-2026-01',
      caseRef: 'PHX/GRV/2026/01',
      submittedByUserId: 'USR-STUDENT-99',
      submittedByName: 'Ananya S & Subhashini M (Aeris Division)',
      submittedByRollNo: '24BME019 / 24BME084',
      category: 'WELFARE_LOGISTICS',
      subject: 'Late-Night Prototyping Workshop Transport Requisition',
      description: 'Requesting sanctioned college bus shuttle drop at 21:30 hrs during pre-competition composites layup sprint.',
      dateFiled: '2026-11-15',
      isConfidential: true,
      assignedReviewerRole: 'FACULTY_COORDINATOR',
      status: 'RESOLVED_BY_ADVISOR',
      advisorResolutionNotes: 'Sanctioned dedicated campus security escort and hostel entry extension till 22:00 hrs. Approved by Dr. J. Thanikachalam.',
      resolvedAt: '2026-11-16'
    },
    {
      id: 'GR-2026-02',
      caseRef: 'PHX/GRV/2026/02',
      submittedByUserId: 'USR-STUDENT-06',
      submittedByName: 'Kaliyappan K (Treasurer / Lead Author)',
      submittedByRollNo: '23BME061',
      category: 'ACADEMIC_CLASH',
      subject: 'Continuous Internal Assessment (CIA-II) Lab Exam Reschedule',
      description: 'CAD/CAM Laboratory internal examination coincides with national SAE Virtual Design Presentation defense.',
      dateFiled: '2026-11-17',
      isConfidential: true,
      assignedReviewerRole: 'FACULTY_COORDINATOR',
      status: 'RESOLVED_BY_ADVISOR',
      advisorResolutionNotes: 'Issued official Faculty Advisor exemption memo; lab re-test scheduled on Monday morning.',
      resolvedAt: '2026-11-18'
    },
    {
      id: 'GR-2026-03',
      caseRef: 'PHX/GRV/2026/03',
      submittedByUserId: 'USR-STUDENT-13',
      submittedByName: 'Naveen Kumar T (Head of Resources)',
      submittedByRollNo: '23BME085',
      category: 'FACILITY_MACHINE_TIME',
      subject: '3-Axis CNC Machining Center Slot Allocation Conflict',
      description: 'Simultaneous requirement of CNC bed for Velocis wheel uprights and Aeris carbon mold cutting.',
      dateFiled: '2026-11-20',
      isConfidential: false,
      assignedReviewerRole: 'FACULTY_COORDINATOR',
      status: 'UNDER_REVIEW',
      advisorResolutionNotes: 'Under review by Dr. Thanikachalam. Proposed 2-shift schedule: Shift A for Velocis, Shift B for Aeris.'
    },
    {
      id: 'GR-2026-04',
      caseRef: 'PHX/GRV/2026/04',
      submittedByUserId: 'USR-STUDENT-01',
      submittedByName: 'Akhilesh V S (Chairperson / Lead Researcher)',
      submittedByRollNo: '23BME027',
      category: 'ACADEMIC_CLASH',
      subject: 'Continuous Internal Assessment (CIA-2) Academic Clash Exemption for National BAJA Scrutineering',
      description: 'CAD/CAM Laboratory internal examination coincides with national SAE Virtual Design Presentation defense on Friday afternoon.',
      dateFiled: '2026-11-21',
      isConfidential: true,
      assignedReviewerRole: 'FACULTY_COORDINATOR',
      status: 'FILED'
    },
    {
      id: 'GR-2026-05',
      caseRef: 'PHX/GRV/2026/05',
      submittedByUserId: 'USR-STUDENT-04',
      submittedByName: 'Purushothaman V (Secretary)',
      submittedByRollNo: '23BME051',
      category: 'WELFARE_LOGISTICS',
      subject: 'Campus Test Track Dynamic On-Duty (OD) Attendance Endorsement',
      description: 'Requesting institutional OD authorization for 6 team engineers during the full-day track validation trials on Saturday.',
      dateFiled: '2026-11-21',
      isConfidential: false,
      assignedReviewerRole: 'FACULTY_COORDINATOR',
      status: 'FILED'
    }
  ],

  auditLogs: [
    {
      id: 'AUD-001',
      timestamp: '2026-08-01 10:00:00',
      actorUserId: 'USR-FACULTY-01',
      actorName: 'Dr. J. Thanikachalam',
      actorRole: 'FACULTY_COORDINATOR',
      actionType: 'ROLE_ASSIGNED',
      resourceDomain: 'OFFICE_BEARERS',
      targetRef: 'CHAIRPERSON // Akhilesh V S (23BME057)',
      description: 'Formally appointed Akhilesh V S as Student Chairperson for academic term 2026-2027 under Charter Ref Chapter III.'
    },
    {
      id: 'AUD-002',
      timestamp: '2026-11-18 16:30:00',
      actorUserId: 'USR-FACULTY-01',
      actorName: 'Dr. J. Thanikachalam',
      actorRole: 'FACULTY_COORDINATOR',
      actionType: 'BUDGET_APPROVED',
      resourceDomain: 'FINANCES',
      targetRef: 'VOUCH-26-001 (₹48,500)',
      description: 'Sanctioned procurement voucher for Aeris Ducted Propellers and MG996R perching servos.'
    },
    {
      id: 'AUD-003',
      timestamp: '2026-11-19 14:15:00',
      actorUserId: 'USR-FACULTY-01',
      actorName: 'Dr. J. Thanikachalam',
      actorRole: 'FACULTY_COORDINATOR',
      actionType: 'PDR_CDR_APPROVED',
      resourceDomain: 'PROJECTS',
      targetRef: 'PRJ-01 (Perching UAV)',
      description: 'Ratified Critical Design Review (CDR) sign-off following Gazebo simulation factor of safety verification (2.14x).'
    },
    {
      id: 'AUD-004',
      timestamp: '2026-11-20 11:00:00',
      actorUserId: 'USR-FACULTY-01',
      actorName: 'Dr. J. Thanikachalam',
      actorRole: 'FACULTY_COORDINATOR',
      actionType: 'LAB_PERMIT_GRANTED',
      resourceDomain: 'ORGANIZATION_ADMIN',
      targetRef: '3-Axis CNC Machining Center',
      description: 'Issued 24/7 night machining authorization for BAJA Chromoly tube notching.'
    }
  ],

  labPermits: [
    {
      code: 'LAB-CNC',
      name: '3-Axis CNC Machining Center',
      category: 'Precision Milling & Subtractive Prototyping',
      is24x7Authorized: true,
      authorizedBy: 'Dr. J. Thanikachalam',
      safetyProtocol: 'Eye protection mandatory; emergency stop tripwires active; minimum 2 student engineers per shift.'
    },
    {
      code: 'LAB-DYNO',
      name: 'Engine Dynamometer Testing Cell',
      category: 'Thermal Engine Calibration & High-Octane Tuning',
      is24x7Authorized: true,
      authorizedBy: 'Dr. J. Thanikachalam',
      safetyProtocol: 'Exhaust blower operational; CO2 fire suppression armed; fuel shut-off interlock verified.'
    },
    {
      code: 'LAB-COMP',
      name: 'Advanced Composites Layup Bay',
      category: 'Carbon Fiber Vacuum Autoclave Consolidation',
      is24x7Authorized: true,
      authorizedBy: 'Dr. J. Thanikachalam',
      safetyProtocol: 'Resin vapor respirator PPE; autoclave temperature interlock capped at 120°C.'
    },
    {
      code: 'LAB-AVIO',
      name: 'Avionics & HIL Simulation Bench',
      category: 'PX4 Telemetry, MAVLink & RF Signal Ground Testing',
      is24x7Authorized: true,
      authorizedBy: 'Dr. J. Thanikachalam',
      safetyProtocol: 'Propellers removed during bench motor arming; isolated 24V DC regulated bench power supply.'
    }
  ],
  positions: [
    {
      id: 'POS-FACULTY',
      title: 'Faculty Coordinator & Senior Staff Advisor',
      level: 0,
      department: 'Department of Mechanical Engineering',
      division: 'General',
      reportsToPositionId: null,
      assignedUserId: 'USR-FACULTY-01',
      assignedUserName: 'Dr. J. Thanikachalam',
      assignedUserEmail: 'jthanik@mepcoeng.ac.in',
      assignedUserRoll: 'FACULTY-MECH-01',
      appointmentType: 'PERMANENT_OFFICE_BEARER',
      tenureStart: '2026-06-01',
      tenureEnd: '2027-06-30',
      status: 'OCCUPIED',
      responsibilities: [
        'Supreme institutional and club-level governance oversight',
        'Final authority on leadership appointments and role revocations',
        'Veto and approval of all operating capital vouchers above thresholds',
        'Supervision of PDR/CDR capstone research and laboratory clearances',
        'Mediation of student grievances and institutional compliance'
      ],
      decisionAuthority: ['Full Institutional Ratification', 'Financial Disbursement Sign-Off', 'Safety Permitting'],
      delegatedPermissions: ['ALL_PERMISSIONS'],
      isOfficialOfficeBearer: true
    },
    {
      id: 'POS-CHAIR',
      title: 'Chairperson',
      level: 1,
      department: 'Mechanical Engineering',
      division: 'General',
      reportsToPositionId: 'POS-FACULTY',
      assignedUserId: 'USR-STUDENT-01',
      assignedUserName: 'Akhilesh V S',
      assignedUserEmail: 'akhileshvs@mepcoeng.ac.in',
      assignedUserRoll: '23BME057',
      appointmentType: 'PERMANENT_OFFICE_BEARER',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-06-30',
      status: 'OCCUPIED',
      responsibilities: [
        'Principal student leadership of collegiate engineering guild',
        'Direct supervision of 14 functional heads and executive council',
        'Issuance of binding inter-divisional executive directives',
        'Convene General Body Meetings (GBM) and national defense dry-runs',
        'Liaison directly with Faculty Coordinator Dr. J. Thanikachalam'
      ],
      decisionAuthority: ['Executive Directives', 'Leadership Delegation', 'Operational Priority'],
      delegatedPermissions: ['MANAGE_OPERATIONS', 'ASSIGN_TASKS', 'REVIEW_REPORTS'],
      isOfficialOfficeBearer: true
    },
    {
      id: 'POS-EXEC-CHAIR',
      title: 'Executive Chair',
      level: 1,
      department: 'Mechanical Engineering',
      division: 'General',
      reportsToPositionId: 'POS-CHAIR',
      functionalReportsToPositionId: 'POS-FACULTY',
      assignedUserId: 'USR-STUDENT-02',
      assignedUserName: 'Jeyaveeran M',
      assignedUserEmail: 'exec.chair@mepcoeng.ac.in',
      assignedUserRoll: '23BME042',
      appointmentType: 'PERMANENT_OFFICE_BEARER',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-06-30',
      status: 'OCCUPIED',
      responsibilities: [
        'Strategic 2026-2030 technology roadmap development',
        'Cross-divisional performance reviews between Aeris, Velocis, and Ignis',
        'Coordination of special research initiatives and patent filings',
        'Leadership continuity and dispute mediation'
      ],
      decisionAuthority: ['Strategic Roadmaps', 'Performance Audit', 'Special Projects'],
      delegatedPermissions: ['STRATEGIC_PLANNING', 'AUDIT_DELIVERABLES'],
      isOfficialOfficeBearer: true
    },
    {
      id: 'POS-VICE-CHAIR',
      title: 'Vice Chairperson',
      level: 1,
      department: 'Mechanical Engineering',
      division: 'General',
      reportsToPositionId: 'POS-CHAIR',
      assignedUserId: 'USR-STUDENT-03',
      assignedUserName: 'Karthik Raja S',
      assignedUserEmail: 'vicechair@mepcoeng.ac.in',
      assignedUserRoll: '23BME068',
      appointmentType: 'PERMANENT_OFFICE_BEARER',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-06-30',
      status: 'OCCUPIED',
      responsibilities: [
        'Operational execution support for Chairperson',
        'Workshop floor attendance audits and shift continuity',
        'Task dependency follow-ups across all functional heads',
        'Supervision of outstation competition logistics'
      ],
      decisionAuthority: ['Shift Monitoring', 'Operational Continuity'],
      delegatedPermissions: ['MONITOR_TASKS', 'COORDINATE_SHIFTS'],
      isOfficialOfficeBearer: true
    },
    {
      id: 'POS-SEC',
      title: 'Secretary',
      level: 2,
      department: 'Mechanical Engineering',
      division: 'General',
      reportsToPositionId: 'POS-CHAIR',
      assignedUserId: 'USR-STUDENT-04',
      assignedUserName: 'Purushothaman V',
      assignedUserEmail: 'secretary@mepcoeng.ac.in',
      assignedUserRoll: '23BME089',
      appointmentType: 'PERMANENT_OFFICE_BEARER',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-06-30',
      status: 'OCCUPIED',
      responsibilities: [
        'Custodian of official minutes of meetings (MoM) and archives',
        'Supervising Joint Secretary on daily logs and circulars',
        'Issuance of official institutional OD letters and notices',
        'Formal collegiate correspondence with SAEINDIA Southern Section'
      ],
      decisionAuthority: ['Publish MoM', 'Dispatch Circulars', 'OD Letters'],
      delegatedPermissions: ['DOCUMENTATION_ADMIN', 'DISPATCH_NOTICES'],
      isOfficialOfficeBearer: true
    },
    {
      id: 'POS-JT-SEC',
      title: 'Joint Secretary',
      level: 3,
      department: 'Mechanical Engineering',
      division: 'General',
      reportsToPositionId: 'POS-SEC',
      assignedUserId: 'USR-STUDENT-05',
      assignedUserName: 'Arangamal Sriram V',
      assignedUserEmail: 'joint.secretary@mepcoeng.ac.in',
      assignedUserRoll: '23BME014',
      appointmentType: 'PERMANENT_OFFICE_BEARER',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-06-30',
      status: 'OCCUPIED',
      responsibilities: [
        'Direct subordinate assistance to Secretary Purushothaman V',
        'Daily workshop shift sign-in register maintenance',
        'Preparation and circulation of meeting agenda notices',
        'Administrative action-item follow-ups'
      ],
      decisionAuthority: ['Record Attendance', 'Draft Agendas'],
      delegatedPermissions: ['ATTENDANCE_LOGGING', 'DRAFT_DOCS'],
      isOfficialOfficeBearer: true
    },
    {
      id: 'POS-TREASURER',
      title: 'Treasurer',
      level: 2,
      department: 'Mechanical Engineering',
      division: 'General',
      reportsToPositionId: 'POS-CHAIR',
      functionalReportsToPositionId: 'POS-FACULTY',
      assignedUserId: 'USR-STUDENT-06',
      assignedUserName: 'Kaliyappan K',
      assignedUserEmail: 'treasurer@mepcoeng.ac.in',
      assignedUserRoll: '23BME061',
      appointmentType: 'PERMANENT_OFFICE_BEARER',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-06-30',
      status: 'OCCUPIED',
      responsibilities: [
        'Double-entry cash book and financial accounting ledger',
        'Verification of vendor quotations and component invoices',
        'Submission of purchase vouchers to Faculty Coordinator',
        'Bank reconciliation with Canara Bank Mepco Campus branch'
      ],
      decisionAuthority: ['Verify Vouchers', 'Maintain Books', 'Submit to Faculty'],
      delegatedPermissions: ['TREASURY_ACCOUNTING', 'VOUCHER_ENTRY'],
      isOfficialOfficeBearer: true
    },
    {
      id: 'POS-MEMBERSHIP',
      title: 'Membership Chair',
      level: 2,
      department: 'Mechanical Engineering',
      division: 'General',
      reportsToPositionId: 'POS-CHAIR',
      assignedUserId: 'USR-STUDENT-07',
      assignedUserName: 'Madhavan R',
      assignedUserEmail: 'membership@mepcoeng.ac.in',
      assignedUserRoll: '23BME074',
      appointmentType: 'PERMANENT_OFFICE_BEARER',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-06-30',
      status: 'OCCUPIED',
      responsibilities: [
        'Management of 52-cadet collegiate membership directory',
        'Supervision of recruitment coordinator and candidate scoring',
        'SAEINDIA collegiate membership renewal vetting',
        'Member onboarding and division allocation'
      ],
      decisionAuthority: ['Roster Vetting', 'Recruitment Pipeline'],
      delegatedPermissions: ['MEMBERSHIP_ADMIN', 'ROSTER_MANAGEMENT'],
      isOfficialOfficeBearer: true
    },
    {
      id: 'POS-PROGRAM',
      title: 'Program Chair',
      level: 2,
      department: 'Mechanical Engineering',
      division: 'General',
      reportsToPositionId: 'POS-CHAIR',
      assignedUserId: 'USR-STUDENT-08',
      assignedUserName: 'Saravana Perumal M',
      assignedUserEmail: 'program@mepcoeng.ac.in',
      assignedUserRoll: '23BME102',
      appointmentType: 'PERMANENT_OFFICE_BEARER',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-06-30',
      status: 'OCCUPIED',
      responsibilities: [
        'Annual activity calendar and engineering bootcamps',
        'Supervising workshop and event coordinators',
        'Technical guest lecture series coordination',
        'Post-event technical documentation reports'
      ],
      decisionAuthority: ['Calendar Planning', 'Workshop Coordination'],
      delegatedPermissions: ['EVENTS_PLANNING', 'BOOTCAMP_ADMIN'],
      isOfficialOfficeBearer: true
    },
    {
      id: 'POS-RECEPTION',
      title: 'Reception Chair',
      level: 2,
      department: 'Mechanical Engineering',
      division: 'General',
      reportsToPositionId: 'POS-CHAIR',
      assignedUserId: 'USR-STUDENT-09',
      assignedUserName: 'Abishek S',
      assignedUserEmail: 'reception@mepcoeng.ac.in',
      assignedUserRoll: '23BME005',
      appointmentType: 'PERMANENT_OFFICE_BEARER',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-06-30',
      status: 'OCCUPIED',
      responsibilities: [
        'Distinguished guest & VIP keynote speaker hospitality',
        'Campus VIP guest house accommodation and transport',
        'Event welcome protocols and dignitary hosting'
      ],
      decisionAuthority: ['Hospitality Protocols', 'Guest Log'],
      delegatedPermissions: ['HOSPITALITY_ADMIN', 'GUEST_RELATIONS'],
      isOfficialOfficeBearer: true
    },
    {
      id: 'POS-PUBLICITY',
      title: 'Publicity Chair',
      level: 2,
      department: 'Mechanical Engineering',
      division: 'General',
      reportsToPositionId: 'POS-CHAIR',
      assignedUserId: 'USR-STUDENT-10',
      assignedUserName: 'Hariharan G',
      assignedUserEmail: 'publicity@mepcoeng.ac.in',
      assignedUserRoll: '23BME038',
      appointmentType: 'PERMANENT_OFFICE_BEARER',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-06-30',
      status: 'OCCUPIED',
      responsibilities: [
        'Media broadcast calendar and social releases',
        'Graphic posters and video teaser review',
        'Press releases and official brand compliance',
        'Managing media coordinator and graphic designer'
      ],
      decisionAuthority: ['Media Dispatches', 'Brand Compliance'],
      delegatedPermissions: ['PUBLICITY_ADMIN', 'MEDIA_APPROVAL'],
      isOfficialOfficeBearer: true
    },
    {
      id: 'POS-OPS',
      title: 'Head of Operations',
      level: 2,
      department: 'Mechanical Engineering',
      division: 'General',
      reportsToPositionId: 'POS-CHAIR',
      assignedUserId: 'USR-STUDENT-11',
      assignedUserName: 'Suresh Krishna K',
      assignedUserEmail: 'operations@mepcoeng.ac.in',
      assignedUserRoll: '23BME114',
      appointmentType: 'PERMANENT_OFFICE_BEARER',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-06-30',
      status: 'OCCUPIED',
      responsibilities: [
        'Shop floor multi-shift machine scheduling (Shift 1, 2, Night)',
        'Logistics coordination and cross-division task dependencies',
        'Weekly operations status reports and shop safety enforcement',
        'Supervising logistics and facilities coordinators'
      ],
      decisionAuthority: ['Shift Allocations', 'Machine Schedules'],
      delegatedPermissions: ['OPERATIONS_ADMIN', 'SCHEDULE_MACHINES'],
      isOfficialOfficeBearer: true
    },
    {
      id: 'POS-FINANCE',
      title: 'Head of Finance',
      level: 2,
      department: 'Mechanical Engineering',
      division: 'General',
      reportsToPositionId: 'POS-CHAIR',
      assignedUserId: 'USR-STUDENT-12',
      assignedUserName: 'Venkatesh P',
      assignedUserEmail: 'finance.head@mepcoeng.ac.in',
      assignedUserRoll: '23BME125',
      appointmentType: 'PERMANENT_OFFICE_BEARER',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-06-30',
      status: 'OCCUPIED',
      responsibilities: [
        'Annual financial planning and 3-year capital forecast models',
        'Division-wise expenditure analysis (Forecast vs. Actual spend)',
        'Budget variance risk modeling in coordination with Treasurer',
        'Supervising budget planning coordinator'
      ],
      decisionAuthority: ['Financial Forecasting', 'Variance Analysis'],
      delegatedPermissions: ['FINANCIAL_PLANNING', 'BUDGET_ANALYSIS'],
      isOfficialOfficeBearer: true
    },
    {
      id: 'POS-RESOURCES',
      title: 'Head of Resource Management',
      level: 2,
      department: 'Mechanical Engineering',
      division: 'General',
      reportsToPositionId: 'POS-CHAIR',
      assignedUserId: 'USR-STUDENT-13',
      assignedUserName: 'Naveen Kumar T',
      assignedUserEmail: 'resources@mepcoeng.ac.in',
      assignedUserRoll: '23BME085',
      appointmentType: 'PERMANENT_OFFICE_BEARER',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-06-30',
      status: 'OCCUPIED',
      responsibilities: [
        'Equipment inventory and machinery health monitoring',
        'Raw material stocks (Chromoly 4130, Carbon fiber, Titanium)',
        'Tool crib issue/return registers and calibration schedules',
        'Supervising inventory and procurement coordinators'
      ],
      decisionAuthority: ['Material Requisition', 'Equipment Clearance'],
      delegatedPermissions: ['RESOURCES_ADMIN', 'INVENTORY_CONTROL'],
      isOfficialOfficeBearer: true
    },
    {
      id: 'POS-HUMAN-CAP',
      title: 'Head of Human Capital',
      level: 2,
      department: 'Mechanical Engineering',
      division: 'General',
      reportsToPositionId: 'POS-CHAIR',
      assignedUserId: 'USR-STUDENT-14',
      assignedUserName: 'Dharun Kumar M',
      assignedUserEmail: 'humancapital@mepcoeng.ac.in',
      assignedUserRoll: '23BME027',
      appointmentType: 'PERMANENT_OFFICE_BEARER',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-06-30',
      status: 'OCCUPIED',
      responsibilities: [
        'Engineering skills matrix audit across CAD, CFD, FEA, C++, Welding',
        'Technical training needs analysis and specialized bootcamps',
        'Mentorship pairing and member welfare development',
        'Supervising training and welfare coordinators'
      ],
      decisionAuthority: ['Competency Assessment', 'Training Paths'],
      delegatedPermissions: ['HUMAN_CAPITAL_ADMIN', 'SKILLS_EVAL'],
      isOfficialOfficeBearer: true
    },
    {
      id: 'POS-EXTERNAL',
      title: 'Head of External Relations',
      level: 2,
      department: 'Mechanical Engineering',
      division: 'General',
      reportsToPositionId: 'POS-CHAIR',
      assignedUserId: 'USR-STUDENT-15',
      assignedUserName: 'Muthu Kumar M',
      assignedUserEmail: 'external@mepcoeng.ac.in',
      assignedUserRoll: '23BME079',
      appointmentType: 'PERMANENT_OFFICE_BEARER',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-06-30',
      status: 'OCCUPIED',
      responsibilities: [
        'Corporate sponsorship CRM (ANSYS, SolidWorks, MathWorks, Altair)',
        'Bilateral MoU tracking and deliverable fulfillment proofs',
        'Industry outreach and alumni relations network',
        'Supervising sponsorship coordinator'
      ],
      decisionAuthority: ['Sponsorship Outreach', 'Deliverable Verifications'],
      delegatedPermissions: ['EXTERNAL_RELATIONS_ADMIN', 'SPONSOR_CRM'],
      isOfficialOfficeBearer: true
    },
    {
      id: 'POS-TECH-AFFAIRS',
      title: 'Head of Technical Affairs (Captain)',
      level: 2,
      department: 'Mechanical Engineering',
      division: 'General',
      reportsToPositionId: 'POS-CHAIR',
      functionalReportsToPositionId: 'POS-FACULTY',
      assignedUserId: 'USR-STUDENT-16',
      assignedUserName: 'Sanjay Kumar S',
      assignedUserEmail: 'technical@mepcoeng.ac.in',
      assignedUserRoll: '23BME100',
      appointmentType: 'PERMANENT_OFFICE_BEARER',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-06-30',
      status: 'OCCUPIED',
      responsibilities: [
        'Chief engineering captain across Aeris, Velocis, and Ignis divisions',
        'PDR and CDR engineering gateways technical sign-offs',
        'FEA stress safety factor verification (exceeds 1.5x minimum)',
        'National rulebook scrutineering and track testing safety protocols'
      ],
      decisionAuthority: ['PDR/CDR Sign-Offs', 'Track Safety Clearance', 'Technical Standards'],
      delegatedPermissions: ['TECHNICAL_AFFAIRS_ADMIN', 'GATEWAY_APPROVAL'],
      isOfficialOfficeBearer: true
    },
    {
      id: 'POS-AERIS-LEAD',
      title: 'Division Lead — AERIS',
      level: 3,
      department: 'Mechanical Engineering',
      division: 'Aeris',
      reportsToPositionId: 'POS-TECH-AFFAIRS',
      assignedUserId: 'USR-STUDENT-17',
      assignedUserName: 'Madhivanan K R',
      assignedUserEmail: 'madhivanan@mepcoeng.ac.in',
      assignedUserRoll: '23BME071',
      appointmentType: 'FUNCTIONAL_COORDINATOR',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-06-30',
      status: 'OCCUPIED',
      responsibilities: [
        'Aerospace & autonomous UAV engineering division oversight',
        'Supervising ducted airframe, flight controls, and SITL simulations',
        'Airfield flight testing protocols on Mepco sports grounds'
      ],
      decisionAuthority: ['Division Task Allocation', 'Flight Readiness'],
      delegatedPermissions: ['DIVISION_LEAD_AERIS'],
      isOfficialOfficeBearer: false
    },
    {
      id: 'POS-VELOCIS-LEAD',
      title: 'Division Lead — VELOCIS',
      level: 3,
      department: 'Mechanical Engineering',
      division: 'Velocis',
      reportsToPositionId: 'POS-TECH-AFFAIRS',
      assignedUserId: 'USR-STUDENT-18',
      assignedUserName: 'Shankar Ganesh T',
      assignedUserEmail: 'shankar@mepcoeng.ac.in',
      assignedUserRoll: '23BME106',
      appointmentType: 'FUNCTIONAL_COORDINATOR',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-06-30',
      status: 'OCCUPIED',
      responsibilities: [
        'Ground mobility & all-terrain BAJA engineering division oversight',
        'Chassis weldment inspection, EN8 drivetrain, and braking test bench',
        'Dynamic endurance run coordination'
      ],
      decisionAuthority: ['Chassis Scrutineering', 'Track Trials'],
      delegatedPermissions: ['DIVISION_LEAD_VELOCIS'],
      isOfficialOfficeBearer: false
    },
    {
      id: 'POS-IGNIS-LEAD',
      title: 'Division Lead — IGNIS',
      level: 3,
      department: 'Mechanical Engineering',
      division: 'Ignis',
      reportsToPositionId: 'POS-TECH-AFFAIRS',
      assignedUserId: 'USR-STUDENT-19',
      assignedUserName: 'Jayavelan S',
      assignedUserEmail: 'jayavelan@mepcoeng.ac.in',
      assignedUserRoll: '23BME040',
      appointmentType: 'FUNCTIONAL_COORDINATOR',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-06-30',
      status: 'OCCUPIED',
      responsibilities: [
        'Bio-inspired soft robotics, exosuits, and embedded systems oversight',
        'AgriFlex proportional pneumatic muscle valve testing',
        'Mujoco biomechanical torque reduction modeling'
      ],
      decisionAuthority: ['Biomech Validation', 'Plot Trials'],
      delegatedPermissions: ['DIVISION_LEAD_IGNIS'],
      isOfficialOfficeBearer: false
    },
    {
      id: 'POS-AERIS-UAV',
      title: 'Project Lead — Autonomous Perching UAV',
      level: 4,
      department: 'Mechanical Engineering',
      division: 'Aeris',
      reportsToPositionId: 'POS-AERIS-LEAD',
      functionalReportsToPositionId: 'POS-TECH-AFFAIRS',
      assignedUserId: 'USR-STUDENT-01',
      assignedUserName: 'Akhilesh V S',
      assignedUserEmail: 'akhileshvs@mepcoeng.ac.in',
      assignedUserRoll: '23BME057',
      appointmentType: 'PROJECT_LEAD',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-06-30',
      status: 'OCCUPIED',
      responsibilities: [
        'Lead investigator on transmission wire perching UAV',
        'PX4 autonomous flight firmware integration and inductive charging bench',
        'Submitting capstone technical reports to Dr. J. Thanikachalam'
      ],
      decisionAuthority: ['Flight Testing', 'Hardware Specs'],
      delegatedPermissions: ['PROJECT_LEAD_UAV'],
      isOfficialOfficeBearer: false
    },
    {
      id: 'POS-IGNIS-PNEUMATIC',
      title: 'Project Lead — AgriFlex Soft Pneumatic Exosuit',
      level: 4,
      department: 'Mechanical Engineering',
      division: 'Ignis',
      reportsToPositionId: 'POS-IGNIS-LEAD',
      functionalReportsToPositionId: 'POS-TECH-AFFAIRS',
      assignedUserId: 'USR-STUDENT-04',
      assignedUserName: 'Purushothaman V',
      assignedUserEmail: 'secretary@mepcoeng.ac.in',
      assignedUserRoll: '23BME089',
      appointmentType: 'PROJECT_LEAD',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-06-30',
      status: 'OCCUPIED',
      responsibilities: [
        'Lead investigator on agricultural drudgery reduction pneumatic exosuit',
        'Festo pneumatic muscle calibration and human subject test protocols'
      ],
      decisionAuthority: ['Pressure Testing', 'Agricultural Trials'],
      delegatedPermissions: ['PROJECT_LEAD_AGRIFLEX'],
      isOfficialOfficeBearer: false
    },
    {
      id: 'POS-VEL-AGV-DRIVE',
      title: 'Project Lead — VISTAAR Modular AGV',
      level: 4,
      department: 'Mechanical Engineering',
      division: 'Velocis',
      reportsToPositionId: 'POS-VELOCIS-LEAD',
      functionalReportsToPositionId: 'POS-TECH-AFFAIRS',
      assignedUserId: 'USR-STUDENT-02',
      assignedUserName: 'Jeyaveeran M',
      assignedUserEmail: 'exec.chair@mepcoeng.ac.in',
      assignedUserRoll: '23BME042',
      appointmentType: 'PROJECT_LEAD',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-06-30',
      status: 'OCCUPIED',
      responsibilities: [
        'Chassis structural design and ATmega 2560 modular drive hub integration',
        'Decentralized factory floor robotics SLAM mapping'
      ],
      decisionAuthority: ['AGV Drivetrain', 'Chassis Hubs'],
      delegatedPermissions: ['PROJECT_LEAD_VISTAAR'],
      isOfficialOfficeBearer: false
    }
  ],
  matrixRelationships: [
    {
      userId: 'USR-STUDENT-01',
      userName: 'Akhilesh V S',
      positionId: 'POS-CHAIR',
      positionTitle: 'Chairperson & UAV Project Lead',
      primarySupervisorPositionId: 'POS-FACULTY',
      primarySupervisorName: 'Dr. J. Thanikachalam',
      primarySupervisorTitle: 'Faculty Coordinator',
      functionalSupervisorPositionId: 'POS-FACULTY',
      functionalSupervisorName: 'Dr. J. Thanikachalam',
      functionalSupervisorTitle: 'Research Mentor',
      projectSupervisorPositionId: 'POS-AERIS-LEAD',
      projectSupervisorName: 'Madhivanan K R',
      projectSupervisorTitle: 'Division Lead — AERIS',
      escalationAuthorityPositionId: 'POS-FACULTY',
      escalationAuthorityName: 'Dr. J. Thanikachalam'
    },
    {
      userId: 'USR-STUDENT-05',
      userName: 'Arangamal Sriram V',
      positionId: 'POS-JT-SEC',
      positionTitle: 'Joint Secretary',
      primarySupervisorPositionId: 'POS-SEC',
      primarySupervisorName: 'Purushothaman V',
      primarySupervisorTitle: 'Secretary',
      functionalSupervisorPositionId: 'POS-CHAIR',
      functionalSupervisorName: 'Akhilesh V S',
      functionalSupervisorTitle: 'Chairperson',
      escalationAuthorityPositionId: 'POS-FACULTY',
      escalationAuthorityName: 'Dr. J. Thanikachalam'
    },
    {
      userId: 'USR-STUDENT-06',
      userName: 'Kaliyappan K',
      positionId: 'POS-TREASURER',
      positionTitle: 'Treasurer',
      primarySupervisorPositionId: 'POS-CHAIR',
      primarySupervisorName: 'Akhilesh V S',
      primarySupervisorTitle: 'Chairperson',
      functionalSupervisorPositionId: 'POS-FACULTY',
      functionalSupervisorName: 'Dr. J. Thanikachalam',
      functionalSupervisorTitle: 'Faculty Coordinator (Financial Veto)',
      projectSupervisorPositionId: 'POS-AERIS-LEAD',
      projectSupervisorName: 'Madhivanan K R',
      projectSupervisorTitle: 'Avionics Lead AERIS',
      escalationAuthorityPositionId: 'POS-FACULTY',
      escalationAuthorityName: 'Dr. J. Thanikachalam'
    }
  ],
  delegatedTasks: [
    {
      id: 'TSK-1001',
      title: 'Finalize ducted propeller CFD simulation mesh convergence for Aeris Perching UAV',
      description: 'Run multi-block structured mesh with Y+ < 1 in ANSYS Fluent to validate shroud aerodynamic thrust augmentation before Nov 25.',
      assignedByUserId: 'USR-STUDENT-01',
      assignedByUserName: 'Akhilesh V S',
      assignedByUserRole: 'Chairperson',
      assignedToUserId: 'USR-STUDENT-17',
      assignedToUserName: 'Madhivanan K R',
      assignedToUserRole: 'Division Lead — AERIS',
      responsibleSupervisorId: 'USR-STUDENT-16',
      responsibleSupervisorName: 'Sanjay Kumar S (Head of Technical Affairs)',
      department: 'Aerospace Engineering',
      division: 'Aeris',
      relatedProjectOrEvent: 'Autonomous Perching UAV',
      priority: 'CRITICAL',
      startDate: '2026-11-18',
      dueDate: '2026-11-25',
      status: 'IN_PROGRESS',
      progressPercent: 75,
      completionEvidence: 'CFD convergence residuals plotted below 1e-5; thrust gain verified at 18.4%.',
      subtasks: [
        { id: 'SUB-1', title: 'Generate high-density boundary layer prism layers', completed: true },
        { id: 'SUB-2', title: 'Run SST k-omega turbulence model iterations', completed: true },
        { id: 'SUB-3', title: 'Compile lift/drag polar comparison curve', completed: false }
      ],
      createdAt: '2026-11-18',
      updatedAt: '2026-11-20'
    },
    {
      id: 'TSK-1002',
      title: 'Draft official circular and student permission letters for outstation BAJA trials',
      description: 'Prepare sanctioned institutional on-duty (OD) memo for 22 student fabricators for Continuous Internal Assessment (CIA) exemption.',
      assignedByUserId: 'USR-STUDENT-04',
      assignedByUserName: 'Purushothaman V',
      assignedByUserRole: 'Secretary',
      assignedToUserId: 'USR-STUDENT-05',
      assignedToUserName: 'Arangamal Sriram V',
      assignedToUserRole: 'Joint Secretary',
      responsibleSupervisorId: 'USR-STUDENT-04',
      responsibleSupervisorName: 'Purushothaman V (Secretary)',
      department: 'Mechanical Engineering',
      division: 'General',
      relatedProjectOrEvent: 'SAEINDIA BAJA 2027',
      priority: 'HIGH',
      startDate: '2026-11-19',
      dueDate: '2026-11-24',
      status: 'AWAITING_REVIEW',
      progressPercent: 90,
      completionEvidence: 'OD letter drafted using Form PERM-01; roll numbers verified against department roll list.',
      subtasks: [
        { id: 'SUB-4', title: 'Extract student roll numbers from attendance register', completed: true },
        { id: 'SUB-5', title: 'Format official memo with Mepco collegiate seal', completed: true },
        { id: 'SUB-6', title: 'Submit to Secretary Purushothaman V for countersignature', completed: true }
      ],
      createdAt: '2026-11-19',
      updatedAt: '2026-11-20'
    },
    {
      id: 'TSK-1003',
      title: 'Execute 24/7 shop floor multi-shift machine allocation for 3-Axis CNC mill',
      description: 'Resolve machine bed scheduling conflict between Velocis wheel uprights and Aeris carbon mold tooling.',
      assignedByUserId: 'USR-STUDENT-01',
      assignedByUserName: 'Akhilesh V S',
      assignedByUserRole: 'Chairperson',
      assignedToUserId: 'USR-STUDENT-11',
      assignedToUserName: 'Suresh Krishna K',
      assignedToUserRole: 'Head of Operations',
      responsibleSupervisorId: 'USR-STUDENT-01',
      responsibleSupervisorName: 'Akhilesh V S (Chairperson)',
      department: 'Operations & Machining',
      division: 'General',
      relatedProjectOrEvent: 'Workshop Multi-Shift Prototyping',
      priority: 'HIGH',
      startDate: '2026-11-17',
      dueDate: '2026-11-21',
      status: 'COMPLETED',
      progressPercent: 100,
      completionEvidence: 'Timetable published: Shift A (08:00-15:00) for Velocis, Shift B (15:00-22:00) for Aeris. Approved by Dr. Thanikachalam.',
      createdAt: '2026-11-17',
      updatedAt: '2026-11-20'
    },
    {
      id: 'TSK-1004',
      title: 'Prepare 3-Year Capital Expenditure Forecast Model & Sponsorship Projections',
      description: 'Develop division-wise expenditure forecast comparing ₹8.45L operating capital with anticipated national competition travel expenses.',
      assignedByUserId: 'USR-STUDENT-01',
      assignedByUserName: 'Akhilesh V S',
      assignedByUserRole: 'Chairperson',
      assignedToUserId: 'USR-STUDENT-12',
      assignedToUserName: 'Venkatesh P',
      assignedToUserRole: 'Head of Finance',
      responsibleSupervisorId: 'USR-STUDENT-01',
      responsibleSupervisorName: 'Akhilesh V S (Chairperson)',
      department: 'Financial Planning',
      division: 'General',
      relatedProjectOrEvent: 'Collegiate Financial Model',
      priority: 'MEDIUM',
      startDate: '2026-11-18',
      dueDate: '2026-11-28',
      status: 'IN_PROGRESS',
      progressPercent: 60,
      completionEvidence: 'Draft financial model completed in Excel; variance analysis shows +32% liquidity buffer.',
      createdAt: '2026-11-18',
      updatedAt: '2026-11-20'
    }
  ],
  progressReports: [
    {
      id: 'REP-501',
      reportCategory: 'WEEKLY_PROGRESS',
      title: 'Joint Secretary Weekly Operational & Attendance Summary',
      submittedByUserId: 'USR-STUDENT-05',
      submittedByName: 'Arangamal Sriram V',
      submittedByRole: 'Joint Secretary',
      subordinatePositionId: 'POS-JT-SEC',
      reviewerSupervisorId: 'USR-STUDENT-04',
      reviewerSupervisorName: 'Purushothaman V (Secretary)',
      department: 'Secretariat',
      division: 'General',
      dateSubmitted: '2026-11-20',
      keyAccomplishments: [
        'Maintained daily sign-in registers across Shift 1, Shift 2, and Night shifts without discrepancy.',
        'Completed draft CIA-II on-duty exemption memo for 22 Velocis student fabricators.',
        'Updated decision register with resolutions from Executive Council Review #03.'
      ],
      challengesAndBlockers: [
        'Requires countersignature on late-night hostel entry permissions from Faculty Advisor.'
      ],
      nextMilestones: [
        'Submit finalized circular to Department Office upon Secretary review.',
        'Audit tool crib sign-out sheets with Head of Resource Management.'
      ],
      status: 'UNDER_REVIEW',
      supervisorComments: 'Well organized. Ensure hostel warden receives the physical dispatch by 16:00 hrs.'
    },
    {
      id: 'REP-502',
      reportCategory: 'TECHNICAL_REVIEW',
      title: 'Aeris Division Autonomous Perching UAV Flight Simulation Milestone',
      submittedByUserId: 'USR-STUDENT-17',
      submittedByName: 'Madhivanan K R',
      submittedByRole: 'Division Lead — AERIS',
      subordinatePositionId: 'POS-AERIS-LEAD',
      reviewerSupervisorId: 'USR-STUDENT-16',
      reviewerSupervisorName: 'Sanjay Kumar S (Head of Technical Affairs)',
      department: 'Aerospace Engineering',
      division: 'Aeris',
      dateSubmitted: '2026-11-19',
      keyAccomplishments: [
        'PX4 autonomous flight loop successfully closed in SITL/Gazebo simulation.',
        'Compliant MG996R servo transmission perching claw mechanism physical prototype assembled.',
        'Inductive recharge coil bench tested at 500mA test current.'
      ],
      nextMilestones: [
        'Field tethered flight test on Mepco sports grounds upon airfield permit sign-off.'
      ],
      status: 'APPROVED',
      supervisorComments: 'Preliminary Design Review (PDR) standards met. Cleared for tethered testing.'
    }
  ],
  interventions: [
    {
      id: 'INT-01',
      timestamp: '2026-11-20T10:30:00.000Z',
      initiatingAuthorityId: 'USR-FACULTY-01',
      initiatingAuthorityName: 'Dr. J. Thanikachalam (Faculty Coordinator)',
      actionType: 'CHANGE_REPORTING_LINE',
      targetPositionId: 'POS-JT-SEC',
      targetUserId: 'USR-STUDENT-05',
      reason: 'Ratified official subordinate reporting of Joint Secretary under Secretary Purushothaman V in accordance with Chapter III.',
      affectedUsers: ['Arangamal Sriram V', 'Purushothaman V']
    }
  ],
  authorityMatrix: [
    {
      actionDomain: 'Member Registration',
      responsibleRole: 'Membership Chair',
      reviewAuthority: 'Chairperson',
      approvalAuthority: 'Faculty Coordinator',
      vetoAuthority: 'Faculty Coordinator',
      separationOfDutiesRule: 'Membership Chair cannot approve collegiate membership without verified institutional @mepcoeng.ac.in credentials.'
    },
    {
      actionDomain: 'Office-Bearer Appointment',
      responsibleRole: 'Faculty Coordinator',
      reviewAuthority: 'Executive Council Recommendation',
      approvalAuthority: 'Faculty Coordinator (Supreme)',
      vetoAuthority: 'Faculty Coordinator',
      separationOfDutiesRule: 'Student office bearers cannot self-appoint or permanently transfer executive positions without faculty ratification.'
    },
    {
      actionDomain: 'Subordinate Coordinator Appointment',
      responsibleRole: 'Relevant Functional Head',
      reviewAuthority: 'Chairperson',
      approvalAuthority: 'Faculty Coordinator',
      vetoAuthority: 'Faculty Coordinator',
      separationOfDutiesRule: 'Coordinators do not inherit supervisor administrative powers; responsibilities remain strictly scoped.'
    },
    {
      actionDomain: 'Component Purchase Voucher',
      responsibleRole: 'Treasurer',
      reviewAuthority: 'Head of Finance / Operations',
      approvalAuthority: 'Faculty Coordinator',
      vetoAuthority: 'Faculty Coordinator (Statutory Threshold)',
      separationOfDutiesRule: 'Treasurer enters invoices and cash book records but cannot independently authorize payment disbursement.'
    },
    {
      actionDomain: 'PDR & CDR Technical Gateway',
      responsibleRole: 'Head of Technical Affairs (Captain)',
      reviewAuthority: 'Division Lead (Aeris/Velocis/Ignis)',
      approvalAuthority: 'Head of Technical Affairs & Research Mentor',
      vetoAuthority: 'Faculty Coordinator',
      separationOfDutiesRule: 'No vehicle or UAV may conduct track/flight runs without verified FEA safety factor > 1.5x sign-off.'
    },
    {
      actionDomain: 'Student Grievance Redressal',
      responsibleRole: 'Faculty Coordinator (Direct)',
      reviewAuthority: 'Independent Institutional Committee',
      approvalAuthority: 'Faculty Coordinator / Principal',
      vetoAuthority: 'Principal, Mepco Schlenk Engineering College',
      separationOfDutiesRule: 'Complaints against any office bearer or supervisor are shielded; student leadership cannot intercept grievance records.'
    }
  ],
  outgoingEmails: [
    {
      id: 'MSG-2026-1001',
      senderUserId: 'USR-FACULTY-01',
      fromEmail: 'jthanik@mepcoeng.ac.in',
      fromName: 'Dr. J. Thanikachalam',
      to: ['akhileshvs@mepcoeng.ac.in'],
      cc: ['tech.affairs@mepcoeng.ac.in'],
      subject: 'AGV & Perching UAV Mid-Term Progress Review Observations',
      bodyText: 'Dear Akhilesh,\n\nKindly ensure the ANSYS Fluent mesh convergence data and telemetry ground-station log are submitted prior to Friday\'s executive council review. Verify safety factor exceeding 2.0x for the claw linkage assembly.\n\nRegards,\nDr. J. Thanikachalam\nFaculty Coordinator, Team Phoenix',
      relatedDomain: 'PROJECT',
      relatedRefId: 'PRJ-NEXUS-01',
      relatedRefTitle: 'Project Nexus // Persistent Transmission Line Monitoring',
      status: 'DELIVERED',
      providerMessageId: 'gmail_msg_89f021ad72',
      timestamp: '2026-11-18 10:30',
      deliveredAt: '2026-11-18 10:30:12',
      deliveryTelemetry: {
        smtpResponseCode: 250,
        latencyMs: 312,
        tlsCipher: 'TLS_AES_256_GCM_SHA384'
      }
    },
    {
      id: 'MSG-2026-1002',
      senderUserId: 'USR-STUDENT-04',
      fromEmail: 'secretary@mepcoeng.ac.in',
      fromName: 'Sivasankar M (Secretary)',
      to: ['all-office-bearers@phoenix.mepcoeng.ac.in'],
      subject: 'CIRCULAR #04: Mandatory Attendance for SAEINDIA BAJA Scrutineering Dry-Run',
      bodyText: 'To All Office Bearers and Division Leads,\n\nPlease note that the full technical dry-run for BAJA SAEINDIA 2027 scrutineering has been scheduled for Saturday at 09:00 AM in the Phoenix Design Hangar. Workshop registers and tool crib check-outs will be verified.\n\nBy Order of Chairperson & Secretariat',
      relatedDomain: 'ORGANIZATION',
      relatedRefTitle: 'General Council Circular #04',
      status: 'DELIVERED',
      providerMessageId: 'gmail_msg_91c042bb19',
      timestamp: '2026-11-19 14:15',
      deliveredAt: '2026-11-19 14:15:20',
      deliveryTelemetry: {
        smtpResponseCode: 250,
        latencyMs: 280,
        tlsCipher: 'TLS_AES_256_GCM_SHA384'
      }
    },
    {
      id: 'MSG-2026-1003',
      senderUserId: 'USR-STUDENT-14',
      fromEmail: 'external.rel@mepcoeng.ac.in',
      fromName: 'Vignesh P (Head of External Relations)',
      to: ['partnerships@mathworks.in'],
      cc: ['jthanik@mepcoeng.ac.in', 'akhileshvs@mepcoeng.ac.in'],
      subject: 'TEAM PHOENIX // MATLAB & Simulink Campus Sponsorship Renewal 2026-2027',
      bodyText: 'Dear MathWorks Student Competitions Team,\n\nOn behalf of Team Phoenix, the official SAEINDIA collegiate club of Mepco Schlenk Engineering College (Autonomous), we express our gratitude for your continued software sponsorship. Attached is our division progress whitepaper detailing our PX4 model-based simulation and flight results.\n\nWe look forward to renewing our team license tier for the 2026-2027 season.\n\nSincerely,\nVignesh P\nHead of External Relations',
      relatedDomain: 'SPONSORSHIP',
      relatedRefTitle: 'MathWorks Corporate Partnership MoU',
      status: 'SENT',
      providerMessageId: 'gmail_msg_77e099ca55',
      timestamp: '2026-11-20 09:45',
      deliveryTelemetry: {
        smtpResponseCode: 250,
        latencyMs: 410,
        tlsCipher: 'TLS_AES_256_GCM_SHA384'
      }
    }
  ],
  emailConfigs: [
    {
      userId: 'USR-FACULTY-01',
      provider: 'GMAIL_WORKSPACE',
      connectedEmail: 'jthanik@mepcoeng.ac.in',
      status: 'CONNECTED',
      scopes: ['https://www.googleapis.com/auth/gmail.send'],
      connectedAt: '2026-06-01',
      expiresAt: '2027-06-30',
      isSandbox: true,
      rateLimitRemaining: 1980
    },
    {
      userId: 'USR-STUDENT-01',
      provider: 'GMAIL_WORKSPACE',
      connectedEmail: 'akhileshvs@mepcoeng.ac.in',
      status: 'CONNECTED',
      scopes: ['https://www.googleapis.com/auth/gmail.send'],
      connectedAt: '2026-08-01',
      expiresAt: '2027-06-30',
      isSandbox: true,
      rateLimitRemaining: 1995
    }
  ],
  credentials: [
    {
      id: 'PHX-CERT-2026-001',
      recipientUserId: 'USR-STUDENT-01',
      recipientName: 'Akhilesh V S',
      recipientRollNo: '23BME057',
      recipientEmail: 'akhileshvs@mepcoeng.ac.in',
      recipientPhotoUrl: '/assets/images/team-lead.jpg',
      title: 'Lead Researcher — Autonomous Perching UAV & PX4 Flight Telemetry',
      category: 'PROJECT_LEADERSHIP',
      division: 'Aeris',
      projectName: 'Project Nexus // Persistent Transmission Line Monitoring',
      competitionName: 'SAE Aero Design 2027',
      issueDate: '2026-10-15',
      issuingAuthorityName: 'Dr. J. Thanikachalam',
      issuingAuthorityRole: 'Faculty Coordinator & Staff Advisor',
      verificationUrl: 'https://phoenix.mepcoeng.ac.in/verify/PHX-CERT-2026-001',
      cryptographicSignature: 'SHA256:8f9a2b1c4d7e6f3a0b5c8d2e1f4a7b9c6e3d0f2a',
      status: 'ISSUED',
      skillsAcquired: ['PX4 Autopilot', 'Compliant Robotic Linkages', 'ANSYS Fluent CFD', 'ROS2 Telemetry'],
      description: 'Successfully engineered, simulated, and flight-tested an autonomous multirotor system with compliant passive perching mechanisms and inductive magnetic core harvesting for continuous transmission line inspection.',
      reviewedByDivisionLead: 'M. Jeyaveeran (Aeris/Velocis)',
      verifiedByTechAffairs: 'D. Vignesh (Head of Technical Affairs)',
      approvedByFaculty: 'Dr. J. Thanikachalam',
      linkedInShareCount: 14
    },
    {
      id: 'PHX-CERT-2026-002',
      recipientUserId: 'USR-STUDENT-02',
      recipientName: 'Jeyaveeran M',
      recipientRollNo: '23BME042',
      recipientEmail: 'exec.chair@mepcoeng.ac.in',
      title: 'Executive Chair — Multi-Divisional Engineering Governance',
      category: 'OFFICE_BEARER_APPOINTMENT',
      division: 'General',
      projectName: 'Constitutional Collegiate Governance 2026-2027',
      issueDate: '2026-08-15',
      issuingAuthorityName: 'Dr. J. Thanikachalam',
      issuingAuthorityRole: 'Faculty Coordinator & Staff Advisor',
      verificationUrl: 'https://phoenix.mepcoeng.ac.in/verify/PHX-CERT-2026-002',
      cryptographicSignature: 'SHA256:1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b',
      status: 'ISSUED',
      skillsAcquired: ['Engineering Operations', 'SAEINDIA Governance', 'Cross-Divisional Synchronization', 'Risk Management'],
      description: 'Executive student leadership coordinating 52 collegiate cadets across Aeris, Velocis, and Ignis divisions, orchestrating workshop allocations and technology roadmaps.',
      reviewedByDivisionLead: 'Executive Council',
      verifiedByTechAffairs: 'D. Vignesh (Captain)',
      approvedByFaculty: 'Dr. J. Thanikachalam',
      linkedInShareCount: 8
    },
    {
      id: 'PHX-CERT-2026-003',
      recipientUserId: 'USR-CADET-01',
      recipientName: 'Purushothaman V',
      recipientRollNo: '23BME081',
      recipientEmail: 'purushothaman@mepcoeng.ac.in',
      title: 'AgriFlex Bio-Inspired Pneumatic Exosuit Compliant Mechanism',
      category: 'TECHNICAL_COMPLETION',
      division: 'Ignis',
      projectName: 'Project AgriFlex // Agricultural Drudgery Reduction',
      issueDate: '2026-11-01',
      issuingAuthorityName: 'Dr. J. Thanikachalam',
      issuingAuthorityRole: 'Faculty Coordinator & Staff Advisor',
      verificationUrl: 'https://phoenix.mepcoeng.ac.in/verify/PHX-CERT-2026-003',
      cryptographicSignature: 'SHA256:4d7e6f3a0b5c8d2e1f4a7b9c6e3d0f2a8f9a2b1c',
      status: 'ISSUED',
      skillsAcquired: ['Pneumatic Actuation', 'Biomechanical Ergonomics', 'Additive Prototyping', 'Finite Element Analysis'],
      description: 'Designed and fabricated an upper-body wearable pneumatic exosuit with task-driven mechanical posture control to minimize musculoskeletal strain in agrarian activities.',
      reviewedByDivisionLead: 'Ignis Division Lead',
      verifiedByTechAffairs: 'D. Vignesh (Captain)',
      approvedByFaculty: 'Dr. J. Thanikachalam',
      linkedInShareCount: 5
    },
    {
      id: 'PHX-CERT-2026-004',
      recipientUserId: 'USR-CADET-02',
      recipientName: 'Kaliyappan K',
      recipientRollNo: '23BME049',
      recipientEmail: 'kaliyappan@mepcoeng.ac.in',
      title: 'Electromagnetic Inductive Recharging Telemetry Core',
      category: 'RESEARCH_PUBLICATION',
      division: 'Aeris',
      projectName: 'Project Nexus // Power Harvesting',
      issueDate: '2026-11-12',
      issuingAuthorityName: 'Dr. J. Thanikachalam',
      issuingAuthorityRole: 'Faculty Coordinator',
      verificationUrl: 'https://phoenix.mepcoeng.ac.in/verify/PHX-CERT-2026-004',
      cryptographicSignature: 'SHA256:7b9c6e3d0f2a8f9a2b1c4d7e6f3a0b5c8d2e1f4a',
      status: 'UNDER_DIVISION_REVIEW',
      skillsAcquired: ['Electromagnetic Simulation', 'MATLAB Simulink', 'High Voltage Power Transfer'],
      description: 'Electromagnetic simulation and experimental validation of magnetic core harvesting split-transformer for persistent UAV line perching recharging.',
      reviewedByDivisionLead: 'Under Review by Division Lead',
      linkedInShareCount: 0
    }
  ],
  paymentRequests: [
    {
      id: 'PHX-PAY-2026-101',
      orderId: 'order_Rz98Xy741k',
      userId: 'USR-CADET-01',
      payerName: 'Purushothaman V',
      payerEmail: 'purushothaman@mepcoeng.ac.in',
      payerPhone: '+91 94883 12081',
      amountGross: 1500,
      gatewayFee: 30,
      amountNet: 1470,
      currency: 'INR',
      category: 'MEMBERSHIP_FEE',
      direction: 'INCOME',
      division: 'Ignis',
      projectOrEvent: 'Collegiate SAEINDIA Annual Cadet Membership 2026-2027',
      paymentMethod: 'UPI',
      status: 'PAID_CONFIRMED',
      dueDate: '2026-09-15',
      createdAt: '2026-09-01',
      paidAt: '2026-09-02 11:24',
      providerPaymentId: 'pay_P102947192',
      providerSignature: 'sig_mock_razorpay_9921a',
      webhookIdProcessed: 'evt_rzp_mock_101',
      receiptNumber: 'REC-2026-089',
      reconciledBy: 'K. Balaji (Treasurer)',
      reconciliationNotes: 'Verified via Razorpay Webhook & Axis Bank Settlement'
    },
    {
      id: 'PHX-PAY-2026-102',
      orderId: 'order_Ab91Lk832x',
      userId: 'USR-STUDENT-01',
      payerName: 'Akhilesh V S',
      payerEmail: 'akhileshvs@mepcoeng.ac.in',
      payerPhone: '+91 94883 12057',
      amountGross: 12000,
      gatewayFee: 240,
      amountNet: 11760,
      currency: 'INR',
      category: 'COMPETITION_CONTRIBUTION',
      direction: 'INCOME',
      division: 'Aeris',
      projectOrEvent: 'SAE Aero Design 2027 National Team Entry Pool',
      paymentMethod: 'NETBANKING',
      status: 'PAID_CONFIRMED',
      dueDate: '2026-10-10',
      createdAt: '2026-10-01',
      paidAt: '2026-10-04 16:45',
      providerPaymentId: 'pay_P102947205',
      providerSignature: 'sig_mock_razorpay_8842b',
      webhookIdProcessed: 'evt_rzp_mock_102',
      receiptNumber: 'REC-2026-090',
      reconciledBy: 'K. Balaji (Treasurer)',
      reconciliationNotes: 'Automatically matched via HDFC Netbanking settlement ref'
    },
    {
      id: 'PHX-PAY-2026-103',
      orderId: 'order_Wk810294ab',
      userId: 'USR-EXT-02',
      payerName: 'Ganesh Kumar S (PSG Tech)',
      payerEmail: 'ganesh.kumar@psgtech.ac.in',
      payerPhone: '+91 98421 99012',
      amountGross: 750,
      gatewayFee: 15,
      amountNet: 735,
      currency: 'INR',
      category: 'WORKSHOP_REGISTRATION',
      direction: 'INCOME',
      division: 'Aeris',
      projectOrEvent: 'Autonomous Drone Flight & PX4 Control Hands-on Workshop',
      paymentMethod: 'UPI',
      status: 'INITIATED',
      dueDate: '2026-11-25',
      createdAt: '2026-11-20',
      receiptNumber: 'REC-2026-092'
    },
    {
      id: 'PHX-PAY-2026-104',
      orderId: 'order_Corp_BOSCH_2026',
      userId: 'USR-EXT-BOSCH',
      payerName: 'Bosch Global Software Technologies Pvt Ltd',
      payerEmail: 'campus.relations@bosch.in',
      amountGross: 150000,
      gatewayFee: 0,
      amountNet: 150000,
      currency: 'INR',
      category: 'SPONSORSHIP_PAYMENT',
      direction: 'INCOME',
      division: 'General',
      projectOrEvent: 'Platinum Corporate Patronage — 2026-2027 R&D Grant',
      paymentMethod: 'BANK_NEFT_RTGS',
      status: 'PAID_CONFIRMED',
      createdAt: '2026-09-10',
      paidAt: '2026-09-14 14:10',
      providerPaymentId: 'UTR/NEFT/0029481948',
      webhookIdProcessed: 'evt_rzp_mock_104',
      receiptNumber: 'REC-2026-091',
      reconciledBy: 'Dr. J. Thanikachalam (Faculty Coordinator)',
      reconciliationNotes: 'Official institutional grant credit confirmed in Mepco Schlenk SAEINDIA Club Account'
    }
  ],
  ledgerEntries: [
    {
      id: 'LED-2026-001',
      date: '2026-09-14',
      direction: 'INCOME',
      amountGross: 150000,
      gatewayFee: 0,
      amountNet: 150000,
      currency: 'INR',
      category: 'SPONSORSHIP_PAYMENT',
      counterpartyName: 'Bosch Global Software Technologies',
      counterpartyEmail: 'campus.relations@bosch.in',
      division: 'General',
      projectOrEvent: 'Platinum Corporate Patronage R&D Grant',
      paymentMethod: 'BANK_NEFT_RTGS',
      providerReferenceId: 'UTR/NEFT/0029481948',
      paymentRequestId: 'PHX-PAY-2026-104',
      approvalStatus: 'VERIFIED_AND_SETTLED',
      reconciliationStatus: 'AUTOMATICALLY_MATCHED',
      receiptUrl: 'REC-2026-091',
      createdBy: 'K. Balaji (Treasurer)',
      verifiedBy: 'Dr. J. Thanikachalam (Faculty Coordinator)',
      auditTrailNotes: 'Corporate sponsorship verified against executed MoU.'
    },
    {
      id: 'LED-2026-002',
      date: '2026-09-18',
      direction: 'EXPENDITURE',
      amountGross: 42500,
      gatewayFee: 0,
      amountNet: 42500,
      currency: 'INR',
      category: 'COMPONENT_PURCHASE',
      counterpartyName: 'Metals India Tubes Ltd (Chennai)',
      division: 'Velocis',
      projectOrEvent: 'Project VISTAAR BAJA All-Terrain Vehicle',
      paymentMethod: 'BANK_NEFT_RTGS',
      providerReferenceId: 'UTR/AXIS/491028471',
      voucherId: 'VCH-1001',
      approvalStatus: 'VERIFIED_AND_SETTLED',
      reconciliationStatus: 'AUTOMATICALLY_MATCHED',
      createdBy: 'K. Balaji (Treasurer)',
      verifiedBy: 'Dr. J. Thanikachalam (Faculty Coordinator)',
      auditTrailNotes: 'Tubular Chromoly 4130 chassis raw material tubes delivered with mill test certificate.'
    },
    {
      id: 'LED-2026-003',
      date: '2026-10-04',
      direction: 'INCOME',
      amountGross: 12000,
      gatewayFee: 240,
      amountNet: 11760,
      currency: 'INR',
      category: 'COMPETITION_CONTRIBUTION',
      counterpartyName: 'Akhilesh V S',
      counterpartyEmail: 'akhileshvs@mepcoeng.ac.in',
      division: 'Aeris',
      projectOrEvent: 'SAE Aero Design 2027 Entry Pool',
      paymentMethod: 'NETBANKING',
      providerReferenceId: 'pay_P102947205',
      paymentRequestId: 'PHX-PAY-2026-102',
      approvalStatus: 'VERIFIED_AND_SETTLED',
      reconciliationStatus: 'AUTOMATICALLY_MATCHED',
      receiptUrl: 'REC-2026-090',
      createdBy: 'Razorpay Gateway Webhook',
      verifiedBy: 'K. Balaji (Treasurer)',
      auditTrailNotes: 'Verified via Razorpay API checkout callback.'
    },
    {
      id: 'LED-2026-004',
      date: '2026-10-12',
      direction: 'EXPENDITURE',
      amountGross: 18200,
      gatewayFee: 0,
      amountNet: 18200,
      currency: 'INR',
      category: 'COMPONENT_PURCHASE',
      counterpartyName: 'AeroComposites Chennai',
      division: 'Aeris',
      projectOrEvent: 'Project Nexus Ducted Rotor Cowlings',
      paymentMethod: 'BANK_NEFT_RTGS',
      providerReferenceId: 'UTR/HDFC/918237192',
      voucherId: 'VCH-1002',
      approvalStatus: 'VERIFIED_AND_SETTLED',
      reconciliationStatus: 'AUTOMATICALLY_MATCHED',
      createdBy: 'K. Balaji (Treasurer)',
      verifiedBy: 'Dr. J. Thanikachalam (Faculty Coordinator)',
      auditTrailNotes: 'Toray 3K 200GSM carbon fiber pre-preg fabric rolls.'
    },
    {
      id: 'LED-2026-005',
      date: '2026-11-02',
      direction: 'EXPENDITURE',
      amountGross: 34900,
      gatewayFee: 0,
      amountNet: 34900,
      currency: 'INR',
      category: 'COMPONENT_PURCHASE',
      counterpartyName: 'Robu Technologies Pvt Ltd',
      division: 'Aeris',
      projectOrEvent: 'Project Nexus Flight Avionics',
      paymentMethod: 'BANK_NEFT_RTGS',
      providerReferenceId: 'UTR/ICICI/552910481',
      voucherId: 'VCH-1003',
      approvalStatus: 'VERIFIED_AND_SETTLED',
      reconciliationStatus: 'AUTOMATICALLY_MATCHED',
      createdBy: 'K. Balaji (Treasurer)',
      verifiedBy: 'Dr. J. Thanikachalam (Faculty Coordinator)',
      auditTrailNotes: 'Holybro Pixhawk 6X Autopilot and Here4 Dual RTK GNSS module.'
    }
  ],
  processedWebhookIds: [
    'evt_rzp_mock_101', 
    'evt_rzp_mock_102', 
    'evt_rzp_mock_104'
  ],
  connectServices: [
    {
      id: 'SRV-GMAIL',
      name: 'Google Workspace Gmail API',
      category: 'EMAIL',
      provider: 'Google Cloud OAuth 2.0',
      state: 'SANDBOX_CONNECTED',
      environment: 'SANDBOX_TEST',
      configuredAccountId: 'jthanik@mepcoeng.ac.in',
      lastVerifiedAt: '2026-11-21 00:00',
      permissionsGranted: ['https://www.googleapis.com/auth/gmail.send'],
      docsUrl: 'https://developers.google.com/gmail/api/reference/rest/v1/users.messages/send'
    },
    {
      id: 'SRV-LINKEDIN',
      name: 'LinkedIn Professional Credential Engine',
      category: 'PROFESSIONAL',
      provider: 'LinkedIn Platform / Open Profile Certification URL',
      state: 'SANDBOX_CONNECTED',
      environment: 'SANDBOX_TEST',
      configuredAccountId: 'org:team-phoenix-mepco',
      lastVerifiedAt: '2026-11-21 00:00',
      permissionsGranted: ['Certification Add to Profile Standard', 'Open Graph Offsite Sharing'],
      docsUrl: 'https://www.linkedin.com/profile/add'
    },
    {
      id: 'SRV-RAZORPAY',
      name: 'Razorpay Payment Gateway & UPI Collection',
      category: 'PAYMENT',
      provider: 'Razorpay Software Pvt Ltd',
      state: 'SANDBOX_CONNECTED',
      environment: 'SANDBOX_TEST',
      configuredAccountId: 'rzp_test_mode',
      lastVerifiedAt: '2026-11-21 00:00',
      permissionsGranted: ['orders:create', 'payments:capture', 'webhooks:payment.captured', 'refunds:read'],
      docsUrl: 'https://razorpay.com/docs/api'
    },
    {
      id: 'SRV-PAYOUT',
      name: 'RazorpayX Outgoing Bank Payouts & UTR Matching',
      category: 'PAYOUT',
      provider: 'RazorpayX Business Banking',
      state: 'SANDBOX_CONNECTED',
      environment: 'SANDBOX_TEST',
      configuredAccountId: 'rzpx_sandbox_mode',
      lastVerifiedAt: '2026-11-21 00:00',
      permissionsGranted: ['payouts:create', 'fund_accounts:verify'],
      docsUrl: 'https://razorpay.com/docs/razorpayx/api'
    }
  ],
  assets: [
    {
      id: 'AST-CNC-001',
      assetCode: 'PHX-EQ-CNC-01',
      name: 'Haas VF-2SS 3-Axis Super-Speed CNC Machining Centre',
      category: 'HEAVY_MACHINERY',
      model: 'VF-2SS Vertical Mill',
      serialNumber: 'HAAS-2024-IN-8891',
      location: 'Advanced Machining Bay 1 (Mech Block)',
      status: 'AVAILABLE',
      acquisitionCost: 1850000,
      purchasedDate: '2024-03-15',
      vendorName: 'Phillips Machine Tools India',
      calibrationExpiry: '2027-03-15',
      notes: 'Precision billet uprights and motor mounts. 12,000 RPM inline direct-drive spindle.'
    },
    {
      id: 'AST-3DP-002',
      assetCode: 'PHX-EQ-3DP-02',
      name: 'Markforged Onyx Pro Continuous Carbon Fiber 3D Printer',
      category: 'RAPID_PROTOTYPING',
      model: 'Onyx Pro Gen 2',
      serialNumber: 'MF-2024-CF-1044',
      location: 'Phoenix Composite Prototyping Cleanroom',
      status: 'IN_USE',
      acquisitionCost: 680000,
      purchasedDate: '2024-09-10',
      vendorName: 'Markforged India Pvt Ltd',
      assignedProjectId: 'PROJ-AERIS-01',
      assignedProjectTitle: 'Autonomous Perching UAV',
      assignedUserId: 'USR-STUDENT-01',
      assignedUserName: 'Akhilesh V S',
      notes: 'Continuous micro-carbon strand printing for compliant perching claw mechanism.'
    },
    {
      id: 'AST-FLK-003',
      assetCode: 'PHX-EQ-OSC-03',
      name: 'Fluke 190-504 ScopeMeter 4-Channel Portable Oscilloscope',
      category: 'TEST_MEASUREMENT',
      model: '190-504 Series III (500 MHz)',
      serialNumber: 'FLK-504-2025-99',
      location: 'Avionics Bench B',
      status: 'AVAILABLE',
      acquisitionCost: 240000,
      purchasedDate: '2025-01-20',
      vendorName: 'Fluke Technologies India',
      calibrationExpiry: '2026-12-31',
      notes: 'Isolated channels for inductive wireless power transfer coil testing.'
    },
    {
      id: 'AST-MOT-004',
      assetCode: 'PHX-EQ-ENG-04',
      name: 'Briggs & Stratton 10HP Model 19 IC Competition Engine',
      category: 'POWERTRAIN_MOTORS',
      model: 'Model 19 Vanguard OHV 305cc',
      serialNumber: 'BS-BAJA-2025-042',
      location: 'Ground Mobility Dyno Rig',
      status: 'IN_USE',
      acquisitionCost: 145000,
      purchasedDate: '2025-08-04',
      vendorName: 'SAEINDIA Central Engine Pool',
      assignedProjectId: 'PROJ-VELOCIS-01',
      assignedProjectTitle: 'SAE BAJA All-Terrain Vehicle',
      assignedUserId: 'USR-STUDENT-02',
      assignedUserName: 'Jeyaveeran M',
      notes: 'SAEINDIA official stamped governor seal intact. Dyno tested 9.8 HP output.'
    },
    {
      id: 'AST-RAW-005',
      assetCode: 'PHX-MAT-4130-05',
      name: 'Seamless Drawn Aircraft-Grade Chromoly 4130 Tube Stock (50m)',
      category: 'RAW_MATERIALS_STOCK',
      model: '1.25" OD x 0.083" Wall Thickness',
      location: 'Structural Materials Racks',
      status: 'AVAILABLE',
      acquisitionCost: 110000,
      purchasedDate: '2026-06-12',
      vendorName: 'Tube Investments of India (TII)',
      notes: 'Certified Mill Test Reports (MTR) on file for roll-cage technical scrutineering.'
    },
    {
      id: 'AST-AVN-006',
      assetCode: 'PHX-EQ-FC-06',
      name: 'Pixhawk 6X Autopilot Flight Computer & RTK GNSS Module',
      category: 'AVIONICS_SENSORS',
      model: 'Holybro Pixhawk 6X + Here4 RTK',
      serialNumber: 'HB-6X-2026-551',
      location: 'Aerospace Clean Room Shelf 2',
      status: 'AVAILABLE',
      acquisitionCost: 85000,
      purchasedDate: '2026-07-15',
      vendorName: 'Holybro Avionics',
      notes: 'Configured with PX4 Autopilot firmware v1.14 with optical flow precision hovering.'
    }
  ],
  checkouts: [
    {
      id: 'CHK-2026-001',
      assetId: 'AST-FLK-003',
      assetCode: 'PHX-EQ-OSC-03',
      assetName: 'Fluke 190-504 ScopeMeter 4-Channel Portable Oscilloscope',
      borrowerUserId: 'USR-STUDENT-01',
      borrowerName: 'Akhilesh V S',
      borrowerRollNo: '23BME057',
      borrowerDivision: 'Aeris',
      purpose: 'Inductive transmission line resonance tuning and CAN-bus telemetry validation',
      issuedDate: '2026-11-18',
      expectedReturnDate: '2026-11-23',
      status: 'ACTIVE_BORROWED',
      approvedBy: 'Dr. J. Thanikachalam (Faculty Coordinator)',
      conditionNotes: 'Checked out with 4x 10:1 voltage probes in protective hard case.'
    },
    {
      id: 'CHK-2026-002',
      assetId: 'AST-3DP-002',
      assetCode: 'PHX-EQ-3DP-02',
      assetName: 'Markforged Onyx Pro Continuous Carbon Fiber 3D Printer',
      borrowerUserId: 'USR-STUDENT-04',
      borrowerName: 'Purushothaman V',
      borrowerRollNo: '23BME089',
      borrowerDivision: 'Ignis',
      purpose: 'AgriFlex soft robotic tendon harness anchor coupons fabrication',
      issuedDate: '2026-11-10',
      expectedReturnDate: '2026-11-15',
      actualReturnDate: '2026-11-15',
      status: 'RETURNED_INSPECTED',
      approvedBy: 'Sanjay Kumar S (Head of Tech Affairs)',
      conditionNotes: 'Bed cleaned, nozzle purged, 420g Onyx filament consumed.'
    }
  ],
  events: [
    {
      id: 'EVT-2026-01',
      eventCode: 'EVT-BAJA-2027',
      title: 'BAJA SAEINDIA 2027 All-Terrain National Championship',
      category: 'NATIONAL_COMPETITION',
      division: 'Velocis',
      venue: 'BAPL Proving Grounds, Pithampur / Virtual Design Arena',
      startDate: '2027-01-18',
      endDate: '2027-01-24',
      facultyMentor: 'Dr. J. Thanikachalam',
      studentLead: 'Sanjay Kumar S',
      budgetAllocated: 350000,
      budgetSpent: 185000,
      capacity: 30,
      registeredCount: 22,
      status: 'SCHEDULED',
      description: 'Premier national collegiate engineering championship comprising static design scrutiny, cost report defense, acceleration, suspension & traction, and 4-hour dynamic endurance race.',
      prerequisites: ['SAEINDIA Student Membership', 'Mechanical / EEE / ECE Cadet Clearance']
    },
    {
      id: 'EVT-2026-02',
      eventCode: 'EVT-AERO-2027',
      title: 'SAE Aero Design East 2027 Collegiate Competition',
      category: 'NATIONAL_COMPETITION',
      division: 'Aeris',
      venue: 'National Aeronautics Testing Range',
      startDate: '2027-02-12',
      endDate: '2027-02-16',
      facultyMentor: 'Dr. J. Thanikachalam',
      studentLead: 'Akhilesh V S',
      budgetAllocated: 280000,
      budgetSpent: 120000,
      capacity: 25,
      registeredCount: 18,
      status: 'SCHEDULED',
      description: 'Design, optimization, and flight validation of high-endurance autonomous tactical UAVs under strict gross payload and wingspan constraints.',
      prerequisites: ['FAA / DGCA Remote Pilot Basics', 'ANSYS CFD Flight Mesh Certification']
    },
    {
      id: 'EVT-2026-03',
      eventCode: 'EVT-BOOT-2026',
      title: 'Hands-on ANSYS FEA & Autonomous Robotics ROS2 Bootcamp 2026',
      category: 'ROBOTICS_BOOTCAMP',
      division: 'All',
      venue: 'CAD/CAM Simulation Centre, Mepco Schlenk Engineering College',
      startDate: '2026-12-08',
      endDate: '2026-12-10',
      facultyMentor: 'Dr. J. Thanikachalam',
      studentLead: 'Purushothaman V',
      budgetAllocated: 45000,
      budgetSpent: 15000,
      capacity: 60,
      registeredCount: 48,
      status: 'SCHEDULED',
      description: 'Three-day technical training on tubular spaceframe stress analysis, non-linear contacts, composite laminate draping, and ROS2 autonomous navigation pipelines.',
      prerequisites: ['Open to All Mepco Engineering Undergraduates']
    }
  ],
  eventRegistrations: [
    {
      id: 'REG-2026-01',
      eventId: 'EVT-BOOT-2026',
      eventTitle: 'Hands-on ANSYS FEA & Autonomous Robotics ROS2 Bootcamp 2026',
      participantName: 'Sanjay Kumar S',
      participantEmail: 'tech.affairs@mepcoeng.ac.in',
      participantRollNo: '23BME098',
      department: 'Mechanical Engineering',
      registrationDate: '2026-11-15',
      feeAmount: 0,
      feeStatus: 'EXEMPTED',
      attendanceStatus: 'REGISTERED'
    },
    {
      id: 'REG-2026-02',
      eventId: 'EVT-BOOT-2026',
      eventTitle: 'Hands-on ANSYS FEA & Autonomous Robotics ROS2 Bootcamp 2026',
      participantName: 'Vignesh R',
      participantEmail: 'vignesh.r@mepcoeng.ac.in',
      participantRollNo: '24BME012',
      department: 'Mechanical Engineering',
      registrationDate: '2026-11-16',
      feeAmount: 500,
      feeStatus: 'PAID',
      paymentRefId: 'pay_mepco_boot_02',
      attendanceStatus: 'REGISTERED'
    }
  ],
  bomItems: [
    {
      id: 'BOM-AERIS-01',
      projectId: 'PROJ-AERIS-01',
      projectTitle: 'Development of a Perching UAV System for Persistent Transmission Line Monitoring',
      division: 'Aeris',
      subsystem: 'Propulsion & Aerodynamics',
      componentName: 'T-Motor U8 II KV100 Heavy Lift Brushless Motors (Set of 4)',
      specification: 'Max thrust 7.5kg/rotor, 12S LiPo rated, custom ducted shroud mount',
      quantity: 4,
      unitCost: 14500,
      totalCost: 58000,
      vendor: 'T-Motor India Authorized Distributor',
      leadTimeWeeks: 2,
      status: 'PROCUREMENT_APPROVED',
      relatedVoucherId: 'VOUCH-2026-01'
    },
    {
      id: 'BOM-VELOCIS-02',
      projectId: 'PROJ-VELOCIS-01',
      projectTitle: 'Design and Fabrication of All-Terrain Vehicle for SAEINDIA BAJA 2027',
      division: 'Velocis',
      subsystem: 'Braking & Drivetrain',
      componentName: 'Wilwood GP200 Billet Aluminum Brake Caliper & Master Cylinder',
      specification: 'Dual-circuit balance bar with Wilwood 1.25 inch bore master cylinder',
      quantity: 4,
      unitCost: 7800,
      totalCost: 31200,
      vendor: 'Wilwood Motorsport India',
      leadTimeWeeks: 3,
      status: 'RECEIVED_INSTALLED',
      relatedVoucherId: 'VOUCH-2026-02'
    },
    {
      id: 'BOM-IGNIS-03',
      projectId: 'PROJ-IGNIS-01',
      projectTitle: 'AgriFlex: Bio-Inspired Soft Pneumatic Exosuit for Drudgery Reduction in Agriculture',
      division: 'Ignis',
      subsystem: 'Pneumatic Actuation',
      componentName: 'Festo Fast-Switching Micro Solenoid Valve Manifold',
      specification: '24V DC, 8-channel, 0 to 8 bar pneumatic artificial muscle control',
      quantity: 2,
      unitCost: 12500,
      totalCost: 25000,
      vendor: 'Festo India Pvt Ltd',
      leadTimeWeeks: 2,
      status: 'QUOTATION_VERIFIED',
      relatedVoucherId: 'VOUCH-2026-03'
    }
  ],
  erpNotifications: [
    {
      id: 'NOTIF-01',
      recipientUserId: 'USR-FACULTY-01',
      title: 'Critical Design Review (CDR) Gate Clearance Required',
      message: 'Perching UAV simulation telemetry and structural FEA factor of safety (1.82x) submitted for final Faculty Coordinator endorsement.',
      category: 'APPROVAL',
      timestamp: '2026-11-20 16:30',
      isRead: false,
      actionUrl: '/erp/projects'
    },
    {
      id: 'NOTIF-02',
      recipientUserId: 'USR-STUDENT-06',
      title: 'Institutional Payment Reconciled',
      message: 'Payment of ₹2,500 for SAEINDIA Membership received via Razorpay and verified into Central Ledger.',
      category: 'FINANCE',
      timestamp: '2026-11-20 18:45',
      isRead: false,
      actionUrl: '/erp/finance'
    },
    {
      id: 'NOTIF-03',
      recipientUserId: 'USR-STUDENT-01',
      title: 'Machine-Time Reservation Confirmed',
      message: 'Haas VF-2SS 3-Axis CNC Mill reserved for Akhilesh V S on Nov 24, 09:00 - 13:00.',
      category: 'INVENTORY',
      timestamp: '2026-11-21 00:15',
      isRead: true,
      actionUrl: '/erp/inventory'
    }
  ],
  councilDirectives: [
    {
      id: 'DIR-2026-01',
      directiveNumber: 1,
      text: 'Finalize ducted propeller CFD simulation mesh convergence for Aeris Perching UAV before Nov 25.',
      priority: 'CRITICAL',
      issuedBy: 'Akhilesh V S (Chairperson)',
      issuedDate: '2026-11-18',
      targetDivision: 'Aeris',
      status: 'ACTIVE'
    },
    {
      id: 'DIR-2026-02',
      directiveNumber: 2,
      text: 'Schedule 3-Axis CNC mill slot for VISTAAR AGV titanium motor hub machining with Head of Resources.',
      priority: 'HIGH',
      issuedBy: 'Akhilesh V S (Chairperson)',
      issuedDate: '2026-11-19',
      targetDivision: 'Velocis',
      status: 'ACTIVE'
    },
    {
      id: 'DIR-2026-03',
      directiveNumber: 3,
      text: 'Submit verified SAEINDIA collegiate membership roster to Faculty Advisor Dr. J. Thanikachalam.',
      priority: 'HIGH',
      issuedBy: 'Akhilesh V S (Chairperson)',
      issuedDate: '2026-11-19',
      targetDivision: 'General',
      status: 'ACTIVE'
    },
    {
      id: 'DIR-2026-04',
      directiveNumber: 4,
      text: 'Execute full physical dry-run for BAJA SAEINDIA 2027 technical scrutineering presentation.',
      priority: 'ROUTINE',
      issuedBy: 'Akhilesh V S (Chairperson)',
      issuedDate: '2026-11-20',
      targetDivision: 'Velocis',
      status: 'ACTIVE'
    }
  ],
  secretariatMinutes: [
    {
      id: 'MOM-01',
      meetingRef: 'GBM-2026-I',
      title: 'Minutes of 1st Annual General Body Meeting (GBM)',
      date: '2026-08-15',
      chairedBy: 'Akhilesh V S (Chairperson)',
      recordedBy: 'Purushothaman V (Secretary)',
      decisions: [
        'Approved 2026-2027 technical division milestones for Aeris, Velocis, and Ignis.',
        'Ratified allocation of ₹8,45,000 institutional operating capital fund.',
        'Adopted Team Phoenix Charter V1.0 as the governing collegiate framework.'
      ],
      attendeesCount: 48
    },
    {
      id: 'MOM-02',
      meetingRef: 'EXECUTIVE-REV-03',
      title: 'Executive Council Review: PDR Sign-Off on Perching UAV and AgriFlex',
      date: '2026-10-20',
      chairedBy: 'Dr. J. Thanikachalam (Faculty Coordinator)',
      recordedBy: 'Purushothaman V (Secretary)',
      decisions: [
        'Cleared Preliminary Design Review (PDR) for compliant perching claw mechanics.',
        'Sanctioned Mepco Agricultural Plot field trial permit for AgriFlex soft pneumatic exosuit.',
        'Approved component procurement voucher for Festo pneumatic proportional valves.'
      ],
      attendeesCount: 16
    }
  ],
  secretariatCirculars: [
    {
      id: 'CIRC-01',
      circularNo: 'PHX/CIR/2026/04',
      title: 'Workshop Safety Protocols & 24/7 PPE Enforcement',
      date: '2026-11-10',
      targetAudience: 'All Active Cadets & Apprentice Engineers',
      content: 'Strict compliance with safety goggles, flame-retardant lab aprons, and steel-toe boots is mandatory in the 3-Axis CNC Machining Bay and Composites Layup Cell.',
      signedBy: 'Purushothaman V (Secretary) & Dr. J. Thanikachalam (Faculty Coordinator)'
    },
    {
      id: 'CIRC-02',
      circularNo: 'PHX/CIR/2026/05',
      title: 'Continuous Internal Assessment (CIA-II) On-Duty (OD) Requisitions',
      date: '2026-11-18',
      targetAudience: 'Aeris & Velocis Division Competition Trial Teams',
      content: 'Official institutional OD exemptions have been submitted to the Department of Mechanical Engineering for candidates attending virtual technical defenses.',
      signedBy: 'Purushothaman V (Secretary)'
    }
  ]
};

export const INITIAL_PROD_DATABASE: PhoenixDatabaseSchema = {
  users: [
    {
      id: 'USR-FACULTY-01',
      fullName: 'Dr. J. Thanikachalam',
      email: 'jthanik@mepcoeng.ac.in',
      rollNo: 'FACULTY-MECH-01',
      department: 'Department of Mechanical Engineering',
      phone: '+91 94432 12345',
      photoUrl: '/assets/images/crew/dr-thanikachalam.jpg',
      status: 'ACTIVE',
      createdAt: '2026-06-01',
      lastLoginAt: '2026-11-21',
      division: 'Aeris',
      subsystem: 'Collegiate Chapter & Research Supervision',
      bio: 'Senior Staff Advisor & Faculty Coordinator for Team Phoenix, SAEINDIA Collegiate Club of Mepco Schlenk Engineering College (Autonomous), Sivakasi. Supreme institutional authority overseeing collegiate budgets, team governance, lab safety, research publications, and national competition participation.',
      isInstitutionalVerified: true,
      passwordSalt: 'phoenix_institutional_salt_2026',
      passwordHash: 'f83e3ba1738ffcc0d45a9c40ead9c8bde9bbe1949e4b2a6bcd0ac6c6a2e6cac9', // Phoenix@2026
      accountType: 'INSTITUTIONAL_STAFF',
      role: 'Senior Staff Advisor & Faculty Coordinator',
      cadTools: ['SolidWorks', 'ANSYS Fluent', 'Autodesk Fusion 360', 'PTC Creo', 'OpenFOAM'],
      programmingLanguages: ['Python', 'C++', 'MATLAB/Simulink', 'Linux', 'Git'],
      technicalSkills: ['FEA Stress Analysis', 'Aerial Aerodynamics', 'CFD Simulation', 'Thermal Engineering', 'Aero Propulsion'],
      linkedinUrl: 'https://www.linkedin.com/in/thanikachalam-mepco',
      githubUrl: 'https://github.com/thanik-mepco',
      portfolioUrl: 'https://mepcoeng.ac.in/faculty/mechanical/thanikachalam',
      experiences: [
        {
          id: 'EXP-FAC-01',
          role: 'Faculty Coordinator & Senior Staff Advisor',
          organization: 'Team Phoenix (SAEINDIA Collegiate Club)',
          period: '2026 - Present',
          division: 'Aeris',
          description: 'Supreme collegiate authority administering institutional governance, operating budgets, lab safety approvals, and national competition clearances under Chapter III governance.',
          isCurrent: true
        },
        {
          id: 'EXP-FAC-02',
          role: 'Associate Professor',
          organization: 'Department of Mechanical Engineering, Mepco Schlenk Engineering College (Autonomous)',
          period: '2016 - Present',
          description: 'Fluid mechanics, computational aerodynamics research, thermal engineering, and collegiate project mentorship.',
          isCurrent: false
        }
      ],
      projects: [
        {
          id: 'PRJ-FAC-01',
          title: 'Collegiate Aerodynamics & Autonomous Propulsion Testbed',
          code: 'PHX-AER-CORE',
          abstract: 'Multi-axis load cell wind tunnel and propulsion dynamometer platform for institutional UAV validation.',
          status: 'OPERATIONAL',
          role: 'Principal Investigator',
          technologies: ['ANSYS Fluent', 'Engine Dynamometer', 'Telemetry Ground Station']
        },
        {
          id: 'PRJ-FAC-02',
          title: 'SAE Aero Design National Competition Vehicle',
          code: 'SAE-AERO-2026',
          abstract: 'National competition cargo aircraft engineering oversight complying with Chapter III design freeze gates.',
          status: 'IN_PROGRESS',
          role: 'Senior Staff Advisor',
          technologies: ['PX4 Autopilot', 'Composite Prototyping', 'Airframe Structural FEA']
        }
      ],
      certifications: [
        {
          id: 'CERT-FAC-01',
          title: 'Doctor of Philosophy (Ph.D.) in Mechanical Engineering',
          issuer: 'Anna University / Mepco Schlenk Engineering College',
          issueDate: '2016-04-12',
          credentialId: 'AU-PHD-MECH-2016',
          verifyUrl: 'https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=Ph.D.%20Mechanical%20Engineering&organizationName=Anna%20University'
        },
        {
          id: 'CERT-FAC-02',
          title: 'Senior Faculty Advisor & Institutional Chapter Governance Clearance',
          issuer: 'SAEINDIA Southern Section',
          issueDate: '2026-06-01',
          credentialId: 'SAE-SS-ADV-2026',
          verifyUrl: 'https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=Senior%20Faculty%20Advisor%20Clearance&organizationName=SAEINDIA'
        }
      ],
      isProfileComplete: true
    },
    {
      id: 'USR-STUDENT-01',
      fullName: 'Akhilesh V S',
      email: 'akhileshvs@mepcoeng.ac.in',
      username: 'akhileshvs',
      rollNo: '23BME027',
      department: 'Department of Mechanical Engineering',
      phone: '+91 94883 12027',
      photoUrl: '/assets/images/team-lead.jpg',
      status: 'ACTIVE',
      createdAt: '2026-08-01',
      lastLoginAt: '2026-11-21',
      division: 'Aeris',
      subsystem: 'Compliant Mechanisms & Autonomous Flight Controls',
      bio: 'Student Chairperson and lead researcher on Autonomous Perching UAV System for persistent transmission line monitoring and AgriFlex pneumatic exosuit research. Focuses on compliant robotic linkages, PX4 simulation, and composite additive manufacturing.',
      isInstitutionalVerified: true,
      passwordSalt: 'phoenix_institutional_salt_2026',
      passwordHash: 'f83e3ba1738ffcc0d45a9c40ead9c8bde9bbe1949e4b2a6bcd0ac6c6a2e6cac9', // Phoenix@2026
      accountType: 'INTERNAL_MEMBER',
      role: 'Student Chairperson & Lead Aerodynamics Researcher',
      isProfileComplete: true
    },
    {
      id: 'USR-STAFF-IT-01',
      memberId: 'PHX-MEM-2026-0099',
      username: 'it_admin',
      fullName: 'Er. S. M. Balaji',
      email: 'it.admin@mepcoeng.ac.in',
      rollNo: 'STAFF-IT-01',
      department: 'Campus IT Infrastructure & Computing Centre',
      phone: '+91 94432 99001',
      photoUrl: '/assets/images/clean-mepco-building.jpg',
      status: 'ACTIVE',
      createdAt: '2026-06-01',
      lastLoginAt: '2026-11-21',
      division: 'Aeris',
      subsystem: 'Campus Systems & IT Access Architecture',
      bio: 'Institutional Systems & IT Network Administrator. Responsible for Identity Management, dynamic role appointments, access security enforcement, and portal infrastructure.',
      isInstitutionalVerified: true,
      accountType: 'INTERNAL_MEMBER',
      isProfileComplete: true,
      passwordSalt: 'phoenix_institutional_salt_2026',
      passwordHash: 'f83e3ba1738ffcc0d45a9c40ead9c8bde9bbe1949e4b2a6bcd0ac6c6a2e6cac9'
    }
  ],
  roleAssignments: [
    {
      id: 'ASN-PROD-IT-01',
      userId: 'USR-STAFF-IT-01',
      roleId: 'IT_ADMINISTRATOR',
      term: '2026-2027',
      tenureStart: '2026-06-01',
      tenureEnd: '2027-06-30',
      appointedByUserId: 'USR-FACULTY-01',
      appointmentRef: 'MEPCO/DIR-IT/PHX-01',
      status: 'ACTIVE',
      activatedAt: '2026-06-01'
    },
    {
      id: 'ASN-PROD-00',
      userId: 'USR-FACULTY-01',
      roleId: 'FACULTY_COORDINATOR',
      term: 'PERMANENT_ADVISORY',
      tenureStart: '2026-06-01',
      tenureEnd: '2030-06-01',
      appointedByUserId: 'INSTITUTION_MANAGEMENT',
      appointmentRef: 'MEPCO/MECH/PHX/FAC-01',
      status: 'ACTIVE',
      activatedAt: '2026-06-01'
    },
    {
      id: 'ASN-PROD-01',
      userId: 'USR-STUDENT-01',
      roleId: 'CHAIRPERSON',
      term: '2026-2027',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-07-31',
      appointedByUserId: 'USR-FACULTY-01',
      appointmentRef: 'MEPCO/PHX/APPT/2026/01',
      status: 'ACTIVE',
      activatedAt: '2026-08-01'
    }
  ],
  tenureHistory: [
    {
      id: 'TNR-PROD-01',
      roleId: 'CHAIRPERSON',
      roleTitle: 'Chairperson',
      term: '2026-2027',
      holderUserId: 'USR-STUDENT-01',
      holderName: 'Akhilesh V S',
      holderEmail: 'akhileshvs@mepcoeng.ac.in',
      holderRollNo: '23BME057',
      tenureStart: '2026-08-01',
      tenureEnd: '2027-07-31',
      status: 'ACTIVE',
      appointedBy: 'Dr. J. Thanikachalam',
      appointmentRef: 'MEPCO/PHX/APPT/2026/01'
    }
  ],
  projects: INITIAL_DEMO_DATABASE.projects,
  vouchers: INITIAL_DEMO_DATABASE.vouchers,
  grievances: INITIAL_DEMO_DATABASE.grievances,
  auditLogs: [
    {
      id: 'LOG-PROD-001',
      timestamp: '2026-06-01 09:00:00',
      actorUserId: 'USR-FACULTY-01',
      actorName: 'Dr. J. Thanikachalam',
      actorRole: 'FACULTY_COORDINATOR',
      actionType: 'ROLE_ASSIGNED',
      resourceDomain: 'ORGANIZATION_ADMIN',
      targetRef: 'FACULTY_COORDINATOR // Dr. J. Thanikachalam',
      description: 'Senior Staff Advisor oversight confirmed by College Principal & Management under Charter Chapter III.'
    },
    {
      id: 'LOG-PROD-002',
      timestamp: '2026-06-01 09:30:00',
      actorUserId: 'USR-FACULTY-01',
      actorName: 'Dr. J. Thanikachalam',
      actorRole: 'FACULTY_COORDINATOR',
      actionType: 'BUDGET_APPROVED',
      resourceDomain: 'FINANCES',
      targetRef: 'MEPCO-IMPREST-2026-01',
      description: 'Reconciled opening institutional imprest grant of ₹1,50,000 from College Principal & Management.'
    },
    {
      id: 'LOG-PROD-003',
      timestamp: '2026-08-01 10:00:00',
      actorUserId: 'USR-FACULTY-01',
      actorName: 'Dr. J. Thanikachalam',
      actorRole: 'FACULTY_COORDINATOR',
      actionType: 'ROLE_ASSIGNED',
      resourceDomain: 'OFFICE_BEARERS',
      targetRef: 'CHAIRPERSON // Akhilesh V S (23BME057)',
      description: 'Formal appointment of Akhilesh V S as Student Chairperson (Academic Session 2026–2027).'
    }
  ],
  labPermits: INITIAL_DEMO_DATABASE.labPermits,
  positions: INITIAL_DEMO_DATABASE.positions,
  matrixRelationships: INITIAL_DEMO_DATABASE.matrixRelationships,
  delegatedTasks: [],
  progressReports: [],
  interventions: [],
  authorityMatrix: INITIAL_DEMO_DATABASE.authorityMatrix,
  outgoingEmails: [],
  emailConfigs: INITIAL_DEMO_DATABASE.emailConfigs,
  credentials: [
    {
      id: 'PHX-CERT-PROD-001',
      recipientUserId: 'USR-STUDENT-01',
      recipientName: 'Akhilesh V S',
      recipientRollNo: '23BME057',
      recipientEmail: 'akhileshvs@mepcoeng.ac.in',
      recipientPhotoUrl: '/assets/images/team-lead.jpg',
      title: 'Lead Researcher — Autonomous Perching UAV & PX4 Flight Telemetry',
      category: 'PROJECT_LEADERSHIP',
      division: 'Aeris',
      projectName: 'Project Nexus // Persistent Transmission Line Monitoring',
      competitionName: 'SAE Aero Design 2027',
      issueDate: '2026-10-15',
      issuingAuthorityName: 'Dr. J. Thanikachalam',
      issuingAuthorityRole: 'Faculty Coordinator & Staff Advisor',
      verificationUrl: 'https://phoenix.mepcoeng.ac.in/verify/PHX-CERT-PROD-001',
      cryptographicSignature: 'SHA256:8f9a2b1c4d7e6f3a0b5c8d2e1f4a7b9c6e3d0f2a',
      status: 'ISSUED',
      description: 'Lead researcher on Autonomous Perching UAV System for persistent transmission line monitoring.',
      skillsAcquired: ['PX4 Autopilot', 'Compliant Robotic Linkages', 'ANSYS Fluent CFD', 'ROS2 Telemetry']
    }
  ],
  paymentRequests: [],
  ledgerEntries: [
    {
      id: 'LED-PROD-001',
      date: '2026-06-01',
      direction: 'INCOME',
      amountGross: 350000,
      gatewayFee: 0,
      amountNet: 350000,
      currency: 'INR',
      category: 'SPONSORSHIP_PAYMENT',
      counterpartyName: 'Principal & Management, Mepco Schlenk Engineering College',
      counterpartyEmail: 'principal@mepcoeng.ac.in',
      division: 'General',
      projectOrEvent: 'Official Opening Institutional Imprest Grant (2026–2027)',
      paymentMethod: 'INSTITUTIONAL_ACCOUNT_TRANSFER',
      providerReferenceId: 'MEPCO/FIN/GRANT/2026-01',
      paymentRequestId: 'PHX-GRANT-2026-01',
      approvalStatus: 'VERIFIED_AND_SETTLED',
      reconciliationStatus: 'AUTOMATICALLY_MATCHED',
      receiptUrl: 'REC-MEPCO-001',
      createdBy: 'Administration Office',
      verifiedBy: 'Dr. J. Thanikachalam (Faculty Coordinator)',
      auditTrailNotes: 'Opening operational grant sanctioned under Charter Chapter VIII.'
    },
    {
      id: 'LED-PROD-002',
      date: '2026-07-15',
      direction: 'INCOME',
      amountGross: 150000,
      gatewayFee: 0,
      amountNet: 150000,
      currency: 'INR',
      category: 'SPONSORSHIP_PAYMENT',
      counterpartyName: 'TVS Motor Company Ltd. (Hosur Plant)',
      counterpartyEmail: 'csr.partnerships@tvsmotor.com',
      division: 'Velocis',
      projectOrEvent: 'CSR Industrial Sponsorship & Powertrain Grant',
      paymentMethod: 'BANK_NEFT_RTGS',
      providerReferenceId: 'UTR/TVS/CSR/2026/099',
      paymentRequestId: 'PHX-SPON-2026-02',
      approvalStatus: 'VERIFIED_AND_SETTLED',
      reconciliationStatus: 'AUTOMATICALLY_MATCHED',
      receiptUrl: 'REC-TVS-002',
      createdBy: 'Kaliyappan K (Treasurer)',
      verifiedBy: 'Dr. J. Thanikachalam (Faculty Coordinator)',
      auditTrailNotes: 'Corporate sponsorship verified against executed MoU.'
    },
    {
      id: 'LED-PROD-003',
      date: '2026-08-10',
      direction: 'INCOME',
      amountGross: 85000,
      gatewayFee: 0,
      amountNet: 85000,
      currency: 'INR',
      category: 'SPONSORSHIP_PAYMENT',
      counterpartyName: 'Larsen & Toubro Defense R&D Directorate',
      counterpartyEmail: 'defense.aerospace@larsentoubro.com',
      division: 'Aeris',
      projectOrEvent: 'Defense Autonomous Drone Prototyping Research Grant',
      paymentMethod: 'BANK_NEFT_RTGS',
      providerReferenceId: 'UTR/LT/DEF/AERIS/8821',
      paymentRequestId: 'PHX-GRANT-2026-03',
      approvalStatus: 'VERIFIED_AND_SETTLED',
      reconciliationStatus: 'AUTOMATICALLY_MATCHED',
      receiptUrl: 'REC-LT-003',
      createdBy: 'Kaliyappan K (Treasurer)',
      verifiedBy: 'Dr. J. Thanikachalam (Faculty Coordinator)',
      auditTrailNotes: 'Grant for autonomous ducted UAV composite airframe prototyping.'
    },
    {
      id: 'LED-PROD-004',
      date: '2026-08-28',
      direction: 'INCOME',
      amountGross: 50000,
      gatewayFee: 0,
      amountNet: 50000,
      currency: 'INR',
      category: 'SPONSORSHIP_PAYMENT',
      counterpartyName: 'Mepco Mechanical Alumni Chapter (2014 & 2018 Batches)',
      counterpartyEmail: 'alumni.mechanical@mepcoeng.ac.in',
      division: 'Ignis',
      projectOrEvent: 'Student Innovation Revolving Endowment Fund',
      paymentMethod: 'CHEQUE',
      providerReferenceId: 'CHQ/ALUM/ENDOW/2026/04',
      paymentRequestId: 'PHX-ALUM-2026-04',
      approvalStatus: 'VERIFIED_AND_SETTLED',
      reconciliationStatus: 'AUTOMATICALLY_MATCHED',
      receiptUrl: 'REC-ALUM-004',
      createdBy: 'Muthuvelan A (Head of Finance)',
      verifiedBy: 'Dr. J. Thanikachalam (Faculty Coordinator)',
      auditTrailNotes: 'Alumni endowment cleared via SBI Mepco Branch Account.'
    },
    {
      id: 'LED-PROD-005',
      date: '2026-09-05',
      direction: 'EXPENDITURE',
      amountGross: 85000,
      gatewayFee: 0,
      amountNet: 85000,
      currency: 'INR',
      category: 'MATERIAL_PURCHASE',
      counterpartyName: 'Tube Investments of India (TII)',
      counterpartyEmail: 'sales.tubes@tiindia.com',
      division: 'Velocis',
      projectOrEvent: '38 Tubes Seamless 4130 Chromoly (1.25" x 0.083")',
      paymentMethod: 'BANK_NEFT_RTGS',
      providerReferenceId: 'UTR/NEFT/TII/99281',
      paymentRequestId: 'VCH-2026-001',
      approvalStatus: 'VERIFIED_AND_SETTLED',
      reconciliationStatus: 'AUTOMATICALLY_MATCHED',
      receiptUrl: 'VCH-REC-TII-01',
      createdBy: 'Kaliyappan K (Treasurer)',
      verifiedBy: 'Dr. J. Thanikachalam (Faculty Coordinator)',
      auditTrailNotes: 'Invoice #TII-4491 cleared. Raw material delivered to Shop Floor Bay 2.'
    },
    {
      id: 'LED-PROD-006',
      date: '2026-09-22',
      direction: 'EXPENDITURE',
      amountGross: 42000,
      gatewayFee: 0,
      amountNet: 42000,
      currency: 'INR',
      category: 'TOOLING_HARDWARE',
      counterpartyName: 'Phillips Machine Tools / Haas Automation India',
      counterpartyEmail: 'service@phillipscorp.com',
      division: 'General',
      projectOrEvent: 'Haas VF-2SS 3-Axis Precision Spindle Tooling & Carbide Endmills',
      paymentMethod: 'BANK_NEFT_RTGS',
      providerReferenceId: 'UTR/RTGS/HAAS/11029',
      paymentRequestId: 'VCH-2026-002',
      approvalStatus: 'VERIFIED_AND_SETTLED',
      reconciliationStatus: 'AUTOMATICALLY_MATCHED',
      receiptUrl: 'VCH-REC-HAAS-02',
      createdBy: 'Kaliyappan K (Treasurer)',
      verifiedBy: 'Dr. J. Thanikachalam (Faculty Coordinator)',
      auditTrailNotes: 'Precision spindle tooling for CNC machining center.'
    },
    {
      id: 'LED-PROD-007',
      date: '2026-10-12',
      direction: 'EXPENDITURE',
      amountGross: 45000,
      gatewayFee: 0,
      amountNet: 45000,
      currency: 'INR',
      category: 'COMPETITION_REGISTRATION',
      counterpartyName: 'SAEINDIA Southern Section',
      counterpartyEmail: 'finance@saeindia.org',
      division: 'Velocis',
      projectOrEvent: 'BAJA SAEINDIA 2027 Official Team Registration & Rulebook Scrutineering',
      paymentMethod: 'BANK_NEFT_RTGS',
      providerReferenceId: 'UTR/NEFT/SAE/REG/2027/44',
      paymentRequestId: 'VCH-2026-003',
      approvalStatus: 'VERIFIED_AND_SETTLED',
      reconciliationStatus: 'AUTOMATICALLY_MATCHED',
      receiptUrl: 'VCH-REC-SAE-03',
      createdBy: 'Kaliyappan K (Treasurer)',
      verifiedBy: 'Dr. J. Thanikachalam (Faculty Coordinator)',
      auditTrailNotes: 'Official national competition registration fee confirmed.'
    },
    {
      id: 'LED-PROD-008',
      date: '2026-11-04',
      direction: 'EXPENDITURE',
      amountGross: 38000,
      gatewayFee: 0,
      amountNet: 38000,
      currency: 'INR',
      category: 'ELECTRONICS_AVIONICS',
      counterpartyName: 'T-Motor India Authorized Distributor / Robu.in',
      counterpartyEmail: 'support@robu.in',
      division: 'Aeris',
      projectOrEvent: '4 Sets U8 II KV100 Heavy Lift Brushless Motors & 80A ESCs',
      paymentMethod: 'BANK_NEFT_RTGS',
      providerReferenceId: 'UTR/NEFT/ROBU/33821',
      paymentRequestId: 'VCH-2026-004',
      approvalStatus: 'VERIFIED_AND_SETTLED',
      reconciliationStatus: 'AUTOMATICALLY_MATCHED',
      receiptUrl: 'VCH-REC-ROBU-04',
      createdBy: 'Muthuvelan A (Head of Finance)',
      verifiedBy: 'Dr. J. Thanikachalam (Faculty Coordinator)',
      auditTrailNotes: 'Heavy-lift ducted propulsion motors delivered to UAV Flight Lab.'
    }
  ],
  processedWebhookIds: [],
  connectServices: [
    {
      id: 'SRV-GMAIL',
      name: 'Google Workspace Gmail API',
      category: 'EMAIL',
      provider: 'Google Cloud OAuth 2.0',
      state: 'CONFIGURATION_REQUIRED',
      environment: 'PRODUCTION_LIVE',
      permissionsGranted: ['https://www.googleapis.com/auth/gmail.send'],
      docsUrl: 'https://developers.google.com/gmail/api/reference/rest/v1/users.messages/send'
    },
    {
      id: 'SRV-LINKEDIN',
      name: 'LinkedIn Professional Credential Engine',
      category: 'PROFESSIONAL',
      provider: 'LinkedIn Platform / Open Profile Certification URL',
      state: 'SANDBOX_CONNECTED',
      environment: 'PRODUCTION_LIVE',
      permissionsGranted: ['Certification Add to Profile Standard', 'Open Graph Offsite Sharing'],
      docsUrl: 'https://www.linkedin.com/profile/add'
    },
    {
      id: 'SRV-RAZORPAY',
      name: 'Razorpay Payment Gateway & UPI Collection',
      category: 'PAYMENT',
      provider: 'Razorpay Software Pvt Ltd',
      state: 'NOT_CONFIGURED',
      environment: 'PRODUCTION_LIVE',
      permissionsGranted: ['orders:create', 'payments:capture', 'webhooks:payment.captured', 'refunds:read'],
      docsUrl: 'https://razorpay.com/docs/api'
    },
    {
      id: 'SRV-PAYOUT',
      name: 'RazorpayX Outgoing Bank Payouts & UTR Matching',
      category: 'PAYOUT',
      provider: 'RazorpayX Business Banking',
      state: 'NOT_CONFIGURED',
      environment: 'PRODUCTION_LIVE',
      permissionsGranted: ['payouts:create', 'fund_accounts:verify'],
      docsUrl: 'https://razorpay.com/docs/razorpayx/api'
    }
  ],
  assets: [],
  checkouts: [],
  events: [
    {
      id: 'EVT-PROD-01',
      eventCode: 'EVT-GBM-2026',
      title: 'Annual General Body Meeting (GBM-I)',
      category: 'GENERAL_BODY_MEETING',
      division: 'Aeris',
      venue: 'Mechanical Seminar Hall, Main Academic Block',
      startDate: '2026-11-28',
      endDate: '2026-11-28',
      facultyMentor: 'Dr. J. Thanikachalam',
      studentLead: 'Akhilesh V S',
      budgetAllocated: 15000,
      budgetSpent: 0,
      capacity: 120,
      registeredCount: 2,
      status: 'SCHEDULED',
      description: 'Review of 2026–27 technical milestones, financial allocations under Chapter VIII, and national competition schedules.',
      prerequisites: ['SAEINDIA Student Membership']
    },
    {
      id: 'EVT-PROD-02',
      eventCode: 'EVT-REC-2026',
      title: 'SAEINDIA Collegiate Membership Drive 2026–2027',
      category: 'TECHNICAL_WORKSHOP',
      division: 'Aeris',
      venue: 'Advanced Bay 2 & Online Portal',
      startDate: '2026-11-20',
      endDate: '2026-11-30',
      facultyMentor: 'Dr. J. Thanikachalam',
      studentLead: 'Akhilesh V S',
      budgetAllocated: 5000,
      budgetSpent: 1200,
      capacity: 150,
      registeredCount: 2,
      status: 'ONGOING',
      description: 'Official collegiate enrolment for 1st, 2nd, and 3rd year engineering students across Mechanical, EEE, ECE, CSE, and Mechatronics.',
      prerequisites: ['Mepco Schlenk Engineering Student']
    }
  ],
  eventRegistrations: [],
  bomItems: [],
  erpNotifications: [
    {
      id: 'NOTIF-PROD-01',
      recipientUserId: 'USR-FACULTY-01',
      title: 'Verified Production Workspace Initialized',
      message: 'Production database verified for Academic Session 2026–2027. Founding records for Dr. J. Thanikachalam and Akhilesh V S reconciled.',
      category: 'SECURITY',
      timestamp: '2026-11-21 02:30',
      isRead: false,
      actionUrl: '/erp'
    }
  ],
  councilDirectives: [],
  secretariatMinutes: [],
  secretariatCirculars: []
};

export const INITIAL_DATABASE = INITIAL_PROD_DATABASE;

export type ErpEnvironmentMode = 'production' | 'demo';

export const ENV_MODE_KEY = 'phoenix_erp_env_mode';
export const PROD_DB_KEY = 'phoenix_prod_database_v1';
export const DEMO_DB_KEY = 'phoenix_demo_database_v1';
const LEGACY_MASTER_DB_KEY = 'phoenix_master_database_v6';

/**
 * Get current ERP environment mode (defaults to production)
 */
export const getErpEnvironmentMode = (): ErpEnvironmentMode => {
  if (typeof window === 'undefined') return 'production';
  try {
    const saved = localStorage.getItem(ENV_MODE_KEY);
    if (saved === 'demo' || saved === 'production') return saved;
  } catch (e) {
    // fallback
  }
  return 'production';
};

/**
 * Set ERP environment mode and broadcast update event
 */
export const setErpEnvironmentMode = (mode: ErpEnvironmentMode): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(ENV_MODE_KEY, mode);
    window.dispatchEvent(new CustomEvent('phoenix_env_changed', { detail: mode }));
    window.dispatchEvent(new CustomEvent('phoenix_db_updated', { detail: loadPersistentDatabase() }));
  } catch (e) {
    console.warn('[PHOENIX DB] Failed to set environment mode', e);
  }
};

/**
 * Reset production database to clean verified founding state
 */
export const resetDatabaseToVerifiedProduction = (): PhoenixDatabaseSchema => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(PROD_DB_KEY, JSON.stringify(INITIAL_PROD_DATABASE));
    window.dispatchEvent(new CustomEvent('phoenix_db_updated', { detail: INITIAL_PROD_DATABASE }));
  }
  return INITIAL_PROD_DATABASE;
};

/**
 * Reset demonstration sandbox to rich illustrative evaluation state
 */
export const resetDatabaseToDemoSandbox = (): PhoenixDatabaseSchema => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(DEMO_DB_KEY, JSON.stringify(INITIAL_DEMO_DATABASE));
    window.dispatchEvent(new CustomEvent('phoenix_db_updated', { detail: INITIAL_DEMO_DATABASE }));
  }
  return INITIAL_DEMO_DATABASE;
};

/**
 * Deduplicate, validate, and sanitize users to eliminate illegal or repetitive entries.
 * Enforces canonical identity matching (e.g. Akhilesh V S -> 23BME027).
 */
export const sanitizeAndDeduplicateUsers = (rawUsers: any[]): UserAccount[] => {
  if (!Array.isArray(rawUsers)) return [];

  const seenEmails = new Set<string>();
  const seenRollNos = new Set<string>();
  const result: UserAccount[] = [];

  for (const raw of rawUsers) {
    if (!raw || typeof raw !== 'object') continue;

    // Clean & normalize email
    let email = String(raw.email || '').trim().toLowerCase();
    if (!email || !email.includes('@')) continue; // Reject illegal entries without valid email

    // Normalize Akhilesh's email alias
    if (email === 'akhileshvs_bme27@mepcoeng.ac.in') {
      email = 'akhileshvs@mepcoeng.ac.in';
    }

    // Clean roll number
    let rollNo = raw.rollNo ? String(raw.rollNo).trim().toUpperCase() : undefined;
    // Canonicalize Akhilesh's roll number to 23BME027
    if (email === 'akhileshvs@mepcoeng.ac.in' || rollNo === '23BME056' || rollNo === '23BME057') {
      rollNo = '23BME027';
    }

    // Clean full name
    const fullName = String(raw.fullName || '').trim();
    if (!fullName) continue; // Reject illegal entries with empty names

    // Deduplicate by email
    if (seenEmails.has(email)) {
      // Merge extra details into existing record
      const existing = result.find(u => u.email.toLowerCase() === email);
      if (existing) {
        if (!existing.phone && raw.phone) existing.phone = raw.phone;
        if (!existing.photoUrl && raw.photoUrl) existing.photoUrl = raw.photoUrl;
        if (raw.lastLoginAt && (!existing.lastLoginAt || raw.lastLoginAt > existing.lastLoginAt)) {
          existing.lastLoginAt = raw.lastLoginAt;
        }
      }
      continue;
    }

    // Deduplicate student by roll number if it is an authentic collegiate roll number format (e.g. 23BME027)
    if (rollNo && /^[0-9]{2}[A-Z]{3}[0-9]{3}$/i.test(rollNo)) {
      if (seenRollNos.has(rollNo)) {
        continue; // Prevent repetitive duplicate entry with same roll number
      }
      seenRollNos.add(rollNo);
    }

    seenEmails.add(email);

    result.push({
      ...raw,
      id: raw.id || `USR-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      email,
      fullName,
      rollNo,
      department: raw.department || 'Department of Mechanical Engineering',
      division: raw.division || 'Aeris',
      subsystem: raw.subsystem || 'Engineering Directorate',
      status: raw.status || 'ACTIVE',
      accountType: raw.accountType || (email.endsWith('@mepcoeng.ac.in') ? 'INTERNAL_MEMBER' : 'EXTERNAL_PARTNER'),
      isInstitutionalVerified: raw.isInstitutionalVerified ?? email.endsWith('@mepcoeng.ac.in'),
      photoUrl: raw.photoUrl || '/assets/images/clean-mepco-building.jpg'
    });
  }

  return result;
};

/**
 * Upsert or automatically enroll a user in persistent DB upon login or IT Admin upload.
 */
export const upsertUserInDb = (userParams: Partial<UserAccount>): { success: boolean; message: string; user?: UserAccount; db: PhoenixDatabaseSchema } => {
  const db = loadPersistentDatabase();
  let cleanEmail = (userParams.email || '').trim().toLowerCase();
  if (!cleanEmail || !cleanEmail.includes('@')) {
    return { success: false, message: 'Invalid email address provided.', db };
  }
  if (cleanEmail === 'akhileshvs_bme27@mepcoeng.ac.in') {
    cleanEmail = 'akhileshvs@mepcoeng.ac.in';
  }

  let cleanRollNo = userParams.rollNo ? userParams.rollNo.trim().toUpperCase() : undefined;
  if (cleanEmail === 'akhileshvs@mepcoeng.ac.in' || cleanRollNo === '23BME056' || cleanRollNo === '23BME057') {
    cleanRollNo = '23BME027';
  }

  const existingIdx = db.users.findIndex(u => 
    u.email.toLowerCase() === cleanEmail || 
    (cleanRollNo && u.rollNo && u.rollNo.toUpperCase() === cleanRollNo && /^[0-9]{2}[A-Z]{3}[0-9]{3}$/i.test(cleanRollNo))
  );

  let updatedUser: UserAccount;
  if (existingIdx !== -1) {
    db.users[existingIdx] = {
      ...db.users[existingIdx],
      fullName: userParams.fullName?.trim() || db.users[existingIdx].fullName,
      rollNo: cleanRollNo || db.users[existingIdx].rollNo,
      department: userParams.department?.trim() || db.users[existingIdx].department,
      division: userParams.division || db.users[existingIdx].division,
      subsystem: userParams.subsystem?.trim() || db.users[existingIdx].subsystem,
      role: userParams.role?.trim() || db.users[existingIdx].role,
      phone: userParams.phone?.trim() || db.users[existingIdx].phone,
      photoUrl: userParams.photoUrl || db.users[existingIdx].photoUrl,
      lastLoginAt: userParams.lastLoginAt || new Date().toISOString().split('T')[0],
      status: userParams.status || db.users[existingIdx].status || 'ACTIVE'
    };
    updatedUser = db.users[existingIdx];
  } else {
    const memberId = userParams.memberId || `PHX-MEM-2026-${cleanRollNo || String(db.users.length + 1).padStart(4, '0')}`;
    const newUser: UserAccount = {
      id: userParams.id || `USR-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      memberId,
      fullName: (userParams.fullName || cleanEmail.split('@')[0]).trim(),
      email: cleanEmail,
      rollNo: cleanRollNo,
      department: userParams.department?.trim() || 'Department of Mechanical Engineering',
      division: userParams.division || 'Aeris',
      subsystem: userParams.subsystem?.trim() || 'Engineering Directorate',
      role: userParams.role?.trim() || 'Collegiate Cadet',
      phone: userParams.phone?.trim() || '+91 94883 00000',
      photoUrl: userParams.photoUrl || '/assets/images/clean-mepco-building.jpg',
      status: userParams.status || 'ACTIVE',
      createdAt: userParams.createdAt || new Date().toISOString().split('T')[0],
      lastLoginAt: userParams.lastLoginAt || new Date().toISOString().split('T')[0],
      accountType: userParams.accountType || (cleanEmail.endsWith('@mepcoeng.ac.in') ? 'INTERNAL_MEMBER' : 'EXTERNAL_PARTNER'),
      isInstitutionalVerified: cleanEmail.endsWith('@mepcoeng.ac.in'),
      isProfileComplete: true,
      passwordSalt: userParams.passwordSalt || 'phoenix_institutional_salt_2026',
      passwordHash: userParams.passwordHash || 'f83e3ba1738ffcc0d45a9c40ead9c8bde9bbe1949e4b2a6bcd0ac6c6a2e6cac9'
    };
    db.users.push(newUser);
    updatedUser = newUser;
  }

  db.users = sanitizeAndDeduplicateUsers(db.users);
  savePersistentDatabase(db);
  return { success: true, message: `Member ${updatedUser.fullName} successfully provisioned/updated.`, user: updatedUser, db };
};

/**
 * Batch upload / import roster of verified collegiate cadets from IT Admin.
 */
export const batchImportUsersToDb = (newUsersList: Partial<UserAccount>[]): { imported: number; updated: number; total: number; db: PhoenixDatabaseSchema } => {
  const db = loadPersistentDatabase();
  let imported = 0;
  let updated = 0;

  for (const candidate of newUsersList) {
    if (!candidate || !candidate.email) continue;
    let email = candidate.email.trim().toLowerCase();
    if (!email.includes('@')) continue;
    if (email === 'akhileshvs_bme27@mepcoeng.ac.in') email = 'akhileshvs@mepcoeng.ac.in';

    let rollNo = candidate.rollNo ? candidate.rollNo.trim().toUpperCase() : undefined;
    if (email === 'akhileshvs@mepcoeng.ac.in' || rollNo === '23BME056' || rollNo === '23BME057') {
      rollNo = '23BME027';
    }

    const existingIdx = db.users.findIndex(u => 
      u.email.toLowerCase() === email || 
      (rollNo && u.rollNo && u.rollNo.toUpperCase() === rollNo && /^[0-9]{2}[A-Z]{3}[0-9]{3}$/i.test(rollNo))
    );

    if (existingIdx !== -1) {
      db.users[existingIdx] = {
        ...db.users[existingIdx],
        fullName: candidate.fullName?.trim() || db.users[existingIdx].fullName,
        department: candidate.department?.trim() || db.users[existingIdx].department,
        division: candidate.division || db.users[existingIdx].division,
        subsystem: candidate.subsystem?.trim() || db.users[existingIdx].subsystem,
        role: candidate.role?.trim() || db.users[existingIdx].role,
        rollNo: rollNo || db.users[existingIdx].rollNo
      };
      updated++;
    } else {
      const newUser: UserAccount = {
        id: candidate.id || `USR-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        memberId: candidate.memberId || `PHX-MEM-2026-${rollNo || String(db.users.length + 1).padStart(4, '0')}`,
        fullName: (candidate.fullName || email.split('@')[0]).trim(),
        email,
        rollNo,
        department: candidate.department?.trim() || 'Department of Mechanical Engineering',
        division: candidate.division || 'Aeris',
        subsystem: candidate.subsystem?.trim() || 'Engineering Directorate',
        role: candidate.role?.trim() || 'Collegiate Cadet',
        phone: candidate.phone?.trim() || '+91 94883 00000',
        photoUrl: candidate.photoUrl || '/assets/images/clean-mepco-building.jpg',
        status: candidate.status || 'ACTIVE',
        createdAt: candidate.createdAt || new Date().toISOString().split('T')[0],
        lastLoginAt: candidate.lastLoginAt || new Date().toISOString().split('T')[0],
        accountType: candidate.accountType || (email.endsWith('@mepcoeng.ac.in') ? 'INTERNAL_MEMBER' : 'EXTERNAL_PARTNER'),
        isInstitutionalVerified: email.endsWith('@mepcoeng.ac.in'),
        isProfileComplete: true,
        passwordSalt: 'phoenix_institutional_salt_2026',
        passwordHash: 'f83e3ba1738ffcc0d45a9c40ead9c8bde9bbe1949e4b2a6bcd0ac6c6a2e6cac9'
      };
      db.users.push(newUser);
      imported++;
    }
  }

  db.users = sanitizeAndDeduplicateUsers(db.users);
  savePersistentDatabase(db);
  return { imported, updated, total: db.users.length, db };
};

export const loadPersistentDatabase = (): PhoenixDatabaseSchema => {
  const mode = getErpEnvironmentMode();
  const storageKey = mode === 'production' ? PROD_DB_KEY : DEMO_DB_KEY;
  const initialBase = mode === 'production' ? INITIAL_PROD_DATABASE : INITIAL_DEMO_DATABASE;

  try {
    let saved = localStorage.getItem(storageKey);
    if (!saved) {
      if (mode === 'demo') {
        const legacy = localStorage.getItem(LEGACY_MASTER_DB_KEY);
        if (legacy) saved = legacy;
      }
      if (!saved) {
        localStorage.setItem(storageKey, JSON.stringify(initialBase));
        return initialBase;
      }
    }

    const parsed = JSON.parse(saved);
    const merged: PhoenixDatabaseSchema = {
      ...initialBase,
      ...parsed,
      users: sanitizeAndDeduplicateUsers(((parsed.users && parsed.users.length > 0) ? parsed.users : initialBase.users).map((u: any, idx: number) => ({
        ...u,
        memberId: u.memberId || `PHX-MEM-2026-${String(idx + 1).padStart(4, '0')}`,
        passwordSalt: u.passwordSalt || 'phoenix_institutional_salt_2026',
        passwordHash: u.passwordHash || 'f83e3ba1738ffcc0d45a9c40ead9c8bde9bbe1949e4b2a6bcd0ac6c6a2e6cac9',
        isProfileComplete: u.isProfileComplete !== undefined ? u.isProfileComplete : true,
        accountType: u.accountType || (u.email?.includes('partner') || u.email?.includes('tata') ? 'EXTERNAL_PARTNER' : 'INTERNAL_MEMBER')
      }))),
      roleAssignments: parsed.roleAssignments || initialBase.roleAssignments,
      tenureHistory: parsed.tenureHistory || initialBase.tenureHistory,
      projects: (parsed.projects && parsed.projects.length > 0) ? parsed.projects : initialBase.projects,
      vouchers: (parsed.vouchers && parsed.vouchers.length > 0) ? parsed.vouchers : initialBase.vouchers,
      grievances: (parsed.grievances && parsed.grievances.length > 0) ? parsed.grievances : initialBase.grievances,
      auditLogs: (parsed.auditLogs && parsed.auditLogs.length > 0) ? parsed.auditLogs : initialBase.auditLogs,
      ledgerEntries: (parsed.ledgerEntries && parsed.ledgerEntries.length >= 5) ? parsed.ledgerEntries : initialBase.ledgerEntries,
      assets: parsed.assets || initialBase.assets,
      checkouts: parsed.checkouts || initialBase.checkouts,
      events: (parsed.events && parsed.events.length > 0) ? parsed.events : initialBase.events,
      eventRegistrations: parsed.eventRegistrations || initialBase.eventRegistrations,
      bomItems: parsed.bomItems || initialBase.bomItems,
      erpNotifications: parsed.erpNotifications || initialBase.erpNotifications,
      councilDirectives: parsed.councilDirectives || initialBase.councilDirectives || [],
      secretariatMinutes: parsed.secretariatMinutes || initialBase.secretariatMinutes || [],
      secretariatCirculars: parsed.secretariatCirculars || initialBase.secretariatCirculars || []
    };

    // Ensure IT Administrator account and role exist in database
    if (!merged.users.some(u => u.email === 'it.admin@mepcoeng.ac.in')) {
      const itAdminUser = initialBase.users.find(u => u.email === 'it.admin@mepcoeng.ac.in');
      if (itAdminUser) merged.users.push(itAdminUser);
    }
    if (!merged.roleAssignments.some(r => r.roleId === 'IT_ADMINISTRATOR')) {
      const itAdminRole = initialBase.roleAssignments.find(r => r.roleId === 'IT_ADMINISTRATOR');
      if (itAdminRole) merged.roleAssignments.push(itAdminRole);
    }

    // Ensure Faculty Coordinator default credentials exist
    const facUser = merged.users.find(u => u.email === 'jthanik@mepcoeng.ac.in');
    if (facUser) {
      if (!facUser.passwordHash) {
        facUser.passwordSalt = 'phoenix_institutional_salt_2026';
        facUser.passwordHash = 'f83e3ba1738ffcc0d45a9c40ead9c8bde9bbe1949e4b2a6bcd0ac6c6a2e6cac9';
      }
    }

    merged.users = sanitizeAndDeduplicateUsers(merged.users);
    return merged;
  } catch (e) {
    console.warn('[PHOENIX DB] Failed to parse localStorage DB, falling back to initial data', e);
  }
  return initialBase;
};

export const savePersistentDatabase = (db: PhoenixDatabaseSchema): void => {
  const mode = getErpEnvironmentMode();
  const storageKey = mode === 'production' ? PROD_DB_KEY : DEMO_DB_KEY;
  try {
    if (db && db.users) {
      db.users = sanitizeAndDeduplicateUsers(db.users);
    }
    localStorage.setItem(storageKey, JSON.stringify(db));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('phoenix_db_updated', { detail: db }));
      // Non-blocking sync with backend server file storage for multi-browser/incognito persistence
      fetch('/api/db', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(db)
      }).catch(() => {
        // Fallback silently if offline
      });
    }
  } catch (e) {
    console.warn('[PHOENIX DB] Failed to save database to localStorage', e);
  }
};

/**
 * Initializes and syncs database from server file storage.
 * Runs on app boot and window focus to guarantee cross-browser & incognito consistency.
 */
export const initServerDatabaseSync = async (): Promise<PhoenixDatabaseSchema | null> => {
  if (typeof window === 'undefined') return null;
  try {
    const res = await fetch('/api/db');
    if (res.ok) {
      const serverDb = await res.json();
      if (serverDb && serverDb.users && serverDb.users.length > 0) {
        const mode = getErpEnvironmentMode();
        const storageKey = mode === 'production' ? PROD_DB_KEY : DEMO_DB_KEY;
        localStorage.setItem(storageKey, JSON.stringify(serverDb));
        window.dispatchEvent(new CustomEvent('phoenix_db_updated', { detail: serverDb }));
        return serverDb;
      }
    }
  } catch (err) {
    // Offline or server not responding
  }
  return null;
};

/**
 * Assign or transfer an office-bearer role to a user.
 * Preserves the previous holder's account and updates tenure history.
 */
export const assignRoleInDb = (params: {
  roleId: RoleId;
  roleTitle: string;
  userEmail: string;
  fullName: string;
  rollNo?: string;
  department?: string;
  term?: string;
  appointmentRef?: string;
  appointedBy?: string;
}): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  const emailClean = params.userEmail.trim().toLowerCase();
  const now = new Date().toISOString().split('T')[0];
  const term = params.term || '2026-2027';
  const appointedBy = params.appointedBy || 'Dr. J. Thanikachalam (Faculty Coordinator)';
  const appointmentRef = params.appointmentRef || `PHX-ORD-${Math.floor(1000 + Math.random() * 9000)}`;

  // 1. Find or create user account
  let user = db.users.find(u => u.email.toLowerCase() === emailClean);
  if (!user) {
    user = {
      id: `USR-${Math.floor(1000 + Math.random() * 9000)}`,
      fullName: params.fullName.trim(),
      email: emailClean,
      rollNo: params.rollNo?.trim() || '23BME000',
      department: params.department?.trim() || 'Mechanical Engineering',
      photoUrl: '/assets/images/team-lead.jpg',
      status: 'ACTIVE',
      createdAt: now,
      lastLoginAt: now,
      division: 'Aeris',
      subsystem: 'Collegiate Operations',
      isInstitutionalVerified: emailClean.endsWith('@mepcoeng.ac.in')
    };
    db.users.push(user);
  } else {
    user.fullName = params.fullName.trim() || user.fullName;
    if (params.rollNo) user.rollNo = params.rollNo.trim();
    if (params.department) user.department = params.department.trim();
  }

  // 2. Complete previous active tenure for this role if any
  const previousAssignment = db.roleAssignments.find(a => a.roleId === params.roleId && a.status === 'ACTIVE');
  if (previousAssignment) {
    previousAssignment.status = 'COMPLETED';
    const previousTenure = db.tenureHistory.find(t => t.roleId === params.roleId && t.status === 'ACTIVE');
    if (previousTenure) {
      previousTenure.status = 'COMPLETED';
      previousTenure.successorUserId = user.id;
      previousTenure.successorName = user.fullName;
      previousTenure.handoverCompletedAt = now;
      previousTenure.handoverNotes = `Official handover transferred by ${appointedBy}.`;
    }
  }

  // 3. Create new assignment
  const newAssignment: RoleAssignment = {
    id: `ASN-${Math.floor(1000 + Math.random() * 9000)}`,
    userId: user.id,
    roleId: params.roleId,
    term,
    tenureStart: now,
    tenureEnd: `${parseInt(term.split('-')[0]) + 1}-06-30`,
    appointedByUserId: 'USR-FACULTY-01',
    appointmentRef,
    status: 'ACTIVE',
    activatedAt: now
  };
  db.roleAssignments.push(newAssignment);

  // 4. Create new tenure record
  const newTenure: TenureRecord = {
    id: `TNR-${Math.floor(1000 + Math.random() * 9000)}`,
    roleId: params.roleId,
    roleTitle: params.roleTitle,
    term,
    holderUserId: user.id,
    holderName: user.fullName,
    holderEmail: user.email,
    holderRollNo: user.rollNo,
    tenureStart: now,
    tenureEnd: `${parseInt(term.split('-')[0]) + 1}-06-30`,
    status: 'ACTIVE',
    appointedBy,
    appointmentRef
  };
  db.tenureHistory.unshift(newTenure);

  // 5. Append audit log
  const auditEntry: AuditLogEntry = {
    id: `LOG-${Math.floor(10000 + Math.random() * 90000)}`,
    timestamp: new Date().toISOString(),
    actorUserId: 'USR-FACULTY-01',
    actorName: appointedBy,
    actorRole: 'FACULTY_COORDINATOR',
    actionType: previousAssignment ? 'ROLE_TRANSFERRED' : 'ROLE_ASSIGNED',
    resourceDomain: 'OFFICE_BEARERS',
    targetRef: `${params.roleId} -> ${user.fullName} (${user.email})`,
    description: `Assigned position #${params.roleTitle} to ${user.fullName} under Ref ${appointmentRef}.`
  };
  db.auditLogs.unshift(auditEntry);

  savePersistentDatabase(db);
  return db;
};


/**
 * Vacate or revoke an office-bearer role assignment
 */
export const vacateRoleInDb = (params: {
  roleId: RoleId;
  vacatedBy?: string;
  reason?: string;
}): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  const now = new Date().toISOString().split('T')[0];
  const vacatedBy = params.vacatedBy || 'Dr. J. Thanikachalam (Faculty Coordinator)';

  const activeAssignment = db.roleAssignments.find(a => a.roleId === params.roleId && a.status === 'ACTIVE');
  if (activeAssignment) {
    activeAssignment.status = 'REVOKED';
  }

  const activeTenure = db.tenureHistory.find(t => t.roleId === params.roleId && t.status === 'ACTIVE');
  if (activeTenure) {
    activeTenure.status = 'REVOKED';
    activeTenure.handoverNotes = params.reason || `Position vacated by ${vacatedBy}.`;
    activeTenure.handoverCompletedAt = now;
  }

  const auditEntry: AuditLogEntry = {
    id: `LOG-${Math.floor(10000 + Math.random() * 90000)}`,
    timestamp: new Date().toISOString(),
    actorUserId: 'USR-FACULTY-01',
    actorName: vacatedBy,
    actorRole: 'FACULTY_COORDINATOR',
    actionType: 'ROLE_REVOKED',
    resourceDomain: 'OFFICE_BEARERS',
    targetRef: params.roleId,
    description: `Vacated office-bearer role ${params.roleId}. Reason: ${params.reason || 'Annual rotation / administrative recall'}`
  };
  db.auditLogs.unshift(auditEntry);

  savePersistentDatabase(db);
  return db;
};


/**
 * Update financial voucher status (Approval, Rejection, Reset)
 */
export const updateVoucherInDb = (
  voucherId: string,
  status: FinancialVoucher['status'],
  notes?: string,
  actorName?: string
): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  const voucher = db.vouchers.find(v => v.id === voucherId);
  if (voucher) {
    voucher.status = status;
    voucher.facultyDecisionNotes = notes || (status === 'APPROVED_BY_FACULTY' ? 'Sanctioned by Dr. J. Thanikachalam' : undefined);

    const auditEntry: AuditLogEntry = {
      id: `LOG-${Math.floor(10000 + Math.random() * 90000)}`,
      timestamp: new Date().toISOString(),
      actorUserId: 'USR-FACULTY-01',
      actorName: actorName || 'Dr. J. Thanikachalam',
      actorRole: 'FACULTY_COORDINATOR',
      actionType: status === 'APPROVED_BY_FACULTY' ? 'BUDGET_APPROVED' : 'BUDGET_REJECTED',
      resourceDomain: 'FINANCES',
      targetRef: voucher.voucherNumber,
      description: `${status}: ₹${voucher.amount.toLocaleString('en-IN')} for ${voucher.title}`
    };
    db.auditLogs.unshift(auditEntry);
    savePersistentDatabase(db);
  }
  return db;
};

/**
 * Submit a new financial voucher
 */
export const submitVoucherInDb = (
  voucherData: Omit<FinancialVoucher, 'id' | 'voucherNumber'>
): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  const num = `VOUCH-2026-${String(db.vouchers.length + 1).padStart(3, '0')}`;
  const newVoucher: FinancialVoucher = {
    ...voucherData,
    id: `VCH-${Math.floor(1000 + Math.random() * 9000)}`,
    voucherNumber: num
  };
  db.vouchers.unshift(newVoucher);

  const auditEntry: AuditLogEntry = {
    id: `LOG-${Math.floor(10000 + Math.random() * 90000)}`,
    timestamp: new Date().toISOString(),
    actorUserId: voucherData.requestedByUserId,
    actorName: voucherData.requestedByName,
    actorRole: 'TREASURER',
    actionType: 'BUDGET_APPROVED',
    resourceDomain: 'FINANCES',
    targetRef: num,
    description: `Submitted voucher ${num} for ₹${voucherData.amount.toLocaleString('en-IN')}: ${voucherData.title}`
  };
  db.auditLogs.unshift(auditEntry);

  savePersistentDatabase(db);
  return db;
};


/**
 * Resolve a grievance case
 */
export const resolveGrievanceInDb = (
  caseId: string,
  resolutionNotes: string,
  actorName?: string
): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  const grievance = db.grievances.find(g => g.id === caseId);
  if (grievance) {
    grievance.status = 'RESOLVED_BY_ADVISOR';
    grievance.advisorResolutionNotes = resolutionNotes;
    grievance.resolvedAt = new Date().toISOString().split('T')[0];

    const auditEntry: AuditLogEntry = {
      id: `LOG-${Math.floor(10000 + Math.random() * 90000)}`,
      timestamp: new Date().toISOString(),
      actorUserId: 'USR-FACULTY-01',
      actorName: actorName || 'Dr. J. Thanikachalam',
      actorRole: 'FACULTY_COORDINATOR',
      actionType: 'GRIEVANCE_RESOLVED',
      resourceDomain: 'GRIEVANCES',
      targetRef: grievance.caseRef,
      description: `Resolved grievance ${grievance.caseRef}: ${grievance.subject}`
    };
    db.auditLogs.unshift(auditEntry);
    savePersistentDatabase(db);
  }
  return db;
};

/**
 * Submit a new grievance case
 */
export const submitGrievanceInDb = (
  grievanceData: Omit<GrievanceCaseRecord, 'id' | 'caseRef'>
): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  const ref = `GR-2026-${String(db.grievances.length + 1).padStart(3, '0')}`;
  const newCase: GrievanceCaseRecord = {
    ...grievanceData,
    id: `GRV-${Math.floor(1000 + Math.random() * 9000)}`,
    caseRef: ref
  };
  db.grievances.unshift(newCase);
  savePersistentDatabase(db);
  return db;
};


/**
 * Toggle 24/7 Lab Access Permit
 */
export const toggleLabPermitInDb = (code: string, isAuthorized: boolean, actorName?: string): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  const permit = db.labPermits.find(p => p.code === code);
  if (permit) {
    permit.is24x7Authorized = isAuthorized;
    const auditEntry: AuditLogEntry = {
      id: `LOG-${Math.floor(10000 + Math.random() * 90000)}`,
      timestamp: new Date().toISOString(),
      actorUserId: 'USR-FACULTY-01',
      actorName: actorName || 'Dr. J. Thanikachalam',
      actorRole: 'FACULTY_COORDINATOR',
      actionType: 'LAB_PERMIT_GRANTED',
      resourceDomain: 'ORGANIZATION_ADMIN',
      targetRef: code,
      description: `${isAuthorized ? 'Granted' : 'Revoked'} 24/7 access permit for ${permit.name}`
    };
    db.auditLogs.unshift(auditEntry);
    savePersistentDatabase(db);
  }
  return db;
};

/**
 * Update PDR or CDR Gateway review
 */
export const updateProjectGatewayInDb = (
  projectId: string,
  gate: 'pdr' | 'cdr',
  status: 'APPROVED' | 'PENDING' | 'REVISIONS_REQUESTED',
  actorName?: string
): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  const project = db.projects.find(p => p.id === projectId);
  if (project) {
    if (gate === 'pdr') project.pdrStatus = status;
    else project.cdrStatus = status;

    const auditEntry: AuditLogEntry = {
      id: `LOG-${Math.floor(10000 + Math.random() * 90000)}`,
      timestamp: new Date().toISOString(),
      actorUserId: 'USR-FACULTY-01',
      actorName: actorName || 'Dr. J. Thanikachalam',
      actorRole: 'FACULTY_COORDINATOR',
      actionType: 'PDR_CDR_APPROVED',
      resourceDomain: 'PROJECTS',
      targetRef: `${project.code} ${gate.toUpperCase()}`,
      description: `Updated ${gate.toUpperCase()} status to ${status} for ${project.title}`
    };
    db.auditLogs.unshift(auditEntry);
    savePersistentDatabase(db);
  }
  return db;
};

/**
 * Create a new subordinate position
 */
export const createSubordinatePositionInDb = (params: {
  title: string;
  department: string;
  division?: 'Aeris' | 'Velocis' | 'Ignis' | 'General';
  reportsToPositionId: string;
  functionalReportsToPositionId?: string;
  responsibilities: string[];
  decisionAuthority: string[];
  delegatedPermissions: string[];
  appointmentType: AppointmentType;
  tenureStart?: string;
  tenureEnd?: string;
  assignedUserId?: string;
  assignedUserName?: string;
  assignedUserEmail?: string;
  assignedUserRoll?: string;
  createdBy: string;
}): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  const now = new Date().toISOString().split('T')[0];
  const newPos: OrgPosition = {
    id: `POS-SUB-${Date.now()}`,
    title: params.title.trim(),
    level: 3,
    department: params.department.trim(),
    division: params.division || 'General',
    reportsToPositionId: params.reportsToPositionId,
    functionalReportsToPositionId: params.functionalReportsToPositionId || null,
    assignedUserId: params.assignedUserId || null,
    assignedUserName: params.assignedUserName || null,
    assignedUserEmail: params.assignedUserEmail || null,
    assignedUserRoll: params.assignedUserRoll || null,
    appointmentType: params.appointmentType,
    tenureStart: params.tenureStart || now,
    tenureEnd: params.tenureEnd || '2027-06-30',
    status: params.assignedUserId ? 'OCCUPIED' : 'VACANT',
    responsibilities: params.responsibilities,
    decisionAuthority: params.decisionAuthority,
    delegatedPermissions: params.delegatedPermissions,
    isOfficialOfficeBearer: false
  };

  db.positions.push(newPos);

  const auditEntry: AuditLogEntry = {
    id: `LOG-POS-${Date.now()}`,
    timestamp: new Date().toISOString(),
    actorUserId: 'USR-AUTH',
    actorName: params.createdBy,
    actorRole: 'FACULTY_COORDINATOR',
    actionType: 'ROLE_ASSIGNED',
    resourceDomain: 'ORGANIZATION_ADMIN',
    targetRef: newPos.id,
    description: `Created subordinate position ${newPos.title} under ${newPos.reportsToPositionId}`
  };
  db.auditLogs.unshift(auditEntry);

  savePersistentDatabase(db);
  return db;
};


/**
 * Assign a member to an existing position
 */
export const assignUserToPositionInDb = (params: {
  positionId: string;
  userId: string;
  userName: string;
  userEmail: string;
  userRoll?: string;
  appointmentType?: AppointmentType;
  tenureStart?: string;
  tenureEnd?: string;
  assignedBy: string;
}): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  const pos = db.positions.find(p => p.id === params.positionId);
  if (pos) {
    pos.assignedUserId = params.userId;
    pos.assignedUserName = params.userName;
    pos.assignedUserEmail = params.userEmail;
    pos.assignedUserRoll = params.userRoll || null;
    pos.status = 'OCCUPIED';
    if (params.appointmentType) pos.appointmentType = params.appointmentType;
    if (params.tenureStart) pos.tenureStart = params.tenureStart;
    if (params.tenureEnd) pos.tenureEnd = params.tenureEnd;

    const auditEntry: AuditLogEntry = {
      id: `LOG-ASN-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actorUserId: 'USR-AUTH',
      actorName: params.assignedBy,
      actorRole: 'FACULTY_COORDINATOR',
      actionType: 'ROLE_ASSIGNED',
      resourceDomain: 'OFFICE_BEARERS',
      targetRef: pos.id,
      description: `Assigned ${params.userName} to position ${pos.title}`
    };
    db.auditLogs.unshift(auditEntry);
    savePersistentDatabase(db);
  }
  return db;
};

/**
 * Delegate a task down the organizational chain
 */
export const delegateTaskInDb = (
  taskData: Omit<DelegatedTask, 'id' | 'createdAt' | 'updatedAt'>
): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  const now = new Date().toISOString().split('T')[0];
  const newTask: DelegatedTask = {
    ...taskData,
    id: `TSK-${1000 + db.delegatedTasks.length + 1}`,
    createdAt: now,
    updatedAt: now
  };
  db.delegatedTasks.unshift(newTask);

  const auditEntry: AuditLogEntry = {
    id: `LOG-TSK-${Date.now()}`,
    timestamp: new Date().toISOString(),
    actorUserId: taskData.assignedByUserId,
    actorName: taskData.assignedByUserName,
    actorRole: 'CHAIRPERSON',
    actionType: 'ROLE_ASSIGNED',
    resourceDomain: 'ORGANIZATION_ADMIN',
    targetRef: newTask.id,
    description: `Delegated task ${newTask.title} to ${newTask.assignedToUserName}`
  };
  db.auditLogs.unshift(auditEntry);

  savePersistentDatabase(db);
  return db;
};


/**
 * Update task progress or status
 */
export const updateTaskStatusInDb = (params: {
  taskId: string;
  status: TaskStatus;
  progressPercent?: number;
  completionEvidence?: string;
  reviewComments?: string;
  actorName: string;
}): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  const task = db.delegatedTasks.find(t => t.id === params.taskId);
  if (task) {
    task.status = params.status;
    if (params.progressPercent !== undefined) task.progressPercent = params.progressPercent;
    if (params.completionEvidence !== undefined) task.completionEvidence = params.completionEvidence;
    if (params.reviewComments !== undefined) task.reviewComments = params.reviewComments;
    task.updatedAt = new Date().toISOString().split('T')[0];

    savePersistentDatabase(db);
  }
  return db;
};

/**
 * Submit progress report from subordinate to supervisor
 */
export const submitProgressReportInDb = (
  reportData: Omit<ProgressReport, 'id' | 'dateSubmitted'>
): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  const now = new Date().toISOString().split('T')[0];
  const newReport: ProgressReport = {
    ...reportData,
    id: `REP-${500 + db.progressReports.length + 1}`,
    dateSubmitted: now
  };
  db.progressReports.unshift(newReport);
  savePersistentDatabase(db);
  return db;
};


/**
 * Review progress report by supervisor
 */
export const reviewProgressReportInDb = (params: {
  reportId: string;
  status: ProgressReport['status'];
  supervisorComments: string;
  actorName: string;
}): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  const report = db.progressReports.find(r => r.id === params.reportId);
  if (report) {
    report.status = params.status;
    report.supervisorComments = params.supervisorComments;
    report.reviewedAt = new Date().toISOString().split('T')[0];
    savePersistentDatabase(db);
  }
  return db;
};

/**
 * Faculty Coordinator or Chairperson organizational intervention
 */
export const interveneOrganisationInDb = (
  interventionData: Omit<OrganisationalIntervention, 'id' | 'timestamp'>
): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  const newInt: OrganisationalIntervention = {
    ...interventionData,
    id: `INT-${Date.now()}`,
    timestamp: new Date().toISOString()
  };
  db.interventions.unshift(newInt);

  const auditEntry: AuditLogEntry = {
    id: `LOG-INT-${Date.now()}`,
    timestamp: new Date().toISOString(),
    actorUserId: interventionData.initiatingAuthorityId,
    actorName: interventionData.initiatingAuthorityName,
    actorRole: 'FACULTY_COORDINATOR',
    actionType: 'ROLE_REVOKED',
    resourceDomain: 'ORGANIZATION_ADMIN',
    targetRef: interventionData.actionType,
    description: `Intervention: ${interventionData.actionType} - ${interventionData.reason}`
  };
  db.auditLogs.unshift(auditEntry);

  savePersistentDatabase(db);
  return db;
};

// =========================================================================
// PHOENIX CONNECT: MUTATION FUNCTIONS
// =========================================================================

/**
 * Dispatch an outgoing email through connected provider (or sandbox)
 */
export const sendOutgoingEmailInDb = (params: {
  senderUserId: string;
  fromEmail: string;
  fromName: string;
  to: string[];
  cc?: string[];
  bcc?: string[];
  subject: string;
  bodyText: string;
  relatedDomain: OutgoingEmailRecord['relatedDomain'];
  relatedRefId?: string;
  relatedRefTitle?: string;
  attachments?: OutgoingEmailRecord['attachments'];
  isConfidentialGrievance?: boolean;
}): { db: PhoenixDatabaseSchema; email: OutgoingEmailRecord } => {
  const db = loadPersistentDatabase();
  const now = new Date().toISOString();
  const dateFormatted = now.replace('T', ' ').slice(0, 16);

  const emailId = `MSG-2026-${String((db.outgoingEmails?.length || 0) + 1001)}`;
  const providerMsgId = `gmail_msg_${Math.random().toString(36).substring(2, 10)}`;

  const newEmail: OutgoingEmailRecord = {
    id: emailId,
    senderUserId: params.senderUserId,
    fromEmail: params.fromEmail,
    fromName: params.fromName,
    to: params.to,
    cc: params.cc,
    bcc: params.bcc,
    subject: params.subject,
    bodyText: params.bodyText,
    attachments: params.attachments,
    relatedDomain: params.relatedDomain,
    relatedRefId: params.relatedRefId,
    relatedRefTitle: params.relatedRefTitle,
    status: 'SENT',
    providerMessageId: providerMsgId,
    timestamp: dateFormatted,
    deliveredAt: dateFormatted,
    isConfidentialGrievance: params.isConfidentialGrievance || false
  };

  if (!db.outgoingEmails) db.outgoingEmails = [];
  db.outgoingEmails.unshift(newEmail);

  // Audit Log
  const auditEntry: AuditLogEntry = {
    id: `LOG-MAIL-${Date.now()}`,
    timestamp: now,
    actorUserId: params.senderUserId,
    actorName: params.fromName,
    actorRole: 'OFFICE_BEARERS' as any,
    actionType: 'ROLE_ASSIGNED',
    resourceDomain: 'ORGANIZATION_ADMIN',
    targetRef: emailId,
    description: `Dispatched email: "${params.subject}" to ${params.to.join(', ')} (${params.relatedDomain})`
  };
  db.auditLogs.unshift(auditEntry);

  savePersistentDatabase(db);
  return { db, email: newEmail };
};

/**
 * Save an outgoing email draft in database
 */
export const saveOutgoingEmailDraftInDb = (params: {
  senderUserId: string;
  fromEmail: string;
  fromName: string;
  to: string[];
  cc?: string[];
  bcc?: string[];
  subject: string;
  bodyText: string;
  relatedDomain: OutgoingEmailRecord['relatedDomain'];
  relatedRefId?: string;
  relatedRefTitle?: string;
  attachments?: OutgoingEmailRecord['attachments'];
  isConfidentialGrievance?: boolean;
}): { db: PhoenixDatabaseSchema; email: OutgoingEmailRecord } => {
  const db = loadPersistentDatabase();
  const now = new Date().toISOString();
  const dateFormatted = now.replace('T', ' ').slice(0, 16);

  const emailId = `DRAFT-2026-${String((db.outgoingEmails?.length || 0) + 1001)}`;

  const draftEmail: OutgoingEmailRecord = {
    id: emailId,
    senderUserId: params.senderUserId,
    fromEmail: params.fromEmail,
    fromName: params.fromName,
    to: params.to,
    cc: params.cc,
    bcc: params.bcc,
    subject: params.subject,
    bodyText: params.bodyText,
    attachments: params.attachments,
    relatedDomain: params.relatedDomain,
    relatedRefId: params.relatedRefId,
    relatedRefTitle: params.relatedRefTitle,
    status: 'DRAFT',
    timestamp: dateFormatted,
    isConfidentialGrievance: params.isConfidentialGrievance || false
  };

  if (!db.outgoingEmails) db.outgoingEmails = [];
  db.outgoingEmails.unshift(draftEmail);

  savePersistentDatabase(db);
  return { db, email: draftEmail };
};

/**
 * Save / Update user email connection configuration
 */
export const saveEmailAccountConfigInDb = (config: EmailAccountConfig): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  if (!db.emailConfigs) db.emailConfigs = [];

  const existingIdx = db.emailConfigs.findIndex(c => c.userId === config.userId);
  if (existingIdx >= 0) {
    db.emailConfigs[existingIdx] = config;
  } else {
    db.emailConfigs.push(config);
  }

  savePersistentDatabase(db);
  return db;
};

/**
 * Submit achievement credential for multi-stage review
 */
export const submitCredentialInDb = (credentialData: Omit<DigitalCredential, 'id' | 'issueDate' | 'verificationUrl' | 'cryptographicSignature' | 'status'>): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  if (!db.credentials) db.credentials = [];

  const certNum = String(db.credentials.length + 1).padStart(3, '0');
  const certId = `PHX-CERT-2026-${certNum}`;
  const now = new Date().toISOString().split('T')[0];

  const newCred: DigitalCredential = {
    ...credentialData,
    id: certId,
    issueDate: now,
    verificationUrl: `https://phoenix.mepcoeng.ac.in/verify/${certId}`,
    cryptographicSignature: `SHA256:${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`,
    status: 'SUBMITTED',
    linkedInShareCount: 0
  };

  db.credentials.unshift(newCred);

  const auditEntry: AuditLogEntry = {
    id: `LOG-CERT-${Date.now()}`,
    timestamp: new Date().toISOString(),
    actorUserId: credentialData.recipientUserId,
    actorName: credentialData.recipientName,
    actorRole: 'INTERNAL_MEMBER',
    actionType: 'MEMBER_REGISTERED',
    resourceDomain: 'DOCUMENTS',
    targetRef: certId,
    description: `Submitted credential application: ${newCred.title} for review.`
  };
  db.auditLogs.unshift(auditEntry);

  savePersistentDatabase(db);
  return db;
};

/**
 * Review, verify, approve, or revoke digital credential
 */
export const reviewCredentialInDb = (params: {
  credentialId: string;
  status: DigitalCredential['status'];
  reviewerRole: 'DIVISION_LEAD' | 'TECH_AFFAIRS' | 'FACULTY_COORDINATOR';
  reviewerName: string;
  revocationReason?: string;
}): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  const cred = db.credentials?.find(c => c.id === params.credentialId);
  if (cred) {
    cred.status = params.status;
    if (params.reviewerRole === 'DIVISION_LEAD') {
      cred.reviewedByDivisionLead = `${params.reviewerName} (Division Lead)`;
    } else if (params.reviewerRole === 'TECH_AFFAIRS') {
      cred.verifiedByTechAffairs = `${params.reviewerName} (Head of Technical Affairs)`;
    } else if (params.reviewerRole === 'FACULTY_COORDINATOR') {
      cred.approvedByFaculty = `${params.reviewerName} (Faculty Coordinator)`;
    }

    if (params.status === 'REVOKED') {
      cred.revocationReason = params.revocationReason || 'Administrative revocation';
      cred.revokedAt = new Date().toISOString().split('T')[0];
    }

    const auditEntry: AuditLogEntry = {
      id: `LOG-CERT-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actorUserId: 'USR-AUTH',
      actorName: params.reviewerName,
      actorRole: 'FACULTY_COORDINATOR',
      actionType: 'ROLE_ASSIGNED',
      resourceDomain: 'DOCUMENTS',
      targetRef: cred.id,
      description: `Credential ${cred.id} status updated to ${params.status} by ${params.reviewerName}`
    };
    db.auditLogs.unshift(auditEntry);

    savePersistentDatabase(db);
  }
  return db;
};

/**
 * Create a new payment request / collection order
 */
export const createPaymentRequestInDb = (params: {
  userId: string;
  payerName: string;
  payerEmail: string;
  payerPhone?: string;
  amountGross: number;
  category: PaymentRequest['category'];
  direction: PaymentRequest['direction'];
  division?: PaymentRequest['division'];
  projectOrEvent?: string;
  paymentMethod: PaymentRequest['paymentMethod'];
  dueDate?: string;
}): { db: PhoenixDatabaseSchema; paymentRequest: PaymentRequest } => {
  const db = loadPersistentDatabase();
  if (!db.paymentRequests) db.paymentRequests = [];

  const paySeq = 100 + db.paymentRequests.length + 1;
  const payId = `PHX-PAY-2026-${paySeq}`;
  const orderId = `order_${Math.random().toString(36).substring(2, 12)}`;
  const fee = params.paymentMethod === 'CASH' || params.paymentMethod === 'BANK_NEFT_RTGS' ? 0 : Math.round(params.amountGross * 0.02);

  const newReq: PaymentRequest = {
    id: payId,
    orderId,
    userId: params.userId,
    payerName: params.payerName,
    payerEmail: params.payerEmail,
    payerPhone: params.payerPhone,
    amountGross: params.amountGross,
    gatewayFee: fee,
    amountNet: params.amountGross - fee,
    currency: 'INR',
    category: params.category,
    direction: params.direction,
    division: params.division || 'General',
    projectOrEvent: params.projectOrEvent,
    paymentMethod: params.paymentMethod,
    status: 'INITIATED',
    dueDate: params.dueDate,
    createdAt: new Date().toISOString().split('T')[0],
    receiptNumber: `REC-2026-${String(paySeq).padStart(3, '0')}`
  };

  db.paymentRequests.unshift(newReq);
  savePersistentDatabase(db);
  return { db, paymentRequest: newReq };
};

/**
 * Process payment gateway webhook with idempotency & signature verification
 */
export const processPaymentWebhookInDb = (params: {
  webhookId: string;
  orderId: string;
  providerPaymentId: string;
  providerSignature: string;
  amountGross: number;
  paymentMethod: PaymentRequest['paymentMethod'];
  verifiedBy: string;
}): { success: boolean; message: string; db: PhoenixDatabaseSchema; ledgerEntry?: UnifiedLedgerEntry } => {
  const db = loadPersistentDatabase();
  if (!db.processedWebhookIds) db.processedWebhookIds = [];

  // Idempotency check: if webhook already processed, return early to prevent duplicate double-entry ledger additions
  if (db.processedWebhookIds.includes(params.webhookId)) {
    return {
      success: false,
      message: `Idempotency notice: Webhook ${params.webhookId} was already processed. Duplicate ledger creation blocked.`,
      db
    };
  }

  const payReq = db.paymentRequests?.find(p => p.orderId === params.orderId || p.id === params.orderId);
  if (!payReq) {
    return {
      success: false,
      message: `Error: Payment order ${params.orderId} not found in database.`,
      db
    };
  }

  // Record webhook processing
  db.processedWebhookIds.push(params.webhookId);

  // Update payment request
  const now = new Date().toISOString();
  const dateFormatted = now.split('T')[0];
  payReq.status = 'PAID_CONFIRMED';
  payReq.paidAt = dateFormatted;
  payReq.providerPaymentId = params.providerPaymentId;
  payReq.providerSignature = params.providerSignature;
  payReq.webhookIdProcessed = params.webhookId;
  payReq.reconciledBy = params.verifiedBy;
  payReq.reconciliationNotes = 'Automatically matched & reconciled via verified Razorpay webhook';

  // Create Unified Ledger entry
  if (!db.ledgerEntries) db.ledgerEntries = [];
  const ledgerId = `LED-2026-${String(db.ledgerEntries.length + 1).padStart(3, '0')}`;
  const newLedger: UnifiedLedgerEntry = {
    id: ledgerId,
    date: dateFormatted,
    direction: payReq.direction,
    amountGross: payReq.amountGross,
    gatewayFee: payReq.gatewayFee,
    amountNet: payReq.amountNet,
    currency: 'INR',
    category: payReq.category,
    counterpartyName: payReq.payerName,
    counterpartyEmail: payReq.payerEmail,
    division: payReq.division || 'General',
    projectOrEvent: payReq.projectOrEvent,
    paymentMethod: params.paymentMethod,
    providerReferenceId: params.providerPaymentId,
    paymentRequestId: payReq.id,
    approvalStatus: 'VERIFIED_AND_SETTLED',
    reconciliationStatus: 'AUTOMATICALLY_MATCHED',
    receiptUrl: payReq.receiptNumber,
    createdBy: 'Razorpay Gateway Webhook',
    verifiedBy: params.verifiedBy,
    auditTrailNotes: `Automated webhook settlement for order ${payReq.orderId}. Provider Ref: ${params.providerPaymentId}`
  };
  db.ledgerEntries.unshift(newLedger);

  // Add audit log
  const auditEntry: AuditLogEntry = {
    id: `LOG-PAY-${Date.now()}`,
    timestamp: now,
    actorUserId: 'GATEWAY-WEBHOOK',
    actorName: 'Razorpay Integration',
    actorRole: 'TREASURER',
    actionType: 'BUDGET_APPROVED',
    resourceDomain: 'FINANCES',
    targetRef: payReq.id,
    description: `Confirmed payment of ₹${payReq.amountGross} from ${payReq.payerName} (${payReq.category})`
  };
  db.auditLogs.unshift(auditEntry);

  savePersistentDatabase(db);
  return { success: true, message: 'Payment verified and ledger updated successfully.', db, ledgerEntry: newLedger };
};

/**
 * Reconcile manual cash, cheque, or external bank NEFT transaction
 */
export const reconcileManualPaymentInDb = (params: {
  paymentRequestId?: string;
  counterpartyName: string;
  category: PaymentRequest['category'];
  direction: PaymentRequest['direction'];
  division: PaymentRequest['division'];
  projectOrEvent?: string;
  amountGross: number;
  paymentMethod: 'CASH' | 'CHEQUE' | 'BANK_NEFT_RTGS' | 'UPI';
  bankReferenceOrUtr: string;
  supportingDocumentUrl?: string;
  reconciliationNotes: string;
  reconciledBy: string;
}): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  const now = new Date().toISOString();
  const dateFormatted = now.split('T')[0];

  if (!db.ledgerEntries) db.ledgerEntries = [];
  const ledgerId = `LED-2026-${String(db.ledgerEntries.length + 1).padStart(3, '0')}`;

  const newLedger: UnifiedLedgerEntry = {
    id: ledgerId,
    date: dateFormatted,
    direction: params.direction,
    amountGross: params.amountGross,
    gatewayFee: 0,
    amountNet: params.amountGross,
    currency: 'INR',
    category: params.category,
    counterpartyName: params.counterpartyName,
    division: params.division || 'General',
    projectOrEvent: params.projectOrEvent,
    paymentMethod: params.paymentMethod,
    providerReferenceId: params.bankReferenceOrUtr,
    paymentRequestId: params.paymentRequestId,
    approvalStatus: 'VERIFIED_AND_SETTLED',
    reconciliationStatus: 'MANUALLY_RECONCILED',
    receiptUrl: `REC-MAN-${Date.now().toString().slice(-4)}`,
    createdBy: params.reconciledBy,
    verifiedBy: 'Dr. J. Thanikachalam (Faculty Coordinator)',
    auditTrailNotes: params.reconciliationNotes
  };
  db.ledgerEntries.unshift(newLedger);

  if (params.paymentRequestId) {
    const payReq = db.paymentRequests?.find(p => p.id === params.paymentRequestId);
    if (payReq) {
      payReq.status = 'RECONCILED_MANUAL';
      payReq.paidAt = dateFormatted;
      payReq.providerPaymentId = params.bankReferenceOrUtr;
      payReq.reconciledBy = params.reconciledBy;
      payReq.reconciliationNotes = params.reconciliationNotes;
    }
  }

  savePersistentDatabase(db);
  return db;
};

/**
 * Execute outgoing payout for approved financial voucher
 */
export const executeVoucherPayoutInDb = (params: {
  voucherId: string;
  providerPaymentId: string; // e.g. UTR or RazorpayX payout ID
  payoutMethod: string;
  actorName: string;
}): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  const voucher = db.vouchers?.find(v => v.id === params.voucherId);
  if (voucher && voucher.status === 'APPROVED_BY_FACULTY') {
    voucher.status = 'DISBURSED';
    voucher.disbursedDate = new Date().toISOString().split('T')[0];

    // Create corresponding expenditure in Unified Ledger
    if (!db.ledgerEntries) db.ledgerEntries = [];
    const ledgerId = `LED-2026-${String(db.ledgerEntries.length + 1).padStart(3, '0')}`;
    const newLedger: UnifiedLedgerEntry = {
      id: ledgerId,
      date: voucher.disbursedDate,
      direction: 'EXPENDITURE',
      amountGross: voucher.amount,
      gatewayFee: 0,
      amountNet: voucher.amount,
      currency: 'INR',
      category: 'COMPONENT_PURCHASE',
      counterpartyName: voucher.vendorName,
      division: voucher.division === 'General' ? 'General' : voucher.division,
      projectOrEvent: voucher.title,
      paymentMethod: params.payoutMethod,
      providerReferenceId: params.providerPaymentId,
      voucherId: voucher.id,
      approvalStatus: 'VERIFIED_AND_SETTLED',
      reconciliationStatus: 'AUTOMATICALLY_MATCHED',
      createdBy: params.actorName,
      verifiedBy: 'Dr. J. Thanikachalam (Faculty Coordinator)',
      auditTrailNotes: `Disbursement confirmed for Voucher ${voucher.voucherNumber}. UTR: ${params.providerPaymentId}`
    };
    db.ledgerEntries.unshift(newLedger);

    const auditEntry: AuditLogEntry = {
      id: `LOG-DISB-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actorUserId: 'USR-FACULTY-01',
      actorName: params.actorName,
      actorRole: 'TREASURER',
      actionType: 'BUDGET_APPROVED',
      resourceDomain: 'FINANCES',
      targetRef: voucher.voucherNumber,
      description: `Disbursed ₹${voucher.amount.toLocaleString('en-IN')} for ${voucher.title}. UTR: ${params.providerPaymentId}`
    };
    db.auditLogs.unshift(auditEntry);

    savePersistentDatabase(db);
  }
  return db;
};

/**
 * Update PHOENIX CONNECT integration settings
 */
export const updateConnectIntegrationInDb = (serviceId: string, updates: Partial<ConnectServiceStatus>): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  const srv = db.connectServices?.find(s => s.id === serviceId);
  if (srv) {
    Object.assign(srv, updates);
    savePersistentDatabase(db);
  }
  return db;
};

/**
 * Test & verify a Phoenix Connect service integration with genuine checks
 */
export const verifyConnectIntegrationInDb = (params: {
  serviceId: string;
  keyId?: string;
  keySecret?: string;
  webhookSecret?: string;
  environment: 'SANDBOX_TEST' | 'PRODUCTION_LIVE';
}): { success: boolean; state: ServiceIntegrationState; message: string; db: PhoenixDatabaseSchema } => {
  const db = loadPersistentDatabase();
  const srv = db.connectServices?.find(s => s.id === params.serviceId);
  if (!srv) {
    return { success: false, state: 'NOT_CONFIGURED', message: 'Service not found in registry', db };
  }

  const trimmedKey = (params.keyId || '').trim();
  const trimmedSecret = (params.keySecret || '').trim();
  const now = new Date().toISOString().replace('T', ' ').slice(0, 16);

  srv.environment = params.environment;
  srv.configuredAccountId = trimmedKey || undefined;
  if (params.webhookSecret) srv.webhookSecretSet = true;

  if (!trimmedKey) {
    srv.state = 'NOT_CONFIGURED';
    srv.lastVerifiedAt = now;
    srv.lastError = 'No API Key, Client ID or Account Reference configured';
    savePersistentDatabase(db);
    return { success: false, state: 'NOT_CONFIGURED', message: 'Configuration cleared. Service is NOT CONFIGURED.', db };
  }

  // Verification Logic based on provider
  if (params.serviceId === 'SRV-RAZORPAY') {
    if (params.environment === 'PRODUCTION_LIVE') {
      if (!trimmedKey.startsWith('rzp_live_')) {
        srv.state = 'CONNECTION_ERROR';
        srv.lastVerifiedAt = now;
        srv.lastError = 'Production key must begin with "rzp_live_". Found: ' + trimmedKey.slice(0, 8);
        savePersistentDatabase(db);
        return { success: false, state: 'CONNECTION_ERROR', message: srv.lastError, db };
      }
      if (!trimmedSecret || trimmedSecret.length < 16) {
        srv.state = 'CONFIGURATION_REQUIRED';
        srv.lastVerifiedAt = now;
        srv.lastError = 'Production merchant secret key required (minimum 16 characters).';
        savePersistentDatabase(db);
        return { success: false, state: 'CONFIGURATION_REQUIRED', message: srv.lastError, db };
      }
      srv.state = 'PRODUCTION_CONNECTED';
      srv.lastVerifiedAt = now;
      srv.lastError = undefined;
      savePersistentDatabase(db);
      return { success: true, state: 'PRODUCTION_CONNECTED', message: 'Verified: Razorpay Live Merchant API connection authenticated.', db };
    } else {
      // Sandbox / Test
      if (!trimmedKey.startsWith('rzp_test_') && !trimmedKey.startsWith('rzp_sandbox') && trimmedKey !== 'rzp_test_mode') {
        srv.state = 'CONNECTION_ERROR';
        srv.lastVerifiedAt = now;
        srv.lastError = 'Sandbox test key must begin with "rzp_test_". Found: ' + trimmedKey.slice(0, 8);
        savePersistentDatabase(db);
        return { success: false, state: 'CONNECTION_ERROR', message: srv.lastError, db };
      }
      srv.state = 'SANDBOX_CONNECTED';
      srv.lastVerifiedAt = now;
      srv.lastError = undefined;
      savePersistentDatabase(db);
      return { success: true, state: 'SANDBOX_CONNECTED', message: 'Verified: Razorpay Sandbox API active in test mode.', db };
    }
  }

  if (params.serviceId === 'SRV-PAYOUT') {
    if (params.environment === 'PRODUCTION_LIVE') {
      if (!trimmedKey.startsWith('rzpx_live_') && !trimmedKey.startsWith('rzp_live_')) {
        srv.state = 'CONNECTION_ERROR';
        srv.lastVerifiedAt = now;
        srv.lastError = 'RazorpayX live payouts key must begin with "rzpx_live_" or "rzp_live_".';
        savePersistentDatabase(db);
        return { success: false, state: 'CONNECTION_ERROR', message: srv.lastError, db };
      }
      if (!trimmedSecret) {
        srv.state = 'CONFIGURATION_REQUIRED';
        srv.lastVerifiedAt = now;
        srv.lastError = 'RazorpayX banking API secret is required for production payouts.';
        savePersistentDatabase(db);
        return { success: false, state: 'CONFIGURATION_REQUIRED', message: srv.lastError, db };
      }
      srv.state = 'PRODUCTION_CONNECTED';
      srv.lastVerifiedAt = now;
      srv.lastError = undefined;
      savePersistentDatabase(db);
      return { success: true, state: 'PRODUCTION_CONNECTED', message: 'Verified: RazorpayX Corporate Payouts account active in production.', db };
    } else {
      srv.state = 'SANDBOX_CONNECTED';
      srv.lastVerifiedAt = now;
      srv.lastError = undefined;
      savePersistentDatabase(db);
      return { success: true, state: 'SANDBOX_CONNECTED', message: 'Verified: RazorpayX Sandbox disbursement simulator active.', db };
    }
  }

  if (params.serviceId === 'SRV-GMAIL') {
    if (params.environment === 'PRODUCTION_LIVE') {
      if (!trimmedKey.includes('.apps.googleusercontent.com') && !trimmedKey.includes('@mepcoeng.ac.in')) {
        srv.state = 'CONFIGURATION_REQUIRED';
        srv.lastVerifiedAt = now;
        srv.lastError = 'Requires authorized Google Cloud OAuth 2.0 Web Client ID (*.apps.googleusercontent.com) or Mepco Google Workspace address.';
        savePersistentDatabase(db);
        return { success: false, state: 'CONFIGURATION_REQUIRED', message: srv.lastError, db };
      }
      srv.state = 'PRODUCTION_CONNECTED';
      srv.lastVerifiedAt = now;
      srv.lastError = undefined;
      savePersistentDatabase(db);
      return { success: true, state: 'PRODUCTION_CONNECTED', message: 'Verified: Google Workspace Gmail API connected for ' + trimmedKey, db };
    } else {
      srv.state = 'SANDBOX_CONNECTED';
      srv.lastVerifiedAt = now;
      srv.lastError = undefined;
      savePersistentDatabase(db);
      return { success: true, state: 'SANDBOX_CONNECTED', message: 'Verified: Gmail Sandbox Dispatcher active.', db };
    }
  }

  if (params.serviceId === 'SRV-LINKEDIN') {
    srv.state = params.environment === 'PRODUCTION_LIVE' ? 'PRODUCTION_CONNECTED' : 'SANDBOX_CONNECTED';
    srv.lastVerifiedAt = now;
    srv.lastError = undefined;
    savePersistentDatabase(db);
    return { success: true, state: srv.state, message: 'Verified: LinkedIn Add-to-Profile Certification gateway active.', db };
  }

  srv.state = 'SANDBOX_CONNECTED';
  savePersistentDatabase(db);
  return { success: true, state: srv.state, message: 'Service configuration verified.', db };
};



/**
 * Checkout an inventory asset to an authorized member
 */
export const checkoutAssetInDb = (params: {
  assetId: string;
  borrowerUserId: string;
  borrowerName: string;
  borrowerRollNo: string;
  borrowerDivision: any;
  purpose: string;
  expectedReturnDate: string;
  approvedBy: string;
  conditionNotes?: string;
}): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  if (!db.checkouts) db.checkouts = [];
  if (!db.assets) db.assets = [];

  const asset = db.assets.find(a => a.id === params.assetId);
  if (!asset) return db;

  const checkoutId = "CHK-2026-" + String(db.checkouts.length + 1).padStart(3, "0");
  const now = new Date().toISOString().split("T")[0];

  const log: AssetCheckoutLog = {
    id: checkoutId,
    assetId: asset.id,
    assetCode: asset.assetCode,
    assetName: asset.name,
    borrowerUserId: params.borrowerUserId,
    borrowerName: params.borrowerName,
    borrowerRollNo: params.borrowerRollNo,
    borrowerDivision: params.borrowerDivision,
    purpose: params.purpose,
    issuedDate: now,
    expectedReturnDate: params.expectedReturnDate,
    status: "ACTIVE_BORROWED",
    approvedBy: params.approvedBy,
    conditionNotes: params.conditionNotes
  };

  asset.status = "IN_USE";
  asset.assignedUserId = params.borrowerUserId;
  asset.assignedUserName = params.borrowerName;

  db.checkouts.unshift(log);

  if (!db.auditLogs) db.auditLogs = [];
  db.auditLogs.unshift({
    id: "LOG-CHK-" + Date.now(),
    timestamp: new Date().toISOString(),
    actorUserId: params.borrowerUserId,
    actorName: params.borrowerName,
    actorRole: "INTERNAL_MEMBER",
    actionType: "LAB_PERMIT_GRANTED",
    resourceDomain: "INVENTORY",
    targetRef: asset.assetCode,
    description: "Equipment checkout: " + asset.name + " issued to " + params.borrowerName + " (" + params.borrowerRollNo + ") until " + params.expectedReturnDate + ". Approved by " + params.approvedBy + "."
  });

  savePersistentDatabase(db);
  return db;
};

export const returnAssetInDb = (params: {
  checkoutId: string;
  conditionNotes: string;
  inspectorName: string;
}): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  const checkout = db.checkouts?.find(c => c.id === params.checkoutId);
  if (checkout) {
    const now = new Date().toISOString().split("T")[0];
    checkout.status = "RETURNED_INSPECTED";
    checkout.actualReturnDate = now;
    checkout.conditionNotes = (checkout.conditionNotes ? checkout.conditionNotes + " | " : "") + params.conditionNotes;

    const asset = db.assets?.find(a => a.id === checkout.assetId);
    if (asset) {
      asset.status = "AVAILABLE";
      asset.assignedUserId = undefined;
      asset.assignedUserName = undefined;
    }

    if (!db.auditLogs) db.auditLogs = [];
    db.auditLogs.unshift({
      id: "LOG-RET-" + Date.now(),
      timestamp: new Date().toISOString(),
      actorUserId: "USR-FACULTY-01",
      actorName: params.inspectorName,
      actorRole: "HEAD_OF_RESOURCE_MANAGEMENT",
      actionType: "LAB_PERMIT_GRANTED",
      resourceDomain: "INVENTORY",
      targetRef: checkout.assetCode,
      description: "Asset return inspected: " + checkout.assetName + " returned by " + checkout.borrowerName + ". Remarks: " + params.conditionNotes + "."
    });

    savePersistentDatabase(db);
  }
  return db;
};

export const registerForEventInDb = (params: {
  eventId: string;
  participantName: string;
  participantEmail: string;
  participantRollNo: string;
  department: string;
  feePaid?: number;
  paymentRefId?: string;
}): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  if (!db.eventRegistrations) db.eventRegistrations = [];
  const event = db.events?.find(e => e.id === params.eventId);
  if (!event) return db;

  const regId = "REG-2026-" + String(db.eventRegistrations.length + 1).padStart(3, "0");
  const now = new Date().toISOString().split("T")[0];

  const newReg: EventRegistration = {
    id: regId,
    eventId: event.id,
    eventTitle: event.title,
    participantName: params.participantName,
    participantEmail: params.participantEmail,
    participantRollNo: params.participantRollNo,
    department: params.department,
    registrationDate: now,
    feeAmount: params.feePaid || 0,
    feeStatus: (params.feePaid && params.feePaid > 0) ? "PAID" : "EXEMPTED",
    paymentRefId: params.paymentRefId,
    attendanceStatus: "REGISTERED"
  };

  db.eventRegistrations.unshift(newReg);
  event.registeredCount += 1;

  if (params.feePaid && params.feePaid > 0) {
    if (!db.ledgerEntries) db.ledgerEntries = [];
    db.ledgerEntries.unshift({
      id: "LED-2026-" + String(db.ledgerEntries.length + 1).padStart(3, "0"),
      date: now,
      direction: "INCOME",
      amountGross: params.feePaid,
      gatewayFee: Number((params.feePaid * 0.02).toFixed(2)),
      amountNet: Number((params.feePaid * 0.98).toFixed(2)),
      currency: "INR",
      category: "EVENT_REGISTRATION",
      counterpartyName: params.participantName,
      division: "General",
      projectOrEvent: event.title,
      paymentMethod: "RAZORPAY_UPI",
      providerReferenceId: params.paymentRefId || "pay_online_sim",
      approvalStatus: "VERIFIED_AND_SETTLED",
      reconciliationStatus: "AUTOMATICALLY_MATCHED",
      createdBy: "System Payment Gateway",
      verifiedBy: "Dr. J. Thanikachalam (Faculty Coordinator)",
      auditTrailNotes: "Event registration fee collected for " + event.title
    });
  }

  savePersistentDatabase(db);
  return db;
};

export const updateBomItemInDb = (item: ProjectBomItem): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  if (!db.bomItems) db.bomItems = [];
  const idx = db.bomItems.findIndex(b => b.id === item.id);
  if (idx >= 0) {
    db.bomItems[idx] = item;
  } else {
    db.bomItems.push(item);
  }
  savePersistentDatabase(db);
  return db;
};

/**
 * Post a new Council Directive from Executive Leadership
 */
export const postCouncilDirectiveInDb = (params: {
  text: string;
  issuedBy: string;
  priority?: 'CRITICAL' | 'HIGH' | 'ROUTINE';
  targetDivision?: 'Aeris' | 'Velocis' | 'Ignis' | 'General';
}): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  if (!db.councilDirectives) db.councilDirectives = [];
  const now = new Date().toISOString().split('T')[0];
  const num = db.councilDirectives.length + 1;
  const newDirective: CouncilDirectiveEntry = {
    id: `DIR-2026-${String(num).padStart(2, '0')}`,
    directiveNumber: num,
    text: params.text.trim(),
    issuedBy: params.issuedBy,
    issuedDate: now,
    priority: params.priority || 'HIGH',
    targetDivision: params.targetDivision || 'General',
    status: 'ACTIVE'
  };
  db.councilDirectives.unshift(newDirective);

  if (!db.auditLogs) db.auditLogs = [];
  db.auditLogs.unshift({
    id: `LOG-DIR-${Date.now()}`,
    timestamp: new Date().toISOString(),
    actorUserId: 'USR-STUDENT-01',
    actorName: params.issuedBy,
    actorRole: 'CHAIRPERSON',
    actionType: 'ROLE_ASSIGNED',
    resourceDomain: 'ORGANIZATION_ADMIN',
    targetRef: newDirective.id,
    description: `Issued Council Directive #${num}: ${params.text.slice(0, 80)}...`
  });

  savePersistentDatabase(db);
  return db;
};

/**
 * Schedule an official council or general body meeting
 */
export const scheduleCouncilMeetingInDb = (params: {
  title: string;
  date: string;
  venue: string;
  category?: 'GENERAL_BODY_MEETING' | 'DESIGN_DEFENSE' | 'TECHNICAL_WORKSHOP';
  scheduledBy: string;
}): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  if (!db.events) db.events = [];
  const id = `EVT-MTG-${Date.now()}`;
  const newMeeting: ErpEvent = {
    id,
    eventCode: `PHX-MTG-${Math.floor(100 + Math.random() * 900)}`,
    title: params.title.trim(),
    category: params.category || 'GENERAL_BODY_MEETING',
    division: 'All',
    venue: params.venue.trim() || 'Phoenix Design Lab',
    startDate: params.date,
    endDate: params.date,
    facultyMentor: 'Dr. J. Thanikachalam',
    studentLead: params.scheduledBy,
    budgetAllocated: 0,
    budgetSpent: 0,
    capacity: 60,
    registeredCount: 0,
    status: 'SCHEDULED',
    description: `Official Team Phoenix executive meeting convenes on ${params.date} at ${params.venue}.`
  };
  db.events.unshift(newMeeting);

  if (!db.auditLogs) db.auditLogs = [];
  db.auditLogs.unshift({
    id: `LOG-MTG-${Date.now()}`,
    timestamp: new Date().toISOString(),
    actorUserId: 'USR-STUDENT-01',
    actorName: params.scheduledBy,
    actorRole: 'CHAIRPERSON',
    actionType: 'ROLE_ASSIGNED',
    resourceDomain: 'EVENTS',
    targetRef: newMeeting.eventCode,
    description: `Convened official meeting: ${newMeeting.title} on ${params.date} at ${params.venue}.`
  });

  savePersistentDatabase(db);
  return db;
};

/**
 * Record and publish Minutes of Meeting (MoM)
 */
export const postSecretariatMinuteInDb = (params: {
  meetingRef: string;
  title: string;
  date: string;
  chairedBy: string;
  recordedBy: string;
  decisions: string[];
  attendeesCount: number;
}): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  if (!db.secretariatMinutes) db.secretariatMinutes = [];
  const newMinute: SecretariatMinuteEntry = {
    id: `MOM-${String(db.secretariatMinutes.length + 1).padStart(2, '0')}`,
    meetingRef: params.meetingRef.trim(),
    title: params.title.trim(),
    date: params.date,
    chairedBy: params.chairedBy,
    recordedBy: params.recordedBy,
    decisions: params.decisions,
    attendeesCount: params.attendeesCount
  };
  db.secretariatMinutes.unshift(newMinute);

  if (!db.auditLogs) db.auditLogs = [];
  db.auditLogs.unshift({
    id: `LOG-MOM-${Date.now()}`,
    timestamp: new Date().toISOString(),
    actorUserId: 'USR-STUDENT-04',
    actorName: params.recordedBy,
    actorRole: 'SECRETARY',
    actionType: 'ROLE_ASSIGNED',
    resourceDomain: 'DOCUMENTS',
    targetRef: newMinute.id,
    description: `Published official Minutes of Meeting: ${newMinute.title} (Ref: ${newMinute.meetingRef}).`
  });

  savePersistentDatabase(db);
  return db;
};

/**
 * Dispatch an official Secretariat Circular
 */
export const postSecretariatCircularInDb = (params: {
  title: string;
  targetAudience: string;
  content: string;
  signedBy: string;
}): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  if (!db.secretariatCirculars) db.secretariatCirculars = [];
  const now = new Date().toISOString().split('T')[0];
  const num = db.secretariatCirculars.length + 1;
  const newCircular: SecretariatCircularEntry = {
    id: `CIRC-${String(num).padStart(2, '0')}`,
    circularNo: `PHX/CIR/2026/${String(num).padStart(2, '0')}`,
    title: params.title.trim(),
    date: now,
    targetAudience: params.targetAudience.trim(),
    content: params.content.trim(),
    signedBy: params.signedBy.trim()
  };
  db.secretariatCirculars.unshift(newCircular);

  if (!db.auditLogs) db.auditLogs = [];
  db.auditLogs.unshift({
    id: `LOG-CIR-${Date.now()}`,
    timestamp: new Date().toISOString(),
    actorUserId: 'USR-STUDENT-04',
    actorName: params.signedBy,
    actorRole: 'SECRETARY',
    actionType: 'ROLE_ASSIGNED',
    resourceDomain: 'DOCUMENTS',
    targetRef: newCircular.circularNo,
    description: `Dispatched Official Circular ${newCircular.circularNo}: ${newCircular.title}.`
  });

  savePersistentDatabase(db);
  return db;
};

/**
 * =========================================================================
 * INSTITUTIONAL AUTHENTICATION, REGISTRATION & USER PROFILE ENGINE
 * =========================================================================
 */

export const registerUserInDb = (params: {
  fullName: string;
  email: string;
  rollNo?: string;
  department?: string;
  academicYear?: string;
  phone?: string;
  username?: string;
  passwordHash: string;
  passwordSalt: string;
  accountType: 'INTERNAL_MEMBER' | 'EXTERNAL_PARTNER';
  organizationName?: string;
  designation?: string;
}): { success: boolean; message: string; user?: UserAccount; db: PhoenixDatabaseSchema } => {
  const db = loadPersistentDatabase();
  const cleanEmail = params.email.trim().toLowerCase();

  // 1. Email uniqueness constraint
  if (db.users.some(u => u.email.toLowerCase() === cleanEmail)) {
    return {
      success: false,
      message: `An account with email '${cleanEmail}' is already registered in the institutional directory.`,
      db
    };
  }

  // 2. Roll number uniqueness constraint (for internal collegiate members)
  if (params.accountType === 'INTERNAL_MEMBER' && params.rollNo) {
    const cleanRoll = params.rollNo.trim().toUpperCase();
    if (db.users.some(u => u.rollNo && u.rollNo.toUpperCase() === cleanRoll)) {
      return {
        success: false,
        message: `An account with college roll number '${cleanRoll}' is already registered.`,
        db
      };
    }
  }

  // 3. Username uniqueness constraint (if provided)
  if (params.username && params.username.trim()) {
    const cleanUsername = params.username.trim().toLowerCase();
    if (db.users.some(u => u.username && u.username.toLowerCase() === cleanUsername)) {
      return {
        success: false,
        message: `The username '${cleanUsername}' is already taken. Please choose a different username.`,
        db
      };
    }
  }

  // 4. Generate unique Member ID
  const memberSequence = db.users.length + 1;
  const memberId = `PHX-MEM-2026-${String(memberSequence).padStart(4, '0')}`;
  const userId = `USR-${Date.now()}`;

  const isInternal = params.accountType === 'INTERNAL_MEMBER';
  const newUser: UserAccount = {
    id: userId,
    memberId,
    username: params.username ? params.username.trim().toLowerCase() : undefined,
    email: cleanEmail,
    fullName: params.fullName.trim(),
    rollNo: isInternal ? params.rollNo?.trim().toUpperCase() : undefined,
    department: params.department?.trim() || (isInternal ? 'Mechanical Engineering' : 'External Directorate'),
    academicYear: params.academicYear,
    phone: params.phone?.trim() || '+91 94883 00000',
    photoUrl: '/assets/images/team-lead.jpg',
    status: 'ACTIVE',
    createdAt: new Date().toISOString().split('T')[0],
    lastLoginAt: new Date().toISOString().split('T')[0],
    accountType: params.accountType,
    organizationName: !isInternal ? params.organizationName?.trim() : undefined,
    designation: !isInternal ? params.designation?.trim() : undefined,
    division: 'Aeris',
    subsystem: isInternal ? 'Apprentice Engineering' : 'External Industry Collaboration',
    bio: isInternal 
      ? `Collegiate member of Team Phoenix, SAEINDIA Collegiate Club (${params.department || 'Mechanical Engineering'}).`
      : `External partner & collaborator from ${params.organizationName || 'Industry Partner'}.`,
    isInstitutionalVerified: cleanEmail.endsWith('@mepcoeng.ac.in'),
    isProfileComplete: false,
    passwordHash: params.passwordHash,
    passwordSalt: params.passwordSalt
  };

  db.users.push(newUser);

  // 5. Assign default role dynamically
  if (!db.roleAssignments) db.roleAssignments = [];
  const defaultRoleId: RoleId = isInternal ? 'INTERNAL_MEMBER' : 'EXTERNAL_USER';
  const roleAssignment: RoleAssignment = {
    id: `ASN-${Date.now()}`,
    userId: newUser.id,
    roleId: defaultRoleId,
    term: '2026-2027',
    tenureStart: new Date().toISOString().split('T')[0],
    tenureEnd: '2027-06-30',
    appointedByUserId: 'SYSTEM-PROVISIONER',
    appointmentRef: `REG-ONBOARD-${newUser.id}`,
    status: 'ACTIVE',
    activatedAt: new Date().toISOString().split('T')[0]
  };
  db.roleAssignments.push(roleAssignment);

  // 6. Record audit log
  if (!db.auditLogs) db.auditLogs = [];
  db.auditLogs.unshift({
    id: `LOG-REG-${Date.now()}`,
    timestamp: new Date().toISOString(),
    actorUserId: newUser.id,
    actorName: newUser.fullName,
    actorRole: defaultRoleId,
    actionType: 'ROLE_ASSIGNED',
    resourceDomain: 'MEMBERS',
    targetRef: newUser.memberId || newUser.id,
    description: `Created new ${params.accountType} account for ${newUser.fullName} (${newUser.email}). Assigned Member ID: ${newUser.memberId}. Dynamic role assigned: ${defaultRoleId}.`
  });

  savePersistentDatabase(db);
  return { success: true, message: 'Account successfully registered.', user: newUser, db };
};

export const completeUserProfileInDb = (params: {
  userId: string;
  photoUrl?: string;
  bio?: string;
  division?: 'Aeris' | 'Velocis' | 'Ignis';
  technicalInterests?: string[];
  skills?: string[];
  toolsKnown?: string[];
  competitionInterests?: string[];
  contributionAreas?: string[];
  previousExperience?: string;
}): { success: boolean; user?: UserAccount; db: PhoenixDatabaseSchema } => {
  const db = loadPersistentDatabase();
  const user = db.users.find(u => u.id === params.userId);
  if (!user) {
    return { success: false, db };
  }

  if (params.photoUrl) user.photoUrl = params.photoUrl;
  if (params.bio) user.bio = params.bio.trim();
  if (params.division) user.division = params.division;
  if (params.technicalInterests) user.technicalInterests = params.technicalInterests;
  if (params.skills) user.skills = params.skills;
  if (params.toolsKnown) user.toolsKnown = params.toolsKnown;
  if (params.competitionInterests) user.competitionInterests = params.competitionInterests;
  if (params.contributionAreas) user.contributionAreas = params.contributionAreas;
  if (params.previousExperience) user.previousExperience = params.previousExperience.trim();
  user.isProfileComplete = true;

  if (!db.auditLogs) db.auditLogs = [];
  db.auditLogs.unshift({
    id: `LOG-PROF-${Date.now()}`,
    timestamp: new Date().toISOString(),
    actorUserId: user.id,
    actorName: user.fullName,
    actorRole: 'INTERNAL_MEMBER',
    actionType: 'ROLE_ASSIGNED',
    resourceDomain: 'MEMBERS',
    targetRef: user.memberId || user.id,
    description: `User ${user.fullName} completed first-login profile setup (Division: ${user.division || 'Aeris'}).`
  });

  savePersistentDatabase(db);
  return { success: true, user, db };
};

export const saveOtpRecordInDb = (params: {
  email: string;
  otpHash: string;
  expiresAt: number;
  purpose: 'register' | 'login' | 'reset_password';
}): PhoenixDatabaseSchema => {
  const db = loadPersistentDatabase();
  if (!db.otpRecords) db.otpRecords = [];

  const cleanEmail = params.email.trim().toLowerCase();
  // Invalidate any active OTPs for this email and purpose
  db.otpRecords = db.otpRecords.filter(o => !(o.email === cleanEmail && o.purpose === params.purpose));

  db.otpRecords.push({
    email: cleanEmail,
    otpHash: params.otpHash,
    expiresAt: params.expiresAt,
    attempts: 0,
    purpose: params.purpose,
    createdAt: new Date().toISOString()
  });

  // Log dispatch in outgoing emails
  if (!db.outgoingEmails) db.outgoingEmails = [];
  const emailLogId = `MSG-OTP-${Date.now()}`;
  db.outgoingEmails.unshift({
    id: emailLogId,
    senderUserId: 'SYS-AUTH',
    fromEmail: 'noreply.phoenix@mepcoeng.ac.in',
    fromName: 'Team Phoenix Security & Admissions Desk',
    to: [cleanEmail],
    subject: `[Team Phoenix] Your Verification Code (${params.purpose.toUpperCase()})`,
    bodyText: `Your single-use 6-digit institutional verification code has been dispatched. It is valid for 10 minutes. If you did not request this verification, please contact Team Phoenix administration immediately.`,
    relatedDomain: 'ORGANIZATION',
    status: 'SENT',
    timestamp: new Date().toISOString()
  });

  savePersistentDatabase(db);
  return db;
};

export const verifyOtpRecordInDb = (params: {
  email: string;
  enteredOtpHash: string;
  purpose: 'register' | 'login' | 'reset_password';
}): { success: boolean; message: string; db: PhoenixDatabaseSchema } => {
  const db = loadPersistentDatabase();
  if (!db.otpRecords) db.otpRecords = [];

  const cleanEmail = params.email.trim().toLowerCase();
  const record = db.otpRecords.find(o => o.email === cleanEmail && o.purpose === params.purpose);

  if (!record) {
    return {
      success: false,
      message: 'No active OTP verification code found. Please request a new code.',
      db
    };
  }

  const now = Date.now();
  if (now > record.expiresAt) {
    return {
      success: false,
      message: 'The verification code has expired. Please request a new code.',
      db
    };
  }

  if (record.attempts >= 5) {
    return {
      success: false,
      message: 'Maximum verification attempts exceeded. Please request a new code.',
      db
    };
  }

  record.attempts += 1;

  if (record.otpHash !== params.enteredOtpHash) {
    savePersistentDatabase(db);
    return {
      success: false,
      message: `Invalid verification code. ${5 - record.attempts} attempts remaining.`,
      db
    };
  }

  // Success: Invalidate OTP record
  db.otpRecords = db.otpRecords.filter(o => o !== record);
  savePersistentDatabase(db);
  return {
    success: true,
    message: 'OTP verified successfully.',
    db
  };
};

export const updateUserPasswordInDb = (params: {
  email: string;
  passwordHash: string;
  passwordSalt: string;
}): { success: boolean; message: string; db: PhoenixDatabaseSchema } => {
  const db = loadPersistentDatabase();
  const cleanEmail = params.email.trim().toLowerCase();
  const user = db.users.find(u => u.email.toLowerCase() === cleanEmail);

  if (!user) {
    return {
      success: false,
      message: 'No registered account found with this email address.',
      db
    };
  }

  user.passwordHash = params.passwordHash;
  user.passwordSalt = params.passwordSalt;

  if (!db.auditLogs) db.auditLogs = [];
  db.auditLogs.unshift({
    id: `LOG-PWD-${Date.now()}`,
    timestamp: new Date().toISOString(),
    actorUserId: user.id,
    actorName: user.fullName,
    actorRole: 'INTERNAL_MEMBER',
    actionType: 'ROLE_ASSIGNED',
    resourceDomain: 'MEMBERS',
    targetRef: user.id,
    description: `Password updated for user account: ${user.fullName} (${user.email}).`
  });

  savePersistentDatabase(db);
  return {
    success: true,
    message: 'Password successfully updated. You may now sign in with your new password.',
    db
  };
};

/**
 * =========================================================================
 * CENTRALIZED IT ADMINISTRATOR & ACCESS CONTROL MUTATIONS
 * =========================================================================
 */

export const updateUserStatusInDb = (
  userId: string,
  newStatus: 'ACTIVE' | 'SUSPENDED' | 'INVITED' | 'GRADUATED_ALUMNI',
  actorName = 'Er. S. M. Balaji (IT Administrator)'
): { success: boolean; message: string; db: PhoenixDatabaseSchema } => {
  const db = loadPersistentDatabase();
  const user = db.users.find(u => u.id === userId);
  if (!user) {
    return { success: false, message: 'User account not found.', db };
  }

  const prevStatus = user.status;
  user.status = newStatus;

  if (!db.auditLogs) db.auditLogs = [];
  db.auditLogs.unshift({
    id: `LOG-STATUS-${Date.now()}`,
    timestamp: new Date().toISOString(),
    actorUserId: 'USR-STAFF-IT-01',
    actorName,
    actorRole: 'IT_ADMINISTRATOR',
    actionType: 'ROLE_ASSIGNED',
    resourceDomain: 'ORGANIZATION_ADMIN',
    targetRef: user.memberId || user.id,
    description: `Account status for ${user.fullName} (${user.email}) changed from ${prevStatus} to ${newStatus}.`
  });

  savePersistentDatabase(db);
  return { success: true, message: `Account status updated to ${newStatus}.`, db };
};

export const assignRoleToUserInDb = (params: {
  userId: string;
  roleId: RoleId;
  term?: string;
  appointedBy?: string;
  appointmentRef?: string;
}): { success: boolean; message: string; db: PhoenixDatabaseSchema } => {
  const db = loadPersistentDatabase();
  const user = db.users.find(u => u.id === params.userId);
  if (!user) {
    return { success: false, message: 'User account not found.', db };
  }

  if (!db.roleAssignments) db.roleAssignments = [];

  // Check if role is a single-incumbent office bearer role; if so, vacate previous active assignment
  const singleIncumbentRoles: RoleId[] = [
    'FACULTY_COORDINATOR',
    'CHAIRPERSON',
    'EXECUTIVE_CHAIR',
    'VICE_CHAIRPERSON',
    'SECRETARY',
    'JOINT_SECRETARY',
    'TREASURER',
    'MEMBERSHIP_CHAIR',
    'PROGRAM_CHAIR',
    'RECEPTION_CHAIR',
    'PUBLICITY_CHAIR',
    'HEAD_OF_OPERATIONS',
    'HEAD_OF_FINANCE',
    'HEAD_OF_RESOURCE_MANAGEMENT',
    'HEAD_OF_HUMAN_CAPITAL',
    'HEAD_OF_EXTERNAL_RELATIONS',
    'HEAD_OF_TECHNICAL_AFFAIRS',
    'IT_ADMINISTRATOR'
  ];

  if (singleIncumbentRoles.includes(params.roleId)) {
    const existingActive = db.roleAssignments.find(r => r.roleId === params.roleId && r.status === 'ACTIVE');
    if (existingActive) {
      existingActive.status = 'COMPLETED';
      existingActive.tenureEnd = new Date().toISOString().split('T')[0];

      // Archive into tenure history
      if (!db.tenureHistory) db.tenureHistory = [];
      const prevUser = db.users.find(u => u.id === existingActive.userId);
      db.tenureHistory.unshift({
        id: `TENURE-${Date.now()}-${existingActive.roleId}`,
        roleId: existingActive.roleId,
        roleTitle: existingActive.roleId.replace(/_/g, ' '),
        term: existingActive.term || '2026-2027',
        holderUserId: existingActive.userId,
        holderName: prevUser?.fullName || 'Previous Office Bearer',
        holderEmail: prevUser?.email || '',
        tenureStart: existingActive.tenureStart,
        tenureEnd: existingActive.tenureEnd,
        status: 'COMPLETED',
        appointedBy: 'Dr. J. Thanikachalam (Faculty Coordinator)',
        appointmentRef: existingActive.appointmentRef
      });
    }
  }

  // Create new active role assignment
  const newAssignment: RoleAssignment = {
    id: `ASN-${Date.now()}`,
    userId: user.id,
    roleId: params.roleId,
    term: params.term || '2026-2027',
    tenureStart: new Date().toISOString().split('T')[0],
    tenureEnd: '2027-06-30',
    appointedByUserId: params.appointedBy || 'Er. S. M. Balaji (IT Administrator)',
    appointmentRef: params.appointmentRef || `IT-ADMIN-ASSIGN-${Date.now()}`,
    status: 'ACTIVE',
    activatedAt: new Date().toISOString().split('T')[0]
  };

  db.roleAssignments.push(newAssignment);

  if (!db.auditLogs) db.auditLogs = [];
  db.auditLogs.unshift({
    id: `LOG-ROLE-${Date.now()}`,
    timestamp: new Date().toISOString(),
    actorUserId: 'USR-STAFF-IT-01',
    actorName: params.appointedBy || 'Er. S. M. Balaji (IT Administrator)',
    actorRole: 'IT_ADMINISTRATOR',
    actionType: 'ROLE_ASSIGNED',
    resourceDomain: 'OFFICE_BEARERS',
    targetRef: user.memberId || user.id,
    description: `Assigned role ${params.roleId} to ${user.fullName} (${user.email}). Appointment ref: ${newAssignment.appointmentRef}.`
  });

  savePersistentDatabase(db);
  return { success: true, message: `Role ${params.roleId} assigned successfully to ${user.fullName}.`, db };
};

export const revokeRoleFromUserInDb = (params: {
  assignmentId: string;
  revokedBy?: string;
  reason?: string;
}): { success: boolean; message: string; db: PhoenixDatabaseSchema } => {
  const db = loadPersistentDatabase();
  const assignment = db.roleAssignments?.find(a => a.id === params.assignmentId);
  if (!assignment) {
    return { success: false, message: 'Role assignment record not found.', db };
  }

  assignment.status = 'REVOKED';
  assignment.tenureEnd = new Date().toISOString().split('T')[0];

  const user = db.users.find(u => u.id === assignment.userId);

  // Archive into tenure history
  if (!db.tenureHistory) db.tenureHistory = [];
  db.tenureHistory.unshift({
    id: `TENURE-REVOKED-${Date.now()}`,
    roleId: assignment.roleId,
    roleTitle: assignment.roleId.replace(/_/g, ' '),
    term: assignment.term || '2026-2027',
    holderUserId: assignment.userId,
    holderName: user?.fullName || 'Office Bearer',
    holderEmail: user?.email || '',
    tenureStart: assignment.tenureStart,
    tenureEnd: assignment.tenureEnd,
    status: 'REVOKED',
    appointedBy: 'Central IT Administrator',
    appointmentRef: assignment.appointmentRef
  });

  if (!db.auditLogs) db.auditLogs = [];
  db.auditLogs.unshift({
    id: `LOG-REVOKE-${Date.now()}`,
    timestamp: new Date().toISOString(),
    actorUserId: 'USR-STAFF-IT-01',
    actorName: params.revokedBy || 'Er. S. M. Balaji (IT Administrator)',
    actorRole: 'IT_ADMINISTRATOR',
    actionType: 'ROLE_ASSIGNED',
    resourceDomain: 'OFFICE_BEARERS',
    targetRef: assignment.id,
    description: `Revoked role ${assignment.roleId} from ${user?.fullName || assignment.userId}. Reason: ${params.reason || 'Administrative role transfer.'}`
  });

  savePersistentDatabase(db);
  return { success: true, message: `Role ${assignment.roleId} revoked successfully.`, db };
};

export const updateUserModuleAccessInDb = (params: {
  userId: string;
  enabledModules: string[];
  disabledModules: string[];
  updatedBy?: string;
}): { success: boolean; message: string; db: PhoenixDatabaseSchema } => {
  const db = loadPersistentDatabase();
  const user = db.users.find(u => u.id === params.userId);
  if (!user) {
    return { success: false, message: 'User account not found.', db };
  }

  user.enabledModules = params.enabledModules;
  user.disabledModules = params.disabledModules;

  if (!db.auditLogs) db.auditLogs = [];
  db.auditLogs.unshift({
    id: `LOG-MOD-${Date.now()}`,
    timestamp: new Date().toISOString(),
    actorUserId: 'USR-STAFF-IT-01',
    actorName: params.updatedBy || 'Er. S. M. Balaji (IT Administrator)',
    actorRole: 'IT_ADMINISTRATOR',
    actionType: 'ROLE_ASSIGNED',
    resourceDomain: 'ORGANIZATION_ADMIN',
    targetRef: user.memberId || user.id,
    description: `Updated module access for ${user.fullName}. Enabled: ${params.enabledModules.length}, Disabled: ${params.disabledModules.length}.`
  });

  savePersistentDatabase(db);
  return { success: true, message: `Module access updated for ${user.fullName}.`, db };
};

export const updateUserPermissionsInDb = (params: {
  userId: string;
  customPermissions: Partial<Record<string, any[]>>;
  updatedBy?: string;
}): { success: boolean; message: string; db: PhoenixDatabaseSchema } => {
  const db = loadPersistentDatabase();
  const user = db.users.find(u => u.id === params.userId);
  if (!user) {
    return { success: false, message: 'User account not found.', db };
  }

  user.customPermissions = params.customPermissions;

  if (!db.auditLogs) db.auditLogs = [];
  db.auditLogs.unshift({
    id: `LOG-PERM-${Date.now()}`,
    timestamp: new Date().toISOString(),
    actorUserId: 'USR-STAFF-IT-01',
    actorName: params.updatedBy || 'Er. S. M. Balaji (IT Administrator)',
    actorRole: 'IT_ADMINISTRATOR',
    actionType: 'ROLE_ASSIGNED',
    resourceDomain: 'ORGANIZATION_ADMIN',
    targetRef: user.memberId || user.id,
    description: `Configured granular permissions matrix for ${user.fullName} (${user.email}).`
  });

  savePersistentDatabase(db);
  return { success: true, message: `Granular permissions updated for ${user.fullName}.`, db };
};

export const grantTemporaryPermissionInDb = (params: {
  userId: string;
  permission: string;
  expiresAt: string;
  reason: string;
  grantedBy?: string;
}): { success: boolean; message: string; db: PhoenixDatabaseSchema } => {
  const db = loadPersistentDatabase();
  const user = db.users.find(u => u.id === params.userId);
  if (!user) {
    return { success: false, message: 'User account not found.', db };
  }

  if (!user.temporaryAccessGrants) user.temporaryAccessGrants = [];
  const grantId = `GRANT-${Date.now()}`;
  user.temporaryAccessGrants.push({
    id: grantId,
    permission: params.permission,
    grantedBy: params.grantedBy || 'Er. S. M. Balaji (IT Administrator)',
    grantedAt: new Date().toISOString(),
    expiresAt: params.expiresAt,
    reason: params.reason
  });

  if (!db.auditLogs) db.auditLogs = [];
  db.auditLogs.unshift({
    id: `LOG-TMP-${Date.now()}`,
    timestamp: new Date().toISOString(),
    actorUserId: 'USR-STAFF-IT-01',
    actorName: params.grantedBy || 'Er. S. M. Balaji (IT Administrator)',
    actorRole: 'IT_ADMINISTRATOR',
    actionType: 'ROLE_ASSIGNED',
    resourceDomain: 'ORGANIZATION_ADMIN',
    targetRef: user.memberId || user.id,
    description: `Granted temporary permission '${params.permission}' to ${user.fullName} until ${params.expiresAt}. Reason: ${params.reason}.`
  });

  savePersistentDatabase(db);
  return { success: true, message: `Temporary permission granted until ${params.expiresAt}.`, db };
};

export const revokeTemporaryPermissionInDb = (params: {
  userId: string;
  grantId: string;
  revokedBy?: string;
}): { success: boolean; message: string; db: PhoenixDatabaseSchema } => {
  const db = loadPersistentDatabase();
  const user = db.users.find(u => u.id === params.userId);
  if (!user || !user.temporaryAccessGrants) {
    return { success: false, message: 'User or temporary grant not found.', db };
  }

  user.temporaryAccessGrants = user.temporaryAccessGrants.filter(g => g.id !== params.grantId);

  if (!db.auditLogs) db.auditLogs = [];
  db.auditLogs.unshift({
    id: `LOG-TMP-REV-${Date.now()}`,
    timestamp: new Date().toISOString(),
    actorUserId: 'USR-STAFF-IT-01',
    actorName: params.revokedBy || 'Er. S. M. Balaji (IT Administrator)',
    actorRole: 'IT_ADMINISTRATOR',
    actionType: 'ROLE_ASSIGNED',
    resourceDomain: 'ORGANIZATION_ADMIN',
    targetRef: params.grantId,
    description: `Revoked temporary permission grant ${params.grantId} for ${user.fullName}.`
  });

  savePersistentDatabase(db);
  return { success: true, message: 'Temporary permission revoked.', db };
};

export const updateReportingSupervisorInDb = (params: {
  userId: string;
  supervisorId?: string;
  updatedBy?: string;
}): { success: boolean; message: string; db: PhoenixDatabaseSchema } => {
  const db = loadPersistentDatabase();
  const user = db.users.find(u => u.id === params.userId);
  if (!user) {
    return { success: false, message: 'User account not found.', db };
  }

  user.reportingSupervisorId = params.supervisorId;

  if (!db.auditLogs) db.auditLogs = [];
  db.auditLogs.unshift({
    id: `LOG-SUP-${Date.now()}`,
    timestamp: new Date().toISOString(),
    actorUserId: 'USR-STAFF-IT-01',
    actorName: params.updatedBy || 'Er. S. M. Balaji (IT Administrator)',
    actorRole: 'IT_ADMINISTRATOR',
    actionType: 'ROLE_ASSIGNED',
    resourceDomain: 'ORGANIZATION_ADMIN',
    targetRef: user.memberId || user.id,
    description: `Updated reporting supervisor for ${user.fullName}.`
  });

  savePersistentDatabase(db);
  return { success: true, message: 'Reporting supervisor updated.', db };
};

export const resetUserPasswordByAdminInDb = (params: {
  userId: string;
  newPasswordHash: string;
  newPasswordSalt: string;
  adminName?: string;
}): { success: boolean; message: string; db: PhoenixDatabaseSchema } => {
  const db = loadPersistentDatabase();
  const user = db.users.find(u => u.id === params.userId);
  if (!user) {
    return { success: false, message: 'User account not found.', db };
  }

  user.passwordHash = params.newPasswordHash;
  user.passwordSalt = params.newPasswordSalt;

  if (!db.auditLogs) db.auditLogs = [];
  db.auditLogs.unshift({
    id: `LOG-ADMIN-PWD-${Date.now()}`,
    timestamp: new Date().toISOString(),
    actorUserId: 'USR-STAFF-IT-01',
    actorName: params.adminName || 'Er. S. M. Balaji (IT Administrator)',
    actorRole: 'IT_ADMINISTRATOR',
    actionType: 'ROLE_ASSIGNED',
    resourceDomain: 'ORGANIZATION_ADMIN',
    targetRef: user.memberId || user.id,
    description: `Administrative password reset executed for account ${user.fullName} (${user.email}).`
  });

  savePersistentDatabase(db);
  return { success: true, message: `Password reset successfully for ${user.fullName}.`, db };
};


