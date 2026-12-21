import { RoleId, ResourceDomain, PermissionAction, RoleDefinition } from '../types/governance';

export const PHOENIX_ROLES: RoleDefinition[] = [
  {
    id: 'FACULTY_COORDINATOR',
    order: 0,
    title: 'Faculty Coordinator & Senior Advisor',
    alternateTitle: 'Institutional Patron',
    category: 'Faculty Advisory',
    charterRef: 'Chapter III, Section 3 - Faculty Advisory Board',
    description: 'Supreme institutional authority bridging college administration, SAEINDIA collegiate division, and Team Phoenix governance. Full oversight over leadership appointments, financial approvals, grievances, and safety.',
    badgeColor: 'border-amber-400 text-amber-400 bg-amber-500/10',
    allowedActions: {
      ORGANIZATION_ADMIN: ['view', 'create', 'edit', 'approve', 'reject', 'archive', 'delete', 'export', 'manage_access'],
      OFFICE_BEARERS: ['view', 'create', 'edit', 'approve', 'reject', 'archive', 'delete', 'export', 'manage_access'],
      MEMBERS: ['view', 'create', 'edit', 'review', 'approve', 'reject', 'archive', 'delete', 'export', 'manage_access'],
      PROJECTS: ['view', 'review', 'approve', 'reject', 'archive', 'export', 'manage_access'],
      FINANCES: ['view', 'review', 'approve', 'reject', 'export', 'manage_access'],
      SPONSORSHIPS: ['view', 'review', 'approve', 'reject', 'export'],
      EVENTS: ['view', 'review', 'approve', 'reject', 'export'],
      GRIEVANCES: ['view', 'review', 'approve', 'reject', 'archive', 'manage_access'],
      DOCUMENTS: ['view', 'create', 'edit', 'approve', 'archive', 'export'],
      INVENTORY: ['view', 'review', 'approve', 'export'],
      AUDIT_LOGS: ['view', 'export']
    }
  },
  {
    id: 'CHAIRPERSON',
    order: 1,
    title: 'Chairperson',
    alternateTitle: 'Student President & Executive Head',
    category: 'Executive Council',
    charterRef: 'Chapter III, Section 4.1 - Office of the Student Chairperson',
    description: 'Principal student executive officer coordinating team operations, inter-divisional alignment, General Body Meetings, and strategic roadmap.',
    badgeColor: 'border-yellow-400 text-yellow-400 bg-yellow-500/10',
    allowedActions: {
      ORGANIZATION_ADMIN: ['view'],
      OFFICE_BEARERS: ['view', 'review'],
      MEMBERS: ['view', 'review'],
      PROJECTS: ['view', 'create', 'edit', 'review', 'submit', 'export'],
      FINANCES: ['view', 'review'],
      SPONSORSHIPS: ['view', 'review'],
      EVENTS: ['view', 'create', 'review', 'approve'],
      GRIEVANCES: ['view'],
      DOCUMENTS: ['view', 'create', 'submit', 'export'],
      INVENTORY: ['view'],
      AUDIT_LOGS: ['view']
    }
  },
  {
    id: 'EXECUTIVE_CHAIR',
    order: 2,
    title: 'Executive Chair',
    alternateTitle: 'Council Operations Director',
    category: 'Executive Council',
    charterRef: 'Chapter III, Section 4.2 - Office of the Executive Chair',
    description: 'Senior council officer overseeing cross-divisional alignment, strategic initiatives, and organizational development.',
    badgeColor: 'border-orange-400 text-orange-400 bg-orange-500/10',
    allowedActions: {
      ORGANIZATION_ADMIN: ['view'],
      OFFICE_BEARERS: ['view'],
      MEMBERS: ['view'],
      PROJECTS: ['view', 'review', 'export'],
      FINANCES: ['view'],
      SPONSORSHIPS: ['view', 'review'],
      EVENTS: ['view', 'review'],
      DOCUMENTS: ['view', 'submit'],
      INVENTORY: ['view'],
      AUDIT_LOGS: ['view']
    }
  },
  {
    id: 'VICE_CHAIRPERSON',
    order: 3,
    title: 'Vice Chairperson',
    alternateTitle: 'Deputy Executive Officer',
    category: 'Executive Council',
    charterRef: 'Chapter III, Section 4.3 - Office of the Student Vice Chairperson',
    description: 'Secondary student executive officer supporting the Chairperson in operational reviews, attendance audits, and divisional continuity.',
    badgeColor: 'border-amber-300 text-amber-300 bg-amber-500/10',
    allowedActions: {
      OFFICE_BEARERS: ['view'],
      MEMBERS: ['view', 'review'],
      PROJECTS: ['view', 'review'],
      FINANCES: ['view'],
      EVENTS: ['view', 'review'],
      DOCUMENTS: ['view', 'submit'],
      INVENTORY: ['view']
    }
  },
  {
    id: 'SECRETARY',
    order: 4,
    title: 'Secretary',
    alternateTitle: 'Chief Documentation Officer',
    category: 'Secretariat',
    charterRef: 'Chapter III, Section 4.4 - Office of the Secretary',
    description: 'Official custodian of meeting agendas, minutes, circulars, decision registers, and institutional correspondence.',
    badgeColor: 'border-cyan-400 text-cyan-400 bg-cyan-500/10',
    allowedActions: {
      MEMBERS: ['view'],
      DOCUMENTS: ['view', 'create', 'edit', 'submit', 'archive', 'export', 'delete'],
      EVENTS: ['view', 'create'],
      ORGANIZATION_ADMIN: ['view']
    }
  },
  {
    id: 'JOINT_SECRETARY',
    order: 5,
    title: 'Joint Secretary',
    alternateTitle: 'Deputy Administrative Officer',
    category: 'Secretariat',
    charterRef: 'Chapter III, Section 4.5 - Office of the Joint Secretary',
    description: 'Assists Secretary in meeting coordination, attendance logs, student leave requisitions, and action-item tracking.',
    badgeColor: 'border-teal-400 text-teal-400 bg-teal-500/10',
    allowedActions: {
      DOCUMENTS: ['view', 'create', 'edit', 'submit'],
      MEMBERS: ['view'],
      EVENTS: ['view']
    }
  },
  {
    id: 'TREASURER',
    order: 6,
    title: 'Treasurer',
    alternateTitle: 'Chief Financial Officer',
    category: 'Directorates',
    charterRef: 'Chapter III, Section 4.6 & Chapter VIII - Financial Accounting',
    description: 'Custodian of accounts, bookkeeping, transaction receipts, bank reconciliations, purchase requisitions, and audit records.',
    badgeColor: 'border-emerald-400 text-emerald-400 bg-emerald-500/10',
    allowedActions: {
      FINANCES: ['view', 'create', 'edit', 'submit', 'export'],
      SPONSORSHIPS: ['view'],
      INVENTORY: ['view']
    }
  },
  {
    id: 'MEMBERSHIP_CHAIR',
    order: 7,
    title: 'Membership Chair',
    alternateTitle: 'Cadet Onboarding Lead',
    category: 'Directorates',
    charterRef: 'Chapter III, Section 4.7 & Chapter VI - Membership Governance',
    description: 'Oversees membership database, recruitment drives, applicant vetting, and division allocation.',
    badgeColor: 'border-sky-400 text-sky-400 bg-sky-500/10',
    allowedActions: {
      MEMBERS: ['view', 'create', 'edit', 'review', 'export'],
      EVENTS: ['view']
    }
  },
  {
    id: 'PROGRAM_CHAIR',
    order: 8,
    title: 'Program Chair',
    alternateTitle: 'Events & Symposia Director',
    category: 'Directorates',
    charterRef: 'Chapter III, Section 4.8 - Office of the Program Chair',
    description: 'Plans annual technical events, workshops, guest lectures, masterclasses, and competition dry-runs.',
    badgeColor: 'border-violet-400 text-violet-400 bg-violet-500/10',
    allowedActions: {
      EVENTS: ['view', 'create', 'edit', 'submit', 'export'],
      DOCUMENTS: ['view', 'create']
    }
  },
  {
    id: 'RECEPTION_CHAIR',
    order: 9,
    title: 'Reception Chair',
    alternateTitle: 'Protocol & Hospitality Lead',
    category: 'Directorates',
    charterRef: 'Chapter III, Section 4.9 - Office of the Reception Chair',
    description: 'Coordinates hospitality for visiting judges, guest speakers, accommodation, and event check-in desks.',
    badgeColor: 'border-pink-400 text-pink-400 bg-pink-500/10',
    allowedActions: {
      EVENTS: ['view', 'create', 'edit'],
      MEMBERS: ['view']
    }
  },
  {
    id: 'PUBLICITY_CHAIR',
    order: 10,
    title: 'Publicity Chair',
    alternateTitle: 'Media & Branding Lead',
    category: 'Directorates',
    charterRef: 'Chapter III, Section 4.10 - Office of the Publicity Chair',
    description: 'Manages official publications, press releases, social media, and digital branding assets.',
    badgeColor: 'border-fuchsia-400 text-fuchsia-400 bg-fuchsia-500/10',
    allowedActions: {
      DOCUMENTS: ['view', 'create', 'edit', 'submit', 'export'],
      EVENTS: ['view'],
      SPONSORSHIPS: ['view']
    }
  },
  {
    id: 'HEAD_OF_OPERATIONS',
    order: 11,
    title: 'Head of Operations',
    alternateTitle: 'Shop Floor Manager',
    category: 'Directorates',
    charterRef: 'Chapter III & IX - Technical Operations & Shop Floor Logistics',
    description: 'Manages shop floor shifts, workplace safety compliance, vehicle transit logistics, and machinery maintenance.',
    badgeColor: 'border-amber-500 text-amber-500 bg-amber-500/10',
    allowedActions: {
      INVENTORY: ['view', 'create', 'edit', 'submit'],
      PROJECTS: ['view', 'review'],
      MEMBERS: ['view']
    }
  },
  {
    id: 'HEAD_OF_FINANCE',
    order: 12,
    title: 'Head of Finance',
    alternateTitle: 'Budget Analyst & Financial Planner',
    category: 'Directorates',
    charterRef: 'Chapter III & VIII - Financial Planning & Forecasting',
    description: 'Conducts budget forecasting, project cost-benefit analyses, and financial risk assessments in coordination with Treasurer.',
    badgeColor: 'border-emerald-300 text-emerald-300 bg-emerald-500/10',
    allowedActions: {
      FINANCES: ['view', 'review', 'export'],
      PROJECTS: ['view'],
      SPONSORSHIPS: ['view']
    }
  },
  {
    id: 'HEAD_OF_RESOURCE_MANAGEMENT',
    order: 13,
    title: 'Head of Resource Management',
    alternateTitle: 'Machinery & Tooling Lead',
    category: 'Directorates',
    charterRef: 'Chapter III & IX - Infrastructure & Resource Allocation',
    description: 'Manages 3-Axis CNC machining centers, engine dynamometer cells, autoclaves, and raw material stock.',
    badgeColor: 'border-blue-400 text-blue-400 bg-blue-500/10',
    allowedActions: {
      INVENTORY: ['view', 'create', 'edit', 'submit', 'export'],
      PROJECTS: ['view']
    }
  },
  {
    id: 'HEAD_OF_HUMAN_CAPITAL',
    order: 14,
    title: 'Head of Human Capital',
    alternateTitle: 'Member Welfare & Talent Director',
    category: 'Directorates',
    charterRef: 'Chapter III & VI - Human Capital & Team Well-Being',
    description: 'Directs cadet skills matrix, mentorship pairings, academic compliance monitoring, and member development.',
    badgeColor: 'border-purple-400 text-purple-400 bg-purple-500/10',
    allowedActions: {
      MEMBERS: ['view', 'edit', 'review', 'export'],
      GRIEVANCES: ['view', 'create', 'submit']
    }
  },
  {
    id: 'HEAD_OF_EXTERNAL_RELATIONS',
    order: 15,
    title: 'Head of External Relations',
    alternateTitle: 'Corporate Partnerships Lead',
    category: 'Directorates',
    charterRef: 'Chapter III & VIII - External Alliances & MoUs',
    description: 'Builds corporate sponsor pipelines, industrial MoUs, alumni relations, and partner deliverables fulfillment.',
    badgeColor: 'border-rose-400 text-rose-400 bg-rose-500/10',
    allowedActions: {
      SPONSORSHIPS: ['view', 'create', 'edit', 'submit', 'export'],
      DOCUMENTS: ['view', 'create']
    }
  },
  {
    id: 'HEAD_OF_TECHNICAL_AFFAIRS',
    order: 16,
    title: 'Head of Technical Affairs',
    alternateTitle: 'Team Captain & CTO',
    category: 'Directorates',
    charterRef: 'Chapter IV & V - Technical Governance & Office of the Captain',
    description: 'Supreme student technical authority presiding over CAD architectures, PDR/CDR design reviews, and dynamic track test safety.',
    badgeColor: 'border-red-500 text-red-500 bg-red-500/10',
    allowedActions: {
      PROJECTS: ['view', 'create', 'edit', 'review', 'approve', 'submit', 'export'],
      INVENTORY: ['view', 'review'],
      DOCUMENTS: ['view', 'create', 'submit']
    }
  },
  {
    id: 'INTERNAL_MEMBER',
    order: 17,
    title: 'Internal Member',
    alternateTitle: 'Student Cadet Engineer',
    category: 'Collegiate Members',
    charterRef: 'Chapter VI - General Collegiate Membership',
    description: 'Active student engineer assigned to Aeris, Velocis, or Ignis division participating in design, fabrication, and competition projects.',
    badgeColor: 'border-neutral-400 text-neutral-300 bg-neutral-800/40',
    allowedActions: {
      PROJECTS: ['view', 'submit'],
      DOCUMENTS: ['view', 'submit'],
      GRIEVANCES: ['create', 'submit'],
      EVENTS: ['view']
    }
  },
  {
    id: 'EXTERNAL_USER',
    order: 18,
    title: 'External User',
    alternateTitle: 'Industry Partner & Sponsor',
    category: 'External Partners',
    charterRef: 'Chapter VIII - External Collaborator Guidelines',
    description: 'Corporate sponsor, academic mentor, or alumni visitor accessing authorized project highlights, technical dispatches, and prospectus.',
    badgeColor: 'border-sky-500 text-sky-400 bg-sky-900/20',
    allowedActions: {
      PROJECTS: ['view'],
      DOCUMENTS: ['view'],
      SPONSORSHIPS: ['view', 'create', 'submit']
    }
  },
  {
    id: 'IT_ADMINISTRATOR',
    order: 19,
    title: 'IT Administrator & Systems Access Controller',
    alternateTitle: 'Central Systems & Identity Administrator',
    category: 'Secretariat',
    charterRef: 'Institutional IT Security Directive V1.0',
    description: 'Centralised Identity, Roles and Access Management controller. Authority over account lifecycles, dynamic role appointments, module enablement, granular permission policies, and security audit logs.',
    badgeColor: 'border-red-500/50 text-red-400 bg-red-950/20',
    allowedActions: {
      ORGANIZATION_ADMIN: ['view', 'create', 'edit', 'approve', 'reject', 'archive', 'delete', 'export', 'manage_access'],
      OFFICE_BEARERS: ['view', 'create', 'edit', 'approve', 'reject', 'archive', 'export', 'manage_access'],
      MEMBERS: ['view', 'create', 'edit', 'review', 'approve', 'reject', 'archive', 'delete', 'export', 'manage_access'],
      PROJECTS: ['view', 'export'],
      FINANCES: ['view', 'export'],
      SPONSORSHIPS: ['view', 'export'],
      EVENTS: ['view', 'export'],
      GRIEVANCES: ['view', 'export'],
      DOCUMENTS: ['view', 'create', 'edit', 'export'],
      INVENTORY: ['view', 'export'],
      AUDIT_LOGS: ['view', 'export', 'manage_access']
    }
  }
];

export const hasRolePermission = (
  roleId: RoleId,
  domain: ResourceDomain,
  action: PermissionAction
): boolean => {
  const role = PHOENIX_ROLES.find(r => r.id === roleId);
  if (!role) return false;
  const actions = role.allowedActions[domain];
  return !!actions && actions.includes(action);
};

export const hasEffectivePermission = (
  user: any,
  domain: ResourceDomain,
  action: PermissionAction
): boolean => {
  if (!user) return false;
  
  // Faculty Coordinator has supreme authority
  if (user.email === 'jthanik@mepcoeng.ac.in' || user.officeBearerRoleId === 'faculty-coordinator') {
    return true;
  }

  // 1. Explicit user-level custom permissions
  if (user.customPermissions && user.customPermissions[domain]) {
    if (user.customPermissions[domain].includes(action)) return true;
  }

  // 2. Temporary time-bound access grants
  if (user.temporaryAccessGrants && user.temporaryAccessGrants.length > 0) {
    const now = new Date().toISOString();
    const activeGrant = user.temporaryAccessGrants.find(
      (g: any) => (g.permission === `${domain}:${action}` || g.permission === `${domain}:*`) && g.expiresAt > now
    );
    if (activeGrant) return true;
  }

  // 3. Role template resolution
  const roleId: RoleId = (user.roleId || user.officeBearerRoleId?.toUpperCase().replace(/-/g, '_')) as RoleId;
  if (roleId) {
    return hasRolePermission(roleId, domain, action);
  }

  return false;
};
