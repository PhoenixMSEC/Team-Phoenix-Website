import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Cpu,
  GitBranch,
  Linkedin,
  Mail,
  ShieldCheck,
  Users,
  X
} from 'lucide-react';
import {
  OFFICE_BEARER_ROLES,
  OfficeBearerRoleDefinition,
  OfficeBearerRoleId
} from '../../data/officeBearersData';
import { soundEngine } from '../../utils/soundEngine';

interface PhoenixOrgChartContentProps {
  onNavigate?: (path: string) => void;
  onClose?: () => void;
  compact?: boolean;
}

interface WingCluster {
  id: string;
  code: string;
  title: string;
  accentColor: string;
  accentBorder: string;
  accentText: string;
  accentBg: string;
  roleIds: OfficeBearerRoleId[];
  subGuilds?: string[];
}

const WING_CLUSTERS: WingCluster[] = [
  {
    id: 'secretariat',
    code: 'WING 01',
    title: 'Secretariat',
    accentColor: '#38bdf8',
    accentBorder: 'border-sky-500/35',
    accentText: 'text-sky-400',
    accentBg: 'bg-sky-500/10',
    roleIds: ['secretary', 'joint-secretary']
  },
  {
    id: 'technical-affairs',
    code: 'WING 02',
    title: 'Technical Affairs',
    accentColor: '#f59e0b',
    accentBorder: 'border-amber-500/40',
    accentText: 'text-amber-400',
    accentBg: 'bg-amber-500/10',
    roleIds: ['head-technical-affairs'],
    subGuilds: ['Phoenix Aeris', 'Phoenix Velocis', 'Phoenix Ignis']
  },
  {
    id: 'rnd-programs',
    code: 'WING 03',
    title: 'R&D & Programs',
    accentColor: '#fb923c',
    accentBorder: 'border-orange-500/40',
    accentText: 'text-orange-400',
    accentBg: 'bg-orange-500/10',
    roleIds: ['program-chair']
  },
  {
    id: 'finance-resources',
    code: 'WING 04',
    title: 'Finance & Assets',
    accentColor: '#10b981',
    accentBorder: 'border-emerald-500/35',
    accentText: 'text-emerald-400',
    accentBg: 'bg-emerald-500/10',
    roleIds: ['treasurer', 'head-finance', 'head-resource-mgmt']
  },
  {
    id: 'human-capital',
    code: 'WING 05',
    title: 'Human Capital & PR',
    accentColor: '#a855f7',
    accentBorder: 'border-purple-500/35',
    accentText: 'text-purple-400',
    accentBg: 'bg-purple-500/10',
    roleIds: ['head-human-capital', 'membership-chair', 'head-external-relations', 'publicity-chair']
  }
];

const getInitials = (fullName: string): string => {
  const cleaned = fullName.replace(/^(Dr\.|Prof\.|Mr\.|Ms\.|Er\.)\s*/i, '').trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'TP';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
};

export const PhoenixOrgChartContent: React.FC<PhoenixOrgChartContentProps> = ({
  onNavigate,
  onClose,
  compact = true
}) => {
  const roleById = useMemo(() => {
    const map = new Map<OfficeBearerRoleId, OfficeBearerRoleDefinition>();
    OFFICE_BEARER_ROLES.forEach((r) => map.set(r.id, r));
    return map;
  }, []);

  const [inspectedRoleId, setInspectedRoleId] = useState<OfficeBearerRoleId>('chairperson');

  const facultyLead = roleById.get('faculty-coordinator');
  const chairperson = roleById.get('chairperson');
  const receptionChair = roleById.get('reception-chair');
  const tierTwoIds: OfficeBearerRoleId[] = ['executive-chair', 'vice-chairperson', 'head-operations'];
  const inspectedRole = roleById.get(inspectedRoleId) || facultyLead;

  const selectMember = (id: OfficeBearerRoleId) => {
    soundEngine.playClick();
    setInspectedRoleId(id);
  };

  const handleLink = (path: string) => {
    soundEngine.playClick();
    if (onClose) onClose();
    if (onNavigate) onNavigate(path);
  };

  return (
    <div className="space-y-4">
      {/* Structured Flowchart Canvas */}
      <div className="rounded-xl border border-white/12 bg-[#05070c] p-3 sm:p-4 space-y-0 relative overflow-hidden">
        {/* Subtle blueprint grid */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.28) 1px, transparent 1px)',
            backgroundSize: '28px 28px'
          }}
        />

        <div className="relative z-10 flex flex-col items-center">
          {/* LEVEL 0: INSTITUTIONAL PATRON & FACULTY OVERSIGHT */}
          {facultyLead && (
            <button
              type="button"
              onClick={() => selectMember('faculty-coordinator')}
              className={`w-full max-w-md rounded-xl border p-3 text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                inspectedRoleId === 'faculty-coordinator'
                  ? 'border-emerald-400 bg-emerald-500/12 shadow-[0_0_24px_rgba(16,185,129,0.22)]'
                  : 'border-emerald-500/35 bg-[#090d14] hover:border-emerald-400/70'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg overflow-hidden border border-emerald-400/40 bg-black shrink-0">
                  <img
                    src={facultyLead.photoUrl || '/assets/images/crew/dr-thanikachalam.jpg'}
                    alt={facultyLead.defaultName}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[9px] text-emerald-400 uppercase tracking-widest font-bold block">
                    LEVEL 00 &middot; FACULTY ADVISORY BOARD
                  </span>
                  <div className="font-['Space_Grotesk'] text-sm sm:text-base font-bold text-white truncate">
                    {facultyLead.defaultName}
                  </div>
                  <span className="font-mono text-[9.5px] text-neutral-400 block truncate">
                    {facultyLead.title}
                  </span>
                </div>
              </div>
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            </button>
          )}

          {/* Vertical Command Dropper: L0 -> L1 Chairperson */}
          <div className="flex flex-col items-center">
            <div className="w-px h-2.5 bg-gradient-to-b from-emerald-400/80 to-amber-400" />
          </div>

          {/* LEVEL 1: CHAIRPERSON (Directly under Faculty Advisor) */}
          {chairperson && (
            <button
              type="button"
              onClick={() => selectMember('chairperson')}
              className={`w-full max-w-sm rounded-xl border p-2.5 text-left transition-all cursor-pointer flex items-center justify-between gap-2.5 ${
                inspectedRoleId === 'chairperson'
                  ? 'border-amber-400 bg-amber-500/15 shadow-[0_0_22px_rgba(245,158,11,0.28)]'
                  : 'border-amber-500/40 bg-[#0b0e15] hover:border-amber-400/75'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg border border-amber-500/40 bg-amber-500/15 flex items-center justify-center font-['Space_Grotesk'] text-xs font-bold text-amber-300 shrink-0">
                  {getInitials(chairperson.defaultName)}
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[8.5px] text-amber-400 uppercase tracking-widest font-bold block truncate">
                    LEVEL 01 &middot; CHAIRPERSON &amp; TECHNICAL REVIEW LEAD
                  </span>
                  <div className="font-['Space_Grotesk'] text-sm font-bold text-white truncate">
                    {chairperson.defaultName}
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            </button>
          )}

          {/* Vertical Bus Dropper: L1 Chairperson -> L2 Exec Chair, Vice Chair & Head of Operations */}
          <div className="flex flex-col items-center w-full">
            <div className="w-px h-2.5 bg-amber-400/80" />
            <div className="hidden md:block w-2/3 h-px bg-amber-500/50" />
          </div>

          {/* LEVEL 2: EXECUTIVE CHAIR, VICE CHAIRPERSON & HEAD OF OPERATIONS */}
          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-0.5">
            {tierTwoIds.map((id) => {
              const role = roleById.get(id);
              if (!role) return null;
              const isSelected = inspectedRoleId === role.id;
              return (
                <div key={role.id} className="flex flex-col items-center">
                  <div className="hidden md:block w-px h-2.5 bg-amber-500/50" />
                  <button
                    type="button"
                    onClick={() => selectMember(role.id)}
                    className={`w-full rounded-xl border p-2.5 text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                      isSelected
                        ? 'border-amber-400 bg-amber-500/15 shadow-[0_0_20px_rgba(245,158,11,0.25)]'
                        : 'border-amber-500/30 bg-[#0b0e15] hover:border-amber-400/65'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-lg border border-amber-500/35 bg-amber-500/10 flex items-center justify-center font-['Space_Grotesk'] text-xs font-bold text-amber-300 shrink-0">
                      {getInitials(role.defaultName)}
                    </div>
                    <div className="min-w-0">
                      <span className="font-mono text-[8.5px] text-amber-400 uppercase tracking-wider font-bold block truncate">
                        {role.title}
                      </span>
                      <span className="font-['Space_Grotesk'] text-xs sm:text-sm font-bold text-white block truncate">
                        {role.defaultName}
                      </span>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Vertical Bus Rail: L2 -> L3 Five Functional Wings */}
          <div className="flex flex-col items-center w-full">
            <div className="w-px h-2.5 bg-amber-500/55" />
            <div className="hidden lg:block w-[82%] h-px bg-white/25" />
          </div>

          {/* LEVEL 3: FIVE FUNCTIONAL & OPERATIONAL WINGS */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 pt-1">
            {WING_CLUSTERS.map((wing) => (
              <div
                key={wing.id}
                className={`rounded-xl border ${wing.accentBorder} bg-[#090c12]/90 p-2.5 flex flex-col justify-between gap-2`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-1.5 pb-1.5 border-b border-white/10">
                    <span className={`font-mono text-[9px] font-bold uppercase tracking-wider ${wing.accentText} truncate`}>
                      {wing.title}
                    </span>
                    <span className="font-mono text-[8px] text-neutral-500 uppercase shrink-0">{wing.code}</span>
                  </div>

                  <div className="space-y-1.5">
                    {wing.roleIds.map((rid) => {
                      const member = roleById.get(rid);
                      if (!member) return null;
                      const isSel = inspectedRoleId === member.id;
                      return (
                        <button
                          key={member.id}
                          type="button"
                          onClick={() => selectMember(member.id)}
                          className={`w-full rounded-lg border px-2 py-1.5 text-left transition-all cursor-pointer flex items-center justify-between gap-1.5 ${
                            isSel
                              ? 'border-amber-400 bg-amber-500/12'
                              : 'border-white/10 bg-black/45 hover:border-white/30'
                          }`}
                        >
                          <div className="min-w-0">
                            <span className="font-['Space_Grotesk'] text-xs font-bold text-white block truncate">
                              {member.defaultName}
                            </span>
                            <span className={`font-mono text-[8.5px] ${wing.accentText} block truncate`}>
                              {member.title}
                            </span>
                          </div>
                          <ArrowUpRight className="w-3 h-3 text-neutral-500 shrink-0" />
                        </button>
                      );
                    })}
                  </div>

                  {/* Reception Chair reporting directly under Arangamal Sriram V */}
                  {wing.id === 'rnd-programs' && receptionChair && (
                    <div className="pl-2.5 ml-1.5 border-l border-orange-500/40 pt-0.5 space-y-1">
                      <span className="font-mono text-[8px] text-neutral-500 uppercase tracking-wider block">
                        Reports Under R&amp;D Lead
                      </span>
                      <button
                        type="button"
                        onClick={() => selectMember(receptionChair.id)}
                        className={`w-full rounded-lg border px-2 py-1.5 text-left transition-all cursor-pointer flex items-center justify-between gap-1.5 ${
                          inspectedRoleId === receptionChair.id
                            ? 'border-amber-400 bg-amber-500/12'
                            : 'border-orange-500/25 bg-black/45 hover:border-orange-400/60'
                        }`}
                      >
                        <div className="min-w-0">
                          <span className="font-['Space_Grotesk'] text-xs font-bold text-white block truncate">
                            {receptionChair.defaultName}
                          </span>
                          <span className="font-mono text-[8.5px] text-pink-400 block truncate">
                            {receptionChair.title}
                          </span>
                        </div>
                        <ArrowUpRight className="w-3 h-3 text-neutral-500 shrink-0" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Downstream Guild Chips directly inside Technical Affairs node */}
                {wing.subGuilds && (
                  <div className="pt-2 border-t border-white/10 space-y-1">
                    <span className="font-mono text-[8px] text-neutral-400 uppercase tracking-wider flex items-center gap-1">
                      <Cpu className="w-2.5 h-2.5 text-amber-400" />
                      <span>Technical Guilds</span>
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {wing.subGuilds.map((g) => (
                        <span
                          key={g}
                          className="font-mono text-[8.5px] px-1.5 py-0.5 rounded border border-amber-500/30 bg-amber-500/10 text-amber-300 font-semibold"
                        >
                          {g}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Selected Node Live Inspector Bar (contains email, LinkedIn & About bio cleanly) */}
      {inspectedRole && (
        <div className="rounded-xl border border-amber-500/30 bg-[#080b11] p-4 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2.5 border-b border-white/10">
            <div className="flex items-center gap-3 min-w-0">
              {inspectedRole.photoUrl ? (
                <div className="w-11 h-11 rounded-xl overflow-hidden border border-amber-500/40 bg-black shrink-0">
                  <img
                    src={inspectedRole.photoUrl}
                    alt={inspectedRole.defaultName}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              ) : (
                <div className="w-10 h-10 rounded-xl border border-amber-500/35 bg-amber-500/15 flex items-center justify-center font-['Space_Grotesk'] text-sm font-bold text-amber-300 shrink-0">
                  {getInitials(inspectedRole.defaultName)}
                </div>
              )}
              <div className="min-w-0">
                <span className="font-mono text-[9.5px] text-amber-400 uppercase tracking-wider font-bold block truncate">
                  {inspectedRole.title} &middot; {inspectedRole.department || 'Mepco Schlenk Engineering College'}
                </span>
                <h4 className="font-['Space_Grotesk'] text-base sm:text-lg font-bold text-white truncate">
                  {inspectedRole.defaultName}
                </h4>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                href={`mailto:${inspectedRole.defaultEmail || 'teamphoenix@mepcoeng.ac.in'}`}
                className="px-3 py-1.5 rounded-full border border-white/15 bg-black/50 hover:border-amber-500/50 font-mono text-[10px] text-neutral-200 flex items-center gap-1.5"
              >
                <Mail className="w-3 h-3 text-amber-400" />
                <span>{inspectedRole.defaultEmail || 'teamphoenix@mepcoeng.ac.in'}</span>
              </a>

              {inspectedRole.socialHandles?.linkedin ? (
                <a
                  href={inspectedRole.socialHandles.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-full border border-sky-500/35 bg-sky-500/10 hover:bg-sky-500/20 font-mono text-[10px] text-sky-300 flex items-center gap-1.5"
                >
                  <Linkedin className="w-3 h-3" />
                  <span>LinkedIn</span>
                </a>
              ) : (
                <span className="px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.02] font-mono text-[10px] text-neutral-500">
                  LinkedIn: Yet to arrive
                </span>
              )}
            </div>
          </div>

          <div className={`grid grid-cols-1 ${compact ? 'md:grid-cols-2' : 'lg:grid-cols-2'} gap-3 text-left`}>
            <div className="space-y-1">
              <span className="font-mono text-[9.5px] text-amber-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Briefcase className="w-3 h-3" />
                <span>About {inspectedRole.defaultName}</span>
              </span>
              <p className="font-sans text-xs text-neutral-300 leading-relaxed">
                {inspectedRole.personBio || inspectedRole.scopeSummary}
              </p>
            </div>

            <div className="space-y-1">
              <span className="font-mono text-[9.5px] text-sky-400 font-bold uppercase tracking-wider block">
                Key Responsibilities &amp; Focus Areas
              </span>
              <ul className="space-y-1">
                {inspectedRole.keyDuties.slice(0, 3).map((d, i) => (
                  <li key={i} className="flex items-start gap-2 font-sans text-[11.5px] text-neutral-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-1.5 shrink-0" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {onNavigate && (
            <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
              <button
                type="button"
                onClick={() => handleLink('/charter')}
                className="text-neutral-300 hover:text-amber-400 uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                <span>Read Official Charter</span>
              </button>
              <button
                type="button"
                onClick={() => handleLink('/crew')}
                className="text-amber-400 hover:text-white uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
              >
                <Users className="w-3.5 h-3.5" />
                <span>Open Full Crew Directory</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

interface PhoenixOrgChartModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate?: (path: string) => void;
}

export const PhoenixOrgChartModal: React.FC<PhoenixOrgChartModalProps> = ({
  isOpen,
  onClose,
  onNavigate
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-xl animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl bg-[#080a10] border border-white/20 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Compact Modal Header */}
        <div className="px-5 py-3.5 border-b border-white/10 bg-black/60 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/35 flex items-center justify-center shrink-0">
              <GitBranch className="w-4 h-4 text-amber-400" />
            </div>
            <div className="min-w-0">
              <span className="font-mono text-[9.5px] font-bold uppercase tracking-widest text-amber-400 block">
                SAEINDIA CHAPTER 2005-TN &middot; 2026–2027 GOVERNANCE
              </span>
              <h3 className="font-['Space_Grotesk'] text-lg sm:text-xl font-bold text-white leading-tight truncate">
                Team Phoenix Organizational Chart
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            aria-label="Close Organizational Chart"
            className="p-2 rounded-lg bg-white/5 hover:bg-amber-500 hover:text-black text-white/70 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Compact Chart Content */}
        <div className="p-3 sm:p-5 overflow-y-auto overscroll-contain">
          <PhoenixOrgChartContent onNavigate={onNavigate} onClose={onClose} compact />
        </div>
      </div>
    </div>
  );
};
