import React, { useState } from 'react';
import { 
  UserCheck, 
  Search, 
  UserPlus, 
  ShieldCheck, 
  Calendar, 
  FileText, 
  CheckCircle2, 
  RotateCcw, 
  Trash2, 
  History, 
  AlertTriangle,
  Send,
  Eye,
  Filter
} from 'lucide-react';
import { PhoenixDatabaseSchema, assignRoleInDb, vacateRoleInDb } from '../../server/databaseStore';
import { RoleId, TenureRecord, UserAccount } from '../../types/governance';
import { PHOENIX_ROLES } from '../../utils/permissionMatrix';
import { soundEngine } from '../../utils/soundEngine';

interface OfficeBearerAdminSuiteProps {
  db: PhoenixDatabaseSchema;
  onRefreshDb: () => void;
  currentUserEmail: string;
  initialTab?: 'roster' | 'assign' | 'history' | 'audit';
}

export const OfficeBearerAdminSuite: React.FC<OfficeBearerAdminSuiteProps> = ({
  db,
  onRefreshDb,
  currentUserEmail,
  initialTab = 'roster'
}) => {
  const [activeSubView, setActiveSubView] = useState<'roster' | 'assign' | 'history' | 'audit'>(initialTab);

  React.useEffect(() => {
    if (initialTab) {
      setActiveSubView(initialTab);
    }
  }, [initialTab]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRoleFilter, setSelectedRoleFilter] = useState<string>('ALL');

  // Form State for Appointment / Transfer
  const [selectedRoleId, setSelectedRoleId] = useState<RoleId>('CHAIRPERSON');
  const [candidateEmail, setCandidateEmail] = useState('');
  const [candidateName, setCandidateName] = useState('');
  const [candidateRoll, setCandidateRoll] = useState('');
  const [candidateDept, setCandidateDept] = useState('Mechanical Engineering');
  const [tenureTerm, setTenureTerm] = useState('2026-2027');
  const [appointmentRef, setAppointmentRef] = useState(`PHX-OFF-2026-${Math.floor(100 + Math.random() * 900)}`);
  const [actionSuccessMsg, setActionSuccessMsg] = useState<string | null>(null);

  // Invite user state
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteName, setInviteName] = useState('');
  const [inviteSuccess, setInviteSuccess] = useState<string | null>(null);

  // Get active assignment for role
  const getActiveHolder = (roleId: RoleId) => {
    const assignment = db.roleAssignments.find(a => a.roleId === roleId && a.status === 'ACTIVE');
    if (!assignment) return null;
    const user = db.users.find(u => u.id === assignment.userId);
    return { assignment, user };
  };

  // Handle Role Assignment / Transfer
  const handleAssignRole = (e: React.FormEvent) => {
    e.preventDefault();
    if (!candidateEmail.trim() || !candidateName.trim()) return;

    soundEngine.playClick();
    const roleDef = PHOENIX_ROLES.find(r => r.id === selectedRoleId);
    const roleTitle = roleDef?.title || selectedRoleId;

    assignRoleInDb({
      roleId: selectedRoleId,
      roleTitle,
      userEmail: candidateEmail.trim(),
      fullName: candidateName.trim(),
      rollNo: candidateRoll.trim() || undefined,
      department: candidateDept.trim() || undefined,
      term: tenureTerm,
      appointmentRef,
      appointedBy: 'Dr. J. Thanikachalam (Faculty Coordinator)'
    });

    onRefreshDb();
    setActionSuccessMsg(`Appointed ${candidateName.trim()} (${candidateEmail.trim()}) as ${roleTitle} under ${appointmentRef}!`);

    // Reset fields
    setCandidateEmail('');
    setCandidateName('');
    setCandidateRoll('');
    setAppointmentRef(`PHX-OFF-2026-${Math.floor(100 + Math.random() * 900)}`);

    setTimeout(() => {
      setActionSuccessMsg(null);
    }, 6000);
  };

  // Handle Vacate Role
  const handleVacateRole = (roleId: RoleId, roleTitle: string) => {
    if (confirm(`Are you sure you want to vacate/revoke the position of ${roleTitle}? Historical tenures will be preserved.`)) {
      soundEngine.playClick();
      vacateRoleInDb({
        roleId,
        vacatedBy: 'Dr. J. Thanikachalam (Faculty Coordinator)',
        reason: 'Administrative rotation ratified by Faculty Coordinator'
      });
      onRefreshDb();
      setActionSuccessMsg(`Vacated active assignment for ${roleTitle}.`);
      setTimeout(() => setActionSuccessMsg(null), 5000);
    }
  };

  // Quick prepopulate candidate for transfer
  const handlePrepareTransfer = (roleId: RoleId) => {
    soundEngine.playClick();
    setSelectedRoleId(roleId);
    const current = getActiveHolder(roleId);
    if (current?.user) {
      setCandidateName(current.user.fullName);
      setCandidateEmail(current.user.email);
      setCandidateRoll(current.user.rollNo || '');
      setCandidateDept(current.user.department || 'Mechanical Engineering');
    }
    setActiveSubView('assign');
  };

  // Handle Invite New Cadet
  const handleInviteUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim() || !inviteName.trim()) return;
    soundEngine.playClick();

    // Check if exists
    const exists = db.users.find(u => u.email.toLowerCase() === inviteEmail.trim().toLowerCase());
    if (exists) {
      setInviteSuccess(`User ${inviteEmail.trim()} is already registered in Team Phoenix database!`);
    } else {
      const newUser: UserAccount = {
        id: `USR-${Math.floor(1000 + Math.random() * 9000)}`,
        fullName: inviteName.trim(),
        email: inviteEmail.trim().toLowerCase(),
        department: 'Mechanical Engineering',
        photoUrl: '/assets/images/team-lead.jpg',
        status: 'INVITED',
        createdAt: new Date().toISOString().split('T')[0],
        division: 'Aeris',
        subsystem: 'Apprentice Cadet',
        isInstitutionalVerified: inviteEmail.trim().toLowerCase().endsWith('@mepcoeng.ac.in')
      };
      db.users.push(newUser);
      onRefreshDb();
      setInviteSuccess(`Invitation dispatched to ${inviteEmail.trim()}! Status: INVITED.`);
    }

    setInviteEmail('');
    setInviteName('');
    setTimeout(() => setInviteSuccess(null), 6000);
  };

  const studentRoles = PHOENIX_ROLES.filter(r => r.id !== 'FACULTY_COORDINATOR' && r.id !== 'INTERNAL_MEMBER' && r.id !== 'EXTERNAL_USER');

  // Filtered roles
  const filteredRoles = studentRoles.filter(role => {
    const holder = getActiveHolder(role.id);
    const matchesSearch = 
      role.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (holder?.user?.fullName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (holder?.user?.email || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (holder?.user?.rollNo || '').toLowerCase().includes(searchTerm.toLowerCase());
    
    if (selectedRoleFilter === 'ALL') return matchesSearch;
    return matchesSearch && role.category === selectedRoleFilter;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner & Mode Nav */}
      <div className="bg-neutral-900/90 border border-amber-500/30 rounded-2xl p-5 md:p-6 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-800 pb-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-400 font-bold uppercase tracking-wider mb-1">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Chapter III, Section 3 &bull; Constitutional Governance Suite</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white font-['Space_Grotesk']">
              OFFICE BEARER &amp; ROLE ADMINISTRATION
            </h3>
            <p className="text-xs text-neutral-400 mt-1 max-w-2xl">
              Dr. J. Thanikachalam holds exclusive club-level authority to search registered members, appoint or transfer office-bearer roles, set tenure bounds, and maintain permanent institutional appointment history.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'roster', label: 'Active Roster (16 Portfolios)', icon: UserCheck },
              { id: 'assign', label: 'Appoint / Transfer Role', icon: RotateCcw },
              { id: 'history', label: 'Tenure & Handover History', icon: History },
              { id: 'audit', label: 'Security & Audit Log', icon: FileText },
            ].map(tab => {
              const Icon = tab.icon;
              const isSelected = activeSubView === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveSubView(tab.id as any);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                    isSelected 
                      ? 'bg-amber-500 text-black shadow-lg shadow-amber-950/40' 
                      : 'bg-neutral-950 border border-neutral-800 text-neutral-400 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {actionSuccessMsg && (
          <div className="mt-4 p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-mono flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{actionSuccessMsg}</span>
          </div>
        )}
      </div>

      {/* VIEW 1: ACTIVE ROSTER & CRUD */}
      {activeSubView === 'roster' && (
        <div className="space-y-4">
          {/* Search & Filter Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-neutral-900/60 p-4 rounded-xl border border-neutral-800">
            <div className="relative flex-1 w-full sm:w-auto">
              <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by student name, roll number, or role title..."
                className="w-full bg-neutral-950 border border-neutral-700 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-neutral-500 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <Filter className="w-3.5 h-3.5 text-neutral-400" />
              <select
                value={selectedRoleFilter}
                onChange={(e) => setSelectedRoleFilter(e.target.value)}
                className="bg-neutral-950 border border-neutral-700 rounded-lg px-2.5 py-2 text-xs text-neutral-300 focus:border-amber-500 focus:outline-none"
              >
                <option value="ALL">All Categories</option>
                <option value="Executive Council">Executive Council</option>
                <option value="Secretariat">Secretariat</option>
                <option value="Directorates">Directorates</option>
              </select>
            </div>
          </div>

          {/* Office Bearers Directorate Table */}
          <div className="bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden shadow-xl">
            <div className="p-4 border-b border-neutral-800 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold">
                  2026-2027 Office Bearer Positions ({filteredRoles.length} Managed)
                </h4>
                <p className="text-[11px] text-neutral-400">Tenures governed by Faculty Advisor approval under Chapter III.</p>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded">
                ACTIVE ROTATION
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-neutral-800 text-neutral-500 font-mono text-[10px] uppercase bg-neutral-900/40">
                    <th className="p-3">#</th>
                    <th className="p-3">Portfolio</th>
                    <th className="p-3">Active Appointee</th>
                    <th className="p-3">Institutional Email</th>
                    <th className="p-3">Roll &amp; Department</th>
                    <th className="p-3">Tenure Status</th>
                    <th className="p-3 text-right">Faculty Oversight</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800/60 font-mono">
                  {filteredRoles.map(role => {
                    const active = getActiveHolder(role.id);
                    const isVacant = !active || !active.user;

                    return (
                      <tr key={role.id} className="hover:bg-neutral-900/30 transition-colors">
                        <td className="p-3 text-amber-500 font-bold">
                          #{role.order.toString().padStart(2, '0')}
                        </td>
                        <td className="p-3">
                          <div className="font-bold text-white font-['Space_Grotesk'] text-sm">
                            {role.title}
                          </div>
                          <div className="text-[10px] text-neutral-500 uppercase">{role.category}</div>
                        </td>
                        <td className="p-3">
                          {isVacant ? (
                            <span className="text-red-400 italic text-[11px] font-mono">[VACANT - NEEDS RATIFICATION]</span>
                          ) : (
                            <div className="flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                              <strong className="text-white text-xs">{active.user?.fullName}</strong>
                            </div>
                          )}
                        </td>
                        <td className="p-3 text-neutral-400 text-[11px]">
                          {active?.user?.email || 'unassigned@mepcoeng.ac.in'}
                        </td>
                        <td className="p-3 text-neutral-400 text-[11px]">
                          {active?.user?.rollNo || 'N/A'} &bull; {active?.user?.department || 'Mechanical'}
                        </td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-[9.5px] font-bold border ${
                            isVacant 
                              ? 'bg-red-500/10 border-red-500/30 text-red-400' 
                              : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                          }`}>
                            {isVacant ? 'VACANT' : 'ACTIVE 2026-27'}
                          </span>
                        </td>
                        <td className="p-3 text-right space-x-2">
                          <button
                            type="button"
                            onClick={() => handlePrepareTransfer(role.id)}
                            className="px-2.5 py-1 rounded bg-neutral-800 hover:bg-amber-500 hover:text-black text-amber-400 text-[10px] font-bold transition-colors cursor-pointer"
                            title="Transfer or Reassign Position"
                          >
                            Transfer
                          </button>
                          {!isVacant && (
                            <button
                              type="button"
                              onClick={() => handleVacateRole(role.id, role.title)}
                              className="px-2.5 py-1 rounded bg-red-500/10 hover:bg-red-500 hover:text-white text-red-400 text-[10px] font-bold transition-colors cursor-pointer"
                              title="Vacate Active Assignment"
                            >
                              Vacate
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: APPOINT OR TRANSFER ROLE */}
      {activeSubView === 'assign' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Appointment / Transfer Form (7 cols) */}
          <div className="lg:col-span-7 bg-neutral-900/80 border border-amber-500/30 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="border-b border-neutral-800 pb-3">
              <h4 className="text-base font-bold text-white font-['Space_Grotesk'] flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-amber-400" />
                <span>Executive Office-Bearer Ratification Form</span>
              </h4>
              <p className="text-xs text-neutral-400 mt-1">
                Assigning a position dynamically updates the candidate's dashboard navigation, clearance level, and permissions. Previous records remain archived permanently.
              </p>
            </div>

            <form onSubmit={handleAssignRole} className="space-y-4 text-xs font-mono">
              <div>
                <label className="text-neutral-400 uppercase block mb-1">Target Portfolio</label>
                <select
                  value={selectedRoleId}
                  onChange={(e) => setSelectedRoleId(e.target.value as RoleId)}
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:border-amber-500 text-xs"
                >
                  {studentRoles.map(r => (
                    <option key={r.id} value={r.id}>
                      #{r.order.toString().padStart(2, '0')} {r.title} ({r.category})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-neutral-400 uppercase block mb-1">Institutional Email (@mepcoeng.ac.in)</label>
                  <input
                    type="email"
                    value={candidateEmail}
                    onChange={(e) => setCandidateEmail(e.target.value)}
                    placeholder="e.g. akhileshvs@mepcoeng.ac.in"
                    required
                    className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white placeholder-neutral-500 focus:border-amber-500 text-xs"
                  />
                </div>

                <div>
                  <label className="text-neutral-400 uppercase block mb-1">Candidate Full Name</label>
                  <input
                    type="text"
                    value={candidateName}
                    onChange={(e) => setCandidateName(e.target.value)}
                    placeholder="e.g. Akhilesh V S"
                    required
                    className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white placeholder-neutral-500 focus:border-amber-500 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-neutral-400 uppercase block mb-1">Roll Number</label>
                  <input
                    type="text"
                    value={candidateRoll}
                    onChange={(e) => setCandidateRoll(e.target.value)}
                    placeholder="e.g. 23BME057"
                    className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white placeholder-neutral-500 focus:border-amber-500 text-xs"
                  />
                </div>

                <div>
                  <label className="text-neutral-400 uppercase block mb-1">Academic Department</label>
                  <input
                    type="text"
                    value={candidateDept}
                    onChange={(e) => setCandidateDept(e.target.value)}
                    placeholder="e.g. Mechanical Engineering"
                    className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white placeholder-neutral-500 focus:border-amber-500 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-neutral-400 uppercase block mb-1">Tenure Session</label>
                  <input
                    type="text"
                    value={tenureTerm}
                    onChange={(e) => setTenureTerm(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:border-amber-500 text-xs"
                  />
                </div>

                <div>
                  <label className="text-neutral-400 uppercase block mb-1">Appointment Order Reference</label>
                  <input
                    type="text"
                    value={appointmentRef}
                    onChange={(e) => setAppointmentRef(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:border-amber-500 text-xs"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-black uppercase tracking-wider text-xs transition-colors shadow-lg shadow-amber-950/40 cursor-pointer flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Issue Sanctioned Appointment Order</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right: Invite New Cadet to Register (5 cols) */}
          <div className="lg:col-span-5 bg-neutral-900/60 border border-neutral-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="border-b border-neutral-800 pb-3">
              <h4 className="text-base font-bold text-white font-['Space_Grotesk'] flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-cyan-400" />
                <span>Invite New Cadet / Member</span>
              </h4>
              <p className="text-xs text-neutral-400 mt-1">
                Dispatches an institutional onboarding invitation. Verified @mepcoeng.ac.in emails automatically receive Internal Member status.
              </p>
            </div>

            {inviteSuccess && (
              <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
                {inviteSuccess}
              </div>
            )}

            <form onSubmit={handleInviteUser} className="space-y-3 text-xs font-mono">
              <div>
                <label className="text-neutral-400 uppercase block mb-1">Full Name</label>
                <input
                  type="text"
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  placeholder="e.g. Rajesh Kumar K"
                  required
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white placeholder-neutral-500 focus:border-cyan-500 text-xs"
                />
              </div>

              <div>
                <label className="text-neutral-400 uppercase block mb-1">Institutional Email</label>
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="e.g. rajesh@mepcoeng.ac.in"
                  required
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white placeholder-neutral-500 focus:border-cyan-500 text-xs"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold uppercase tracking-wider text-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Onboarding Invitation</span>
                </button>
              </div>
            </form>

            <div className="pt-4 border-t border-neutral-800 text-[11px] text-neutral-400 space-y-2">
              <div className="text-white font-bold uppercase font-mono text-xs">Identity Verification Rules:</div>
              <ul className="list-disc pl-4 space-y-1">
                <li>Institutional emails ending in <strong className="text-amber-400">@mepcoeng.ac.in</strong> are auto-verified.</li>
                <li>External corporate partners are assigned guest access passes with restricted document clearances.</li>
                <li>User credentials never overwrite organizational roles; identity is completely decoupled from position.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: TENURE & HANDOVER HISTORY */}
      {activeSubView === 'history' && (
        <div className="bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden shadow-xl space-y-4 p-5">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
            <div>
              <h4 className="text-sm font-bold text-white font-['Space_Grotesk'] flex items-center gap-2">
                <History className="w-4 h-4 text-amber-400" />
                <span>Complete Institutional Tenure History &amp; Handover Audit</span>
              </h4>
              <p className="text-xs text-neutral-400 mt-1">
                Permanent record of all past and present office-bearer appointments, tenure periods, successors, and handover memos.
              </p>
            </div>
            <span className="text-xs font-mono text-amber-400 font-bold">
              {db.tenureHistory.length} Recorded Tenures
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b border-neutral-800 text-neutral-500 text-[10px] uppercase bg-neutral-900/40">
                  <th className="p-3">Tenure ID</th>
                  <th className="p-3">Portfolio</th>
                  <th className="p-3">Office Holder</th>
                  <th className="p-3">Session &amp; Dates</th>
                  <th className="p-3">Order Ref</th>
                  <th className="p-3">Successor / Handover</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800/60">
                {db.tenureHistory.map(item => (
                  <tr key={item.id} className="hover:bg-neutral-900/30 transition-colors">
                    <td className="p-3 text-amber-400 font-bold">{item.id}</td>
                    <td className="p-3">
                      <div className="font-bold text-white">{item.roleTitle}</div>
                      <div className="text-[10px] text-neutral-500">{item.roleId}</div>
                    </td>
                    <td className="p-3">
                      <div className="text-white font-bold">{item.holderName}</div>
                      <div className="text-[10px] text-neutral-400">{item.holderEmail}</div>
                    </td>
                    <td className="p-3 text-neutral-400 text-[11px]">
                      <div>{item.term}</div>
                      <div className="text-[10px] text-neutral-500">{item.tenureStart} to {item.tenureEnd}</div>
                    </td>
                    <td className="p-3 text-amber-300 text-[11px]">{item.appointmentRef}</td>
                    <td className="p-3 text-neutral-300 text-[11px]">
                      {item.successorName ? (
                        <div>
                          <span>Successor: <strong className="text-emerald-400">{item.successorName}</strong></span>
                          <div className="text-[9.5px] text-neutral-500">{item.handoverCompletedAt}</div>
                        </div>
                      ) : (
                        <span className="text-neutral-500 italic">Active incumbent</span>
                      )}
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[9.5px] font-bold border ${
                        item.status === 'ACTIVE' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' :
                        item.status === 'COMPLETED' ? 'bg-neutral-800 border-neutral-700 text-neutral-300' :
                        'bg-red-500/10 border-red-500/30 text-red-400'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW 4: SYSTEM & PRIVILEGE AUDIT LOG */}
      {activeSubView === 'audit' && (
        <div className="bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden shadow-xl space-y-4 p-5">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
            <div>
              <h4 className="text-sm font-bold text-white font-['Space_Grotesk'] flex items-center gap-2">
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>Privileged Security &amp; Access Audit Trail</span>
              </h4>
              <p className="text-xs text-neutral-400 mt-1">
                Immutable chronological log of all role appointments, budget authorizations, PDR/CDR clearances, and grievance resolutions.
              </p>
            </div>
            <span className="text-xs font-mono text-cyan-400 font-bold">
              {db.auditLogs.length} Security Events
            </span>
          </div>

          <div className="space-y-2 font-mono text-xs">
            {db.auditLogs.map(log => (
              <div key={log.id} className="p-3 rounded-xl bg-neutral-900/50 border border-neutral-800 flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold">
                      {log.actionType}
                    </span>
                    <span className="text-[10px] text-neutral-500">{new Date(log.timestamp).toLocaleString()}</span>
                    <span className="text-[10px] text-neutral-400">&bull; Ref: {log.targetRef}</span>
                  </div>
                  <div className="text-white text-xs">{log.description}</div>
                </div>

                <div className="text-right text-[11px] text-neutral-400 shrink-0">
                  Actor: <strong className="text-neutral-200">{log.actorName}</strong> ({log.actorRole})
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
