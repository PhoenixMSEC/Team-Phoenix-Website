import React, { useState, useEffect, useRef } from 'react';
import { 
  User, 
  ShieldCheck, 
  Award, 
  Cpu, 
  Compass, 
  Activity, 
  Clock, 
  Edit3, 
  Download, 
  LogOut, 
  CheckCircle2, 
  Sparkles, 
  ChevronRight, 
  ArrowUpRight, 
  Calendar, 
  Wrench, 
  Radio, 
  Upload, 
  Phone, 
  Mail, 
  Layers, 
  FileText,
  Key,
  X,
  UserCheck,
  DollarSign,
  AlertTriangle,
  Send,
  Building,
  Check,
  RefreshCw,
  FolderGit2,
  BookOpen,
  Trash2,
  UserMinus,
  CheckSquare,
  XSquare,
  HelpCircle,
  FileCheck,
  TrendingUp,
  Gauge,
  Sliders,
  Flame,
  MessageSquare,
  ShieldAlert
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { soundEngine } from '../utils/soundEngine';
import { EngineeringDivision } from '../types/auth';
import { OFFICE_BEARER_ROLES, OfficeBearerRoleId } from '../data/officeBearersData';
import { 
  loadPersistentDatabase, 
  savePersistentDatabase, 
  updateVoucherInDb, 
  resolveGrievanceInDb, 
  toggleLabPermitInDb, 
  updateProjectGatewayInDb,
  getErpEnvironmentMode,
  setErpEnvironmentMode,
  ErpEnvironmentMode,
  resetDatabaseToDemoSandbox,
  PhoenixDatabaseSchema 
} from '../server/databaseStore';

// Role-Specific Consoles
import { OfficeBearerAdminSuite } from '../components/dashboard/OfficeBearerAdminSuite';
import { ExecutiveCouncilConsole } from '../components/dashboard/ExecutiveCouncilConsole';
import { SecretariatConsole } from '../components/dashboard/SecretariatConsole';
import { FinanceTreasuryConsole } from '../components/dashboard/FinanceTreasuryConsole';
import { OperationsResourcesConsole } from '../components/dashboard/OperationsResourcesConsole';
import { MembershipHumanCapitalConsole } from '../components/dashboard/MembershipHumanCapitalConsole';
import { PublicityExternalConsole } from '../components/dashboard/PublicityExternalConsole';
import { ProgramReceptionConsole } from '../components/dashboard/ProgramReceptionConsole';
import { TechnicalAffairsConsole } from '../components/dashboard/TechnicalAffairsConsole';
import { CadetMemberConsole } from '../components/dashboard/CadetMemberConsole';
import { ExternalPartnerConsole } from '../components/dashboard/ExternalPartnerConsole';
import { HierarchyDelegationSuite } from '../components/dashboard/HierarchyDelegationSuite';
import { PhoenixConnectSuite } from '../components/connect/PhoenixConnectSuite';
import { ExecutiveFacultyLandingPage } from '../components/dashboard/ExecutiveFacultyLandingPage';
import { MemberChroniclesSection } from '../components/media/MemberChroniclesSection';
import { Zap } from 'lucide-react';

interface PhoenixDashboardPageProps {
  onNavigate: (path: string) => void;
  onOpenProspectus: () => void;
}

export const PhoenixDashboardPage: React.FC<PhoenixDashboardPageProps> = ({ 
  onNavigate,
  onOpenProspectus 
}) => {
  const { 
    user, 
    isAuthenticated, 
    registry, 
    logout, 
    updateProfile, 
    loginWithDemo, 
    loginAsStaffAdvisor,
    nominateOfficeBearer, 
    removeOfficeBearer,
    switchSimulatedRole 
  } = useAuth();

  // Reactive Database State
  const [db, setDb] = useState<PhoenixDatabaseSchema>(() => loadPersistentDatabase());
  const [envMode, setEnvMode] = useState<ErpEnvironmentMode>(() => getErpEnvironmentMode());

  useEffect(() => {
    const handleDbUpdate = () => {
      setDb(loadPersistentDatabase());
    };
    const handleEnvChange = (e: any) => {
      setEnvMode(e.detail || getErpEnvironmentMode());
      setDb(loadPersistentDatabase());
    };
    window.addEventListener('phoenix_db_updated', handleDbUpdate);
    window.addEventListener('phoenix_env_changed' as any, handleEnvChange);
    return () => {
      window.removeEventListener('phoenix_db_updated', handleDbUpdate);
      window.removeEventListener('phoenix_env_changed' as any, handleEnvChange);
    };
  }, []);

  const refreshDb = () => {
    setDb(loadPersistentDatabase());
  };

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [advisorSubTab, setAdvisorSubTab] = useState<'vitals' | 'office-bearers' | 'hierarchy' | 'connect' | 'finances' | 'projects' | 'grievance' | 'clearances' | 'resources' | 'compliance'>('vitals');

  // Edit Profile Local State
  const [editName, setEditName] = useState(user?.fullName || '');
  const [editPhone, setEditPhone] = useState(user?.phone || '');
  const [editSubsystem, setEditSubsystem] = useState(user?.subsystem || '');
  const [editBio, setEditBio] = useState(user?.bio || '');
  const [editDivision, setEditDivision] = useState<EngineeringDivision>(user?.division || 'Aeris');
  const [editPhoto, setEditPhoto] = useState(user?.photoUrl || '/assets/images/team-lead.jpg');

  // Grievance resolution modal state in Advisor Suite
  const [newGrievanceSubject, setNewGrievanceSubject] = useState('');
  const [newGrievanceStudent, setNewGrievanceStudent] = useState('');
  const [newGrievanceRoll, setNewGrievanceRoll] = useState('');
  const [newGrievanceResolution, setNewGrievanceResolution] = useState('');

  // Sync edit state when user changes
  useEffect(() => {
    if (user) {
      setEditName(user.fullName);
      setEditPhone(user.phone || '');
      setEditSubsystem(user.subsystem);
      setEditBio(user.bio);
      setEditDivision(user.division);
      setEditPhoto(user.photoUrl);
    }
  }, [user]);

  // Handle Save Profile
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playClick();
    updateProfile({
      fullName: editName,
      phone: editPhone,
      subsystem: editSubsystem,
      bio: editBio,
      division: editDivision,
      photoUrl: editPhoto
    });
    setIsEditModalOpen(false);
  };

  // Handle Photo Upload
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle Voucher Decision (Faculty Advisor)
  const handleVoucherDecision = (voucherId: string, status: any) => {
    soundEngine.playClick();
    updateVoucherInDb(voucherId, status, undefined, 'Dr. J. Thanikachalam (Faculty Coordinator)');
    refreshDb();
  };

  // Handle New Grievance Resolution (Faculty Advisor)
  const handleAddGrievanceResolution = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGrievanceResolution.trim()) return;
    soundEngine.playClick();

    const activeCase = db.grievances.find(g => g.status === 'FILED' || g.status === 'UNDER_REVIEW');
    if (activeCase) {
      resolveGrievanceInDb(activeCase.id, newGrievanceResolution.trim(), 'Dr. J. Thanikachalam (Faculty Coordinator)');
    }

    setNewGrievanceSubject('');
    setNewGrievanceStudent('');
    setNewGrievanceRoll('');
    setNewGrievanceResolution('');
    refreshDb();
  };

  // Handle Project PDR/CDR Toggle
  const handleToggleProjectGate = (projectId: string, gate: 'pdr' | 'cdr', currentStatus: string) => {
    soundEngine.playClick();
    const next = currentStatus === 'APPROVED' ? 'REVISIONS_REQUESTED' : 'APPROVED';
    updateProjectGatewayInDb(projectId, gate, next as any, 'Dr. J. Thanikachalam (Faculty Coordinator)');
    refreshDb();
  };

  // Handle Lab Permit Toggle
  const handleToggleLabPermit = (code: string, currentVal: boolean) => {
    soundEngine.playClick();
    toggleLabPermitInDb(code, !currentVal, 'Dr. J. Thanikachalam (Faculty Coordinator)');
    refreshDb();
  };

  // Download digital pass simulation
  const handleDownloadPass = () => {
    soundEngine.playClick();
    const passData = {
      id: user?.id,
      name: user?.fullName,
      rollNo: user?.rollNo,
      tier: user?.userTier,
      role: user?.role,
      division: user?.division,
      clearance: user?.clearanceLevel,
      institution: 'Mepco Schlenk Engineering College (Autonomous)',
      collegiateClub: 'SAEINDIA Team Phoenix',
      generatedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(passData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${user?.id || 'PHX'}-TELEMETRY-PASS.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 text-center select-none font-mono">
        <div className="max-w-md w-full border border-amber-500/30 bg-[#0d0d12] p-8 rounded-2xl shadow-[0_0_50px_rgba(245,158,11,0.15)] space-y-6">
          <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto text-amber-500 animate-pulse">
            <Radio className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-[10px] text-amber-500 uppercase tracking-widest font-bold">
              SECURITY ACCESS GATEWAY
            </span>
            <h2 className="text-2xl font-black text-white font-['Space_Grotesk'] uppercase">
              AUTHENTICATION REQUIRED
            </h2>
            <p className="text-xs text-white/60 font-sans leading-relaxed">
              Access to the Team Phoenix Cockpit and Faculty Oversight consoles requires verified collegiate credentials.
            </p>
          </div>

          <div className="pt-2 space-y-2.5">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                loginAsStaffAdvisor();
              }}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-black uppercase tracking-wider text-xs transition-all shadow-[0_0_25px_rgba(245,158,11,0.4)] cursor-pointer flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Enter as Dr. J. Thanikachalam (Staff Advisor)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                loginWithDemo();
              }}
              className="w-full py-2.5 rounded-xl border border-white/20 hover:border-amber-500 text-white text-xs font-bold uppercase transition-all cursor-pointer"
            >
              Enter as Chairperson: Akhilesh V S (23BME057)
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onNavigate('/');
              }}
              className="w-full py-2 text-white/60 hover:text-white text-xs font-bold uppercase transition-all cursor-pointer"
            >
              Return to Homepage
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Determine Active Role Category
  const roleId = user.officeBearerRoleId || user.userTier;
  const isFaculty = roleId === 'faculty-coordinator' || user.email.toLowerCase() === 'jthanik@mepcoeng.ac.in';
  const isExecutive = roleId === 'chairperson' || roleId === 'executive-chair' || roleId === 'vice-chairperson';
  const isSecretariat = roleId === 'secretary' || roleId === 'joint-secretary';
  const isFinance = roleId === 'treasurer' || roleId === 'head-finance';
  const isOperations = roleId === 'head-operations' || roleId === 'head-resource-mgmt';
  const isMembership = roleId === 'membership-chair' || roleId === 'head-human-capital';
  const isPublicity = roleId === 'publicity-chair' || roleId === 'head-external-relations';
  const isPrograms = roleId === 'program-chair' || roleId === 'reception-chair';
  const isTechnical = roleId === 'head-technical-affairs';
  const isExternal = user.userTier === 'external';

  // Verified financial metrics dynamically computed from double-entry ledger & vouchers
  const totalLedgerCredits = db.ledgerEntries?.filter(l => l.direction === 'INCOME').reduce((sum, l) => sum + l.amountGross, 0) || 0;
  const totalLedgerDebits = db.ledgerEntries?.filter(l => l.direction === 'EXPENDITURE').reduce((sum, l) => sum + l.amountGross, 0) || 0;
  const verifiedLedgerBalance = totalLedgerCredits - totalLedgerDebits;
  
  const approvedExpenditure = db.vouchers
    .filter(v => v.status === 'APPROVED_BY_FACULTY' || v.status === 'DISBURSED')
    .reduce((sum, v) => sum + v.amount, 0);
  const pendingExpenditure = db.vouchers
    .filter(v => v.status === 'SUBMITTED_TO_TREASURER' || v.status === 'TREASURER_VERIFIED' || v.status === 'DRAFT')
    .reduce((sum, v) => sum + v.amount, 0);

  // Dynamic verified metrics from persisted database
  const verifiedMembersCount = db.users?.length || 0;
  const aerisCount = db.users?.filter(u => u.division === 'Aeris').length || 0;
  const velocisCount = db.users?.filter(u => u.division === 'Velocis').length || 0;
  const ignisCount = db.users?.filter(u => u.division === 'Ignis').length || 0;
  const activeOfficeBearersCount = db.roleAssignments?.filter(r => r.status === 'ACTIVE').length || 0;
  const pendingActionsCount = (db.vouchers?.filter(v => v.status === 'SUBMITTED_TO_TREASURER' || v.status === 'TREASURER_VERIFIED').length || 0)
    + (db.grievances?.filter(g => g.status === 'FILED' || g.status === 'UNDER_REVIEW').length || 0)
    + (db.delegatedTasks?.filter(t => t.status === 'AWAITING_REVIEW').length || 0);

  return (
    <div className="min-h-screen bg-black text-white pt-20 sm:pt-24 pb-16 px-4 sm:px-6 lg:px-8 font-mono select-none">
      <div className="max-w-7xl xl:max-w-[1480px] mx-auto space-y-6">

        {/* =========================================================================
            TOP COMMAND HEADER & ROLE SWITCHER
            ========================================================================= */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div className="space-y-1 text-left">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-bold uppercase tracking-wider font-mono">
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>
                {isFaculty 
                  ? 'Faculty Advisory Portal • Mepco Schlenk Engineering College' 
                  : 'Team Command Center • SAEINDIA Collegiate Club'}
              </span>
            </div>
            <div className="flex items-baseline gap-3">
              <h1 className="text-2xl sm:text-3xl text-white font-bold font-['Space_Grotesk'] tracking-wide">
                {isFaculty ? (
                  <>Faculty Advisor <span className="text-amber-500">Dashboard</span></>
                ) : (
                  <>Team Operations <span className="text-amber-500">Dashboard</span></>
                )}
              </h1>
              <span className="text-xs text-emerald-400 font-semibold hidden sm:inline-flex items-center gap-1.5 font-sans">
                <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                <span>{user.role}</span>
              </span>
            </div>
          </div>

          <div className="flex items-center flex-wrap gap-2.5">
            {/* Simulation Role Selector (19 Roles) */}
            <div className="flex items-center gap-1.5 bg-neutral-900 border border-amber-500/30 rounded-xl px-2.5 py-1 text-xs">
              <UserCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="text-neutral-400 text-[11px] hidden md:inline">Active Console:</span>
              <select
                value={user.officeBearerRoleId || user.userTier}
                onChange={(e) => {
                  soundEngine.playClick();
                  switchSimulatedRole(e.target.value as any);
                }}
                className="bg-transparent text-amber-300 font-bold focus:outline-none cursor-pointer text-xs"
              >
                <optgroup label="Faculty Advisory Board">
                  <option value="faculty-coordinator" className="bg-neutral-900 text-white">Dr. J. Thanikachalam (Staff Advisor)</option>
                </optgroup>
                <optgroup label="Executive Council (2026-27)">
                  <option value="chairperson" className="bg-neutral-900 text-white">1. Chairperson (Akhilesh V S)</option>
                  <option value="executive-chair" className="bg-neutral-900 text-white">2. Executive Chair</option>
                  <option value="vice-chairperson" className="bg-neutral-900 text-white">3. Vice Chairperson</option>
                </optgroup>
                <optgroup label="Secretariat & Treasury">
                  <option value="secretary" className="bg-neutral-900 text-white">4. Secretary</option>
                  <option value="joint-secretary" className="bg-neutral-900 text-white">5. Joint Secretary</option>
                  <option value="treasurer" className="bg-neutral-900 text-white">6. Treasurer</option>
                  <option value="membership-chair" className="bg-neutral-900 text-white">7. Membership Chair</option>
                  <option value="program-chair" className="bg-neutral-900 text-white">8. Program Chair</option>
                  <option value="reception-chair" className="bg-neutral-900 text-white">9. Reception Chair</option>
                  <option value="publicity-chair" className="bg-neutral-900 text-white">10. Publicity Chair</option>
                </optgroup>
                <optgroup label="Operations, Finance & Technical">
                  <option value="head-operations" className="bg-neutral-900 text-white">11. Head of Operations</option>
                  <option value="head-finance" className="bg-neutral-900 text-white">12. Head of Finance</option>
                  <option value="head-resource-mgmt" className="bg-neutral-900 text-white">13. Head of Resource Management</option>
                  <option value="head-human-capital" className="bg-neutral-900 text-white">14. Head of Human Capital</option>
                  <option value="head-external-relations" className="bg-neutral-900 text-white">15. Head of External Relations</option>
                  <option value="head-technical-affairs" className="bg-neutral-900 text-white">16. Head of Technical Affairs (Captain)</option>
                </optgroup>
                <optgroup label="Collegiate Tiers">
                  <option value="member" className="bg-neutral-900 text-white">Internal Member (Student Cadet)</option>
                  <option value="external" className="bg-neutral-900 text-white">External User (Corporate Sponsor)</option>
                </optgroup>
              </select>
            </div>

            {/* Environment Partition Toggle: PROD vs DEMO */}
            <div className="flex items-center gap-1 bg-neutral-900 border border-neutral-800 rounded-xl p-1 text-xs">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setErpEnvironmentMode('production');
                  setEnvMode('production');
                  refreshDb();
                }}
                className={`px-2.5 py-1 rounded-lg font-mono font-bold uppercase text-[10px] tracking-wider transition-all cursor-pointer ${
                  envMode === 'production'
                    ? 'bg-emerald-500 text-black shadow-sm font-black'
                    : 'text-neutral-400 hover:text-white'
                }`}
                title="Verified Institutional Production Records"
              >
                PROD
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setErpEnvironmentMode('demo');
                  setEnvMode('demo');
                  refreshDb();
                }}
                className={`px-2.5 py-1 rounded-lg font-mono font-bold uppercase text-[10px] tracking-wider transition-all cursor-pointer ${
                  envMode === 'demo'
                    ? 'bg-amber-500 text-black shadow-sm font-black'
                    : 'text-neutral-400 hover:text-white'
                }`}
                title="Illustrative Demonstration Sandbox"
              >
                DEMO
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setIsEditModalOpen(true);
              }}
              className="px-3 py-1.5 rounded-xl border border-white/20 bg-white/5 hover:border-amber-500 text-white text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5 text-amber-400" />
              <span>Edit</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPass}
              className="px-3 py-1.5 rounded-xl border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500 hover:text-black text-amber-400 text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Pass</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                logout();
              }}
              className="px-3 py-1.5 rounded-xl border border-red-500/30 bg-red-500/10 hover:bg-red-500 hover:text-white text-red-400 text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Exit</span>
            </button>
          </div>
        </div>

        {/* =========================================================================
            DEMO ENVIRONMENT WARNING BANNER
            ========================================================================= */}
        {envMode === 'demo' && (
          <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-amber-300">
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>
                <strong className="text-amber-300">DEMONSTRATION SANDBOX ACTIVE:</strong> Active records and figures are illustrative test data for system evaluation only. Switch to <strong>PRODUCTION</strong> for verified institutional records.
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  resetDatabaseToDemoSandbox();
                  refreshDb();
                }}
                className="px-2.5 py-1 rounded border border-amber-500/40 hover:bg-amber-500 hover:text-black text-[10px] uppercase font-bold transition-all cursor-pointer"
              >
                Reset Demo Data
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setErpEnvironmentMode('production');
                  setEnvMode('production');
                  refreshDb();
                }}
                className="px-2.5 py-1 rounded bg-amber-500 text-black text-[10px] uppercase font-bold hover:bg-amber-400 transition-all cursor-pointer"
              >
                Switch to Production
              </button>
            </div>
          </div>
        )}

        {/* =========================================================================
            ZONE 1: HOLOGRAPHIC CREDENTIALS & TELEMETRY STREAM
            ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          
          {/* Left: Holographic Digital ID Pass (4 cols) */}
          <div className="lg:col-span-4 rounded-2xl border border-amber-500/40 bg-gradient-to-b from-neutral-900/90 via-neutral-950 to-black p-5 shadow-2xl relative overflow-hidden text-left flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-amber-500 text-black font-black flex items-center justify-center text-xs">
                    P
                  </div>
                  <span className="text-[10px] font-mono tracking-widest text-amber-400 uppercase font-bold">
                    SAEINDIA // TEAM PHOENIX
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded text-[8.5px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  {isFaculty ? 'STAFF ADVISOR (LEVEL 5)' : user.userTier === 'office_bearer' ? 'OFFICE BEARER' : user.userTier === 'member' ? 'CADET ENGINEER' : 'GUEST / SPONSOR'}
                </span>
              </div>

              {/* Photo & Identity */}
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-amber-500 shadow-lg shrink-0 bg-neutral-900">
                  <img src={user.photoUrl} alt={user.fullName} className="w-full h-full object-cover" />
                </div>

                <div className="space-y-1 min-w-0">
                  <span className="text-[9px] font-mono text-amber-400 font-bold uppercase tracking-widest block">
                    {user.id}
                  </span>
                  <h3 className="text-xl font-bold text-white uppercase tracking-wide truncate font-['Space_Grotesk']">
                    {user.fullName}
                  </h3>
                  <div className="text-[11px] text-amber-300 font-bold truncate">
                    {user.role}
                  </div>
                  <div className="text-[10px] text-white/70">
                    Email: <strong className="text-white">{user.email}</strong>
                  </div>
                </div>
              </div>

              {/* Appointed By & Term */}
              {user.appointedBy && (
                <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[10px] space-y-0.5">
                  <div className="text-neutral-400">APPOINTED BY: <span className="text-white font-semibold">{user.appointedBy}</span></div>
                  <div className="text-neutral-400">TERM: <span className="text-amber-400 font-semibold">{user.term || '2026-2027'}</span></div>
                </div>
              )}

              {/* Clearances & Subsystem */}
              <div className="p-3 rounded-xl bg-black/60 border border-white/10 space-y-1.5 text-[10px]">
                <div className="flex items-center justify-between">
                  <span className="text-white/60 uppercase">Institutional Role:</span>
                  <span className="text-amber-400 font-bold uppercase tracking-wider">
                    {isFaculty ? 'STAFF ADVISOR' : `${user.division} DIVISION`}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/60 uppercase">Clearance:</span>
                  <span className="text-emerald-400 font-bold">
                    {user.clearanceLevel}
                  </span>
                </div>
                <div className="text-[9.5px] text-white/70 pt-1 border-t border-white/10">
                  Department: <strong className="text-white">{user.department}</strong>
                </div>
              </div>

              {/* Bio */}
              <p className="text-[10.5px] text-white/75 font-sans leading-relaxed line-clamp-3">
                {user.bio}
              </p>
            </div>

            {/* Pass Footer */}
            <div className="pt-3 border-t border-white/10 mt-3 flex items-center justify-between text-[8px] text-white/40">
              <span>MEPCO SCHLENK (AUTONOMOUS)</span>
              <span className="font-mono tracking-widest text-amber-400/80">AUTHENTICATED // {btoa(user.email).slice(0, 10)}</span>
            </div>
          </div>

          {/* Right: Institutional System Status & Executive Briefing (8 cols) */}
          <div className="lg:col-span-8 space-y-4 text-left">
            {/* Executive Status Grid */}
            <div className="rounded-2xl border border-neutral-800 bg-[#14171C] p-5 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-neutral-800 gap-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-orange-400" />
                  <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                    MEPCO SCHLENK INSTITUTIONAL EXECUTIVE PORTAL
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono font-bold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    SYSTEM RECONCILED
                  </span>
                  <span className="text-[10px] font-mono text-neutral-400">SESSION 2026–2027</span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-neutral-900/80 border border-neutral-800/80 space-y-1">
                  <div className="text-[10px] text-neutral-400 uppercase font-mono">Verified Members</div>
                  <div className="text-xl font-bold text-white font-['Space_Grotesk']">{verifiedMembersCount} Cadets</div>
                  <div className="text-[10px] text-orange-400 font-mono">Aeris, Velocis &amp; Ignis</div>
                </div>

                <div className="p-3 rounded-xl bg-neutral-900/80 border border-neutral-800/80 space-y-1">
                  <div className="text-[10px] text-neutral-400 uppercase font-mono">Office Portfolios</div>
                  <div className="text-xl font-bold text-emerald-400 font-['Space_Grotesk']">{activeOfficeBearersCount} Active</div>
                  <div className="text-[10px] text-emerald-400/80 font-mono">16 Constitutional Roles</div>
                </div>

                <div className="p-3 rounded-xl bg-neutral-900/80 border border-neutral-800/80 space-y-1">
                  <div className="text-[10px] text-neutral-400 uppercase font-mono">Ledger Liquidity</div>
                  <div className="text-xl font-bold text-amber-400 font-['Space_Grotesk']">₹{verifiedLedgerBalance.toLocaleString('en-IN')}</div>
                  <div className="text-[10px] text-neutral-400 font-mono">Double-Entry Verified</div>
                </div>

                <div className="p-3 rounded-xl bg-neutral-900/80 border border-neutral-800/80 space-y-1">
                  <div className="text-[10px] text-neutral-400 uppercase font-mono">Pending Actions</div>
                  <div className="text-xl font-bold text-cyan-400 font-['Space_Grotesk']">{pendingActionsCount} Items</div>
                  <div className="text-[10px] text-cyan-400/80 font-mono">Requisitions &amp; Gateways</div>
                </div>
              </div>
            </div>

            {/* Full-Screen Member Workspace Launcher Banner */}
            <div className="p-4 rounded-xl border border-amber-500/40 bg-gradient-to-r from-amber-500/15 via-neutral-900 to-neutral-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg shadow-orange-950/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F26A21] text-black font-black flex items-center justify-center font-['Space_Grotesk'] text-lg shadow-md shrink-0">
                  OPS
                </div>
                <div>
                  <div className="text-xs font-bold text-white flex items-center gap-2">
                    <span>TEAM PHOENIX OPERATIONS WORKSPACE</span>
                    <span className="px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 text-[9px] border border-amber-500/40 font-mono">10 MODULES</span>
                  </div>
                  <div className="text-[11px] text-neutral-300 font-sans">
                    Central institutional workspace: Inventory &amp; CNC Bay, BOM, Events, Double-Entry Accounts, and Executive Reports.
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('/workspace');
                }}
                className="px-4 py-2 rounded-xl bg-[#F26A21] hover:bg-[#d85816] text-black font-bold text-xs uppercase font-mono tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0 shadow-md"
              >
                <span>Open Operations Workspace</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Quick Links to Charter, Office Bearers, Org Chart, and Phoenix Connect */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('/charter');
                }}
                className="p-3.5 rounded-xl border border-neutral-800 bg-neutral-900/60 hover:border-amber-500/40 text-left transition-all group flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-amber-400 transition-colors">Phoenix Charter</div>
                    <div className="text-[10px] text-neutral-400">13 Ch &bull; 84 Articles</div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-neutral-500 group-hover:text-amber-400 transition-colors" />
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('/office-bearers');
                }}
                className="p-3.5 rounded-xl border border-neutral-800 bg-neutral-900/60 hover:border-cyan-500/40 text-left transition-all group flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                    <UserCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-cyan-400 transition-colors">Office Bearers</div>
                    <div className="text-[10px] text-neutral-400">16 Portfolios Active</div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-neutral-500 group-hover:text-cyan-400 transition-colors" />
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('/org-chart');
                }}
                className="p-3.5 rounded-xl border border-neutral-800 bg-neutral-900/60 hover:border-emerald-500/40 text-left transition-all group flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-emerald-400 transition-colors">Interactive Org Tree</div>
                    <div className="text-[10px] text-neutral-400">5 Levels &bull; Matrix Map</div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-neutral-500 group-hover:text-emerald-400 transition-colors" />
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('/connect');
                }}
                className="p-3.5 rounded-xl border border-neutral-800 bg-neutral-900/60 hover:border-[#F26A21]/50 text-left transition-all group flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F26A21]/10 border border-[#F26A21]/30 flex items-center justify-center text-[#F26A21]">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-[#F26A21] transition-colors">Phoenix Connect</div>
                    <div className="text-[10px] text-neutral-400">Email, LinkedIn & Ledger</div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-neutral-500 group-hover:text-[#F26A21] transition-colors" />
              </button>
            </div>
          </div>

        </div>

        {/* =========================================================================
            ZONE 2: DYNAMIC ROLE CONSOLES (19 ROLES)
            ========================================================================= */}
        {isFaculty ? (
          /* =========================================================================
              FACULTY COORDINATOR COMMAND CENTRE (DR. J. THANIKACHALAM)
              ========================================================================= */
          <div className="rounded-2xl border-2 border-amber-500/40 bg-neutral-950/90 p-6 md:p-8 text-left space-y-6 shadow-2xl">
            
            {/* Advisor Suite Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-neutral-800 gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-400 uppercase tracking-widest font-bold mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>SUPREME INSTITUTIONAL ADVISORY GATEWAY // LEVEL 5 OVERSIGHT</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-white font-['Space_Grotesk']">
                  STAFF ADVISOR GOVERNANCE &bull; DR. J. THANIKACHALAM
                </h2>
                <p className="text-xs text-neutral-400 mt-1">
                  Department of Mechanical Engineering, Mepco Schlenk Engineering College (Autonomous), Sivakasi &bull; Official Staff Advisor to Team Phoenix
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-mono px-3 py-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  FULL CRUD AUTHORITY ACTIVE
                </span>
              </div>
            </div>

            {/* Advisor Navigation Subtabs */}
            <div className="flex flex-wrap gap-2 border-b border-neutral-800 pb-3">
              {[
                { id: 'vitals', label: "A. Team Status", icon: TrendingUp },
                { id: 'office-bearers', label: 'B. Office Bearers', icon: UserCheck },
                { id: 'finances', label: 'C. Operating Finances', icon: DollarSign },
                { id: 'projects', label: 'D. Projects & Gateways', icon: Cpu },
                { id: 'grievance', label: 'E. Grievance Desk', icon: ShieldAlert },
                { id: 'resources', label: 'F. Resources & Permissions', icon: Wrench },
                { id: 'compliance', label: 'G. Compliance & Charter', icon: FileText },
                { id: 'hierarchy', label: 'Hierarchy Delegation', icon: Layers },
                { id: 'connect', label: 'Phoenix Connect', icon: Zap },
              ].map(tab => {
                const isSelected = advisorSubTab === tab.id;
                const IconComponent = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      soundEngine.playClick();
                      setAdvisorSubTab(tab.id as any);
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
                      isSelected 
                        ? 'bg-amber-500 text-black shadow-lg shadow-amber-950/40' 
                        : 'bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700'
                    }`}
                  >
                    <IconComponent className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* SUBTAB 1: TEAM'S CURRENT STATUS & EXECUTIVE OVERVIEW */}
            {advisorSubTab === 'vitals' && (
              <ExecutiveFacultyLandingPage
                user={user}
                db={db}
                onNavigateSection={(sectionId) => {
                  if (sectionId === 'office-bearers') setAdvisorSubTab('office-bearers');
                  else if (sectionId === 'hierarchy') setAdvisorSubTab('hierarchy');
                  else if (sectionId === 'projects') setAdvisorSubTab('projects');
                  else if (sectionId === 'budgets' || sectionId === 'finances') setAdvisorSubTab('finances');
                  else if (sectionId === 'grievance') setAdvisorSubTab('grievance');
                  else if (sectionId === 'resources') setAdvisorSubTab('resources');
                  else onNavigate('/erp');
                }}
                onRefreshDb={refreshDb}
              />
            )}

            {/* SUBTAB 2: OFFICE BEARER & ROLE ADMINISTRATION */}
            {advisorSubTab === 'office-bearers' && (
              <OfficeBearerAdminSuite
                db={db}
                onRefreshDb={refreshDb}
                currentUserEmail={user.email}
              />
            )}

            {/* SUBTAB: HIERARCHY & TASK DELEGATION SUITE */}
            {advisorSubTab === 'hierarchy' && (
              <HierarchyDelegationSuite
                db={db}
                onRefreshDb={refreshDb}
                currentUser={{
                  id: user.id,
                  fullName: user.fullName,
                  email: user.email,
                  role: user.role,
                  isFaculty: true
                }}
                onNavigate={onNavigate}
              />
            )}

            {/* SUBTAB: PHOENIX CONNECT HUB */}
            {advisorSubTab === 'connect' && (
              <PhoenixConnectSuite
                db={db}
                currentUser={{
                  id: user.id,
                  fullName: user.fullName,
                  email: user.email,
                  role: user.role,
                  isFaculty: true,
                  rollNo: user.rollNo,
                  division: user.division
                }}
                onRefreshDb={refreshDb}
                onNavigate={onNavigate}
              />
            )}

            {/* SUBTAB 3: OPERATING FINANCES & BUDGET APPROVALS */}
            {advisorSubTab === 'finances' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-neutral-900/80 border border-emerald-500/30">
                    <div className="text-[10px] font-mono text-neutral-500 uppercase">Verified Inflow Receipts</div>
                    <div className="text-2xl font-black text-emerald-400 font-['Space_Grotesk'] mt-1">₹{totalLedgerCredits.toLocaleString('en-IN')}</div>
                    <div className="text-[10px] text-neutral-400 font-mono mt-1">Verified Inflows via Double-Entry Ledger</div>
                  </div>

                  <div className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800">
                    <div className="text-[10px] font-mono text-neutral-500 uppercase">Faculty Approved Expenditure</div>
                    <div className="text-2xl font-black text-amber-400 font-['Space_Grotesk'] mt-1">₹{approvedExpenditure.toLocaleString('en-IN')}</div>
                    <div className="text-[10px] text-neutral-400 font-mono mt-1">Sanctioned Vouchers under Chapter VIII</div>
                  </div>

                  <div className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800">
                    <div className="text-[10px] font-mono text-neutral-500 uppercase">Pending Requisitions Awaiting Approval</div>
                    <div className="text-2xl font-black text-cyan-400 font-['Space_Grotesk'] mt-1">₹{pendingExpenditure.toLocaleString('en-IN')}</div>
                    <div className="text-[10px] text-cyan-400 font-mono mt-1">{db.vouchers.filter(v => v.status === 'SUBMITTED_TO_TREASURER' || v.status === 'TREASURER_VERIFIED').length} Requests Pending Sign-Off</div>
                  </div>
                </div>

                {/* Budget Vouchers Review & Approval Queue */}
                <div className="p-5 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-800 pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold">
                          Divisional Expenditure Requisition Queue (Staff Advisor Sign-Off)
                        </h4>
                        <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30 text-[9px] font-mono">
                          SAMPLE DATA / DEMONSTRATION ONLY
                        </span>
                      </div>
                      <p className="text-[11px] text-neutral-400 mt-0.5">Chapter VIII: No disbursement occurs without Dr. J. Thanikachalam's direct approval.</p>
                    </div>
                  </div>

                  {db.vouchers.length === 0 ? (
                    <div className="p-8 text-center text-neutral-500 font-mono text-xs border border-dashed border-neutral-800 rounded-xl">
                      No divisional expenditure vouchers currently submitted.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {db.vouchers.map(vouch => {
                      const isPending = vouch.status === 'SUBMITTED_TO_TREASURER' || vouch.status === 'TREASURER_VERIFIED';
                      const isApproved = vouch.status === 'APPROVED_BY_FACULTY' || vouch.status === 'DISBURSED';

                      return (
                        <div 
                          key={vouch.id}
                          className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 flex flex-col md:flex-row md:items-center justify-between gap-4"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold">
                                {vouch.voucherNumber} &bull; {vouch.division.toUpperCase()}
                              </span>
                              <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                                isApproved ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                                vouch.status === 'REJECTED' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                                'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                              }`}>
                                {vouch.status}
                              </span>
                            </div>

                            <h5 className="text-sm font-bold text-white font-['Space_Grotesk']">
                              {vouch.title} &bull; <span className="text-amber-400">₹{vouch.amount.toLocaleString('en-IN')}</span>
                            </h5>
                            <p className="text-xs text-neutral-400">{vouch.purpose}</p>
                            <div className="text-[10px] text-neutral-500 font-mono">
                              Vendor: <strong className="text-neutral-300">{vouch.vendorName}</strong> &bull; Requested by: <span className="text-neutral-300">{vouch.requestedByName}</span> on {vouch.requestedDate}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {isPending ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => handleVoucherDecision(vouch.id, 'APPROVED_BY_FACULTY')}
                                  className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer"
                                >
                                  Approve
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleVoucherDecision(vouch.id, 'REJECTED')}
                                  className="px-3 py-2 rounded-lg bg-red-500/20 hover:bg-red-500 hover:text-white text-red-400 font-bold text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer"
                                >
                                  Reject
                                </button>
                              </>
                            ) : (
                              <button
                                type="button"
                                onClick={() => handleVoucherDecision(vouch.id, 'TREASURER_VERIFIED')}
                                className="px-3 py-1.5 rounded-lg border border-neutral-700 text-neutral-400 hover:text-white text-xs font-mono"
                              >
                                Reset Decision
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* SUBTAB 4: UNDERGOING PROJECTS & GATEWAY REVIEWS (PDR/CDR) */}
            {advisorSubTab === 'projects' && (
              <div className="space-y-6">
                <div className="p-5 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold">
                        Undergoing Capstone Undertakings &amp; Research Review
                      </h4>
                      <p className="text-[11px] text-neutral-400">Institutional Gateway clearance for Mepco lab testing and conference publications.</p>
                    </div>
                  </div>

                  <div className="space-y-4 font-mono text-xs">
                    {db.projects.map(proj => (
                      <div key={proj.id} className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-3">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-neutral-800 pb-3">
                          <div>
                            <div className="text-[10px] text-sky-400 font-bold">{proj.code} &bull; {proj.division.toUpperCase()}</div>
                            <h5 className="text-base font-bold text-white font-['Space_Grotesk']">
                              {proj.title}
                            </h5>
                            <div className="text-xs text-neutral-400">
                              Lead: <strong className="text-white">{proj.leadResearcher}</strong> &bull; Mentor: <strong className="text-amber-400">{proj.facultyMentor}</strong>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleToggleProjectGate(proj.id, 'pdr', proj.pdrStatus)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition-colors cursor-pointer ${
                                proj.pdrStatus === 'APPROVED' ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400' : 'bg-neutral-800 text-neutral-400'
                              }`}
                            >
                              PDR: {proj.pdrStatus === 'APPROVED' ? 'APPROVED ✓' : 'REVOKED'}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleToggleProjectGate(proj.id, 'cdr', proj.cdrStatus)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition-colors cursor-pointer ${
                                proj.cdrStatus === 'APPROVED' ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400' : 'bg-neutral-800 text-neutral-400'
                              }`}
                            >
                              CDR: {proj.cdrStatus === 'APPROVED' ? 'APPROVED ✓' : 'REVOKED'}
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          <div className="p-2 rounded bg-neutral-900 border border-neutral-800">
                            <span className="text-[10px] text-neutral-500 uppercase block font-mono">Sim Status</span>
                            <span className="text-amber-400 font-bold">{proj.status}</span>
                          </div>
                          <div className="p-2 rounded bg-neutral-900 border border-neutral-800">
                            <span className="text-[10px] text-neutral-500 uppercase block font-mono">Airfield / Track Permit</span>
                            <span className="text-emerald-400 font-bold">{proj.airfieldOrTrackClearance ? 'Mepco Grounds Cleared' : 'Pending Safety Inspection'}</span>
                          </div>
                          <div className="p-2 rounded bg-neutral-900 border border-neutral-800">
                            <span className="text-[10px] text-neutral-500 uppercase block font-mono">Stress Safety Factor</span>
                            <span className="text-cyan-400 font-bold">{proj.safetyFactor}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* SUBTAB 5: GRIEVANCE REDRESSAL DESK */}
            {advisorSubTab === 'grievance' && (
              <div className="space-y-6">
                <div className="bg-neutral-900/80 rounded-xl p-5 border border-amber-500/30">
                  <h3 className="text-sm font-bold text-amber-400 font-mono uppercase tracking-wider mb-2 flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4" />
                    <span>Issue Faculty Redressal Resolution / Memo</span>
                  </h3>
                  <p className="text-xs text-neutral-300 leading-relaxed mb-4">
                    Dr. J. Thanikachalam mediates all internal collegiate conflicts, academic test clash exemptions, and workshop welfare concerns.
                  </p>

                  <form onSubmit={handleAddGrievanceResolution} className="space-y-3 font-mono text-xs">
                    <div>
                      <label className="text-[10px] text-neutral-400 uppercase block mb-1">Advisor Resolution Order / Directive</label>
                      <input
                        type="text"
                        value={newGrievanceResolution}
                        onChange={(e) => setNewGrievanceResolution(e.target.value)}
                        placeholder="e.g. Officially granted OD exemption; lab re-test scheduled on Monday morning."
                        required
                        className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-xs text-white focus:border-amber-500"
                      />
                    </div>

                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Issue Formal Advisor Resolution Order
                    </button>
                  </form>
                </div>

                <div className="p-5 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-4 font-mono text-xs">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs uppercase tracking-widest text-white font-bold">
                        Confidential Welfare &amp; Redressal Dossiers ({db.grievances.length})
                      </h4>
                      <p className="text-[11px] text-neutral-400">Active and resolved student welfare records under Chapter XI.</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {db.grievances.map(item => (
                      <div key={item.id} className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] px-2 py-0.5 rounded bg-neutral-800 text-amber-400 font-bold">
                              {item.caseRef}
                            </span>
                            <span className="text-[10px] uppercase text-neutral-400">
                              {item.category} &bull; {item.dateFiled}
                            </span>
                          </div>
                          <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                            item.status === 'RESOLVED_BY_ADVISOR' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          }`}>
                            {item.status}
                          </span>
                        </div>

                        <h5 className="text-sm font-bold text-white font-['Space_Grotesk']">
                          {item.subject}
                        </h5>
                        <p className="text-xs text-neutral-300 font-sans">{item.description}</p>
                        <div className="text-[11px] text-neutral-400">
                          Cadet: <strong className="text-white">{item.submittedByName}</strong> ({item.submittedByRollNo})
                        </div>

                        {item.advisorResolutionNotes ? (
                          <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300 mt-2 font-mono">
                            <strong className="text-amber-400 uppercase text-[10px] block">ADVISOR RESOLUTION ORDER:</strong>
                            {item.advisorResolutionNotes}
                          </div>
                        ) : (
                          <div className="pt-2 border-t border-neutral-800 flex flex-col sm:flex-row gap-2 mt-2">
                            <input
                              type="text"
                              id={`advisor-res-${item.id}`}
                              placeholder="Enter official resolution order for this case..."
                              className="flex-1 bg-neutral-900 border border-neutral-700 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-neutral-500 focus:border-amber-500 font-mono"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const input = document.getElementById(`advisor-res-${item.id}`) as HTMLInputElement;
                                const val = input?.value?.trim() || 'Sanctioned and resolved by Dr. J. Thanikachalam.';
                                soundEngine.playClick();
                                resolveGrievanceInDb(item.id, val, 'Dr. J. Thanikachalam (Faculty Coordinator)');
                                refreshDb();
                              }}
                              className="px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs uppercase font-mono tracking-wider transition-colors shrink-0 cursor-pointer"
                            >
                              Resolve
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* SUBTAB 6: F. RESOURCE AND INSTITUTIONAL PERMISSIONS */}
            {advisorSubTab === 'resources' && (
              <div className="space-y-6">
                {/* 24/7 Lab Access Permissions */}
                <div className="p-5 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-4 font-mono text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-800 pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-xs uppercase tracking-widest text-amber-400 font-bold">
                          Institutional 24/7 Laboratory Authorizations &amp; Gate Passes
                        </h4>
                        <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30 text-[9px] font-mono">
                          SAMPLE DATA / DEMONSTRATION ONLY
                        </span>
                      </div>
                      <p className="text-[11px] text-neutral-400 mt-0.5">
                        Dr. J. Thanikachalam's direct authority to grant night fabrication shifts and heavy machine time.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {db.labPermits.map(permit => (
                      <div key={permit.code} className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 flex items-center justify-between gap-4">
                        <div className="space-y-1">
                          <h5 className="text-xs font-bold text-white font-['Space_Grotesk']">{permit.name}</h5>
                          <p className="text-[11px] text-neutral-400">{permit.safetyProtocol}</p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleToggleLabPermit(permit.code, permit.is24x7Authorized)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition-colors shrink-0 cursor-pointer ${
                            permit.is24x7Authorized 
                              ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400' 
                              : 'bg-red-500/20 border-red-500/40 text-red-400'
                          }`}
                        >
                          {permit.is24x7Authorized ? 'SANCTIONED ✓' : 'REVOKED ✕'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Major Prototyping Assets Register */}
                <div className="p-5 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-4 font-mono text-xs">
                  <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                    <div>
                      <h4 className="text-xs uppercase tracking-widest text-white font-bold">
                        Institutional Prototyping Equipment Register ({db.assets?.length || 0} Assets)
                      </h4>
                      <p className="text-[11px] text-neutral-400">High-value machine tools, test cells and instruments under Phoenix custody.</p>
                    </div>
                  </div>

                  {(!db.assets || db.assets.length === 0) ? (
                    <div className="p-6 text-center text-neutral-500 text-xs">No registered laboratory equipment found.</div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {db.assets.map(asset => (
                        <div key={asset.id} className="p-3.5 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] text-amber-400 font-bold">{asset.assetCode}</span>
                            <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${
                              asset.status === 'AVAILABLE' ? 'bg-emerald-500/20 text-emerald-300' :
                              asset.status === 'IN_USE' ? 'bg-amber-500/20 text-amber-300' : 'bg-red-500/20 text-red-300'
                            }`}>
                              {asset.status}
                            </span>
                          </div>
                          <div className="font-bold text-white text-xs">{asset.name}</div>
                          <div className="text-[10px] text-neutral-400">{asset.location} &bull; Vendor: {asset.vendorName}</div>
                          <div className="text-[10px] text-neutral-500 border-t border-neutral-900 pt-1">
                            Est. Value: ₹{asset.acquisitionCost.toLocaleString('en-IN')}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* SUBTAB 7: G. ORGANISATION AND COMPLIANCE */}
            {advisorSubTab === 'compliance' && (
              <div className="space-y-6">
                {/* Official Documents & Charter Repository */}
                <div className="p-5 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-4 font-mono text-xs">
                  <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                    <div>
                      <h4 className="text-xs uppercase tracking-widest text-amber-400 font-bold">
                        Institutional Governance &amp; Official Records Repository
                      </h4>
                      <p className="text-[11px] text-neutral-400">Approved bylaws, SAEINDIA Collegiate Club Charter, and compliance correspondence.</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
                      <div className="flex items-center gap-2 text-amber-400">
                        <FileText className="w-4 h-4" />
                        <span className="font-bold text-white text-xs">SAEINDIA Collegiate Charter 2026-27</span>
                      </div>
                      <p className="text-[11px] text-neutral-400">Official founding charter, collegiate section affiliation, and institutional approval order.</p>
                      <div className="text-[10px] text-neutral-500">Signatory: Dr. J. Thanikachalam &bull; Status: Validated</div>
                    </div>

                    <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
                      <div className="flex items-center gap-2 text-emerald-400">
                        <ShieldCheck className="w-4 h-4" />
                        <span className="font-bold text-white text-xs">General Body Meeting Minutes (GBM-01)</span>
                      </div>
                      <p className="text-[11px] text-neutral-400">Ratification of the 2026-2027 office-bearer council and budget sanctioning.</p>
                      <div className="text-[10px] text-neutral-500">Date: 12 August 2026 &bull; Quorum: 100% Present</div>
                    </div>

                    <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
                      <div className="flex items-center gap-2 text-cyan-400">
                        <Building className="w-4 h-4" />
                        <span className="font-bold text-white text-xs">Mepco Schlenk Lab Safety Directive</span>
                      </div>
                      <p className="text-[11px] text-neutral-400">Autonomous college regulations on PPE, hazardous chemicals, high-voltage battery storage and night shifts.</p>
                      <div className="text-[10px] text-neutral-500">Approved by Principal &amp; Head of Mechanical</div>
                    </div>
                  </div>
                </div>

                {/* Handover Dossiers & Historical Tenures */}
                <div className="p-5 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-4 font-mono text-xs">
                  <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                    <div>
                      <h4 className="text-xs uppercase tracking-widest text-white font-bold">
                        Office Bearer Succession &amp; Handover Registry ({db.tenureHistory?.length || 0} Tenures)
                      </h4>
                      <p className="text-[11px] text-neutral-400">Traceable historical audit of every office-bearer transition since club inception.</p>
                    </div>
                  </div>

                  {(!db.tenureHistory || db.tenureHistory.length === 0) ? (
                    <div className="p-6 text-center text-neutral-500 text-xs">No historical tenure records found.</div>
                  ) : (
                    <div className="space-y-3">
                      {db.tenureHistory.slice(0, 5).map(tenure => (
                        <div key={tenure.id} className="p-3.5 rounded-xl bg-neutral-950 border border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-white font-bold text-xs">{tenure.roleTitle}</span>
                              <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${
                                tenure.status === 'ACTIVE' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-neutral-800 text-neutral-400'
                              }`}>
                                {tenure.status} &bull; {tenure.term}
                              </span>
                            </div>
                            <div className="text-[11px] text-neutral-300 mt-0.5">
                              Holder: <strong>{tenure.holderName}</strong> ({tenure.holderEmail})
                            </div>
                            {tenure.handoverNotes && (
                              <div className="text-[10px] text-neutral-400 mt-0.5">Handover Notes: {tenure.handoverNotes}</div>
                            )}
                          </div>

                          <div className="text-right text-[10px] text-neutral-500 shrink-0">
                            <div>Ref: {tenure.appointmentRef || tenure.id}</div>
                            <div>Appointed By: {tenure.appointedBy}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

          </div>
        ) : isExecutive ? (
          /* =========================================================================
              EXECUTIVE COUNCIL CONSOLE (CHAIRPERSON, EXEC CHAIR, VICE CHAIR)
              ========================================================================= */
          <ExecutiveCouncilConsole
            user={user}
            db={db}
            onNavigate={onNavigate}
            onRefreshDb={refreshDb}
          />
        ) : isSecretariat ? (
          /* =========================================================================
              SECRETARIAT CONSOLE (SECRETARY, JOINT SECRETARY)
              ========================================================================= */
          <SecretariatConsole
            user={user}
            db={db}
            onRefreshDb={refreshDb}
          />
        ) : isFinance ? (
          /* =========================================================================
              FINANCE & TREASURY CONSOLE (TREASURER, HEAD OF FINANCE)
              ========================================================================= */
          <FinanceTreasuryConsole
            user={user}
            db={db}
            onRefreshDb={refreshDb}
          />
        ) : isOperations ? (
          /* =========================================================================
              OPERATIONS & RESOURCE MANAGEMENT (HEAD OF OPS, HEAD OF RESOURCES)
              ========================================================================= */
          <OperationsResourcesConsole
            user={user}
            db={db}
          />
        ) : isMembership ? (
          /* =========================================================================
              MEMBERSHIP & HUMAN CAPITAL (MEMBERSHIP CHAIR, HEAD OF HUMAN CAPITAL)
              ========================================================================= */
          <MembershipHumanCapitalConsole
            user={user}
            db={db}
          />
        ) : isPublicity ? (
          /* =========================================================================
              PUBLICITY & EXTERNAL RELATIONS (PUBLICITY CHAIR, HEAD OF EXTERNAL RELATIONS)
              ========================================================================= */
          <PublicityExternalConsole
            user={user}
            db={db}
          />
        ) : isPrograms ? (
          /* =========================================================================
              PROGRAMS & RECEPTION (PROGRAM CHAIR, RECEPTION CHAIR)
              ========================================================================= */
          <ProgramReceptionConsole
            user={user}
            db={db}
          />
        ) : isTechnical ? (
          /* =========================================================================
              TECHNICAL AFFAIRS CONSOLE (HEAD OF TECHNICAL AFFAIRS / CAPTAIN)
              ========================================================================= */
          <TechnicalAffairsConsole
            user={user}
            db={db}
            onRefreshDb={refreshDb}
          />
        ) : isExternal ? (
          /* =========================================================================
              EXTERNAL PARTNER & SPONSOR PORTAL (CORPORATE SPONSORS / VISITORS)
              ========================================================================= */
          <ExternalPartnerConsole
            user={user}
            db={db}
            onOpenProspectus={onOpenProspectus}
            onNavigate={onNavigate}
          />
        ) : (
          /* =========================================================================
              INTERNAL MEMBER / CADET WORKSTATION (STUDENT CADETS)
              ========================================================================= */
          <CadetMemberConsole
            user={user}
            db={db}
            onRefreshDb={refreshDb}
            onNavigate={onNavigate}
          />
        )}

        {/* =========================================================================
            ZONE 3: CAPSTONE UNDERTAKINGS & RESEARCH ASSIGNMENTS
            ========================================================================= */}
        <div className="rounded-2xl border border-white/15 bg-black/90 p-5 text-left space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="space-y-0.5">
              <span className="text-[10px] text-amber-400 uppercase font-bold tracking-widest block">
                ACTIVE CAPSTONE RESEARCH &bull; ACADEMIC YEAR 2026-2027
              </span>
              <h3 className="text-xl sm:text-2xl text-white uppercase tracking-wide font-black font-['Space_Grotesk']">
                PROJECT UNDERTAKINGS ASSIGNED TO PHOENIX ROSTER
              </h3>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onNavigate('/projects');
              }}
              className="px-3 py-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500 hover:text-black text-amber-400 text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1 cursor-pointer"
            >
              <span>View All Projects</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Project 1: Perching UAV */}
            <div className="rounded-xl border border-white/15 bg-[#121217] p-3.5 space-y-3 group hover:border-amber-500 transition-all">
              <div className="h-28 rounded-lg overflow-hidden bg-white p-1 border border-white/10">
                <img 
                  src="/assets/images/projects/perching_1.png" 
                  alt="Perching UAV" 
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform" 
                />
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-[9px]">
                  <span className="text-sky-400 font-bold">PRJ // 01 &bull; AERIAL</span>
                  <span className="text-emerald-400 font-bold">SIMULATION ACTIVE</span>
                </div>
                <h4 className="text-sm text-white uppercase tracking-wide font-bold font-['Space_Grotesk']">
                  AUTONOMOUS PERCHING UAV SYSTEM
                </h4>
                <p className="text-[10.5px] text-white/60 font-sans line-clamp-2">
                  Compliant MG996R servo gripper for persistent transmission wire perching and inductive recharge.
                </p>
              </div>

              <div className="text-[9px] text-amber-300 font-mono truncate">
                Authors: Akhilesh V S, Kaliyappan K, Madhivanan K R
              </div>
            </div>

            {/* Project 2: AgriFlex */}
            <div className="rounded-xl border border-white/15 bg-[#121217] p-3.5 space-y-3 group hover:border-amber-500 transition-all">
              <div className="h-28 rounded-lg overflow-hidden bg-white p-1 border border-white/10">
                <img 
                  src="/assets/images/projects/agriflex-showcase.png" 
                  alt="AgriFlex Exosuit" 
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform" 
                />
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-[9px]">
                  <span className="text-emerald-400 font-bold">PRJ // 02 &bull; BIOMECH</span>
                  <span className="text-amber-400 font-bold">MUJOCO VALIDATED</span>
                </div>
                <h4 className="text-sm text-white uppercase tracking-wide font-bold font-['Space_Grotesk']">
                  AGRIFLEX PNEUMATIC EXOSUIT
                </h4>
                <p className="text-[10.5px] text-white/60 font-sans line-clamp-2">
                  Bio-inspired soft upper-body pneumatic muscles reducing agricultural labor fatigue by &gt;35%.
                </p>
              </div>

              <div className="text-[9px] text-amber-300 font-mono truncate">
                Mentored by: Dr. J. Thanikachalam
              </div>
            </div>

            {/* Project 3: VISTAAR & SYNTRA AGV */}
            <div className="rounded-xl border border-white/15 bg-[#121217] p-3.5 space-y-3 group hover:border-amber-500 transition-all">
              <div className="h-28 rounded-lg overflow-hidden bg-white p-1 border border-white/10">
                <img 
                  src="/assets/images/projects/vistaar-agv-showcase.png" 
                  alt="VISTAAR AGV" 
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform" 
                />
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-[9px]">
                  <span className="text-amber-400 font-bold">PRJ // 03 &bull; GROUND</span>
                  <span className="text-emerald-400 font-bold">FABRICATED</span>
                </div>
                <h4 className="text-sm text-white uppercase tracking-wide font-bold font-['Space_Grotesk']">
                  VISTAAR &amp; SYNTRA AGV
                </h4>
                <p className="text-[10.5px] text-white/60 font-sans line-clamp-2">
                  Modular square-tube chassis with ATmega 2560, EN8 steel driveshaft, and decentralized fleet layer.
                </p>
              </div>

              <div className="text-[9px] text-amber-300 font-mono truncate">
                Division: Velocis &bull; Off-Road Ground Systems
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            ZONE 4: TEAM BLOGS & ENGINEERING CHRONICLES (AUTHENTICATED ACCESS)
            ========================================================================= */}
        <div className="rounded-2xl border border-white/15 bg-black/90 p-5 sm:p-6 text-left">
          <MemberChroniclesSection compact onContactClick={() => onNavigate('/media')} />
        </div>

      </div>

      {/* =========================================================================
          EDIT PROFILE MODAL
          ========================================================================= */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-neutral-900 border border-amber-500/30 rounded-2xl max-w-lg w-full p-6 text-left relative shadow-2xl max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsEditModalOpen(false)}
              className="absolute top-5 right-5 text-neutral-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-bold text-white uppercase tracking-wide font-['Space_Grotesk'] mb-4 flex items-center gap-2">
              <Edit3 className="w-5 h-5 text-amber-400" />
              <span>Edit Credentials</span>
            </h3>

            <form onSubmit={handleSaveProfile} className="space-y-4 text-xs font-mono">
              <div>
                <label className="text-neutral-400 uppercase block mb-1">Full Name</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-neutral-400 uppercase block mb-1">Phone Number</label>
                <input
                  type="text"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-neutral-400 uppercase block mb-1">Division</label>
                <select
                  value={editDivision}
                  onChange={(e) => setEditDivision(e.target.value as EngineeringDivision)}
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:border-amber-500"
                >
                  <option value="Aeris">Aeris Division (Aerospace &amp; UAVs)</option>
                  <option value="Velocis">Velocis Division (Ground Mobility)</option>
                  <option value="Ignis">Ignis Division (Biomech &amp; Robotics)</option>
                </select>
              </div>

              <div>
                <label className="text-neutral-400 uppercase block mb-1">Subsystem Specialization</label>
                <input
                  type="text"
                  value={editSubsystem}
                  onChange={(e) => setEditSubsystem(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-neutral-400 uppercase block mb-1">Bio</label>
                <textarea
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  rows={3}
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:border-amber-500 font-sans"
                />
              </div>

              <div>
                <label className="text-neutral-400 uppercase block mb-1">Upload Photo</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="w-full text-neutral-400 text-xs"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-neutral-700 text-neutral-300 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-amber-500 text-black font-bold uppercase tracking-wider cursor-pointer"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
