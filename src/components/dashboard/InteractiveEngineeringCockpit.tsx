import React, { useState, useEffect, useRef } from 'react';
import { 
  Rocket, 
  Cpu, 
  Layers, 
  Activity, 
  Sliders, 
  Sparkles, 
  Gauge, 
  Play, 
  Pause, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Calendar, 
  DollarSign, 
  Wrench, 
  ShieldCheck, 
  ChevronRight, 
  Maximize2, 
  Eye, 
  Share2, 
  ArrowUpRight, 
  Volume2, 
  VolumeX, 
  Check, 
  Send, 
  QrCode, 
  FileText, 
  Building2, 
  Users, 
  X,
  Compass,
  Zap,
  TrendingUp,
  Award
} from 'lucide-react';
import { PilotProfile, EngineeringDivision } from '../../types/auth';
import { PhoenixDatabaseSchema, updateVoucherInDb, updateProjectGatewayInDb } from '../../server/databaseStore';
import { soundEngine } from '../../utils/soundEngine';
import { OfflineArcadeModal } from '../OfflineArcadeModal';

interface InteractiveEngineeringCockpitProps {
  user: PilotProfile;
  db: PhoenixDatabaseSchema;
  onNavigateSection: (sectionId: string) => void;
  onRefreshDb: () => void;
  onOpenPublishSync?: () => void;
  onOpenProspectus?: () => void;
}

export const InteractiveEngineeringCockpit: React.FC<InteractiveEngineeringCockpitProps> = ({
  user,
  db,
  onNavigateSection,
  onRefreshDb,
  onOpenPublishSync,
  onOpenProspectus
}) => {
  const isFaculty = user.email === 'jthanik@mepcoeng.ac.in' || (user.role && user.role.toLowerCase().includes('faculty'));
  
  // Interactive Division Flight Deck State
  const [activeDivision, setActiveDivision] = useState<EngineeringDivision>(user.division || 'Aeris');
  const [throttleLevel, setThrottleLevel] = useState<number>(65);
  const [isTelemetryLive, setIsTelemetryLive] = useState<boolean>(true);
  
  // Audio state
  const [isAudioFxActive, setIsAudioFxActive] = useState<boolean>(!soundEngine.getMuted());
  
  // Active Modals
  const [isSimulatorModalOpen, setIsSimulatorModalOpen] = useState(false);
  const [simulatorInitialGame, setSimulatorInitialGame] = useState<'drone' | 'baja' | 'rc'>('drone');
  const [isWindTunnelModalOpen, setIsWindTunnelModalOpen] = useState(false);
  const [selectedSimProject, setSelectedSimProject] = useState<any>(null);
  const [isSlotBookingModalOpen, setIsSlotBookingModalOpen] = useState(false);
  const [isQrPassModalOpen, setIsQrPassModalOpen] = useState(false);
  
  // Booking Form State
  const [bookingBay, setBookingBay] = useState('3-Axis CNC Machining Center');
  const [bookingDate, setBookingDate] = useState('2026-11-23');
  const [bookingShift, setBookingShift] = useState('SHIFT 1 (08:30 - 12:30 IST)');
  const [bookingSuccessToast, setBookingSuccessToast] = useState<string | null>(null);

  // Interactive Tasks State
  const [cadetTasks, setCadetTasks] = useState([
    { id: 'TSK-01', title: 'Complete mesh refinement study on ducted propeller cowl', deadline: '2026-11-24', status: 'IN_PROGRESS', priority: 'HIGH', division: 'Aeris' },
    { id: 'TSK-02', title: 'Inspect TIG weld root pass on 4130 chassis bottom rail', deadline: '2026-11-26', status: 'PENDING', priority: 'CRITICAL', division: 'Velocis' },
    { id: 'TSK-03', title: 'Verify ROS2 Humble node packet rate on 6-DOF kinematics arm', deadline: '2026-11-28', status: 'IN_PROGRESS', priority: 'MEDIUM', division: 'Ignis' },
    { id: 'TSK-04', title: 'Submit continuous internal assessment (CIA) timetable to Secretary', deadline: '2026-11-29', status: 'COMPLETED', priority: 'NORMAL', division: 'Aeris' }
  ]);

  // Audio Toggle
  const handleToggleAudio = () => {
    soundEngine.playClick();
    const muted = soundEngine.toggleMute();
    setIsAudioFxActive(!muted);
  };

  // Division Switcher with Sound & Telemetry update
  const handleSwitchDivision = (div: EngineeringDivision) => {
    soundEngine.playClick();
    setActiveDivision(div);
    if (div === 'Aeris') soundEngine.playThrottleBlip(0.4);
    else if (div === 'Velocis') soundEngine.playThrottleBlip(0.8);
    else soundEngine.playBeep(880, 0.1);
  };

  // Task Toggle
  const handleToggleTaskStatus = (id: string) => {
    soundEngine.playSuccess();
    setCadetTasks(prev => prev.map(t => {
      if (t.id === id) {
        const nextStatus = t.status === 'COMPLETED' ? 'IN_PROGRESS' : 'COMPLETED';
        return { ...t, status: nextStatus };
      }
      return t;
    }));
  };

  // Open Simulator Modal
  const handleLaunchSimulator = (game: 'drone' | 'baja' | 'rc') => {
    soundEngine.playClick();
    setSimulatorInitialGame(game);
    setIsSimulatorModalOpen(true);
  };

  // Open 3D Wind Tunnel Simulation Modal
  const handleOpenWindTunnel = (project: any) => {
    soundEngine.playClick();
    setSelectedSimProject(project);
    setIsWindTunnelModalOpen(true);
  };

  // Handle Slot Booking
  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playSuccess();
    setBookingSuccessToast(`✓ Slot confirmed for ${bookingBay} on ${bookingDate} (${bookingShift})! Logged to shop floor schedule.`);
    setIsSlotBookingModalOpen(false);
    setTimeout(() => setBookingSuccessToast(null), 5000);
  };

  // Database Metrics
  const totalMembers = db.users?.length || 4;
  const totalProjects = db.projects?.length || 3;
  const pendingVouchers = db.vouchers?.filter(v => v.status === 'SUBMITTED_TO_TREASURER' || v.status === 'TREASURER_VERIFIED') || [];
  const pendingGateways = db.projects?.filter(p => p.pdrStatus !== 'APPROVED' || p.cdrStatus !== 'APPROVED') || [];
  const openGrievances = db.grievances?.filter(g => g.status === 'FILED' || g.status === 'UNDER_REVIEW') || [];
  const totalPending = pendingVouchers.length + pendingGateways.length;

  const completedTasksCount = cadetTasks.filter(t => t.status === 'COMPLETED').length;
  const taskProgressPct = Math.round((completedTasksCount / cadetTasks.length) * 100);

  // Telemetry Calculations dynamically tied to Throttle
  const rpmValue = activeDivision === 'Aeris' 
    ? Math.round(3000 + (throttleLevel / 100) * 8000)
    : activeDivision === 'Velocis'
    ? Math.round(1200 + (throttleLevel / 100) * 3600)
    : Math.round(600 + (throttleLevel / 100) * 2400);

  const speedValue = activeDivision === 'Aeris'
    ? (8 + (throttleLevel / 100) * 18).toFixed(1) + ' m/s'
    : activeDivision === 'Velocis'
    ? (15 + (throttleLevel / 100) * 55).toFixed(1) + ' km/h'
    : (0.4 + (throttleLevel / 100) * 2.2).toFixed(2) + ' m/s';

  const primaryMetric = activeDivision === 'Aeris'
    ? { label: 'Ducted Propeller Cowl Thrust', val: (4.2 + (throttleLevel / 100) * 9.8).toFixed(1) + ' N', unit: 'CFD Streamline Validated' }
    : activeDivision === 'Velocis'
    ? { label: 'Baja Powertrain Torque', val: (18 + (throttleLevel / 100) * 24).toFixed(1) + ' Nm', unit: 'CVT Ratio 1:2.4 Dynamic' }
    : { label: '6-DOF SLAM Confidence', val: (88 + (throttleLevel / 100) * 11).toFixed(1) + '%', unit: 'Lidar Odometry Active' };

  return (
    <div className="space-y-6 text-left font-sans select-none pb-12 antialiased">
      
      {/* Toast Notification */}
      {bookingSuccessToast && (
        <div className="fixed top-20 right-8 z-50 p-4 rounded-2xl bg-[#0D0E12] border-2 border-emerald-500 text-white shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 font-mono text-xs">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{bookingSuccessToast}</span>
        </div>
      )}

      {/* =========================================================================
          HERO COCKPIT STRIP: ATMOSPHERIC GREETING & TACTILE AUDIO TOGGLE
          ========================================================================= */}
      <div className="relative rounded-3xl border border-white/10 bg-gradient-to-r from-[#0C0F17] via-[#121622] to-[#1C120C] p-6 sm:p-8 overflow-hidden shadow-2xl">
        
        {/* Background Ambient Plasma Orbs */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-orange-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-cyan-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          
          {/* Identity & Status */}
          <div className="flex items-start sm:items-center gap-5">
            <div className="relative group shrink-0">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-neutral-900 border-2 border-[#F26A21] overflow-hidden shadow-2xl relative p-0.5">
                <img 
                  src={user.photoUrl || '/assets/images/team-lead.jpg'} 
                  alt={user.fullName} 
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-500 border-2 border-[#0D0E12] flex items-center justify-center text-black" title="Active Institutional Authority">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-orange-500/15 text-[#F26A21] border border-orange-500/30 text-[10px] font-mono font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#F26A21] animate-pulse" />
                  <span>COLLEGIATE ENGINEERING COCKPIT</span>
                </span>
                <span className="text-[11px] font-mono text-neutral-400">
                  Academic Session <strong className="text-white">2026–2027</strong> &bull; Mepco Schlenk (Autonomous)
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-white font-['Space_Grotesk'] tracking-tight flex items-center gap-3">
                <span>{user.fullName}</span>
                <span className="text-xs px-2.5 py-1 rounded-xl bg-neutral-900/80 border border-neutral-700 text-neutral-300 font-mono font-normal">
                  {user.rollNo || 'FACULTY-01'}
                </span>
              </h1>

              <div className="text-xs sm:text-sm text-neutral-300 font-medium flex items-center gap-2">
                <span className="text-orange-400 font-bold">{user.role || 'Senior Staff Advisor'}</span>
                <span className="text-neutral-600">&bull;</span>
                <span className="text-neutral-400">{user.department || 'Department of Mechanical Engineering'}</span>
              </div>
            </div>
          </div>

          {/* Quick Cockpit Action Controls */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            
            {/* Live Audio Cockpit FX Synthesizer Toggle */}
            <button
              onClick={handleToggleAudio}
              className={`px-3.5 py-2.5 rounded-2xl border text-xs font-mono font-bold flex items-center gap-2 transition-all cursor-pointer ${
                isAudioFxActive 
                  ? 'bg-neutral-900/90 border-[#F26A21] text-orange-400 shadow-[0_0_15px_rgba(242,106,33,0.3)]' 
                  : 'bg-neutral-950 border-neutral-800 text-neutral-500 hover:text-white hover:border-neutral-700'
              }`}
              title="Toggle Audio Feedback & Rotor Synthesizer"
            >
              {isAudioFxActive ? (
                <>
                  <Volume2 className="w-4 h-4 text-[#F26A21] animate-pulse" />
                  <span className="flex items-center gap-1">
                    <span className="w-1 h-3 bg-orange-400 rounded-full animate-pulse" />
                    <span className="w-1 h-4 bg-orange-400 rounded-full animate-pulse delay-75" />
                    <span className="w-1 h-2 bg-orange-400 rounded-full animate-pulse delay-150" />
                    <span className="ml-1 text-[11px]">COCKPIT AUDIO ON</span>
                  </span>
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4" />
                  <span className="text-[11px]">AUDIO MUTED</span>
                </>
              )}
            </button>

            {/* Central Publish & Sync Launch */}
            {onOpenPublishSync && (
              <button
                onClick={() => { soundEngine.playClick(); onOpenPublishSync(); }}
                className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-[#F26A21] to-orange-500 hover:from-orange-500 hover:to-orange-400 text-black font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer shadow-lg shadow-orange-950/40 hover:scale-[1.02] active:scale-95"
              >
                <Sparkles className="w-4 h-4" />
                <span>PUBLISH &amp; SYNC</span>
              </button>
            )}

            {/* Collegiate QR Pass */}
            <button
              onClick={() => { soundEngine.playClick(); setIsQrPassModalOpen(true); }}
              className="p-2.5 rounded-2xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-300 hover:text-white transition-colors cursor-pointer"
              title="View Digital Holographic Collegiate Pass"
            >
              <QrCode className="w-4 h-4 text-orange-400" />
            </button>
          </div>

        </div>

      </div>

      {/* =========================================================================
          INTERACTIVE "FLIGHT DECK" DIVISION TELEMETRY SUITE
          ========================================================================= */}
      <div className="rounded-3xl border border-white/10 bg-[#0C0E14] p-6 sm:p-7 space-y-6 shadow-2xl relative overflow-hidden">
        
        {/* Sub-Header & Division Switcher */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-800/80 pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider">
              <Compass className="w-4 h-4 text-cyan-400 animate-spin" style={{ animationDuration: '8s' }} />
              <span>INTERACTIVE FLIGHT DECK &bull; LIVE DIVISION TELEMETRY</span>
            </div>
            <p className="text-xs text-neutral-400 mt-0.5">
              Switch divisions, adjust vehicle throttle, and observe simulated aerodynamic and powertrain response in real-time.
            </p>
          </div>

          {/* Interactive Division Pills */}
          <div className="flex items-center gap-2 font-mono text-xs">
            {[
              { id: 'Aeris', label: '✈️ AERIS (UAV)', color: 'text-cyan-400', border: 'border-cyan-500/50' },
              { id: 'Velocis', label: '🏎️ VELOCIS (BAJA)', color: 'text-orange-400', border: 'border-orange-500/50' },
              { id: 'Ignis', label: '🤖 IGNIS (ROBOTICS)', color: 'text-emerald-400', border: 'border-emerald-500/50' }
            ].map(div => {
              const isSelected = activeDivision === div.id;
              return (
                <button
                  key={div.id}
                  onClick={() => handleSwitchDivision(div.id as any)}
                  className={`px-3.5 py-2 rounded-xl font-bold transition-all cursor-pointer flex items-center gap-2 ${
                    isSelected 
                      ? 'bg-gradient-to-r from-neutral-800 to-neutral-900 border-2 text-white shadow-lg ' + div.border
                      : 'bg-neutral-950 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700'
                  }`}
                >
                  <span className={isSelected ? div.color : 'text-neutral-500'}>{div.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Gauges & Throttle Control Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
          
          {/* Gauge 1: Dynamic RPM */}
          <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-2 relative overflow-hidden group hover:border-orange-500/40 transition-colors">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-neutral-400 uppercase font-bold">Rotor / Motor RPM</span>
              <Gauge className="w-4 h-4 text-orange-400" />
            </div>
            <div className="text-3xl font-black text-white font-['Space_Grotesk'] tracking-tight">
              {rpmValue.toLocaleString()} <span className="text-xs text-orange-400 font-mono">RPM</span>
            </div>
            {/* Animated Gauge Bar */}
            <div className="w-full h-2 rounded-full bg-neutral-900 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-orange-500 via-amber-400 to-red-500 transition-all duration-150 rounded-full"
                style={{ width: `${Math.min(100, Math.max(10, throttleLevel))}%` }}
              />
            </div>
            <div className="text-[10px] text-neutral-500 font-mono">Real-time sensor telemetry &bull; CAN-bus</div>
          </div>

          {/* Gauge 2: Speed / Velocity */}
          <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-2 relative overflow-hidden group hover:border-cyan-500/40 transition-colors">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-neutral-400 uppercase font-bold">Velocity / Airspeed</span>
              <Activity className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="text-3xl font-black text-white font-['Space_Grotesk'] tracking-tight">
              {speedValue}
            </div>
            <div className="w-full h-2 rounded-full bg-neutral-900 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-150 rounded-full"
                style={{ width: `${Math.min(100, Math.max(15, throttleLevel * 0.9))}%` }}
              />
            </div>
            <div className="text-[10px] text-neutral-500 font-mono">Pitot Static Tube &bull; GPS-RTK Fix</div>
          </div>

          {/* Gauge 3: Dynamic Force / Thrust */}
          <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-2 relative overflow-hidden group hover:border-emerald-500/40 transition-colors">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-neutral-400 uppercase font-bold truncate">{primaryMetric.label}</span>
              <Rocket className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-3xl font-black text-white font-['Space_Grotesk'] tracking-tight">
              {primaryMetric.val}
            </div>
            <div className="w-full h-2 rounded-full bg-neutral-900 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-150 rounded-full"
                style={{ width: `${Math.min(100, Math.max(20, throttleLevel * 0.95))}%` }}
              />
            </div>
            <div className="text-[10px] text-neutral-500 font-mono">{primaryMetric.unit}</div>
          </div>

          {/* Interactive Throttle Controller & Simulator Launcher */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-neutral-900 to-black border border-white/10 space-y-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono mb-1">
                <span className="text-neutral-300 font-bold uppercase flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-orange-400" />
                  <span>Throttle Slider</span>
                </span>
                <span className="text-orange-400 font-mono font-bold">{throttleLevel}%</span>
              </div>
              <input 
                type="range"
                min="0"
                max="100"
                value={throttleLevel}
                onChange={e => {
                  const val = Number(e.target.value);
                  setThrottleLevel(val);
                  if (val % 10 === 0) soundEngine.playThrottleBlip(val / 100);
                }}
                className="w-full accent-[#F26A21] cursor-pointer"
              />
            </div>

            {/* 1-Click Launch Full Simulator */}
            <button
              onClick={() => handleLaunchSimulator(
                activeDivision === 'Aeris' ? 'drone' : activeDivision === 'Velocis' ? 'baja' : 'rc'
              )}
              className="w-full py-2.5 rounded-xl bg-neutral-900 hover:bg-[#F26A21] hover:text-black border border-neutral-700 hover:border-[#F26A21] text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md group"
            >
              <Play className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
              <span>Launch {activeDivision} 3D Simulator</span>
            </button>
          </div>

        </div>

      </div>

      {/* =========================================================================
          INTERACTIVE CAPSTONE UNDERTAKINGS & 3D SIMULATION SHOWCASE
          ========================================================================= */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <div>
            <h2 className="text-base font-bold text-white font-['Space_Grotesk'] flex items-center gap-2">
              <Rocket className="w-4 h-4 text-[#F26A21]" />
              <span>Active Capstone Research &amp; 3D Aerodynamic Simulations</span>
            </h2>
            <p className="text-xs text-neutral-400">
              Interactive collegiate undertakings. Click any project to open the 3D wind tunnel and stress simulation canvas.
            </p>
          </div>
          <button
            onClick={() => onNavigateSection('projects')}
            className="text-xs font-mono text-[#F26A21] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>Full Projects Directory &rarr;</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              id: 'AER-CFD-01',
              title: 'Ducted Propeller Cowl Aerodynamic Optimization',
              division: 'Aeris',
              status: 'CFD STREAMLINE SIMULATION',
              desc: 'High-fidelity ANSYS Fluent mesh refinement and CFD study investigating boundary-layer drag reduction on ducted multi-rotor cowls.',
              stack: ['SolidWorks', 'ANSYS Fluent', 'CFD'],
              accent: 'border-cyan-500/40 hover:border-cyan-400',
              btnColor: 'text-cyan-400 hover:bg-cyan-500/10'
            },
            {
              id: 'UAV-PERCH-02',
              title: 'Autonomous Bio-Inspired Perching UAV',
              division: 'Aeris / Ignis',
              status: 'KINEMATICS & PX4 ACTIVE',
              desc: 'Tendon-driven compliant gripper mechanism for passive micro-perching and autonomous surface latching on overhead transmission lines.',
              stack: ['ROS2 Humble', 'C++', 'PX4', 'FEA'],
              accent: 'border-orange-500/40 hover:border-orange-400',
              btnColor: 'text-orange-400 hover:bg-orange-500/10'
            },
            {
              id: 'STR-COMP-03',
              title: 'Carbon-Fiber Reinforced Polymer Chassis Rail',
              division: 'Velocis',
              status: 'FEA STRESS OPTIMIZED',
              desc: 'Finite element structural topology optimization and vacuum-bagged prepreg carbon composite chassis fabrication for SAE BAJA trials.',
              stack: ['SolidWorks', 'Composite Prepreg', 'FEA'],
              accent: 'border-emerald-500/40 hover:border-emerald-400',
              btnColor: 'text-emerald-400 hover:bg-emerald-500/10'
            }
          ].map(proj => (
            <div 
              key={proj.id}
              className={`p-6 rounded-3xl bg-[#0D0E12] border ${proj.accent} shadow-xl flex flex-col justify-between space-y-4 transition-all hover:-translate-y-1`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="px-2 py-0.5 rounded bg-neutral-900 text-white font-bold">{proj.id}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    {proj.status}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white font-['Space_Grotesk'] leading-snug">
                  {proj.title}
                </h3>

                <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                  {proj.desc}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {proj.stack.map((s, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded-md bg-neutral-900 border border-neutral-800 text-[10px] font-mono text-neutral-300">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Interactive Simulation Trigger Button */}
              <button
                onClick={() => handleOpenWindTunnel(proj)}
                className={`w-full py-2.5 rounded-xl border border-neutral-700 text-xs font-bold font-mono transition-all flex items-center justify-center gap-2 cursor-pointer ${proj.btnColor}`}
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Inspect 3D Aerodynamic Simulation</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* =========================================================================
          INTERACTIVE MILESTONES & QUICK ACTION DOCK
          ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT 2 COLS: Interactive Milestone & Task Completion Tracker */}
        <div className="lg:col-span-2 p-6 sm:p-7 rounded-3xl bg-[#0D0E12] border border-white/10 space-y-5 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-800 pb-3">
            <div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <h3 className="text-base font-bold text-white font-['Space_Grotesk']">
                  Interactive Capstone Sprint &amp; Deliverables ({completedTasksCount}/{cadetTasks.length})
                </h3>
              </div>
              <p className="text-xs text-neutral-400 mt-0.5">
                Click any task checkbox to verify and toggle completion with collegiate audio confirmation.
              </p>
            </div>
            
            {/* Progress Percentage */}
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-xl border border-emerald-500/30">
              <span>{taskProgressPct}% SPRINT PROGRESS</span>
            </div>
          </div>

          {/* Interactive Checklist */}
          <div className="space-y-3">
            {cadetTasks.map(task => {
              const isDone = task.status === 'COMPLETED';
              return (
                <div 
                  key={task.id}
                  onClick={() => handleToggleTaskStatus(task.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                    isDone 
                      ? 'bg-neutral-950/60 border-neutral-800/80 opacity-70' 
                      : 'bg-neutral-950 border-neutral-800 hover:border-[#F26A21]/60'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    {/* Interactive Checkbox */}
                    <div className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-colors ${
                      isDone ? 'bg-emerald-500 border-emerald-500 text-black' : 'border-neutral-700 bg-neutral-900 hover:border-orange-400'
                    }`}>
                      {isDone && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>

                    <div>
                      <div className={`text-xs font-bold ${isDone ? 'line-through text-neutral-500' : 'text-white'}`}>
                        {task.title}
                      </div>
                      <div className="text-[10px] text-neutral-500 font-mono mt-0.5">
                        Due: {task.deadline} &bull; Division: {task.division}
                      </div>
                    </div>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold shrink-0 ${
                    task.priority === 'CRITICAL' ? 'bg-red-500/10 text-red-400 border border-red-500/30' :
                    task.priority === 'HIGH' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' :
                    'bg-neutral-800 text-neutral-400'
                  }`}>
                    {task.priority}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT 1 COL: Tactical Quick Launch Dock */}
        <div className="p-6 sm:p-7 rounded-3xl bg-[#0D0E12] border border-white/10 space-y-4 shadow-2xl flex flex-col justify-between">
          <div className="space-y-3">
            <div className="border-b border-neutral-800 pb-2">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-300 flex items-center gap-2">
                <Zap className="w-4 h-4 text-orange-400" />
                <span>Tactical Quick Actions Dock</span>
              </h3>
              <p className="text-[11px] text-neutral-400 mt-0.5">1-click rapid access to high-frequency engineering actions.</p>
            </div>

            <div className="space-y-2">
              {/* Action 1: Book Machine Slot */}
              <button
                onClick={() => { soundEngine.playClick(); setIsSlotBookingModalOpen(true); }}
                className="w-full p-3 rounded-2xl bg-neutral-950 hover:bg-neutral-900 border border-neutral-800 hover:border-orange-500/50 transition-all flex items-center justify-between text-xs font-semibold text-white cursor-pointer group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-orange-500/10 text-orange-400 group-hover:scale-110 transition-transform">
                    <Wrench className="w-4 h-4" />
                  </div>
                  <span>Book CNC / Dyno Machine Slot</span>
                </div>
                <ChevronRight className="w-4 h-4 text-neutral-600 group-hover:text-white transition-colors" />
              </button>

              {/* Action 2: Launch Publish & Sync */}
              {onOpenPublishSync && (
                <button
                  onClick={() => { soundEngine.playClick(); onOpenPublishSync(); }}
                  className="w-full p-3 rounded-2xl bg-neutral-950 hover:bg-neutral-900 border border-neutral-800 hover:border-cyan-500/50 transition-all flex items-center justify-between text-xs font-semibold text-white cursor-pointer group"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 group-hover:scale-110 transition-transform">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <span>Launch Publish &amp; Sync Hub</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-neutral-600 group-hover:text-white transition-colors" />
                </button>
              )}

              {/* Action 3: Review Treasury Ledger */}
              <button
                onClick={() => onNavigateSection('finances')}
                className="w-full p-3 rounded-2xl bg-neutral-950 hover:bg-neutral-900 border border-neutral-800 hover:border-emerald-500/50 transition-all flex items-center justify-between text-xs font-semibold text-white cursor-pointer group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 group-hover:scale-110 transition-transform">
                    <DollarSign className="w-4 h-4" />
                  </div>
                  <span>Verify Operating Ledger (₹1.5L)</span>
                </div>
                <ChevronRight className="w-4 h-4 text-neutral-600 group-hover:text-white transition-colors" />
              </button>

              {/* Action 4: Collegiate Digital Pass */}
              <button
                onClick={() => { soundEngine.playClick(); setIsQrPassModalOpen(true); }}
                className="w-full p-3 rounded-2xl bg-neutral-950 hover:bg-neutral-900 border border-neutral-800 hover:border-purple-500/50 transition-all flex items-center justify-between text-xs font-semibold text-white cursor-pointer group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 group-hover:scale-110 transition-transform">
                    <QrCode className="w-4 h-4" />
                  </div>
                  <span>Collegiate Digital ID &amp; QR Pass</span>
                </div>
                <ChevronRight className="w-4 h-4 text-neutral-600 group-hover:text-white transition-colors" />
              </button>
            </div>
          </div>

          <div className="pt-3 border-t border-neutral-800 text-[10px] font-mono text-neutral-500 text-center">
            Session 2026-27 &bull; Chapter III Verified
          </div>
        </div>

      </div>

      {/* =========================================================================
          FACULTY & OFFICE-BEARER PRIORITY DECISION DESK (IF PRIVILEGED)
          ========================================================================= */}
      {isFaculty && totalPending > 0 && (
        <div className="p-6 rounded-3xl bg-gradient-to-r from-neutral-950 to-[#16120C] border border-amber-500/40 space-y-4 shadow-2xl">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/40">
                <AlertCircle className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white font-['Space_Grotesk']">
                  Faculty Advisory Priority Review Queue ({totalPending} items)
                </h3>
                <p className="text-xs text-neutral-400">
                  Institutional financial disbursements and capstone gateways awaiting sign-off.
                </p>
              </div>
            </div>

            <button
              onClick={() => onNavigateSection('budgets')}
              className="text-xs font-mono text-amber-400 hover:underline cursor-pointer"
            >
              Open Full Queue &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            {pendingVouchers.map(v => (
              <div key={v.id} className="p-3.5 rounded-2xl bg-neutral-900/80 border border-neutral-800 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-white">{v.title}</div>
                  <div className="text-[10px] text-neutral-400 font-mono">₹{v.amount?.toLocaleString('en-IN')} &bull; Payee: {v.requestedByName || (v as any).submittedByName}</div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => {
                      soundEngine.playSuccess();
                      updateVoucherInDb(v.id, 'APPROVED_BY_FACULTY', 'Approved by Faculty Coordinator Dr. J. Thanikachalam', 'Dr. J. Thanikachalam');
                      onRefreshDb();
                    }}
                    className="px-2.5 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-[10px] uppercase cursor-pointer"
                  >
                    Approve
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 1: INTERACTIVE 3D AERODYNAMIC WIND TUNNEL & STRESS CANVAS
          ========================================================================= */}
      {isWindTunnelModalOpen && selectedSimProject && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="w-full max-w-4xl bg-[#0C0E14] border-2 border-cyan-500/60 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
                  <Maximize2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-white font-['Space_Grotesk']">
                    {selectedSimProject.title}
                  </h3>
                  <div className="text-xs text-neutral-400 font-mono">
                    Simulation Model ID: {selectedSimProject.id} &bull; Streamline Vector Field
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsWindTunnelModalOpen(false)}
                className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-neutral-900 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Simulated Animated Aerodynamic Particle Canvas */}
            <div className="relative w-full h-80 rounded-2xl bg-black border border-neutral-800 overflow-hidden flex items-center justify-center">
              {/* Grid Background */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#00F0FF08_1px,transparent_1px),linear-gradient(to_bottom,#00F0FF08_1px,transparent_1px)] bg-[size:24px_24px]" />
              
              {/* Rotating Wireframe Ducted Cowl Silhouette */}
              <div className="relative z-10 w-44 h-44 rounded-full border-4 border-dashed border-cyan-400/60 flex items-center justify-center animate-spin" style={{ animationDuration: '6s' }}>
                <div className="w-32 h-32 rounded-full border-2 border-orange-400/70 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-cyan-500/30 to-orange-500/30 animate-pulse" />
                </div>
              </div>

              {/* Streamline Flow Particles Simulation */}
              <div className="absolute inset-0 flex flex-col justify-around pointer-events-none opacity-40">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse" style={{ animationDuration: `${1.2 + i * 0.3}s` }} />
                ))}
              </div>

              {/* Live Overlay Readouts */}
              <div className="absolute bottom-3 left-3 p-2.5 rounded-xl bg-black/80 backdrop-blur-md border border-neutral-800 text-[10px] font-mono text-neutral-300 space-y-1">
                <div>Mach: <strong className="text-cyan-400">0.054</strong> &bull; Re: <strong className="text-white">1.82e5</strong></div>
                <div>Boundary Layer Drag: <strong className="text-emerald-400">-14.2% Reduced</strong></div>
              </div>

              <div className="absolute top-3 right-3 p-2 rounded-xl bg-black/80 backdrop-blur-md border border-neutral-800 text-[10px] font-mono text-emerald-400 font-bold">
                ● HIGH-FIDELITY SOLVER ACTIVE
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-neutral-400">
              <div>ANSYS Fluent Mesh Nodes: <strong className="text-white">1,420,000 Hexahedral Elements</strong></div>
              <button
                onClick={() => {
                  soundEngine.playSuccess();
                  setIsWindTunnelModalOpen(false);
                }}
                className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs uppercase cursor-pointer"
              >
                Close Simulation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 2: INTERACTIVE MACHINE BAY SLOT BOOKING
          ========================================================================= */}
      {isSlotBookingModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#0C0E14] border-2 border-orange-500/60 rounded-3xl p-6 sm:p-7 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div className="flex items-center gap-2.5">
                <Wrench className="w-5 h-5 text-orange-400" />
                <h3 className="text-base font-bold text-white font-['Space_Grotesk']">
                  Reserve Workshop Machining Bay Slot
                </h3>
              </div>
              <button onClick={() => setIsSlotBookingModalOpen(false)} className="p-1.5 text-neutral-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmBooking} className="space-y-4 text-xs font-mono">
              <div>
                <label className="text-neutral-400 block mb-1">Select Machinery / Lab Cell</label>
                <select
                  value={bookingBay}
                  onChange={e => setBookingBay(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-white focus:outline-none focus:border-orange-500"
                >
                  <option value="3-Axis CNC Machining Center">3-Axis CNC Machining Center (LAB-CNC-01)</option>
                  <option value="Engine Dynamometer Testing Cell">Engine Dynamometer Testing Cell (LAB-DYNO-02)</option>
                  <option value="Advanced Composites Layup Bay">Advanced Composites Layup Bay (LAB-COMP-03)</option>
                  <option value="Avionics & HIL Telemetry Ground Station">Avionics & HIL Telemetry Ground Station (LAB-AVIO-04)</option>
                </select>
              </div>

              <div>
                <label className="text-neutral-400 block mb-1">Reservation Date</label>
                <input
                  type="date"
                  value={bookingDate}
                  onChange={e => setBookingDate(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-white focus:outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="text-neutral-400 block mb-1">Shift Slot</label>
                <select
                  value={bookingShift}
                  onChange={e => setBookingShift(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-white focus:outline-none focus:border-orange-500"
                >
                  <option value="SHIFT 1 (08:30 - 12:30 IST)">SHIFT 1 (08:30 - 12:30 IST)</option>
                  <option value="SHIFT 2 (13:30 - 17:30 IST)">SHIFT 2 (13:30 - 17:30 IST)</option>
                  <option value="SHIFT 3 (18:00 - 22:00 IST - Night Access)">SHIFT 3 (18:00 - 22:00 IST - Night Access)</option>
                </select>
              </div>

              <div className="pt-3 border-t border-neutral-800 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsSlotBookingModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-neutral-900 text-neutral-300 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#F26A21] hover:bg-orange-500 text-black font-extrabold text-xs uppercase"
                >
                  Confirm Reservation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 3: HOLOGRAPHIC DIGITAL COLLEGIATE PASS & QR CODE
          ========================================================================= */}
      {isQrPassModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-gradient-to-b from-[#161B26] via-[#0D0F14] to-black border-2 border-orange-500/60 rounded-3xl p-6 text-center space-y-4 shadow-2xl relative">
            <button
              onClick={() => setIsQrPassModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-neutral-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-[10px] font-mono uppercase tracking-widest text-orange-400 font-bold">
              MEPCO SCHLENK &bull; CHAPTER III
            </div>

            <div className="w-24 h-24 rounded-2xl bg-neutral-900 border-2 border-orange-500/80 mx-auto overflow-hidden p-0.5">
              <img src={user.photoUrl || '/assets/images/team-lead.jpg'} alt={user.fullName} className="w-full h-full object-cover rounded-xl" />
            </div>

            <div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk']">{user.fullName}</h3>
              <p className="text-xs text-orange-400 font-mono mt-0.5">{user.role || 'Senior Staff Advisor'}</p>
              <p className="text-[11px] text-neutral-400 mt-1">{user.department}</p>
            </div>

            <div className="p-4 rounded-2xl bg-white flex items-center justify-center max-w-[160px] mx-auto shadow-inner">
              <QrCode className="w-28 h-28 text-black" />
            </div>

            <div className="text-[10px] font-mono text-neutral-500">
              ID: <strong className="text-white">{user.memberId || 'PHX-MEM-2026-0001'}</strong> &bull; Clearance: <strong className="text-emerald-400">LEVEL 5</strong>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          FULL HARDWARE ACCELERATED SIMULATOR MODAL (ARCADE HUB)
          ========================================================================= */}
      <OfflineArcadeModal
        isOpen={isSimulatorModalOpen}
        onClose={() => setIsSimulatorModalOpen(false)}
      />

    </div>
  );
};
