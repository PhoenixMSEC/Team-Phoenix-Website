import React, { useState } from 'react';
import { 
  Users, 
  Rocket, 
  DollarSign, 
  Package, 
  Calendar, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  ArrowUpRight, 
  ShieldCheck, 
  Activity, 
  Sparkles, 
  Wrench, 
  FileText, 
  Mail, 
  Zap, 
  ChevronRight, 
  TrendingUp, 
  Cpu 
} from 'lucide-react';
import { PhoenixDatabaseSchema } from '../../../server/databaseStore';
import { PilotProfile } from '../../../types/auth';
import { soundEngine } from '../../../utils/soundEngine';
import { ErpModuleId } from '../../../types/erp';
import { RoleSpecificDashboardController } from './RoleSpecificDashboardController';

interface ErpOverviewModuleProps {
  user: PilotProfile;
  db: PhoenixDatabaseSchema;
  onNavigateModule: (mod: ErpModuleId) => void;
  onRefreshDb: () => void;
}

export const ErpOverviewModule: React.FC<ErpOverviewModuleProps> = ({
  user,
  db,
  onNavigateModule,
  onRefreshDb
}) => {
  const [cockpitView, setCockpitView] = useState<'institutional' | 'role_portfolio'>('institutional');
  const isFaculty = user.email === 'jthanik@mepcoeng.ac.in' || user.role.toLowerCase().includes('faculty');

  // Computed metrics directly from databaseStore without artificial fallbacks
  const totalUsers = db.users?.length || 0;
  const activeProjects = db.projects?.length || 0;
  const totalAssets = db.assets?.length || 0;
  const activeCheckouts = db.checkouts?.filter(c => c.status === 'ACTIVE_BORROWED').length || 0;
  const upcomingEvents = db.events?.filter(e => e.status === 'SCHEDULED' || e.status === 'ONGOING').length || 0;
  
  // Pending approvals
  const pendingVouchers = db.vouchers?.filter(v => v.status === 'TREASURER_VERIFIED' || v.status === 'SUBMITTED_TO_TREASURER') || [];
  const pendingPDR = db.projects?.filter(p => p.pdrStatus === 'UNDER_REVIEW' || p.pdrStatus === 'PENDING') || [];
  const pendingGrievances = db.grievances?.filter(g => g.status === 'FILED' || g.status === 'UNDER_REVIEW') || [];

  const totalPending = pendingVouchers.length + pendingPDR.length + (isFaculty ? pendingGrievances.length : 0);

  // Financial summary directly from double-entry ledger entries
  const totalIncome = db.ledgerEntries?.filter(l => l.direction === 'INCOME').reduce((acc, l) => acc + l.amountGross, 0) || 0;
  const totalExpenditure = db.ledgerEntries?.filter(l => l.direction === 'EXPENDITURE').reduce((acc, l) => acc + l.amountGross, 0) || 0;
  const netSolvency = totalIncome - totalExpenditure;

  return (
    <div className="space-y-6 text-left font-mono">
      {/* Top Banner */}
      <div className="p-6 rounded-2xl border border-amber-500/30 bg-gradient-to-r from-neutral-950 via-neutral-900 to-black relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#F26A21]/5 blur-3xl pointer-events-none rounded-full" />
        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-400 font-bold uppercase tracking-widest mb-1.5">
              <Sparkles className="w-4 h-4 text-[#F26A21]" />
              <span>MEPCO SCHLENK ENGINEERING COLLEGE &bull; TEAM PHOENIX WORKSPACE</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white font-['Space_Grotesk'] tracking-tight">
              Institutional Engineering Operations System
            </h1>
            <p className="text-xs text-neutral-400 mt-1 max-w-2xl font-sans">
              Centralised administration, division R&amp;D governance, double-entry financial accounting, and resource allocation across Aeris, Velocis, and Ignis.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="px-3 py-1.5 rounded-xl bg-neutral-900/90 border border-neutral-700/60 text-xs">
              <span className="text-neutral-500 text-[10px] uppercase block">Authenticated Role</span>
              <span className="font-bold text-amber-300 font-mono text-[11px] flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                {user.role}
              </span>
            </div>
            <button
              onClick={() => {
                soundEngine.playClick();
                onNavigateModule('reports');
              }}
              className="px-3.5 py-2 rounded-xl bg-[#F26A21] hover:bg-[#d85816] text-black font-bold text-xs uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer shadow-lg shadow-orange-950/40"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Institutional Reports</span>
            </button>
          </div>
        </div>
      </div>

      {/* View Switcher: Cross-Module Vitals vs Role Operations Desk */}
      <div className="flex flex-wrap gap-2 border-b border-neutral-800 pb-3">
        <button
          onClick={() => { soundEngine.playClick(); setCockpitView('institutional'); }}
          className={`px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
            cockpitView === 'institutional' 
              ? 'bg-amber-500 text-black shadow-lg shadow-amber-950/40' 
              : 'bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700'
          }`}
        >
          <TrendingUp className="w-3.5 h-3.5" />
          <span>Cross-Module Vitals &amp; Approvals</span>
        </button>

        <button
          onClick={() => { soundEngine.playClick(); setCockpitView('role_portfolio'); }}
          className={`px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
            cockpitView === 'role_portfolio' 
              ? 'bg-[#F26A21] text-black shadow-lg shadow-orange-950/40' 
              : 'bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Active Portfolio Desk: {user.role}</span>
        </button>
      </div>

      {cockpitView === 'role_portfolio' ? (
        <RoleSpecificDashboardController
          user={user}
          db={db}
          onRefreshDb={onRefreshDb}
          onNavigate={onNavigateModule as any}
        />
      ) : (
        <>
          {/* Primary KPI Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div 
          onClick={() => { soundEngine.playClick(); onNavigateModule('people'); }}
          className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800 hover:border-amber-500/40 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-neutral-400 mb-2">
            <span className="text-[10px] uppercase font-bold text-neutral-500">Cadet Roster</span>
            <Users className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
          </div>
          <div className="text-2xl font-black text-white font-['Space_Grotesk']">{totalUsers}</div>
          <div className="text-[10px] text-cyan-400 mt-1">
            {totalUsers > 0 ? `${totalUsers} Registered Cadets` : 'No Cadets Enrolled'}
          </div>
        </div>

        <div 
          onClick={() => { soundEngine.playClick(); onNavigateModule('projects'); }}
          className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800 hover:border-amber-500/40 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-neutral-400 mb-2">
            <span className="text-[10px] uppercase font-bold text-neutral-500">Active R&amp;D</span>
            <Rocket className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
          </div>
          <div className="text-2xl font-black text-white font-['Space_Grotesk']">{activeProjects} Projects</div>
          <div className="text-[10px] text-amber-400 mt-1">Aeris &bull; Velocis &bull; Ignis</div>
        </div>

        <div 
          onClick={() => { soundEngine.playClick(); onNavigateModule('finance'); }}
          className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800 hover:border-amber-500/40 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-neutral-400 mb-2">
            <span className="text-[10px] uppercase font-bold text-neutral-500">Net Solvency</span>
            <DollarSign className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
          </div>
          <div className="text-2xl font-black text-emerald-400 font-['Space_Grotesk']">
            ₹{netSolvency.toLocaleString('en-IN')}
          </div>
          <div className="text-[10px] text-neutral-400 mt-1">Double-Entry Ledger</div>
        </div>

        <div 
          onClick={() => { soundEngine.playClick(); onNavigateModule('inventory'); }}
          className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800 hover:border-amber-500/40 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-neutral-400 mb-2">
            <span className="text-[10px] uppercase font-bold text-neutral-500">Asset Register</span>
            <Package className="w-4 h-4 text-purple-400 group-hover:scale-110 transition-transform" />
          </div>
          <div className="text-2xl font-black text-white font-['Space_Grotesk']">{totalAssets} Units</div>
          <div className="text-[10px] text-purple-400 mt-1">
            {totalAssets > 0 ? `${totalAssets} Registered Machines` : 'Awaiting Asset Registration'}
          </div>
        </div>

        <div 
          onClick={() => { soundEngine.playClick(); onNavigateModule('inventory'); }}
          className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800 hover:border-amber-500/40 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-neutral-400 mb-2">
            <span className="text-[10px] uppercase font-bold text-neutral-500">Active Checkouts</span>
            <Wrench className="w-4 h-4 text-sky-400 group-hover:scale-110 transition-transform" />
          </div>
          <div className="text-2xl font-black text-white font-['Space_Grotesk']">{activeCheckouts} Issued</div>
          <div className="text-[10px] text-sky-400 mt-1">
            {activeCheckouts > 0 ? `${activeCheckouts} Items In Field` : 'All Equipment In Bay'}
          </div>
        </div>

        <div 
          onClick={() => { soundEngine.playClick(); onNavigateModule('events'); }}
          className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800 hover:border-amber-500/40 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-neutral-400 mb-2">
            <span className="text-[10px] uppercase font-bold text-neutral-500">Calendar</span>
            <Calendar className="w-4 h-4 text-rose-400 group-hover:scale-110 transition-transform" />
          </div>
          <div className="text-2xl font-black text-white font-['Space_Grotesk']">{upcomingEvents} Events</div>
          <div className="text-[10px] text-rose-400 mt-1">
            {upcomingEvents > 0 ? `${upcomingEvents} Scheduled Activities` : 'No Scheduled Activities'}
          </div>
        </div>
      </div>

      {/* Two-Column Workspaces: Pending Approvals & Division Vitals */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Actionable Approvals & Division Gateways */}
        <div className="lg:col-span-2 space-y-6">
          {/* Pending Approvals Widget */}
          <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-800/80 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white font-['Space_Grotesk']">
                    Administrative Action Items &amp; Approvals
                  </h3>
                  <span className="text-[10px] text-neutral-400">Requires institutional review or signature</span>
                </div>
              </div>
              <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold ${
                totalPending > 0 ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
              }`}>
                {totalPending} ACTIONABLE ITEMS
              </span>
            </div>

            <div className="space-y-2.5">
              {pendingVouchers.map(vouch => (
                <div 
                  key={vouch.id}
                  className="p-3.5 rounded-xl bg-neutral-900/70 border border-neutral-800 hover:border-amber-500/40 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-start gap-2.5">
                    <DollarSign className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                    <div>
                      <div className="font-bold text-white flex items-center gap-2">
                        <span>{vouch.voucherNumber}: {vouch.title}</span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-neutral-800 text-neutral-300">{vouch.division}</span>
                      </div>
                      <div className="text-[11px] text-neutral-400">
                        Requested by {vouch.requestedByName} &bull; Vendor: {vouch.vendorName}
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-black text-white text-sm">₹{vouch.amount.toLocaleString('en-IN')}</div>
                    <button
                      onClick={() => { soundEngine.playClick(); onNavigateModule('finance'); }}
                      className="text-[10px] text-amber-400 hover:underline flex items-center gap-1 ml-auto mt-0.5"
                    >
                      <span>Review in Finance</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}

              {pendingPDR.map(proj => (
                <div 
                  key={proj.id}
                  className="p-3.5 rounded-xl bg-neutral-900/70 border border-neutral-800 hover:border-cyan-500/40 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-start gap-2.5">
                    <Cpu className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                    <div>
                      <div className="font-bold text-white flex items-center gap-2">
                        <span>{proj.code}: {proj.title}</span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300">{proj.division}</span>
                      </div>
                      <div className="text-[11px] text-neutral-400">
                        Lead: {proj.leadResearcher} &bull; Safety Factor: {proj.safetyFactor}
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 font-bold border border-amber-500/30">
                      PDR AUDIT DUE
                    </span>
                    <button
                      onClick={() => { soundEngine.playClick(); onNavigateModule('projects'); }}
                      className="text-[10px] text-cyan-400 hover:underline flex items-center gap-1 ml-auto mt-1"
                    >
                      <span>Technical Gate</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}

              {isFaculty && pendingGrievances.map(grv => (
                <div 
                  key={grv.id}
                  className="p-3.5 rounded-xl bg-neutral-900/70 border border-red-500/30 hover:border-red-500/60 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                    <div>
                      <div className="font-bold text-white flex items-center gap-2">
                        <span>{grv.caseRef}: {grv.subject}</span>
                        <span className="text-[9px] px-1.5 py-0.2 rounded bg-red-500/20 text-red-300">CONFIDENTIAL</span>
                      </div>
                      <div className="text-[11px] text-neutral-400">
                        Filed on {grv.dateFiled} &bull; Category: {grv.category}
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <button
                      onClick={() => { soundEngine.playClick(); onNavigateModule('grievance'); }}
                      className="text-[10px] text-red-400 hover:underline flex items-center gap-1 ml-auto"
                    >
                      <span>Faculty Resolve</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}

              {totalPending === 0 && (
                <div className="p-6 text-center text-neutral-500 text-xs">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                  All institutional vouchers, gateways, and cases are currently reviewed and settled.
                </div>
              )}
            </div>
          </div>

          {/* Technical Divisions Operational Matrix */}
          <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-800/80 pb-3">
              <h3 className="text-sm font-bold text-white font-['Space_Grotesk'] flex items-center gap-2">
                <Rocket className="w-4 h-4 text-[#F26A21]" />
                <span>Division Engineering Status (Aeris &bull; Velocis &bull; Ignis)</span>
              </h3>
              <button
                onClick={() => { soundEngine.playClick(); onNavigateModule('projects'); }}
                className="text-[11px] text-amber-400 hover:underline flex items-center gap-1"
              >
                <span>View Full Portfolio</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-4 rounded-xl bg-neutral-900/60 border border-sky-500/30 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-sky-400">
                  <span>AERIS (AEROSPACE)</span>
                  <span className="text-[10px] font-mono text-emerald-400">95% CDR</span>
                </div>
                <h4 className="text-xs font-bold text-white">Autonomous Perching UAV</h4>
                <p className="text-[11px] text-neutral-400 leading-relaxed font-sans">
                  Ducted quadrotor with compliant landing claws. Pixhawk 6X SITL simulations completed.
                </p>
                <div className="text-[10px] text-neutral-500 pt-2 border-t border-neutral-800">
                  Allocated: ₹2,80,000 &bull; Lead: Akhilesh V S
                </div>
              </div>

              <div className="p-4 rounded-xl bg-neutral-900/60 border border-red-500/30 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-red-400">
                  <span>VELOCIS (GROUND)</span>
                  <span className="text-[10px] font-mono text-emerald-400">92% CDR</span>
                </div>
                <h4 className="text-xs font-bold text-white">SAE BAJA 2027 All-Terrain</h4>
                <p className="text-[11px] text-neutral-400 leading-relaxed font-sans">
                  AISI 4130 chromoly roll cage welded. Wilwood braking circuit and custom CVT fitted.
                </p>
                <div className="text-[10px] text-neutral-500 pt-2 border-t border-neutral-800">
                  Allocated: ₹3,50,000 &bull; Lead: Jeyaveeran M
                </div>
              </div>

              <div className="p-4 rounded-xl bg-neutral-900/60 border border-emerald-500/30 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-emerald-400">
                  <span>IGNIS (AUTONOMY)</span>
                  <span className="text-[10px] font-mono text-cyan-400">88% PDR</span>
                </div>
                <h4 className="text-xs font-bold text-white">AgriFlex Soft Robotic Exosuit</h4>
                <p className="text-[11px] text-neutral-400 leading-relaxed font-sans">
                  Pneumatic artificial muscle drudgery reduction harness with Festo micro-solenoids.
                </p>
                <div className="text-[10px] text-neutral-500 pt-2 border-t border-neutral-800">
                  Allocated: ₹2,15,000 &bull; Lead: Purushothaman V
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Quick Links, Audit Activity & Live Integrations */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-3">
            <h3 className="text-xs font-bold text-neutral-300 uppercase tracking-widest flex items-center gap-2">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>Workspace Quick Actions</span>
            </h3>

            <div className="grid grid-cols-1 gap-2">
              <button
                onClick={() => { soundEngine.playClick(); onNavigateModule('communication'); }}
                className="w-full p-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-left text-xs flex items-center justify-between transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-amber-400" />
                  <span className="text-neutral-200 group-hover:text-white font-medium">Compose Official Email</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-neutral-500 group-hover:text-amber-400" />
              </button>

              <button
                onClick={() => { soundEngine.playClick(); onNavigateModule('inventory'); }}
                className="w-full p-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-left text-xs flex items-center justify-between transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <Wrench className="w-4 h-4 text-sky-400" />
                  <span className="text-neutral-200 group-hover:text-white font-medium">Equipment Issue / Return</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-neutral-500 group-hover:text-sky-400" />
              </button>

              <button
                onClick={() => { soundEngine.playClick(); onNavigateModule('finance'); }}
                className="w-full p-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-left text-xs flex items-center justify-between transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <DollarSign className="w-4 h-4 text-emerald-400" />
                  <span className="text-neutral-200 group-hover:text-white font-medium">Log Financial Voucher</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-neutral-500 group-hover:text-emerald-400" />
              </button>

              <button
                onClick={() => { soundEngine.playClick(); onNavigateModule('org'); }}
                className="w-full p-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-left text-xs flex items-center justify-between transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-purple-400" />
                  <span className="text-neutral-200 group-hover:text-white font-medium">Org Tree &amp; Appointments</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-neutral-500 group-hover:text-purple-400" />
              </button>
            </div>
          </div>

          {/* Institutional Audit Feed */}
          <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-3">
            <div className="flex items-center justify-between border-b border-neutral-800/80 pb-2">
              <h3 className="text-xs font-bold text-neutral-300 uppercase tracking-widest flex items-center gap-2">
                <Activity className="w-3.5 h-3.5 text-emerald-400" />
                <span>Authoritative Audit Log</span>
              </h3>
              <span className="text-[10px] text-neutral-500">Live</span>
            </div>

            <div className="space-y-3 text-xs">
              {db.auditLogs?.slice(0, 5).map(log => (
                <div key={log.id} className="border-l-2 border-amber-500/40 pl-3 py-0.5 space-y-0.5">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-amber-400 font-bold">{log.actionType}</span>
                    <span className="text-neutral-500 font-mono">{log.timestamp.slice(0, 10)}</span>
                  </div>
                  <div className="text-neutral-300 text-[11px] leading-tight font-sans">
                    {log.description}
                  </div>
                  <div className="text-[10px] text-neutral-500">
                    By: {log.actorName} ({log.actorRole})
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </>
  )}
</div>
  );
};
