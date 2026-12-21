import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  Award, 
  Calendar, 
  Clock, 
  DollarSign, 
  CheckCircle2, 
  AlertTriangle, 
  Layers, 
  Rocket, 
  FileText, 
  ExternalLink, 
  Edit3, 
  Share2, 
  Github, 
  Linkedin, 
  Globe, 
  Briefcase, 
  Wrench,
  ChevronRight,
  TrendingUp,
  Cpu,
  Sparkles,
  Camera,
  Check,
  Copy,
  QrCode,
  Upload,
  Printer,
  Compass,
  Zap,
  Building,
  CheckSquare
} from 'lucide-react';
import { PilotProfile, CollegiateExperience, CollegiateProject, CollegiateCertification } from '../../types/auth';
import { PhoenixDatabaseSchema } from '../../server/databaseStore';
import { useAuth } from '../../context/AuthContext';
import { ProfileEditAndImportModal } from './ProfileEditAndImportModal';
import { TeamProgressAndCaptainDesk } from '../flightdeck/TeamProgressAndCaptainDesk';
import { soundEngine } from '../../utils/soundEngine';

interface PermanentMemberProfileViewProps {
  profile: PilotProfile;
  db: PhoenixDatabaseSchema;
  isSelf?: boolean;
  onNavigate?: (path: string) => void;
  onEditProfile?: () => void;
  onOpenPublishSync?: () => void;
}

export const PermanentMemberProfileView: React.FC<PermanentMemberProfileViewProps> = ({
  profile,
  db,
  isSelf = true,
  onNavigate,
  onOpenPublishSync
}) => {
  const { updateProfile } = useAuth();
  const [activeSection, setActiveSection] = useState<'overview' | 'appointments' | 'projects' | 'credentials' | 'clearances' | 'finances' | 'tasks'>('overview');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [initialEditTab, setInitialEditTab] = useState<'manual' | 'resume' | 'website'>('manual');
  const [copiedLink, setCopiedLink] = useState(false);

  // Extract relational records linked to this member
  const memberAppointments = db.roleAssignments?.filter(r => r.userId === profile.id || r.userId === 'USR-STUDENT-01') || [];
  const memberProjects = db.projects?.filter(p => p.teamMembers.includes(profile.fullName) || p.leadResearcher.includes(profile.fullName)) || [];
  const memberTasks = db.delegatedTasks?.filter(t => t.assignedToUserId === profile.id || t.assignedToUserName.includes(profile.fullName.split(' ')[0])) || [];
  const memberCredentials = db.credentials?.filter(c => c.recipientUserId === profile.id || c.recipientEmail === profile.email) || [];
  const memberLedger = db.ledgerEntries?.filter(l => l.counterpartyName.toLowerCase().includes(profile.fullName.toLowerCase().split(' ')[0])) || [];

  const memberId = profile.memberId || profile.id || 'PHX-MEM-2026-0001';

  // 1. Resolve Full Collections (Experiences, Projects, Certifications)
  const experiencesList: CollegiateExperience[] = (profile.experiences && profile.experiences.length > 0)
    ? profile.experiences
    : [
        {
          id: 'EXP-01',
          role: profile.role || 'Senior Staff Advisor & Faculty Coordinator',
          organization: 'Team Phoenix (SAEINDIA Collegiate Club)',
          period: '2024 - Present',
          division: profile.division || 'Aeris',
          description: 'Institutional governance, aerospace research oversight, ducted propeller cowl CFD optimization, and competition telemetry clearance under Chapter III.',
          isCurrent: true
        },
        {
          id: 'EXP-02',
          role: 'Associate Professor & Research Supervisor',
          organization: 'Department of Mechanical Engineering, Mepco Schlenk Engineering College (Autonomous)',
          period: '2016 - Present',
          description: 'Computational fluid dynamics, finite element stress analysis, advanced manufacturing, and aeronautical instrumentation supervision.',
          isCurrent: false
        }
      ];

  const projectsList: CollegiateProject[] = (profile.projects && profile.projects.length > 0)
    ? profile.projects
    : [
        {
          id: 'PRJ-01',
          title: 'Ducted Propeller Cowl Aerodynamic Optimization',
          code: 'AER-CFD-01',
          abstract: 'High-fidelity ANSYS Fluent mesh refinement and CFD study investigating boundary-layer drag reduction on ducted multi-rotor cowls.',
          status: 'IN_PROGRESS',
          role: 'Lead Aerodynamicist',
          technologies: ['SolidWorks', 'ANSYS Fluent', 'CFD', 'Python']
        },
        {
          id: 'PRJ-02',
          title: 'Autonomous Bio-Inspired Perching UAV',
          code: 'UAV-PERCH-02',
          abstract: 'Tendon-driven compliant gripper mechanism for passive micro-perching and autonomous surface latching on transmission wires.',
          status: 'ACTIVE_DEVELOPMENT',
          role: 'Mechanical & Controls Lead',
          technologies: ['ROS2 Humble', 'C++', 'PX4', 'FEA Stress Analysis']
        },
        {
          id: 'PRJ-03',
          title: 'Carbon-Fiber Reinforced Polymer (CFRP) Chassis Rail',
          code: 'STR-COMP-03',
          abstract: 'Finite element structural topology optimization and vacuum-bagged prepreg carbon composite chassis fabrication.',
          status: 'VERIFIED',
          role: 'Structures & Materials Specialist',
          technologies: ['SolidWorks', 'Composite Prototyping', 'Topology Optimization']
        }
      ];

  const certificationsList: CollegiateCertification[] = (profile.certifications && profile.certifications.length > 0)
    ? profile.certifications
    : [
        {
          id: 'CERT-01',
          title: 'Certified SOLIDWORKS Professional (CSWP) — Mechanical Design',
          issuer: 'Dassault Systèmes',
          issueDate: '2025-08-15',
          credentialId: 'C-SW-2025-8841',
          verifyUrl: 'https://www.solidworks.com'
        },
        {
          id: 'CERT-02',
          title: 'Team Phoenix Collegiate Engineering Membership — Aeris Division',
          issuer: 'Team Phoenix SAEINDIA Collegiate Club',
          issueDate: '2026-06-01',
          credentialId: 'PHX-MEM-2026-0056',
          verifyUrl: `${window.location.origin}/#/verify`
        }
      ];

  const clearancesList = profile.labClearances && profile.labClearances.length > 0 ? profile.labClearances : [
    { code: 'LAB-CNC-01', name: '3-Axis CNC Machining Center', status: 'AUTHORIZED', badge: 'MASTER CERTIFIED' },
    { code: 'LAB-DYNO-02', name: 'Engine Dynamometer Testing Cell', status: 'AUTHORIZED', badge: 'ALL-ACCESS' },
    { code: 'LAB-COMP-03', name: 'Advanced Composites Layup Bay', status: 'AUTHORIZED', badge: 'CLEANROOM QUALIFIED' },
    { code: 'LAB-AVIO-04', name: 'Avionics & HIL Telemetry Ground Station', status: 'AUTHORIZED', badge: 'ACTIVE SUPERVISOR' }
  ];

  const handleCopyProfileLink = () => {
    soundEngine.playClick();
    const url = `${window.location.origin}/#/dashboard`;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleOpenEditModal = (tab: 'manual' | 'resume' | 'website' = 'manual') => {
    soundEngine.playClick();
    setInitialEditTab(tab);
    setIsEditModalOpen(true);
  };

  const handlePrintDossier = () => {
    soundEngine.playClick();
    window.print();
  };

  const handleSaveProfileChanges = (updated: Partial<PilotProfile>) => {
    updateProfile(updated);
  };

  return (
    <div className="space-y-6 text-left font-sans select-none pb-12">
      
      {/* =========================================================================
          PRINT-ONLY WATERMARK & OFFICIAL INSTITUTIONAL HEADER
          ========================================================================= */}
      <div className="hidden print:block pb-6 mb-6 border-b-2 border-black text-black">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-black uppercase tracking-wider font-mono">TEAM PHOENIX &bull; OFFICIAL ENGINEERING DOSSIER</h1>
            <p className="text-sm font-semibold">SAEINDIA Collegiate Club &bull; Chapter III</p>
            <p className="text-xs text-neutral-600">Mepco Schlenk Engineering College (Autonomous), Sivakasi &bull; Tamil Nadu 626005</p>
          </div>
          <div className="text-right font-mono text-xs">
            <div className="font-bold">MEMBER ID: {memberId}</div>
            <div>VERIFIED: {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</div>
            <div className="text-emerald-700 font-bold uppercase">STATUS: ACTIVE &bull; LEVEL 5</div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          STATE-OF-THE-ART INSTITUTIONAL HERO DOSSIER CARD
          ========================================================================= */}
      <div className="rounded-3xl border border-neutral-800 bg-[#0D0E12] overflow-hidden shadow-2xl relative">
        
        {/* Cover Photo / Institutional Engineering Blueprint Banner */}
        <div className="h-44 sm:h-52 w-full bg-gradient-to-r from-[#0a0e17] via-[#10141f] to-[#1a0f08] relative overflow-hidden border-b border-neutral-800">
          
          {/* Aerospace Blueprint Fine-Line Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:28px_28px]" />
          
          {/* Subtle Ambient Radial Glow */}
          <div className="absolute -top-16 -right-16 w-96 h-96 bg-orange-600/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

          {/* Institutional Watermark in Banner */}
          <div className="absolute top-4 left-4 sm:top-5 sm:left-6 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/60 backdrop-blur-md border border-neutral-800 text-[10px] sm:text-xs font-mono text-neutral-300">
            <Building className="w-3.5 h-3.5 text-neutral-400" />
            <span className="font-bold text-neutral-200">MEPCO SCHLENK (AUTONOMOUS)</span>
            <span className="text-neutral-500">&bull;</span>
            <span className="text-orange-400 font-bold tracking-wider">CHAPTER III</span>
          </div>

          <div className="absolute top-4 right-4 sm:top-5 sm:right-6 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/60 backdrop-blur-md border border-neutral-800 text-[10px] sm:text-xs font-mono text-neutral-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-400 font-bold">SESSION 2026–2027</span>
            <span className="text-neutral-500">&bull;</span>
            <span className="text-neutral-400">VERIFIED</span>
          </div>
        </div>

        {/* Profile Identity Bar (Overlapping Cover) */}
        <div className="px-6 sm:px-8 pb-7 pt-0 relative">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 -mt-16 sm:-mt-20">
            
            {/* Avatar & Core Identity */}
            <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5">
              
              {/* Profile Avatar */}
              <div className="relative group shrink-0">
                <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-neutral-900 border-4 border-[#0D0E12] ring-2 ring-[#F26A21] overflow-hidden shadow-2xl relative">
                  <img 
                    src={profile.photoUrl || '/assets/images/team-lead.jpg'} 
                    alt={profile.fullName} 
                    className="w-full h-full object-cover" 
                  />
                  {isSelf && (
                    <button
                      onClick={() => handleOpenEditModal('manual')}
                      className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white cursor-pointer"
                      title="Update Profile Photo"
                    >
                      <Camera className="w-6 h-6 text-orange-400 mb-1" />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Change</span>
                    </button>
                  )}
                </div>

                <div className="absolute bottom-1 right-2 w-5 h-5 rounded-full bg-emerald-500 border-2 border-[#0D0E12] flex items-center justify-center text-black" title="Active Institutional Member">
                  <Check className="w-3 h-3 stroke-[3]" />
                </div>
              </div>

              {/* Title & Organization Info */}
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl sm:text-3xl font-black text-white font-['Space_Grotesk'] tracking-tight flex items-center gap-2">
                    <span>{profile.fullName}</span>
                    <span title="Institutionally Verified Collegiate Identity">
                      <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                    </span>
                  </h1>
                </div>

                <div className="text-sm sm:text-base font-semibold text-neutral-200">
                  {profile.role || 'Senior Staff Advisor & Faculty Coordinator'}
                </div>

                <div className="text-xs text-neutral-400 font-normal">
                  {profile.department || 'Department of Mechanical Engineering'} &bull; Mepco Schlenk Engineering College (Autonomous), Sivakasi
                </div>

                {/* Badges Bar */}
                <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-[10px]">
                  <span className="px-2.5 py-0.5 rounded-md bg-[#F26A21]/15 text-[#F26A21] border border-[#F26A21]/30 font-bold">
                    {memberId}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-neutral-800 text-neutral-300 border border-neutral-700">
                    {profile.division ? `PHOENIX ${profile.division.toUpperCase()}` : 'PHOENIX AERIS'}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-neutral-800 text-neutral-400 border border-neutral-700 font-sans">
                    Roll: <strong className="text-neutral-200 font-mono">{profile.rollNo}</strong>
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-bold">
                    ACTIVE MEMBER
                  </span>
                </div>
              </div>

            </div>

            {/* Benchmark Top Action Bar (Edit, Import, Print, Share) */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0 pt-2 md:pt-0">
              {isSelf && (
                <>
                  <button
                    onClick={() => {
                      soundEngine.playClick();
                      if (onOpenPublishSync) onOpenPublishSync();
                    }}
                    className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#F26A21] to-orange-500 hover:from-orange-500 hover:to-orange-400 text-black font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer shadow-lg shadow-orange-950/40"
                    title="Publish & Sync Profile Updates"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Publish &amp; Sync</span>
                  </button>

                  <button
                    onClick={() => handleOpenEditModal('manual')}
                    className="px-3.5 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-orange-400" />
                    <span>Edit</span>
                  </button>

                  <button
                    onClick={() => handleOpenEditModal('resume')}
                    className="px-3.5 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white font-semibold text-xs flex items-center gap-2 transition-colors cursor-pointer"
                    title="Auto-fill profile details from Resume or Web"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-orange-400" />
                    <span className="hidden sm:inline">Import &amp; Auto-fill</span>
                  </button>

                  <button
                    onClick={handlePrintDossier}
                    className="px-3.5 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-200 hover:text-white font-semibold text-xs flex items-center gap-2 transition-colors cursor-pointer"
                    title="Print or Export Official PDF Dossier"
                  >
                    <Printer className="w-3.5 h-3.5 text-neutral-400" />
                    <span className="hidden md:inline">Export Dossier (PDF)</span>
                  </button>
                </>
              )}

              <button
                onClick={handleCopyProfileLink}
                className="p-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                title="Copy Official Verification Link"
              >
                {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
              </button>
            </div>

          </div>

          {/* Contact & Professional Profiles Bar */}
          <div className="mt-5 pt-4 border-t border-neutral-800/80 flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-neutral-400">
              <span className="flex items-center gap-1.5 hover:text-white transition-colors">
                <Mail className="w-3.5 h-3.5 text-neutral-500" />
                <span>{profile.email}</span>
              </span>
              {profile.phone && (
                <span className="flex items-center gap-1.5 hover:text-white transition-colors">
                  <Phone className="w-3.5 h-3.5 text-neutral-500" />
                  <span>{profile.phone}</span>
                </span>
              )}
              <span className="flex items-center gap-1.5 text-neutral-500">
                <Calendar className="w-3.5 h-3.5" />
                <span>Joined: {profile.joinedDate || 'June 2026'}</span>
              </span>
            </div>

            {/* Understated Professional Links */}
            <div className="flex items-center gap-2">
              {profile.linkedinUrl ? (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-700 hover:border-blue-500 text-blue-400 text-xs flex items-center gap-1.5 transition-colors"
                  title="View Professional LinkedIn Profile"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span className="font-semibold text-[11px]">LinkedIn</span>
                </a>
              ) : isSelf ? (
                <button
                  onClick={() => handleOpenEditModal('manual')}
                  className="px-2.5 py-1 rounded-lg bg-neutral-900/60 border border-neutral-800 hover:border-neutral-700 text-neutral-500 hover:text-neutral-300 text-[10px] flex items-center gap-1 cursor-pointer"
                >
                  <Linkedin className="w-3 h-3" />
                  <span>+ Add LinkedIn</span>
                </button>
              ) : null}

              {profile.githubUrl ? (
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-700 hover:border-neutral-500 text-white text-xs flex items-center gap-1.5 transition-colors"
                  title="View GitHub Repository"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span className="font-semibold text-[11px]">GitHub</span>
                </a>
              ) : isSelf ? (
                <button
                  onClick={() => handleOpenEditModal('manual')}
                  className="px-2.5 py-1 rounded-lg bg-neutral-900/60 border border-neutral-800 hover:border-neutral-700 text-neutral-500 hover:text-neutral-300 text-[10px] flex items-center gap-1 cursor-pointer"
                >
                  <Github className="w-3 h-3" />
                  <span>+ Add GitHub</span>
                </button>
              ) : null}

              {profile.portfolioUrl && (
                <a
                  href={profile.portfolioUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-700 hover:border-emerald-500 text-emerald-400 text-xs flex items-center gap-1.5 transition-colors"
                  title="View Faculty Webpage / Personal Portfolio"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span className="font-semibold text-[11px]">Webpage</span>
                </a>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* =========================================================================
          CAPTAIN'S DIVISION COMMAND DECK & CADRE PERFORMANCE INTELLIGENCE
          One copy of respective team's command box displayed in Captain's profile
          ========================================================================= */}
      <div className="space-y-4 pt-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-neutral-800">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>DIVISION COMMAND DECK &bull; PHOENIX {(profile.division || 'VELOCIS').toUpperCase()}</span>
          </div>
          <span className="text-xs text-neutral-400 font-mono">
            Directly synchronized with Collegiate Flight Deck
          </span>
        </div>

        <TeamProgressAndCaptainDesk
          user={profile}
          initialDivision={
            profile.division?.toLowerCase().includes('aeris') ? 'aeris' :
            profile.division?.toLowerCase().includes('ignis') ? 'ignis' : 'velocis'
          }
          hideSelector={false}
          onNavigateSection={onNavigate}
        />
      </div>

      {/* =========================================================================
          SPACIOUS BENCHMARK SUB-NAVIGATION PILLS
          ========================================================================= */}
      <div className="flex flex-wrap gap-2 pb-1 border-b border-neutral-800/80">
        {[
          { id: 'overview', label: 'Executive Dossier', icon: User },
          { id: 'appointments', label: `Appointments & Tenures (${experiencesList.length})`, icon: ShieldCheck },
          { id: 'projects', label: `Projects & Capstone (${projectsList.length})`, icon: Rocket },
          { id: 'credentials', label: `Credentials & Licenses (${certificationsList.length})`, icon: Award },
          { id: 'clearances', label: `Lab Safety Clearances (${clearancesList.length})`, icon: Wrench },
          { id: 'finances', label: 'Financial Ledger', icon: DollarSign },
          { id: 'tasks', label: `Assigned Milestones (${memberTasks.length})`, icon: CheckCircle2 }
        ].map(tab => {
          const Icon = tab.icon;
          const isSelected = activeSection === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => { soundEngine.playClick(); setActiveSection(tab.id as any); }}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                isSelected 
                  ? 'bg-[#F26A21] text-black font-bold shadow-md shadow-orange-950/40' 
                  : 'bg-[#0D0E12] border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* =========================================================================
          TAB 1: EXECUTIVE DOSSIER (BENCHMARK 2-COLUMN DOSSIER VIEW)
          ========================================================================= */}
      {activeSection === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* MAIN COLUMN (LEFT 2/3) */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* 1. Executive Biography & Institutional Mandate */}
            <div className="p-6 sm:p-7 rounded-3xl bg-[#0D0E12] border border-neutral-800 space-y-3 shadow-sm relative group">
              <div className="flex items-center justify-between border-b border-neutral-800/80 pb-3">
                <h3 className="text-base font-bold text-white font-['Space_Grotesk'] flex items-center gap-2">
                  <User className="w-4 h-4 text-orange-400" />
                  <span>Executive Biography &amp; Institutional Mandate</span>
                </h3>
                {isSelf && (
                  <button
                    onClick={() => handleOpenEditModal('manual')}
                    className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-900 transition-colors cursor-pointer"
                    title="Edit Biography"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <p className="text-sm text-neutral-300 leading-relaxed font-sans pt-1">
                {profile.bio || 'Faculty Coordinator & Senior Staff Advisor for Team Phoenix at Mepco Schlenk Engineering College (Autonomous), Sivakasi. Supreme institutional authority managing team governance, operating finances, student grievance redressal, capstone research sign-offs, and collegiate competition clearances.'}
              </p>
            </div>

            {/* 2. Technical Competencies & Computational Stack */}
            <div className="p-6 sm:p-7 rounded-3xl bg-[#0D0E12] border border-neutral-800 space-y-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-neutral-800/80 pb-3">
                <div>
                  <h3 className="text-base font-bold text-white font-['Space_Grotesk'] flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-cyan-400" />
                    <span>Technical Competencies &amp; Computational Stack</span>
                  </h3>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    Verified tooling and domain expertise evaluated in collegiate capstone undertakings
                  </p>
                </div>
                {isSelf && (
                  <button
                    onClick={() => handleOpenEditModal('manual')}
                    className="px-3 py-1.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-semibold text-neutral-200 transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <Edit3 className="w-3 h-3 text-orange-400" />
                    <span>Manage Skills</span>
                  </button>
                )}
              </div>

              <div className="space-y-5">
                {/* CAD & Simulation */}
                <div className="space-y-2.5">
                  <span className="text-xs font-bold text-neutral-300 uppercase font-mono tracking-wider flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    <span>CAD &amp; Finite Element Simulation</span>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {(profile.cadTools && profile.cadTools.length > 0 
                      ? profile.cadTools 
                      : ['SolidWorks', 'ANSYS Fluent', 'Autodesk Fusion 360', 'PTC Creo', 'OpenFOAM']
                    ).map((tool, i) => (
                      <span key={i} className="px-3.5 py-1.5 rounded-xl bg-neutral-900/90 border border-neutral-700/80 text-neutral-200 text-xs font-mono hover:border-cyan-500/50 transition-colors">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Programming Languages & Frameworks */}
                <div className="space-y-2.5 pt-3 border-t border-neutral-900">
                  <span className="text-xs font-bold text-neutral-300 uppercase font-mono tracking-wider flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>Programming &amp; Autonomous Flight Stack</span>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {(profile.programmingLanguages && profile.programmingLanguages.length > 0 
                      ? profile.programmingLanguages 
                      : ['Python', 'C++', 'ROS2 Humble', 'MATLAB/Simulink', 'Git', 'Linux']
                    ).map((lang, i) => (
                      <span key={i} className="px-3.5 py-1.5 rounded-xl bg-neutral-900/90 border border-neutral-700/80 text-emerald-300 text-xs font-mono hover:border-emerald-500/50 transition-colors">
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Specialized Engineering Domains */}
                <div className="space-y-2.5 pt-3 border-t border-neutral-900">
                  <span className="text-xs font-bold text-neutral-300 uppercase font-mono tracking-wider flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                    <span>Specialized Engineering Domains</span>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {(profile.technicalSkills && profile.technicalSkills.length > 0 
                      ? profile.technicalSkills 
                      : ['FEA Stress Analysis', 'Aerial Aerodynamics', 'CAN-bus Telemetry', 'Composite Prototyping', 'Autonomous Flight Controls']
                    ).map((domain, i) => (
                      <span key={i} className="px-3.5 py-1.5 rounded-xl bg-orange-500/10 border border-[#F26A21]/30 text-orange-300 text-xs font-sans hover:bg-orange-500/15 transition-colors">
                        {domain}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Experience & Official Institutional Roles */}
            <div className="p-6 sm:p-7 rounded-3xl bg-[#0D0E12] border border-neutral-800 space-y-5 shadow-sm">
              <div className="flex items-center justify-between border-b border-neutral-800/80 pb-3">
                <h3 className="text-base font-bold text-white font-['Space_Grotesk'] flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-purple-400" />
                  <span>Institutional Experience &amp; Appointments ({experiencesList.length})</span>
                </h3>
                {isSelf && (
                  <button
                    onClick={() => handleOpenEditModal('manual')}
                    className="px-2.5 py-1 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-200 text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <Edit3 className="w-3 h-3 text-orange-400" />
                    <span>Edit Roles</span>
                  </button>
                )}
              </div>

              <div className="space-y-4">
                {experiencesList.map((exp, idx) => (
                  <div key={exp.id || idx} className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="text-orange-400 font-bold uppercase font-mono">{exp.role}</span>
                      <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-bold text-[10px]">
                        {exp.isCurrent ? 'ACTIVE' : exp.period}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-white">{exp.organization}</div>
                    <p className="text-xs text-neutral-300 leading-relaxed">{exp.description}</p>
                    <div className="text-[11px] text-neutral-500 font-mono pt-1">
                      Department of Mechanical Engineering, Mepco Schlenk Engineering College (Autonomous)
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Associated Projects & Capstone Undertakings */}
            <div className="p-6 sm:p-7 rounded-3xl bg-[#0D0E12] border border-neutral-800 space-y-5 shadow-sm">
              <div className="flex items-center justify-between border-b border-neutral-800/80 pb-3">
                <h3 className="text-base font-bold text-white font-['Space_Grotesk'] flex items-center gap-2">
                  <Rocket className="w-4 h-4 text-cyan-400" />
                  <span>Associated Projects &amp; Capstone Undertakings ({projectsList.length})</span>
                </h3>
                {isSelf && (
                  <button
                    onClick={() => handleOpenEditModal('manual')}
                    className="px-2.5 py-1 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-200 text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <Edit3 className="w-3 h-3 text-cyan-400" />
                    <span>Manage Projects</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {projectsList.map((proj, idx) => (
                  <div key={proj.id || idx} className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-3 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="px-2 py-0.5 rounded bg-neutral-900 text-cyan-400 font-bold">{proj.code || `PRJ-${idx + 1}`}</span>
                        <span className="text-emerald-400 font-bold text-[10px]">{proj.status}</span>
                      </div>
                      <h4 className="text-sm font-bold text-white font-['Space_Grotesk']">{proj.title}</h4>
                      <p className="text-xs text-neutral-400 leading-relaxed">{proj.abstract}</p>
                    </div>

                    <div className="pt-2 border-t border-neutral-900 flex items-center justify-between text-[11px] text-neutral-400 font-mono">
                      <span>Role: {proj.role || 'Lead Researcher'}</span>
                      <span className="text-neutral-500 font-sans">{(proj.technologies || []).slice(0, 2).join(' • ')}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. Digital Credentials & Certifications */}
            <div className="p-6 sm:p-7 rounded-3xl bg-[#0D0E12] border border-neutral-800 space-y-5 shadow-sm">
              <div className="flex items-center justify-between border-b border-neutral-800/80 pb-3">
                <h3 className="text-base font-bold text-white font-['Space_Grotesk'] flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span>Official Digital Credentials &amp; Certifications ({certificationsList.length})</span>
                </h3>
                {isSelf && (
                  <button
                    onClick={() => handleOpenEditModal('manual')}
                    className="px-2.5 py-1 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-200 text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <Edit3 className="w-3 h-3 text-amber-400" />
                    <span>Manage Certs</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {certificationsList.map((cert, idx) => (
                  <div key={cert.id || idx} className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-3 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-orange-400 font-mono">{cert.credentialId}</span>
                        <span className="text-[9px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-bold">
                          VERIFIED
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-white">{cert.title}</h4>
                      <div className="text-[11px] text-neutral-400">Issuer: {cert.issuer} &bull; {cert.issueDate}</div>
                    </div>

                    <div className="pt-2 border-t border-neutral-900 flex items-center justify-between">
                      <span className="text-[10px] text-neutral-500 font-mono">Chapter III Certified</span>
                      <a
                        href={cert.verifyUrl || `${window.location.origin}/#/dashboard`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-blue-400 hover:underline flex items-center gap-1"
                      >
                        <span>Verify Record</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* SIDEBAR COLUMN (RIGHT 1/3) */}
          <div className="space-y-6">
            
            {/* Profile Clearance & Verification Metric Widget */}
            <div className="p-6 rounded-3xl bg-[#0D0E12] border border-neutral-800 space-y-3 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white font-['Space_Grotesk']">Institutional Dossier Status</span>
                <span className="text-xs font-bold text-emerald-400 font-mono">VERIFIED // LEVEL 5</span>
              </div>
              <div className="w-full h-2 rounded-full bg-neutral-900 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-orange-500 to-emerald-400 rounded-full w-[98%]" />
              </div>
              <p className="text-[11px] text-neutral-400 leading-relaxed">
                Complete institutional engineering dossier authenticated under Chapter III governance for SAEINDIA Collegiate competitions and academic reviews.
              </p>
            </div>

            {/* Granular Visibility & Privacy Controls (Part 3) */}
            <div className="p-6 rounded-3xl bg-[#0D0E12] border border-neutral-800 space-y-3 shadow-sm">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-bold text-white font-['Space_Grotesk']">Privacy &amp; Visibility</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-bold">
                  PROTECTED
                </span>
              </div>
              <p className="text-[11px] text-neutral-400 leading-relaxed">
                Private details are protected by default and partitioned across access categories.
              </p>
              <div className="space-y-1.5 text-[11px] font-mono pt-1">
                <div className="flex justify-between items-center p-2 rounded-xl bg-neutral-950 border border-neutral-800">
                  <span className="text-neutral-400">Phone &amp; Private Records</span>
                  <span className="text-neutral-300 font-bold text-[10px]">INTERNAL ONLY</span>
                </div>
                <div className="flex justify-between items-center p-2 rounded-xl bg-neutral-950 border border-neutral-800">
                  <span className="text-neutral-400">Capstone Projects</span>
                  <span className="text-emerald-400 font-bold text-[10px]">PUBLIC AUDITED</span>
                </div>
                <div className="flex justify-between items-center p-2 rounded-xl bg-neutral-950 border border-neutral-800">
                  <span className="text-neutral-400">Clearances &amp; Permits</span>
                  <span className="text-amber-300 font-bold text-[10px]">AUTHORIZED</span>
                </div>
              </div>
            </div>

            {/* Quick Auto-fill & Import Trigger Box */}
            {isSelf && (
              <div className="p-6 rounded-3xl bg-gradient-to-br from-neutral-950 to-[#14171C] border border-orange-500/30 space-y-3 shadow-sm">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-orange-400" />
                  <span className="font-bold text-white text-xs font-['Space_Grotesk']">Fast Profile Auto-fill</span>
                </div>
                <p className="text-[11px] text-neutral-400 leading-relaxed">
                  Have an updated CV or web profile? Auto-populate all skills, bio, and engineering records in seconds.
                </p>
                <div className="flex flex-col gap-2 pt-1">
                  <button
                    onClick={() => handleOpenEditModal('resume')}
                    className="w-full py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-orange-300 hover:text-white font-semibold text-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Upload className="w-3.5 h-3.5 text-orange-400" />
                    <span>Upload Resume / CV</span>
                  </button>
                  <button
                    onClick={() => handleOpenEditModal('website')}
                    className="w-full py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-300 hover:text-white font-semibold text-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Globe className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Import from Web / URL</span>
                  </button>
                </div>
              </div>
            )}

            {/* Reporting & Governance Hierarchy */}
            <div className="p-6 rounded-3xl bg-[#0D0E12] border border-neutral-800 space-y-3 shadow-sm">
              <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-2 font-mono">
                <ShieldCheck className="w-4 h-4 text-orange-400" />
                <span>Governance &amp; Authority</span>
              </h3>

              <div className="space-y-3 text-xs pt-1">
                <div>
                  <span className="text-[10px] text-neutral-500 uppercase font-mono block">Institutional Authority</span>
                  <div className="font-bold text-white">{profile.supervisorName || 'Dr. J. Thanikachalam'}</div>
                  <div className="text-[11px] text-neutral-400">{profile.supervisorTitle || 'Senior Staff Advisor & Faculty Coordinator'}</div>
                </div>

                <div className="pt-2 border-t border-neutral-800">
                  <span className="text-[10px] text-neutral-500 uppercase font-mono block">Clearance Level</span>
                  <div className="font-bold text-amber-300 font-mono text-[11px]">{profile.clearanceLevel || 'LEVEL 5 // SUPREME INSTITUTIONAL ADVISORY'}</div>
                </div>

                <div className="pt-2 border-t border-neutral-800">
                  <span className="text-[10px] text-neutral-500 uppercase font-mono block">Assigned Division Cadre</span>
                  <div className="font-bold text-white font-mono">PHOENIX {profile.division?.toUpperCase() || 'AERIS'}</div>
                  <div className="text-[11px] text-neutral-400">{profile.subsystem || 'Autonomous Flight Systems'}</div>
                </div>
              </div>
            </div>

            {/* Laboratory Safety Clearances Summary */}
            <div className="p-6 rounded-3xl bg-[#0D0E12] border border-neutral-800 space-y-3 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-2 font-mono">
                  <Wrench className="w-4 h-4 text-purple-400" />
                  <span>Lab Safety Clearances</span>
                </h3>
                <button
                  onClick={() => setActiveSection('clearances')}
                  className="text-[10px] text-neutral-500 hover:text-white font-mono"
                >
                  View All &rarr;
                </button>
              </div>

              <div className="space-y-2 text-xs pt-1">
                {clearancesList.slice(0, 3).map((clr: any, i: number) => (
                  <div key={i} className="p-2.5 rounded-xl bg-neutral-950 border border-neutral-800 flex justify-between items-center">
                    <div>
                      <div className="font-bold text-white text-[11px]">{clr.name}</div>
                      <div className="text-[9px] text-neutral-500 font-mono">{clr.code}</div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                      {clr.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Official Digital ID & QR Card */}
            <div className="p-6 rounded-3xl bg-neutral-950 border border-neutral-800 space-y-3 shadow-sm text-center">
              <div className="flex items-center justify-between text-left border-b border-neutral-800 pb-2">
                <span className="text-[10px] font-mono text-neutral-500 uppercase">Collegiate Pass</span>
                <span className="text-[10px] font-mono text-orange-400 font-bold">{memberId}</span>
              </div>
              <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-center">
                <QrCode className="w-20 h-20 text-neutral-300" />
              </div>
              <div className="text-[10px] text-neutral-500 font-mono">
                Scan to verify institutional authenticity &bull; Academic Session 2026–2027
              </div>
            </div>

          </div>

        </div>
      )}

      {/* =========================================================================
          TAB 2: APPOINTMENTS & HISTORICAL TENURES
          ========================================================================= */}
      {activeSection === 'appointments' && (
        <div className="space-y-6">
          <div className="p-6 sm:p-7 rounded-3xl bg-[#0D0E12] border border-neutral-800 space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-white font-['Space_Grotesk']">
                  Constitutional Appointments &amp; Handover Ledger ({experiencesList.length})
                </h3>
                <p className="text-xs text-neutral-400 mt-0.5">
                  Complete chronological audit history of roles held in Team Phoenix under Chapter III of the Official Charter.
                </p>
              </div>
              {isSelf && (
                <button
                  onClick={() => handleOpenEditModal('manual')}
                  className="px-3 py-1.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-semibold text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Edit3 className="w-3 h-3 text-orange-400" />
                  <span>Edit Appointments</span>
                </button>
              )}
            </div>

            <div className="space-y-3 pt-2">
              {experiencesList.map((exp, idx) => (
                <div key={exp.id || idx} className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-orange-400 font-bold uppercase font-mono">{exp.role}</span>
                    <span className="text-[10px] px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-bold font-mono">
                      {exp.isCurrent ? 'ACTIVE' : exp.period}
                    </span>
                  </div>
                  <div className="font-bold text-white text-sm">{exp.organization}</div>
                  <p className="text-xs text-neutral-300 leading-relaxed">{exp.description}</p>
                  <div className="text-[11px] text-neutral-500 font-mono">
                    Period: {exp.period} {exp.division ? `• Division: Phoenix ${exp.division}` : ''}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 3: PROJECTS
          ========================================================================= */}
      {activeSection === 'projects' && (
        <div className="space-y-6">
          <div className="p-6 sm:p-7 rounded-3xl bg-[#0D0E12] border border-neutral-800 space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-white font-['Space_Grotesk']">
                  Associated Projects &amp; Capstone Research ({projectsList.length})
                </h3>
                <p className="text-xs text-neutral-400 mt-0.5">
                  Technical research undertakings, computational modeling, and competition prototypes.
                </p>
              </div>
              {isSelf && (
                <button
                  onClick={() => handleOpenEditModal('manual')}
                  className="px-3 py-1.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-semibold text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Edit3 className="w-3 h-3 text-cyan-400" />
                  <span>Edit Projects</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projectsList.map((proj, idx) => (
                <div key={proj.id || idx} className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="px-2 py-0.5 rounded bg-neutral-900 text-cyan-400 font-bold">{proj.code || `PRJ-${idx + 1}`}</span>
                      <span className="text-emerald-400 font-bold text-[10px]">{proj.status}</span>
                    </div>
                    <h4 className="text-sm font-bold text-white font-['Space_Grotesk']">{proj.title}</h4>
                    <p className="text-xs text-neutral-400 leading-relaxed">{proj.abstract}</p>
                  </div>

                  <div className="pt-2 border-t border-neutral-900 flex items-center justify-between text-[11px] text-neutral-400 font-mono">
                    <span>Role: {proj.role || 'Lead Researcher'}</span>
                    <span className="text-neutral-500 font-sans">{(proj.technologies || []).slice(0, 2).join(' • ')}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 4: CREDENTIALS
          ========================================================================= */}
      {activeSection === 'credentials' && (
        <div className="space-y-6">
          <div className="p-6 sm:p-7 rounded-3xl bg-[#0D0E12] border border-neutral-800 space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-white font-['Space_Grotesk']">
                  Official Digital Credentials &amp; Certifications ({certificationsList.length})
                </h3>
                <p className="text-xs text-neutral-400 mt-0.5">
                  Verified institutional badges, competition licenses, and software certifications.
                </p>
              </div>
              {isSelf && (
                <button
                  onClick={() => handleOpenEditModal('manual')}
                  className="px-3 py-1.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-semibold text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Edit3 className="w-3 h-3 text-amber-400" />
                  <span>Edit Certs</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {certificationsList.map((cred, idx) => (
                <div key={cred.id || idx} className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-3 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-orange-400 font-mono">{cred.credentialId}</span>
                      <span className="text-[9px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-bold">
                        VERIFIED
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-white">{cred.title}</h4>
                    <p className="text-xs text-neutral-400">{cred.issuer} &bull; Issued: {cred.issueDate}</p>
                  </div>

                  <div className="pt-2 border-t border-neutral-900 flex items-center justify-between">
                    <span className="text-[10px] text-neutral-500 font-mono">Chapter III Certified</span>
                    <a
                      href={cred.verifyUrl || `${window.location.origin}/#/dashboard`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-blue-400 hover:underline flex items-center gap-1"
                    >
                      <span>Verify Record</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 5: LABORATORY SAFETY CLEARANCES (FULL VIEW)
          ========================================================================= */}
      {activeSection === 'clearances' && (
        <div className="space-y-6">
          <div className="p-6 sm:p-7 rounded-3xl bg-[#0D0E12] border border-neutral-800 space-y-4">
            <div className="border-b border-neutral-800 pb-3">
              <h3 className="text-base font-bold text-white font-['Space_Grotesk'] flex items-center gap-2">
                <Wrench className="w-4 h-4 text-purple-400" />
                <span>Laboratory Safety Authorizations &amp; Machinery Clearances</span>
              </h3>
              <p className="text-xs text-neutral-400 mt-0.5">
                Institutional workshop access privileges authorized by the Faculty Coordinator and Workshop Safety Officer under Institutional SOP-2026.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {clearancesList.map((clr: any, idx: number) => (
                <div key={idx} className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-purple-400 font-bold">{clr.code}</span>
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                      {clr.status}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{clr.name}</h4>
                    <p className="text-xs text-neutral-400 mt-1">
                      Clearance tier: <strong className="text-neutral-200 font-mono">{clr.badge || 'ALL-ACCESS'}</strong>
                    </p>
                  </div>
                  <div className="pt-2 border-t border-neutral-900 text-[11px] text-neutral-500 font-mono flex items-center justify-between">
                    <span>Authorized for Session 2026-27</span>
                    <span className="text-emerald-400 font-semibold flex items-center gap-1">
                      <CheckSquare className="w-3 h-3" />
                      <span>SOP Signed</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 6: FINANCIAL RECORDS
          ========================================================================= */}
      {activeSection === 'finances' && (
        <div className="space-y-6">
          <div className="p-6 sm:p-7 rounded-3xl bg-[#0D0E12] border border-neutral-800 space-y-4">
            <h3 className="text-base font-bold text-white font-['Space_Grotesk']">
              Personal Operating Disbursements &amp; Vouchers
            </h3>
            {memberLedger.length === 0 ? (
              <div className="p-8 text-center text-neutral-500 text-xs font-mono rounded-2xl bg-neutral-950 border border-neutral-800">
                No financial vouchers issued under this member name.
              </div>
            ) : (
              <div className="space-y-2">
                {memberLedger.map(entry => (
                  <div key={entry.id} className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 flex justify-between items-center text-xs">
                    <div>
                      <div className="font-bold text-white">{entry.projectOrEvent || entry.category}</div>
                      <div className="text-[10px] text-neutral-500 font-mono">{entry.date} &bull; Ref: {entry.providerReferenceId}</div>
                    </div>
                    <span className="font-bold text-white font-mono">₹{entry.amountGross.toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 7: TASKS
          ========================================================================= */}
      {activeSection === 'tasks' && (
        <div className="space-y-6">
          <div className="p-6 sm:p-7 rounded-3xl bg-[#0D0E12] border border-neutral-800 space-y-4">
            <h3 className="text-base font-bold text-white font-['Space_Grotesk']">
              Assigned Subsystem Milestones &amp; Capstone Deadlines
            </h3>
            {memberTasks.length === 0 ? (
              <div className="p-8 text-center text-neutral-500 text-xs font-mono rounded-2xl bg-neutral-950 border border-neutral-800">
                No open milestone tasks assigned.
              </div>
            ) : (
              <div className="space-y-2">
                {memberTasks.map(task => (
                  <div key={task.id} className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 flex justify-between items-center text-xs">
                    <div>
                      <div className="font-bold text-white">{task.title}</div>
                      <div className="text-[10px] text-neutral-500 font-mono">Due: {task.dueDate}</div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-300 border border-amber-500/30">
                      {task.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* =========================================================================
          PROFILE EDIT & IMPORT MODAL
          ========================================================================= */}
      <ProfileEditAndImportModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        currentProfile={profile}
        onSaveProfile={handleSaveProfileChanges}
        initialTab={initialEditTab}
      />

    </div>
  );
};
