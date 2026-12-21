import React, { useState } from 'react';
import { 
  Sparkles, 
  Send, 
  Users, 
  TrendingUp, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Compass, 
  Calendar, 
  FileText, 
  Layers,
  ArrowUpRight,
  ShieldCheck,
  Mail
} from 'lucide-react';
import { PilotProfile } from '../../types/auth';
import { 
  PhoenixDatabaseSchema,
  postCouncilDirectiveInDb,
  scheduleCouncilMeetingInDb
} from '../../server/databaseStore';
import { soundEngine } from '../../utils/soundEngine';
import { HierarchyDelegationSuite } from './HierarchyDelegationSuite';
import { EmailComposerModal } from '../connect/EmailComposerModal';

interface ExecutiveCouncilConsoleProps {
  user: PilotProfile;
  db: PhoenixDatabaseSchema;
  onNavigate: (path: string) => void;
  onRefreshDb?: () => void;
}

export const ExecutiveCouncilConsole: React.FC<ExecutiveCouncilConsoleProps> = ({
  user,
  db,
  onNavigate,
  onRefreshDb
}) => {
  const roleId = user.officeBearerRoleId || 'chairperson';
  const isChair = roleId === 'chairperson';
  const isExecChair = roleId === 'executive-chair';
  const isViceChair = roleId === 'vice-chairperson';

  // Subtabs
  const [activeTab, setActiveTab] = useState<'overview' | 'directives' | 'coordination' | 'competitions' | 'meetings' | 'delegation'>('overview');
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

  // Directive input state
  const [directiveText, setDirectiveText] = useState('');
  const [directivePriority, setDirectivePriority] = useState<'CRITICAL' | 'HIGH' | 'ROUTINE'>('HIGH');
  const [directiveDivision, setDirectiveDivision] = useState<'Aeris' | 'Velocis' | 'Ignis' | 'General'>('General');

  // Meeting form state
  const [meetingTitle, setMeetingTitle] = useState('');
  const [meetingDate, setMeetingDate] = useState('2026-11-28');
  const [meetingVenue, setMeetingVenue] = useState('Phoenix Command Lab');

  // Directives from DB
  const directives = db.councilDirectives || [];

  // Meetings from DB events
  const councilMeetings = (db.events || []).filter(
    e => e.category === 'GENERAL_BODY_MEETING' || e.category === 'DESIGN_DEFENSE' || e.category === 'TECHNICAL_WORKSHOP'
  );

  const handlePostDirective = (e: React.FormEvent) => {
    e.preventDefault();
    if (!directiveText.trim()) return;
    soundEngine.playClick();
    postCouncilDirectiveInDb({
      text: directiveText.trim(),
      issuedBy: `${user.fullName} (${user.role})`,
      priority: directivePriority,
      targetDivision: directiveDivision
    });
    setDirectiveText('');
    if (onRefreshDb) onRefreshDb();
  };

  const handleScheduleMeeting = (e: React.FormEvent) => {
    e.preventDefault();
    if (!meetingTitle.trim()) return;
    soundEngine.playClick();
    scheduleCouncilMeetingInDb({
      title: meetingTitle.trim(),
      date: meetingDate,
      venue: meetingVenue.trim() || 'Phoenix Command Lab',
      category: 'GENERAL_BODY_MEETING',
      scheduledBy: `${user.fullName} (${user.role})`
    });
    setMeetingTitle('');
    if (onRefreshDb) onRefreshDb();
  };

  return (
    <div className="rounded-2xl border-2 border-amber-500/40 bg-neutral-950/90 p-6 md:p-8 text-left space-y-6 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-neutral-800 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-400 uppercase tracking-widest font-bold mb-1">
            <Sparkles className="w-4 h-4" />
            <span>EXECUTIVE COUNCIL DIRECTIVE SUITE // CHAPTER III SECTION 4</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white font-['Space_Grotesk']">
            {isChair ? 'CHAIRPERSON COMMAND CONSOLE' : isExecChair ? 'EXECUTIVE CHAIR STRATEGIC SUITE' : 'VICE CHAIRPERSON OPERATIONS DESK'}
          </h2>
          <p className="text-xs text-neutral-400 mt-1">
            {isChair 
              ? 'Principal student executive leadership: inter-divisional alignment, directives dispatch, meeting agendas, and Faculty Advisor liaison.' 
              : isExecChair 
              ? 'Strategic initiatives: cross-divisional synchronization, 2026-2030 technology roadmap, and leadership performance audits.' 
              : 'Operational continuity: task dependency monitoring, workshop continuity, and attendance audit follow-ups.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setIsEmailModalOpen(true);
            }}
            className="px-3.5 py-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 font-mono text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-sm"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Dispatch Directive Email</span>
          </button>
          <span className="text-xs font-mono px-3 py-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 text-amber-300 font-bold flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            LEVEL 4 EXECUTIVE AUTHORITY
          </span>
        </div>
      </div>

      {/* Nav Subtabs */}
      <div className="flex flex-wrap gap-2 border-b border-neutral-800 pb-3">
        {[
          { id: 'overview', label: 'Executive Vitals', icon: TrendingUp },
          { id: 'directives', label: 'Executive Directives', icon: Send },
          { id: 'delegation', label: 'Hierarchy & Subordinates', icon: Layers },
          { id: 'coordination', label: isExecChair ? 'Strategic Roadmap (2026-30)' : 'Office-Bearer Coordination', icon: Users },
          { id: 'competitions', label: 'National Arenas', icon: Compass },
          { id: 'meetings', label: 'Meetings & General Body', icon: Calendar },
        ].map(tab => {
          const isSelected = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => {
                soundEngine.playClick();
                setActiveTab(tab.id as any);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
                isSelected 
                  ? 'bg-amber-500 text-black shadow-lg shadow-amber-950/40' 
                  : 'bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: EXECUTIVE VITALS */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-neutral-900/80 border border-amber-500/30">
              <div className="text-[10px] font-mono text-neutral-500 uppercase">Division Roster Strength</div>
              <div className="text-2xl font-black text-white font-['Space_Grotesk'] mt-1">52 Cadets</div>
              <div className="text-[10px] text-amber-400 font-mono mt-1">Aeris (18) &bull; Velocis (22) &bull; Ignis (12)</div>
            </div>

            <div className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800">
              <div className="text-[10px] font-mono text-neutral-500 uppercase">Capstone Undertakings</div>
              <div className="text-2xl font-black text-cyan-400 font-['Space_Grotesk'] mt-1">3 Active R&amp;D</div>
              <div className="text-[10px] text-neutral-400 font-mono mt-1">Perching UAV, AgriFlex, VISTAAR AGV</div>
            </div>

            <div className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800">
              <div className="text-[10px] font-mono text-neutral-500 uppercase">Operating Capital Allocated</div>
              <div className="text-2xl font-black text-emerald-400 font-['Space_Grotesk'] mt-1">₹8,45,000</div>
              <div className="text-[10px] text-emerald-400 font-mono mt-1">Institutional Fund Supervised by Faculty</div>
            </div>

            <div className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800">
              <div className="text-[10px] font-mono text-neutral-500 uppercase">Next Major Milestone</div>
              <div className="text-2xl font-black text-amber-400 font-['Space_Grotesk'] mt-1">14 Days</div>
              <div className="text-[10px] text-neutral-400 font-mono mt-1">SAE BAJA Virtual Design Defense</div>
            </div>
          </div>

          {/* Division Synchronization Status */}
          <div className="p-5 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold">
              Inter-Divisional Operational Status (Aeris &bull; Velocis &bull; Ignis)
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-sky-400 font-mono">AERIS (AEROSPACE)</span>
                  <span className="text-[10px] font-mono text-emerald-400">95% READY</span>
                </div>
                <h5 className="text-sm font-bold text-white font-['Space_Grotesk']">Autonomous Perching UAV</h5>
                <p className="text-xs text-neutral-400">
                  Compliant perching mechanisms built. SITL simulation closed. Inductive charging coil prototype bench-tested.
                </p>
                <div className="text-[10px] text-amber-300 font-mono pt-1 border-t border-neutral-800">
                  Lead: Akhilesh V S &bull; 18 Engineers
                </div>
              </div>

              <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-red-400 font-mono">VELOCIS (GROUND MOBILITY)</span>
                  <span className="text-[10px] font-mono text-emerald-400">92% READY</span>
                </div>
                <h5 className="text-sm font-bold text-white font-['Space_Grotesk']">SAE BAJA 2027 &amp; VISTAAR AGV</h5>
                <p className="text-xs text-neutral-400">
                  Tubular chromoly chassis weldment inspected. EN8 drivetrain gear hub machined. Braking circuit bench-bled.
                </p>
                <div className="text-[10px] text-amber-300 font-mono pt-1 border-t border-neutral-800">
                  Lead: Sanjay Kumar S &bull; 22 Engineers
                </div>
              </div>

              <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-400 font-mono">IGNIS (BIOMECH &amp; EMBEDDED)</span>
                  <span className="text-[10px] font-mono text-amber-400">89% READY</span>
                </div>
                <h5 className="text-sm font-bold text-white font-['Space_Grotesk']">AgriFlex Pneumatic Exosuit</h5>
                <p className="text-xs text-neutral-400">
                  Artificial pneumatic muscle valves calibrated. Mujoco biomechanical torque reduction model validated &gt;35%.
                </p>
                <div className="text-[10px] text-amber-300 font-mono pt-1 border-t border-neutral-800">
                  Lead: Purushothaman V &bull; 12 Engineers
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: DIRECTIVES DISPATCH */}
      {activeTab === 'directives' && (
        <div className="space-y-6">
          <div className="bg-neutral-900/80 rounded-xl p-5 border border-amber-500/30">
            <h3 className="text-sm font-bold text-amber-400 font-mono uppercase tracking-wider mb-2 flex items-center gap-2">
              <Send className="w-4 h-4" />
              <span>Dispatch Inter-Divisional Executive Directive</span>
            </h3>
            <p className="text-xs text-neutral-300 leading-relaxed mb-4">
              Directives issued under Chapter III, Section 4 carry student executive authority and bind all three technical divisions.
            </p>

            <form onSubmit={handlePostDirective} className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={directiveText}
                onChange={(e) => setDirectiveText(e.target.value)}
                placeholder="Enter formal directive (e.g. Aeris and Velocis leads must submit final CAD models before Monday 18:00)..."
                required
                className="flex-1 bg-neutral-950 border border-neutral-700 rounded-lg px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:border-amber-500 font-mono"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs font-mono uppercase tracking-wider shrink-0 transition-colors cursor-pointer"
              >
                Dispatch to Guild
              </button>
            </form>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-mono uppercase text-neutral-400 tracking-wider">
              Active Executive Directives in Circulation ({directives.length}):
            </div>
            {directives.length === 0 ? (
              <div className="p-6 text-center text-neutral-500 font-mono text-xs border border-dashed border-neutral-800 rounded-xl">
                No active directives in circulation. Use the form above to dispatch an executive directive.
              </div>
            ) : (
              directives.map((dir) => (
                <div key={dir.id} className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 text-xs font-mono flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2">
                    <span className="text-amber-400 font-bold shrink-0">▸</span>
                    <div>
                      <span className="text-neutral-200">
                        DIRECTIVE #{String(dir.directiveNumber).padStart(2, '0')}: {dir.text}
                      </span>
                      <div className="text-[10px] text-neutral-500 mt-1">
                        Issued by: {dir.issuedBy} &bull; Date: {dir.issuedDate} &bull; Scope: {dir.targetDivision || 'General'}
                      </div>
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded shrink-0 ${
                    dir.priority === 'CRITICAL' ? 'bg-red-500/10 text-red-400 border border-red-500/30' :
                    dir.priority === 'HIGH' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' :
                    'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                  }`}>
                    {dir.status} &bull; {dir.priority}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 3: OFFICE-BEARER COORDINATION / STRATEGIC ROADMAP */}
      {activeTab === 'coordination' && (
        <div className="space-y-6">
          {isExecChair ? (
            <div className="space-y-4">
              <div className="p-5 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold">
                  Team Phoenix 2026-2030 Strategic Technology Roadmap
                </h4>
                <p className="text-xs text-neutral-300">
                  Long-term organizational development pillars formulated by the Executive Chair in consultation with Faculty Advisor Dr. J. Thanikachalam.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-lg bg-neutral-950 border border-neutral-800 space-y-1">
                    <div className="text-[10px] font-mono text-cyan-400 font-bold">STRATEGIC PILLAR 01 &bull; PROPULSION</div>
                    <div className="text-sm font-bold text-white font-['Space_Grotesk']">Electric BAJA (eBAJA) Powertrain Switch</div>
                    <p className="text-xs text-neutral-400">Transitioning from 10HP IC Briggs &amp; Stratton engines to custom 48V PMSM motor with regenerative braking.</p>
                  </div>
                  <div className="p-4 rounded-lg bg-neutral-950 border border-neutral-800 space-y-1">
                    <div className="text-[10px] font-mono text-amber-400 font-bold">STRATEGIC PILLAR 02 &bull; AUTONOMY</div>
                    <div className="text-sm font-bold text-white font-['Space_Grotesk']">Neural SLAM &amp; Multi-Agent Swarm</div>
                    <p className="text-xs text-neutral-400">Decentralized VISTAAR AGV fleet coordination using ROS2 Humble and onboard edge vision accelerators.</p>
                  </div>
                  <div className="p-4 rounded-lg bg-neutral-950 border border-neutral-800 space-y-1">
                    <div className="text-[10px] font-mono text-emerald-400 font-bold">STRATEGIC PILLAR 03 &bull; ADVANCED MATERIALS</div>
                    <div className="text-sm font-bold text-white font-['Space_Grotesk']">Full Prepreg Carbon Monocoque</div>
                    <p className="text-xs text-neutral-400">Developing autoclave cure recipes in Mepco Materials Lab to achieve sub-160kg curb weight for Formula Bharat.</p>
                  </div>
                  <div className="p-4 rounded-lg bg-neutral-950 border border-neutral-800 space-y-1">
                    <div className="text-[10px] font-mono text-purple-400 font-bold">STRATEGIC PILLAR 04 &bull; PATENTS &amp; IPR</div>
                    <div className="text-sm font-bold text-white font-['Space_Grotesk']">Collegiate Patent Portfolio</div>
                    <p className="text-xs text-neutral-400">Filing 2 provisional Indian patents for the Transmission Wire Perching Claws and Pneumatic Exosuit linkage.</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold">
                    16 Office-Bearer Action Items &amp; Delegation Register
                  </h4>
                  <p className="text-[11px] text-neutral-400">Monitoring operational milestones across Secretariat, Treasury, and Directorates.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs">
                {[
                  { role: 'Secretary', name: 'Purushothaman V', task: 'Publish verified Minutes of GBM-I and college permission letters', status: 'ON TRACK' },
                  { role: 'Treasurer', name: 'Kaliyappan K', task: 'Reconcile invoice vouchers for 4130 tube batch with Dr. Thanikachalam', status: 'ON TRACK' },
                  { role: 'Head of Technical Affairs', name: 'Sanjay Kumar S', task: 'Finalize PDR stress safety factors for VISTAAR motor mounts', status: 'CLEARED' },
                  { role: 'Head of Operations', name: 'Suresh Krishna K', task: 'Book 3-Axis CNC mill second shift for Velocis wheel uprights', status: 'SCHEDULED' },
                  { role: 'Membership Chair', name: 'Madhavan R', task: 'Audit SAEINDIA national collegiate membership payment slips', status: 'PENDING AUDIT' },
                  { role: 'Head of External Relations', name: 'Muthu Kumar M', task: 'Execute deliverable proofs for ANSYS and SolidWorks sponsors', status: 'IN PROGRESS' }
                ].map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-neutral-950 border border-neutral-800 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-white font-bold">{item.role}: <span className="text-amber-400">{item.name}</span></span>
                      <span className="text-[9px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 font-bold">{item.status}</span>
                    </div>
                    <p className="text-neutral-400 text-[11px]">{item.task}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: NATIONAL ARENAS & COMPETITION READINESS */}
      {activeTab === 'competitions' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono">
            <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white font-['Space_Grotesk']">SAEINDIA BAJA 2027</span>
                <span className="text-xs text-emerald-400 font-bold">92%</span>
              </div>
              <div className="w-full bg-neutral-800 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full" style={{ width: '92%' }} />
              </div>
              <p className="text-[11px] text-neutral-400">
                Endurance track dynamic trials scheduled on Mepco testing grounds upon roll-cage safety audit sign-off.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white font-['Space_Grotesk']">SAE Aero Design 2027</span>
                <span className="text-xs text-amber-400 font-bold">95%</span>
              </div>
              <div className="w-full bg-neutral-800 h-2 rounded-full overflow-hidden">
                <div className="bg-amber-500 h-full rounded-full" style={{ width: '95%' }} />
              </div>
              <p className="text-[11px] text-neutral-400">
                Autonomous payload drop and persistent wire-perching flight algorithms cleared by research mentors.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white font-['Space_Grotesk']">Formula Bharat 2027</span>
                <span className="text-xs text-cyan-400 font-bold">88%</span>
              </div>
              <div className="w-full bg-neutral-800 h-2 rounded-full overflow-hidden">
                <div className="bg-cyan-500 h-full rounded-full" style={{ width: '88%' }} />
              </div>
              <p className="text-[11px] text-neutral-400">
                Composite aerofoil package vacuum consolidated; electronic telemetry dashboard bench-validated.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: MEETINGS & GENERAL BODY */}
      {activeTab === 'meetings' && (
        <div className="space-y-6">
          <div className="bg-neutral-900/80 rounded-xl p-5 border border-neutral-800">
            <h4 className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold mb-3">
              Schedule Collegiate Council or General Body Meeting
            </h4>

            <form onSubmit={handleScheduleMeeting} className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end text-xs font-mono">
              <div className="sm:col-span-2">
                <label className="text-neutral-400 uppercase block mb-1">Meeting Title</label>
                <input
                  type="text"
                  value={meetingTitle}
                  onChange={(e) => setMeetingTitle(e.target.value)}
                  placeholder="e.g. Pre-Scrutineering Executive Review"
                  required
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white placeholder-neutral-500 focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-neutral-400 uppercase block mb-1">Target Date</label>
                <input
                  type="date"
                  value={meetingDate}
                  onChange={(e) => setMeetingDate(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:border-amber-500"
                />
              </div>

              <div className="sm:col-span-3">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Publish Meeting Notice &bull; Notify Secretariat
                </button>
              </div>
            </form>
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div className="text-neutral-400 uppercase tracking-wider">Scheduled Meetings &amp; Council Reviews ({councilMeetings.length}):</div>
            {councilMeetings.length === 0 ? (
              <div className="p-6 text-center text-neutral-500 font-mono text-xs border border-dashed border-neutral-800 rounded-xl">
                No council meetings currently scheduled on the official calendar.
              </div>
            ) : (
              councilMeetings.map(m => (
                <div key={m.id} className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 flex items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] px-2 py-0.5 rounded bg-neutral-800 text-amber-400 font-bold">{m.eventCode || m.id}</span>
                      <span className="text-[10px] text-neutral-400">{m.startDate} &bull; {m.venue}</span>
                    </div>
                    <h5 className="text-sm font-bold text-white font-['Space_Grotesk'] mt-1">{m.title}</h5>
                    <p className="text-[11px] text-neutral-400 mt-0.5">{m.description}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded text-[10px] font-bold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shrink-0">
                    {m.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 6: HIERARCHY & TASK DELEGATION SUITE */}
      {activeTab === 'delegation' && (
        <HierarchyDelegationSuite
          db={db}
          onRefreshDb={onRefreshDb || (() => {})}
          currentUser={{
            id: user.id,
            fullName: user.fullName,
            email: user.email,
            role: user.role,
            isFaculty: false
          }}
          onNavigate={onNavigate}
        />
      )}

      {/* Context-Aware Email Composer Modal */}
      <EmailComposerModal
        isOpen={isEmailModalOpen}
        onClose={() => setIsEmailModalOpen(false)}
        currentUser={user}
        initialDomain="ORGANIZATION"
        initialSubject="EXECUTIVE DIRECTIVE: Notice of General Body Council & Scrutineering Alignment"
        onEmailSent={() => {
          if (onRefreshDb) onRefreshDb();
        }}
      />
    </div>
  );
};
