import React, { useState, useMemo } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Compass,
  Cpu,
  FlaskConical,
  GitBranch,
  Globe,
  Layers,
  Linkedin,
  Mail,
  ShieldCheck,
  UserCheck,
  Users,
  Wallet,
  Wrench,
  X
} from 'lucide-react';
import { OFFICE_BEARER_ROLES, OfficeBearerRoleDefinition, OfficeBearerRoleId } from '../data/officeBearersData';
import { soundEngine } from '../utils/soundEngine';

interface CrewPageProps {
  onNavigate: (path: string) => void;
  onOpenProspectus?: () => void;
  onOpenOrgChart?: () => void;
}

type WingFilterId =
  | 'all'
  | 'executive'
  | 'technical'
  | 'finance'
  | 'operations'
  | 'humancapital'
  | 'rnd';

interface DivisionSectionConfig {
  id: Exclude<WingFilterId, 'all' | 'executive'>;
  code: string;
  name: string;
  subtitle: string;
  borderAccent: string;
  textAccent: string;
  badgeBg: string;
  icon: React.ReactNode;
  scope: string;
  pillars: string[];
  roleIds: OfficeBearerRoleId[];
}

interface SelectedMemberState {
  role: OfficeBearerRoleDefinition;
  divisionName: string;
}

const getInitials = (fullName: string): string => {
  const cleaned = fullName.replace(/^(Dr\.|Prof\.|Mr\.|Ms\.|Er\.)\s*/i, '').trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'TP';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
};

export const CrewPage: React.FC<CrewPageProps> = ({ onNavigate, onOpenOrgChart }) => {
  const [activeWing, setActiveWing] = useState<WingFilterId>('all');
  const [selectedMember, setSelectedMember] = useState<SelectedMemberState | null>(null);

  const roleById = useMemo(() => {
    const map = new Map<OfficeBearerRoleId, OfficeBearerRoleDefinition>();
    OFFICE_BEARER_ROLES.forEach((role) => map.set(role.id, role));
    return map;
  }, []);

  const facultyLead = roleById.get('faculty-coordinator') || OFFICE_BEARER_ROLES[0];

  const executiveCouncilRoles = useMemo(
    () =>
      (['chairperson', 'executive-chair', 'vice-chairperson'] as OfficeBearerRoleId[])
        .map((id) => roleById.get(id))
        .filter((r): r is OfficeBearerRoleDefinition => Boolean(r)),
    [roleById]
  );

  const secretariatRoles = useMemo(
    () =>
      (['secretary', 'joint-secretary'] as OfficeBearerRoleId[])
        .map((id) => roleById.get(id))
        .filter((r): r is OfficeBearerRoleDefinition => Boolean(r)),
    [roleById]
  );

  const OPERATIONAL_DIVISIONS: DivisionSectionConfig[] = useMemo(
    () => [
      {
        id: 'technical',
        code: 'DIVISION 01 · TECHNICAL AFFAIRS',
        name: 'Technical Affairs Division',
        subtitle: 'Engineering Architecture & Scrutineering',
        borderAccent: 'border-amber-500/45',
        textAccent: 'text-amber-400',
        badgeBg: 'bg-amber-500/10 border-amber-500/30 text-amber-300',
        icon: <Cpu className="w-4 h-4 text-amber-400" />,
        scope:
          'Directs vehicle and UAV systems architecture, PDR/CDR design gate reviews, CAD/FEA validation standards, and competition rulebook readiness across all three technical guilds.',
        pillars: ['PDR & CDR Sign-Offs', 'CAD / FEA / CFD Verification', 'Competition Scrutineering'],
        roleIds: ['head-technical-affairs']
      },
      {
        id: 'finance',
        code: 'DIVISION 02 · FINANCE & RESOURCES',
        name: 'Finance & Resource Development Division',
        subtitle: 'Accounts, Procurement & Workshop Stock',
        borderAccent: 'border-emerald-500/40',
        textAccent: 'text-emerald-400',
        badgeBg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300',
        icon: <Wallet className="w-4 h-4 text-emerald-400" />,
        scope:
          'Governs collegiate ledgers, 3-vendor quotation audits, grant and sponsorship allocation, raw stock inventory, and equitable workshop tooling scheduling.',
        pillars: ['Budget & Audit Ledgers', '3-Vendor Procurement', 'Machinery & Stock Allocation'],
        roleIds: ['treasurer', 'head-finance', 'head-resource-mgmt']
      },
      {
        id: 'operations',
        code: 'DIVISION 03 · OPERATIONS',
        name: 'Operations Division',
        subtitle: 'Hangar Logistics, Events & Protocol',
        borderAccent: 'border-sky-500/40',
        textAccent: 'text-sky-400',
        badgeBg: 'bg-sky-500/10 border-sky-500/30 text-sky-300',
        icon: <Wrench className="w-4 h-4 text-sky-400" />,
        scope:
          'Executes workshop floor safety and shift rosters, competition transport logistics, technical workshops, symposia, and dignitary hospitality protocol.',
        pillars: ['Shop-Floor & PPE Safety', 'Technical Events & Workshops', 'Transport & Hospitality'],
        roleIds: ['head-operations', 'program-chair', 'reception-chair']
      },
      {
        id: 'humancapital',
        code: 'DIVISION 04 · PEOPLE & OUTREACH',
        name: 'Human Capital & External Relations Division',
        subtitle: 'Talent, Induction, Sponsorships & Media',
        borderAccent: 'border-purple-500/40',
        textAccent: 'text-purple-400',
        badgeBg: 'bg-purple-500/10 border-purple-500/30 text-purple-300',
        icon: <Users className="w-4 h-4 text-purple-400" />,
        scope:
          'Manages freshman recruitment drives, SAEINDIA collegiate membership, member welfare & mentorship, corporate sponsorship alliances, and digital brand media.',
        pillars: ['Induction & Welfare', 'Corporate Sponsorships', 'Media & Brand Dispatch'],
        roleIds: ['head-human-capital', 'head-external-relations', 'membership-chair', 'publicity-chair']
      },
      {
        id: 'rnd',
        code: 'DIVISION 05 · APPLIED RESEARCH',
        name: 'Research & Development (R&D) Division',
        subtitle: 'Cross-Guild Autonomous & Bio-Inspired Systems',
        borderAccent: 'border-orange-500/40',
        textAccent: 'text-orange-400',
        badgeBg: 'bg-orange-500/10 border-orange-500/30 text-orange-300',
        icon: <FlaskConical className="w-4 h-4 text-orange-400" />,
        scope:
          'Cross-guild applied research wing incubating next-generation student capstones uniting autonomous aerial navigation, soft bio-pneumatic actuation, and modular ground robotics.',
        pillars: ['Autonomous Perception', 'Soft Bio-Robotics', 'Simulation-to-Hardware'],
        roleIds: []
      }
    ],
    []
  );

  const filterTabs: Array<{ id: WingFilterId; label: string; count?: number }> = [
    { id: 'all', label: 'All Wings', count: 16 },
    { id: 'executive', label: 'Executive & Secretariat', count: 5 },
    { id: 'technical', label: 'Technical Affairs', count: 1 },
    { id: 'finance', label: 'Finance & Resources', count: 3 },
    { id: 'operations', label: 'Operations', count: 3 },
    { id: 'humancapital', label: 'Human Capital & Outreach', count: 4 },
    { id: 'rnd', label: 'R&D Cell' }
  ];

  const openMemberProfile = (role: OfficeBearerRoleDefinition, divisionName: string) => {
    soundEngine.playClick();
    setSelectedMember({ role, divisionName });
  };

  const renderMemberCard = (
    role: OfficeBearerRoleDefinition,
    divisionName: string,
    accentClass = 'text-amber-400'
  ) => (
    <article
      key={role.id}
      className="rounded-xl border border-white/12 bg-black/55 hover:border-amber-500/45 hover:bg-[#0d111a] p-4 flex flex-col justify-between gap-3.5 transition-all duration-300 group"
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10 font-mono text-[9.5px]">
          <span className={`${accentClass} font-bold uppercase tracking-widest`}>
            #{role.number.toString().padStart(2, '0')}
          </span>
          <span className="text-neutral-500 uppercase tracking-wider truncate">
            {(role.department || divisionName).replace('Department of ', 'Dept. of ')}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {role.photoUrl ? (
            <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/15 bg-black shrink-0">
              <img src={role.photoUrl} alt={role.defaultName} className="w-full h-full object-cover object-top" />
            </div>
          ) : (
            <div className="w-10 h-10 rounded-xl border border-white/15 bg-gradient-to-br from-amber-500/20 via-white/5 to-transparent flex items-center justify-center font-['Space_Grotesk'] text-sm font-bold text-amber-300 shrink-0">
              {getInitials(role.defaultName)}
            </div>
          )}
          <div className="min-w-0">
            <span className={`font-mono text-[10px] ${accentClass} uppercase tracking-wider font-semibold block truncate`}>
              {role.title}
            </span>
            <h4 className="font-['Space_Grotesk'] text-lg font-bold text-white group-hover:text-amber-400 transition-colors leading-snug truncate">
              {role.defaultName}
            </h4>
          </div>
        </div>

        <p className="font-sans text-xs text-neutral-300 leading-relaxed line-clamp-3 text-left">
          {role.personBio || role.scopeSummary}
        </p>
      </div>

      <div className="pt-2.5 border-t border-white/10 flex items-center justify-between gap-2 font-mono text-[10px]">
        <div className="flex items-center gap-2 min-w-0">
          {role.socialHandles?.linkedin ? (
            <a
              href={role.socialHandles.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              title="Open LinkedIn profile"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-sky-400/35 bg-sky-500/10 hover:bg-sky-500/25 text-sky-400 shrink-0 transition-colors"
            >
              <Linkedin className="w-3 h-3" />
              <span>LinkedIn</span>
            </a>
          ) : (
            <span
              title="LinkedIn: Yet to arrive"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-white/10 bg-white/[0.02] text-neutral-500 shrink-0"
            >
              <Linkedin className="w-3 h-3" />
              <span>Yet to arrive</span>
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => openMemberProfile(role, divisionName)}
          className="inline-flex items-center gap-1 text-amber-400 hover:text-white font-bold uppercase tracking-wider cursor-pointer focus:outline-none shrink-0"
        >
          <span>View Profile</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </article>
  );

  const visibleDivisions = OPERATIONAL_DIVISIONS.filter(
    (div) => activeWing === 'all' || activeWing === div.id
  );

  const showExecutiveBand = activeWing === 'all' || activeWing === 'executive';

  return (
    <div className="min-h-screen bg-[#050609] text-white selection:bg-amber-500 selection:text-black text-left font-sans relative overflow-x-hidden">
      {/* Subtle Blueprint Ambient Backdrop */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(245,158,11,0.08),transparent_48%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:48px_48px]" />
      </div>

      {/* =========================================================================
          BAND 1 (TOP): CREW COMMAND HEADER & FACULTY ADVISOR SPOTLIGHT
          ========================================================================= */}
      <section className="relative z-10 pt-28 sm:pt-32 pb-12 px-6 sm:px-10 max-w-7xl xl:max-w-[1480px] mx-auto border-b border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left 6 Cols: Identity, Narrative, CTAs & Quick Metrics */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-amber-400 font-bold">
                SAEINDIA CHAPTER 2005-TN &middot; 2026–2027 COUNCIL &amp; CREW
              </p>

              <h1 className="font-['Space_Grotesk'] text-5xl sm:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.03] text-white">
                The Crew{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400">
                  Behind Phoenix.
                </span>
              </h1>

              <p
                className="text-justify-word font-sans text-sm sm:text-[15px] text-neutral-300 leading-relaxed max-w-xl"
                style={{ textAlign: 'justify', textJustify: 'inter-word', hyphens: 'none', WebkitHyphens: 'none' }}
              >
                Operating under faculty advisory leadership at Mepco Schlenk Engineering College, Team Phoenix organizes its leadership into central Executive governance and five Operational Divisions—bringing together 16 student Office Bearers and 50+ multi-disciplinary engineers.
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    if (onOpenOrgChart) onOpenOrgChart();
                    else onNavigate('/org-chart');
                  }}
                  className="rounded-full bg-amber-500 hover:bg-amber-400 text-black font-mono text-xs font-bold uppercase tracking-widest px-5 py-2.5 transition-all shadow-[0_0_20px_rgba(245,158,11,0.28)] flex items-center gap-2 cursor-pointer focus:outline-none"
                >
                  <GitBranch className="w-3.5 h-3.5" />
                  <span>Organizational Chart</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onNavigate('/charter');
                  }}
                  className="rounded-full border border-white/20 bg-black/50 hover:border-amber-500 hover:bg-amber-500/10 text-white font-mono text-xs font-bold uppercase tracking-widest px-5 py-2.5 transition-all flex items-center gap-2 cursor-pointer focus:outline-none"
                >
                  <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                  <span>Official Charter</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onNavigate('/careers');
                  }}
                  className="rounded-full border border-white/20 bg-black/50 hover:border-white/45 text-neutral-200 font-mono text-xs font-bold uppercase tracking-widest px-5 py-2.5 transition-all flex items-center gap-2 cursor-pointer focus:outline-none"
                >
                  <span>Join The Guild</span>
                  <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10">
                <div className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3">
                  <span className="font-mono text-[9.5px] text-neutral-400 uppercase tracking-widest block">
                    Faculty Board
                  </span>
                  <span className="font-['Space_Grotesk'] text-xl sm:text-2xl font-bold text-white">01 Advisor</span>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3">
                  <span className="font-mono text-[9.5px] text-neutral-400 uppercase tracking-widest block">
                    Divisions
                  </span>
                  <span className="font-['Space_Grotesk'] text-xl sm:text-2xl font-bold text-amber-400">
                    05 Wings
                  </span>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3">
                  <span className="font-mono text-[9.5px] text-neutral-400 uppercase tracking-widest block">
                    Office Bearers
                  </span>
                  <span className="font-['Space_Grotesk'] text-xl sm:text-2xl font-bold text-white">
                    16 Leads
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right 6 Cols: Faculty Advisor & Institutional Patron Card with Portrait */}
          <div className="lg:col-span-6 rounded-2xl border border-amber-500/35 bg-[#080a10]/95 p-6 flex flex-col justify-between gap-5 shadow-2xl">
            <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-amber-400">
                FACULTY ADVISORY BOARD &middot; STAFF ADVISOR
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[9.5px] font-mono font-semibold text-emerald-400">
                <ShieldCheck className="w-3 h-3" />
                <span>Faculty Advisor</span>
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-5 items-start">
              <div className="w-40 h-44 sm:w-44 sm:h-48 rounded-xl overflow-hidden border border-amber-500/35 bg-black shrink-0 shadow-lg">
                <img
                  src={facultyLead.photoUrl || '/assets/images/crew/dr-thanikachalam.jpg'}
                  alt="Dr. J. Thanikachalam — Faculty Coordinator & Senior Advisor"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="space-y-3 min-w-0 flex-1">
                <div>
                  <h2 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-bold text-white tracking-tight leading-tight">
                    {facultyLead.defaultName}
                  </h2>
                  <p className="font-mono text-[11px] text-amber-400 font-medium mt-1">
                    {facultyLead.title}
                  </p>
                  <p className="font-mono text-[10.5px] text-neutral-400 mt-0.5">
                    {facultyLead.department || 'Department of Mechanical Engineering'} &middot; Mepco Schlenk Engineering College
                  </p>
                </div>

                <p className="font-sans text-xs sm:text-[13px] text-neutral-300 leading-relaxed text-left">
                  {facultyLead.personBio || facultyLead.scopeSummary}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {facultyLead.socialHandles?.linkedin && (
                    <a
                      href={facultyLead.socialHandles.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-sky-400/30 bg-sky-500/10 text-sky-300 hover:bg-sky-500/20 font-mono text-[10px] font-semibold transition-colors"
                    >
                      <Linkedin className="w-3 h-3" />
                      <span>LinkedIn</span>
                    </a>
                  )}
                  <a
                    href={`mailto:${facultyLead.defaultEmail}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/15 bg-white/[0.03] text-neutral-300 hover:border-amber-500/40 hover:text-white font-mono text-[10px] transition-colors"
                  >
                    <Mail className="w-3 h-3 text-amber-400" />
                    <span>Email</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-white/10 font-mono text-[10px]">
              <span className="text-neutral-400 flex items-center gap-1.5 truncate">
                <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>{facultyLead.defaultEmail}</span>
              </span>
              <button
                type="button"
                onClick={() => openMemberProfile(facultyLead, 'Faculty Advisory Board')}
                className="inline-flex items-center gap-1 text-amber-400 hover:text-white font-bold uppercase tracking-wider cursor-pointer focus:outline-none shrink-0"
              >
                <span>View Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          BAND 2: INTERACTIVE DIVISIONAL COUNCIL DIRECTORY
          ========================================================================= */}
      <section className="relative z-10 py-12 sm:py-14 px-6 sm:px-10 max-w-7xl xl:max-w-[1480px] mx-auto space-y-10">
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-5 pb-4 border-b border-white/10">
          <div>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-amber-400 font-bold block mb-1.5">
              2026–2027 DIVISIONAL STRUCTURE &amp; APPOINTMENTS
            </span>
            <h2 className="font-['Space_Grotesk'] text-3xl sm:text-4xl font-bold text-white tracking-tight leading-none">
              Council &amp;{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400">
                Divisional Roster.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {filterTabs.map((tab) => {
              const isSelected = activeWing === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveWing(tab.id);
                  }}
                  className={`px-3.5 py-1.5 rounded-full font-mono text-[10.5px] font-bold uppercase tracking-wider transition-all cursor-pointer focus:outline-none ${
                    isSelected
                      ? 'bg-amber-500 text-black shadow-[0_0_16px_rgba(245,158,11,0.28)]'
                      : 'border border-white/15 bg-white/[0.02] text-neutral-400 hover:border-white/35 hover:text-white'
                  }`}
                >
                  {tab.label}
                  {typeof tab.count === 'number' ? ` (${tab.count})` : ''}
                </button>
              );
            })}
          </div>
        </div>

        {/* =====================================================================
            EXECUTIVE COUNCIL & SECRETARIAT TIER (#01 - #05)
            ===================================================================== */}
        {showExecutiveBand && (
          <div className="rounded-2xl border border-amber-500/30 bg-[#080a10]/95 overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-white/10 bg-white/[0.02] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white p-0.5 shrink-0 border border-white/25">
                  <img
                    src="/assets/images/logos/phoenix-official-logo.png"
                    alt="Team Phoenix Crest"
                    className="w-full h-full object-contain rounded-full"
                  />
                </div>
                <div>
                  <span className="font-mono text-[9.5px] font-bold uppercase tracking-widest text-amber-400 block">
                    CENTRAL STUDENT COMMAND &middot; 2026–2027 COUNCIL
                  </span>
                  <h3 className="font-['Space_Grotesk'] text-xl sm:text-2xl font-bold text-white leading-tight">
                    Executive Council &amp; Secretariat
                  </h3>
                </div>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 self-start sm:self-center">
                05 Central Office Bearers
              </span>
            </div>

            <div className="p-6 space-y-6">
              {/* Top Command: Chairperson, Executive Chair, Vice Chairperson */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                  <Compass className="w-3.5 h-3.5 text-amber-400" />
                  <span>Executive Council</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {executiveCouncilRoles.map((role) =>
                    renderMemberCard(role, 'Executive Council', 'text-amber-400')
                  )}
                </div>
              </div>

              {/* Secretariat: Secretary & Joint Secretary */}
              <div className="pt-5 border-t border-white/10 space-y-3">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                  <Layers className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Administrative Secretariat</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {secretariatRoles.map((role) =>
                    renderMemberCard(role, 'Administrative Secretariat', 'text-cyan-400')
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            OPERATIONAL DIVISIONS (01 - 05) WITH CORRESPONDING PEOPLE INSIDE
            ===================================================================== */}
        <div className="space-y-6">
          {visibleDivisions.map((div) => {
            const members = div.roleIds
              .map((id) => roleById.get(id))
              .filter((r): r is OfficeBearerRoleDefinition => Boolean(r));

            const gridColumnsClass =
              members.length === 3
                ? 'grid-cols-1 md:grid-cols-3'
                : 'grid-cols-1 md:grid-cols-2';

            return (
              <section
                key={div.id}
                className={`rounded-2xl border ${div.borderAccent} bg-[#080a10]/95 overflow-hidden shadow-2xl`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left 4 Cols: Division Identity, Scope & Pillars */}
                  <div className="lg:col-span-4 p-6 bg-white/[0.02] border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between gap-5">
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`font-mono text-[10px] font-bold uppercase tracking-widest ${div.textAccent}`}>
                          {div.code}
                        </span>
                        <div className="w-7 h-7 rounded-lg bg-white/5 border border-white/15 flex items-center justify-center shrink-0">
                          {div.icon}
                        </div>
                      </div>

                      <div>
                        <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-white leading-snug">
                          {div.name}
                        </h3>
                        <p className="font-mono text-[11px] text-neutral-400 mt-1">{div.subtitle}</p>
                      </div>

                      <p className="font-sans text-xs sm:text-[13px] text-neutral-300 leading-relaxed text-left">
                        {div.scope}
                      </p>
                    </div>

                    <div className="space-y-2 pt-3 border-t border-white/10">
                      <span className="font-mono text-[9.5px] uppercase tracking-widest text-neutral-500 block">
                        Core Focus Areas
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {div.pillars.map((pillar) => (
                          <span
                            key={pillar}
                            className={`font-mono text-[9.5px] px-2.5 py-1 rounded-full border ${div.badgeBg}`}
                          >
                            {pillar}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right 8 Cols: Corresponding Office Bearers / R&D Structure */}
                  <div className="lg:col-span-8 p-6 flex flex-col justify-between gap-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`font-mono text-[10px] font-bold uppercase tracking-widest ${div.textAccent}`}>
                        {div.id === 'rnd'
                          ? 'APPLIED RESEARCH GOVERNANCE & ACTIVE CAPSTONE TRACKS'
                          : `ASSIGNED DIVISION PERSONNEL (${members.length})`}
                      </span>
                      {div.id === 'technical' && (
                        <button
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            onNavigate('/divisions');
                          }}
                          className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 hover:text-amber-400 inline-flex items-center gap-1 cursor-pointer focus:outline-none"
                        >
                          <span>Inspect Guilds</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                      {div.id === 'rnd' && (
                        <button
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            onNavigate('/projects');
                          }}
                          className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 hover:text-orange-400 inline-flex items-center gap-1 cursor-pointer focus:outline-none"
                        >
                          <span>Explore Projects</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {div.id === 'technical' && members[0] && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
                        {renderMemberCard(members[0], div.name, div.textAccent)}

                        <div className="rounded-xl border border-white/12 bg-black/55 p-4 flex flex-col justify-between gap-3.5">
                          <div className="space-y-2.5">
                            <span className="font-mono text-[9.5px] uppercase tracking-widest text-amber-400 font-bold block">
                              THREE ENGINEERING GUILDS UNDER TECHNICAL AFFAIRS
                            </span>
                            <div className="space-y-2">
                              {[
                                { code: '01', name: 'Phoenix Aeris', focus: 'Autonomous UAVs, Avionics & Aerodynamics' },
                                { code: '02', name: 'Phoenix Velocis', focus: 'All-Terrain BAJA Chassis & Vehicle Dynamics' },
                                { code: '03', name: 'Phoenix Ignis', focus: 'AGV Mobility, Exosuits & Embedded Control' }
                              ].map((guild) => (
                                <div
                                  key={guild.code}
                                  className="p-2.5 rounded-lg border border-white/10 bg-white/[0.02] flex items-center justify-between gap-2"
                                >
                                  <div>
                                    <span className="font-['Space_Grotesk'] text-sm font-bold text-white block leading-tight">
                                      {guild.name}
                                    </span>
                                    <span className="font-sans text-[11px] text-neutral-400">{guild.focus}</span>
                                  </div>
                                  <span className="font-mono text-[10px] font-bold text-amber-400">{guild.code}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              soundEngine.playClick();
                              onNavigate('/divisions');
                            }}
                            className="pt-2 border-t border-white/10 flex items-center justify-between font-mono text-[10px] text-amber-400 hover:text-white uppercase tracking-wider cursor-pointer focus:outline-none"
                          >
                            <span>Open Engineering Divisions &amp; Simulators</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}

                    {div.id !== 'technical' && div.id !== 'rnd' && (
                      <div className={`grid ${gridColumnsClass} gap-4`}>
                        {members.map((role) => renderMemberCard(role, div.name, div.textAccent))}
                      </div>
                    )}

                    {div.id === 'rnd' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="rounded-xl border border-white/12 bg-black/55 p-4 flex flex-col justify-between gap-3">
                          <div className="space-y-2.5">
                            <span className="font-mono text-[9.5px] uppercase tracking-widest text-orange-400 font-bold block">
                              R&amp;D DIVISION LEAD &amp; OVERSIGHT
                            </span>
                            <p className="font-sans text-xs text-neutral-300 leading-relaxed text-left">
                              Led by Arangamal Sriram V with Faculty Advisory mentorship and Chairperson oversight across Aeris, Velocis, and Ignis research cohorts.
                            </p>
                            <div className="space-y-2 pt-1">
                              {[
                                { roleId: 'program-chair' as OfficeBearerRoleId, label: 'R&D Division Lead', divLabel: 'Research & Development (R&D) Division' },
                                { roleId: 'faculty-coordinator' as OfficeBearerRoleId, label: 'Faculty Research Patron', divLabel: 'Faculty Advisory Board' },
                                { roleId: 'chairperson' as OfficeBearerRoleId, label: 'Technical Review Lead', divLabel: 'Executive Council' }
                              ].map((item) => {
                                const r = roleById.get(item.roleId);
                                if (!r) return null;
                                return (
                                  <button
                                    key={r.id}
                                    type="button"
                                    onClick={() => openMemberProfile(r, item.divLabel)}
                                    className="w-full text-left p-2.5 rounded-lg border border-white/10 bg-white/[0.02] hover:border-orange-400/50 transition-colors flex items-center justify-between gap-2 cursor-pointer focus:outline-none"
                                  >
                                    <div>
                                      <span className="font-mono text-[9.5px] text-orange-400 uppercase block">
                                        {item.label} &middot; {r.title}
                                      </span>
                                      <span className="font-['Space_Grotesk'] text-sm font-bold text-white">
                                        {r.defaultName}
                                      </span>
                                    </div>
                                    <ArrowUpRight className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>

                        <div className="rounded-xl border border-white/12 bg-black/55 p-4 flex flex-col justify-between gap-3">
                          <div className="space-y-2.5">
                            <span className="font-mono text-[9.5px] uppercase tracking-widest text-orange-400 font-bold block">
                              ACTIVE R&amp;D CAPSTONE PROGRAMS
                            </span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              {[
                                { name: 'Perching UAV Control', guild: 'Aeris Wing' },
                                { name: 'VISTAAR & SYNTRA AGV', guild: 'Ignis Wing' },
                                { name: 'AgriFlex Bio-Exosuit', guild: 'Bio-Robotics' },
                                { name: 'NIDAR Dual-UAV Stack', guild: 'Defense UAS' }
                              ].map((track) => (
                                <div
                                  key={track.name}
                                  className="p-3 rounded-lg border border-white/10 bg-white/[0.02]"
                                >
                                  <span className="font-['Space_Grotesk'] text-sm font-bold text-white block leading-snug">
                                    {track.name}
                                  </span>
                                  <span className="font-mono text-[10px] text-orange-300/90 mt-1 block">
                                    {track.guild}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              soundEngine.playClick();
                              onNavigate('/projects');
                            }}
                            className="pt-2 border-t border-white/10 flex items-center justify-between font-mono text-[10px] text-orange-400 hover:text-white uppercase tracking-wider cursor-pointer focus:outline-none"
                          >
                            <span>View All R&amp;D Prototypes &amp; Hardware</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* Closing Guild Invitation */}
        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="font-mono text-[10px] text-amber-400 uppercase tracking-widest font-bold block">
              50+ MULTIDISCIPLINARY ENGINEERS
            </span>
            <h3 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-bold text-white">
              Join Team Phoenix Across Technical &amp; Operational Wings
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onNavigate('/careers');
              }}
              className="rounded-full bg-amber-500 hover:bg-amber-400 text-black font-mono text-xs font-bold uppercase tracking-widest px-5 py-2.5 transition-all flex items-center gap-2 cursor-pointer focus:outline-none"
            >
              <span>Student Recruitment</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          MEMBER PROFILE & POSITION DETAILS MODAL
          ========================================================================= */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fade-in">
          <div className="relative w-full max-w-2xl bg-[#080a10] border border-white/20 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 border-b border-white/10 bg-black/50 flex items-center justify-between font-mono">
              <div className="flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold uppercase text-amber-400 tracking-wider">
                  {selectedMember.divisionName} &middot; 2026–2027
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedMember(null);
                }}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-amber-500 hover:text-black text-white/70 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5 text-left">
              {/* Person Hero Block */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-5 border-b border-white/10">
                {selectedMember.role.photoUrl ? (
                  <div className="w-24 h-24 rounded-xl overflow-hidden border border-amber-500/40 bg-black shrink-0">
                    <img
                      src={selectedMember.role.photoUrl}
                      alt={selectedMember.role.defaultName}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="w-20 h-20 rounded-2xl border border-amber-500/35 bg-gradient-to-br from-amber-500/20 via-white/5 to-transparent flex items-center justify-center font-['Space_Grotesk'] text-2xl font-bold text-amber-300 shrink-0">
                    {getInitials(selectedMember.role.defaultName)}
                  </div>
                )}

                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 uppercase tracking-wider font-bold">
                      {selectedMember.role.title}
                    </span>
                  </div>
                  <h3 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-bold text-white leading-tight">
                    {selectedMember.role.defaultName}
                  </h3>
                  {(selectedMember.role.alternateTitle || selectedMember.role.department) && (
                    <p className="font-mono text-xs text-neutral-400">
                      {selectedMember.role.alternateTitle ? `${selectedMember.role.alternateTitle} · ` : ''}
                      {selectedMember.role.department || 'Mepco Schlenk Engineering College'}
                    </p>
                  )}
                </div>
              </div>

              {/* Member Profile / Biography */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>About {selectedMember.role.defaultName}</span>
                </span>
                <p className="font-sans text-xs sm:text-sm text-neutral-300 leading-relaxed text-left">
                  {selectedMember.role.personBio || selectedMember.role.scopeSummary}
                </p>
              </div>

              {/* Key Responsibilities */}
              <div className="p-4 rounded-xl border border-white/10 bg-white/[0.02] space-y-2.5">
                <span className="text-[10px] font-mono text-sky-400 font-bold uppercase tracking-wider block">
                  Key Responsibilities &amp; Focus Areas
                </span>
                {selectedMember.role.keyDuties.map((duty, i) => (
                  <div key={i} className="flex items-start gap-2.5 font-sans text-xs text-neutral-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-1.5 shrink-0" />
                    <span>{duty}</span>
                  </div>
                ))}
              </div>

              {/* Social & Contact Handles Section */}
              <div className="p-4 rounded-xl border border-white/10 bg-black/50 space-y-3">
                <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider block">
                  Contact &amp; Social Handles
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Email */}
                  <a
                    href={`mailto:${selectedMember.role.defaultEmail || 'teamphoenix@mepcoeng.ac.in'}`}
                    className="p-3 rounded-xl border border-white/10 bg-white/[0.02] hover:border-amber-500/40 transition-colors flex items-center gap-3 min-w-0"
                  >
                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/25 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-amber-400" />
                    </div>
                    <div className="min-w-0">
                      <span className="font-mono text-[9.5px] text-neutral-500 uppercase block">
                        Institutional Email
                      </span>
                      <span className="font-mono text-xs text-white truncate block">
                        {selectedMember.role.defaultEmail || 'teamphoenix@mepcoeng.ac.in'}
                      </span>
                    </div>
                  </a>

                  {/* LinkedIn */}
                  {selectedMember.role.socialHandles?.linkedin ? (
                    <a
                      href={selectedMember.role.socialHandles.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl border border-sky-500/25 bg-sky-500/5 hover:border-sky-400/60 transition-colors flex items-center justify-between gap-2 min-w-0"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-400/30 flex items-center justify-center shrink-0">
                          <Linkedin className="w-4 h-4 text-sky-400" />
                        </div>
                        <div className="min-w-0">
                          <span className="font-mono text-[9.5px] text-sky-400 uppercase block">
                            LinkedIn Profile
                          </span>
                          <span className="font-mono text-xs text-white truncate block">
                            {selectedMember.role.socialHandles.linkedin.replace(/^https?:\/\/(www\.)?/, '')}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-sky-400 shrink-0" />
                    </a>
                  ) : (
                    <div className="p-3 rounded-xl border border-white/10 bg-white/[0.02] flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/15 flex items-center justify-center shrink-0">
                        <Linkedin className="w-4 h-4 text-neutral-500" />
                      </div>
                      <div className="min-w-0">
                        <span className="font-mono text-[9.5px] text-neutral-400 uppercase block">
                          LinkedIn Profile
                        </span>
                        <span className="font-mono text-xs text-neutral-500 truncate block">
                          Yet to arrive
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Secondary Website / Social Portal (only when provided) */}
                  {selectedMember.role.socialHandles?.website && (
                    <a
                      href={selectedMember.role.socialHandles.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sm:col-span-2 p-3 rounded-xl border border-white/10 bg-white/[0.02] hover:border-amber-500/40 transition-colors flex items-center justify-between gap-2 min-w-0"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/15 flex items-center justify-center shrink-0">
                          <Globe className="w-4 h-4 text-amber-400" />
                        </div>
                        <div className="min-w-0">
                          <span className="font-mono text-[9.5px] text-neutral-500 uppercase block">
                            Institution / Social Portal
                          </span>
                          <span className="font-mono text-xs text-white truncate block">
                            {selectedMember.role.socialHandles.website.replace(/^https?:\/\//, '')}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-amber-400 shrink-0" />
                    </a>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedMember(null);
                  }}
                  className="px-5 py-2 rounded-full border border-white/20 text-white/80 hover:text-white font-mono text-xs uppercase cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
