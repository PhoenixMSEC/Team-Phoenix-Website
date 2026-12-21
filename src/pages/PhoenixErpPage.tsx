import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { PhoenixErpShell } from '../components/erp/PhoenixErpShell';
import { ErpOverviewModule } from '../components/erp/modules/ErpOverviewModule';
import { ErpProjectsModule } from '../components/erp/modules/ErpProjectsModule';
import { ErpInventoryModule } from '../components/erp/modules/ErpInventoryModule';
import { ErpEventsModule } from '../components/erp/modules/ErpEventsModule';
import { ErpReportsModule } from '../components/erp/modules/ErpReportsModule';
import { UnifiedLedgerSuite } from '../components/connect/UnifiedLedgerSuite';
import { EmailCommunicationRegister } from '../components/connect/EmailCommunicationRegister';
import { EmailComposerModal } from '../components/connect/EmailComposerModal';
import { HierarchyDelegationSuite } from '../components/dashboard/HierarchyDelegationSuite';
import { CredentialAdminSuite } from '../components/connect/CredentialAdminSuite';
import { MemberAchievementsSuite } from '../components/connect/MemberAchievementsSuite';
import { PermanentMemberProfileView } from '../components/profile/PermanentMemberProfileView';
import { NewMemberOnboardingGuide } from '../components/dashboard/NewMemberOnboardingGuide';
import { ErpAppointmentsManager } from '../components/erp/modules/ErpAppointmentsManager';
import { OfficeBearerAdminSuite } from '../components/dashboard/OfficeBearerAdminSuite';
import { ExecutiveFacultyLandingPage } from '../components/dashboard/ExecutiveFacultyLandingPage';
import { CentralItAdminSuite } from '../components/dashboard/CentralItAdminSuite';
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
import { ConnectedAccountsSuite } from '../components/connect/ConnectedAccountsSuite';
import { PublishAndSyncModal } from '../components/connect/PublishAndSyncModal';
import { CollegiateExecutiveConsole } from '../components/dashboard/CollegiateExecutiveConsole';
import { PhoenixFlightDeck } from '../components/flightdeck/PhoenixFlightDeck';
import { MissionTimeline } from '../components/flightdeck/MissionTimeline';
import { loadPersistentDatabase, savePersistentDatabase, PhoenixDatabaseSchema } from '../server/databaseStore';
import { useAuth } from '../context/AuthContext';
import { ErpModuleId } from '../types/erp';
import { soundEngine } from '../utils/soundEngine';
import { 
  ShieldCheck, 
  Users, 
  AlertTriangle, 
  Handshake, 
  Building2, 
  CheckCircle2, 
  Layers, 
  ExternalLink,
  Lock,
  Plus,
  Send,
  Sparkles,
  Bell,
  FolderGit2,
  FileText,
  Key,
  ShieldAlert,
  Search,
  Check,
  Calendar,
  Clock,
  Download,
  Eye,
  Filter,
  CheckSquare,
  Gauge,
  Activity,
  Rocket
} from 'lucide-react';

interface PhoenixErpPageProps {
  initialModule?: ErpModuleId;
  onNavigate: (path: string) => void;
  onOpenProspectus?: () => void;
  onOpenLoginModal?: () => void;
}

export const PhoenixErpPage: React.FC<PhoenixErpPageProps> = ({
  initialModule = 'overview',
  onNavigate,
  onOpenProspectus,
  onOpenLoginModal
}) => {
  const { user, switchSimulatedRole, loginWithDemo, loginAsStaffAdvisor, logout } = useAuth();
  const [db, setDb] = useState<PhoenixDatabaseSchema>(() => loadPersistentDatabase());
  const [activeModule, setActiveModule] = useState<ErpModuleId>(initialModule);
  const [overviewMode, setOverviewMode] = useState<'cockpit' | 'executive' | 'operations'>('cockpit');
  const [isPublishSyncModalOpen, setIsPublishSyncModalOpen] = useState(false);
  
  // Notification filter state
  const [notifCategoryFilter, setNotifCategoryFilter] = useState<string>('ALL');

  // Communication sub-tab state
  const [commSubTab, setCommSubTab] = useState<'email' | 'directives' | 'secretariat'>('email');

  // Documents search state
  const [docSearch, setDocSearch] = useState('');

  // Email composer modal state for communication module
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [emailContext, setEmailContext] = useState<any>(undefined);

  // Grievance submission modal for students
  const [isGrievanceModalOpen, setIsGrievanceModalOpen] = useState(false);
  const [grievanceSubject, setGrievanceSubject] = useState('');
  const [grievanceCategory, setGrievanceCategory] = useState<any>('FACILITY_MACHINE_TIME');
  const [grievanceDesc, setGrievanceDesc] = useState('');
  const [grievanceConfidential, setGrievanceConfidential] = useState(true);

  // Sync DB on updates
  const refreshDb = () => {
    setDb(loadPersistentDatabase());
  };

  useEffect(() => {
    const handleDbUpdate = (e: any) => {
      if (e.detail) setDb(e.detail);
    };
    window.addEventListener('phoenix_db_updated', handleDbUpdate);
    return () => window.removeEventListener('phoenix_db_updated', handleDbUpdate);
  }, []);

  useEffect(() => {
    if (activeModule === 'publish-sync') {
      setIsPublishSyncModalOpen(true);
      setActiveModule('overview');
    }
  }, [activeModule]);

  if (!user) {
    return (
      <div className="min-h-screen bg-[#07090E] text-[#f7f6f2] flex flex-col font-mono selection:bg-amber-500 selection:text-black relative">
        <Navbar 
          currentPath="/dashboard" 
          onNavigate={onNavigate} 
          onOpenProspectus={onOpenProspectus || (() => onNavigate('/partnerships'))} 
          onOpenLoginModal={onOpenLoginModal} 
        />
        
        <div className="flex-1 flex items-center justify-center p-4 pt-32 pb-20 relative z-10">
          <div className="p-8 rounded-3xl bg-black/80 backdrop-blur-xl border border-white/10 text-center space-y-5 max-w-md shadow-2xl">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto text-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.2)]">
              <Lock className="w-7 h-7 text-[#F26A21]" />
            </div>
            <div>
              <span className="text-[10px] text-amber-400 uppercase tracking-widest font-mono font-bold">
                INSTITUTIONAL ACCESS GATEWAY
              </span>
              <h2 className="text-2xl font-black font-anton text-white tracking-wider uppercase mt-1">
                Collegiate Workspace Access
              </h2>
              <p className="text-xs text-white/60 leading-relaxed mt-2 font-sans">
                Authentication required to access the unified Team Phoenix dashboard and engineering operating system. Please authenticate with your institutional credentials.
              </p>
            </div>
            <div className="space-y-2.5 pt-2">
              {onOpenLoginModal && (
                <>
                  <button
                    onClick={() => {
                      soundEngine.playClick();
                      onOpenLoginModal();
                    }}
                    className="w-full py-3 rounded-full bg-[#F26A21] hover:bg-orange-500 text-black font-black text-xs uppercase tracking-wider transition-all cursor-pointer shadow-lg shadow-orange-950/40 hover:scale-[1.02] active:scale-95"
                  >
                    Sign In with Institutional ID
                  </button>
                  <button
                    onClick={() => {
                      soundEngine.playClick();
                      onOpenLoginModal();
                    }}
                    className="w-full py-2.5 rounded-full bg-black/40 hover:bg-white/10 border border-white/20 text-white text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
                  >
                    Register New Account
                  </button>
                </>
              )}
              <button
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('/');
                }}
                className="w-full py-2 text-white/50 hover:text-white text-xs transition-colors cursor-pointer"
              >
                Return to Public Website
              </button>
            </div>
          </div>
        </div>

        <Footer 
          onNavigate={onNavigate} 
          onOpenProspectus={onOpenProspectus || (() => onNavigate('/partnerships'))} 
        />
      </div>
    );
  }

  const roleId = user.officeBearerRoleId || user.userTier || 'member';
  const isFaculty = roleId === 'faculty-coordinator' || user.email.toLowerCase() === 'jthanik@mepcoeng.ac.in';
  const isItAdmin = roleId === 'it-administrator' || user.email.toLowerCase() === 'it.admin@mepcoeng.ac.in';
  const isExecutive = roleId === 'chairperson' || roleId === 'executive-chair' || roleId === 'vice-chairperson';
  const isSecretariat = roleId === 'secretary' || roleId === 'joint-secretary';
  const isFinance = roleId === 'treasurer' || roleId === 'head-finance';
  const isOperations = roleId === 'head-operations' || roleId === 'head-resource-mgmt';
  const isMembership = roleId === 'membership-chair' || roleId === 'head-human-capital';
  const isPublicity = roleId === 'publicity-chair' || roleId === 'head-external-relations';
  const isPrograms = roleId === 'program-chair' || roleId === 'reception-chair';
  const isTechnical = roleId === 'head-technical-affairs';
  const isExternal = user.userTier === 'external' || (roleId as string) === 'external-participant';

  const handleOpenComposer = (opts?: any) => {
    soundEngine.playClick();
    setEmailContext(opts);
    setIsEmailModalOpen(true);
  };

  const handleSubmitGrievance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!grievanceSubject || !grievanceDesc) return;
    soundEngine.playClick();

    const newGrievance = {
      id: `GRV-${Date.now().toString().slice(-4)}`,
      caseRef: `GRV-2026-${String((db.grievances?.length || 0) + 1).padStart(3, '0')}`,
      submittedByUserId: user.id,
      submittedByName: user.fullName,
      submittedByRollNo: user.rollNo,
      category: grievanceCategory,
      subject: grievanceSubject,
      description: grievanceDesc,
      dateFiled: new Date().toISOString().split('T')[0],
      isConfidential: grievanceConfidential,
      assignedReviewerRole: 'FACULTY_COORDINATOR' as any,
      status: 'FILED' as any
    };

    const updatedDb = { ...db };
    if (!updatedDb.grievances) updatedDb.grievances = [];
    updatedDb.grievances.unshift(newGrievance);
    savePersistentDatabase(updatedDb);

    setIsGrievanceModalOpen(false);
    setGrievanceSubject('');
    setGrievanceDesc('');
    refreshDb();
  };

  const markAllNotificationsRead = () => {
    soundEngine.playClick();
    const updated = { ...db };
    if (updated.erpNotifications) {
      updated.erpNotifications = updated.erpNotifications.map(n => ({ ...n, isRead: true }));
      savePersistentDatabase(updated);
      refreshDb();
    }
  };

  return (
    <PhoenixErpShell
      user={user}
      db={db}
      activeModule={activeModule}
      onSelectModule={setActiveModule}
      onNavigateHome={() => onNavigate('/')}
      onOpenPublishSync={() => setIsPublishSyncModalOpen(true)}
      onOpenProspectus={onOpenProspectus}
      onOpenLoginModal={onOpenLoginModal}
      onLogout={() => {
        logout();
        onNavigate('/');
      }}
    >
      {/* =========================================================================
          CATEGORY 1: PERSONAL WORKSPACE
          ========================================================================= */}

      {/* 1A. MY DASHBOARD / PHOENIX FLIGHT DECK */}
      {activeModule === 'overview' && (
        <PhoenixFlightDeck
          user={user}
          db={db}
          onNavigateSection={(sec) => setActiveModule(sec as ErpModuleId)}
          onRefreshDb={refreshDb}
          onOpenPublishSync={() => setIsPublishSyncModalOpen(true)}
          onOpenProspectus={onOpenProspectus || (() => onNavigate('/partnerships'))}
        />
      )}

      {/* 1B. ORGANISATION STATUS */}
      {activeModule === 'status' && (
        <ExecutiveFacultyLandingPage
          user={user}
          db={db}
          onNavigateSection={(sec) => setActiveModule(sec as ErpModuleId)}
          onRefreshDb={refreshDb}
        />
      )}

      {/* 1C. NOTIFICATIONS */}
      {activeModule === 'notifications' && (
        <div className="space-y-6 text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-neutral-800 gap-3">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-orange-400 uppercase tracking-widest font-bold mb-1">
                <Bell className="w-4 h-4" />
                <span>INSTITUTIONAL NOTIFICATIONS LOG</span>
              </div>
              <h2 className="text-2xl font-bold text-white font-['Space_Grotesk']">
                System Alerts &amp; Administrative Bulletins
              </h2>
              <p className="text-xs text-neutral-400 mt-1">
                Formal notifications issued by Faculty Advisory, Executive Council, and Automated Reconciliation Engines.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={markAllNotificationsRead}
                className="px-3.5 py-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>Mark All Read</span>
              </button>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {['ALL', 'GOVERNANCE', 'FINANCE', 'R&D', 'INVENTORY', 'COMPLIANCE'].map(cat => (
              <button
                key={cat}
                onClick={() => setNotifCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors cursor-pointer ${
                  notifCategoryFilter === cat
                    ? 'bg-[#F26A21] text-black font-bold'
                    : 'bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Notifications List */}
          <div className="space-y-2.5">
            {(db.erpNotifications || [])
              .filter(n => notifCategoryFilter === 'ALL' || n.category === notifCategoryFilter)
              .map(n => (
                <div
                  key={n.id}
                  className={`p-4 rounded-xl border transition-all ${
                    n.isRead 
                      ? 'bg-[#14171C]/60 border-neutral-800/80' 
                      : 'bg-[#14171C] border-orange-500/40 shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-mono text-orange-400 font-bold text-[11px]">{n.category}</span>
                    <span className="text-neutral-500 text-[11px] font-mono flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {n.timestamp}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white font-['Space_Grotesk']">{n.title}</h4>
                  <p className="text-xs text-neutral-400 mt-1 leading-relaxed">{n.message}</p>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          CATEGORY 2: GOVERNANCE
          ========================================================================= */}

      {/* 2A. OFFICE BEARERS */}
      {activeModule === 'office-bearers' && (
        <OfficeBearerAdminSuite
          db={db}
          onRefreshDb={refreshDb}
          currentUserEmail={user.email}
          initialTab="roster"
        />
      )}

      {/* 2B. ROLE ADMINISTRATION */}
      {activeModule === 'appointments' && (
        <ErpAppointmentsManager
          user={user}
          db={db}
          onRefreshDb={refreshDb}
          initialTab="roster"
        />
      )}

      {/* 2C. TENURE & HANDOVER */}
      {activeModule === 'tenure' && (
        <ErpAppointmentsManager
          user={user}
          db={db}
          onRefreshDb={refreshDb}
          initialTab="succession"
        />
      )}

      {/* 2D. ORGANISATIONAL STRUCTURE & HIERARCHY TREE */}
      {(activeModule === 'hierarchy' || activeModule === 'org') && (
        <ErpAppointmentsManager
          user={user}
          db={db}
          onRefreshDb={refreshDb}
          initialTab="hierarchy"
        />
      )}

      {/* 2E. AUDIT HISTORY */}
      {activeModule === 'audit' && (
        <OfficeBearerAdminSuite
          db={db}
          onRefreshDb={refreshDb}
          currentUserEmail={user.email}
          initialTab="audit"
        />
      )}

      {/* =========================================================================
          CATEGORY 3: OPERATIONS
          ========================================================================= */}

      {/* 3A. PROJECTS & R&D */}
      {activeModule === 'projects' && (
        <ErpProjectsModule
          user={user}
          db={db}
          onRefreshDb={refreshDb}
        />
      )}

      {/* 3B. DIVISIONS */}
      {activeModule === 'divisions' && (
        <ErpProjectsModule
          user={user}
          db={db}
          onRefreshDb={refreshDb}
        />
      )}

      {/* 3C. COMPETITIONS */}
      {activeModule === 'competitions' && (
        <ErpEventsModule
          user={user}
          db={db}
          onRefreshDb={refreshDb}
        />
      )}

      {/* 3D. EVENTS & ACTIVITIES */}
      {activeModule === 'events' && (
        <ErpEventsModule
          user={user}
          db={db}
          onRefreshDb={refreshDb}
        />
      )}

      {/* 3E. TASK MANAGEMENT */}
      {activeModule === 'tasks' && (
        <div className="space-y-6 text-left">
          <div className="pb-4 border-b border-neutral-800">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-widest font-bold mb-1">
              <CheckSquare className="w-4 h-4" />
              <span>OPERATIONS &bull; DELEGATED TASKS</span>
            </div>
            <h2 className="text-2xl font-bold text-white font-['Space_Grotesk']">
              Subordinate Task Assignments &amp; Deliverables
            </h2>
            <p className="text-xs text-neutral-400 mt-1">
              Cross-portfolio task tracking, peer reviews, milestone deliverables, and progress verification.
            </p>
          </div>

          <HierarchyDelegationSuite
            db={db}
            currentUser={{
              id: user.id,
              fullName: user.fullName,
              email: user.email,
              role: user.role,
              isFaculty
            }}
            onRefreshDb={refreshDb}
            onNavigate={onNavigate}
          />
        </div>
      )}

      {/* 3F. MISSION TIMELINE & ROADMAP (DEDICATED SUBPAGE) */}
      {(activeModule === 'timeline' || activeModule === 'roadmap') && (
        <div className="space-y-6 text-left">
          <MissionTimeline
            user={user}
            db={db}
            onNavigateSection={(sec) => setActiveModule(sec as ErpModuleId)}
          />
        </div>
      )}

      {/* =========================================================================
          CATEGORY 4: FINANCE
          ========================================================================= */}

      {/* 4A. FINANCIAL OVERVIEW */}
      {(activeModule === 'finances' || activeModule === 'finance') && (
        <UnifiedLedgerSuite
          db={db}
          currentUser={{
            id: user.id,
            fullName: user.fullName,
            email: user.email,
            role: user.role,
            isFaculty
          }}
          onRefreshDb={refreshDb}
        />
      )}

      {/* 4B. TRANSACTIONS & LEDGER */}
      {activeModule === 'ledger' && (
        <UnifiedLedgerSuite
          db={db}
          currentUser={{
            id: user.id,
            fullName: user.fullName,
            email: user.email,
            role: user.role,
            isFaculty
          }}
          onRefreshDb={refreshDb}
        />
      )}

      {/* 4C. BUDGETS & VOUCHERS */}
      {activeModule === 'budgets' && (
        <UnifiedLedgerSuite
          db={db}
          currentUser={{
            id: user.id,
            fullName: user.fullName,
            email: user.email,
            role: user.role,
            isFaculty
          }}
          onRefreshDb={refreshDb}
        />
      )}

      {/* 4D. PROCUREMENT & ASSETS */}
      {activeModule === 'inventory' && (
        <ErpInventoryModule
          user={user}
          db={db}
          onRefreshDb={refreshDb}
        />
      )}

      {/* 4E. SPONSORSHIP & FUNDING */}
      {activeModule === 'partnerships' && (
        <div className="space-y-6 text-left">
          <div className="pb-4 border-b border-neutral-800">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-pink-400 uppercase tracking-widest font-bold mb-1">
              <Handshake className="w-4 h-4" />
              <span>FINANCE &bull; CORPORATE PATRONS, SPONSORSHIPS &amp; MoUs</span>
            </div>
            <h2 className="text-2xl font-bold text-white font-['Space_Grotesk']">
              Industrial Partnership Deliverables CRM
            </h2>
            <p className="text-xs text-neutral-400 mt-1">
              Corporate patrons pipeline, software licenses (ANSYS, SolidWorks, MathWorks), and vehicle branding deliverables.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { name: 'ANSYS India Pvt. Ltd.', tier: 'Title Computational Patron', value: '₹14.5L Software Licenses', deliverables: 'Front wing logo & research paper citation', status: 'ACTIVE_MOU' },
              { name: 'Dassault Systèmes / SolidWorks', tier: 'CAD Modeling Partner', value: '60 Education Network Seats', deliverables: 'Nosecone badge & campus workshop branding', status: 'ACTIVE_MOU' },
              { name: 'MathWorks India', tier: 'Simulation & Model-Based Design', value: 'Simulink / MATLAB Flight Licenses', deliverables: 'Telemetry attribution & flight algorithms', status: 'ACTIVE_MOU' },
              { name: 'Tube Investments of India (TII)', tier: 'Raw Materials Patron', value: '₹1.5L Seamless 4130 Tube Stock', deliverables: 'Chassis side-pod branding & tech report', status: 'PIPELINE' }
            ].map((sp, i) => (
              <div key={i} className="p-5 rounded-xl bg-[#14171C] border border-neutral-800 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-pink-400 font-bold uppercase">{sp.tier}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-mono">
                    {sp.status}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white font-['Space_Grotesk']">{sp.name}</h3>
                <div className="text-xs text-neutral-400 space-y-1">
                  <div><strong className="text-neutral-500">Grant Value:</strong> {sp.value}</div>
                  <div><strong className="text-neutral-500">Deliverables:</strong> {sp.deliverables}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          CATEGORY 5: PEOPLE
          ========================================================================= */}

      {/* 5A. MEMBER DIRECTORY */}
      {activeModule === 'people' && (
        <div className="space-y-6 text-left">
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-neutral-800 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-widest font-bold mb-1">
                <Users className="w-4 h-4" />
                <span>PEOPLE &bull; CADET ROSTER &amp; PROFESSIONAL CREDENTIALS</span>
              </div>
              <h2 className="text-2xl font-bold text-white font-['Space_Grotesk']">
                Collegiate Member Administration
              </h2>
              <p className="text-xs text-neutral-400 mt-1">
                Active engineering members, verified department roll numbers, and official clearance levels.
              </p>
            </div>
          </div>

          {/* Cadets Roster Table */}
          <div className="rounded-xl bg-[#14171C] border border-neutral-800 overflow-hidden shadow-sm">
            <div className="p-4 border-b border-neutral-800 flex items-center justify-between">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                SAEINDIA Collegiate Cadets Roster ({db.users?.length || 0})
              </h3>
              <span className="text-[11px] text-neutral-500 font-mono">Session 2026–2027</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-neutral-900/90 text-neutral-400 text-[10px] uppercase font-mono">
                  <tr>
                    <th className="p-3">Roll No</th>
                    <th className="p-3">Cadet Name</th>
                    <th className="p-3">Department</th>
                    <th className="p-3">Division</th>
                    <th className="p-3">Subsystem Focus</th>
                    <th className="p-3">Clearance</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800 text-neutral-200">
                  {db.users?.map(u => (
                    <tr key={u.id} className="hover:bg-neutral-900/40">
                      <td className="p-3 font-mono text-cyan-400 font-bold">{u.rollNo || 'FACULTY'}</td>
                      <td className="p-3 font-bold text-white">{u.fullName}</td>
                      <td className="p-3 text-neutral-400">{u.department}</td>
                      <td className="p-3 text-orange-400">{u.division || 'Central Advisory'}</td>
                      <td className="p-3 text-neutral-300">{u.subsystem || 'Executive Directorate'}</td>
                      <td className="p-3">
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-neutral-800 text-neutral-300 border border-neutral-700">
                          {u.division ? 'Tier 2 (Cadet)' : 'Tier 1 (Standard)'}
                        </span>
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                          {u.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 5B. RECRUITMENT & ONBOARDING */}
      {activeModule === 'recruitment' && (
        <NewMemberOnboardingGuide user={user} onNavigate={onNavigate} />
      )}

      {/* 5C. TRAINING & CLEARANCES */}
      {activeModule === 'clearances' && (
        <div className="space-y-6 text-left">
          {isFaculty ? (
            <CredentialAdminSuite
              db={db}
              currentUser={{
                id: user.id,
                fullName: user.fullName,
                email: user.email,
                role: user.role,
                isFaculty
              }}
              onRefreshDb={refreshDb}
              onNavigate={onNavigate}
            />
          ) : (
            <MemberAchievementsSuite
              db={db}
              currentUser={{
                id: user.id,
                fullName: user.fullName,
                email: user.email,
                rollNo: user.rollNo,
                department: user.department,
                division: user.division
              }}
              onRefreshDb={refreshDb}
              onNavigate={onNavigate}
            />
          )}
        </div>
      )}

      {/* 5D. PERMANENT PROFILE */}
      {activeModule === 'profile' && (
        <PermanentMemberProfileView
          profile={user}
          db={db}
          isSelf={true}
          onNavigate={onNavigate}
          onOpenPublishSync={() => setIsPublishSyncModalOpen(true)}
        />
      )}

      {/* 5E. CONNECTED ACCOUNT CENTRE */}
      {activeModule === 'connected-accounts' && (
        <ConnectedAccountsSuite
          user={user}
          onOpenPublishSync={() => setIsPublishSyncModalOpen(true)}
        />
      )}

      {/* =========================================================================
          CATEGORY 6: ADMINISTRATION
          ========================================================================= */}

      {/* 6A. GRIEVANCE REDRESSAL */}
      {activeModule === 'grievance' && (
        <div className="space-y-6 text-left">
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-neutral-800 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-red-400 uppercase tracking-widest font-bold mb-1">
                <AlertTriangle className="w-4 h-4" />
                <span>ADMINISTRATION &bull; CONFIDENTIAL GRIEVANCE REDRESSAL</span>
              </div>
              <h2 className="text-2xl font-bold text-white font-['Space_Grotesk']">
                Faculty Advisor Redressal Desk
              </h2>
              <p className="text-xs text-neutral-400 mt-1">
                Direct confidential mediation by Faculty Coordinator Dr. J. Thanikachalam. Total identity protection against retaliation.
              </p>
            </div>

            <button
              onClick={() => { soundEngine.playClick(); setIsGrievanceModalOpen(true); }}
              className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>File Confidential Grievance</span>
            </button>
          </div>

          {/* Grievance Cases List */}
          <div className="rounded-xl border border-neutral-800 bg-[#14171C] overflow-hidden">
            <div className="p-4 border-b border-neutral-800 flex items-center justify-between">
              <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                {isFaculty ? 'Authoritative Faculty Redressal Docket' : 'Your Submitted Cases'}
              </span>
              <span className="text-[10px] text-red-400 font-bold font-mono">STRICT ACCESS ISOLATION ACTIVE</span>
            </div>

            <div className="divide-y divide-neutral-800">
              {(!db.grievances || db.grievances.length === 0) ? (
                <div className="p-8 text-center text-neutral-500 text-xs">
                  No grievances currently registered. All operations running normally.
                </div>
              ) : (
                db.grievances.map(grv => {
                  const canView = isFaculty || grv.submittedByUserId === user.id;
                  if (!canView) return null;

                  return (
                    <div key={grv.id} className="p-4 space-y-2 hover:bg-neutral-900/40">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-red-400 font-bold">{grv.caseRef}</span>
                          <span className="px-1.5 py-0.5 rounded bg-red-500/10 text-red-300 text-[10px] border border-red-500/30">
                            {grv.category}
                          </span>
                          {grv.isConfidential && (
                            <span className="px-1.5 py-0.5 rounded bg-neutral-800 text-orange-400 text-[10px] font-mono">
                              CONFIDENTIAL
                            </span>
                          )}
                        </div>
                        <span className="font-bold text-orange-400 font-mono text-[11px]">{grv.status}</span>
                      </div>

                      <h4 className="text-sm font-bold text-white font-['Space_Grotesk']">{grv.subject}</h4>
                      <p className="text-xs text-neutral-400 leading-relaxed">{grv.description}</p>
                      
                      <div className="text-[10px] text-neutral-500 flex justify-between pt-1 font-mono">
                        <span>Filed on {grv.dateFiled} by {isFaculty ? `${grv.submittedByName} (${grv.submittedByRollNo})` : 'You'}</span>
                        <span className="text-cyan-400">Assigned: Senior Staff Advisor Dr. J. Thanikachalam</span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* 6B. DOCUMENTS & RECORDS */}
      {activeModule === 'documents' && (
        <div className="space-y-6 text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-neutral-800 gap-3">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-blue-400 uppercase tracking-widest font-bold mb-1">
                <FolderGit2 className="w-4 h-4" />
                <span>ADMINISTRATION &bull; OFFICIAL RECORDS &amp; CHARTER</span>
              </div>
              <h2 className="text-2xl font-bold text-white font-['Space_Grotesk']">
                Institutional Document Repository &amp; Circulars
              </h2>
              <p className="text-xs text-neutral-400 mt-1">
                SAEINDIA Collegiate Club Constitution, Machining SOPs, Financial Sanctions, and Safety Mandates.
              </p>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search documents..."
                value={docSearch}
                onChange={e => setDocSearch(e.target.value)}
                className="w-full bg-[#14171C] border border-neutral-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-blue-500/50"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: 'TEAM PHOENIX CONSTITUTIONAL CHARTER', code: 'CHARTER-2026-V4', category: 'Governance', size: '2.4 MB', date: '2026-08-15', desc: '13 Chapters & 84 Articles ratified under Mepco Schlenk Engineering College.' },
              { title: 'ADVANCED MACHINING BAY SOP', code: 'SOP-MECH-081', category: 'Safety & Workshop', size: '1.1 MB', date: '2026-09-02', desc: 'Operational safety protocols for 5-Axis CNC, Wire EDM, and heat treatment furnaces.' },
              { title: 'CHAPTER VIII FINANCIAL SANCTIONS PROTOCOL', code: 'FIN-REG-014', category: 'Finance', size: '640 KB', date: '2026-09-10', desc: 'Double-entry voucher processing, expenditure thresholds, and faculty audit signoffs.' },
              { title: 'HIGH-VOLTAGE POWERTRAIN SAFETY RULES', code: 'ELEC-SAFE-007', category: 'Safety & Battery', size: '890 KB', date: '2026-10-04', desc: '400V accumulator isolation, tractive system master switch procedures, and PPE requirements.' },
              { title: 'SAEINDIA BAJA 2027 RULEBOOK & SPECIFICATIONS', code: 'SAE-BAJA-2027', category: 'Competitions', size: '4.8 MB', date: '2026-10-18', desc: 'National technical regulation handbook for single-seat off-road vehicle fabrication.' },
              { title: 'COLLEGIATE CADET CODE OF CONDUCT', code: 'HR-CODE-002', category: 'Administration', size: '410 KB', date: '2026-08-20', desc: 'Professional ethics, academic attendance balance, and laboratory conduct standards.' }
            ].filter(d => !docSearch || d.title.toLowerCase().includes(docSearch.toLowerCase()) || d.desc.toLowerCase().includes(docSearch.toLowerCase()))
             .map((doc, idx) => (
              <div key={idx} className="p-5 rounded-xl bg-[#14171C] border border-neutral-800 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-blue-400 font-mono font-bold text-[10px]">{doc.code}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] bg-neutral-800 text-neutral-300 font-mono">
                    {doc.category}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white font-['Space_Grotesk']">{doc.title}</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">{doc.desc}</p>
                <div className="flex items-center justify-between pt-2 border-t border-neutral-800/80 text-[11px] text-neutral-500 font-mono">
                  <span>{doc.date} &bull; {doc.size}</span>
                  <button 
                    onClick={() => soundEngine.playClick()}
                    className="text-orange-400 hover:text-orange-300 font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6C. INSTITUTIONAL PERMISSIONS */}
      {activeModule === 'permissions' && (
        <div className="space-y-6 text-left">
          <div className="pb-4 border-b border-neutral-800">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-widest font-bold mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>ADMINISTRATION &bull; LABORATORY PERMITS &amp; CLEARANCES</span>
            </div>
            <h2 className="text-2xl font-bold text-white font-['Space_Grotesk']">
              Facility Machining Clearances &amp; Campus Gate Permits
            </h2>
            <p className="text-xs text-neutral-400 mt-1">
              Safety certifications, machine authorization badges, and overnight workshop pass authorisations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { facility: 'Advanced Machining Bay (CNC / Lathe)', status: 'ACTIVE_SANCTIONED', mentor: 'Dr. J. Thanikachalam', cadetsAuthorized: 18, riskLevel: 'HIGH_PRECISION' },
              { facility: 'Avionics & SITL Cleanroom', status: 'ACTIVE_SANCTIONED', mentor: 'Dr. J. Thanikachalam', cadetsAuthorized: 12, riskLevel: 'ESD_SENSITIVE' },
              { facility: 'High Voltage Powertrain Cell', status: 'RESTRICTED_ACCESS', mentor: 'Dr. J. Thanikachalam', cadetsAuthorized: 6, riskLevel: 'HIGH_VOLTAGE' },
              { facility: 'Composite Vacuum Infusion Lab', status: 'ACTIVE_SANCTIONED', mentor: 'Dr. J. Thanikachalam', cadetsAuthorized: 14, riskLevel: 'CHEMICAL_PPE' },
              { facility: 'Chassis Weld & Jig Bay', status: 'ACTIVE_SANCTIONED', mentor: 'Dr. J. Thanikachalam', cadetsAuthorized: 16, riskLevel: 'THERMAL_WELDING' },
              { facility: 'Overnight Gate Pass (22:00 - 06:00)', status: 'SANCTIONED_PERMIT', mentor: 'Head of Mechanical Engg.', cadetsAuthorized: 22, riskLevel: 'CAMPUS_SECURITY' }
            ].map((perm, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-[#14171C] border border-neutral-800 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-emerald-400 font-mono font-bold text-[10px]">{perm.riskLevel}</span>
                  <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-mono">
                    {perm.status}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-white font-['Space_Grotesk']">{perm.facility}</h4>
                <div className="text-xs text-neutral-400 space-y-1">
                  <div><strong className="text-neutral-500">Supervising Faculty:</strong> {perm.mentor}</div>
                  <div><strong className="text-neutral-500">Cadets Cleared:</strong> {perm.cadetsAuthorized} Active</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6D. REPORTS & DOSSIERS */}
      {activeModule === 'reports' && (
        <ErpReportsModule
          user={user}
          db={db}
        />
      )}

      {/* =========================================================================
          CATEGORY 7: SYSTEM
          ========================================================================= */}

      {/* 6B. USER ACCESS CONTROL */}
      {activeModule === 'access' && (
        <CentralItAdminSuite
          db={db}
          onRefreshDb={refreshDb}
          onNavigateSection={(sec) => setActiveModule(sec as ErpModuleId)}
        />
      )}

      {/* 7B. OFFICIAL COMMS, DIRECTIVES & SECRETARIAT */}
      {activeModule === 'communication' && (
        <div className="space-y-6 text-left">
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-neutral-800 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-orange-400 uppercase tracking-widest font-bold mb-1">
                <Send className="w-4 h-4" />
                <span>COMMUNICATIONS &bull; DIRECTIVES, CIRCULARS &amp; EMAIL DISPATCH</span>
              </div>
              <h2 className="text-2xl font-bold text-white font-['Space_Grotesk']">
                Organizational Communications &amp; Directives Center
              </h2>
              <p className="text-xs text-neutral-400 mt-1">
                Official council directives, secretariat minutes of meeting, authenticated email notices, and correspondence audit ledger.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleOpenComposer()}
                className="px-4 py-2 rounded-lg bg-[#F26A21] hover:bg-[#d85816] text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-md shrink-0"
              >
                <Send className="w-4 h-4" />
                <span>Compose Official Email</span>
              </button>
            </div>
          </div>

          {/* Sub-tab Switcher */}
          <div className="flex flex-wrap gap-2 border-b border-neutral-800 pb-3">
            {[
              { id: 'email', label: `Official Email Register (${db.outgoingEmails?.length || 0})` },
              { id: 'directives', label: `Council Directives (${db.councilDirectives?.length || 0})` },
              { id: 'secretariat', label: `Minutes & Circulars (${(db.secretariatMinutes?.length || 0) + (db.secretariatCirculars?.length || 0)})` },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  soundEngine.playClick();
                  setCommSubTab(tab.id as any);
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors cursor-pointer ${
                  commSubTab === tab.id
                    ? 'bg-[#F26A21] text-black font-bold'
                    : 'bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {commSubTab === 'email' && (
            <EmailCommunicationRegister
              db={db}
              currentUser={{
                id: user.id,
                fullName: user.fullName,
                email: user.email,
                role: user.role,
                isFaculty
              }}
              onOpenComposer={handleOpenComposer}
            />
          )}

          {commSubTab === 'directives' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800 flex items-center justify-between text-xs font-mono">
                <span className="text-white font-bold uppercase">Executive Council Directives ({db.councilDirectives?.length || 0})</span>
                <span className="text-neutral-400">Chapter III &bull; Executive Mandate</span>
              </div>

              {(!db.councilDirectives || db.councilDirectives.length === 0) ? (
                <div className="p-8 text-center text-neutral-500 text-xs font-mono rounded-xl bg-[#14171C] border border-neutral-800">
                  No active council directives registered in database.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {db.councilDirectives.map(dir => (
                    <div key={dir.id} className="p-5 rounded-xl bg-[#14171C] border border-neutral-800 space-y-3 font-mono">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#F26A21] font-bold">{dir.id}</span>
                        <div className="flex items-center gap-1.5">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            dir.priority === 'CRITICAL' ? 'bg-red-500/20 text-red-400 border border-red-500/40' :
                            dir.priority === 'HIGH' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' :
                            'bg-neutral-800 text-neutral-300'
                          }`}>
                            {dir.priority}
                          </span>
                          <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                            {dir.status}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm font-sans text-white leading-relaxed">{dir.text}</p>
                      <div className="pt-2 border-t border-neutral-800/80 text-[10px] text-neutral-400 flex items-center justify-between">
                        <span>Issued by: <strong className="text-neutral-200">{dir.issuedBy}</strong></span>
                        <span>Date: {dir.issuedDate}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {commSubTab === 'secretariat' && (
            <div className="space-y-6">
              {/* Circulars */}
              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800 flex items-center justify-between text-xs font-mono">
                  <span className="text-cyan-400 font-bold uppercase">Published Official Circulars ({db.secretariatCirculars?.length || 0})</span>
                  <span className="text-neutral-400">Issued by Secretariat</span>
                </div>
                {(!db.secretariatCirculars || db.secretariatCirculars.length === 0) ? (
                  <div className="p-6 text-center text-neutral-500 text-xs font-mono rounded-xl bg-[#14171C] border border-neutral-800">
                    No circulars on record.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {db.secretariatCirculars.map(circ => (
                      <div key={circ.id} className="p-4 rounded-xl bg-[#14171C] border border-neutral-800 space-y-2">
                        <div className="flex items-center justify-between text-xs font-mono">
                          <span className="text-cyan-400 font-bold">{circ.circularNo}</span>
                          <span className="text-neutral-500">{circ.date}</span>
                        </div>
                        <h4 className="text-sm font-bold text-white font-['Space_Grotesk']">{circ.title}</h4>
                        <p className="text-xs text-neutral-300 font-sans leading-relaxed">{circ.content}</p>
                        <div className="pt-2 border-t border-neutral-800/80 text-[10px] font-mono text-neutral-400 flex items-center justify-between">
                          <span>Target: <strong className="text-white">{circ.targetAudience}</strong></span>
                          <span>Signed by: {circ.signedBy}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Minutes of Meeting */}
              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800 flex items-center justify-between text-xs font-mono">
                  <span className="text-emerald-400 font-bold uppercase">Minutes of Meeting (MoM) Register ({db.secretariatMinutes?.length || 0})</span>
                  <span className="text-neutral-400">Formal Council Proceedings</span>
                </div>
                {(!db.secretariatMinutes || db.secretariatMinutes.length === 0) ? (
                  <div className="p-6 text-center text-neutral-500 text-xs font-mono rounded-xl bg-[#14171C] border border-neutral-800">
                    No recorded minutes on record.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {db.secretariatMinutes.map(mom => (
                      <div key={mom.id} className="p-5 rounded-xl bg-[#14171C] border border-neutral-800 space-y-3 font-mono">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-emerald-400 font-bold">{mom.meetingRef}</span>
                          <span className="text-neutral-500">{mom.date}</span>
                        </div>
                        <h4 className="text-sm font-bold text-white font-['Space_Grotesk']">{mom.title}</h4>
                        <div className="space-y-1 text-xs font-sans text-neutral-300">
                          <span className="text-[10px] font-mono uppercase text-neutral-400 font-bold block">Key Decisions:</span>
                          <ul className="list-disc list-inside space-y-0.5 text-xs">
                            {mom.decisions.map((dec, i) => (
                              <li key={i}>{dec}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="pt-2 border-t border-neutral-800/80 text-[10px] text-neutral-400 flex items-center justify-between">
                          <span>Chaired by: <strong className="text-white">{mom.chairedBy}</strong></span>
                          <span>{mom.attendeesCount} Present</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* =========================================================================
          GLOBAL MODALS
          ========================================================================= */}

      {/* EMAIL COMPOSER MODAL */}
      <EmailComposerModal
        isOpen={isEmailModalOpen}
        onClose={() => setIsEmailModalOpen(false)}
        currentUser={{
          id: user.id,
          fullName: user.fullName,
          email: user.email,
          role: user.role,
          isFaculty
        }}
        initialContext={emailContext}
        onEmailSent={() => refreshDb()}
      />

      {/* CONFIDENTIAL GRIEVANCE MODAL */}
      {isGrievanceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm select-none font-sans">
          <div className="bg-[#14171C] border border-red-500/40 rounded-2xl max-w-lg w-full p-6 text-left space-y-4 shadow-2xl relative text-xs text-white">
            <h3 className="text-base font-bold text-white font-['Space_Grotesk'] flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-500" />
              <span>Submit Confidential Grievance to Faculty Coordinator</span>
            </h3>
            <p className="text-neutral-400 text-xs leading-relaxed">
              Encrypted directly for Dr. J. Thanikachalam. No student office bearer will have access to this record.
            </p>

            <form onSubmit={handleSubmitGrievance} className="space-y-3.5">
              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1 font-mono">Subject</label>
                <input
                  type="text"
                  placeholder="e.g. Lab machine-time conflict in Advanced Bay"
                  value={grievanceSubject}
                  onChange={e => setGrievanceSubject(e.target.value)}
                  required
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1 font-mono">Category</label>
                <select
                  value={grievanceCategory}
                  onChange={e => setGrievanceCategory(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-red-500"
                >
                  <option value="FACILITY_MACHINE_TIME">Facility &amp; Machine-Time Clash</option>
                  <option value="ACADEMIC_CLASH">Academic Clash with Workshop Hours</option>
                  <option value="WELFARE_LOGISTICS">Welfare &amp; Travel Logistics</option>
                  <option value="SAFETY_CONCERN">Lab Safety Concern</option>
                  <option value="INTERPERSONAL_MEDIATION">Interpersonal Mediation</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1 font-mono">Details</label>
                <textarea
                  rows={4}
                  placeholder="Provide specific factual details..."
                  value={grievanceDesc}
                  onChange={e => setGrievanceDesc(e.target.value)}
                  required
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="pt-3 border-t border-neutral-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsGrievanceModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-xs font-bold transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Submit Encrypted Case
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* GLOBAL PUBLISH & SYNC MODAL */}
      <PublishAndSyncModal
        isOpen={isPublishSyncModalOpen}
        onClose={() => setIsPublishSyncModalOpen(false)}
        user={user}
      />
    </PhoenixErpShell>
  );
};
