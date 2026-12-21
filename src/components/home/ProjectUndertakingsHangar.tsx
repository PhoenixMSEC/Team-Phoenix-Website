import React, { useState, useMemo } from 'react';
import {
  ArrowUpRight,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

interface ProjectUndertakingsHangarProps {
  onNavigate: (path: string) => void;
}

type ProjectId = 'perching-uav' | 'agriflex' | 'vistaar-agv' | 'nidar-challenge';

export const ProjectUndertakingsHangar: React.FC<ProjectUndertakingsHangarProps> = ({ onNavigate }) => {
  const [activeProjectId, setActiveProjectId] = useState<ProjectId>('perching-uav');

  const projects = useMemo(() => [
    {
      id: 'perching-uav' as ProjectId,
      code: '01 · AERIAL ROBOTICS',
      badgeTitle: 'Perching UAV System',
      title: 'Autonomous Perching UAV System',
      tagline: 'Transmission Line Inspection & Opportunistic Induction Recharging',
      authors: 'Akhilesh V S · Kaliyappan K · Madhivanan K R',
      institution: 'Mepco Schlenk Engineering College',
      thumbnail: '/assets/images/projects/perching_1.png',
      thumbLightBg: true,
      showcaseImage: '/assets/images/projects/perching_1.png',
      showcaseAlt: 'Autonomous Perching Quadcopter CAD Assembly with MG996R Compliant Gripper',
      showcaseFit: 'contain' as const,
      tag: 'Prototype & Sim Active',
      themeColor: '#38bdf8',
      desc: 'An autonomous quadcopter integrating a GEPRC MARK5 PETG additively manufactured frame, SpeedyBee F405 V4 flight controller with a 55A ESC stack, and an MG996R high-torque servo-driven compliant gripper. By latching securely onto overhead transmission line conductors, the UAV eliminates continuous hovering power draw during line monitoring while harvesting magnetic induction energy, validated in ROS 2, Gazebo, and QGroundControl.',
      specs: [
        { label: 'AIRFRAME', value: 'GEPRC MARK5 / PETG' },
        { label: 'FLIGHT STACK', value: 'SpeedyBee F405 V4 + 55A' },
        { label: 'ACTUATION & SIM', value: 'MG996R · ROS 2 / Gazebo' }
      ],
      path: '/projects'
    },
    {
      id: 'agriflex' as ProjectId,
      code: '02 · BIO-MECHATRONICS',
      badgeTitle: 'AgriFlex Pneumatic Exosuit',
      title: 'AgriFlex: Bio-Inspired Exosuit',
      tagline: 'Soft Upper-Body McKibben Actuator Assist for Agricultural Ergonomics',
      authors: 'Purushothaman V · Jayavelan S · Akhilesh V S · Arangamal Sriram V',
      institution: 'Mentored by Dr. Manoj Kumar P',
      thumbnail: '/assets/images/projects/agriflex-showcase.png',
      thumbLightBg: true,
      showcaseImage: '/assets/images/projects/agriflex-showcase.png',
      showcaseAlt: 'AgriFlex Soft Upper-Body Pneumatic Exosuit with McKibben Actuators',
      showcaseFit: 'contain' as const,
      tag: 'MuJoCo Validated',
      themeColor: '#10b981',
      desc: 'An upper-body soft robotic pneumatic exosuit engineered to reduce chronic shoulder, elbow, and lumbar musculoskeletal strain during repetitive agricultural harvesting, digging, and manual lifting. Pairing compliant McKibben pneumatic artificial muscles (PAMs) with a Raspberry Pi 4, IMU sensor fusion, and Random Forest load classification, the exosuit achieves over 35% muscular torque relief in MuJoCo biomechanical validation.',
      specs: [
        { label: 'ACTUATION', value: 'McKibben Soft PAMs' },
        { label: 'SIMULATION', value: 'MuJoCo (>35% Relief)' },
        { label: 'COMPUTE & ML', value: 'RPi 4 · IMU · Random Forest' }
      ],
      path: '/projects'
    },
    {
      id: 'vistaar-agv' as ProjectId,
      code: '03 · GROUND ROBOTICS',
      badgeTitle: 'VISTAAR & SYNTRA AGV',
      title: 'VISTAAR & SYNTRA Autonomous AGV',
      tagline: 'Modular Terrain-Adaptive Spaceframe & Decentralized Fleet Architecture',
      authors: 'Akhilesh V S (23BME057) · Kishore B · Sri Ram S R',
      institution: 'Mentored by Dr. B. Dhinesh, ME., Ph.D., PDF.',
      thumbnail: '/assets/images/projects/vistaar-agv-showcase.png',
      thumbLightBg: true,
      showcaseImage: '/assets/images/projects/vistaar-agv-showcase.png',
      showcaseAlt: 'VISTAAR Modular Autonomous Ground Vehicle 3D CAD Model',
      showcaseFit: 'contain' as const,
      tag: 'Drivetrain Validated',
      themeColor: '#f59e0b',
      desc: 'A layered ground robotics architecture uniting VISTAAR—a modular chassis built from welded mild-steel square spaceframe tubing, EN8 steel drive shafts, 12-tooth sprockets, 6201-2RS bearings, an ATmega 2560 controller, and a 24V 20Ah LiFePO4 battery pack—with SYNTRA for decentralized fleet path planning, experimentally achieving 69.62 N dynamic tractive force and a 0.56 m rated stopping distance.',
      specs: [
        { label: 'DRIVETRAIN', value: 'EN8 Shaft · 12T Sprocket' },
        { label: 'DYNAMICS', value: '69.62 N · 0.56 m Stop' },
        { label: 'POWER & MCU', value: '24V LiFePO4 · ATmega 2560' }
      ],
      path: '/projects'
    },
    {
      id: 'nidar-challenge' as ProjectId,
      code: '04 · UAV CHALLENGE',
      badgeTitle: 'Project NIDAR',
      title: 'Project NIDAR: Autonomous UAV Mission',
      tagline: 'National Innovation Challenge for Drone Application and Research',
      authors: 'Team Phoenix Multi-Disciplinary Guild · Aeris & Ignis Cells',
      institution: 'Mepco Schlenk Engineering College',
      thumbnail: '/assets/images/undertakings/nidar.png',
      thumbLightBg: true,
      showcaseImage: '/assets/images/projects/nidar-showcase.jpg',
      showcaseAlt: 'Autonomous Carbon-Fiber Multi-Rotor UAV for NIDAR Competition Missions',
      showcaseFit: 'cover' as const,
      tag: 'Competition R&D',
      themeColor: '#a855f7',
      desc: 'Team Phoenix’s national aerial robotics entry for the National Innovation Challenge for Drone Application and Research (NIDAR). Built on a woven carbon-fiber multi-rotor airframe with PX4 mission autonomy, stabilized optical imaging, and real-time ground telemetry links, the system executes automated waypoint surveying, obstacle avoidance, and target identification across dynamic outdoor competition arenas.',
      specs: [
        { label: 'COMPETITION', value: 'NIDAR National Challenge' },
        { label: 'AUTONOMY', value: 'PX4 Waypoint & Vision' },
        { label: 'AIRFRAME', value: 'Carbon-Fiber Multi-Rotor' }
      ],
      path: '/projects'
    }
  ], []);

  const activeProject = useMemo(() => {
    return projects.find(p => p.id === activeProjectId) || projects[0];
  }, [projects, activeProjectId]);

  return (
    <div className="relative w-full h-auto lg:h-full max-w-7xl xl:max-w-[1480px] mx-auto flex flex-col justify-between select-none font-mono text-white py-1">

      {/* =========================================================================
          TOP UNIFIED HEADER BAR (CLEAN TITLE ALONE — MATCHING STEP 02 & STEP 03)
          ========================================================================= */}
      <div className="flex items-end justify-between gap-3 pb-2.5 border-b border-white/10 mb-3 relative z-20 shrink-0">
        <h2 className="font-['Space_Grotesk'] text-3xl sm:text-4xl font-bold text-white tracking-tight leading-none text-left">
          Project{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400">
            Undertakings.
          </span>
        </h2>
      </div>

      {/* =========================================================================
          2-ZONE MASTER GRID (STRETCHES TO UTILIZE FULL VERTICAL STAGE CLEANLY)
          ========================================================================= */}
      <div className="relative z-20 w-full flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

        {/* =========================================================================
            LEFT 5 COLS: 4-PROJECT TACTICAL SELECTOR STACK
            ========================================================================= */}
        <div className="lg:col-span-5 lg:h-full lg:min-h-[480px] flex flex-col gap-2.5 sm:gap-3 pointer-events-auto">
          {projects.map((proj) => {
            const isActive = activeProjectId === proj.id;
            return (
              <div
                key={proj.id}
                onClick={() => {
                  soundEngine.playClick();
                  setActiveProjectId(proj.id);
                }}
                className={`relative flex-1 min-h-0 rounded-2xl border p-3.5 sm:p-4 transition-all duration-300 cursor-pointer text-left flex items-center justify-between group overflow-hidden ${
                  isActive
                    ? 'border-amber-500/80 bg-[#080a10]/95 shadow-[0_0_24px_rgba(245,158,11,0.22)] ring-1 ring-amber-500/40'
                    : 'border-white/15 bg-[#080a10]/70 hover:border-white/30 hover:bg-[#080a10]/90'
                }`}
              >
                {/* Active Left Indicator Accent */}
                {isActive && (
                  <div
                    className="absolute left-0 top-0 bottom-0 w-1.5 transition-all"
                    style={{ backgroundColor: proj.themeColor }}
                  />
                )}

                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`w-16 h-14 rounded-xl overflow-hidden flex items-center justify-center shrink-0 border transition-all ${
                      isActive ? 'border-amber-500/80 shadow-md' : 'border-white/15'
                    } ${proj.thumbLightBg ? 'bg-[#eef2f6] p-1.5' : 'bg-black'}`}
                  >
                    <img
                      src={proj.thumbnail}
                      alt={proj.badgeTitle}
                      className={`w-full h-full ${proj.thumbLightBg ? 'object-contain' : 'object-cover'} group-hover:scale-105 transition-transform duration-500`}
                    />
                  </div>

                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[9.5px] font-mono font-bold uppercase tracking-wider" style={{ color: proj.themeColor }}>
                        {proj.code}
                      </span>
                    </div>

                    <h4 className={`font-['Space_Grotesk'] text-sm sm:text-base font-bold tracking-tight truncate transition-colors ${
                      isActive ? 'text-white' : 'text-white/85 group-hover:text-white'
                    }`}>
                      {proj.badgeTitle}
                    </h4>

                    <p className="font-sans text-[11px] text-neutral-400 truncate">
                      {proj.authors}
                    </p>
                  </div>
                </div>

                <div
                  className={`p-1.5 rounded-lg border transition-all shrink-0 ml-2 ${
                    isActive
                      ? 'bg-amber-500 text-black border-amber-400'
                      : 'bg-white/5 text-white/40 border-white/10 group-hover:text-white'
                  }`}
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>

        {/* =========================================================================
            RIGHT 7 COLS: STREAMLINED PROJECT DOSSIER CARD
            Sequence: Top Bar -> Title & Authors -> Justified Prose -> Pure Image -> Specs -> Footer
            ========================================================================= */}
        <div className="lg:col-span-7 relative rounded-2xl border border-white/15 bg-[#080a10]/95 backdrop-blur-2xl shadow-2xl p-4 sm:p-5 text-left flex flex-col justify-between lg:h-full lg:min-h-[480px] gap-3 overflow-hidden pointer-events-auto">

          {/* Ambient Subtle Radial Accent */}
          <div
            className="absolute -top-16 -right-16 w-56 h-56 rounded-full blur-[90px] pointer-events-none opacity-20 transition-all duration-500"
            style={{ backgroundColor: activeProject.themeColor }}
          />

          {/* 1. TOP BAR: PROJECT CODE & VERIFIED STATUS BADGE */}
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10 relative z-10 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: activeProject.themeColor }} />
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest truncate" style={{ color: activeProject.themeColor }}>
                {activeProject.code}
              </span>
            </div>

            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[9.5px] font-mono font-semibold text-emerald-400 shrink-0">
              <ShieldCheck className="w-3 h-3" />
              <span>{activeProject.tag}</span>
            </span>
          </div>

          {/* 2. TITLE, TAGLINE & AUTHORS */}
          <div className="space-y-0.5 relative z-10 shrink-0">
            <h3 className="font-['Space_Grotesk'] text-lg sm:text-xl font-bold text-white tracking-tight leading-snug">
              {activeProject.title}
            </h3>
            <p className="font-mono text-[10px] font-medium truncate" style={{ color: activeProject.themeColor }}>
              {activeProject.tagline}
            </p>
            <p className="font-sans text-[10.5px] text-neutral-400 truncate pt-0.5">
              {activeProject.authors}
            </p>
          </div>

          {/* 3. EXPANDED JUSTIFIED OVERVIEW */}
          <p
            className="text-justify-word font-sans text-xs sm:text-[12.5px] text-neutral-300 leading-relaxed relative z-10 shrink-0"
            style={{ textAlign: 'justify', textJustify: 'inter-word', hyphens: 'none', WebkitHyphens: 'none', wordBreak: 'normal', overflowWrap: 'normal' }}
          >
            {activeProject.desc}
          </p>

          {/* 4. CLEAN DEDICATED IMAGE DIRECTLY BELOW CONTENT + ILLUSTRATIVE NOTE */}
          <div className="flex flex-col flex-1 min-h-0 gap-1 relative z-10">
            <div
              className={`relative flex-1 min-h-[155px] rounded-xl overflow-hidden border border-white/15 group ${
                activeProject.showcaseFit === 'contain' ? 'bg-white' : 'bg-black'
              }`}
            >
              <img
                src={activeProject.showcaseImage}
                alt={activeProject.showcaseAlt}
                className={`w-full h-full ${
                  activeProject.showcaseFit === 'contain'
                    ? 'object-contain'
                    : 'object-cover object-[50%_42%] group-hover:scale-105 transition-transform duration-700'
                }`}
              />
            </div>
            <p className="text-[9.5px] font-sans italic text-neutral-400/75 text-right shrink-0">
              Images are illustrative and may differ
            </p>
          </div>

          {/* 5. UNIFIED 3-COLUMN TECHNICAL SPECS STRIP */}
          <div className="grid grid-cols-3 divide-x divide-white/10 rounded-xl border border-white/10 bg-white/[0.025] relative z-10 overflow-hidden shrink-0">
            {activeProject.specs.map((spec, sIdx) => (
              <div key={sIdx} className="px-3 py-2 text-left">
                <span className="text-[8px] font-mono text-neutral-500 uppercase tracking-wider block">
                  {spec.label}
                </span>
                <span className="text-[11px] font-['Space_Grotesk'] font-semibold text-white block truncate mt-0.5">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>

          {/* 6. ACTION FOOTER */}
          <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2 text-[10px] font-mono relative z-10 shrink-0">
            <span className="text-[9.5px] font-sans text-neutral-400 truncate">
              {activeProject.institution}
            </span>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onNavigate(activeProject.path);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-amber-500/40 bg-amber-500/15 hover:bg-amber-500 hover:text-black text-amber-300 font-mono text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer shrink-0"
            >
              <span>Explore More</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>

      {/* =========================================================================
          BOTTOM CENTERED PROJECTS ACTION (MATCHES STEP 02 & STEP 03 BASELINE)
          ========================================================================= */}
      <div className="flex items-center justify-center pt-2.5 pb-0.5 mt-3 border-t border-white/10 z-20 pointer-events-auto shrink-0">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onNavigate('/projects');
          }}
          className="px-5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(245,158,11,0.28)] flex items-center gap-2 cursor-pointer group"
        >
          <span>Explore All Projects</span>
          <ArrowUpRight className="w-4 h-4 text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>

    </div>
  );
};
