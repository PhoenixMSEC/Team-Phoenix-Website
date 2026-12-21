import React, { useState } from 'react';
import { Trophy, ShieldCheck, Flag, CheckCircle2, ArrowRight, ArrowUpRight, ExternalLink, Download, FileText, Sparkles, Layers, Play, X, Compass, Gauge, Zap } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';
import { BajaSimulator } from '../components/simulators/BajaSimulator';
import { DroneFlightSimulator } from '../components/simulators/DroneFlightSimulator';

interface CompetitionsPageProps {
  onNavigate: (path: string) => void;
  onOpenProspectus: () => void;
}

export const CompetitionsPage: React.FC<CompetitionsPageProps> = ({ onNavigate, onOpenProspectus }) => {
  // State for which competition interactive mission trial is active
  const [activeTrial, setActiveTrial] = useState<'none' | 'baja' | 'nidar'>('none');

  // Download Competition Dossier
  const handleDownloadDossier = (compName: string, category: string, overview: string) => {
    soundEngine.playClick();
    const dossierText = `================================================================================
TEAM PHOENIX - OFFICIAL COMPETITION BENCHMARK & ENGINEERING DOSSIER
Mepco Schlenk Engineering College (Autonomous), Sivakasi
Operating under the SAEINDIA Collegiate Club
================================================================================

COMPETITION ARENA: ${compName.toUpperCase()}
CATEGORY: ${category.toUpperCase()}
BENCHMARK CYCLE: 2026 - 2027 NATIONAL CYCLE
ORGANIZING BODY: SAEINDIA / DEFENSE & AEROSPACE CONSORTIUM
GOVERNANCE: Mepco SAEINDIA Chapter & Department of Mechanical Engineering

--------------------------------------------------------------------------------
1. COMPETITION PROFILE & BENCHMARK OBJECTIVES
--------------------------------------------------------------------------------
${overview}

--------------------------------------------------------------------------------
2. TECHNICAL SCRUTINEERING & VALIDATION METHODOLOGY
--------------------------------------------------------------------------------
- Static Structural Scrutineering: Finite Element Analysis (FEA) in ANSYS Mechanical.
- Dynamic Kinematics Defense: Multi-body suspension analysis in Lotus Shark.
- Safety Compliance: Strict adherence to SAEINDIA national collegiate safety rulebooks.
- Electronics & Avionics: High-frequency telemetry with fail-safe return-to-base protocols.

--------------------------------------------------------------------------------
3. INSTITUTIONAL LEARNING OUTCOMES
--------------------------------------------------------------------------------
- Practical synthesis of classroom engineering into high-stress collegiate competition.
- Fabrication discipline: precision tube notching, TIG welding, composite layups, and CNC machining.
- Team governance, budget allocation, and multi-disciplinary systems engineering.

--------------------------------------------------------------------------------
4. CORPORATE PARTNERSHIP & SCRUTINEERING INQUIRIES
--------------------------------------------------------------------------------
Department of Mechanical Engineering,
Mepco Schlenk Engineering College (Autonomous), Sivakasi - 626005, Tamil Nadu, India.
Email: teamphoenix@mepcoeng.ac.in | saeindia@mepcoeng.ac.in
Website: https://phoenix.mepcoeng.ac.in
================================================================================
`;

    const blob = new Blob([dossierText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Phoenix-${compName.replace(/\s+/g, '-')}-Dossier.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="pt-28 pb-20 animate-fade-in bg-black text-[#f7f6f2] font-mono select-none min-h-screen">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-8 sm:py-12 space-y-16">
        
        {/* =========================================================================
            HEADER (1:1 MATCHING BASE TEMPLATE)
            ========================================================================= */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8 text-left">
          <div className="space-y-3">
            <h1 className="font-anton text-5xl sm:text-7xl md:text-8xl tracking-tight text-white uppercase leading-none">
              COMPETITIONS<span className="text-amber-500">.</span>
            </h1>
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-sans text-white/70">
              <span className="w-0.5 h-4 bg-amber-500 inline-block shrink-0" />
              <span>Two premier national benchmarks: SAEINDIA BAJA 2027 and NIDAR Autonomous UAS.</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onNavigate('/divisions');
              }}
              className="px-5 py-3 rounded-lg border border-white/30 hover:border-amber-500 text-white hover:text-amber-400 bg-white/5 font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
            >
              <Layers className="w-4 h-4" />
              <span>THE 3 DIVISIONS</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onNavigate('/projects');
              }}
              className="px-5 py-3 rounded-lg bg-amber-500 hover:bg-white text-black font-mono text-xs font-black uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(245,158,11,0.35)] flex items-center gap-2 cursor-pointer"
            >
              <span>VIEW PROJECTS</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* =========================================================================
            TELEMETRY OVERVIEW BAR
            ========================================================================= */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-xl border border-amber-500/30 bg-[#0d0e12]/90 backdrop-blur-md">
          <div className="text-left space-y-1">
            <span className="text-[10px] text-white/60 uppercase tracking-widest block font-mono">PRIMARY GROUND ARENA</span>
            <span className="text-xl sm:text-2xl font-anton text-amber-500 uppercase">BAJA SAEINDIA 2027</span>
            <span className="text-[10px] text-white/70 block font-sans">Single-Seat All-Terrain Vehicle</span>
          </div>
          <div className="text-left space-y-1">
            <span className="text-[10px] text-white/60 uppercase tracking-widest block font-mono">PRIMARY AERO ARENA</span>
            <span className="text-xl sm:text-2xl font-anton text-sky-400 uppercase">NIDAR 2027</span>
            <span className="text-[10px] text-white/70 block font-sans">Autonomous Tactical UAS</span>
          </div>
          <div className="text-left space-y-1">
            <span className="text-[10px] text-white/60 uppercase tracking-widest block font-mono">CHAPTER LEGACY</span>
            <span className="text-xl sm:text-2xl font-anton text-white uppercase">60+ AWARDS</span>
            <span className="text-[10px] text-amber-400 block font-sans">SAEINDIA Collegiate Chapter</span>
          </div>
          <div className="text-left space-y-1">
            <span className="text-[10px] text-white/60 uppercase tracking-widest block font-mono">INTERACTIVE CONCEPT</span>
            <span className="text-xl sm:text-2xl font-anton text-emerald-400 uppercase">MISSION TRIALS</span>
            <span className="text-[10px] text-white/70 block font-sans">Live Qualifying Simulations</span>
          </div>
        </div>

        {/* =========================================================================
            ARENA 01: SAEINDIA BAJA 2027
            ========================================================================= */}
        <div className="rounded-2xl border-2 border-amber-500/40 bg-[#0d0e12]/95 hover:border-amber-500 p-6 sm:p-10 text-left transition-all duration-300 shadow-[0_0_35px_rgba(245,158,11,0.15)] space-y-8">
          
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3 flex-wrap">
                <h2 className="font-anton text-3xl sm:text-4xl lg:text-5xl text-white uppercase tracking-wide">
                  SAEINDIA BAJA 2027<span className="text-amber-500">.</span>
                </h2>
                <span className="font-mono text-xs font-bold uppercase px-3.5 py-1 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/40">
                  PHOENIX VELOCIS - ALL-TERRAIN MOBILITY
                </span>
              </div>
            </div>

            <div className="p-3 rounded-lg border border-emerald-500/40 bg-emerald-500/10 text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-2 self-start lg:self-center shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>ACTIVE ENGINEERING &amp; PROTOTYPE TESTING</span>
            </div>
          </div>

          {/* Description & Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="w-full h-48 sm:h-56 rounded-xl overflow-hidden border border-amber-500/40 bg-white p-5 flex items-center justify-center shadow-2xl group hover:border-amber-400 transition-all">
                <img
                  src="/assets/images/logos/baja-official-logo.png"
                  alt="Official BAJA SAEINDIA 2027 Logo"
                  className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="p-4 rounded-xl border border-white/10 bg-black/50 font-mono text-xs space-y-1.5">
                <span className="text-[10px] text-amber-400 font-bold uppercase block tracking-wider">
                  Technical Scrutineering Mandate:
                </span>
                <p className="font-sans text-xs text-white/70 leading-relaxed">
                  Compliance with SAEINDIA 2027 Roll Cage safety envelope, dual-circuit hydraulic disc brake lockup tests, and 4-hour dynamic endurance torture course.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="font-sans text-sm sm:text-base text-white/85 leading-relaxed">
                BAJA SAEINDIA is India's most prestigious collegiate motorsport engineering series, challenging university teams to design, simulate, build, and race single-seat off-road vehicles. Team Phoenix harnesses over two decades of SAEINDIA heritage at Mepco Schlenk Engineering College, optimizing custom long-travel double-A-arm suspension kinematics, continuous CVT power transmission, and driver ergonomics to conquer punishing rock gardens, mud bogs, and vertical hill climbs.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-white/10 bg-black/60 space-y-2 text-xs">
                  <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider block font-mono">
                    Engineering Scrutineering:
                  </span>
                  <div className="space-y-1.5 font-sans text-white/75">
                    <div className="flex items-start gap-1.5">
                      <span className="text-amber-500 font-mono font-bold">›</span>
                      <span>Roll cage FEA crashworthiness impact simulations</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <span className="text-amber-500 font-mono font-bold">›</span>
                      <span>Custom CVT clutch tuning &amp; secondary planetary gearbox</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <span className="text-amber-500 font-mono font-bold">›</span>
                      <span>10.0-inch Fox Float pneumatic shock travel validation</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-white/10 bg-black/60 space-y-2 text-xs">
                  <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider block font-mono">
                    Deliverables &amp; Outcomes:
                  </span>
                  <div className="space-y-1.5 font-sans text-white/75">
                    <div className="flex items-start gap-1.5">
                      <span className="text-amber-500 font-mono font-bold">›</span>
                      <span>Dynamic 4-wheel simultaneous brake lockup qualification</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <span className="text-amber-500 font-mono font-bold">›</span>
                      <span>Sub-45s acceleration and technical obstacle maneuverability</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <span className="text-amber-500 font-mono font-bold">›</span>
                      <span>Full engineering cost report and business presentation defense</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Technical Verification Toolchain */}
              <div className="p-3 rounded-lg border border-amber-500/25 bg-black/70 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-left font-mono text-xs">
                  <span className="text-[10px] text-amber-500 font-bold uppercase tracking-wider block">
                    Technical Verification Toolchain:
                  </span>
                  <span className="text-white/70 text-[11px] font-sans">
                    Spaceframe CAD in SOLIDWORKS &bull; Roll-cage impact FEA in ANSYS Mechanical
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <div className="h-6 px-2 bg-white rounded flex items-center justify-center border border-white/20" title="SOLIDWORKS">
                    <img src="/assets/images/logos/solidworks-official-logo.png" alt="SOLIDWORKS" className="h-3 w-auto object-contain" />
                  </div>
                  <div className="h-6 px-2 bg-white rounded flex items-center justify-center border border-white/20" title="ANSYS">
                    <img src="/assets/images/logos/ansys-official-logo.png" alt="ANSYS" className="h-3.5 w-auto object-contain" />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center justify-between gap-4 flex-wrap text-xs">
                <button
                  type="button"
                  onClick={() => handleDownloadDossier(
                    'SAEINDIA-BAJA-2027',
                    'All-Terrain Mobility',
                    'BAJA SAEINDIA pits collegiate teams against severe off-road environments to test vehicle structural integrity and endurance.'
                  )}
                  className="px-4 py-2.5 rounded-lg border border-white/20 bg-white/5 hover:border-amber-500 text-white hover:text-amber-400 font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>DOWNLOAD COMPETITION DOSSIER</span>
                  <Download className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onOpenProspectus();
                  }}
                  className="text-white/60 hover:text-amber-400 uppercase text-[11px] transition-colors cursor-pointer flex items-center gap-1 font-mono"
                >
                  <span>Sponsor BAJA Team</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* =========================================================================
              COMPETITION INTERACTIVE MISSION CHALLENGE (WANT TO EXPLORE BUTTON)
              ========================================================================= */}
          <div className="mt-8 pt-8 border-t border-white/10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-anton text-2xl text-white uppercase tracking-wider">
                  BAJA 2027 QUALIFYING TRIAL<span className="text-amber-500">.</span>
                </h3>
                <p className="font-sans text-xs text-white/70">
                  Drive the Phoenix Velocis buggy through the official endurance test track. Shift through sequential gears (Q/E) and set a benchmark qualification time.
                </p>
              </div>

              {activeTrial !== 'baja' ? (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    soundEngine.initContext();
                    setActiveTrial('baja');
                  }}
                  className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-white text-black font-mono text-xs font-black uppercase tracking-wider transition-all shadow-[0_0_25px_rgba(245,158,11,0.4)] flex items-center gap-2.5 cursor-pointer shrink-0 animate-pulse hover:animate-none"
                >
                  <Play className="w-4 h-4 fill-black" />
                  <span>WANT TO EXPLORE — LAUNCH TRIAL</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    soundEngine.stopBajaEngine();
                    setActiveTrial('none');
                  }}
                  className="px-5 py-2.5 rounded-xl border border-red-500/50 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-black font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                  <span>CLOSE TRIAL</span>
                </button>
              )}
            </div>

            {/* Expanded Active Trial Simulation */}
            {activeTrial === 'baja' && (
              <div className="animate-fade-in p-2 sm:p-4 rounded-xl border-2 border-amber-500 bg-black shadow-[0_0_40px_rgba(245,158,11,0.25)]">
                <BajaSimulator />
              </div>
            )}
          </div>

        </div>

        {/* =========================================================================
            ARENA 02: NIDAR 2027
            ========================================================================= */}
        <div className="rounded-2xl border-2 border-sky-500/40 bg-[#0d0e12]/95 hover:border-sky-500 p-6 sm:p-10 text-left transition-all duration-300 shadow-[0_0_35px_rgba(56,189,248,0.15)] space-y-8">
          
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3 flex-wrap">
                <h2 className="font-anton text-3xl sm:text-4xl lg:text-5xl text-white uppercase tracking-wide">
                  NIDAR 2027<span className="text-sky-400">.</span>
                </h2>
                <span className="font-mono text-xs font-bold uppercase px-3.5 py-1 rounded-full bg-sky-500/15 text-sky-400 border border-sky-500/40">
                  PHOENIX AERIS - AUTONOMOUS AVIONICS &amp; RECON
                </span>
              </div>
            </div>

            <div className="p-3 rounded-lg border border-sky-500/40 bg-sky-500/10 text-sky-400 font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-2 self-start lg:self-center shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-pulse" />
              <span>ACTIVE SUBSYSTEM BENCHMARKING</span>
            </div>
          </div>

          {/* Description & Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="w-full h-48 sm:h-56 rounded-xl overflow-hidden border border-sky-500/40 bg-white p-6 flex items-center justify-center shadow-2xl group hover:border-sky-400 transition-all">
                <img
                  src="/assets/images/logos/nidar-official-logo.png"
                  alt="Official NIDAR Logo"
                  className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="p-4 rounded-xl border border-white/10 bg-black/50 font-mono text-xs space-y-1.5">
                <span className="text-[10px] text-sky-400 font-bold uppercase block tracking-wider">
                  Tactical Operational Mandate:
                </span>
                <p className="font-sans text-xs text-white/70 leading-relaxed">
                  GPS-denied autonomous indoor/outdoor navigation, real-time FLIR infrared survivor identification, and encrypted 915 MHz Ground Control Station live SLAM telemetry streaming.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="font-sans text-sm sm:text-base text-white/85 leading-relaxed">
                NIDAR challenges collegiate engineering teams to push the frontiers of defense robotics and unmanned aerial platforms in GPS-denied tactical sectors. Operating on PX4 open avionics and onboard Jetson edge neural processors, Phoenix Aeris synthesizes Simultaneous Localization and Mapping (SLAM) with thermal infrared imaging to detect human survivors in disaster ruins and transmit coordinates in real time.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-white/10 bg-black/60 space-y-2 text-xs">
                  <span className="text-[10px] text-sky-400 font-bold uppercase tracking-wider block font-mono">
                    Autonomy &amp; Sensors:
                  </span>
                  <div className="space-y-1.5 font-sans text-white/75">
                    <div className="flex items-start gap-1.5">
                      <span className="text-sky-400 font-mono font-bold">›</span>
                      <span>Real-time 2D occupancy grid SLAM mapping</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <span className="text-sky-400 font-mono font-bold">›</span>
                      <span>Edge AI FLIR optical human heat detection</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <span className="text-sky-400 font-mono font-bold">›</span>
                      <span>Automated radio telemetry beacon drop mechanism</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-white/10 bg-black/60 space-y-2 text-xs">
                  <span className="text-[10px] text-sky-400 font-bold uppercase tracking-wider block font-mono">
                    Tactical Deliverables:
                  </span>
                  <div className="space-y-1.5 font-sans text-white/75">
                    <div className="flex items-start gap-1.5">
                      <span className="text-sky-400 font-mono font-bold">›</span>
                      <span>100% survivor discovery across unmapped disaster zone</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <span className="text-sky-400 font-mono font-bold">›</span>
                      <span>Sub-50ms latency MAVLink GCS telemetry streaming</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <span className="text-sky-400 font-mono font-bold">›</span>
                      <span>Fail-safe geofencing with autonomous return-to-base</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Technical Verification Toolchain */}
              <div className="p-3 rounded-lg border border-sky-500/25 bg-black/70 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-left font-mono text-xs">
                  <span className="text-[10px] text-sky-400 font-bold uppercase tracking-wider block">
                    Technical Verification Toolchain:
                  </span>
                  <span className="text-white/70 text-[11px] font-sans">
                    Airframe CAD in SOLIDWORKS &bull; Aerodynamic CFD modeling in ANSYS Fluent
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <div className="h-6 px-2 bg-white rounded flex items-center justify-center border border-white/20" title="SOLIDWORKS">
                    <img src="/assets/images/logos/solidworks-official-logo.png" alt="SOLIDWORKS" className="h-3 w-auto object-contain" />
                  </div>
                  <div className="h-6 px-2 bg-white rounded flex items-center justify-center border border-white/20" title="ANSYS">
                    <img src="/assets/images/logos/ansys-official-logo.png" alt="ANSYS" className="h-3.5 w-auto object-contain" />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center justify-between gap-4 flex-wrap text-xs">
                <button
                  type="button"
                  onClick={() => handleDownloadDossier(
                    'NIDAR-2027',
                    'Autonomous Aerospace & Robotics',
                    'NIDAR evaluates collegiate unmanned aerial robotics on autonomous search, navigation, and survivor identification in GPS-denied environments.'
                  )}
                  className="px-4 py-2.5 rounded-lg border border-white/20 bg-white/5 hover:border-sky-500 text-white hover:text-sky-400 font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>DOWNLOAD COMPETITION DOSSIER</span>
                  <Download className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onOpenProspectus();
                  }}
                  className="text-white/60 hover:text-sky-400 uppercase text-[11px] transition-colors cursor-pointer flex items-center gap-1 font-mono"
                >
                  <span>Sponsor NIDAR Initiative</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* =========================================================================
              COMPETITION INTERACTIVE MISSION CHALLENGE (WANT TO EXPLORE BUTTON)
              ========================================================================= */}
          <div className="mt-8 pt-8 border-t border-white/10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-anton text-2xl text-white uppercase tracking-wider">
                  NIDAR 2027 AUTONOMOUS RECON TRIAL<span className="text-sky-400">.</span>
                </h3>
                <p className="font-sans text-xs text-white/70">
                  Deploy Aeris from Base Helipad into the disaster sector without GPS. Discover 4 survivors with thermal FLIR and drop telemetry beacons (SPACE).
                </p>
              </div>

              {activeTrial !== 'nidar' ? (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    soundEngine.initContext();
                    setActiveTrial('nidar');
                  }}
                  className="px-6 py-3.5 rounded-xl bg-sky-500 hover:bg-white text-black font-mono text-xs font-black uppercase tracking-wider transition-all shadow-[0_0_25px_rgba(56,189,248,0.4)] flex items-center gap-2.5 cursor-pointer shrink-0 animate-pulse hover:animate-none"
                >
                  <Play className="w-4 h-4 fill-black" />
                  <span>WANT TO EXPLORE — LAUNCH TRIAL</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    soundEngine.stopDrone();
                    setActiveTrial('none');
                  }}
                  className="px-5 py-2.5 rounded-xl border border-red-500/50 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-black font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                  <span>CLOSE TRIAL</span>
                </button>
              )}
            </div>

            {/* Expanded Active Trial Simulation */}
            {activeTrial === 'nidar' && (
              <div className="animate-fade-in p-2 sm:p-4 rounded-xl border-2 border-sky-500 bg-black shadow-[0_0_40px_rgba(56,189,248,0.25)]">
                <DroneFlightSimulator />
              </div>
            )}
          </div>

        </div>

        {/* =========================================================================
            BOTTOM CALL-TO-ACTION BANNER
            ========================================================================= */}
        <div className="p-8 sm:p-10 rounded-xl border-2 border-amber-500 bg-gradient-to-br from-[#12131a] to-black text-left flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-[0_0_40px_rgba(245,158,11,0.25)]">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/40 text-[10px] font-mono font-bold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>COLLEGIATE PARTNERSHIPS</span>
            </div>
            <h3 className="font-anton text-3xl sm:text-4xl text-white uppercase tracking-wide">
              PARTNER WITH US FOR 2027 BENCHMARKS
            </h3>
            <p className="font-sans text-xs sm:text-sm text-white/70 leading-relaxed">
              Support Team Phoenix as we take on BAJA SAEINDIA 2027 and NIDAR 2027. Review our corporate sponsorship prospectus for vehicle chassis branding tiers and talent acquisition pipelines.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onNavigate('/partnerships');
            }}
            className="px-8 py-4 rounded-lg bg-amber-500 hover:bg-white text-black font-mono text-sm font-black uppercase tracking-wider transition-all shadow-[0_0_30px_rgba(245,158,11,0.4)] flex items-center gap-3 cursor-pointer shrink-0"
          >
            <span>VIEW PARTNERSHIPS</span>
            <ArrowRight className="w-5 h-5 text-black" />
          </button>
        </div>

      </div>
    </div>
  );
};
