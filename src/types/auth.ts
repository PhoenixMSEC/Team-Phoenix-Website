import { OfficeBearerRoleId, UserTier } from '../data/officeBearersData';

export type EngineeringDivision = 'Velocis' | 'Aeris' | 'Ignis';

export interface LabClearance {
  code: string;
  name: string;
  status: 'AUTHORIZED' | 'PENDING' | 'SCHEDULED';
  badge: string;
}

export interface CollegiateExperience {
  id: string;
  role: string;
  organization: string;
  period: string;
  division?: string;
  description: string;
  isCurrent?: boolean;
}

export interface CollegiateProject {
  id: string;
  title: string;
  code?: string;
  abstract: string;
  status: string;
  role?: string;
  technologies?: string[];
}

export interface CollegiateCertification {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId: string;
  verifyUrl?: string;
}

export interface PilotProfile {
  id: string; // e.g. "PHX-23BME057"
  memberId?: string; // Permanent unique Member ID e.g. "PHX-MEM-2026-057"
  username?: string;
  fullName: string;
  displayName?: string;
  rollNo: string;
  email: string;
  phone?: string;
  department: string;
  academicYear?: string;
  degree?: string;
  yearOfStudy: string;
  graduationYear?: string;
  section?: string;
  classification?: 'STUDENT' | 'FACULTY_STAFF' | 'EXTERNAL_PARTICIPANT' | 'ALUMNI' | 'INVITED_COLLABORATOR';
  accountType?: 'INTERNAL_MEMBER' | 'EXTERNAL_PARTNER';
  organizationName?: string;
  designation?: string;
  division: EngineeringDivision;
  membershipType?: string;
  membershipStatus?: 'ACTIVE' | 'PENDING_APPROVAL' | 'EXPIRED' | 'ALUMNI_HONORARY';
  subsystem: string;
  role: string;
  clearanceLevel: string;
  photoUrl: string;
  bio: string;
  joinedDate: string;
  isFirstTime?: boolean;
  isProfileComplete?: boolean;
  projectsAssigned: string[];
  labClearances: LabClearance[];

  // Professional & Technical Skills (Step 5)
  functionalInterests?: string[];
  technicalSkills?: string[];
  cadTools?: string[];
  programmingLanguages?: string[];
  githubUrl?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;

  // Extended Full Dossier Collections
  experiences?: CollegiateExperience[];
  projects?: CollegiateProject[];
  certifications?: CollegiateCertification[];

  // Organizational & Supervisory Hierarchy
  supervisorName?: string;
  supervisorTitle?: string;
  onboardingCompleted?: boolean;
  
  // Privacy & Visibility Controls (Part 3)
  visibilitySettings?: {
    contactInfo: 'PRIVATE' | 'INTERNAL_MEMBERS' | 'APPROVED_EXTERNAL' | 'PUBLIC';
    experiences: 'PRIVATE' | 'INTERNAL_MEMBERS' | 'APPROVED_EXTERNAL' | 'PUBLIC';
    projects: 'PRIVATE' | 'INTERNAL_MEMBERS' | 'APPROVED_EXTERNAL' | 'PUBLIC';
    certifications: 'PRIVATE' | 'INTERNAL_MEMBERS' | 'APPROVED_EXTERNAL' | 'PUBLIC';
    skills: 'PRIVATE' | 'INTERNAL_MEMBERS' | 'APPROVED_EXTERNAL' | 'PUBLIC';
  };

  // Dynamic Governance & Role Metadata
  userTier: UserTier;
  officeBearerRoleId?: OfficeBearerRoleId;
  officeBearerTitle?: string;
  appointedBy?: string;
  term?: string;
  constitutionalPowers?: string[];
  permissions?: string[];
}
