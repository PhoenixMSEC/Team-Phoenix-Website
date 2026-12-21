export type OfficeBearerRoleId =
  | 'faculty-coordinator'
  | 'chairperson'
  | 'executive-chair'
  | 'vice-chairperson'
  | 'secretary'
  | 'joint-secretary'
  | 'treasurer'
  | 'membership-chair'
  | 'program-chair'
  | 'reception-chair'
  | 'publicity-chair'
  | 'head-operations'
  | 'head-finance'
  | 'head-resource-mgmt'
  | 'head-human-capital'
  | 'head-external-relations'
  | 'head-technical-affairs'
  | 'it-administrator';

export type UserTier = 'office_bearer' | 'member' | 'external';

export interface OfficeBearerAppointee {
  email: string;
  fullName: string;
  rollNo?: string;
  department?: string;
  term: string; // e.g. "2026-2027"
  appointedBy: string;
  appointedAt: string;
}

export interface OfficeBearerRoleDefinition {
  id: OfficeBearerRoleId;
  number: number;
  title: string;
  alternateTitle?: string;
  category: 'Faculty Oversight' | 'Executive Council' | 'Administrative Secretariat' | 'Operational & Technical Directorate';
  charterReference: string;
  scopeSummary: string;
  constitutionalPowers: string[];
  keyDuties: string[];
  dashboardPermissions: string[];
  badgeColor: string;
  defaultEmail: string;
  defaultName: string;
  defaultRollNo: string;
  department?: string;
  divisionLabel?: string;
  personBio?: string;
  photoUrl?: string;
  socialHandles?: {
    linkedin?: string;
    github?: string;
    instagram?: string;
    website?: string;
  };
}

export const OFFICE_BEARER_ROLES: OfficeBearerRoleDefinition[] = [
  {
    id: 'faculty-coordinator',
    number: 0,
    title: 'Faculty Coordinator & Senior Advisor',
    alternateTitle: 'Institutional Patron & Staff Advisor',
    category: 'Faculty Oversight',
    charterReference: 'Chapter III, Section 3 - Faculty Advisory Board',
    scopeSummary: 'Supreme institutional authority bridging Mepco Schlenk Engineering College administration, SAEINDIA collegiate division, and Team Phoenix student governance. Holds absolute oversight over all appointments, budgets, capstone safety, and grievances.',
    constitutionalPowers: [
      'Supreme constitutional authority to nominate, ratify, vacate, and transfer all 16 Office Bearers and Executive Council appointments',
      'Absolute financial authority: approve, disburse, audit, or veto all divisional budgets, procurements, and sponsorship funds',
      'Technical Gateway clearance authority for PDR/CDR design sign-offs and competition on-duty permissions',
      'Direct jurisdiction over student grievance redressal, academic compliance, and lab safety clearances (CNC, Dyno, Composites)'
    ],
    keyDuties: [
      'Maintain direct institutional liaison with College Principal, HOD Mechanical, and SAEINDIA Southern Section',
      'Preside over annual leadership transitions and ratify official student rosters',
      'Supervise academic compliance, safety standards, and competition approvals'
    ],
    dashboardPermissions: [
      'manage_nominations',
      'manage_office_bearers_crud',
      'approve_operating_finances',
      'review_project_works',
      'grievance_redressal',
      'view_all_telemetry',
      'approve_clearances',
      'ratify_charter',
      'view_financial_audit'
    ],
    badgeColor: 'border-amber-400 text-amber-400 bg-amber-500/10',
    defaultEmail: 'jthanik@mepcoeng.ac.in',
    defaultName: 'Dr. J. Thanikachalam',
    defaultRollNo: 'FACULTY-MECH-01',
    department: 'Department of Mechanical Engineering',
    divisionLabel: 'Faculty Advisory Board',
    personBio: 'Dr. J. Thanikachalam serves as Senior Staff Advisor & Faculty Coordinator for SAEINDIA Collegiate Chapter No. 2005-TN within the Department of Mechanical Engineering at Mepco Schlenk Engineering College (Autonomous), Sivakasi. He mentors student engineering teams across competition readiness, laboratory governance, industrial sponsorship clearances, and inter-departmental research alignment.',
    photoUrl: '/assets/images/crew/dr-thanikachalam.jpg',
    socialHandles: {
      linkedin: 'https://www.linkedin.com/in/thanikachalam-mepco',
      website: 'https://mepcoeng.ac.in'
    }
  },
  {
    id: 'chairperson',
    number: 1,
    title: 'Chairperson',
    alternateTitle: 'Student President & Executive Head',
    category: 'Executive Council',
    charterReference: 'Chapter III, Section 4.1 - Office of the Student Chairperson',
    scopeSummary: 'Highest-ranking student executive officer wielding comprehensive administrative leadership, strategic vision, and collegiate representation for Team Phoenix.',
    constitutionalPowers: [
      'Preside over General Body Meetings (GBM) and convene emergency Executive Council sessions',
      'Issue executive directives binding upon all engineering divisions (Aeris, Velocis, Ignis)',
      'Co-sign financial disbursement requests alongside Treasurer and Faculty Coordinator',
      'Appoint ad-hoc technical committees and assign capstone research leads'
    ],
    keyDuties: [
      'Direct overall strategic roadmap, competition participation, and annual organizational goals',
      'Ensure strict adherence to the Team Phoenix Charter V1.0 across all operations',
      'Deliver the Annual Presidential Address and formal activity reports to college authorities'
    ],
    dashboardPermissions: [
      'issue_directives',
      'convene_gbm',
      'co_sign_finance',
      'view_all_telemetry',
      'assign_capstones'
    ],
    badgeColor: 'border-yellow-400 text-yellow-400 bg-yellow-500/10',
    defaultEmail: 'akhileshvs_bme27@mepcoeng.ac.in',
    defaultName: 'Akhilesh V S',
    defaultRollNo: '23BME057',
    department: 'Department of Mechanical Engineering',
    personBio: 'An undergraduate mechanical engineering student leading Team Phoenix as Student Chairperson for the 2026–2027 tenure. Akhilesh directs the club’s multidisciplinary roadmap across Phoenix Aeris, Velocis, and Ignis, coordinating faculty reviews, inter-divisional milestones, and national SAEINDIA & NIDAR representation.',
    socialHandles: {
      linkedin: 'https://www.linkedin.com/in/akhilesh-v-s/'
    }
  },
  {
    id: 'executive-chair',
    number: 2,
    title: 'Executive Chair',
    alternateTitle: 'Council Operations Director',
    category: 'Executive Council',
    charterReference: 'Chapter III, Section 4.2 - Office of the Executive Chair',
    scopeSummary: 'Senior executive officer responsible for high-level organizational execution, inter-divisional alignment, and council synchronization.',
    constitutionalPowers: [
      'Execute council directives across technical and operational directorates',
      'Preside over council meetings in designated absence of Chairperson',
      'Authorize inter-divisional resource sharing protocols between Aeris, Velocis, and Ignis'
    ],
    keyDuties: [
      'Maintain weekly progress audits across all active competition project milestones',
      'Coordinate execution of strategic partnerships, symposium workshops, and industrial visits',
      'Ensure cross-functional resolution of operational bottlenecks'
    ],
    dashboardPermissions: [
      'inter_divisional_sync',
      'audit_milestones',
      'convene_ecm',
      'view_all_telemetry'
    ],
    badgeColor: 'border-orange-400 text-orange-400 bg-orange-500/10',
    defaultEmail: 'prabas17112005_bme27@mepcoeng.ac.in',
    defaultName: 'Prabhakaran S',
    defaultRollNo: '23BME042',
    department: 'Department of Mechanical Engineering',
    personBio: 'Serving as Executive Chair for 2026–2027, Prabhakaran bridges strategic Executive Council decisions with weekly shop-floor execution across the mechanical and autonomy divisions, tracking build readiness and symposium outreach.',
    socialHandles: {
      linkedin: 'https://www.linkedin.com/in/prabhakaran-s-362583324/'
    }
  },
  {
    id: 'vice-chairperson',
    number: 3,
    title: 'Vice Chairperson',
    alternateTitle: 'Deputy Executive Officer',
    category: 'Executive Council',
    charterReference: 'Chapter III, Section 4.3 - Office of the Student Vice Chairperson',
    scopeSummary: 'Secondary student executive officer assisting the Chairperson in governance, operational monitoring, and divisional alignment.',
    constitutionalPowers: [
      'Assume executive powers of Chairperson during temporary disability, absence, or delegation',
      'Direct internal grievance review and oversee team wellness with Head of Human Capital',
      'Authorize divisional attendance registers and review disciplinary submissions'
    ],
    keyDuties: [
      'Coordinate day-to-day workflow across junior student engineers and apprentices',
      'Monitor divisional project schedules and verify pre-competition testing readiness',
      'Assist Secretary in drafting official quarterly performance dossiers'
    ],
    dashboardPermissions: [
      'deputy_executive',
      'grievance_review',
      'attendance_audit',
      'view_divisional_reports'
    ],
    badgeColor: 'border-amber-300 text-amber-300 bg-amber-500/10',
    defaultEmail: 'skumar.7447_bme028@mepcoeng.ac.in',
    defaultName: 'Haridev S D',
    defaultRollNo: '23BME068',
    department: 'Department of Mechanical Engineering',
    personBio: 'As Vice Chairperson for the 2026–2027 term, Haridev supports central student governance, oversees apprentice integration across the three engineering guilds, and tracks pre-event inspection schedules.',
    socialHandles: {
      linkedin: 'https://www.linkedin.com/in/haridev-sd-42415b42a/'
    }
  },
  {
    id: 'secretary',
    number: 4,
    title: 'Secretary',
    alternateTitle: 'Chief Documentation Officer',
    category: 'Administrative Secretariat',
    charterReference: 'Chapter III, Section 4.4 - Office of the Secretary',
    scopeSummary: 'Official custodian of records, constitutional documentation, correspondence, and formal meeting proceedings.',
    constitutionalPowers: [
      'Issue official meeting notifications, agendas, and constitutional resolutions',
      'Certify authentic minutes of General Body and Executive Council meetings',
      'Maintain the permanent Charter repository, register of members, and institutional correspondence'
    ],
    keyDuties: [
      'Publish meeting minutes within 48 hours of session adjournments',
      'Coordinate official approvals, permissions, and room bookings with college departments',
      'Preserve telemetry data logs, competition entries, and historical archives'
    ],
    dashboardPermissions: [
      'publish_minutes',
      'dispatch_notices',
      'manage_charter_archive',
      'certify_documents'
    ],
    badgeColor: 'border-cyan-400 text-cyan-400 bg-cyan-500/10',
    defaultEmail: 'aakashkali06_bme27@mepcoeng.ac.in',
    defaultName: 'Kaliyappan K',
    defaultRollNo: '23BME089',
    department: 'Department of Mechanical Engineering',
    personBio: 'Serving as Secretary of Team Phoenix, Kaliyappan maintains constitutional documentation, certifies General Body and council resolutions, and manages institutional correspondence for the collegiate chapter.',
    socialHandles: {
      linkedin: 'https://www.linkedin.com/in/kaliyappan-k21042006/'
    }
  },
  {
    id: 'joint-secretary',
    number: 5,
    title: 'Joint Secretary',
    alternateTitle: 'Deputy Administrative Officer',
    category: 'Administrative Secretariat',
    charterReference: 'Chapter III, Section 4.5 - Office of the Joint Secretary',
    scopeSummary: 'Secondary administrative officer assisting the Secretary in communications, attendance logs, and student documentation.',
    constitutionalPowers: [
      'Maintain daily laboratory attendance registers and workstation sign-ins',
      'Draft institutional permissions, lab pass requisitions, and student leave documentation',
      'Act as recording secretary during technical review sessions'
    ],
    keyDuties: [
      'Compile student engagement metrics and submit weekly presence audits',
      'Manage digital communication channels and internal announcement boards',
      'Coordinate logistical paperwork for outstation competitions'
    ],
    dashboardPermissions: [
      'daily_attendance',
      'draft_circulars',
      'manage_lab_passes'
    ],
    badgeColor: 'border-teal-400 text-teal-400 bg-teal-500/10',
    defaultEmail: 'gurusaravana871_bme28@mepcoeng.ac.in',
    defaultName: 'Saravana Guru M',
    defaultRollNo: '23BME014',
    department: 'Department of Mechanical Engineering',
    personBio: 'As Joint Secretary, Saravana Guru coordinates internal communications, workshop attendance logs, and institutional travel and laboratory clearance records across the 2026–2027 build cycle.',
    socialHandles: {
      linkedin: 'https://www.linkedin.com/in/saravana-guru-b6b91633b/'
    }
  },
  {
    id: 'treasurer',
    number: 6,
    title: 'Treasurer',
    alternateTitle: 'Chief Financial Officer',
    category: 'Administrative Secretariat',
    charterReference: 'Chapter III, Section 4.6 & Chapter VIII - Financial Governance',
    scopeSummary: 'Sole student custodian of collegiate accounts, sponsorship funds, procurement budgets, and expense reconciliations.',
    constitutionalPowers: [
      'Maintain official financial ledgers, bank records, and cash transaction books',
      'Audit all division purchase requisitions prior to submission to Faculty Coordinator',
      'Enforce expenditure caps and disburse verified member travel/component reimbursements'
    ],
    keyDuties: [
      'Prepare the Annual Financial Budget and quarterly expenditure balance sheets',
      'Reconcile sponsorship funds received against verified deliverable milestones',
      'Conduct pre-audit inspections before institutional and SAE audits'
    ],
    dashboardPermissions: [
      'manage_ledger',
      'approve_reimbursements',
      'sponsorship_funds',
      'budget_allocation'
    ],
    badgeColor: 'border-emerald-400 text-emerald-400 bg-emerald-500/10',
    defaultEmail: 'rsri70606_bme27@mepcoeng.ac.in',
    defaultName: 'Sri Ram S R',
    defaultRollNo: '23BME061',
    department: 'Department of Mechanical Engineering',
    personBio: 'As Treasurer for 2026–2027, Sri Ram manages Team Phoenix’s financial accounts, divisional budget allocations, and transparent reconciliation of competition grants and corporate sponsorship disbursements.',
    socialHandles: {
      linkedin: 'https://www.linkedin.com/in/sri-ram-sr/'
    }
  },
  {
    id: 'membership-chair',
    number: 7,
    title: 'Membership Chair',
    alternateTitle: 'Cadet Onboarding & Roster Lead',
    category: 'Administrative Secretariat',
    charterReference: 'Chapter III, Section 4.7 & Chapter VI - Membership Governance',
    scopeSummary: 'Officer in charge of recruitment drives, student induction, membership status validation, and division allocation.',
    constitutionalPowers: [
      'Oversee annual membership induction drives and student vetting tests',
      'Maintain the verified roster of General, Technical, Core, and Executive Members',
      'Issue official Team Phoenix Membership ID credentials and access passes'
    ],
    keyDuties: [
      'Enforce SAEINDIA national collegiate membership registration for all team engineers',
      'Conduct freshman orientation programs and bootcamps on automotive & aerospace engineering',
      'Review membership status upgrades based on participation hours'
    ],
    dashboardPermissions: [
      'manage_roster',
      'induction_queue',
      'issue_id_badges',
      'validate_sae_members'
    ],
    badgeColor: 'border-sky-400 text-sky-400 bg-sky-500/10',
    defaultEmail: 'balakumar.sks_bme27@mepcoeng.ac.in',
    defaultName: 'Kishore B',
    defaultRollNo: '23BME074',
    department: 'Department of Mechanical Engineering',
    personBio: 'Leading collegiate onboarding as Membership Chair, Kishore organizes student recruitment drives, orientation bootcamps, and SAEINDIA chapter membership verification for incoming multidisciplinary cadets.',
    socialHandles: {
      linkedin: 'https://www.linkedin.com/in/kishoreb-bala/'
    }
  },
  {
    id: 'program-chair',
    number: 8,
    title: 'Program Chair',
    alternateTitle: 'Events, Symposia & R&D Division Lead',
    category: 'Administrative Secretariat',
    charterReference: 'Chapter III, Section 4.8 - Office of the Program Chair',
    scopeSummary: 'Lead organizer for technical symposiums, SAE technical lectures, guest seminars, workshops, and hackathons.',
    constitutionalPowers: [
      'Plan and schedule technical events, internal design challenges, and masterclasses',
      'Coordinate venue logistics, audio-visual equipment, and speaker arrangements',
      'Manage delegate registration, participant badges, and certificate issuance'
    ],
    keyDuties: [
      'Curate annual calendar of guest lectures with automotive and aerospace experts',
      'Organize the flagship "Phoenix Aero-Mobility Hackathon" and CAD design contests',
      'Coordinate competition mock runs, static design presentation dry-runs, and scrutineering drills'
    ],
    dashboardPermissions: [
      'schedule_events',
      'manage_workshops',
      'issue_certificates'
    ],
    badgeColor: 'border-violet-400 text-violet-400 bg-violet-500/10',
    defaultEmail: 'arangamalsriram27_bee28@mepcoeng.ac.in',
    defaultName: 'Arangamal Sriram V',
    defaultRollNo: '24BEE028',
    department: 'Department of Electrical & Electronics Engineering',
    personBio: 'From the Department of Electrical & Electronics Engineering, Arangamal Sriram leads both the R&D Division and Program Chair portfolio—bridging cross-guild research prototypes, technical masterclasses, and internal design reviews.',
    socialHandles: {
      linkedin: 'https://www.linkedin.com/in/aran-sri/'
    }
  },
  {
    id: 'reception-chair',
    number: 9,
    title: 'Reception Chair',
    alternateTitle: 'Protocol & Hospitality Lead',
    category: 'Administrative Secretariat',
    charterReference: 'Chapter III, Section 4.9 - Office of the Reception Chair',
    scopeSummary: 'Officer responsible for institutional hospitality, dignitary escort, sponsor welcoming protocols, and registration desks.',
    constitutionalPowers: [
      'Direct protocol arrangements for visiting judges, industrial sponsors, and guest lecturers',
      'Oversee registration desks and visitor welcome booths during events',
      'Coordinate official campus tours through Team Phoenix development hangars'
    ],
    keyDuties: [
      'Ensure professional reception, accommodation, and catering for collegiate guests',
      'Coordinate hospitality kits, mementos, and formal thank-you letters',
      'Maintain the guest registry and visitor feedback records'
    ],
    dashboardPermissions: [
      'guest_registry',
      'event_checkin',
      'hospitality_logistics'
    ],
    badgeColor: 'border-pink-400 text-pink-400 bg-pink-500/10',
    defaultEmail: 'ushatriplets_bme29@mepcoeng.ac.in',
    defaultName: 'Nirupama V',
    defaultRollNo: '23BME033',
    department: 'Department of Mechanical Engineering',
    personBio: 'As Reception Chair, Nirupama manages guest hospitality, visiting judge and industrial mentor protocols, and formal showcase arrangements at Mepco Schlenk Engineering College.',
    socialHandles: {
      linkedin: 'https://www.linkedin.com/in/nirupama-v-9081a444a/'
    }
  },
  {
    id: 'publicity-chair',
    number: 10,
    title: 'Publicity Chair',
    alternateTitle: 'Media & Branding Lead',
    category: 'Administrative Secretariat',
    charterReference: 'Chapter III, Section 4.10 - Office of the Publicity Chair',
    scopeSummary: 'Custodian of digital identity, public relations, press releases, social channels, and promotional materials.',
    constitutionalPowers: [
      'Review and authorize all public marketing materials, posters, and social posts',
      'Maintain the brand visual identity guidelines across physical and digital media',
      'Direct photographer/videographer crews during vehicle testing and competitions'
    ],
    keyDuties: [
      'Manage official LinkedIn, Instagram, and YouTube portals for Team Phoenix',
      'Publish timely competition updates, vehicle launch teasers, and sponsor showcases',
      'Ensure brand co-visibility commitments are fulfilled for all active sponsors'
    ],
    dashboardPermissions: [
      'publish_media',
      'manage_branding',
      'social_telemetry'
    ],
    badgeColor: 'border-fuchsia-400 text-fuchsia-400 bg-fuchsia-500/10',
    defaultEmail: 'karthigaisundar2018_bme27@mepcoeng.ac.in',
    defaultName: 'Udhayakumar S',
    defaultRollNo: '23BME118',
    department: 'Department of Mechanical Engineering',
    personBio: 'Directing brand identity and media outreach as Publicity Chair, Udhayakumar oversees digital dispatches, visual documentation of builds and testing runs, and partner visibility across public channels.',
    socialHandles: {
      linkedin: 'https://www.linkedin.com/in/udhaya-kumar-s-15-mec27/'
    }
  },
  {
    id: 'head-operations',
    number: 11,
    title: 'Head of Operations',
    alternateTitle: 'Hangar Operations Manager',
    category: 'Operational & Technical Directorate',
    charterReference: 'Chapter III & IX - Technical Operations & Shop Floor Governance',
    scopeSummary: 'Lead director of workshop floor logistics, tooling distribution, workplace safety, and supply chain management.',
    constitutionalPowers: [
      'Enforce workshop safety regulations, PPE compliance, and hazardous operation halts',
      'Authorize lab access rotations, weekend build shifts, and shop floor duty rosters',
      'Manage component shipping, crate logistics, and competition vehicle transport'
    ],
    keyDuties: [
      'Maintain incident-free shop floor environment compliant with ISO safety standards',
      'Ensure tracking of all off-campus logistics for national competition venues',
      'Supervise routine maintenance of heavy machinery, welders, and air compressors'
    ],
    dashboardPermissions: [
      'safety_compliance',
      'shift_rosters',
      'shipping_logistics',
      'equipment_health'
    ],
    badgeColor: 'border-amber-500 text-amber-500 bg-amber-500/10',
    defaultEmail: 'hasiqfiyas2008_bme29@mepcoeng.ac.in',
    defaultName: 'Hasiq Fiyas R',
    defaultRollNo: '23BME108',
    department: 'Department of Mechanical Engineering',
    personBio: 'As Head of Operations, Hasiq supervises workshop floor logistics, PPE safety discipline, equipment scheduling, and vehicle transport readiness for outstation national competitions.'
  },
  {
    id: 'head-finance',
    number: 12,
    title: 'Head of Finance',
    alternateTitle: 'Internal Auditor & Budget Analyst',
    category: 'Operational & Technical Directorate',
    charterReference: 'Chapter III & VIII - Financial Governance & Procurement Verification',
    scopeSummary: 'Operational finance director executing internal purchase verifications, quotation assessments, and vendor evaluations.',
    constitutionalPowers: [
      'Vet 3-vendor competitive quotation dossiers before purchase orders are submitted',
      'Conduct monthly physical inventory audits matching physical stock with ledger receipts',
      'Report financial irregularities directly to the Faculty Coordinator'
    ],
    keyDuties: [
      'Coordinate procurement contracts with steel, composite, titanium, and electronic vendors',
      'Monitor cash flow projections and track department grant disbursements',
      'Assist Treasurer with formal audit presentations to institution accountants'
    ],
    dashboardPermissions: [
      'quotation_vetting',
      'inventory_audit',
      'vendor_database'
    ],
    badgeColor: 'border-emerald-300 text-emerald-300 bg-emerald-500/10',
    defaultEmail: 'mshyamsankar544_bme28@mepcoeng.ac.in',
    defaultName: 'Shyam Sankar M',
    defaultRollNo: '23BME081',
    department: 'Department of Mechanical Engineering',
    personBio: 'Serving as Head of Finance, Shyam Sankar conducts competitive vendor quotation reviews, physical stock audits, and procurement verification alongside the Treasurer.',
    socialHandles: {
      linkedin: 'https://www.linkedin.com/in/m-shyam-sankar-641737405/'
    }
  },
  {
    id: 'head-resource-mgmt',
    number: 13,
    title: 'Head of Resource Management',
    alternateTitle: 'Tooling & Machinery Allocation Lead',
    category: 'Operational & Technical Directorate',
    charterReference: 'Chapter III & IX - Infrastructure & Resource Allocation',
    scopeSummary: 'Manager of shared prototyping facilities, workshop tooling schedules, additive 3D printers, and raw stock materials.',
    constitutionalPowers: [
      'Allocate machine time slots across lathes, milling equipment, welding stations, and IC engine test rigs',
      'Maintain raw stock inventories (aluminum alloy sections, mild-steel tubing, and composite supplies)',
      'Issue tooling consumables and workshop calibration logs'
    ],
    keyDuties: [
      'Prevent equipment bottlenecks during critical competition fabrication sprints',
      'Monitor tooling wear, spindle hours, and coolant replacement schedules',
      'Conduct machine safety briefing for junior team members before tool checkout'
    ],
    dashboardPermissions: [
      'allocate_machinery',
      'raw_materials_stock',
      'tooling_checkout',
      'maintenance_logs'
    ],
    badgeColor: 'border-blue-400 text-blue-400 bg-blue-500/10',
    defaultEmail: 'maheshglic7251_bme29@mepcoeng.ac.in',
    defaultName: 'Jivin M S',
    defaultRollNo: '23BME085',
    department: 'Department of Mechanical Engineering',
    personBio: 'As Head of Resource Management, Jivin oversees workshop tooling availability, raw stock allocation, additive manufacturing schedules, and routine calibration of prototyping machinery.'
  },
  {
    id: 'head-human-capital',
    number: 14,
    title: 'Head of Human Capital',
    alternateTitle: 'Member Welfare & Growth Director',
    category: 'Operational & Technical Directorate',
    charterReference: 'Chapter III & VI - Human Capital & Team Well-Being',
    scopeSummary: 'Director ensuring student engineer well-being, workload balance, academic health, grievance redressal, and talent retention.',
    constitutionalPowers: [
      'Monitor academic CGPA compliance among core team members to avoid academic probation',
      'Mediate internal team conflicts and submit confidential welfare reports to Vice Chairperson',
      'Oversee skill mentorship pairing junior apprentices with seasoned division captains'
    ],
    keyDuties: [
      'Conduct bi-weekly morale check-ins during intensive late-night fabrication periods',
      'Coordinate technical certification study groups for SolidWorks CSWA/CSWP and ANSYS',
      'Maintain peer feedback loops to foster inclusive, high-performance team culture'
    ],
    dashboardPermissions: [
      'member_welfare',
      'academic_tracking',
      'mentorship_matrix',
      'conflict_resolution'
    ],
    badgeColor: 'border-purple-400 text-purple-400 bg-purple-500/10',
    defaultEmail: 'kavi31568_bme29@mepcoeng.ac.in',
    defaultName: 'Kavipriya M',
    defaultRollNo: '23BME105',
    department: 'Department of Mechanical Engineering',
    personBio: 'Serving as Head of Human Capital, Kavipriya focuses on student engineer welfare, workload sustainability during build sprints, peer certification tracks, and cross-year mentorship.'
  },
  {
    id: 'head-external-relations',
    number: 15,
    title: 'Head of External Relations',
    alternateTitle: 'Corporate Partnerships & Sponsor Liaison',
    category: 'Operational & Technical Directorate',
    charterReference: 'Chapter III & VIII - External Alliances & Collegiate Networking',
    scopeSummary: 'Senior diplomat managing industrial partnerships, sponsorship acquisitions, collegiate collaborations, and institutional MoUs.',
    constitutionalPowers: [
      'Represent Team Phoenix in preliminary negotiations with corporate sponsors and software vendors',
      'Coordinate sponsorship prospectus dispatch, pitch deck presentations, and tier benefits',
      'Maintain alumni network connections across automotive and aerospace industries'
    ],
    keyDuties: [
      'Secure corporate sponsorships (cash, material, software licenses, component donations)',
      'Ensure timely fulfillment of sponsor branding, vehicle decals, and media reports',
      'Foster inter-collegiate research alliances and student chapter exchanges'
    ],
    dashboardPermissions: [
      'sponsor_pipeline',
      'send_prospectus',
      'alumni_network',
      'mou_management'
    ],
    badgeColor: 'border-rose-400 text-rose-400 bg-rose-500/10',
    defaultEmail: 'teamphoenix@mepcoeng.ac.in',
    defaultName: 'Kishore B',
    defaultRollNo: '23BME093',
    department: 'Department of Electrical & Electronics Engineering',
    personBio: 'From the Department of Electrical & Electronics Engineering, Kishore drives corporate partnerships, alumni coordination, technical outreach, and institutional toolchain collaborations as Head of External Relations.'
  },
  {
    id: 'head-technical-affairs',
    number: 16,
    title: 'Head of Technical Affairs',
    alternateTitle: 'Team Captain & Chief Technical Officer',
    category: 'Operational & Technical Directorate',
    charterReference: 'Chapter IV & V - Technical Governance & Office of the Captain',
    scopeSummary: 'Supreme student technical authority presiding over vehicle engineering architectures, safety certifications, PDR/CDR design reviews, and rulebook compliance.',
    constitutionalPowers: [
      'Preside over Preliminary Design Reviews (PDR) and Critical Design Reviews (CDR)',
      'Technical sign-off authority required before any vehicle or UAV enters dynamic track testing',
      'Approve CAD master models, FEA stress factors of safety, and CFD aerodynamic packages',
      'Direct technical dispute resolutions between subsystem engineering leads'
    ],
    keyDuties: [
      'Enforce complete rulebook compliance (SAE BAJA, Formula Bharat, SAE Aero Design)',
      'Coordinate integration between mechanical chassis, powertrain, telemetry, and avionics',
      'Lead design presentation defenses before national competition judging panels'
    ],
    dashboardPermissions: [
      'sign_pdr_cdr',
      'track_test_clearance',
      'approve_cad_fea',
      'scrutineering_signoff',
      'view_all_telemetry'
    ],
    badgeColor: 'border-red-500 text-red-500 bg-red-500/10',
    defaultEmail: 'navena112007_bme29@mepcoeng.ac.in',
    defaultName: 'Navena R',
    defaultRollNo: '23BME099',
    department: 'Department of Mechanical Engineering',
    personBio: 'As Head of Technical Affairs and Team Captain, Navena leads Preliminary and Critical Design Reviews, rulebook compliance across BAJA SAEINDIA and NIDAR, and holistic integration from CAD/FEA validation to track and flight testing.'
  },
  {
    id: 'it-administrator',
    number: 20,
    title: 'IT Administrator & Systems Access Controller',
    alternateTitle: 'Central Systems & Identity Administrator',
    category: 'Administrative Secretariat',
    charterReference: 'Institutional IT Security Directive V1.0',
    scopeSummary: 'Centralised Identity, Roles and Access Management system. Responsible for account lifecycle, role appointments, module enablement, granular permission policies, and security audit logs.',
    constitutionalPowers: [
      'Authority to provision, activate, suspend, and deactivate user accounts',
      'Dynamic assignment and revocation of organizational roles across all academic sessions',
      'Granular permission configuration and module enablement per user and role',
      'Session revocation and credential recovery oversight',
      'Maintenance of immutable security audit logs'
    ],
    keyDuties: [
      'Manage directory of institutional staff, collegiate members, and external partners',
      'Enforce role-based access control and resolve privilege disputes',
      'Audit access trails and investigate authentication anomalies',
      'Execute academic session role transfers and handover workflows'
    ],
    dashboardPermissions: [
      'manage_users',
      'assign_roles',
      'revoke_roles',
      'configure_permissions',
      'view_audit_logs',
      'revoke_sessions',
      'manage_modules'
    ],
    badgeColor: 'border-red-500/50 text-red-400 bg-red-950/20',
    defaultEmail: 'it.admin@mepcoeng.ac.in',
    defaultName: 'Er. S. M. Balaji',
    defaultRollNo: 'STAFF-IT-01'
  }
];

export const REGISTRY_STORAGE_KEY = 'phoenix_office_bearers_registry';

export const getInitialOfficeBearerRegistry = (): Record<OfficeBearerRoleId, OfficeBearerAppointee> => {
  const initial: Partial<Record<OfficeBearerRoleId, OfficeBearerAppointee>> = {};
  
  OFFICE_BEARER_ROLES.forEach(role => {
    initial[role.id] = {
      email: role.defaultEmail,
      fullName: role.defaultName,
      rollNo: role.defaultRollNo,
      department: 'Mechanical Engineering',
      term: '2026-2027',
      appointedBy: 'Faculty Coordinator (Mepco Schlenk Engineering College)',
      appointedAt: '2026-08-01'
    };
  });

  return initial as Record<OfficeBearerRoleId, OfficeBearerAppointee>;
};

export const loadOfficeBearerRegistry = (): Record<OfficeBearerRoleId, OfficeBearerAppointee> => {
  try {
    const raw = localStorage.getItem(REGISTRY_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      // Ensure all roles exist
      const initial = getInitialOfficeBearerRegistry();
      return { ...initial, ...parsed };
    }
  } catch (e) {
    console.warn('Failed to parse office bearer registry, using defaults', e);
  }
  return getInitialOfficeBearerRegistry();
};

export const saveOfficeBearerRegistry = (registry: Record<OfficeBearerRoleId, OfficeBearerAppointee>): void => {
  try {
    localStorage.setItem(REGISTRY_STORAGE_KEY, JSON.stringify(registry));
  } catch (e) {
    console.warn('Failed to save office bearer registry', e);
  }
};

export const GOVERNANCE_ROLE_TO_OFFICE_BEARER_MAP: Record<string, OfficeBearerRoleId> = {
  'FACULTY_COORDINATOR': 'faculty-coordinator',
  'CHAIRPERSON': 'chairperson',
  'EXECUTIVE_CHAIR': 'executive-chair',
  'VICE_CHAIRPERSON': 'vice-chairperson',
  'SECRETARY': 'secretary',
  'JOINT_SECRETARY': 'joint-secretary',
  'TREASURER': 'treasurer',
  'MEMBERSHIP_CHAIR': 'membership-chair',
  'PROGRAM_CHAIR': 'program-chair',
  'RECEPTION_CHAIR': 'reception-chair',
  'PUBLICITY_CHAIR': 'publicity-chair',
  'HEAD_OF_OPERATIONS': 'head-operations',
  'HEAD_OF_FINANCE': 'head-finance',
  'HEAD_OF_RESOURCE_MANAGEMENT': 'head-resource-mgmt',
  'HEAD_OF_HUMAN_CAPITAL': 'head-human-capital',
  'HEAD_OF_EXTERNAL_RELATIONS': 'head-external-relations',
  'HEAD_OF_TECHNICAL_AFFAIRS': 'head-technical-affairs',
  'IT_ADMINISTRATOR': 'it-administrator',
};

export const OFFICE_BEARER_TO_GOVERNANCE_ROLE_MAP: Record<OfficeBearerRoleId, string> = {
  'faculty-coordinator': 'FACULTY_COORDINATOR',
  'chairperson': 'CHAIRPERSON',
  'executive-chair': 'EXECUTIVE_CHAIR',
  'vice-chairperson': 'VICE_CHAIRPERSON',
  'secretary': 'SECRETARY',
  'joint-secretary': 'JOINT_SECRETARY',
  'treasurer': 'TREASURER',
  'membership-chair': 'MEMBERSHIP_CHAIR',
  'program-chair': 'PROGRAM_CHAIR',
  'reception-chair': 'RECEPTION_CHAIR',
  'publicity-chair': 'PUBLICITY_CHAIR',
  'head-operations': 'HEAD_OF_OPERATIONS',
  'head-finance': 'HEAD_OF_FINANCE',
  'head-resource-mgmt': 'HEAD_OF_RESOURCE_MANAGEMENT',
  'head-human-capital': 'HEAD_OF_HUMAN_CAPITAL',
  'head-external-relations': 'HEAD_OF_EXTERNAL_RELATIONS',
  'head-technical-affairs': 'HEAD_OF_TECHNICAL_AFFAIRS',
  'it-administrator': 'IT_ADMINISTRATOR',
};

export const findOfficeBearerByEmail = (
  email: string,
  registry: Record<OfficeBearerRoleId, OfficeBearerAppointee>
): OfficeBearerRoleDefinition | null => {
  if (!email) return null;
  const cleanEmail = email.trim().toLowerCase();
  
  // Direct check for Faculty Coordinator Dr. J. Thanikachalam
  if (cleanEmail === 'jthanik@mepcoeng.ac.in' || cleanEmail === 'faculty.advisor@mepcoeng.ac.in') {
    return OFFICE_BEARER_ROLES.find(r => r.id === 'faculty-coordinator') || null;
  }

  for (const role of OFFICE_BEARER_ROLES) {
    const appointee = registry[role.id];
    if (appointee && appointee.email.trim().toLowerCase() === cleanEmail) {
      return role;
    }
  }
  return null;
};
