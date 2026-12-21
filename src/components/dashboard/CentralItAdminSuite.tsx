import React, { useState, useMemo } from 'react';
import { 
  ShieldAlert, 
  Users, 
  UserCheck, 
  Key, 
  Clock, 
  Search, 
  Filter, 
  CheckCircle2, 
  AlertTriangle, 
  X, 
  Check, 
  Plus, 
  RefreshCw, 
  Lock, 
  Unlock, 
  Eye, 
  Edit3, 
  Trash2, 
  ShieldCheck, 
  UserX, 
  FileText, 
  ChevronRight, 
  ChevronDown,
  Layers,
  Sparkles,
  ArrowRight,
  Shield,
  Sliders,
  Calendar,
  Building2,
  AlertCircle
} from 'lucide-react';
import { PhoenixDatabaseSchema } from '../../server/databaseStore';
import { UserAccount, RoleId, ResourceDomain, PermissionAction } from '../../types/governance';
import { 
  updateUserStatusInDb, 
  assignRoleToUserInDb, 
  revokeRoleFromUserInDb, 
  updateUserModuleAccessInDb, 
  updateUserPermissionsInDb, 
  grantTemporaryPermissionInDb, 
  revokeTemporaryPermissionInDb, 
  updateReportingSupervisorInDb,
  resetUserPasswordByAdminInDb 
} from '../../server/databaseStore';
import { PHOENIX_ROLES } from '../../utils/permissionMatrix';
import { OFFICE_BEARER_ROLES } from '../../data/officeBearersData';
import { hashPassword, generateSalt } from '../../utils/cryptoAuth';
import { soundEngine } from '../../utils/soundEngine';
import { ErpModuleId } from '../../types/erp';

interface CentralItAdminSuiteProps {
  db: PhoenixDatabaseSchema;
  onRefreshDb: () => void;
  onNavigateSection?: (sectionId: string) => void;
}

const ALL_ERP_MODULES: { id: ErpModuleId; label: string; group: string }[] = [
  { id: 'overview', label: 'My Dashboard', group: 'PERSONAL WORKSPACE' },
  { id: 'profile', label: 'My Profile & Portfolio', group: 'PERSONAL WORKSPACE' },
  { id: 'connected-accounts', label: 'Connected Accounts', group: 'PERSONAL WORKSPACE' },
  { id: 'tasks', label: 'My Tasks & Milestones', group: 'PERSONAL WORKSPACE' },
  { id: 'events', label: 'My Calendar', group: 'PERSONAL WORKSPACE' },
  { id: 'notifications', label: 'My Notifications', group: 'PERSONAL WORKSPACE' },

  { id: 'status', label: 'Organisation Overview', group: 'ORGANISATION' },
  { id: 'hierarchy', label: 'Organisational Hierarchy', group: 'ORGANISATION' },
  { id: 'office-bearers', label: 'Office Bearers', group: 'ORGANISATION' },
  { id: 'appointments', label: 'Role Administration', group: 'ORGANISATION' },
  { id: 'tenure', label: 'Tenure & Handover', group: 'ORGANISATION' },
  { id: 'people', label: 'Membership Directory', group: 'ORGANISATION' },
  { id: 'recruitment', label: 'Recruitment & Onboarding', group: 'ORGANISATION' },

  { id: 'projects', label: 'Projects & R&D', group: 'OPERATIONS' },
  { id: 'divisions', label: 'Technical Divisions', group: 'OPERATIONS' },
  { id: 'competitions', label: 'Competitions', group: 'OPERATIONS' },
  { id: 'communication', label: 'Meetings & Directives', group: 'OPERATIONS' },

  { id: 'finances', label: 'Financial Overview', group: 'FINANCE' },
  { id: 'ledger', label: 'Transactions & Ledger', group: 'FINANCE' },
  { id: 'budgets', label: 'Budgets & Vouchers', group: 'FINANCE' },
  { id: 'inventory', label: 'Procurement & Assets', group: 'FINANCE' },
  { id: 'partnerships', label: 'Sponsorship & Funding', group: 'FINANCE' },

  { id: 'documents', label: 'Documents & Records', group: 'ADMINISTRATION' },
  { id: 'grievance', label: 'Grievance Redressal', group: 'ADMINISTRATION' },
  { id: 'permissions', label: 'Institutional Permissions', group: 'ADMINISTRATION' },
  { id: 'reports', label: 'Reports & Dossiers', group: 'ADMINISTRATION' },
  { id: 'audit', label: 'Audit History', group: 'ADMINISTRATION' },

  { id: 'access', label: 'User Access Control', group: 'ACCOUNT & SECURITY' }
];

const RESOURCE_DOMAINS: ResourceDomain[] = [
  'ORGANIZATION_ADMIN',
  'OFFICE_BEARERS',
  'MEMBERS',
  'PROJECTS',
  'FINANCES',
  'SPONSORSHIPS',
  'EVENTS',
  'GRIEVANCES',
  'DOCUMENTS',
  'INVENTORY',
  'AUDIT_LOGS'
];

const PERMISSION_ACTIONS: PermissionAction[] = [
  'view',
  'create',
  'edit',
  'submit',
  'review',
  'approve',
  'reject',
  'archive',
  'delete',
  'export',
  'manage_access'
];

export const CentralItAdminSuite: React.FC<CentralItAdminSuiteProps> = ({
  db,
  onRefreshDb,
  onNavigateSection
}) => {
  const [activeTab, setActiveTab] = useState<'users' | 'roles' | 'templates' | 'hierarchy' | 'audit'>('users');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'ACTIVE' | 'SUSPENDED' | 'INVITED'>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | 'INSTITUTIONAL_STAFF' | 'INTERNAL_MEMBER' | 'EXTERNAL_PARTNER'>('ALL');

  // Selected user for granular access configuration modal
  const [selectedUserForConfig, setSelectedUserForConfig] = useState<UserAccount | null>(null);

  // Temporary password reset modal state
  const [passwordResetUser, setPasswordResetUser] = useState<UserAccount | null>(null);
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [resetSuccessMessage, setResetSuccessMessage] = useState<string | null>(null);

  // Dynamic Role Assignment Modal State
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [targetUserIdForRole, setTargetUserIdForRole] = useState<string>('');
  const [targetRoleIdToAssign, setTargetRoleIdToAssign] = useState<RoleId>('INTERNAL_MEMBER');
  const [appointmentTerm, setAppointmentTerm] = useState('2026-2027');
  const [appointmentRefInput, setAppointmentRefInput] = useState('');

  // Temporary Permission Grant Modal State
  const [isTempGrantModalOpen, setIsTempGrantModalOpen] = useState(false);
  const [tempDomain, setTempDomain] = useState<ResourceDomain>('PROJECTS');
  const [tempAction, setTempAction] = useState<PermissionAction>('review');
  const [tempExpiryDate, setTempExpiryDate] = useState('2027-06-30');
  const [tempReason, setTempReason] = useState('PDR design review clearance delegation');

  // Filtered users list
  const filteredUsers = useMemo(() => {
    return (db.users || []).filter(u => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q || 
        u.fullName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        (u.memberId && u.memberId.toLowerCase().includes(q)) ||
        (u.rollNo && u.rollNo.toLowerCase().includes(q));

      const matchesStatus = statusFilter === 'ALL' || u.status === statusFilter;

      let matchesCat = true;
      if (categoryFilter === 'INSTITUTIONAL_STAFF') {
        matchesCat = u.email === 'jthanik@mepcoeng.ac.in' || u.email === 'it.admin@mepcoeng.ac.in' || u.department.includes('Faculty') || u.department.includes('Centre');
      } else if (categoryFilter === 'INTERNAL_MEMBER') {
        matchesCat = u.accountType === 'INTERNAL_MEMBER' && !u.email.includes('it.admin') && !u.email.includes('jthanik');
      } else if (categoryFilter === 'EXTERNAL_PARTNER') {
        matchesCat = u.accountType === 'EXTERNAL_PARTNER' || u.email.includes('tata') || u.email.includes('partner');
      }

      return matchesSearch && matchesStatus && matchesCat;
    });
  }, [db.users, searchQuery, statusFilter, categoryFilter]);

  // Active Role Assignments mapping
  const activeAssignmentsByUser = useMemo(() => {
    const map: Record<string, RoleId[]> = {};
    (db.roleAssignments || []).forEach(r => {
      if (r.status === 'ACTIVE') {
        if (!map[r.userId]) map[r.userId] = [];
        map[r.userId].push(r.roleId);
      }
    });
    return map;
  }, [db.roleAssignments]);

  // Handle status toggle
  const handleToggleStatus = (user: UserAccount) => {
    soundEngine.playClick();
    const nextStatus = user.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
    updateUserStatusInDb(user.id, nextStatus, 'Er. S. M. Balaji (IT Administrator)');
    onRefreshDb();
  };

  // Handle Admin Password Reset
  const handleAdminResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordResetUser || newPasswordInput.length < 8) return;
    soundEngine.playClick();

    const salt = generateSalt(16);
    const hash = await hashPassword(newPasswordInput, salt);

    resetUserPasswordByAdminInDb({
      userId: passwordResetUser.id,
      newPasswordHash: hash,
      newPasswordSalt: salt,
      adminName: 'Er. S. M. Balaji (IT Administrator)'
    });

    setResetSuccessMessage(`Password updated successfully for ${passwordResetUser.fullName}.`);
    setTimeout(() => {
      setPasswordResetUser(null);
      setNewPasswordInput('');
      setResetSuccessMessage(null);
      onRefreshDb();
    }, 1200);
  };

  // Handle Dynamic Role Assignment Submit
  const handleAssignRoleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetUserIdForRole) return;
    soundEngine.playClick();

    assignRoleToUserInDb({
      userId: targetUserIdForRole,
      roleId: targetRoleIdToAssign,
      term: appointmentTerm,
      appointedBy: 'Er. S. M. Balaji (IT Administrator)',
      appointmentRef: appointmentRefInput.trim() || `IT-ADMIN-ASSIGN-${Date.now()}`
    });

    setIsAssignModalOpen(false);
    setTargetUserIdForRole('');
    setAppointmentRefInput('');
    onRefreshDb();
  };

  // Handle Role Revocation
  const handleRevokeRole = (assignmentId: string, roleTitle: string) => {
    if (!window.confirm(`Are you sure you want to revoke the role '${roleTitle}'? This will immediately remove associated permissions.`)) {
      return;
    }
    soundEngine.playClick();
    revokeRoleFromUserInDb({
      assignmentId,
      revokedBy: 'Er. S. M. Balaji (IT Administrator)',
      reason: 'Administrative role transfer or term expiration'
    });
    onRefreshDb();
  };

  // Handle Module Toggle for User
  const handleToggleModuleForUser = (user: UserAccount, moduleId: ErpModuleId) => {
    soundEngine.playClick();
    const enabled = user.enabledModules || [];
    const disabled = user.disabledModules || [];

    let newEnabled = [...enabled];
    let newDisabled = [...disabled];

    if (disabled.includes(moduleId)) {
      // Was explicitly disabled -> remove from disabled, add to enabled
      newDisabled = newDisabled.filter(m => m !== moduleId);
      newEnabled.push(moduleId);
    } else if (enabled.includes(moduleId)) {
      // Was explicitly enabled -> remove from enabled, add to disabled
      newEnabled = newEnabled.filter(m => m !== moduleId);
      newDisabled.push(moduleId);
    } else {
      // Was default -> disable it
      newDisabled.push(moduleId);
    }

    updateUserModuleAccessInDb({
      userId: user.id,
      enabledModules: newEnabled,
      disabledModules: newDisabled,
      updatedBy: 'Er. S. M. Balaji (IT Administrator)'
    });

    // Update local modal user
    setSelectedUserForConfig({
      ...user,
      enabledModules: newEnabled,
      disabledModules: newDisabled
    });
    onRefreshDb();
  };

  // Handle Temporary Permission Grant Submit
  const handleTempGrantSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUserForConfig) return;
    soundEngine.playClick();

    grantTemporaryPermissionInDb({
      userId: selectedUserForConfig.id,
      permission: `${tempDomain}:${tempAction}`,
      expiresAt: tempExpiryDate,
      reason: tempReason,
      grantedBy: 'Er. S. M. Balaji (IT Administrator)'
    });

    setIsTempGrantModalOpen(false);
    onRefreshDb();
  };

  return (
    <div className="space-y-6 text-left antialiased font-sans select-none">
      {/* =========================================================================
          TOP BANNER: CENTRAL IT ADMINISTRATOR IDENTITY & CONTROL
          ========================================================================= */}
      <div className="rounded-2xl border border-neutral-800 bg-[#12141a] p-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-red-500/10 text-red-400 border border-red-500/30">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>CENTRAL IDENTITY &amp; ACCESS GOVERNANCE // IT SYSTEMS CONTROLLER</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight font-['Space_Grotesk']">
              Central IT Administrator Workspace
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-3xl leading-relaxed">
              Er. S. M. Balaji &bull; Systems &amp; IT Network Administrator &bull; Campus Computing Centre &bull; Mepco Schlenk Engineering College (Autonomous).
              Centralised management of accounts, dynamic role bindings, granular permission overrides, and security audit integrity.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => {
                soundEngine.playClick();
                setIsAssignModalOpen(true);
              }}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-[#F26A21] text-black text-xs font-mono font-bold tracking-wider hover:brightness-110 active:scale-95 transition-all flex items-center gap-1.5 shadow-md cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>ASSIGN ROLE</span>
            </button>
          </div>
        </div>

        {/* 4 Summary Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-neutral-800/80">
          <div className="p-3 rounded-xl bg-neutral-900/60 border border-neutral-800">
            <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">Registered Accounts</div>
            <div className="text-xl font-bold text-white font-['Space_Grotesk'] mt-0.5">
              {db.users?.length || 0}
            </div>
            <div className="text-[10px] text-emerald-400 font-mono mt-0.5">
              {db.users?.filter(u => u.status === 'ACTIVE').length || 0} Active
            </div>
          </div>

          <div className="p-3 rounded-xl bg-neutral-900/60 border border-neutral-800">
            <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">Active Role Assignments</div>
            <div className="text-xl font-bold text-orange-400 font-['Space_Grotesk'] mt-0.5">
              {db.roleAssignments?.filter(r => r.status === 'ACTIVE').length || 0}
            </div>
            <div className="text-[10px] text-neutral-400 font-mono mt-0.5">Across 20 Roles</div>
          </div>

          <div className="p-3 rounded-xl bg-neutral-900/60 border border-neutral-800">
            <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">Tenure Records</div>
            <div className="text-xl font-bold text-sky-400 font-['Space_Grotesk'] mt-0.5">
              {db.tenureHistory?.length || 0}
            </div>
            <div className="text-[10px] text-neutral-400 font-mono mt-0.5">Historical Audited Handover</div>
          </div>

          <div className="p-3 rounded-xl bg-neutral-900/60 border border-neutral-800">
            <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">Security Audit Entries</div>
            <div className="text-xl font-bold text-emerald-400 font-['Space_Grotesk'] mt-0.5">
              {db.auditLogs?.length || 0}
            </div>
            <div className="text-[10px] text-neutral-400 font-mono mt-0.5">Immutable System Ledger</div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          WORKSPACE TABS
          ========================================================================= */}
      <div className="flex border-b border-neutral-800 space-x-2 overflow-x-auto no-scrollbar">
        <button
          onClick={() => {
            soundEngine.playClick();
            setActiveTab('users');
          }}
          className={`pb-3 px-4 text-xs font-mono font-bold tracking-wider border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'users'
              ? 'border-[#F26A21] text-white'
              : 'border-transparent text-neutral-400 hover:text-white'
          }`}
        >
          <Users className="w-4 h-4 text-[#F26A21]" />
          <span>USER ACCOUNTS &amp; ACCESS MATRIX</span>
        </button>

        <button
          onClick={() => {
            soundEngine.playClick();
            setActiveTab('roles');
          }}
          className={`pb-3 px-4 text-xs font-mono font-bold tracking-wider border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'roles'
              ? 'border-[#F26A21] text-white'
              : 'border-transparent text-neutral-400 hover:text-white'
          }`}
        >
          <UserCheck className="w-4 h-4 text-amber-400" />
          <span>DYNAMIC ROLE APPOINTMENTS (20 ROLES)</span>
        </button>

        <button
          onClick={() => {
            soundEngine.playClick();
            setActiveTab('templates');
          }}
          className={`pb-3 px-4 text-xs font-mono font-bold tracking-wider border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'templates'
              ? 'border-[#F26A21] text-white'
              : 'border-transparent text-neutral-400 hover:text-white'
          }`}
        >
          <Sliders className="w-4 h-4 text-sky-400" />
          <span>ROLE PERMISSION TEMPLATES</span>
        </button>

        <button
          onClick={() => {
            soundEngine.playClick();
            setActiveTab('hierarchy');
          }}
          className={`pb-3 px-4 text-xs font-mono font-bold tracking-wider border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'hierarchy'
              ? 'border-[#F26A21] text-white'
              : 'border-transparent text-neutral-400 hover:text-white'
          }`}
        >
          <Layers className="w-4 h-4 text-purple-400" />
          <span>REPORTING HIERARCHY MATRIX</span>
        </button>

        <button
          onClick={() => {
            soundEngine.playClick();
            setActiveTab('audit');
          }}
          className={`pb-3 px-4 text-xs font-mono font-bold tracking-wider border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'audit'
              ? 'border-[#F26A21] text-white'
              : 'border-transparent text-neutral-400 hover:text-white'
          }`}
        >
          <FileText className="w-4 h-4 text-emerald-400" />
          <span>ACCESS SECURITY AUDIT TRAIL</span>
        </button>
      </div>

      {/* =========================================================================
          TAB 1: USER ACCOUNTS & GRANULAR ACCESS CONFIGURATION
          ========================================================================= */}
      {activeTab === 'users' && (
        <div className="space-y-4">
          {/* Search & Filters */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-[#12141a] border border-neutral-800">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search user by name, email, roll number, or Member ID..."
                className="w-full pl-9 pr-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="flex items-center gap-2">
              <select
                value={categoryFilter}
                onChange={e => setCategoryFilter(e.target.value as any)}
                className="bg-neutral-950 border border-neutral-800 text-neutral-300 text-xs px-3 py-2 rounded-lg focus:outline-none focus:border-amber-500 font-mono"
              >
                <option value="ALL">All Categories</option>
                <option value="INSTITUTIONAL_STAFF">Institutional Staff</option>
                <option value="INTERNAL_MEMBER">Internal Members</option>
                <option value="EXTERNAL_PARTNER">External Partners</option>
              </select>

              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value as any)}
                className="bg-neutral-950 border border-neutral-800 text-neutral-300 text-xs px-3 py-2 rounded-lg focus:outline-none focus:border-amber-500 font-mono"
              >
                <option value="ALL">All Status</option>
                <option value="ACTIVE">Active</option>
                <option value="SUSPENDED">Suspended</option>
                <option value="INVITED">Invited</option>
              </select>
            </div>
          </div>

          {/* Users Table */}
          <div className="rounded-xl border border-neutral-800 bg-[#12141a] overflow-hidden shadow-lg">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-neutral-800 bg-neutral-900/60 font-mono text-neutral-400 uppercase text-[10px] tracking-wider">
                    <th className="py-3 px-4">Member ID &amp; Name</th>
                    <th className="py-3 px-4">Institutional Email</th>
                    <th className="py-3 px-4">Category &amp; Dept</th>
                    <th className="py-3 px-4">Active Role(s)</th>
                    <th className="py-3 px-4">Account Status</th>
                    <th className="py-3 px-4 text-right">Access Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800/60 font-sans">
                  {filteredUsers.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-neutral-500 font-mono text-xs">
                        No user accounts matched the filter criteria.
                      </td>
                    </tr>
                  ) : (
                    filteredUsers.map(u => {
                      const roles = activeAssignmentsByUser[u.id] || [];
                      const isActive = u.status === 'ACTIVE';

                      return (
                        <tr key={u.id} className="hover:bg-neutral-900/40 transition-colors">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2.5">
                              <div className="w-8 h-8 rounded-lg overflow-hidden border border-neutral-700 bg-neutral-900 shrink-0">
                                <img src={u.photoUrl} alt={u.fullName} className="w-full h-full object-cover" />
                              </div>
                              <div>
                                <div className="font-bold text-white flex items-center gap-1.5">
                                  <span>{u.fullName}</span>
                                  {u.rollNo && (
                                    <span className="text-[10px] font-mono text-neutral-400">({u.rollNo})</span>
                                  )}
                                </div>
                                <div className="text-[10px] font-mono text-amber-400 font-semibold">
                                  {u.memberId || u.id}
                                </div>
                              </div>
                            </div>
                          </td>

                          <td className="py-3 px-4 font-mono text-neutral-300">
                            {u.email}
                          </td>

                          <td className="py-3 px-4">
                            <div className="text-neutral-300 font-medium truncate max-w-[150px]">{u.department}</div>
                            <div className="text-[10px] font-mono text-neutral-500">
                              {u.accountType === 'EXTERNAL_PARTNER' ? 'External Partner' : 'Collegiate Internal'}
                            </div>
                          </td>

                          <td className="py-3 px-4">
                            <div className="flex flex-wrap gap-1">
                              {roles.length === 0 ? (
                                <span className="text-[10px] font-mono text-neutral-500">No active office</span>
                              ) : (
                                roles.map(r => (
                                  <span
                                    key={r}
                                    className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/15 border border-amber-500/30 text-amber-300"
                                  >
                                    {r}
                                  </span>
                                ))
                              )}
                            </div>
                          </td>

                          <td className="py-3 px-4">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border ${
                                isActive
                                  ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-400'
                                  : 'bg-red-950/40 border-red-500/40 text-red-400'
                              }`}
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-emerald-400' : 'bg-red-400'}`} />
                              <span>{u.status}</span>
                            </span>
                          </td>

                          <td className="py-3 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              {/* Configure Access Button */}
                              <button
                                onClick={() => {
                                  soundEngine.playClick();
                                  setSelectedUserForConfig(u);
                                }}
                                className="px-2.5 py-1 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-mono text-amber-400 hover:text-white transition-colors cursor-pointer flex items-center gap-1"
                                title="Configure Granular Modules & Permissions"
                              >
                                <Sliders className="w-3.5 h-3.5" />
                                <span>Config Access</span>
                              </button>

                              {/* Reset Password Button */}
                              <button
                                onClick={() => {
                                  soundEngine.playClick();
                                  setPasswordResetUser(u);
                                  setNewPasswordInput('');
                                }}
                                className="p-1 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                                title="Admin Password Reset"
                              >
                                <Key className="w-3.5 h-3.5" />
                              </button>

                              {/* Status Toggle (Suspend / Activate) */}
                              <button
                                onClick={() => handleToggleStatus(u)}
                                className={`p-1 rounded-lg border transition-colors cursor-pointer ${
                                  isActive
                                    ? 'bg-neutral-900 border-neutral-800 text-red-400 hover:bg-red-950/40'
                                    : 'bg-neutral-900 border-neutral-800 text-emerald-400 hover:bg-emerald-950/40'
                                }`}
                                title={isActive ? 'Suspend Account' : 'Activate Account'}
                              >
                                {isActive ? <UserX className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 2: DYNAMIC ROLE APPOINTMENTS (20 ROLES)
          ========================================================================= */}
      {activeTab === 'roles' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-[#12141a] border border-neutral-800 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white font-['Space_Grotesk']">
                Active Constitutional Role Appointees
              </h3>
              <p className="text-xs text-neutral-400 mt-0.5">
                Every role is independent of personal identity. Any eligible registered account can be assigned to an office-bearer role.
              </p>
            </div>

            <button
              onClick={() => {
                soundEngine.playClick();
                setIsAssignModalOpen(true);
              }}
              className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-[#F26A21] text-black text-xs font-mono font-bold tracking-wider hover:brightness-110 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>NEW APPOINTMENT</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {OFFICE_BEARER_ROLES.map(role => {
              const roleIdStr = role.id.toUpperCase().replace(/-/g, '_') as RoleId;
              const assignment = (db.roleAssignments || []).find(r => r.roleId === roleIdStr && r.status === 'ACTIVE');
              const appointee = assignment ? db.users.find(u => u.id === assignment.userId) : null;

              return (
                <div
                  key={role.id}
                  className="p-4 rounded-xl bg-[#12141a] border border-neutral-800 flex flex-col justify-between space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">
                        Role #{role.number} &bull; {role.category}
                      </div>
                      <div className="text-sm font-bold text-white font-['Space_Grotesk'] mt-0.5">
                        {role.title}
                      </div>
                      <div className="text-xs text-neutral-400 mt-0.5 line-clamp-1">
                        {role.scopeSummary}
                      </div>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold shrink-0 ${role.badgeColor}`}>
                      {role.charterReference}
                    </span>
                  </div>

                  {/* Appointee Box */}
                  <div className="p-3 rounded-lg bg-neutral-900/60 border border-neutral-800 flex items-center justify-between">
                    {appointee ? (
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-md overflow-hidden border border-neutral-700 bg-neutral-800 shrink-0">
                          <img src={appointee.photoUrl} alt={appointee.fullName} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <div className="font-bold text-white text-xs">{appointee.fullName}</div>
                          <div className="text-[10px] font-mono text-amber-400">
                            {appointee.email} &bull; Term: {assignment?.term || '2026-2027'}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="text-xs font-mono text-neutral-500 italic">
                        [Role Vacant - Awaiting Appointment]
                      </div>
                    )}

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => {
                          soundEngine.playClick();
                          setTargetRoleIdToAssign(roleIdStr);
                          setIsAssignModalOpen(true);
                        }}
                        className="px-2.5 py-1 rounded bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-xs font-mono text-white transition-colors cursor-pointer"
                        title="Reassign Role"
                      >
                        Reassign
                      </button>

                      {assignment && (
                        <button
                          onClick={() => handleRevokeRole(assignment.id, role.title)}
                          className="p-1 rounded bg-neutral-800 hover:bg-red-950/40 border border-neutral-700 text-neutral-400 hover:text-red-400 transition-colors cursor-pointer"
                          title="Vacate / Revoke Role"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 3: ROLE PERMISSION TEMPLATES
          ========================================================================= */}
      {activeTab === 'templates' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-[#12141a] border border-neutral-800">
            <h3 className="text-sm font-bold text-white font-['Space_Grotesk']">
              Predefined Role Permission Templates
            </h3>
            <p className="text-xs text-neutral-400 mt-0.5">
              Initial recommended permissions per role. Can be overridden per user without modifying role definitions.
            </p>
          </div>

          <div className="space-y-3">
            {PHOENIX_ROLES.map(role => (
              <div key={role.id} className="p-4 rounded-xl bg-[#12141a] border border-neutral-800 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-mono text-neutral-500 uppercase font-bold">
                      {role.category} &bull; Order #{role.order}
                    </span>
                    <h4 className="text-sm font-bold text-white font-['Space_Grotesk']">
                      {role.title} ({role.alternateTitle})
                    </h4>
                  </div>
                  <span className={`px-2.5 py-1 rounded text-xs font-mono font-bold ${role.badgeColor}`}>
                    {role.id}
                  </span>
                </div>

                {/* Domain Permissions Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                  {RESOURCE_DOMAINS.map(domain => {
                    const actions = role.allowedActions[domain] || [];
                    const hasAccess = actions.length > 0;

                    return (
                      <div
                        key={domain}
                        className={`p-2 rounded-lg border text-[11px] font-mono ${
                          hasAccess
                            ? 'bg-neutral-900/60 border-neutral-700 text-white'
                            : 'bg-neutral-950/40 border-neutral-800/60 text-neutral-600'
                        }`}
                      >
                        <div className="font-bold flex items-center justify-between">
                          <span>{domain}</span>
                          {hasAccess && <Check className="w-3 h-3 text-emerald-400" />}
                        </div>
                        <div className="text-[9px] text-neutral-400 truncate mt-0.5">
                          {hasAccess ? actions.join(', ') : 'No access'}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 4: REPORTING HIERARCHY MATRIX
          ========================================================================= */}
      {activeTab === 'hierarchy' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-[#12141a] border border-neutral-800">
            <h3 className="text-sm font-bold text-white font-['Space_Grotesk']">
              Organisational Reporting Hierarchy &amp; Supervisory Assignment
            </h3>
            <p className="text-xs text-neutral-400 mt-0.5">
              Configured reporting lines across Faculty Oversight, Executive Council, Secretariat, and Directorate Heads.
            </p>
          </div>

          <div className="rounded-xl border border-neutral-800 bg-[#12141a] overflow-hidden">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b border-neutral-800 bg-neutral-900/60 text-neutral-400 uppercase text-[10px]">
                  <th className="py-3 px-4">Member Name &amp; ID</th>
                  <th className="py-3 px-4">Active Role</th>
                  <th className="py-3 px-4">Reporting Supervisor</th>
                  <th className="py-3 px-4 text-right">Assign Supervisor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800/60 font-sans">
                {db.users.slice(0, 15).map(u => {
                  const supervisor = db.users.find(sup => sup.id === u.reportingSupervisorId);

                  return (
                    <tr key={u.id} className="hover:bg-neutral-900/40 transition-colors">
                      <td className="py-3 px-4 font-bold text-white">
                        {u.fullName} <span className="text-neutral-500 font-mono text-[10px]">({u.memberId || u.id})</span>
                      </td>

                      <td className="py-3 px-4 font-mono text-amber-400">
                        {activeAssignmentsByUser[u.id]?.[0] || 'INTERNAL_MEMBER'}
                      </td>

                      <td className="py-3 px-4 font-mono text-neutral-300">
                        {supervisor ? (
                          <span className="text-emerald-400 font-bold">{supervisor.fullName} ({supervisor.email})</span>
                        ) : (
                          <span className="text-neutral-500">Dr. J. Thanikachalam (Default Faculty)</span>
                        )}
                      </td>

                      <td className="py-3 px-4 text-right">
                        <select
                          value={u.reportingSupervisorId || ''}
                          onChange={e => {
                            soundEngine.playClick();
                            updateReportingSupervisorInDb({
                              userId: u.id,
                              supervisorId: e.target.value || undefined,
                              updatedBy: 'Er. S. M. Balaji (IT Administrator)'
                            });
                            onRefreshDb();
                          }}
                          className="bg-neutral-950 border border-neutral-800 text-xs text-neutral-300 rounded px-2 py-1 font-mono focus:outline-none focus:border-amber-500"
                        >
                          <option value="">Faculty Coordinator (Default)</option>
                          {db.users.filter(sup => sup.id !== u.id).map(sup => (
                            <option key={sup.id} value={sup.id}>
                              {sup.fullName} ({sup.email})
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 5: ACCESS SECURITY AUDIT TRAIL
          ========================================================================= */}
      {activeTab === 'audit' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-[#12141a] border border-neutral-800 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white font-['Space_Grotesk']">
                Immutable Access Security Audit Trail
              </h3>
              <p className="text-xs text-neutral-400 mt-0.5">
                Every permission grant, role assignment, status modification, and password reset is logged with cryptographic actor timestamps.
              </p>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-bold px-2.5 py-1 rounded bg-emerald-950/30 border border-emerald-500/30">
              AUDIT LEDGER ENFORCED
            </span>
          </div>

          <div className="rounded-xl border border-neutral-800 bg-[#12141a] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="border-b border-neutral-800 bg-neutral-900/60 text-neutral-400 uppercase text-[10px]">
                    <th className="py-3 px-4">Timestamp</th>
                    <th className="py-3 px-4">Actor</th>
                    <th className="py-3 px-4">Action Type</th>
                    <th className="py-3 px-4">Domain</th>
                    <th className="py-3 px-4">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800/60 font-sans">
                  {(db.auditLogs || []).slice(0, 25).map(log => (
                    <tr key={log.id} className="hover:bg-neutral-900/40 transition-colors">
                      <td className="py-3 px-4 font-mono text-neutral-400 text-[11px] whitespace-nowrap">
                        {log.timestamp.replace('T', ' ').slice(0, 19)}
                      </td>
                      <td className="py-3 px-4 font-bold text-white">
                        {log.actorName}
                      </td>
                      <td className="py-3 px-4 font-mono text-amber-400 font-semibold text-[11px]">
                        {log.actionType}
                      </td>
                      <td className="py-3 px-4 font-mono text-neutral-300 text-[11px]">
                        {log.resourceDomain}
                      </td>
                      <td className="py-3 px-4 text-neutral-300 text-xs">
                        {log.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL A: GRANULAR USER ACCESS & PERMISSION CONFIGURATION
          ========================================================================= */}
      {selectedUserForConfig && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in select-none">
          <div className="relative w-full max-w-3xl bg-[#0e1015] border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
            <div className="px-6 py-4 border-b border-neutral-800 bg-neutral-900/60 flex items-center justify-between">
              <div>
                <div className="text-[10px] font-mono text-amber-400 uppercase font-bold tracking-wider">
                  GRANULAR ACCESS CONFIGURATION
                </div>
                <h3 className="text-lg font-bold text-white font-['Space_Grotesk']">
                  {selectedUserForConfig.fullName} ({selectedUserForConfig.memberId || selectedUserForConfig.id})
                </h3>
                <p className="text-xs text-neutral-400 font-mono">{selectedUserForConfig.email}</p>
              </div>

              <button
                onClick={() => setSelectedUserForConfig(null)}
                className="p-1.5 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* 1. Module Access Toggles */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-mono text-white uppercase font-bold tracking-wider flex items-center gap-1.5">
                    <Sliders className="w-3.5 h-3.5 text-amber-400" />
                    <span>Module Access Toggles (24 Modules)</span>
                  </h4>
                  <span className="text-[10px] font-mono text-neutral-400">
                    Click module to toggle Enable / Disable
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                  {ALL_ERP_MODULES.map(mod => {
                    const isDisabled = selectedUserForConfig.disabledModules?.includes(mod.id);
                    const isExplicitEnabled = selectedUserForConfig.enabledModules?.includes(mod.id);
                    const isActive = !isDisabled;

                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => handleToggleModuleForUser(selectedUserForConfig, mod.id)}
                        className={`p-2 rounded-lg border text-left text-xs font-mono transition-all flex items-center justify-between cursor-pointer ${
                          isActive
                            ? 'bg-neutral-900/80 border-neutral-700 text-white'
                            : 'bg-neutral-950/60 border-red-900/40 text-neutral-500 line-through'
                        }`}
                      >
                        <span className="truncate">{mod.label}</span>
                        <span
                          className={`w-2 h-2 rounded-full shrink-0 ml-1.5 ${
                            isActive ? 'bg-emerald-400' : 'bg-red-500'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Temporary Access Grants */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-mono text-white uppercase font-bold tracking-wider flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-sky-400" />
                    <span>Temporary Time-Bound Access Grants</span>
                  </h4>
                  <button
                    onClick={() => setIsTempGrantModalOpen(true)}
                    className="text-xs font-mono text-sky-400 hover:text-sky-300 font-bold flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Temporary Grant</span>
                  </button>
                </div>

                {(!selectedUserForConfig.temporaryAccessGrants || selectedUserForConfig.temporaryAccessGrants.length === 0) ? (
                  <div className="p-3 rounded-lg bg-neutral-900/40 border border-neutral-800 text-neutral-500 text-xs font-mono text-center">
                    No active temporary permissions granted for this user.
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    {selectedUserForConfig.temporaryAccessGrants.map(grant => (
                      <div
                        key={grant.id}
                        className="p-2.5 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-between text-xs font-mono"
                      >
                        <div>
                          <span className="text-amber-400 font-bold">{grant.permission}</span>
                          <span className="text-neutral-500 text-[10px] ml-2">Expires: {grant.expiresAt}</span>
                          <div className="text-[10px] text-neutral-400 mt-0.5">{grant.reason}</div>
                        </div>
                        <button
                          onClick={() => {
                            soundEngine.playClick();
                            revokeTemporaryPermissionInDb({
                              userId: selectedUserForConfig.id,
                              grantId: grant.id,
                              revokedBy: 'Er. S. M. Balaji (IT Administrator)'
                            });
                            onRefreshDb();
                            setSelectedUserForConfig({
                              ...selectedUserForConfig,
                              temporaryAccessGrants: selectedUserForConfig.temporaryAccessGrants?.filter(g => g.id !== grant.id)
                            });
                          }}
                          className="p-1 text-neutral-400 hover:text-red-400"
                          title="Revoke Grant"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="px-6 py-3 border-t border-neutral-800 bg-neutral-900/60 flex items-center justify-between">
              <span className="text-xs font-mono text-neutral-500">
                Changes persist immediately to database store with audit trail.
              </span>
              <button
                onClick={() => setSelectedUserForConfig(null)}
                className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-[#F26A21] text-black font-mono text-xs font-bold tracking-wider hover:brightness-110 active:scale-95 transition-all cursor-pointer"
              >
                DONE
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL B: DYNAMIC ROLE ASSIGNMENT
          ========================================================================= */}
      {isAssignModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in select-none">
          <div className="relative w-full max-w-md bg-[#0e1015] border border-neutral-800 rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div className="text-sm font-bold text-white font-['Space_Grotesk']">
                Assign Organisational Role
              </div>
              <button onClick={() => setIsAssignModalOpen(false)} className="text-neutral-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAssignRoleSubmit} className="space-y-4 text-xs font-mono">
              <div>
                <label className="block text-neutral-300 uppercase mb-1">Select Registered User</label>
                <select
                  required
                  value={targetUserIdForRole}
                  onChange={e => setTargetUserIdForRole(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
                >
                  <option value="">-- Choose User Account --</option>
                  {db.users.map(u => (
                    <option key={u.id} value={u.id}>
                      {u.fullName} ({u.email}) - {u.memberId || u.id}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-neutral-300 uppercase mb-1">Target Role (20 Supported Roles)</label>
                <select
                  value={targetRoleIdToAssign}
                  onChange={e => setTargetRoleIdToAssign(e.target.value as RoleId)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
                >
                  {PHOENIX_ROLES.map(r => (
                    <option key={r.id} value={r.id}>
                      {r.title} ({r.id})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-neutral-300 uppercase mb-1">Academic Session / Term</label>
                <input
                  type="text"
                  value={appointmentTerm}
                  onChange={e => setAppointmentTerm(e.target.value)}
                  placeholder="2026-2027"
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-neutral-300 uppercase mb-1">Appointment Reference</label>
                <input
                  type="text"
                  value={appointmentRefInput}
                  onChange={e => setAppointmentRefInput(e.target.value)}
                  placeholder="e.g. MEPCO/DIR-IT/APPT-2026-42"
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsAssignModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-[#F26A21] text-black font-bold tracking-wider hover:brightness-110 active:scale-95 transition-all"
                >
                  CONFIRM APPOINTMENT
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL C: ADMIN PASSWORD RESET
          ========================================================================= */}
      {passwordResetUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in select-none">
          <div className="relative w-full max-w-sm bg-[#0e1015] border border-neutral-800 rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div className="text-sm font-bold text-white font-['Space_Grotesk']">
                Administrative Password Reset
              </div>
              <button onClick={() => setPasswordResetUser(null)} className="text-neutral-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            {resetSuccessMessage ? (
              <div className="p-3 rounded-lg bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs font-mono">
                {resetSuccessMessage}
              </div>
            ) : (
              <form onSubmit={handleAdminResetPassword} className="space-y-4 text-xs font-mono">
                <p className="text-neutral-400">
                  Resetting password for: <strong className="text-white">{passwordResetUser.fullName}</strong> ({passwordResetUser.email}).
                </p>

                <div>
                  <label className="block text-neutral-300 uppercase mb-1">New Temporary Password (min 8)</label>
                  <input
                    type="password"
                    required
                    value={newPasswordInput}
                    onChange={e => setNewPasswordInput(e.target.value)}
                    placeholder="Enter at least 8 characters"
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="pt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setPasswordResetUser(null)}
                    className="px-4 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white"
                  >
                    CANCEL
                  </button>
                  <button
                    type="submit"
                    disabled={newPasswordInput.length < 8}
                    className="flex-1 py-2 rounded-lg bg-emerald-500 text-black font-bold tracking-wider hover:bg-emerald-400 active:scale-95 transition-all disabled:opacity-50"
                  >
                    UPDATE PASSWORD
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL D: TEMPORARY ACCESS GRANT
          ========================================================================= */}
      {isTempGrantModalOpen && selectedUserForConfig && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in select-none">
          <div className="relative w-full max-w-sm bg-[#0e1015] border border-neutral-800 rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div className="text-sm font-bold text-white font-['Space_Grotesk']">
                Grant Temporary Permission
              </div>
              <button onClick={() => setIsTempGrantModalOpen(false)} className="text-neutral-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleTempGrantSubmit} className="space-y-4 text-xs font-mono">
              <div>
                <label className="block text-neutral-300 uppercase mb-1">Resource Domain</label>
                <select
                  value={tempDomain}
                  onChange={e => setTempDomain(e.target.value as any)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
                >
                  {RESOURCE_DOMAINS.map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-neutral-300 uppercase mb-1">Action Level</label>
                <select
                  value={tempAction}
                  onChange={e => setTempAction(e.target.value as any)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
                >
                  {PERMISSION_ACTIONS.map(a => (
                    <option key={a} value={a}>{a}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-neutral-300 uppercase mb-1">Access Expiry Date</label>
                <input
                  type="date"
                  value={tempExpiryDate}
                  onChange={e => setTempExpiryDate(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-neutral-300 uppercase mb-1">Administrative Justification</label>
                <input
                  type="text"
                  required
                  value={tempReason}
                  onChange={e => setTempReason(e.target.value)}
                  placeholder="Reason for granting temporary access"
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsTempGrantModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-lg bg-sky-500 text-black font-bold tracking-wider hover:bg-sky-400 active:scale-95 transition-all"
                >
                  GRANT ACCESS
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
