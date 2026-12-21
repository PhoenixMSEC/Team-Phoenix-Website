import React, { useState, useMemo, Component, ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';
import { DroneFlightSimulator } from '../components/simulators/DroneFlightSimulator';
import { BajaSimulator } from '../components/simulators/BajaSimulator';
import { IgnisDriftSimulator } from '../components/simulators/IgnisDriftSimulator';

interface SimBoundaryProps {
  divisionName: string;
  onFallbackSpecs: () => void;
  children: ReactNode;
}

class SimulatorErrorBoundary extends Component<SimBoundaryProps, { hasError: boolean }> {
  constructor(props: SimBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="aspect-[16/9] flex flex-col items-center justify-center gap-3 p-6 text-center bg-[#06080e] rounded-xl">
          <span className="font-mono text-[10px] uppercase tracking-widest text-amber-400 font-bold">
            3D WEBGL SIMULATION UNAVAILABLE
          </span>
          <p className="font-sans text-xs sm:text-sm text-neutral-300 max-w-md">
            The {this.props.divisionName} interactive 3D physics viewport requires WebGL graphics acceleration in your active browser environment.
          </p>
          <button
            type="button"
            onClick={this.props.onFallbackSpecs}
            className="rounded-full bg-amber-500 hover:bg-amber-400 text-black font-mono text-[10.5px] font-bold uppercase tracking-wider px-4 py-1.5 cursor-pointer"
          >
            Return to Hardware &amp; Specs
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

interface DivisionsPageProps {
  onNavigate: (path: string) => void;
  onOpenProspectus: () => void;
}

type VerticalId = 'aeris' | 'velocis' | 'ignis';

export const DivisionsPage: React.FC<DivisionsPageProps> = ({ onNavigate, onOpenProspectus }) => {
  const [activeVerticalId, setActiveVerticalId] = useState<VerticalId>('aeris');
  const [viewMode, setViewMode] = useState<'specs' | 'sim'>('specs');

  const VERTICALS = useMemo(() => [
    {
      id: 'aeris' as VerticalId,
      code: '01 · AERIAL SYSTEMS',
      shortName: 'Phoenix Aeris',
      name: 'Phoenix Aeris',
      subtitle: 'Autonomous UAVs, Avionics & Aerodynamic Airframes',
      accentColor: '#38bdf8',
      borderClass: 'border-sky-400',
      textClass: 'text-sky-400',
      SimComponent: DroneFlightSimulator,
      image: '/assets/images/projects/nidar-showcase.jpg',
      imagePos: 'object-[50%_42%]',
      imageAlt: 'Phoenix Aeris Multi-Rotor Autonomous UAV Platform',
      description: 'Phoenix Aeris leads Team Phoenix’s aerospace initiatives—uniting airframe aerodynamics, lightweight structural packaging, and autonomous flight control. Working with computational fluid dynamics in ANSYS Fluent alongside open-source PX4 and ArduPilot avionics, the division engineers multi-rotor and fixed-wing aerial systems featuring Gazebo 3D validation, waypoint autonomy, compliant perching mechanisms, and onboard visual perception.',
      pillars: [
        {
          title: 'Aerodynamics & Flow Simulation',
          desc: 'Airfoil characterization, drag profiling, and propeller-frame clearance validation in SOLIDWORKS and ANSYS Fluent prior to flight trials.'
        },
        {
          title: 'Autonomous Avionics & Telemetry',
          desc: 'PX4 flight controllers, SpeedyBee / Pixhawk stacks, RTK/IMU state estimation, and real-time ground control station telemetry.'
        },
        {
          title: 'Additively Manufactured & Composite Builds',
          desc: 'Woven carbon-fiber X-frame arms combined with custom PETG payloads and compliant servo actuators validated in ROS 2 & Gazebo.'
        }
      ],
      specs: [
        { label: 'AIRFRAME ARCH', value: 'Carbon Multi-Rotor & PETG Payloads' },
        { label: 'FLIGHT AUTOPILOT', value: 'PX4 / ArduPilot Ecosystem' },
        { label: 'SIMULATION STACK', value: 'ANSYS Fluent · ROS 2 · Gazebo' },
        { label: 'VISION & CONTROL', value: 'Waypointing & Target Tracking' },
        { label: 'CAPSTONE LINK', value: 'Autonomous Perching UAV & NIDAR' },
        { label: 'TARGET ARENA', value: 'NIDAR National UAV Challenge' }
      ],
      domains: 'UAV Airframes · Flight Autonomy · CFD Aerodynamics',
      toolchain: 'SOLIDWORKS · ANSYS Fluent · PX4 · ROS 2 / Gazebo',
      target: 'NIDAR 2027 National Drone Challenge'
    },
    {
      id: 'velocis' as VerticalId,
      code: '02 · GROUND MOBILITY',
      shortName: 'Phoenix Velocis',
      name: 'Phoenix Velocis',
      subtitle: 'All-Terrain Spaceframes, Vehicle Dynamics & Ground AGVs',
      accentColor: '#f59e0b',
      borderClass: 'border-amber-500',
      textClass: 'text-amber-400',
      SimComponent: BajaSimulator,
      image: '/assets/images/patrons/saeindia-showcase.jpg',
      imagePos: 'object-[50%_68%]',
      imageAlt: 'Phoenix Velocis Off-Road Competition & Mobility Arena',
      description: 'Carrying forward over two decades of SAEINDIA collegiate racing at Mepco Schlenk Engineering College, Phoenix Velocis designs, builds, and validates rugged off-road all-terrain vehicles and modular ground platforms. Every tubular spaceframe undergoes static structural finite element analysis in ANSYS Mechanical, paired with double-wishbone kinematics, mechanical drivetrain packaging, hydraulic braking circuits, and track scrutineering.',
      pillars: [
        {
          title: 'Tubular Spaceframe & Ergonomics',
          desc: 'Multi-body weldment design and structural impact simulations in SOLIDWORKS & ANSYS Mechanical aligned with SAE rulebook geometry.'
        },
        {
          title: 'Suspension & Steering Kinematics',
          desc: 'Double-wishbone geometry, tie-rod packaging, shock travel balancing, and steering effort optimization for rough off-road terrain.'
        },
        {
          title: 'Drivetrain & Dynamic Braking',
          desc: 'Sprocket/gear reduction ratios, mild-steel & EN8 shaft assemblies, and hydraulic braking verification for endurance compliance.'
        }
      ],
      specs: [
        { label: 'CHASSIS STRUCTURE', value: 'Tubular Roll-Cage & Steel Spaceframe' },
        { label: 'SUSPENSION', value: 'Independent Double-Wishbone Geometry' },
        { label: 'POWERTRAIN', value: 'Off-Road CVT & Mechanical Reduction' },
        { label: 'SAFETY COMPLIANCE', value: 'SAEINDIA Rulebook Scrutineering' },
        { label: 'GROUND CAPSTONE', value: 'VISTAAR & SYNTRA Autonomous AGV' },
        { label: 'TARGET ARENA', value: 'BAJA SAEINDIA Endurance Trials' }
      ],
      domains: 'Off-Road ATVs · Roll-Cage FEA · Vehicle Dynamics',
      toolchain: 'SOLIDWORKS Weldments · ANSYS Mechanical · Vehicle Kinematics',
      target: 'BAJA SAEINDIA 2027 Dynamic Trials'
    },
    {
      id: 'ignis' as VerticalId,
      code: '03 · ROBOTICS & RC',
      shortName: 'Phoenix Ignis',
      name: 'Phoenix Ignis',
      subtitle: 'Scale RC Platforms, Bio-Pneumatic Exosuits & Embedded Control',
      accentColor: '#fb923c',
      borderClass: 'border-orange-400',
      textClass: 'text-orange-400',
      SimComponent: IgnisDriftSimulator,
      image: '/assets/images/divisions-velocis.jpg',
      imagePos: 'object-center',
      imageAlt: 'Phoenix Ignis Scale RC Platform & Embedded Systems',
      description: 'Phoenix Ignis bridges mechanical hardware, embedded microcontrollers, and scale mobility platforms. Acting as Team Phoenix’s cross-disciplinary robotics hub, Ignis builds 1:10 scale RC racing and drift chassis alongside applied cyber-physical research—including the AgriFlex bio-inspired soft pneumatic exosuit and ATmega / Raspberry Pi embedded control architectures.',
      pillars: [
        {
          title: '1:10 Scale RC Mobility & Drift Tuning',
          desc: 'High-response brushless drive trains, oil-filled damper tuning, and lightweight scale chassis balancing for competitive circuit agility.'
        },
        {
          title: 'Embedded Control & Sensor Fusion',
          desc: 'Microcontroller architectures (ATmega 2560, Raspberry Pi 4, IMU arrays) handling real-time telemetry and closed-loop actuation.'
        },
        {
          title: 'Soft Robotics & Applied Prototyping',
          desc: 'McKibben pneumatic artificial muscles (PAMs), MuJoCo biomechanical modeling, and rapid additive prototyping for field devices.'
        }
      ],
      specs: [
        { label: 'SCALE CHASSIS', value: '1:10 High-Agility RC Architecture' },
        { label: 'CONTROL COMPUTE', value: 'ATmega 2560 · Raspberry Pi 4 · ESC' },
        { label: 'ACTUATION', value: 'Brushless Drive & Soft Pneumatic PAMs' },
        { label: 'PHYSICS & ML', value: 'MuJoCo Validation · Random Forest' },
        { label: 'CAPSTONE LINK', value: 'AgriFlex Soft Pneumatic Exosuit' },
        { label: 'FOCUS', value: 'RC Racing & Cyber-Physical Robotics' }
      ],
      domains: 'RC Scale Platforms · Embedded Systems · Soft Robotics',
      toolchain: 'MuJoCo · ATmega / RPi 4 · Rapid Additive Prototyping',
      target: 'RC Circuit Events & Applied Robotics Symposia'
    }
  ], []);

  const currentVertical = useMemo(
    () => VERTICALS.find((v) => v.id === activeVerticalId) || VERTICALS[0],
    [VERTICALS, activeVerticalId]
  );

  const ActiveSim = currentVertical.SimComponent;

  const handleSelectVertical = (id: VerticalId) => {
    soundEngine.playClick();
    setActiveVerticalId(id);
    const workbench = document.getElementById('division-workbench');
    workbench?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#050609] text-white selection:bg-amber-500 selection:text-black text-left font-sans relative overflow-x-hidden">

      {/* =========================================================================
          MOVEMENT 1: CINEMATIC HERO + 3-VERTICAL QUICK NAVIGATION BASELINE
          ========================================================================= */}
      <section className="relative min-h-[68vh] flex flex-col justify-end pt-32 pb-0 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 pointer-events-none z-0">
          <img
            src="/assets/images/uav-aeris-hero.png"
            alt="Team Phoenix Engineering Divisions Backdrop"
            className="w-full h-full object-cover object-center opacity-25 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050609] via-[#050609]/80 to-[#050609]/90" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(245,158,11,0.10),transparent_55%)]" />
        </div>

        <div className="relative z-10 max-w-7xl xl:max-w-[1480px] w-full mx-auto px-6 sm:px-10 pb-12 space-y-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-amber-400 font-bold">
            THREE MULTIDISCIPLINARY TECHNICAL VERTICALS &middot; TEAM PHOENIX
          </p>

          <h1 className="font-['Space_Grotesk'] text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-[1.02] text-white max-w-5xl">
            Three Divisions.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400 block sm:inline">
              Unified Engineering.
            </span>
          </h1>

          <p
            className="text-justify-word font-sans text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl"
            style={{ textAlign: 'justify', textJustify: 'inter-word', hyphens: 'none', WebkitHyphens: 'none' }}
          >
            Team Phoenix organizes 50+ student engineers across three complementary divisions—Phoenix Aeris for autonomous flight systems, Phoenix Velocis for all-terrain and ground mobility, and Phoenix Ignis for embedded robotics and scale racing architectures.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onNavigate('/projects');
              }}
              className="rounded-full bg-amber-500 hover:bg-amber-400 text-black font-mono text-xs font-bold uppercase tracking-widest px-6 py-2.5 transition-all shadow-[0_0_24px_rgba(245,158,11,0.3)] flex items-center gap-2 cursor-pointer group"
            >
              <span>PROJECTS HANGAR</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onNavigate('/crew');
              }}
              className="rounded-full border border-white/25 bg-black/50 hover:border-amber-500 hover:bg-amber-500/10 text-white font-mono text-xs font-bold uppercase tracking-widest px-6 py-2.5 backdrop-blur-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>THE CREW</span>
              <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
            </button>
          </div>
        </div>

        {/* Hairline 3-Division Index Selector Strip */}
        <div className="relative z-10 border-t border-white/10 bg-[#050609]/85 backdrop-blur-xl">
          <div className="max-w-7xl xl:max-w-[1480px] mx-auto px-6 sm:px-10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {VERTICALS.map((v, idx) => {
              const isSelected = v.id === activeVerticalId;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveVerticalId(v.id);
                  }}
                  className={`py-5 md:px-6 first:md:pl-0 last:md:pr-0 text-left focus:outline-none transition-all cursor-pointer relative group ${
                    isSelected ? 'opacity-100' : 'opacity-65 hover:opacity-100'
                  }`}
                >
                  {isSelected && (
                    <div
                      className="hidden md:block absolute top-0 inset-x-0 h-0.5"
                      style={{ backgroundColor: v.accentColor }}
                    />
                  )}
                  <span className="font-mono text-[10px] uppercase tracking-widest block" style={{ color: v.accentColor }}>
                    0{idx + 1} &middot; DIVISION
                  </span>
                  <div className="font-['Space_Grotesk'] text-xl sm:text-2xl font-bold text-white mt-0.5 group-hover:text-amber-400 transition-colors">
                    {v.shortName}
                  </div>
                  <div className="font-sans text-xs text-neutral-400 mt-0.5 truncate">
                    {v.subtitle}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          MOVEMENT 2: INTERACTIVE SINGLE-STAGE DIVISION WORKBENCH
          ========================================================================= */}
      <section id="division-workbench" className="py-16 sm:py-20 px-6 sm:px-10 max-w-7xl xl:max-w-[1480px] mx-auto space-y-8">

        {/* Top Switcher & View Mode Rail */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-4 border-b border-white/10">
          <div>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] font-bold block mb-1.5" style={{ color: currentVertical.accentColor }}>
              {currentVertical.code}
            </span>
            <h2 className="font-['Space_Grotesk'] text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-none">
              {currentVertical.name}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Mode Toggle: Hardware & Specs First, Live Simulator Next */}
            <div className="flex items-center gap-1 p-1 rounded-full bg-white/[0.03] border border-white/10 font-mono text-[10.5px]">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setViewMode('specs');
                }}
                className={`px-4 py-1.5 rounded-full font-bold uppercase tracking-wider transition-all cursor-pointer focus:outline-none ${
                  viewMode === 'specs'
                    ? 'bg-amber-500 text-black'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                Hardware &amp; Specs
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setViewMode('sim');
                }}
                className={`px-4 py-1.5 rounded-full font-bold uppercase tracking-wider transition-all cursor-pointer focus:outline-none ${
                  viewMode === 'sim'
                    ? 'bg-amber-500 text-black'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                Live Simulator
              </button>
            </div>
          </div>
        </div>

        {/* Clean 12-Column Workbench Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left 7 Cols: Interactive Simulator OR Clean Photo + Spec Readout */}
          <div className="lg:col-span-7">
            {viewMode === 'sim' ? (
              <div className="rounded-2xl border border-white/15 bg-[#080a10] p-2 sm:p-3 shadow-2xl overflow-hidden">
                <SimulatorErrorBoundary
                  key={currentVertical.id}
                  divisionName={currentVertical.name}
                  onFallbackSpecs={() => setViewMode('specs')}
                >
                  <ActiveSim />
                </SimulatorErrorBoundary>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="rounded-2xl overflow-hidden border border-white/15 bg-black aspect-[16/9] shadow-2xl">
                  <img
                    src={currentVertical.image}
                    alt={currentVertical.imageAlt}
                    className={`w-full h-full object-cover ${currentVertical.imagePos}`}
                  />
                </div>

                {/* Open Hairline-Divided 2-Col Specs Table */}
                <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:gap-x-8 border-t border-b border-white/10">
                  {currentVertical.specs.map((sp) => (
                    <div key={sp.label} className="py-3 border-b border-white/10 flex items-center justify-between gap-4 font-mono text-xs">
                      <span className="text-[10px] text-neutral-500 uppercase tracking-wider shrink-0">
                        {sp.label}
                      </span>
                      <span className="font-['Space_Grotesk'] font-semibold text-white text-right truncate">
                        {sp.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right 5 Cols: Editorial Division Focus & Core Engineering Pillars */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] font-bold block" style={{ color: currentVertical.accentColor }}>
                TECHNICAL CHARTER &amp; SCOPE
              </span>
              <p
                className="text-justify-word font-sans text-sm text-neutral-300 leading-relaxed"
                style={{ textAlign: 'justify', textJustify: 'inter-word', hyphens: 'none', WebkitHyphens: 'none' }}
              >
                {currentVertical.description}
              </p>
            </div>

            {/* Clean Hairline Pillars List (No Heavy Nested Boxes) */}
            <div className="divide-y divide-white/10 border-t border-b border-white/10">
              {currentVertical.pillars.map((pillar, pIdx) => (
                <div key={pIdx} className="py-4 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-bold" style={{ color: currentVertical.accentColor }}>
                      0{pIdx + 1}
                    </span>
                    <h3 className="font-['Space_Grotesk'] text-base font-bold text-white">
                      {pillar.title}
                    </h3>
                  </div>
                  <p
                    className="text-justify-word font-sans text-xs text-neutral-400 leading-relaxed"
                    style={{ textAlign: 'justify', textJustify: 'inter-word', hyphens: 'none', WebkitHyphens: 'none' }}
                  >
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Links Row */}
            <div className="flex items-center justify-between pt-1 font-mono text-xs">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('/projects');
                }}
                className="inline-flex items-center gap-1.5 text-amber-400 hover:text-white font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                <span>View Related Projects</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('/competitions');
                }}
                className="text-neutral-400 hover:text-amber-400 font-semibold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Competition Roadmap &rarr;
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          MOVEMENT 3: OPEN 3-COLUMN DIVISION ARCHITECTURE COMPARISON
          ========================================================================= */}
      <section className="py-20 px-6 sm:px-10 border-t border-white/10 bg-[#07090f]">
        <div className="max-w-7xl xl:max-w-[1480px] mx-auto space-y-12">

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-amber-400 font-bold block mb-2">
                CROSS-VERTICAL MATRIX
              </span>
              <h2 className="font-['Space_Grotesk'] text-3xl sm:text-4xl font-bold text-white tracking-tight leading-none">
                Architecture Across{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400">
                  Three Arenas.
                </span>
              </h2>
            </div>
            <span className="font-mono text-[11px] text-neutral-500 uppercase tracking-widest">
              Click any vertical to inspect above
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VERTICALS.map((v, idx) => (
              <div key={v.id} className={`border-t-2 ${v.borderClass} pt-5 space-y-4 flex flex-col justify-between`}>
                <div className="space-y-2.5">
                  <div className="flex items-baseline justify-between">
                    <span className={`font-['Space_Grotesk'] text-3xl font-bold ${v.textClass}`}>
                      0{idx + 1}
                    </span>
                    <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-wider">
                      {v.target}
                    </span>
                  </div>
                  <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-white">
                    {v.shortName}
                  </h3>
                  <p className="font-mono text-[11px] text-neutral-400">
                    {v.domains}
                  </p>
                  <p className="font-sans text-xs text-neutral-500 leading-relaxed pt-1">
                    Toolchain: <span className="text-neutral-300">{v.toolchain}</span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectVertical(v.id)}
                  className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-amber-400 hover:text-white transition-colors pt-2 cursor-pointer self-start"
                >
                  <span>Focus {v.shortName}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          {/* Closing Horizontal Callout Row */}
          <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <span className="font-mono text-[10px] text-amber-400 uppercase tracking-widest font-bold block">
                NEXT IN THE ECOSYSTEM
              </span>
              <h3 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-bold text-white">
                Explore Active Projects &amp; 2027 National Targets
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('/projects');
                }}
                className="rounded-full bg-amber-500 hover:bg-amber-400 text-black font-mono text-xs font-bold uppercase tracking-widest px-5 py-2.5 transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Explore Projects</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('/crew');
                }}
                className="rounded-full border border-white/20 bg-black/50 hover:border-amber-500 hover:bg-amber-500/10 text-white font-mono text-xs font-bold uppercase tracking-widest px-5 py-2.5 transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>The Crew</span>
                <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
              </button>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
