import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  User, 
  Phone, 
  Mail, 
  Copy, 
  Check, 
  Calendar, 
  Clock, 
  Award, 
  CheckCircle2, 
  AlertCircle, 
  ChevronRight, 
  ShieldCheck, 
  ExternalLink,
  MessageSquare,
  BarChart3,
  Layers,
  Sparkles,
  Cpu,
  Flame,
  Plane,
  Car,
  Wrench,
  Activity,
  ArrowUpRight,
  ChevronDown,
  Edit3
} from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';
import { PilotProfile } from '../../types/auth';
import { 
  DivisionId, 
  DivisionTeamData, 
  loadDivisionIntelligence,
  INITIAL_DIVISIONS_DATA 
} from '../../server/divisionIntelligenceStore';
import { CaptainDataEntryModal } from './CaptainDataEntryModal';

interface TeamProgressAndCaptainDeskProps {
  user?: PilotProfile;
  onNavigateSection?: (sectionId: string) => void;
  initialDivision?: DivisionId;
  hideSelector?: boolean; // When rendered inside Captain's personal profile dossier
}

type MetricView = 'SPRINT_CURVE' | 'SUBSYSTEM_BARS' | 'BLUEPRINT_SPEC' | 'FINANCE_ALLOCATION';

// Interactive SVG Radial Ring for Live Division Gauges
const RadialProgressRing: React.FC<{ pct: number; color: string; size?: number }> = ({ pct, color, size = 52 }) => {
  const strokeWidth = 4;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const safePct = Math.min(100, Math.max(0, pct));
  const strokeDashoffset = circumference - (safePct / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgba(255, 255, 255, 0.08)"
          strokeWidth={strokeWidth}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="none"
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <span className="absolute font-mono text-[11px] font-bold text-white">
        {Math.round(pct)}%
      </span>
    </div>
  );
};

export const TeamProgressAndCaptainDesk: React.FC<TeamProgressAndCaptainDeskProps> = ({
  user,
  onNavigateSection,
  initialDivision = 'velocis',
  hideSelector = false
}) => {
  // 1. Faculty Check - Faculty Advisor Dr. J. Thanikachalam oversees all 3 teams!
  const isFaculty = 
    user?.classification === 'FACULTY_STAFF' ||
    user?.email === 'jthanik@mepcoeng.ac.in' ||
    user?.email === 'faculty.advisor@mepcoeng.ac.in' ||
    user?.officeBearerRoleId === 'faculty-coordinator' ||
    (user?.role && user.role.toLowerCase().includes('faculty'));

  // 2. Chair & Head of Technical Affairs (Authorized to have all 3 division spaces as a whole visible)
  const isChairperson = 
    user?.officeBearerRoleId === 'chairperson' || 
    user?.officeBearerRoleId === 'executive-chair' ||
    user?.email === 'akhileshvs_bme27@mepcoeng.ac.in' ||
    user?.rollNo === '23BME027' ||
    (user?.role && user.role.toLowerCase().includes('chairperson'));

  const isHeadOfTechnicalAffairs = 
    user?.officeBearerRoleId === 'head-technical-affairs' ||
    user?.email === 'captain.technical@mepcoeng.ac.in' ||
    user?.rollNo === '23BME099' ||
    (user?.role && user.role.toLowerCase().includes('head of technical affairs')) ||
    (user?.role && user.role.toLowerCase().includes('chief technical officer'));

  // Faculty Advisor, Chairperson, and Head of Technical Affairs have all 3 division spaces as a whole visible!
  const canViewAllDivisions = isFaculty || isChairperson || isHeadOfTechnicalAffairs;

  // 3. Discrete Division Captains
  const isAerisCaptain = 
    user?.email === 'captain.aeris@mepcoeng.ac.in' ||
    user?.rollNo === '23BME084' ||
    (user?.fullName && user.fullName.toLowerCase().includes('karthik')) ||
    (user?.division?.toLowerCase() === 'aeris' && user?.role?.toLowerCase().includes('captain'));

  const isVelocisCaptain = 
    user?.email === 'captain.velocis@mepcoeng.ac.in' ||
    user?.rollNo === '23BME099' ||
    user?.rollNo === '23BME112' ||
    (user?.fullName && user.fullName.toLowerCase().includes('sanjay')) ||
    (user?.division?.toLowerCase() === 'velocis' && user?.role?.toLowerCase().includes('captain'));

  const isIgnisCaptain = 
    user?.email === 'captain.ignis@mepcoeng.ac.in' ||
    user?.rollNo === '23BME068' ||
    user?.rollNo === '23BEC045' ||
    (user?.fullName && user.fullName.toLowerCase().includes('praveen')) ||
    (user?.division?.toLowerCase() === 'ignis' && user?.role?.toLowerCase().includes('captain'));

  // Determine user's assigned division
  const userDivision: DivisionId | null = 
    isAerisCaptain || user?.division?.toLowerCase() === 'aeris' ? 'aeris' :
    isVelocisCaptain || user?.division?.toLowerCase() === 'velocis' ? 'velocis' :
    isIgnisCaptain || user?.division?.toLowerCase() === 'ignis' ? 'ignis' :
    null;

  const [teamsData, setTeamsData] = useState<Record<DivisionId, DivisionTeamData>>(() => loadDivisionIntelligence());
  const [selectedDivision, setSelectedDivision] = useState<DivisionId>(() => {
    if (userDivision && !canViewAllDivisions) return userDivision;
    return initialDivision;
  });
  const [activeMetricView, setActiveMetricView] = useState<MetricView>('SPRINT_CURVE');
  const [copiedContact, setCopiedContact] = useState<string | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedSubsystemIndex, setSelectedSubsystemIndex] = useState<number>(0);
  const [selectedMilestoneIndex, setSelectedMilestoneIndex] = useState<number | null>(null);

  // Active division determination:
  // If user cannot view all divisions, they are strictly restricted to their own division!
  const effectiveDivision: DivisionId = canViewAllDivisions 
    ? selectedDivision 
    : (userDivision || initialDivision || 'velocis');

  // Permission to edit: Only Chair, Technical Head, or the respective division captain (NOT Faculty Advisor)
  const canEdit = !isFaculty && (
    isChairperson || 
    isHeadOfTechnicalAffairs ||
    (effectiveDivision === 'aeris' && isAerisCaptain) ||
    (effectiveDivision === 'velocis' && isVelocisCaptain) ||
    (effectiveDivision === 'ignis' && isIgnisCaptain) ||
    (user?.division?.toLowerCase() === effectiveDivision && user?.role?.toLowerCase().includes('captain'))
  );

  // Sync with persistent store events
  useEffect(() => {
    const handleUpdate = (e: any) => {
      if (e.detail) {
        setTeamsData(e.detail);
      } else {
        setTeamsData(loadDivisionIntelligence());
      }
    };
    window.addEventListener('phoenix-division-update', handleUpdate);
    return () => window.removeEventListener('phoenix-division-update', handleUpdate);
  }, []);

  const handleCopy = (text: string, label: string) => {
    soundEngine.playSuccess();
    navigator.clipboard.writeText(text);
    setCopiedContact(label);
    setTimeout(() => setCopiedContact(null), 3000);
  };

  const currentTeam = teamsData[effectiveDivision] || INITIAL_DIVISIONS_DATA[effectiveDivision];

  // Helper icons
  const getDivisionIcon = (id: DivisionId) => {
    if (id === 'aeris') return Plane;
    if (id === 'velocis') return Car;
    return Cpu;
  };

  const CurrentIcon = getDivisionIcon(currentTeam.id);

  return (
    <section className="space-y-6 text-left">
      
      {/* =========================================================================
          CASE 1: CHAIRPERSON, HEAD OF TECHNICAL AFFAIRS & FACULTY ADVISOR
          Overview of all 3 engineering teams
          ========================================================================= */}
      {canViewAllDivisions && !hideSelector && (
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-400 uppercase tracking-widest font-bold">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Engineering Divisions • SAEINDIA Collegiate Club</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-white tracking-wide mt-1">
                {isFaculty 
                  ? 'Faculty Advisory Overview • 3 Engineering Divisions' 
                  : 'Team Divisions &amp; Development Progress'}
              </h2>
              <p className="text-xs text-neutral-400 font-sans mt-0.5">
                {isFaculty 
                  ? 'Review development milestones, testing schedules, and captain contacts across Aeris, Velocis, and Ignis.' 
                  : 'Select a division below to view progress graphs, vehicle specifications, and captain details.'}
              </p>
            </div>

            <div className="text-xs text-neutral-400 font-mono flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold border border-emerald-500/20 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                3 Divisions Active
              </span>
            </div>
          </div>

          {/* 3 Team Cards Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(['aeris', 'velocis', 'ignis'] as DivisionId[]).map((divKey) => {
              const team = teamsData[divKey] || INITIAL_DIVISIONS_DATA[divKey];
              const Icon = getDivisionIcon(divKey);
              const isSelected = effectiveDivision === divKey;

              return (
                <div
                  key={divKey}
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedDivision(divKey);
                  }}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden group flex flex-col justify-between ${
                    isSelected
                      ? `bg-[#101420] border-amber-500/60 shadow-xl ring-1 ring-amber-500/40`
                      : 'bg-[#0d0f17] border-neutral-800 hover:border-neutral-700 hover:bg-[#121522]'
                  }`}
                >
                  {/* Active Selection Indicator */}
                  {isSelected && (
                    <div 
                      className="absolute top-0 right-0 px-3 py-1 rounded-bl-xl font-mono text-[10px] font-bold tracking-wider uppercase flex items-center gap-1.5 bg-amber-500 text-black shadow-sm"
                    >
                      <CheckCircle2 className="w-3 h-3 stroke-[3]" />
                      <span>Selected</span>
                    </div>
                  )}

                  <div>
                    {/* Header with Icon, Name & Interactive Radial Ring */}
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div 
                          className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border transition-all duration-300 group-hover:scale-105 shadow-md"
                          style={{ 
                            backgroundColor: `${team.accentColor}18`, 
                            borderColor: `${team.accentColor}40`,
                            color: team.accentColor 
                          }}
                        >
                          <Icon className="w-6 h-6 stroke-[2]" />
                        </div>

                        <div className="min-w-0">
                          <div className="text-[10px] font-mono font-semibold tracking-wider text-neutral-400 uppercase flex items-center gap-1.5">
                            <span>{team.codename}</span>
                            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: team.accentColor }} />
                          </div>
                          <h3 className="text-base font-bold text-white font-['Space_Grotesk'] tracking-wide truncate">
                            {team.name}
                          </h3>
                        </div>
                      </div>

                      {/* Interactive Radial Gauge Dial */}
                      <RadialProgressRing pct={team.overallPct} color={team.accentColor} size={48} />
                    </div>

                    <p className="text-xs text-neutral-300 font-sans line-clamp-2 mb-3 leading-relaxed">
                      {team.tagline}
                    </p>

                    {/* Micro Subsystem Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {team.subsystems.slice(0, 3).map((sub, sIdx) => (
                        <span 
                          key={sIdx}
                          className="px-2 py-0.5 rounded-md text-[10px] font-mono font-medium bg-white/[0.04] border border-white/[0.08] text-neutral-300 truncate max-w-[140px]"
                        >
                          {sub.name.split(' ')[0]} {sub.pct}%
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Team Quick Stats & Next Milestone Footer */}
                  <div className="pt-3 border-t border-neutral-800/80 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-neutral-800 flex items-center justify-center text-[10px] font-mono font-bold text-white">
                          {team.captain.name.split(' ')[0][0]}
                        </div>
                        <div>
                          <span className="text-[10px] text-neutral-400 font-mono uppercase block">Captain</span>
                          <span className="text-white font-semibold font-sans text-xs">{team.captain.name}</span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] text-neutral-400 font-mono uppercase block">Subsystems</span>
                        <span className="font-mono text-xs font-semibold text-emerald-400">
                          {team.subsystems.filter(s => s.pct >= 80).length}/{team.subsystems.length} Verified
                        </span>
                      </div>
                    </div>

                    {/* Integrated Key Milestone Pill */}
                    {team.milestones[0] && (
                      <div className="p-2 rounded-xl bg-black/50 border border-neutral-800 flex items-center justify-between text-[11px]">
                        <span className="text-neutral-300 truncate max-w-[170px] flex items-center gap-1.5">
                          <Clock className="w-3 h-3 text-amber-400 shrink-0" />
                          <span>{team.milestones[0].title}</span>
                        </span>
                        <span className="font-mono font-bold shrink-0 ml-1.5 text-amber-400 text-[10px]">
                          {team.milestones[0].daysRemaining}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Interactive Click Pill */}
                  <div className="mt-3 pt-2 text-center text-[10px] font-mono tracking-wider uppercase font-semibold flex items-center justify-center gap-1 text-neutral-400 group-hover:text-amber-400 transition-colors">
                    <span>{isSelected ? 'Viewing Division Details ↓' : 'View Division →'}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* =========================================================================
          CASE 2: DISCRETE TEAM CAPTAIN WORKSPACE
          Only the respective team captain views their own team's thing and not others!
          ========================================================================= */}
      {!canViewAllDivisions && !hideSelector && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2 p-5 rounded-2xl bg-[#0d0f17] border border-neutral-800">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest font-bold text-amber-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Team Division • {currentTeam.name}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-white tracking-wide mt-1">
              {currentTeam.name} • Captain's Desk
            </h2>
            <p className="text-xs text-neutral-400 font-sans mt-0.5">
              Assigned to Team Captain <strong className="text-white">{currentTeam.captain.name}</strong> ({currentTeam.captain.rollNo}) • Flagship Project: {currentTeam.flagship}.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-xl text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Captain Verified</span>
            </span>
          </div>
        </div>
      )}

      {/* =========================================================================
          SELECTED TEAM DISPLAY: CAPTAIN DOSSIER, PROGRESS GRAPHS & TIMELINE
          Dynamically changes to display THAT specific team's data!
          ========================================================================= */}
      <div 
        className="bg-[#0b0d14] border border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden transition-all duration-300"
      >
        {/* Subtle Ambient Accent */}
        <div 
          className="absolute top-0 right-1/4 w-80 h-32 rounded-full blur-3xl pointer-events-none opacity-10"
          style={{ backgroundColor: currentTeam.accentColor }}
        />

        {/* Division Header Banner */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-neutral-800/80 relative z-10">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono mb-1">
              <span 
                className="px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider text-[10px]"
                style={{ backgroundColor: `${currentTeam.accentColor}20`, color: currentTeam.accentColor }}
              >
                {currentTeam.codename} • Selected Division
              </span>
              <span className="text-neutral-500">•</span>
              <span className="text-neutral-400 font-sans">{currentTeam.headcount} Student Engineers</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold font-['Space_Grotesk'] text-white tracking-wide">
              {currentTeam.name}
            </h2>
            <p className="text-xs text-neutral-400 font-sans mt-0.5">
              Flagship Project: <strong className="text-white">{currentTeam.flagship}</strong> • Competition: {currentTeam.targetCompetition}
            </p>
          </div>

          {/* Action Row: Quick Switcher & Division Data Entry Button */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            
            {/* Division Data Entry Button */}
            {canEdit && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setIsEditModalOpen(true);
                }}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer shadow-md flex items-center gap-2"
                title={`Update Sprints, Subsystems & Milestones for ${currentTeam.name}`}
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Update {currentTeam.id.charAt(0).toUpperCase() + currentTeam.id.slice(1)} Technical Log</span>
              </button>
            )}

            {/* Quick Team Switcher Pills */}
            {canViewAllDivisions && !hideSelector && (
              <div className="flex items-center gap-1.5 p-1 rounded-xl bg-neutral-900 border border-neutral-800">
                {(['aeris', 'velocis', 'ignis'] as DivisionId[]).map((tabKey) => {
                  const isTabActive = effectiveDivision === tabKey;
                  return (
                    <button
                      key={tabKey}
                      onClick={() => {
                        soundEngine.playClick();
                        setSelectedDivision(tabKey);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold uppercase transition-all cursor-pointer ${
                        isTabActive
                          ? 'bg-white text-black shadow-sm'
                          : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      {tabKey}
                    </button>
                  );
                })}
              </div>
            )}

          </div>
        </div>

        {/* =====================================================================
            PART A: TEAM CAPTAIN & DIRECT CONTACTS
            ===================================================================== */}
        <div className="my-6 p-6 rounded-2xl bg-[#0f121b] border border-neutral-800/80 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            
            {/* Captain Identity Left */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="relative shrink-0">
                <div 
                  className="w-20 h-20 sm:w-22 sm:h-22 rounded-2xl overflow-hidden border-2 p-0.5 bg-black shadow-md"
                  style={{ borderColor: currentTeam.accentColor }}
                >
                  <img 
                    src={currentTeam.captain.avatarUrl} 
                    alt={currentTeam.captain.name} 
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
                <div 
                  className="absolute -bottom-1 -right-1 px-1.5 py-0.2 rounded-full text-[9px] font-bold tracking-wider uppercase bg-emerald-500 text-black flex items-center gap-1 shadow-sm"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-black animate-pulse" />
                  <span>On Duty</span>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span 
                    className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider"
                    style={{ backgroundColor: `${currentTeam.accentColor}20`, color: currentTeam.accentColor }}
                  >
                    Team Captain • {currentTeam.id.toUpperCase()}
                  </span>
                  <span className="text-neutral-600 text-xs">•</span>
                  <span className="text-neutral-400 text-xs font-sans">
                    Roll: <strong className="text-white font-mono">{currentTeam.captain.rollNo}</strong>
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-white tracking-wide">
                  {currentTeam.captain.name}
                </h3>

                <div className="text-sm font-medium text-neutral-300 font-sans">
                  {currentTeam.captain.role}
                </div>

                <div className="text-xs text-neutral-400 font-sans flex items-center gap-2">
                  <Wrench className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Lab Base: {currentTeam.captain.labBase}</span>
                </div>
              </div>
            </div>

            {/* Captain Direct Contact Channels */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-2 shrink-0 sm:min-w-[280px]">
              
              {/* Phone Direct */}
              <div className="p-3 rounded-xl bg-black/40 border border-neutral-800 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="truncate">
                    <div className="text-[10px] text-neutral-400 uppercase font-semibold">Phone / WhatsApp</div>
                    <a href={`tel:${currentTeam.captain.phone}`} className="text-white font-semibold hover:text-emerald-400 transition-colors">
                      {currentTeam.captain.phone}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(currentTeam.captain.phone, `${currentTeam.captain.name}'s Phone`)}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-all cursor-pointer"
                  title="Copy Phone Number"
                >
                  {copiedContact?.includes('Phone') ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Email Direct */}
              <div className="p-3 rounded-xl bg-black/40 border border-neutral-800 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="truncate">
                    <div className="text-[10px] text-neutral-400 uppercase font-semibold">Mepco Institutional Email</div>
                    <a href={`mailto:${currentTeam.captain.email}`} className="text-white font-semibold hover:text-cyan-400 transition-colors truncate block">
                      {currentTeam.captain.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(currentTeam.captain.email, `${currentTeam.captain.name}'s Email`)}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-all cursor-pointer"
                  title="Copy Email Address"
                >
                  {copiedContact?.includes('Email') ? <Check className="w-3.5 h-3.5 text-cyan-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {copiedContact && (
                <div className="text-[11px] text-emerald-400 font-semibold text-center animate-fade-in">
                  ✓ {copiedContact} copied!
                </div>
              )}

            </div>

          </div>

          {/* Captain Technical Responsibilities */}
          <div className="mt-4 pt-4 border-t border-neutral-800">
            <div className="text-[10px] text-neutral-400 uppercase font-bold tracking-wider mb-2">
              Captain Technical Sign-off Responsibilities
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs font-sans">
              {currentTeam.captain.powers.map((power, pIdx) => (
                <div 
                  key={pIdx}
                  className="p-2.5 rounded-xl bg-black/30 border border-neutral-800 text-neutral-300 flex items-start gap-2"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: currentTeam.accentColor }} />
                  <span className="text-[11px] leading-tight">{power}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* =====================================================================
            PART B: OVERALL PROGRESS ANALYTICS, SPRINT VELOCITY & SUBSYSTEMS
            ===================================================================== */}
        <div className="space-y-6 relative z-10">
          
          {/* Sub-Tabs for Metrics */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-neutral-800">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-amber-400" />
              <h4 className="text-base font-bold font-['Space_Grotesk'] text-white">
                {currentTeam.name} • Progress &amp; Subsystems
              </h4>
            </div>

            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-neutral-900 border border-neutral-800 text-xs">
              <button
                onClick={() => { soundEngine.playClick(); setActiveMetricView('SPRINT_CURVE'); }}
                className={`px-3 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                  activeMetricView === 'SPRINT_CURVE' ? 'bg-white text-black' : 'text-neutral-400 hover:text-white'
                }`}
              >
                Sprint Graph
              </button>
              <button
                onClick={() => { soundEngine.playClick(); setActiveMetricView('SUBSYSTEM_BARS'); }}
                className={`px-3 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                  activeMetricView === 'SUBSYSTEM_BARS' ? 'bg-white text-black' : 'text-neutral-400 hover:text-white'
                }`}
              >
                Subsystems ({currentTeam.subsystems.length})
              </button>
              <button
                onClick={() => { soundEngine.playClick(); setActiveMetricView('FINANCE_ALLOCATION'); }}
                className={`px-3 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                  activeMetricView === 'FINANCE_ALLOCATION' ? 'bg-white text-black' : 'text-neutral-400 hover:text-white'
                }`}
              >
                Division Budget
              </button>
              <button
                onClick={() => { soundEngine.playClick(); setActiveMetricView('BLUEPRINT_SPEC'); }}
                className={`px-3 py-1 rounded-lg font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeMetricView === 'BLUEPRINT_SPEC' ? 'bg-white text-black' : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Cpu className="w-3.5 h-3.5" />
                <span>Specs &amp; Architecture</span>
              </button>
            </div>
          </div>

          {/* 3 Macro Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-xl bg-[#0e111a] border border-neutral-800 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-neutral-400 font-mono uppercase block">Overall Build Progress</span>
                <span className="text-2xl font-bold font-mono" style={{ color: currentTeam.accentColor }}>
                  {currentTeam.overallPct}%
                </span>
                <span className="text-[11px] text-emerald-400 font-sans block mt-0.5">Active Sprint</span>
              </div>
              <div 
                className="w-11 h-11 rounded-full border-4 flex items-center justify-center font-mono text-xs font-bold"
                style={{ borderColor: `${currentTeam.accentColor}30`, borderTopColor: currentTeam.accentColor, color: '#fff' }}
              >
                {Math.round(currentTeam.overallPct)}%
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#0e111a] border border-neutral-800 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-neutral-400 font-mono uppercase block">Subsystems Tested</span>
                <span className="text-2xl font-bold font-mono text-white">
                  {currentTeam.subsystems.filter(s => s.pct >= 80).length} / {currentTeam.subsystems.length}
                </span>
                <span className="text-[11px] text-cyan-400 font-sans block mt-0.5">CDR Verified</span>
              </div>
              <div className="w-11 h-11 rounded-full border-4 border-neutral-800 border-t-cyan-400 flex items-center justify-center font-mono text-xs font-bold text-white">
                CDR
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#0e111a] border border-neutral-800 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-neutral-400 font-mono uppercase block">Days to Competition</span>
                <span className="text-2xl font-bold font-mono text-amber-400">
                  {currentTeam.targetDaysRemaining} Days
                </span>
                <span className="text-[11px] text-neutral-400 font-sans block mt-0.5 truncate max-w-[150px]">
                  {currentTeam.targetCompetition.split('(')[0]}
                </span>
              </div>
              <div className="w-11 h-11 rounded-full border-4 border-neutral-800 border-t-amber-400 flex items-center justify-center font-mono text-xs font-bold text-amber-400">
                SAE
              </div>
            </div>
          </div>

          {/* VIEW 1: SPRINT CURVE SVG GRAPH */}
          {activeMetricView === 'SPRINT_CURVE' && (
            <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-4 animate-fade-in">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-white font-bold flex items-center gap-2">
                  <span className="w-3 h-0.5 inline-block" style={{ backgroundColor: currentTeam.accentColor }} />
                  <span>{currentTeam.name} Verified Velocity</span>
                  <span className="w-3 h-0.5 bg-white/30 border-dashed inline-block ml-3" />
                  <span className="text-white/50">Scheduled Target</span>
                </span>
                <span className="font-bold" style={{ color: currentTeam.accentColor }}>
                  {currentTeam.overallPct}% Validated
                </span>
              </div>

              {/* Responsive SVG Velocity Line */}
              <div className="relative w-full h-44 sm:h-52">
                <svg viewBox="0 0 600 180" className="w-full h-full overflow-visible">
                  <defs>
                    <linearGradient id={`grad-${currentTeam.id}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={currentTeam.accentColor} stopOpacity="0.35" />
                      <stop offset="100%" stopColor={currentTeam.accentColor} stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Grid Lines */}
                  <line x1="0" y1="20" x2="600" y2="20" stroke="#ffffff10" strokeDasharray="4" />
                  <line x1="0" y1="60" x2="600" y2="60" stroke="#ffffff10" strokeDasharray="4" />
                  <line x1="0" y1="100" x2="600" y2="100" stroke="#ffffff10" strokeDasharray="4" />
                  <line x1="0" y1="140" x2="600" y2="140" stroke="#ffffff10" strokeDasharray="4" />

                  {/* Target Dashed Line */}
                  <polyline
                    fill="none"
                    stroke="#ffffff35"
                    strokeWidth="2"
                    strokeDasharray="6 4"
                    points="50,150 150,120 250,85 350,55 450,30 550,15"
                  />

                  {/* Dynamic Points for this Team */}
                  {(() => {
                    const pts = currentTeam.sprintPoints;
                    const coords = [
                      { x: 50, y: 150 - (pts[0].actual * 1.3) },
                      { x: 150, y: 150 - (pts[1].actual * 1.3) },
                      { x: 250, y: 150 - (pts[2].actual * 1.3) },
                      { x: 350, y: 150 - (pts[3].actual * 1.3) },
                      { x: 450, y: 150 - (pts[4].actual * 1.3) }
                    ];
                    const polyPoints = coords.map(c => `${c.x},${c.y}`).join(' ');
                    const areaPoints = `50,160 ${polyPoints} 450,160`;

                    return (
                      <>
                        <polygon fill={`url(#grad-${currentTeam.id})`} points={areaPoints} />
                        <polyline
                          fill="none"
                          stroke={currentTeam.accentColor}
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          points={polyPoints}
                        />
                        {coords.map((c, i) => (
                          <circle
                            key={i}
                            cx={c.x}
                            cy={c.y}
                            r={i === 4 ? 6 : 4.5}
                            fill={i === 4 ? '#ffffff' : currentTeam.accentColor}
                            stroke="#000"
                            strokeWidth="2"
                          />
                        ))}
                      </>
                    );
                  })()}

                  {/* Labels */}
                  <text x="50" y="175" fill="#ffffff50" fontSize="10" textAnchor="middle" fontFamily="monospace">S-1 (CAD)</text>
                  <text x="150" y="175" fill="#ffffff50" fontSize="10" textAnchor="middle" fontFamily="monospace">S-2 (FEA)</text>
                  <text x="250" y="175" fill="#ffffff50" fontSize="10" textAnchor="middle" fontFamily="monospace">S-3 (Fab)</text>
                  <text x="350" y="175" fill="#ffffff50" fontSize="10" textAnchor="middle" fontFamily="monospace">S-4 (Bench)</text>
                  <text x="450" y="175" fill={currentTeam.accentColor} fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">ACTIVE (S-5)</text>
                  <text x="550" y="175" fill="#ffffff25" fontSize="10" textAnchor="middle" fontFamily="monospace">S-6 (Trials)</text>
                </svg>
              </div>

              {/* Sprint Detail Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 pt-1 text-xs font-mono">
                {currentTeam.sprintPoints.map((s, idx) => (
                  <div 
                    key={idx}
                    className={`p-2 rounded-xl border text-center ${
                      s.current 
                        ? 'border-white bg-white/10 text-white font-bold' 
                        : s.completed 
                          ? 'border-emerald-500/30 bg-emerald-500/[0.04] text-emerald-400' 
                          : 'border-white/[0.06] bg-white/[0.02] text-white/30'
                    }`}
                  >
                    <div className="text-[11px] font-bold">{s.sprint}</div>
                    <div className="text-[10px] text-white/60 font-sans truncate">{s.focus}</div>
                    <div className="text-[10px] font-bold mt-1">
                      {s.completed ? '✓ DONE' : s.current ? 'ACTIVE' : 'QUEUED'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* VIEW 2: SUBSYSTEM PROGRESS BARS */}
          {activeMetricView === 'SUBSYSTEM_BARS' && (
            <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-4 animate-fade-in">
              <div className="text-xs font-mono text-white/60">
                Detailed subsystem verification for {currentTeam.flagship} ({currentTeam.flagshipCode}):
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentTeam.subsystems.map((sub, sIdx) => (
                  <div 
                    key={sIdx}
                    className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs font-sans">
                      <span className="font-bold text-white">{sub.name}</span>
                      <span className="font-mono font-bold" style={{ color: currentTeam.accentColor }}>
                        {sub.pct}%
                      </span>
                    </div>

                    <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${sub.pct}%`, backgroundColor: currentTeam.accentColor }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-mono text-white/50 pt-1">
                      <span>Spec: {sub.leadComponent}</span>
                      <span className="text-emerald-400 font-bold">{sub.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* VIEW 3: FINANCE & TREASURY ALLOCATION */}
          {activeMetricView === 'FINANCE_ALLOCATION' && (
            <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-4 animate-fade-in font-mono text-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
                <div>
                  <span className="text-white font-bold text-sm font-sans">{currentTeam.name} Allocated Treasury</span>
                  <p className="text-white/50 text-[11px] font-sans mt-0.5">
                    Co-authorized by Captain {currentTeam.captain.name} • Mepco Engineering Account
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold font-mono" style={{ color: currentTeam.accentColor }}>
                    ₹{currentTeam.budget.allocated.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[10px] text-white/40">Total Divisional Cap</div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <span className="text-[10px] text-white/40 uppercase block">Total Utilized:</span>
                  <span className="text-base font-bold text-white mt-1 block">
                    ₹{currentTeam.budget.spent.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[10px] text-amber-400">
                    {Math.round((currentTeam.budget.spent / currentTeam.budget.allocated) * 100)}% Burn Rate
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <span className="text-[10px] text-white/40 uppercase block">Liquid Remaining:</span>
                  <span className="text-base font-bold text-emerald-400 mt-1 block">
                    ₹{currentTeam.budget.liquidRemaining.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[10px] text-emerald-400/80">Available for Spare Parts</span>
                </div>

                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <span className="text-[10px] text-white/40 uppercase block">Key Contracted Vendors:</span>
                  <div className="text-[11px] text-white/80 font-sans mt-1 space-y-0.5">
                    {currentTeam.budget.primaryVendors.slice(0, 2).map((v, vi) => (
                      <div key={vi} className="truncate">• {v}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

                  {/* VIEW 4: INTERACTIVE ARCHITECTURE & BLUEPRINT SPEC */}
          {activeMetricView === 'BLUEPRINT_SPEC' && (
            <div className="p-5 sm:p-6 rounded-2xl bg-black/50 border border-neutral-800 space-y-6 animate-fade-in text-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-neutral-800">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white font-sans text-sm">{currentTeam.flagship}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      {currentTeam.flagshipCode}
                    </span>
                  </div>
                  <p className="text-neutral-400 text-xs font-sans mt-0.5">
                    Interactive engineering architecture verified by Senior Staff Advisor Dr. J. Thanikachalam
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-mono font-bold border border-emerald-500/20 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    <span>PDR &amp; CDR Signed</span>
                  </span>
                </div>
              </div>

              {/* Interactive Subsystem Spec Node Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {currentTeam.specs.map((spec, sIdx) => {
                  const isSpecActive = selectedSubsystemIndex === sIdx;
                  return (
                    <button
                      key={sIdx}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setSelectedSubsystemIndex(sIdx);
                      }}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer relative ${
                        isSpecActive
                          ? 'bg-[#151926] border-amber-500/60 shadow-lg ring-1 ring-amber-500/40'
                          : 'bg-white/[0.02] border-white/[0.08] hover:border-neutral-700 hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="text-[10px] font-mono text-neutral-400 uppercase font-bold mb-1">
                        Node 0{sIdx + 1} • {spec.label}
                      </div>
                      <div className="text-xs font-bold text-white font-sans truncate">
                        {spec.value}
                      </div>
                      <div className="mt-2 text-[10px] font-mono flex items-center justify-between text-neutral-400">
                        <span style={{ color: isSpecActive ? currentTeam.accentColor : undefined }}>
                          {isSpecActive ? '● Active Spec' : 'Click to inspect'}
                        </span>
                        <ChevronRight className="w-3 h-3" />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Interactive Telemetry Node Inspector */}
              {(() => {
                const activeSpec = currentTeam.specs[selectedSubsystemIndex] || currentTeam.specs[0];
                return (
                  <div className="p-5 rounded-2xl bg-[#0e111a] border border-neutral-800 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-neutral-800">
                      <div>
                        <div className="text-[10px] font-mono uppercase text-amber-400 font-bold">
                          Subsystem Architecture • Node 0{selectedSubsystemIndex + 1}
                        </div>
                        <h5 className="text-base font-bold text-white font-['Space_Grotesk'] mt-0.5">
                          {activeSpec.label}: <span style={{ color: currentTeam.accentColor }}>{activeSpec.value}</span>
                        </h5>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-lg bg-black/40 border border-neutral-800 font-mono text-[11px] text-neutral-300">
                          Ref: MSEC-{currentTeam.id.toUpperCase()}-SPEC-0{selectedSubsystemIndex + 1}
                        </span>
                      </div>
                    </div>

                    {/* Interactive Telemetry Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
                      <div className="p-3 rounded-xl bg-black/40 border border-neutral-800/80">
                        <span className="text-[10px] text-neutral-400 uppercase block">Yield Safety Factor</span>
                        <span className="text-base font-bold text-emerald-400 font-mono mt-0.5 block">2.14x</span>
                        <span className="text-[10px] text-neutral-500">Exceeds SAE B-3.2</span>
                      </div>

                      <div className="p-3 rounded-xl bg-black/40 border border-neutral-800/80">
                        <span className="text-[10px] text-neutral-400 uppercase block">FEA Convergence</span>
                        <span className="text-base font-bold text-cyan-400 font-mono mt-0.5 block">99.85%</span>
                        <span className="text-[10px] text-neutral-500">12.4M Elements</span>
                      </div>

                      <div className="p-3 rounded-xl bg-black/40 border border-neutral-800/80">
                        <span className="text-[10px] text-neutral-400 uppercase block">Durability Rating</span>
                        <span className="text-base font-bold text-amber-400 font-mono mt-0.5 block">50k Cycles</span>
                        <span className="text-[10px] text-neutral-500">Dynamic Bench Tested</span>
                      </div>

                      <div className="p-3 rounded-xl bg-black/40 border border-neutral-800/80">
                        <span className="text-[10px] text-neutral-400 uppercase block">Sign-off Authority</span>
                        <span className="text-xs font-bold text-white font-sans mt-0.5 block truncate">Dr. J. Thanikachalam</span>
                        <span className="text-[10px] text-emerald-400">Verified &amp; Approved</span>
                      </div>
                    </div>

                    {/* Simulated Stress / Dynamic Response SVG Waveform */}
                    <div className="p-4 rounded-xl bg-black/60 border border-neutral-800/80 space-y-2">
                      <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400">
                        <span>Dynamic Stress-Strain Response Simulation Curve</span>
                        <span className="text-emerald-400 font-bold">Optimal Elastic Zone</span>
                      </div>

                      <div className="h-16 w-full flex items-end">
                        <svg className="w-full h-full overflow-visible" viewBox="0 0 400 60" preserveAspectRatio="none">
                          <path
                            d="M 0,55 Q 50,52 100,38 T 200,20 T 300,12 T 400,8"
                            fill="none"
                            stroke={currentTeam.accentColor}
                            strokeWidth="2.5"
                          />
                          <path
                            d="M 0,55 Q 50,52 100,38 T 200,20 T 300,12 T 400,8 L 400,60 L 0,60 Z"
                            fill={`${currentTeam.accentColor}15`}
                          />
                          <circle cx="200" cy="20" r="4" fill="#ffffff" stroke={currentTeam.accentColor} strokeWidth="2" />
                          <circle cx="300" cy="12" r="4" fill="#ffffff" stroke={currentTeam.accentColor} strokeWidth="2" />
                        </svg>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

        {/* =====================================================================
            PART C: THAT TEAM'S MILESTONES & TIMELINE
            Chronological deadlines specific to the active division!
            ===================================================================== */}
        <div className="mt-6 pt-6 border-t border-white/10 relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 text-xs font-mono">
            <span className="uppercase font-bold tracking-wider text-white/80 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" style={{ color: currentTeam.accentColor }} />
              <span>Upcoming Milestones &amp; Critical Path • {currentTeam.name}</span>
            </span>
            <div className="flex items-center gap-3">
              <span className="text-white/40">{currentTeam.milestones.length} Critical Checkpoints</span>
              {onNavigateSection && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onNavigateSection('timeline');
                  }}
                  className="px-2.5 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 hover:text-amber-300 font-bold border border-amber-500/30 flex items-center gap-1 transition-all cursor-pointer text-[11px]"
                >
                  <span>Full Roadmap &amp; Timeline</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Interactive Stepper Pipeline */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {currentTeam.milestones.map((m, mIdx) => {
              const isSelected = selectedMilestoneIndex === mIdx;
              return (
                <div 
                  key={mIdx}
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedMilestoneIndex(isSelected ? null : mIdx);
                  }}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer relative overflow-hidden text-xs ${
                    isSelected
                      ? 'bg-[#121624] border-amber-500/60 shadow-xl ring-1 ring-amber-500/40'
                      : 'bg-[#0d0f17] border-neutral-800 hover:border-neutral-700 hover:bg-[#121522]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-white/10 text-neutral-300">
                      Checkpoint 0{mIdx + 1}
                    </span>
                    <span className="text-[11px] font-mono font-bold flex items-center gap-1" style={{ color: currentTeam.accentColor }}>
                      <Clock className="w-3 h-3" />
                      <span>{m.daysRemaining}</span>
                    </span>
                  </div>

                  <h5 className="font-bold text-white font-sans text-sm">{m.title}</h5>

                  <div className="flex items-center justify-between text-[11px] text-neutral-400 font-mono mt-2 pt-2 border-t border-neutral-800">
                    <span>Due: {m.date}</span>
                    <span className="text-emerald-400 font-semibold">{m.subsystem}</span>
                  </div>

                  {isSelected && (
                    <div className="mt-3 pt-2.5 border-t border-neutral-700/60 text-[11px] text-neutral-300 space-y-1.5 animate-fade-in font-sans">
                      <div className="text-[10px] font-mono uppercase text-amber-400 font-bold">Gate Criteria &amp; Action Item:</div>
                      <div>• Submit SolidWorks CAD assembly &amp; FEA documentation to Dr. J. Thanikachalam.</div>
                      <div>• Schedule Machine Bay 2 slot for precision tooling.</div>
                      <div className="text-[10px] text-emerald-400 font-mono pt-1">✓ Status: Ready for Captain &amp; Advisor Clearance</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Captain Data Ingestion Modal */}
      <CaptainDataEntryModal
        division={currentTeam}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSaved={(updated) => {
          setTeamsData(prev => ({ ...prev, [updated.id]: updated }));
        }}
      />

    </section>
  );
};
