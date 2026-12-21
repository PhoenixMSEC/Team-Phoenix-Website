import React, { useState } from 'react';
import { 
  Plane, 
  Car, 
  Cpu, 
  ChevronRight, 
  ExternalLink, 
  X, 
  Layers, 
  Users, 
  Award, 
  FileText, 
  CheckCircle2, 
  ArrowUpRight,
  ShieldCheck,
  Rocket
} from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';
import { PhoenixDatabaseSchema } from '../../server/databaseStore';

interface PhoenixUniverseOrbitProps {
  db: PhoenixDatabaseSchema;
  onNavigateSection: (sectionId: string) => void;
}

export const PhoenixUniverseOrbit: React.FC<PhoenixUniverseOrbitProps> = ({
  db,
  onNavigateSection
}) => {
  const [selectedDivisionId, setSelectedDivisionId] = useState<'aeris' | 'velocis' | 'ignis'>('aeris');
  const [isInspectorOpen, setIsInspectorOpen] = useState(false);

  const DIVISIONS_DATA = [
    {
      id: 'aeris' as const,
      name: 'PHOENIX AERIS',
      tagline: 'Autonomous Flight, Ducted Aerodynamics & UAV Systems',
      shortDesc: 'Designing high-endurance UAVs and biomimetic perching airframes with ANSYS Fluent CFD and PX4 autonomous avionics.',
      accentColor: '#06B6D4', // Aero Cyan
      accentBorder: 'border-cyan-500/50',
      accentBg: 'bg-cyan-500/10',
      accentText: 'text-cyan-400',
      icon: Plane,
      heroImage: '/assets/images/divisions-aeris.png',
      fallbackImage: '/assets/images/uav-aeris-hero.png',
      flagship: 'Autonomous Bio-Inspired Perching UAV',
      flagshipCode: 'AER-UAV-2027',
      leadResearcher: 'Aeris Research Division',
      headcount: 14,
      status: 'PDR APPROVED • CDR IN-REVIEW',
      upcomingMilestone: 'CFD mesh convergence on ducted propeller cowl',
      targetCompetition: 'National Autonomous UAV Benchmark 2027',
      specs: [
        { label: 'Airframe Wingspan', value: '3,200 mm (Carbon Composite)' },
        { label: 'Max Takeoff Weight', value: '7.8 kg MTOW' },
        { label: 'Cruising Speed', value: '65 km/h' },
        { label: 'Avionics Bus', value: 'PX4 • 915 MHz MAVLink' }
      ]
    },
    {
      id: 'velocis' as const,
      name: 'PHOENIX VELOCIS',
      tagline: 'Vehicle Dynamics, Tubular Spaceframe & Off-Road Kinematics',
      shortDesc: 'Engineering single-seat all-terrain vehicles with Lotus Shark suspension kinematics, Briggs & Stratton 10HP and FEA impact simulation.',
      accentColor: '#F26A21', // Phoenix Orange
      accentBorder: 'border-[#F26A21]/50',
      accentBg: 'bg-[#F26A21]/10',
      accentText: 'text-[#F26A21]',
      icon: Car,
      heroImage: '/assets/images/divisions-velocis.jpg',
      fallbackImage: '/assets/images/undertakings/baja.png',
      flagship: 'BAJA SAEINDIA 2027 All-Terrain Buggy',
      flagshipCode: 'VEL-BAJA-2027',
      leadResearcher: 'Velocis Vehicle Captain',
      headcount: 16,
      status: 'SPACEFRAME FEA VALIDATED',
      upcomingMilestone: 'TIG weld root pass inspection on 4130 chassis rail',
      targetCompetition: 'BAJA SAEINDIA 2027 (Pithampur Track)',
      specs: [
        { label: 'Chassis Material', value: 'Seamless 4130 Chromoly Tube' },
        { label: 'Dry Vehicle Mass', value: '165 kg' },
        { label: 'Suspension Travel', value: '10 inch Double-Wishbone' },
        { label: 'Powertrain', value: 'Briggs & Stratton 10HP • CVT' }
      ]
    },
    {
      id: 'ignis' as const,
      name: 'PHOENIX IGNIS',
      tagline: 'Bio-Robotics, ROS2 Kinematics & Autonomous AGVs',
      shortDesc: 'Developing bio-inspired soft pneumatic exosuits and 6-DOF agricultural rovers powered by ROS2 Humble and edge AI computer vision.',
      accentColor: '#10B981', // Emerald
      accentBorder: 'border-emerald-500/50',
      accentBg: 'bg-emerald-500/10',
      accentText: 'text-emerald-400',
      icon: Cpu,
      heroImage: '/assets/images/embedded-ignis-core.png',
      fallbackImage: '/assets/images/project-ignis-platform.png',
      flagship: 'AgriFlex: Bio-Inspired Soft Exosuit & AGV',
      flagshipCode: 'IGN-AGV-2027',
      leadResearcher: 'Ignis Controls Specialist',
      headcount: 8,
      status: 'ROS2 NODE ACTIVE • WAYPOINT SYNC',
      upcomingMilestone: 'Joint torque curves and pneumatics pressure decay tables',
      targetCompetition: 'Agri-Robotics Innovation Grand Challenge',
      specs: [
        { label: 'Compute Core', value: 'NVIDIA Jetson Orin Nano Edge AI' },
        { label: 'Actuation Bus', value: '24V DC Fast-Switching Solenoid' },
        { label: 'Degrees of Freedom', value: '6-DOF Articulated Kinematics' },
        { label: 'Navigation Mode', value: 'RTK-GPS • 2D LiDAR SLAM' }
      ]
    }
  ];

  const currentDiv = DIVISIONS_DATA.find(d => d.id === selectedDivisionId) || DIVISIONS_DATA[0];

  const handleSelectDivision = (id: 'aeris' | 'velocis' | 'ignis') => {
    soundEngine.playClick();
    setSelectedDivisionId(id);
    setIsInspectorOpen(true);
  };

  return (
    <div className="space-y-4">
      {/* Section Header */}
      <div className="flex items-center justify-between px-1">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono text-white/50 uppercase tracking-widest font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F26A21] animate-pulse" />
            <span>THE PHOENIX UNIVERSE • DIVISION ORBITS</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black font-anton text-white tracking-wider uppercase mt-0.5">
            Aerospace, Mobility &amp; Robotics Research Vectors
          </h2>
        </div>

        <button
          onClick={() => { soundEngine.playClick(); onNavigateSection('projects'); }}
          className="text-xs font-mono text-white/60 hover:text-white transition-colors flex items-center gap-1.5"
        >
          <span>All Technical BOMs</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#F26A21]" />
        </button>
      </div>

      {/* Spatial 3-Orbital Hub Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {DIVISIONS_DATA.map(division => {
          const isSelected = selectedDivisionId === division.id;
          const Icon = division.icon;

          return (
            <div
              key={division.id}
              onClick={() => handleSelectDivision(division.id)}
              className={`group relative rounded-3xl overflow-hidden border transition-all duration-300 cursor-pointer p-6 flex flex-col justify-between min-h-[220px] ${
                isSelected
                  ? `bg-black/90 ${division.accentBorder} shadow-[0_0_30px_rgba(0,0,0,0.8)] ring-1 ${division.accentBorder}`
                  : 'bg-black/60 border-white/10 hover:border-white/30 hover:bg-black/80'
              }`}
            >
              {/* Background ambient gradient glow */}
              <div 
                className="absolute inset-0 opacity-15 pointer-events-none transition-opacity group-hover:opacity-25"
                style={{
                  background: `radial-gradient(circle at top right, ${division.accentColor}, transparent 65%)`
                }}
              />

              {/* Top Row: Division Badge & Headcount */}
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-2.5">
                  <div 
                    className="w-9 h-9 rounded-2xl flex items-center justify-center border transition-transform group-hover:scale-105"
                    style={{
                      backgroundColor: `${division.accentColor}18`,
                      borderColor: `${division.accentColor}50`
                    }}
                  >
                    <Icon className="w-5 h-5" style={{ color: division.accentColor }} />
                  </div>
                  <div>
                    <h3 className="font-anton text-lg text-white uppercase tracking-wider leading-tight">
                      {division.name}
                    </h3>
                    <span className="text-[10px] font-mono text-white/50 block">
                      {division.headcount} Engineers Active
                    </span>
                  </div>
                </div>

                <span 
                  className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full border"
                  style={{
                    backgroundColor: `${division.accentColor}15`,
                    borderColor: `${division.accentColor}40`,
                    color: division.accentColor
                  }}
                >
                  ACTIVE ORBIT
                </span>
              </div>

              {/* Middle: Tagline & Mission Abstract */}
              <div className="relative z-10 my-3">
                <div className="text-xs font-semibold text-white/90 font-sans leading-snug line-clamp-2">
                  {division.flagship}
                </div>
                <p className="text-[11px] text-white/50 font-sans mt-1 line-clamp-2 leading-relaxed">
                  {division.shortDesc}
                </p>
              </div>

              {/* Bottom: Milestone & Interactive Explore Link */}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between relative z-10 text-[11px] font-mono">
                <span className="text-white/60 truncate max-w-[190px]">
                  {division.flagshipCode}
                </span>
                <span 
                  className="font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                  style={{ color: division.accentColor }}
                >
                  Inspect Orbit &rarr;
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Functional Interactive Division Spatial Drawer / Inspector */}
      {isInspectorOpen && (
        <div className="rounded-3xl border border-white/15 bg-black/90 backdrop-blur-2xl p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden animate-fade-in">
          
          {/* Subtle Ambient Radial Glow */}
          <div 
            className="absolute -top-32 -right-32 w-96 h-96 rounded-full blur-3xl pointer-events-none opacity-20"
            style={{ backgroundColor: currentDiv.accentColor }}
          />

          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10 relative z-10">
            <div className="flex items-center gap-3">
              <div 
                className="w-11 h-11 rounded-2xl flex items-center justify-center border"
                style={{
                  backgroundColor: `${currentDiv.accentColor}20`,
                  borderColor: `${currentDiv.accentColor}60`
                }}
              >
                <currentDiv.icon className="w-6 h-6" style={{ color: currentDiv.accentColor }} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-anton text-2xl text-white uppercase tracking-wider">
                    {currentDiv.name}
                  </h3>
                  <span 
                    className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border"
                    style={{
                      backgroundColor: `${currentDiv.accentColor}20`,
                      borderColor: `${currentDiv.accentColor}50`,
                      color: currentDiv.accentColor
                    }}
                  >
                    ORBITAL DOSSIER
                  </span>
                </div>
                <p className="text-xs text-white/60 font-sans mt-0.5">
                  {currentDiv.tagline}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => { soundEngine.playClick(); onNavigateSection('projects'); }}
                className="px-4 py-1.5 rounded-full border border-white/20 hover:border-white/40 text-xs font-mono text-white/80 hover:text-white transition-all cursor-pointer flex items-center gap-1.5"
              >
                <span>View Full CAD BOM</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsInspectorOpen(false)}
                className="p-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-all cursor-pointer"
                title="Collapse Inspector"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Two-Column Grid: Authentic Imagery + Data-Driven Metrics */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
            
            {/* Left 5 Cols: Authentic Project Imagery & Flagship Showcase */}
            <div className="lg:col-span-5 space-y-3">
              <div className="rounded-2xl overflow-hidden border border-white/10 bg-black aspect-video relative group">
                <img 
                  src={currentDiv.heroImage} 
                  alt={currentDiv.name} 
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = currentDiv.fallbackImage;
                  }}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-left">
                  <span className="text-[10px] font-mono font-bold text-amber-400 block mb-0.5">
                    FLAGSHIP UNDERTAKING
                  </span>
                  <div className="text-sm font-bold text-white font-sans truncate">
                    {currentDiv.flagship}
                  </div>
                </div>
              </div>

              {/* Gateway & Leadership pill */}
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-white/50">Engineering Gateway:</span>
                  <span className="text-emerald-400 font-bold">{currentDiv.status}</span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-white/50">Technical Lead:</span>
                  <span className="text-white/90 font-bold">{currentDiv.leadResearcher}</span>
                </div>
              </div>
            </div>

            {/* Right 7 Cols: Real Specifications & Current Activities */}
            <div className="lg:col-span-7 space-y-4 text-left">
              
              {/* Technical Specifications Matrix */}
              <div>
                <h4 className="text-[11px] font-mono uppercase tracking-widest text-white/50 font-bold mb-2">
                  VERIFIED HARDWARE SPECIFICATIONS
                </h4>
                <div className="grid grid-cols-2 gap-2.5">
                  {currentDiv.specs.map(spec => (
                    <div key={spec.label} className="p-3 rounded-xl bg-white/5 border border-white/5 font-mono">
                      <div className="text-[10px] text-white/50">{spec.label}</div>
                      <div className="text-xs font-bold text-white mt-0.5">{spec.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Current Active Milestone */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-amber-400 font-bold flex items-center gap-1.5">
                    <Rocket className="w-3.5 h-3.5" />
                    <span>NEXT DIVISION MILESTONE</span>
                  </span>
                  <span className="text-white/50 text-[10px]">{currentDiv.targetCompetition}</span>
                </div>
                <div className="text-sm font-bold text-white font-sans">
                  {currentDiv.upcomingMilestone}
                </div>
                <p className="text-xs text-white/60 font-sans leading-relaxed">
                  Scheduled for trial bench validation with faculty advisor sign-off. Cross-checked against Chapter III safety governance.
                </p>
              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
};
