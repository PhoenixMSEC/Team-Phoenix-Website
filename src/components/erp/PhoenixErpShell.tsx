import React, { useState, useMemo } from 'react';
import { 
  Rocket,
  User,
  Share2,
  ShieldCheck,
  Cpu,
  Award,
  DollarSign,
  Layers,
  FolderGit2,
  Gamepad2,
  Volume2,
  VolumeX,
  Sparkles,
  LogOut,
  ExternalLink,
  CheckCircle2,
  ChevronRight,
  Bell,
  Building,
  Check,
  Clock,
  AlertTriangle,
  BookOpen,
  Package,
  Handshake,
  Users,
  UserPlus,
  Mail,
  Calendar,
  CheckSquare,
  ShieldAlert,
  BarChart3,
  FileText,
  UserCheck,
  History,
  TrendingUp,
  X
} from 'lucide-react';
import { PilotProfile } from '../../types/auth';
import { PhoenixDatabaseSchema } from '../../server/databaseStore';
import { ErpModuleId } from '../../types/erp';
import { soundEngine } from '../../utils/soundEngine';
import { Navbar } from '../Navbar';
import { Footer } from '../Footer';
import { OfflineArcadeModal } from '../OfflineArcadeModal';

export interface MasterNavCategory {
  id: string;
  label: string;
  icon: any;
  primaryModuleId: ErpModuleId;
  subModules: {
    id: ErpModuleId;
    label: string;
    icon: any;
    badge?: number;
  }[];
}

interface PhoenixErpShellProps {
  user: PilotProfile;
  db: PhoenixDatabaseSchema;
  activeModule: ErpModuleId;
  onSelectModule: (mod: ErpModuleId) => void;
  onNavigateHome: () => void;
  onLogout?: () => void;
  onOpenPublishSync?: () => void;
  onOpenProspectus?: () => void;
  onOpenLoginModal?: () => void;
  children: React.ReactNode;
}

export const PhoenixErpShell: React.FC<PhoenixErpShellProps> = ({
  user,
  db,
  activeModule,
  onSelectModule,
  onNavigateHome,
  onLogout,
  onOpenPublishSync,
  onOpenProspectus,
  onOpenLoginModal,
  children
}) => {
  const [isAudioActive, setIsAudioActive] = useState<boolean>(!soundEngine.getMuted());
  const [isOfflineArcadeOpen, setIsOfflineArcadeOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  // Unread notifications & operational badge counts
  const notifications = db.erpNotifications || [];
  const unreadNotifCount = notifications.filter(n => !n.isRead).length;
  const pendingVouchers = db.vouchers?.filter(v => v.status === 'TREASURER_VERIFIED' || v.status === 'SUBMITTED_TO_TREASURER').length || 0;
  const isFaculty = user.email === 'jthanik@mepcoeng.ac.in' || (user.role && user.role.toLowerCase().includes('faculty'));
  const pendingGrievances = isFaculty ? (db.grievances?.filter(g => g.status === 'FILED' || g.status === 'UNDER_REVIEW').length || 0) : 0;
  const activeCheckouts = db.checkouts?.filter(c => c.status === 'ACTIVE_BORROWED').length || 0;

  // Master Categories mapped directly to base site styling
  const MASTER_CATEGORIES: MasterNavCategory[] = useMemo(() => [
    {
      id: 'cockpit',
      label: 'DASHBOARD',
      icon: Rocket,
      primaryModuleId: 'overview',
      subModules: []
    },
    {
      id: 'profile',
      label: 'MY PROFILE',
      icon: User,
      primaryModuleId: 'profile',
      subModules: [
        { id: 'profile', label: 'Profile Dossier', icon: User },
        { id: 'connected-accounts', label: 'Connected Accounts', icon: Share2 }
      ]
    },
    {
      id: 'sync',
      label: 'CONNECTED ACCOUNTS',
      icon: Share2,
      primaryModuleId: 'connected-accounts',
      subModules: []
    },
    {
      id: 'role',
      label: 'ROLE CONSOLE',
      icon: ShieldCheck,
      primaryModuleId: 'appointments',
      subModules: [
        { id: 'appointments', label: 'Team Directory & Roles', icon: ShieldCheck },
        { id: 'hierarchy', label: 'Organizational Hierarchy', icon: Layers },
        { id: 'office-bearers', label: 'Office Bearers Roster', icon: UserCheck },
        { id: 'tenure', label: 'Tenure & Succession Log', icon: History }
      ]
    },
    {
      id: 'projects',
      label: 'PROJECTS & R&D',
      icon: Cpu,
      primaryModuleId: 'projects',
      subModules: [
        { id: 'projects', label: 'Capstone Projects', icon: Rocket },
        { id: 'divisions', label: 'Technical Divisions', icon: Cpu },
        { id: 'tasks', label: 'Tasks & Milestones', icon: CheckSquare },
        { id: 'timeline', label: 'Timeline & Roadmap', icon: Clock },
        { id: 'competitions', label: 'Competitions', icon: Award },
        { id: 'events', label: 'Events & Calendar', icon: Calendar }
      ]
    },
    {
      id: 'finance',
      label: 'FINANCE & LEDGER',
      icon: DollarSign,
      primaryModuleId: 'finances',
      subModules: [
        { id: 'finances', label: 'Financial Overview', icon: DollarSign },
        { id: 'ledger', label: 'Transactions & Ledger', icon: BookOpen },
        { id: 'budgets', label: 'Budgets & Vouchers', icon: AlertTriangle, badge: pendingVouchers > 0 ? pendingVouchers : undefined },
        { id: 'inventory', label: 'Procurement & Assets', icon: Package, badge: activeCheckouts > 0 ? activeCheckouts : undefined },
        { id: 'partnerships', label: 'Sponsorship & Funding', icon: Handshake }
      ]
    },
    {
      id: 'admin',
      label: 'ADMIN & RECORDS',
      icon: FolderGit2,
      primaryModuleId: 'documents',
      subModules: [
        { id: 'documents', label: 'Documents & Records', icon: FolderGit2 },
        { id: 'communication', label: 'Meetings & Directives', icon: Mail },
        { id: 'grievance', label: 'Faculty Notices & OD', icon: AlertTriangle, badge: pendingGrievances > 0 ? pendingGrievances : undefined },
        { id: 'permissions', label: 'Lab & Workshop Permissions', icon: ShieldCheck },
        { id: 'reports', label: 'Reports & Dossiers', icon: BarChart3 },
        { id: 'audit', label: 'Audit History', icon: FileText }
      ]
    }
  ], [pendingVouchers, pendingGrievances, activeCheckouts]);

  // Determine active category based on activeModule
  const activeCategory = useMemo(() => {
    for (const cat of MASTER_CATEGORIES) {
      if (cat.primaryModuleId === activeModule) return cat;
      if (cat.subModules.some(sub => sub.id === activeModule)) return cat;
    }
    return MASTER_CATEGORIES[0];
  }, [activeModule, MASTER_CATEGORIES]);

  // Select a category
  const handleSelectCategory = (cat: MasterNavCategory) => {
    soundEngine.playClick();
    onSelectModule(cat.primaryModuleId);
  };

  // Select a sub-module
  const handleSelectSubModule = (subId: ErpModuleId) => {
    soundEngine.playClick();
    onSelectModule(subId);
  };

  const handleToggleAudio = () => {
    soundEngine.playClick();
    const muted = soundEngine.toggleMute();
    setIsAudioActive(!muted);
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-[#f7f6f2] font-mono selection:bg-amber-500 selection:text-black flex flex-col relative overflow-x-hidden">
      
      {/* =========================================================================
          1. OFFICIAL WEBSITE TOP NAVBAR (100% IDENTICAL TO HOMEPAGE & SUBPAGES)
          ========================================================================= */}
      <Navbar
        currentPath="/dashboard"
        onNavigate={onNavigateHome}
        onOpenProspectus={onOpenProspectus || (() => onNavigateHome())}
        onOpenLoginModal={onOpenLoginModal}
      />

      {/* =========================================================================
          2. ATMOSPHERIC AEROSPACE BACKGROUND LAYERS
          ========================================================================= */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-black/85 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.95)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px]" />
        
        {/* Subtle Ambient Radial Glows */}
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-amber-600/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-3xl" />
      </div>

      {/* =========================================================================
          3. MAIN WORKSPACE CONTAINER
          ========================================================================= */}
      <main className="flex-1 relative z-10 pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-6">
        
        {/* ---------------------------------------------------------------------
            MEMBER COMMAND & IDENTITY STRIP (Base Site Theme & Visual Card)
            --------------------------------------------------------------------- */}
        <section className="bg-black/75 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          {/* Subtle Ambient Accent inside card */}
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Micro Top Tag */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/10 relative z-10 text-[11px] font-mono">
            <div className="flex items-center gap-2 text-amber-400 font-bold tracking-wider">
              <Building className="w-4 h-4 text-amber-500" />
              <span>MEPCO SCHLENK ENGINEERING COLLEGE (AUTONOMOUS)</span>
              <span className="text-white/30">•</span>
              <span className="text-white/80">SAEINDIA COLLEGIATE CLUB</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold text-[10px]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                ACADEMIC SESSION 2026–2027
              </span>

              {/* Institutional Notifications Trigger */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setIsNotificationsOpen(!isNotificationsOpen);
                  }}
                  className="p-1.5 rounded-full border border-white/15 bg-black/40 text-white/80 hover:border-amber-500 hover:text-white transition-all cursor-pointer relative"
                  title="Institutional Dispatches & Notifications"
                >
                  <Bell className="w-4 h-4" />
                  {unreadNotifCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#F26A21] text-black text-[9px] font-black flex items-center justify-center font-mono">
                      {unreadNotifCount}
                    </span>
                  )}
                </button>

                {isNotificationsOpen && (
                  <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-[#0c0d12] border border-white/15 shadow-[0_10px_35px_rgba(0,0,0,0.8)] p-4 text-xs z-50 space-y-3 font-mono">
                    <div className="flex items-center justify-between border-b border-white/10 pb-2">
                      <span className="font-bold text-white uppercase tracking-wider text-[11px]">
                        Institutional Notifications
                      </span>
                      <span className="text-[10px] text-amber-400">{unreadNotifCount} Unread</span>
                    </div>

                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <div className="py-6 text-center text-white/40 text-xs">
                          No notifications on file
                        </div>
                      ) : (
                        notifications.map(notif => (
                          <div key={notif.id} className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
                            <div className="flex items-center justify-between text-[10px]">
                              <span className="text-amber-400 font-bold">{notif.category}</span>
                              <span className="text-white/40">{notif.timestamp}</span>
                            </div>
                            <div className="font-bold text-white text-[11px]">{notif.title}</div>
                            <div className="text-white/60 text-[10px] leading-tight">{notif.message}</div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>
              {/* Institutional Logout Trigger */}
              {onLogout && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onLogout();
                  }}
                  className="px-3 py-1 rounded-full border border-white/15 bg-black/40 text-white/60 hover:text-red-400 hover:border-red-500/40 transition-all cursor-pointer flex items-center gap-1.5 text-[10px] font-mono font-bold"
                  title="Secure Session Logout"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>LOGOUT</span>
                </button>
              )}
            </div>
          </div>

          {/* Core Member Profile Identity & Action Dock */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pt-5 relative z-10">
            
            {/* Left: Avatar & Credentials */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              
              {/* Avatar with illuminated status ring */}
              <div className="relative shrink-0">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-amber-500/80 p-0.5 shadow-[0_0_20px_rgba(245,158,11,0.35)] bg-black">
                  <img 
                    src={user.photoUrl || '/assets/images/team-lead.jpg'} 
                    alt={user.fullName} 
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <div className="absolute bottom-0 right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-black flex items-center justify-center text-black shadow-md" title="Active Verified Session">
                  <Check className="w-3 h-3 stroke-[3]" />
                </div>
              </div>

              {/* Member Title, Role & Badges */}
              <div className="space-y-1 text-left">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="font-['Space_Grotesk'] font-bold text-2xl sm:text-3xl text-white tracking-tight flex items-center gap-2">
                    <span>{user.fullName}</span>
                    <span title="Institutionally Verified Collegiate Identity">
                      <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                    </span>
                  </h1>
                </div>

                <div className="text-sm sm:text-base font-semibold text-neutral-200 font-sans">
                  {user.role || (isFaculty ? 'Senior Staff Advisor & Faculty Coordinator' : 'Collegiate Member & Apprentice Engineer')}
                </div>

                <div className="text-xs text-white/60 font-sans">
                  {user.department || 'Department of Mechanical Engineering'} • Mepco Schlenk Engineering College (Autonomous), Sivakasi
                </div>

                {/* Identity Metadata Pills */}
                <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-[11px]">
                  <span className="px-2.5 py-0.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold">
                    {user.memberId || (isFaculty ? 'PHX-FACULTY-01' : 'PHX-MEM-2026-0027')}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-bold">
                    Team {user.division ? user.division : 'Phoenix'}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-neutral-800 text-neutral-300 border border-neutral-700">
                    Roll: <strong className="text-white font-bold">{user.rollNo || (isFaculty ? 'FACULTY-MECH-01' : '23BME027')}</strong>
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                    {isFaculty ? 'Staff Advisor' : user.role ? user.role.split('&')[0].trim() : 'Collegiate Member'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------------
            HORIZONTAL MASTER MODULE NAVIGATION DOCK (Base Site Rounded Pills)
            --------------------------------------------------------------------- */}
        <nav className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {MASTER_CATEGORIES.map(cat => {
            const isCatActive = activeCategory.id === cat.id;
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleSelectCategory(cat)}
                className={`rounded-full border px-4 py-2.5 backdrop-blur-md transition-all active:scale-95 cursor-pointer text-xs font-bold font-mono tracking-wider flex items-center gap-2 whitespace-nowrap shrink-0 ${
                  isCatActive
                    ? 'border-amber-500/60 text-amber-400 bg-amber-500/10 font-semibold'
                    : 'border-neutral-800 bg-[#0d0f17] text-neutral-300 hover:border-neutral-700 hover:text-white hover:bg-white/[0.03]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </nav>

        {/* ---------------------------------------------------------------------
            SECONDARY SUB-MODULE FILTER DOCK (If Category has multiple modules)
            --------------------------------------------------------------------- */}
        {activeCategory.subModules.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 px-1">
            <span className="text-[10px] text-white/40 uppercase tracking-widest font-mono font-bold mr-1 shrink-0">
              MODULES &rarr;
            </span>
            {activeCategory.subModules.map(sub => {
              const isSubActive = activeModule === sub.id;
              const SubIcon = sub.icon;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => handleSelectSubModule(sub.id)}
                  className={`rounded-full px-3 py-1 text-[11px] font-mono font-semibold transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 border ${
                    isSubActive
                      ? 'bg-amber-500 text-black font-bold border-amber-500 shadow-sm'
                      : 'bg-black/60 border-white/10 text-white/70 hover:text-white hover:border-white/30'
                  }`}
                >
                  <SubIcon className="w-3 h-3" />
                  <span>{sub.label}</span>
                  {sub.badge !== undefined && sub.badge > 0 && (
                    <span className={`px-1.5 py-0.2 rounded-full text-[9px] font-bold ${
                      isSubActive ? 'bg-black text-amber-400' : 'bg-amber-500 text-black'
                    }`}>
                      {sub.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* ---------------------------------------------------------------------
            DYNAMIC WORKSPACE CONTENT AREA (Full Width & Unrestricted Layout)
            --------------------------------------------------------------------- */}
        <div className="w-full transition-all">
          {children}
        </div>
      </main>

      {/* =========================================================================
          4. OFFICIAL WEBSITE FOOTER (100% IDENTICAL TO HOMEPAGE & SUBPAGES)
          ========================================================================= */}
      <Footer
        onNavigate={onNavigateHome}
        onOpenProspectus={onOpenProspectus || (() => onNavigateHome())}
      />

      {/* =========================================================================
          5. HARDWARE OFFLINE VEHICLE SIMULATORS MODAL
          ========================================================================= */}
      <OfflineArcadeModal
        isOpen={isOfflineArcadeOpen}
        onClose={() => setIsOfflineArcadeOpen(false)}
      />
    </div>
  );
};
