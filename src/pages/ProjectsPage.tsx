import React, { useState, useMemo, Component, ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, Download, Play, Search, ShieldCheck, X } from 'lucide-react';
import { PROJECTS_DATA } from '../data/projects';
import { Project } from '../types';
import { soundEngine } from '../utils/soundEngine';
import { BajaSimulator } from '../components/simulators/BajaSimulator';
import { DroneFlightSimulator } from '../components/simulators/DroneFlightSimulator';

interface ProjectsPageProps {
  onNavigate: (path: string) => void;
  onOpenProspectus: (projectName?: string) => void;
  initialView?: 'builds' | 'arenas';
}

interface TrialBoundaryProps {
  arenaName: string;
  onClose: () => void;
  children: ReactNode;
}

class TrialErrorBoundary extends Component<TrialBoundaryProps, { hasError: boolean }> {
  constructor(props: TrialBoundaryProps) {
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
            The {this.props.arenaName} interactive 3D simulator requires WebGL hardware acceleration in your browser.
          </p>
          <button
            type="button"
            onClick={this.props.onClose}
            className="rounded-full bg-amber-500 hover:bg-amber-400 text-black font-mono text-[10.5px] font-bold uppercase tracking-wider px-4 py-1.5 cursor-pointer"
          >
            Close Trial Viewport
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const WHITE_STUDIO_IMAGE_IDS = new Set([
  'autonomous-ground-vehicle',
  'fpv-perching-mechanism',
  'formula-bharat-prototype',
  'aeris-uav-surveillance',
  'ignis-power-platform',
  'bio-pneumatic-actuator',
  'bio-wearable-exosuit'
]);

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  onNavigate,
  onOpenProspectus,
  initialView = 'builds'
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [competitionIndex, setCompetitionIndex] = useState<number>(initialView === 'arenas' ? 0 : 0);
  const [activeProjectModal, setActiveProjectModal] = useState<Project | null>(null);
  const [activeTrial, setActiveTrial] = useState<'none' | 'baja' | 'nidar'>('none');

  const categories = useMemo(() => [
    { id: 'all', label: 'All Builds', count: PROJECTS_DATA.length },
    {
      id: 'mobility',
      label: 'Ground Mobility',
      count: PROJECTS_DATA.filter((p) => p.category === 'mobility').length
    },
    {
      id: 'aerial',
      label: 'Aerial Systems',
      count: PROJECTS_DATA.filter((p) => p.category === 'aerial').length
    },
    {
      id: 'robotics_embedded',
      label: 'Robotics & Embedded',
      count: PROJECTS_DATA.filter((p) => p.category === 'robotics_embedded').length
    },
    {
      id: 'bio_research',
      label: 'Bio-Inspired R&D',
      count: PROJECTS_DATA.filter((p) => p.category === 'bio_research').length
    }
  ], []);

  const COMPETITION_ARENAS = useMemo(() => [
    {
      id: 'baja-2027',
      shortLabel: 'BAJA SAEINDIA',
      trialKey: 'baja' as const,
      division: 'Phoenix Velocis · Chapter No. 2005-TN',
      name: 'BAJA SAEINDIA 2027 All-Terrain Challenge',
      desc: 'Designing and racing a rugged single-seat off-road ATV built on tubular roll-cage safety, independent double-wishbone suspension, CVT packaging, and dynamic braking endurance.',
      image: '/assets/images/patrons/saeindia-showcase.jpg',
      imageAlt: 'BAJA SAEINDIA All-Terrain Vehicle Competition Grid',
      imagePos: 'object-[50%_68%]',
      specs: [
        { label: 'ORGANIZER', value: 'SAEINDIA Committee' },
        { label: 'CHASSIS', value: 'Tubular Roll-Cage' },
        { label: 'FOCUS', value: 'Dynamic Endurance' }
      ]
    },
    {
      id: 'nidar-2027',
      shortLabel: 'NIDAR UAV',
      trialKey: 'nidar' as const,
      division: 'Phoenix Aeris & Ignis Guild',
      name: 'NIDAR National UAV Innovation Challenge',
      desc: 'Engineering an autonomous carbon-fiber multi-rotor aircraft integrating PX4 mission autonomy, onboard visual perception, stabilized optical payloads, and field telemetry.',
      image: '/assets/images/projects/nidar-showcase.jpg',
      imageAlt: 'Autonomous Multi-Rotor UAV for NIDAR Competition Missions',
      imagePos: 'object-[50%_42%]',
      specs: [
        { label: 'ARENA', value: 'NIDAR National' },
        { label: 'AUTONOMY', value: 'PX4 & Vision' },
        { label: 'AIRFRAME', value: 'Carbon Multi-Rotor' }
      ]
    }
  ], []);

  const currentArena = COMPETITION_ARENAS[competitionIndex] || COMPETITION_ARENAS[0];

  const filteredProjects = useMemo(() => {
    return PROJECTS_DATA.filter((p) => {
      const catMatch = selectedCategory === 'all' || p.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      if (!q) return catMatch;
      return (
        catMatch &&
        (p.title.toLowerCase().includes(q) ||
          p.domain.toLowerCase().includes(q) ||
          p.divisionName.toLowerCase().includes(q) ||
          p.shortSummary.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  const handleDownloadAbstract = (project: Project) => {
    soundEngine.playClick();
    const abstractText = `================================================================================
TEAM PHOENIX - OFFICIAL TECHNICAL PROJECT ABSTRACT
Mepco Schlenk Engineering College (Autonomous), Sivakasi
Operating under the SAEINDIA Collegiate Club (Chapter No. 2005-TN)
================================================================================

PROJECT IDENTIFIER: ${project.id.toUpperCase()}
TITLE: ${project.title}
DIVISION: ${project.divisionName}
DOMAIN: ${project.domain}
STATUS: ${project.status}

--------------------------------------------------------------------------------
1. PROJECT OVERVIEW & OBJECTIVE
--------------------------------------------------------------------------------
${project.objective}

Summary:
${project.shortSummary}

--------------------------------------------------------------------------------
2. TECHNICAL ARCHITECTURE & METHODOLOGY
--------------------------------------------------------------------------------
${project.technicalApproach.map((item, idx) => `[Stage 0${idx + 1}] ${item}`).join('\n')}

--------------------------------------------------------------------------------
3. SUBSYSTEM HARDWARE & BILL OF MATERIALS (BOM)
--------------------------------------------------------------------------------
${project.keyComponents.map((comp) => `- ${comp}`).join('\n')}

--------------------------------------------------------------------------------
4. INSTITUTIONAL COORDINATION
--------------------------------------------------------------------------------
Department of Mechanical Engineering,
Mepco Schlenk Engineering College (Autonomous), Sivakasi - 626005
Contact: teamphoenix@mepcoeng.ac.in
================================================================================
`;

    const blob = new Blob([abstractText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Phoenix-Abstract-${project.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadCompetitionDossier = (compName: string, summary: string) => {
    soundEngine.playClick();
    const dossierText = `================================================================================
TEAM PHOENIX - OFFICIAL COMPETITION DOSSIER
Mepco Schlenk Engineering College (Autonomous), Sivakasi
SAEINDIA Collegiate Chapter No. 2005-TN
================================================================================

COMPETITION: ${compName}

OVERVIEW:
${summary}

INSTITUTIONAL CONTACT:
Department of Mechanical Engineering,
Mepco Schlenk Engineering College (Autonomous), Sivakasi - 626005
Email: teamphoenix@mepcoeng.ac.in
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
    <div className="min-h-screen bg-[#050609] text-white selection:bg-amber-500 selection:text-black text-left font-sans relative overflow-x-hidden">

      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.07),transparent_45%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:48px_48px]" />
      </div>

      {/* =========================================================================
          TOP ASYMMETRIC HEADER: HARDWARE PORTFOLIO (LEFT) + COMPETITION PARTICIPATION (RIGHT)
          ========================================================================= */}
      <section className="relative z-10 pt-28 sm:pt-32 pb-12 px-6 sm:px-10 max-w-7xl xl:max-w-[1480px] mx-auto border-b border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">

          {/* Left 6 Cols: Expanded Portfolio Intro + Filter & Search Controls */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-amber-400 font-bold">
                APPLIED HARDWARE REPOSITORY &amp; NATIONAL COMPETITIONS
              </p>

              <h1 className="font-['Space_Grotesk'] text-5xl sm:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.03] text-white">
                Projects &amp;{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400">
                  Arenas.
                </span>
              </h1>

              <p
                className="text-justify-word font-sans text-sm sm:text-[15px] text-neutral-300 leading-relaxed max-w-xl"
                style={{ textAlign: 'justify', textJustify: 'inter-word', hyphens: 'none', WebkitHyphens: 'none' }}
              >
                Unified portfolio of Team Phoenix’s active research prototypes, multi-disciplinary robotics hardware, and 2027 national competition campaigns across BAJA SAEINDIA and NIDAR. Engineered collaboratively across Mechanical, ECE, EEE, and CSE departments at Mepco Schlenk Engineering College under SAEINDIA Collegiate Chapter No. 2005-TN, each platform connects CAD modeling, physics simulation, and physical fabrication toward field readiness.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div className="relative max-w-md">
                <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter builds by subsystem, division, or name..."
                  className="w-full rounded-full border border-white/15 bg-white/[0.03] pl-10 pr-4 py-2 text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:border-amber-500/70 transition-colors"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {categories.map((cat) => {
                  const isActive = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setSelectedCategory(cat.id);
                      }}
                      className={`px-3.5 py-1.5 rounded-full font-mono text-[10.5px] font-bold uppercase tracking-wider transition-all cursor-pointer focus:outline-none ${
                        isActive
                          ? 'bg-amber-500 text-black'
                          : 'border border-white/15 bg-white/[0.02] text-neutral-400 hover:border-white/35 hover:text-white'
                      }`}
                    >
                      {cat.label} ({cat.count})
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 6 Cols: Dedicated Competition Participation Box (No Duplication Below) */}
          <div className="lg:col-span-6 rounded-2xl border border-amber-500/35 bg-[#080a10]/95 p-5 flex flex-col justify-between gap-4 shadow-2xl">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-amber-400">
                COMPETITION PARTICIPATION &middot; {currentArena.division}
              </span>
              <div className="flex items-center gap-1">
                {COMPETITION_ARENAS.map((arena, idx) => (
                  <button
                    key={arena.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setCompetitionIndex(idx);
                    }}
                    className={`px-2.5 py-0.5 rounded-full font-mono text-[9.5px] font-bold uppercase transition-all cursor-pointer focus:outline-none ${
                      competitionIndex === idx
                        ? 'bg-amber-500 text-black'
                        : 'bg-white/5 text-neutral-400 hover:text-white'
                    }`}
                  >
                    {arena.shortLabel}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <h2 className="font-['Space_Grotesk'] text-lg sm:text-xl font-bold text-white tracking-tight">
                {currentArena.name}
              </h2>
              <p
                className="text-justify-word font-sans text-xs text-neutral-300 leading-relaxed"
                style={{ textAlign: 'justify', textJustify: 'inter-word', hyphens: 'none', WebkitHyphens: 'none' }}
              >
                {currentArena.desc}
              </p>
            </div>

            <div className="space-y-1">
              <div className="relative aspect-[16/8.2] rounded-xl overflow-hidden border border-white/15 bg-black">
                <img
                  src={currentArena.image}
                  alt={currentArena.imageAlt}
                  className={`w-full h-full object-cover ${currentArena.imagePos}`}
                />
              </div>
              <p className="text-[9.5px] font-sans italic text-neutral-500 text-right">
                Images are illustrative and may differ
              </p>
            </div>

            <div className="grid grid-cols-3 divide-x divide-white/10 rounded-xl border border-white/10 bg-white/[0.02] overflow-hidden">
              {currentArena.specs.map((sp) => (
                <div key={sp.label} className="px-3 py-2 text-left">
                  <span className="text-[8px] font-mono text-neutral-500 uppercase block">{sp.label}</span>
                  <span className="text-[11px] font-['Space_Grotesk'] font-semibold text-white block truncate mt-0.5">{sp.value}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-white/10 font-mono text-[10px]">
              <button
                type="button"
                onClick={() => handleDownloadCompetitionDossier(currentArena.name, currentArena.desc)}
                className="inline-flex items-center gap-1.5 text-amber-400 hover:text-white font-bold uppercase tracking-wider cursor-pointer focus:outline-none"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Dossier</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setActiveTrial(currentArena.trialKey);
                }}
                className="inline-flex items-center gap-1.5 text-white/85 hover:text-amber-400 font-bold uppercase tracking-wider cursor-pointer focus:outline-none"
              >
                <Play className="w-3 h-3 text-amber-400" />
                <span>Launch Simulator</span>
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          COMPLETE HARDWARE PORTFOLIO REPOSITORY (BELOW — NO REPETITION WITH TOP)
          ========================================================================= */}
      <section className="relative z-10 py-14 sm:py-16 px-6 sm:px-10 max-w-7xl xl:max-w-[1480px] mx-auto space-y-8">
        <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/10">
          <h2 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-bold text-white tracking-tight leading-none">
            Complete Build{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400">
              Index.
            </span>
          </h2>
          <span className="font-mono text-[10.5px] text-neutral-400 uppercase tracking-widest">
            Showing <strong className="text-amber-400">{filteredProjects.length}</strong> Portfolio Builds
          </span>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-white/15 bg-[#080a10] p-12 text-center space-y-3">
            <p className="font-['Space_Grotesk'] text-lg font-bold text-white">
              No projects match &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="rounded-full bg-amber-500 text-black font-mono text-xs font-bold uppercase px-5 py-2 cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredProjects.map((project) => {
              const isLightStudio = WHITE_STUDIO_IMAGE_IDS.has(project.id);
              return (
                <article
                  key={project.id}
                  className="rounded-2xl border border-white/15 bg-[#080a10]/95 hover:border-amber-500/45 p-6 flex flex-col justify-between gap-5 transition-all duration-300 shadow-2xl group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3 pb-2.5 border-b border-white/10">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
                        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-amber-400 truncate">
                          {project.divisionName}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[9.5px] font-mono font-semibold text-emerald-400 shrink-0">
                        <ShieldCheck className="w-3 h-3" />
                        <span>{project.status}</span>
                      </span>
                    </div>

                    <div className="space-y-1">
                      <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider block truncate">
                        {project.domain}
                      </span>
                      <h3 className="font-['Space_Grotesk'] text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:text-amber-400 transition-colors leading-snug">
                        {project.title}
                      </h3>
                    </div>

                    <div className="space-y-1">
                      <div
                        className={`relative aspect-[16/9] rounded-xl overflow-hidden border border-white/15 ${
                          isLightStudio ? 'bg-white p-3' : 'bg-black'
                        }`}
                      >
                        <img
                          src={project.image}
                          alt={project.title}
                          className={`w-full h-full ${
                            isLightStudio
                              ? 'object-contain'
                              : 'object-cover object-[50%_42%] group-hover:scale-105 transition-transform duration-700'
                          }`}
                        />
                      </div>
                      <p className="text-[9.5px] font-sans italic text-neutral-500 text-right">
                        Images are illustrative and may differ
                      </p>
                    </div>

                    <p
                      className="text-justify-word font-sans text-xs sm:text-[13.5px] text-neutral-300 leading-relaxed"
                      style={{ textAlign: 'justify', textJustify: 'inter-word', hyphens: 'none', WebkitHyphens: 'none' }}
                    >
                      {project.shortSummary}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-white/10 rounded-xl border border-white/10 bg-white/[0.02] overflow-hidden">
                      {project.keyComponents.slice(0, 2).map((comp, idx) => (
                        <div key={idx} className="px-3.5 py-2.5 text-left">
                          <span className="text-[8.5px] font-mono text-neutral-500 uppercase tracking-wider block">
                            SUBSYSTEM 0{idx + 1}
                          </span>
                          <span className="text-xs font-['Space_Grotesk'] font-semibold text-white block truncate mt-0.5">
                            {comp}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handleDownloadAbstract(project)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500 hover:text-black text-amber-300 font-mono text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer focus:outline-none"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Abstract</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setActiveProjectModal(project);
                      }}
                      className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-white/80 hover:text-amber-400 transition-colors cursor-pointer focus:outline-none"
                    >
                      <span>Full Specifications</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-amber-400" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Closing Cross-Navigation */}
        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="font-mono text-[10px] text-amber-400 uppercase tracking-widest font-bold block">
              MEET THE BUILDERS &amp; COUNCIL
            </span>
            <h3 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-bold text-white">
              Meet The Crew Behind Team Phoenix
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onNavigate('/crew');
              }}
              className="rounded-full bg-amber-500 hover:bg-amber-400 text-black font-mono text-xs font-bold uppercase tracking-widest px-5 py-2.5 transition-all flex items-center gap-2 cursor-pointer focus:outline-none"
            >
              <span>The Crew</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onNavigate('/divisions');
              }}
              className="rounded-full border border-white/20 bg-black/50 hover:border-amber-500 hover:bg-amber-500/10 text-white font-mono text-xs font-bold uppercase tracking-widest px-5 py-2.5 transition-all flex items-center gap-2 cursor-pointer focus:outline-none"
            >
              <span>Explore Divisions</span>
              <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          ARENA SIMULATOR MODAL (LAUNCHED CLEANLY FROM COMPETITION PARTICIPATION BOX)
          ========================================================================= */}
      {activeTrial !== 'none' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fade-in">
          <div className="relative w-full max-w-4xl bg-[#080a10] border border-white/20 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-white/10 bg-black/50 flex items-center justify-between font-mono">
              <span className="text-xs font-bold uppercase text-amber-400 tracking-wider">
                {activeTrial === 'baja' ? 'BAJA SAEINDIA 2027 Simulator' : 'NIDAR Autonomous UAV Simulator'}
              </span>
              <button
                type="button"
                onClick={() => setActiveTrial('none')}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-amber-500 hover:text-black text-white/70 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4">
              <TrialErrorBoundary
                key={activeTrial}
                arenaName={activeTrial === 'baja' ? 'BAJA SAEINDIA' : 'NIDAR UAV'}
                onClose={() => setActiveTrial('none')}
              >
                {activeTrial === 'baja' ? <BajaSimulator /> : <DroneFlightSimulator />}
              </TrialErrorBoundary>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          DETAILED TECHNICAL SPECIFICATION MODAL
          ========================================================================= */}
      {activeProjectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fade-in">
          <div className="relative w-full max-w-3xl bg-[#080a10] border border-white/20 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 border-b border-white/10 bg-black/50 flex items-center justify-between font-mono">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="text-xs font-bold uppercase text-amber-400 tracking-wider">
                  {activeProjectModal.divisionName} &middot; SPECIFICATION DOSSIER
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setActiveProjectModal(null);
                }}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-amber-500 hover:text-black text-white/70 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6 text-left">
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-widest block">
                  {activeProjectModal.domain}
                </span>
                <h3 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {activeProjectModal.title}
                </h3>
                <p
                  className="text-justify-word font-sans text-xs sm:text-sm text-neutral-300 leading-relaxed"
                  style={{ textAlign: 'justify', textJustify: 'inter-word', hyphens: 'none', WebkitHyphens: 'none' }}
                >
                  {activeProjectModal.objective}
                </p>
              </div>

              <div className="p-4 rounded-xl border border-white/10 bg-white/[0.02] space-y-3">
                <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider block">
                  Engineering Methodology
                </span>
                <div className="space-y-2 font-sans text-xs text-neutral-300">
                  {activeProjectModal.technicalApproach.map((step, sIdx) => (
                    <div key={sIdx} className="flex items-start gap-2.5">
                      <span className="text-amber-400 font-mono font-bold">0{sIdx + 1}.</span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest block font-bold">
                  Hardware Subsystems &amp; Components
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeProjectModal.keyComponents.map((comp, cIdx) => (
                    <div key={cIdx} className="p-2.5 rounded-lg border border-white/10 bg-white/[0.02] flex items-center gap-2 text-xs font-sans text-neutral-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                      <span className="truncate">{comp}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => handleDownloadAbstract(activeProjectModal)}
                  className="px-5 py-2 rounded-full bg-amber-500 hover:bg-amber-400 text-black font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Full Abstract</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveProjectModal(null);
                  }}
                  className="px-4 py-2 rounded-full border border-white/20 text-white/80 hover:text-white font-mono text-xs uppercase cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
