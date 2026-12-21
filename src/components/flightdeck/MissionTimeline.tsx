import React, { useState, useMemo } from 'react';
import { 
  Calendar, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  ChevronRight, 
  Filter, 
  Search, 
  Rocket, 
  Cpu, 
  Award, 
  ShieldCheck, 
  FileText, 
  ChevronDown,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { PilotProfile } from '../../types/auth';
import { PhoenixDatabaseSchema } from '../../server/databaseStore';
import { soundEngine } from '../../utils/soundEngine';

interface MissionTimelineProps {
  user: PilotProfile;
  db: PhoenixDatabaseSchema;
  onNavigateSection: (sectionId: string) => void;
}

type TimelineCategory = 'ALL' | 'PERSONAL' | 'PROJECTS' | 'DIVISIONS' | 'GOVERNANCE';

interface TimelineEvent {
  id: string;
  title: string;
  date: string;
  daysRemainingText: string;
  category: 'PERSONAL' | 'PROJECTS' | 'DIVISIONS' | 'GOVERNANCE';
  division?: 'Aeris' | 'Velocis' | 'Ignis' | 'General';
  status: 'COMPLETED' | 'IN_PROGRESS' | 'SCHEDULED' | 'CRITICAL_PATH';
  lead: string;
  subsystem: string;
  description: string;
  verificationCriteria: string;
  targetDeliverable: string;
}

export const MissionTimeline: React.FC<MissionTimelineProps> = ({
  user,
  db,
  onNavigateSection
}) => {
  const [activeFilter, setActiveFilter] = useState<TimelineCategory>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedEventId, setExpandedEventId] = useState<string | null>('EVT-03');

  const TIMELINE_EVENTS: TimelineEvent[] = useMemo(() => [
    {
      id: 'EVT-01',
      title: 'Haas VF-2SS 3-Axis CNC Machining Shift 1',
      date: '2026-11-23',
      daysRemainingText: 'In 2 Days',
      category: 'PERSONAL',
      division: 'Velocis',
      status: 'SCHEDULED',
      lead: 'Cadet Manufacturing Cell',
      subsystem: 'Suspension & CNC Tooling',
      description: 'Precision 3-axis billet machining of 7075-T6 aluminum front and rear steering upright knuckles for the BAJA ATV chassis.',
      verificationCriteria: 'Coordinate Measuring Machine (CMM) tolerance verification within ±0.025 mm.',
      targetDeliverable: 'Machining CAD/CAM G-Code logs & CMM inspection sheet'
    },
    {
      id: 'EVT-02',
      title: 'Ducted Propeller Cowl CFD Mesh Convergence Study',
      date: '2026-11-24',
      daysRemainingText: 'In 3 Days',
      category: 'DIVISIONS',
      division: 'Aeris',
      status: 'IN_PROGRESS',
      lead: 'Aeris Aerodynamics Team',
      subsystem: 'Propulsion & Aerodynamics',
      description: 'Refining ANSYS Fluent polyhedral mesh (12.4M cells) across boundary layer inflations to quantify cowl thrust enhancement at 18 m/s airspeed.',
      verificationCriteria: 'Thrust coefficient residuals stabilizing below 10^-5 with y+ < 1 across rotor blade surfaces.',
      targetDeliverable: 'ANSYS Fluent CFD convergence report & static thrust graph'
    },
    {
      id: 'EVT-03',
      title: 'CIA Internal Assessment Timetable Submission',
      date: '2026-11-25',
      daysRemainingText: 'In 4 Days',
      category: 'GOVERNANCE',
      division: 'General',
      status: 'SCHEDULED',
      lead: 'General Secretary & Academic Reps',
      subsystem: 'Academic Governance',
      description: 'Submission of formal academic clash exemption roster to Senior Staff Advisor Dr. J. Thanikachalam and college Dean Academic.',
      verificationCriteria: 'Formal sign-off and duty leave approval for all collegiate lab leads.',
      targetDeliverable: 'Signed Academic Exemption Roster Dossier'
    },
    {
      id: 'EVT-04',
      title: '4130 Spaceframe TIG Weld Root Pass Inspection',
      date: '2026-11-27',
      daysRemainingText: 'In 6 Days',
      category: 'PROJECTS',
      division: 'Velocis',
      status: 'CRITICAL_PATH',
      lead: 'Velocis Chassis Lead',
      subsystem: 'Spaceframe & Chassis',
      description: 'Non-destructive dye penetrant and ultrasonic testing on primary roll hoop and front bulkhead tubular welds before full chassis triangulation.',
      verificationCriteria: 'Zero weld undercut, 100% complete penetration, and metallurgical conformity to SAE BAJA rulebook.',
      targetDeliverable: 'NDT Structural Weld Certification Sheet'
    },
    {
      id: 'EVT-05',
      title: 'ROS2 Humble Packet Latency & Camera Sync Benchmarking',
      date: '2026-11-29',
      daysRemainingText: 'In 8 Days',
      category: 'PERSONAL',
      division: 'Ignis',
      status: 'IN_PROGRESS',
      lead: 'Ignis Robotics Division',
      subsystem: 'Robotics & Controls',
      description: 'Benchmarking end-to-end DDS packet transmission between NVIDIA Jetson Orin NX and 6-DOF kinematics arm servo actuators.',
      verificationCriteria: 'Round-trip command loop latency below 8.2 ms at 100 Hz publish frequency.',
      targetDeliverable: 'ROS2 Diagnostic Topic bag file & latency histogram'
    },
    {
      id: 'EVT-06',
      title: 'Collegiate Advisory Board Mid-Term Progress Review',
      date: '2026-12-05',
      daysRemainingText: 'In 14 Days',
      category: 'GOVERNANCE',
      division: 'General',
      status: 'SCHEDULED',
      lead: 'Dr. J. Thanikachalam & Team Office Bearers',
      subsystem: 'Council Oversight',
      description: 'Formal mid-term presentation to Mepco Schlenk Engineering College administration, evaluating milestone achievements, safety audits, and budget disbursements.',
      verificationCriteria: 'Presentation of physical assemblies and treasury reconciliation.',
      targetDeliverable: 'Mid-term Capstone Progress Dossier'
    },
    {
      id: 'EVT-07',
      title: 'BAJA SAEINDIA 2027 Scrutineering & Dynamic Trials',
      date: '2027-01-18',
      daysRemainingText: 'In 58 Days',
      category: 'PROJECTS',
      division: 'Velocis',
      status: 'CRITICAL_PATH',
      lead: 'Phoenix Velocis Full Team',
      subsystem: 'Full Vehicle Racing Operations',
      description: 'National collegiate competition at NATRAX Pithampur. Mechanical, electrical, brake test, tilt table, and 4-hour endurance challenge.',
      verificationCriteria: 'Passing all 6 technical inspection gates on Day 1.',
      targetDeliverable: 'Official Technical Scrutineering Green Sticker'
    },
    {
      id: 'EVT-08',
      title: 'National Autonomous UAV Benchmark 2027',
      date: '2027-02-14',
      daysRemainingText: 'In 85 Days',
      category: 'PROJECTS',
      division: 'Aeris',
      status: 'SCHEDULED',
      lead: 'Phoenix Aeris Flight Team',
      subsystem: 'Autonomous Flight',
      description: 'Collegiate autonomous UAV benchmark evaluating biomimetic perching, waypointed GPS-denied navigation, and rapid payload deployment.',
      verificationCriteria: 'Successful autonomous perching within 5 cm target accuracy.',
      targetDeliverable: 'Competition Flight Telemetry & Judges Scorecard'
    }
  ], []);

  const filteredEvents = useMemo(() => {
    return TIMELINE_EVENTS.filter(evt => {
      const matchesCategory = activeFilter === 'ALL' || evt.category === activeFilter;
      const matchesSearch = searchQuery === '' || 
        evt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        evt.subsystem.toLowerCase().includes(searchQuery.toLowerCase()) ||
        evt.lead.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (evt.division && evt.division.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [TIMELINE_EVENTS, activeFilter, searchQuery]);

  return (
    <section className="bg-gradient-to-b from-[#0F131C] to-[#0A0D14] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden text-left">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10 relative z-10">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-widest font-semibold mb-1">
            <Calendar className="w-3.5 h-3.5 text-cyan-400" />
            <span>MISSION TIMELINE &bull; CHRONOLOGICAL ROADMAP</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black font-anton text-white tracking-wider uppercase">
            Integrated Engineering Timeline &amp; Deadlines
          </h2>
          <p className="text-xs text-white/50 font-sans mt-0.5">
            Consolidated schedule across personal deliverables, capstone project milestones, and collegiate competition deadlines.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-black/50 border border-white/10">
          {(['ALL', 'PERSONAL', 'PROJECTS', 'DIVISIONS', 'GOVERNANCE'] as TimelineCategory[]).map((cat) => (
            <button
              key={cat}
              onClick={() => {
                soundEngine.playClick();
                setActiveFilter(cat);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold tracking-wider transition-all cursor-pointer ${
                activeFilter === cat
                  ? 'bg-cyan-500 text-black shadow-md shadow-cyan-950/40'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Search & Counter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 pb-2 relative z-10 text-xs font-mono">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-3.5 h-3.5 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search milestones, subsystems, or leads..."
            className="w-full pl-9 pr-3 py-1.5 bg-black/40 border border-white/10 rounded-xl text-white text-xs placeholder:text-white/30 focus:border-cyan-400 outline-none"
          />
        </div>

        <div className="text-white/50">
          Showing <span className="text-white font-bold">{filteredEvents.length}</span> of {TIMELINE_EVENTS.length} Scheduled Milestones
        </div>
      </div>

      {/* Chronological Timeline Trail */}
      <div className="mt-6 space-y-4 relative z-10">
        {filteredEvents.length === 0 ? (
          <div className="p-8 rounded-2xl bg-white/[0.02] border border-dashed border-white/10 text-center text-xs font-mono text-white/50 space-y-1">
            <AlertCircle className="w-6 h-6 text-amber-400 mx-auto mb-2" />
            <p className="text-white font-sans font-bold">No milestones match your current filter</p>
            <p>Try switching filter tabs or clearing your search query.</p>
          </div>
        ) : (
          filteredEvents.map((evt, idx) => {
            const isExpanded = expandedEventId === evt.id;
            return (
              <div 
                key={evt.id}
                className={`p-5 rounded-2xl border transition-all ${
                  isExpanded
                    ? 'bg-white/[0.05] border-white/20 shadow-xl'
                    : 'bg-white/[0.02] border-white/[0.08] hover:border-white/20 hover:bg-white/[0.03]'
                }`}
              >
                {/* Event Summary Row */}
                <div 
                  onClick={() => {
                    soundEngine.playClick();
                    setExpandedEventId(isExpanded ? null : evt.id);
                  }}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    {/* Date Tag */}
                    <div className="px-3 py-2 rounded-xl bg-black/60 border border-white/10 text-center font-mono shrink-0 min-w-[70px]">
                      <div className="text-[10px] text-white/50 uppercase font-bold">
                        {new Date(evt.date).toLocaleDateString('en-US', { month: 'short' })}
                      </div>
                      <div className="text-base font-black text-white">
                        {new Date(evt.date).toLocaleDateString('en-US', { day: '2-digit' })}
                      </div>
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                          evt.division === 'Aeris' ? 'bg-cyan-500/20 text-cyan-300' :
                          evt.division === 'Velocis' ? 'bg-orange-500/20 text-orange-300' :
                          evt.division === 'Ignis' ? 'bg-amber-500/20 text-amber-300' :
                          'bg-white/10 text-white/80'
                        }`}>
                          {evt.division || 'General'} &bull; {evt.subsystem}
                        </span>

                        <span className="text-[10px] font-mono text-white/40">{evt.id}</span>

                        {evt.status === 'CRITICAL_PATH' && (
                          <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-red-500/20 text-red-400 animate-pulse">
                            CRITICAL PATH
                          </span>
                        )}
                        {evt.status === 'IN_PROGRESS' && (
                          <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-amber-500/20 text-amber-400">
                            IN PROGRESS
                          </span>
                        )}
                        {evt.status === 'SCHEDULED' && (
                          <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-blue-500/20 text-blue-300">
                            SCHEDULED
                          </span>
                        )}
                      </div>

                      <h4 className="text-base font-bold text-white font-sans tracking-tight">
                        {evt.title}
                      </h4>
                      <p className="text-xs text-white/60 font-mono mt-0.5">
                        Lead: {evt.lead} &bull; Target: {evt.daysRemainingText}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                    <span className="text-xs font-mono font-bold text-cyan-400">
                      {evt.daysRemainingText}
                    </span>
                    <button className="text-white/50 hover:text-white p-1 rounded-lg">
                      <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Expanded Details Drawer */}
                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-white/10 space-y-3 font-mono text-xs animate-fade-in">
                    <div>
                      <span className="text-white/40 uppercase font-bold text-[10px] block mb-0.5">Objective &amp; Description</span>
                      <p className="text-white/80 font-sans leading-relaxed">{evt.description}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                      <div className="p-3 rounded-xl bg-black/40 border border-white/[0.06]">
                        <span className="text-cyan-400 font-bold block mb-1">Verification Criteria:</span>
                        <span className="text-white/70 font-sans">{evt.verificationCriteria}</span>
                      </div>
                      <div className="p-3 rounded-xl bg-black/40 border border-white/[0.06]">
                        <span className="text-amber-400 font-bold block mb-1">Target Deliverable Artifact:</span>
                        <span className="text-white/70 font-sans">{evt.targetDeliverable}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Footer Navigation Link */}
      <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/60 relative z-10">
        <span>Gantt milestone dependencies verified against Collegiate Engineering Master Schedule</span>
        <button 
          onClick={() => onNavigateSection('tasks')}
          className="text-cyan-400 hover:underline flex items-center gap-1 font-bold"
        >
          Open Tasks &amp; Milestones Module <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

    </section>
  );
};
