import React from 'react';
import { 
  Users, 
  UserCheck, 
  Rocket, 
  Calendar, 
  AlertCircle, 
  ShieldAlert, 
  CheckCircle2, 
  ArrowRight, 
  Clock, 
  TrendingUp, 
  FileText, 
  DollarSign, 
  Check, 
  X,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Building2,
  Cpu,
  Layers,
  Wrench,
  ShieldCheck,
  AlertTriangle,
  Award,
  ArrowUpRight
} from 'lucide-react';
import { PilotProfile } from '../../types/auth';
import { PhoenixDatabaseSchema, updateVoucherInDb, updateProjectGatewayInDb } from '../../server/databaseStore';
import { soundEngine } from '../../utils/soundEngine';

interface ExecutiveFacultyLandingPageProps {
  user: PilotProfile;
  db: PhoenixDatabaseSchema;
  onNavigateSection: (sectionId: string) => void;
  onRefreshDb: () => void;
}

export const ExecutiveFacultyLandingPage: React.FC<ExecutiveFacultyLandingPageProps> = ({
  user,
  db,
  onNavigateSection,
  onRefreshDb
}) => {
  const isFaculty = user.email === 'jthanik@mepcoeng.ac.in' || user.role.toLowerCase().includes('faculty');

  // =========================================================================
  // 1. DYNAMIC VERIFIED DATABASE METRICS
  // =========================================================================
  const totalMembers = db.users?.length || 0;
  const aerisCount = db.users?.filter(u => u.division === 'Aeris').length || 0;
  const velocisCount = db.users?.filter(u => u.division === 'Velocis').length || 0;
  const ignisCount = db.users?.filter(u => u.division === 'Ignis').length || 0;

  const activeOfficeBearers = db.roleAssignments?.filter(
    r => r.status === 'ACTIVE' && r.roleId !== 'INTERNAL_MEMBER' && r.roleId !== 'EXTERNAL_USER'
  ).length || 0;

  const totalProjects = db.projects?.length || 0;
  const upcomingEvents = db.events?.filter(e => e.status === 'SCHEDULED' || e.status === 'ONGOING') || [];

  // Financial ledger reconciliation
  const totalInflows = db.ledgerEntries?.filter(l => l.direction === 'INCOME').reduce((s, l) => s + l.amountGross, 0) || 0;
  const totalOutflows = db.ledgerEntries?.filter(l => l.direction === 'EXPENDITURE').reduce((s, l) => s + l.amountGross, 0) || 0;
  const netOperatingBalance = totalInflows - totalOutflows;

  // Pending actions items
  const pendingVouchers = db.vouchers?.filter(v => v.status === 'SUBMITTED_TO_TREASURER' || v.status === 'TREASURER_VERIFIED') || [];
  const pendingGateways = db.projects?.filter(p => p.pdrStatus !== 'APPROVED' || p.cdrStatus !== 'APPROVED') || [];
  const openGrievances = db.grievances?.filter(g => g.status === 'FILED' || g.status === 'UNDER_REVIEW') || [];
  const pendingPermissions = db.labPermits?.filter(p => !p.is24x7Authorized) || [];
  const totalPendingApprovals = pendingVouchers.length + pendingGateways.length + pendingPermissions.length;

  // Recent activity logs
  const recentLogs = db.auditLogs?.slice(0, 8) || [];

  // Decision actions
  const handleVoucherDecision = (voucherId: string, status: 'APPROVED_BY_FACULTY' | 'REJECTED') => {
    soundEngine.playClick();
    updateVoucherInDb(
      voucherId,
      status,
      status === 'APPROVED_BY_FACULTY' 
        ? 'Formally approved and signed by Faculty Coordinator under Charter Chapter VIII.' 
        : 'Returned for quotation and technical verification.',
      'Dr. J. Thanikachalam (Faculty Coordinator)'
    );
    onRefreshDb();
  };

  const handleToggleGate = (projectId: string, gate: 'pdr' | 'cdr', currentStatus: string) => {
    soundEngine.playClick();
    const newStatus: 'APPROVED' | 'PENDING' = currentStatus === 'APPROVED' ? 'PENDING' : 'APPROVED';
    updateProjectGatewayInDb(
      projectId,
      gate,
      newStatus,
      'Dr. J. Thanikachalam (Faculty Coordinator)'
    );
    onRefreshDb();
  };

  return (
    <div className="space-y-6 text-left antialiased font-sans select-none">
      
      {/* =========================================================================
          SECTION A: WELCOME AND IDENTITY SECTION
          ========================================================================= */}
      <div className="rounded-2xl border border-neutral-800 bg-[#12141a] p-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 relative z-10">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-amber-500/50 bg-neutral-900 shadow-md shrink-0">
              <img
                src="/assets/images/clean-mepco-building.jpg"
                alt="Dr. J. Thanikachalam Institutional Crest"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                  <span>SUPREME ADVISORY &amp; CHARTER GOVERNANCE</span>
                </span>
                <span className="text-[11px] font-mono text-neutral-400">
                  Academic Session: <strong className="text-white">2026–2027</strong>
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight font-['Space_Grotesk']">
                Dr. J. Thanikachalam
              </h1>

              <p className="text-xs sm:text-sm text-neutral-400 max-w-3xl leading-relaxed">
                Senior Staff Advisor &amp; Faculty Coordinator (Associate Professor) &bull; Department of Mechanical Engineering &bull; 
                Mepco Schlenk Engineering College (Autonomous), Sivakasi. Institutional authority overseeing collegiate budgets, team governance, lab clearances, research, and national competitions.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end justify-between gap-3 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-neutral-800">
            <div className="text-left md:text-right">
              <div className="text-[10px] text-neutral-500 uppercase font-mono tracking-wider">Account &amp; System State</div>
              <div className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5 md:justify-end mt-0.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono">Active &bull; Verified Institutional Authority</span>
              </div>
            </div>

            <button
              onClick={() => onNavigateSection('reports')}
              className="px-3.5 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-200 text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer hover:border-amber-500/50"
            >
              <FileText className="w-3.5 h-3.5 text-[#F26A21]" />
              <span>Export Dossier</span>
            </button>
          </div>
        </div>
      </div>

      {/* =========================================================================
          SECTION B: ORGANISATION SUMMARY (6 COMPACT KPI CARDS)
          ========================================================================= */}
      <div>
        <div className="flex items-center justify-between mb-2 px-1">
          <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest font-bold">
            ORGANISATIONAL VITALS // VERIFIED PERSISTED RECORDS
          </span>
          <span className="text-[10px] font-mono text-neutral-500">
            Click any KPI card to inspect module
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {/* Card 1: Total Registered Members */}
          <div 
            onClick={() => onNavigateSection('people')}
            className="p-4 rounded-xl border border-neutral-800 bg-[#12141a] hover:border-[#F26A21]/60 transition-all cursor-pointer shadow-sm group hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-between text-neutral-400 mb-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider">Registered Members</span>
              <Users className="w-4 h-4 group-hover:text-[#F26A21] transition-colors" />
            </div>
            <div className="text-2xl font-bold text-white font-['Space_Grotesk']">
              {totalMembers}
            </div>
            <div className="text-[10px] font-mono text-neutral-400 truncate mt-0.5">
              Aeris: {aerisCount} &bull; Velocis: {velocisCount} &bull; Ignis: {ignisCount}
            </div>
          </div>

          {/* Card 2: Active Office Bearers */}
          <div 
            onClick={() => onNavigateSection('office-bearers')}
            className="p-4 rounded-xl border border-neutral-800 bg-[#12141a] hover:border-[#F26A21]/60 transition-all cursor-pointer shadow-sm group hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-between text-neutral-400 mb-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider">Office Bearers</span>
              <UserCheck className="w-4 h-4 group-hover:text-[#F26A21] transition-colors" />
            </div>
            <div className="text-2xl font-bold text-white font-['Space_Grotesk']">
              {activeOfficeBearers}
            </div>
            <div className="text-[10px] font-mono text-emerald-400 truncate mt-0.5">
              Constitutional Council
            </div>
          </div>

          {/* Card 3: Active Projects */}
          <div 
            onClick={() => onNavigateSection('projects')}
            className="p-4 rounded-xl border border-neutral-800 bg-[#12141a] hover:border-[#F26A21]/60 transition-all cursor-pointer shadow-sm group hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-between text-neutral-400 mb-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider">Active Projects</span>
              <Rocket className="w-4 h-4 group-hover:text-[#F26A21] transition-colors" />
            </div>
            <div className="text-2xl font-bold text-white font-['Space_Grotesk']">
              {totalProjects}
            </div>
            <div className="text-[10px] font-mono text-neutral-400 truncate mt-0.5">
              UAV, BAJA &amp; Exosuit
            </div>
          </div>

          {/* Card 4: Upcoming Events */}
          <div 
            onClick={() => onNavigateSection('events')}
            className="p-4 rounded-xl border border-neutral-800 bg-[#12141a] hover:border-[#F26A21]/60 transition-all cursor-pointer shadow-sm group hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-between text-neutral-400 mb-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider">Scheduled Events</span>
              <Calendar className="w-4 h-4 group-hover:text-[#F26A21] transition-colors" />
            </div>
            <div className="text-2xl font-bold text-white font-['Space_Grotesk']">
              {upcomingEvents.length}
            </div>
            <div className="text-[10px] font-mono text-neutral-400 truncate mt-0.5">
              Trial Days &amp; Reviews
            </div>
          </div>

          {/* Card 5: Pending Approvals */}
          <div 
            onClick={() => onNavigateSection('budgets')}
            className="p-4 rounded-xl border border-neutral-800 bg-[#12141a] hover:border-[#F26A21]/60 transition-all cursor-pointer shadow-sm group hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-between text-neutral-400 mb-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider">Pending Approvals</span>
              <AlertCircle className={`w-4 h-4 ${totalPendingApprovals > 0 ? 'text-amber-400' : 'text-neutral-500'}`} />
            </div>
            <div className="text-2xl font-bold text-white font-['Space_Grotesk']">
              {totalPendingApprovals}
            </div>
            <div className="text-[10px] font-mono text-amber-400 truncate mt-0.5">
              {pendingVouchers.length} Vouchers Due
            </div>
          </div>

          {/* Card 6: Open Grievances */}
          <div 
            onClick={() => onNavigateSection('grievance')}
            className="p-4 rounded-xl border border-neutral-800 bg-[#12141a] hover:border-[#F26A21]/60 transition-all cursor-pointer shadow-sm group hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-between text-neutral-400 mb-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider">Open Grievances</span>
              <ShieldAlert className="w-4 h-4 group-hover:text-[#F26A21] transition-colors" />
            </div>
            <div className="text-2xl font-bold text-white font-['Space_Grotesk']">
              {openGrievances.length}
            </div>
            <div className="text-[10px] font-mono text-neutral-400 truncate mt-0.5">
              Chapter XI Redressal
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          SECTION C: PRIORITY ADMINISTRATIVE ACTIONS (URGENT QUEUE)
          ========================================================================= */}
      <div className="rounded-2xl border border-neutral-800 bg-[#12141a] p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white font-mono flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-[#F26A21]" />
              <span>Priority Administrative Decision Desk</span>
            </h2>
            <p className="text-xs text-neutral-400 mt-0.5">
              Financial vouchers, engineering gateway clearances, and student grievances awaiting Faculty Coordinator review.
            </p>
          </div>
          <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
            {totalPendingApprovals} ACTION ITEMS DUE
          </span>
        </div>

        {totalPendingApprovals === 0 ? (
          <div className="py-8 text-center text-neutral-500 text-xs font-mono border border-dashed border-neutral-800 rounded-xl">
            <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-2 opacity-80" />
            <div className="font-bold text-neutral-300">All Requisition Vouchers &amp; Clearances Up To Date</div>
            <p className="text-[11px] text-neutral-500 mt-0.5">No disbursements or gateways currently require Faculty Coordinator intervention.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {/* Pending Financial Vouchers */}
            {pendingVouchers.map(vouch => (
              <div 
                key={vouch.id}
                className="p-4 rounded-xl border border-neutral-800 bg-[#161820] flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-neutral-700 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-neutral-900 border border-neutral-700 text-neutral-300">
                      {vouch.voucherNumber}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-orange-400 uppercase">
                      {vouch.division} Division Requisition
                    </span>
                    <span className="text-[10px] text-neutral-500 font-mono">
                      Date: {vouch.requestedDate}
                    </span>
                  </div>

                  <div className="text-xs font-bold text-white">
                    {vouch.title} &bull; <span className="text-orange-400 font-mono">₹{vouch.amount.toLocaleString('en-IN')}</span>
                  </div>

                  <div className="text-[11px] text-neutral-400">
                    Vendor: <strong className="text-neutral-200">{vouch.vendorName}</strong> &bull; Requested by: {vouch.requestedByName}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleVoucherDecision(vouch.id, 'APPROVED_BY_FACULTY')}
                    className="px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-mono font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                    <span>Approve Voucher</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleVoucherDecision(vouch.id, 'REJECTED')}
                    className="px-3 py-1.5 rounded-lg bg-neutral-900 hover:bg-red-950/40 border border-neutral-800 hover:border-red-500/40 text-neutral-400 hover:text-red-400 text-xs font-mono transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Return</span>
                  </button>
                </div>
              </div>
            ))}

            {/* Pending Capstone Design Gateways */}
            {pendingGateways.map(proj => (
              <div 
                key={proj.id}
                className="p-4 rounded-xl border border-neutral-800 bg-[#161820] flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-neutral-700 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold text-sky-400 uppercase">
                      Capstone Gateway Review &bull; {proj.division}
                    </span>
                    <span className="text-[10px] font-mono text-neutral-500">{proj.code}</span>
                  </div>
                  <div className="text-xs font-bold text-white mt-0.5">{proj.title}</div>
                  <div className="text-[11px] text-neutral-400">
                    Lead: {proj.leadResearcher} &bull; Mentor: {proj.facultyMentor}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggleGate(proj.id, 'pdr', proj.pdrStatus)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition-colors cursor-pointer ${
                      proj.pdrStatus === 'APPROVED'
                        ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-400'
                        : 'bg-amber-500/10 border-amber-500/30 text-amber-300 hover:bg-amber-500/20'
                    }`}
                  >
                    PDR Gateway: {proj.pdrStatus}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleGate(proj.id, 'cdr', proj.cdrStatus)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition-colors cursor-pointer ${
                      proj.cdrStatus === 'APPROVED'
                        ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-400'
                        : 'bg-amber-500/10 border-amber-500/30 text-amber-300 hover:bg-amber-500/20'
                    }`}
                  >
                    CDR Gateway: {proj.cdrStatus}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* =========================================================================
          SECTION D: PROJECT AND COMPETITION OVERVIEW
          ========================================================================= */}
      <div className="rounded-2xl border border-neutral-800 bg-[#12141a] p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white font-mono flex items-center gap-2">
              <Rocket className="w-4 h-4 text-sky-400" />
              <span>Project &amp; Competition Progression</span>
            </h2>
            <p className="text-xs text-neutral-400 mt-0.5">
              Collegiate research undertakings monitored through PDR/CDR gateway milestones.
            </p>
          </div>
          <button
            onClick={() => onNavigateSection('projects')}
            className="text-xs font-mono text-[#F26A21] hover:underline flex items-center gap-1 font-bold"
          >
            <span>Detailed Project Hub</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="rounded-xl border border-neutral-800 overflow-hidden">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-neutral-800 bg-neutral-900/60 text-neutral-400 uppercase text-[10px]">
                <th className="py-3 px-4">Project Name &amp; Code</th>
                <th className="py-3 px-4">Division</th>
                <th className="py-3 px-4">Project Lead</th>
                <th className="py-3 px-4">Current Stage</th>
                <th className="py-3 px-4">PDR Gate</th>
                <th className="py-3 px-4">CDR Gate</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800/60 font-sans">
              {db.projects.map(p => (
                <tr key={p.id} className="hover:bg-neutral-900/40 transition-colors">
                  <td className="py-3 px-4">
                    <div className="font-bold text-white text-xs">{p.title}</div>
                    <div className="text-[10px] font-mono text-neutral-500">{p.code}</div>
                  </td>
                  <td className="py-3 px-4 font-mono text-neutral-300">
                    {p.division}
                  </td>
                  <td className="py-3 px-4 font-mono text-amber-400">
                    {p.leadResearcher}
                  </td>
                  <td className="py-3 px-4 font-mono text-neutral-300">
                    {p.status.replace(/_/g, ' ')}
                  </td>
                  <td className="py-3 px-4 font-mono">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      p.pdrStatus === 'APPROVED' ? 'text-emerald-400 bg-emerald-950/30' : 'text-amber-400 bg-amber-950/30'
                    }`}>
                      {p.pdrStatus}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-mono">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      p.cdrStatus === 'APPROVED' ? 'text-emerald-400 bg-emerald-950/30' : 'text-amber-400 bg-amber-950/30'
                    }`}>
                      {p.cdrStatus}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => onNavigateSection('projects')}
                      className="px-2.5 py-1 rounded bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-mono text-neutral-300 hover:text-white transition-colors cursor-pointer"
                    >
                      Open
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* =========================================================================
          SECTION E: FINANCIAL SUMMARY (DOUBLE-ENTRY LEDGER VITALS)
          ========================================================================= */}
      <div className="rounded-2xl border border-neutral-800 bg-[#12141a] p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white font-mono flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-emerald-400" />
              <span>Verified Financial Position &amp; Budget Reconciliations</span>
            </h2>
            <p className="text-xs text-neutral-400 mt-0.5">
              Operating liquidity and expenditure records reconciled from double-entry ledger logs.
            </p>
          </div>
          <button
            onClick={() => onNavigateSection('ledger')}
            className="text-xs font-mono text-[#F26A21] hover:underline flex items-center gap-1 font-bold"
          >
            <span>Ledger Records</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800">
            <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">Net Operating Balance</div>
            <div className="text-2xl font-black text-white font-['Space_Grotesk'] mt-1">
              ₹{netOperatingBalance.toLocaleString('en-IN')}
            </div>
            <div className="text-[10px] font-mono text-emerald-400 mt-0.5">Available for Operations</div>
          </div>

          <div className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800">
            <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">Verified Inflows</div>
            <div className="text-2xl font-bold text-emerald-400 font-['Space_Grotesk'] mt-1">
              +₹{totalInflows.toLocaleString('en-IN')}
            </div>
            <div className="text-[10px] font-mono text-neutral-400 mt-0.5">Institutional &amp; Sponsorship</div>
          </div>

          <div className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800">
            <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">Verified Disbursements</div>
            <div className="text-2xl font-bold text-neutral-300 font-['Space_Grotesk'] mt-1">
              -₹{totalOutflows.toLocaleString('en-IN')}
            </div>
            <div className="text-[10px] font-mono text-neutral-400 mt-0.5">Procurement &amp; Fabrication</div>
          </div>

          <div className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800">
            <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">Pending Requisitions</div>
            <div className="text-2xl font-bold text-amber-400 font-['Space_Grotesk'] mt-1">
              {pendingVouchers.length} Vouchers
            </div>
            <div className="text-[10px] font-mono text-amber-400 mt-0.5">Awaiting Sign-off</div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          SECTION F: ORGANISATIONAL OVERSIGHT & TENURE STATUS
          ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Office Bearers Roster */}
        <div className="rounded-2xl border border-neutral-800 bg-[#12141a] p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white font-mono flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-purple-400" />
              <span>Active Constitutional Officers</span>
            </h3>
            <button
              onClick={() => onNavigateSection('office-bearers')}
              className="text-xs font-mono text-orange-400 hover:underline"
            >
              Full Roster
            </button>
          </div>

          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {db.roleAssignments?.filter(r => r.status === 'ACTIVE' && r.roleId !== 'INTERNAL_MEMBER' && r.roleId !== 'EXTERNAL_USER').slice(0, 5).map(asn => {
              const u = db.users.find(usr => usr.id === asn.userId);
              return (
                <div key={asn.id} className="p-3 rounded-xl bg-neutral-900/60 border border-neutral-800 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-white">{u?.fullName || asn.userId}</div>
                    <div className="text-[10px] font-mono text-amber-400">{asn.roleId} &bull; Term: {asn.term}</div>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 px-2 py-0.5 rounded bg-emerald-950/30 border border-emerald-500/30">
                    ACTIVE
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Division Cadre Distribution */}
        <div className="rounded-2xl border border-neutral-800 bg-[#12141a] p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white font-mono flex items-center gap-2">
              <Building2 className="w-4 h-4 text-teal-400" />
              <span>Division Cadre Distribution</span>
            </h3>
            <button
              onClick={() => onNavigateSection('divisions')}
              className="text-xs font-mono text-orange-400 hover:underline"
            >
              Divisions
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-sky-950/20 border border-sky-500/30 text-center">
              <div className="text-[10px] font-mono text-sky-400 font-bold uppercase">Aeris (UAV)</div>
              <div className="text-2xl font-bold text-white font-['Space_Grotesk'] mt-1">{aerisCount}</div>
              <div className="text-[9px] font-mono text-neutral-400 mt-0.5">Cadet Engineers</div>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/30 text-center">
              <div className="text-[10px] font-mono text-amber-400 font-bold uppercase">Velocis (BAJA)</div>
              <div className="text-2xl font-bold text-white font-['Space_Grotesk'] mt-1">{velocisCount}</div>
              <div className="text-[9px] font-mono text-neutral-400 mt-0.5">Cadet Engineers</div>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/30 text-center">
              <div className="text-[10px] font-mono text-rose-400 font-bold uppercase">Ignis (Robotics)</div>
              <div className="text-2xl font-bold text-white font-['Space_Grotesk'] mt-1">{ignisCount}</div>
              <div className="text-[9px] font-mono text-neutral-400 mt-0.5">Cadet Engineers</div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          SECTION G: RECENT CHRONOLOGICAL ACTIVITY FEED
          ========================================================================= */}
      <div className="rounded-2xl border border-neutral-800 bg-[#12141a] p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white font-mono flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#F26A21]" />
              <span>Recent Institutional Governance Trail</span>
            </h2>
            <p className="text-xs text-neutral-400 mt-0.5">
              Traceable records of role appointments, gateway decisions, and charter compliance.
            </p>
          </div>
          <button 
            onClick={() => onNavigateSection('audit')}
            className="text-xs font-mono text-[#F26A21] hover:underline flex items-center gap-1 font-bold"
          >
            <span>Full Audit History</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {recentLogs.length === 0 ? (
          <div className="py-6 text-center text-neutral-500 text-xs font-mono">No administrative actions logged yet.</div>
        ) : (
          <div className="space-y-2.5">
            {recentLogs.map((log, idx) => (
              <div 
                key={log.id || idx}
                className="flex items-start gap-3 p-3 rounded-xl border border-neutral-800 bg-[#161820] text-xs"
              >
                <div className="w-2 h-2 rounded-full bg-[#F26A21] mt-1.5 shrink-0" />
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-white font-mono text-[11px]">
                      {log.actionType} &bull; <span className="text-amber-400">{log.resourceDomain}</span>
                    </span>
                    <span className="text-[10px] text-neutral-400 font-mono">
                      {log.timestamp?.replace('T', ' ').slice(0, 16)}
                    </span>
                  </div>
                  <p className="text-neutral-300 font-sans text-xs">
                    {log.description}
                  </p>
                  <div className="text-[10px] text-neutral-500 font-mono">
                    Actor: <strong className="text-neutral-300">{log.actorName}</strong> ({log.actorRole})
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
