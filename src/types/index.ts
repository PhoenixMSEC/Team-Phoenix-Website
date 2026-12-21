export type DivisionId = 'aeris' | 'velocis' | 'ignis';

export interface Division {
  id: DivisionId;
  name: string;
  codename: string;
  tagline: string;
  leadDomain: string;
  shortDescription: string;
  detailedDescription: string;
  technicalRemit: string[];
  keyTechnologies: string[];
  image: string;
  accentColor: string;
  charterMode?: 'rc_foundational' | 'propulsion_energy';
}

export type ProjectStatus = 'Active Development' | 'Testing & Validation' | 'Prototyping' | 'Concept Study' | 'Competition Ready';

export interface Project {
  id: string;
  title: string;
  divisionId: DivisionId;
  divisionName: string;
  domain: string;
  shortSummary: string;
  objective: string;
  technicalApproach: string[];
  keyComponents: string[];
  status: ProjectStatus;
  statusColor: string;
  indicativeValuation?: string;
  isEstimate?: boolean;
  image: string;
  cadRenderAvailable: boolean;
  sponsorshipAvailable: boolean;
  category: 'aerial' | 'mobility' | 'robotics_embedded' | 'bio_research';
}

export interface Competition {
  id: string;
  name: string;
  organizingBody: string;
  divisionId: DivisionId;
  divisionName: string;
  category: 'aerial' | 'mobility' | 'robotics' | 'aerospace';
  overview: string;
  engineeringActivities: string[];
  learningOutcomes: string[];
  participationStatus: string;
  image: string;
  verifiedNotes: string;
}

export type SponsorshipTier = 'founding' | 'principal' | 'associate' | 'supporting';

export interface SponsorshipLevel {
  tier: SponsorshipTier;
  title: string;
  subtitle: string;
  investmentScale: string;
  badgeColor: string;
  keyBenefits: string[];
  reportingCadence: string;
  deliverables: string[];
}

export interface CollaborationPathway {
  id: string;
  title: string;
  description: string;
  iconName: string;
  deliverableScope: string;
}

export interface ProjectSponsorshipOpportunity {
  id: string;
  title: string;
  division: string;
  estimatedValue: string;
  fundingRequirement: string;
  inKindOptions: string[];
  recognitionLevel: string;
  status: string;
}

export interface CareerRole {
  id: string;
  title: string;
  divisionId: DivisionId | 'ecosystem';
  divisionName: string;
  employmentType: 'Student Engineering Team';
  location: string;
  status: 'Open for Recruitment' | 'Rolling Applications' | 'Selective Intake';
  summary: string;
  responsibilities: string[];
  requirements: string[];
  eligibility: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
  isHistoricalChapter: boolean;
  verificationBadge?: string;
}
