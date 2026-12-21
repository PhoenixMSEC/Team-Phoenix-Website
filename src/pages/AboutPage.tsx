import React, { useState, useMemo } from 'react';
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

interface AboutPageProps {
  onNavigate: (path: string) => void;
  onOpenProspectus: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenProspectus }) => {
  const [activeEraIndex, setActiveEraIndex] = useState<number>(3);

  const TIMELINE_ERAS = useMemo(() => [
    {
      year: '1984',
      era: 'FOUNDATION ERA',
      title: 'Mepco Schlenk Engineering College Established',
      subtitle: 'Founded Oct 17, 1984 · Sivakasi, Tamil Nadu · Anna University Affiliated',
      description: 'Founded under Mepco Schlenk Charities, the institution established premier engineering departments, machine shops, and academic research laboratories—building the autonomous technical foundation that anchors student engineering initiatives today.',
      image: '/assets/images/mepco-main-building-front.jpg',
      imageAlt: 'Mepco Schlenk Engineering College Main Campus',
      stats: [
        { label: 'FOUNDED', value: 'Oct 17, 1984' },
        { label: 'STATUS', value: 'UGC Autonomous' },
        { label: 'GRADE', value: 'NAAC "A" & NBA Tier-I' }
      ]
    },
    {
      year: '2005',
      era: 'CHARTER ERA',
      title: 'SAEINDIA Collegiate Chapter No. 2005-TN',
      subtitle: 'Chartered Jan 30, 2005 · Department of Mechanical Engineering',
      description: 'Chartered officially on 30 January 2005 with SAEINDIA Southern Section (SAEISS, Chennai), the chapter bridged classroom engineering sciences directly with industry mobility rulebooks, scrutineering standards, and national student competitions.',
      image: '/assets/images/mepco-mechanical-dept.jpg',
      imageAlt: 'Mechanical Engineering Department Block at Mepco',
      stats: [
        { label: 'CHARTERED', value: '30 Jan 2005' },
        { label: 'CHAPTER ID', value: 'No. 2005-TN' },
        { label: 'SECTION', value: 'SAEISS Chennai' }
      ]
    },
    {
      year: '2005–2020',
      era: 'COMPETITIVE LEGACY',
      title: '15 Seasons & 60+ National Engineering Awards',
      subtitle: 'Sustained National Competition Excellence Across India',
      description: 'Over fifteen continuous competition seasons from 2005 to 2020, Mepco SAEINDIA collegiate entries designed, fabricated, and raced custom off-road vehicles and aerial platforms—collecting more than 60 national awards and podium commendations.',
      image: '/assets/images/patrons/saeindia-showcase.jpg',
      imageAlt: 'BAJA SAEINDIA Off-Road Competition Arena',
      imagePos: 'object-[50%_68%]',
      stats: [
        { label: 'PODIUMS', value: '60+ National Awards' },
        { label: 'TENURE', value: '2005 – 2020' },
        { label: 'DISCIPLINE', value: 'SAE Scrutiny' }
      ]
    },
    {
      year: '2026',
      era: 'UNIFIED REBIRTH',
      title: 'Team Phoenix Multidisciplinary Guild',
      subtitle: '50+ Engineers · Mechanical, ECE, EEE & CSE · Three Technical Verticals',
      description: 'Guided by Senior Staff Advisor Dr. J. Thanikachalam and Student Chairperson Akhilesh V S, departmental initiatives consolidated into Team Phoenix: uniting over 50 student engineers across three dedicated verticals—Aeris, Velocis, and Ignis.',
      image: '/assets/images/team-fistbump.jpg',
      imageAlt: 'Team Phoenix Student Engineering Collective',
      dimWithBrand: 'PHOENIX',
      stats: [
        { label: 'ROSTER', value: '50+ Engineers' },
        { label: 'DIVISIONS', value: 'Aeris · Velocis · Ignis' },
        { label: 'CHARTER', value: 'Chapter III Governance' }
      ]
    },
    {
      year: '2027',
      era: 'HORIZON CAMPAIGN',
      title: 'Dual National Championships & Applied R&D',
      subtitle: 'Targeting BAJA SAEINDIA & NIDAR Alongside Capstone Deployments',
      description: 'Preparing simultaneously for BAJA SAEINDIA off-road dynamics and the National Innovation Challenge for Drone Application and Research (NIDAR), alongside Perching UAV, AgriFlex exosuit, and VISTAAR & SYNTRA autonomous ground vehicles.',
      image: '/assets/images/projects/nidar-showcase.jpg',
      imageAlt: 'Autonomous Multi-Rotor UAV for NIDAR Competition Missions',
      imagePos: 'object-[50%_42%]',
      stats: [
        { label: 'MOBILITY', value: 'BAJA SAEINDIA 2027' },
        { label: 'AERIAL', value: 'NIDAR Challenge' },
        { label: 'RESEARCH', value: 'UAV · Exo · AGV' }
      ]
    }
  ], []);

  const DIVISIONS_TRIPTYCH = useMemo(() => [
    {
      code: '01 · AERIAL',
      name: 'Phoenix Aeris',
      role: 'Autonomous UAVs & Aerial Systems',
      image: '/assets/images/projects/nidar-showcase.jpg',
      imagePos: 'object-[50%_42%]',
      desc: 'Woven carbon-fiber multi-rotor aircraft, PX4 flight autonomy, perching grippers, and computer vision payloads built for NIDAR missions.'
    },
    {
      code: '02 · MOBILITY',
      name: 'Phoenix Velocis',
      role: 'All-Terrain & Ground Dynamics',
      image: '/assets/images/patrons/saeindia-showcase.jpg',
      imagePos: 'object-[50%_68%]',
      desc: 'Tubular spaceframe vehicle packaging, suspension kinematics, powertrain tuning, and modular AGV architecture built for demanding terrain.'
    },
    {
      code: '03 · ROBOTICS',
      name: 'Phoenix Ignis',
      role: 'Cyber-Physical & Soft Exosuits',
      image: '/assets/images/divisions-velocis.jpg',
      imagePos: 'object-center',
      desc: 'Embedded sensor fusion, micro-controller telemetry links, and bio-inspired pneumatic exosuits uniting electronics and mechanics.'
    }
  ], []);

  const PIPELINE_STAGES = useMemo(() => [
    {
      num: '01',
      title: 'CAD & Physics Simulation',
      lab: 'CAD / CAE Design Laboratory',
      accent: 'border-sky-400',
      numColor: 'text-sky-400',
      desc: 'Every subsystem undergoes 3D assembly packaging in SOLIDWORKS alongside structural FEA, ANSYS Fluent aerodynamics, MuJoCo biomechanics, and Gazebo verification before manufacturing.'
    },
    {
      num: '02',
      title: 'In-House Machining & Build',
      lab: 'Mechanical Workshop Block',
      accent: 'border-amber-500',
      numColor: 'text-amber-400',
      desc: 'Teams machine shafts, sprockets, brackets, and structural spaceframe members on conventional lathes, milling machines, gear hobbing, and surface grinders under workshop staff oversight.'
    },
    {
      num: '03',
      title: 'Powertrain & Mechatronics',
      lab: 'Thermal & Mechatronics Labs',
      accent: 'border-emerald-400',
      numColor: 'text-emerald-400',
      desc: 'Computerized IC engine test rigs validate combustion and thermal profiles while pneumatic trainer benches, load cells, and IMU electronics calibrate robotic actuation loops.'
    },
    {
      num: '04',
      title: 'Scrutineering & Trials',
      lab: 'Track & Flight Testing',
      accent: 'border-purple-400',
      numColor: 'text-purple-400',
      desc: 'Full prototypes clear SAEINDIA technical safety inspections, dynamic braking checks, kill-switch fail-safes, and autonomous waypoint endurance runs prior to competition.'
    }
  ], []);

  const currentEra = TIMELINE_ERAS[activeEraIndex] || TIMELINE_ERAS[3];

  return (
    <div className="min-h-screen bg-[#050609] text-white selection:bg-amber-500 selection:text-black text-left font-sans relative overflow-x-hidden">

      {/* =========================================================================
          MOVEMENT 1: FULL-BLEED CINEMATIC HERO + TELEMETRY BASELINE
          ========================================================================= */}
      <section className="relative min-h-[76vh] flex flex-col justify-end pt-32 pb-0 overflow-hidden border-b border-white/10">
        {/* Atmospheric Backdrop Matching Home Tunnel Drama */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <img
            src="/assets/images/events-pitlane-bg.png"
            alt="Team Phoenix Pitlane Atmospheric Backdrop"
            className="w-full h-full object-cover object-center opacity-35 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050609] via-[#050609]/70 to-[#050609]/85" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(245,158,11,0.12),transparent_55%)]" />
        </div>

        <div className="relative z-10 max-w-7xl xl:max-w-[1480px] w-full mx-auto px-6 sm:px-10 pb-14 space-y-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-amber-400 font-bold">
            SAEINDIA COLLEGIATE CHAPTER NO. 2005-TN &middot; MEPCO SCHLENK ENGINEERING COLLEGE
          </p>

          <h1 className="font-['Space_Grotesk'] text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-[1.02] text-white max-w-5xl">
            Built Since 1984.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400 block sm:inline">
              Reborn for Autonomy.
            </span>
          </h1>

          <p
            className="text-justify-word font-sans text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl"
            style={{ textAlign: 'justify', textJustify: 'inter-word', hyphens: 'none', WebkitHyphens: 'none' }}
          >
            Team Phoenix unites 50+ undergraduate engineers across Mechanical, Electronics, Electrical, and Computer Science departments in Sivakasi—carrying forward a two-decade SAEINDIA collegiate legacy into national mobility, autonomous flight, and soft robotics arenas.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onNavigate('/divisions');
              }}
              className="rounded-full bg-amber-500 hover:bg-amber-400 text-black font-mono text-xs font-bold uppercase tracking-widest px-6 py-2.5 transition-all shadow-[0_0_24px_rgba(245,158,11,0.3)] flex items-center gap-2 cursor-pointer group"
            >
              <span>EXPLORE 3 DIVISIONS</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Clean Borderless 4-Stat Baseline */}
        <div className="relative z-10 border-t border-white/10 bg-[#050609]/80 backdrop-blur-xl">
          <div className="max-w-7xl xl:max-w-[1480px] mx-auto px-6 sm:px-10 grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {[
              { value: '1984', label: 'Mepco Institutional Roots', sub: 'Autonomous Campus · Sivakasi' },
              { value: '2005', label: 'SAEINDIA Chapter 2005-TN', sub: 'Chartered Jan 30, 2005' },
              { value: '60+', label: 'National Engineering Awards', sub: '2005 – 2020 Competitive Heritage' },
              { value: '50+', label: 'Multidisciplinary Roster', sub: 'Aeris · Velocis · Ignis Guild' }
            ].map((item) => (
              <div key={item.label} className="py-5 md:px-6 first:md:pl-0 last:md:pr-0">
                <div className="font-['Space_Grotesk'] text-3xl sm:text-4xl font-bold text-amber-400 tracking-tight">
                  {item.value}
                </div>
                <div className="font-['Space_Grotesk'] text-xs sm:text-sm font-semibold text-white mt-0.5">
                  {item.label}
                </div>
                <div className="font-mono text-[10px] text-neutral-500 mt-0.5">
                  {item.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          MOVEMENT 2: INSTITUTIONAL BEDROCK — ASYMMETRIC LAYERED GALLERY
          ========================================================================= */}
      <section className="py-20 sm:py-24 px-6 sm:px-10 max-w-7xl xl:max-w-[1480px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-amber-400 font-bold block">
                01 &middot; THE INSTITUTIONAL BEDROCK
              </span>
              <h2 className="font-['Space_Grotesk'] text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.08]">
                Four Decades of Discipline in{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400">
                  Sivakasi.
                </span>
              </h2>
            </div>

            <p
              className="text-justify-word font-sans text-sm text-neutral-300 leading-relaxed"
              style={{ textAlign: 'justify', textJustify: 'inter-word', hyphens: 'none', WebkitHyphens: 'none' }}
            >
              Founded on October 17, 1984 by Mepco Schlenk Charities, Mepco Schlenk Engineering College holds UGC Autonomous status since 2013–14 alongside permanent affiliation to Anna University, NAAC &ldquo;A&rdquo; Grade accreditation, NBA Tier-I recognition, and NIRF 101–150 standing. Hosted directly within the Department of Mechanical Engineering under Senior Staff Advisor Dr. J. Thanikachalam, Team Phoenix operates atop decades of hands-on laboratory heritage.
            </p>

            {/* Open Hairline Credential List */}
            <div className="divide-y divide-white/10 border-t border-b border-white/10 font-mono text-xs">
              <div className="py-3 flex items-center justify-between gap-4">
                <span className="text-neutral-500 uppercase">Campus Foundation</span>
                <span className="text-white font-semibold">Oct 17, 1984 &middot; Autonomous</span>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <span className="text-neutral-500 uppercase">SAEINDIA Registry</span>
                <span className="text-sky-400 font-semibold">Chapter No. 2005-TN (Jan 30, 2005)</span>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <span className="text-neutral-500 uppercase">Faculty Advisory</span>
                <span className="text-amber-400 font-semibold">Dr. J. Thanikachalam &middot; Dept. of Mech.</span>
              </div>
            </div>

            <div className="flex items-center gap-5 pt-1 font-mono text-xs">
              <a
                href="https://www.mepcoeng.ac.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-amber-400 hover:text-white transition-colors font-bold uppercase tracking-wider"
              >
                <span>Mepco Official Site</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://saeindia.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sky-400 hover:text-white transition-colors font-bold uppercase tracking-wider"
              >
                <span>SAEINDIA Portal</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Pure Asymmetric Two-Layer Architecture Gallery */}
          <div className="lg:col-span-7 relative">
            <div className="rounded-2xl overflow-hidden border border-white/15 bg-black shadow-2xl aspect-[16/10] w-full sm:w-[88%]">
              <img
                src="/assets/images/mepco-main-building-front.jpg"
                alt="Mepco Schlenk Engineering College Main Campus"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-4 sm:-mt-20 sm:ml-auto w-full sm:w-[62%] rounded-2xl overflow-hidden border border-white/20 bg-black shadow-[0_25px_60px_rgba(0,0,0,0.9)] aspect-[16/10] relative z-10">
              <img
                src="/assets/images/mepco-mechanical-dept.jpg"
                alt="Department of Mechanical Engineering Block"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          MOVEMENT 3: CHRONOLOGICAL LIVING SPINE (TYPOGRAPHIC INDEX + CLEAN STAGE)
          ========================================================================= */}
      <section className="py-20 px-6 sm:px-10 border-t border-b border-white/10 bg-[#07090f]">
        <div className="max-w-7xl xl:max-w-[1480px] mx-auto space-y-10">

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-amber-400 font-bold block mb-2">
                02 &middot; HERITAGE CHRONOLOGY
              </span>
              <h2 className="font-['Space_Grotesk'] text-3xl sm:text-4xl font-bold text-white tracking-tight leading-none">
                Four Decades in{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400">
                  Five Chapters.
                </span>
              </h2>
            </div>
            <span className="font-mono text-[11px] text-neutral-500 uppercase tracking-widest">
              Select a milestone year to inspect
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

            {/* Left 4 Cols: Minimalist Editorial Chapter Rail */}
            <div className="lg:col-span-4 divide-y divide-white/10 border-t border-b border-white/10">
              {TIMELINE_ERAS.map((era, idx) => {
                const isActive = activeEraIndex === idx;
                return (
                  <button
                    key={era.year}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setActiveEraIndex(idx);
                    }}
                    className={`w-full py-4 px-3 text-left flex items-center justify-between gap-4 transition-all cursor-pointer relative ${
                      isActive ? 'bg-white/[0.03]' : 'hover:bg-white/[0.015]'
                    }`}
                  >
                    {isActive && (
                      <div className="absolute left-0 top-2 bottom-2 w-1 rounded-full bg-amber-500" />
                    )}
                    <div className="pl-2 min-w-0">
                      <span className="font-mono text-[9.5px] uppercase tracking-widest text-neutral-500 block">
                        0{idx + 1} &middot; {era.era}
                      </span>
                      <span className={`font-['Space_Grotesk'] text-2xl sm:text-3xl font-bold tracking-tight block transition-colors ${
                        isActive ? 'text-amber-400' : 'text-white/60 hover:text-white'
                      }`}>
                        {era.year}
                      </span>
                    </div>
                    <ArrowRight className={`w-4 h-4 shrink-0 transition-all ${
                      isActive ? 'text-amber-400 translate-x-0.5' : 'text-white/20'
                    }`} />
                  </button>
                );
              })}
            </div>

            {/* Right 8 Cols: Open-Frame Stage */}
            <div className="lg:col-span-8 space-y-6">
              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-black aspect-[16/8.5] shadow-2xl group">
                <img
                  src={currentEra.image}
                  alt={currentEra.imageAlt}
                  className={`w-full h-full object-cover ${currentEra.imagePos || 'object-center'} ${
                    currentEra.dimWithBrand ? 'brightness-[0.52] contrast-[1.06]' : ''
                  } group-hover:scale-105 transition-transform duration-700`}
                />
                {currentEra.dimWithBrand && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/25 to-black/45 pointer-events-none flex items-center justify-center">
                    <div className="flex flex-col items-center gap-1.5">
                      <span className="font-['Space_Grotesk'] text-3xl sm:text-5xl font-bold tracking-[0.32em] pl-[0.32em] text-white uppercase drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
                        {currentEra.dimWithBrand}
                      </span>
                      <div className="w-24 h-0.5 rounded-full bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-90" />
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-8 space-y-2">
                  <h3 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    {currentEra.title}
                  </h3>
                  <p className="font-mono text-[11px] text-amber-400 font-medium">
                    {currentEra.subtitle}
                  </p>
                  <p
                    className="text-justify-word font-sans text-sm text-neutral-300 leading-relaxed pt-1"
                    style={{ textAlign: 'justify', textJustify: 'inter-word', hyphens: 'none', WebkitHyphens: 'none' }}
                  >
                    {currentEra.description}
                  </p>
                </div>

                <div className="md:col-span-4 divide-y divide-white/10 border-t border-b border-white/10 font-mono">
                  {currentEra.stats.map((st) => (
                    <div key={st.label} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                      <span className="text-[9.5px] text-neutral-500 uppercase">{st.label}</span>
                      <span className="font-['Space_Grotesk'] font-semibold text-white text-right">{st.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          MOVEMENT 4: THREE ENGINEERING VERTICALS VISUAL TRIPTYCH
          ========================================================================= */}
      <section className="py-20 sm:py-24 px-6 sm:px-10 max-w-7xl xl:max-w-[1480px] mx-auto space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-amber-400 font-bold block mb-2">
              03 &middot; MULTIDISCIPLINARY GUILD STRUCTURE
            </span>
            <h2 className="font-['Space_Grotesk'] text-3xl sm:text-4xl font-bold text-white tracking-tight leading-none">
              Three Verticals.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400">
                One Guild.
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onNavigate('/divisions');
            }}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-amber-400 hover:text-white transition-colors cursor-pointer"
          >
            <span>Inspect Interactive 3D Hangar</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DIVISIONS_TRIPTYCH.map((divItem) => (
            <button
              key={divItem.name}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onNavigate('/divisions');
              }}
              className="group text-left rounded-2xl border border-white/15 bg-[#080a10] hover:border-amber-500/50 transition-all overflow-hidden flex flex-col justify-between cursor-pointer"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-black">
                <img
                  src={divItem.image}
                  alt={divItem.name}
                  className={`w-full h-full object-cover ${divItem.imagePos} group-hover:scale-105 transition-transform duration-700`}
                />
              </div>

              <div className="p-5 space-y-2.5 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <span className="font-mono text-[9.5px] font-bold uppercase tracking-widest text-amber-400 block">
                    {divItem.code}
                  </span>
                  <h3 className="font-['Space_Grotesk'] text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                    {divItem.name}
                  </h3>
                  <p className="font-mono text-[10.5px] text-neutral-400">
                    {divItem.role}
                  </p>
                  <p
                    className="text-justify-word font-sans text-xs text-neutral-300 leading-relaxed pt-1"
                    style={{ textAlign: 'justify', textJustify: 'inter-word', hyphens: 'none', WebkitHyphens: 'none' }}
                  >
                    {divItem.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between font-mono text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                  <span>Enter Division</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* =========================================================================
          MOVEMENT 5: OPEN-GRID ENGINEERING PIPELINE (NO REPETITIVE BOXES)
          ========================================================================= */}
      <section className="py-20 px-6 sm:px-10 border-t border-white/10 bg-[#07090f]">
        <div className="max-w-7xl xl:max-w-[1480px] mx-auto space-y-12">

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-amber-400 font-bold block mb-2">
                04 &middot; HOW WE BUILD AT MEPCO
              </span>
              <h2 className="font-['Space_Grotesk'] text-3xl sm:text-4xl font-bold text-white tracking-tight leading-none">
                From Simulation to{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400">
                  Arena.
                </span>
              </h2>
            </div>
            <span className="font-mono text-[11px] text-neutral-500 uppercase tracking-widest">
              Department of Mechanical Engineering Laboratories
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PIPELINE_STAGES.map((stage) => (
              <div key={stage.num} className={`border-t-2 ${stage.accent} pt-5 space-y-3`}>
                <div className="flex items-baseline justify-between">
                  <span className={`font-['Space_Grotesk'] text-4xl font-bold ${stage.numColor}`}>
                    {stage.num}
                  </span>
                  <span className="font-mono text-[9.5px] text-neutral-500 uppercase tracking-wider text-right">
                    {stage.lab}
                  </span>
                </div>

                <h3 className="font-['Space_Grotesk'] text-lg font-bold text-white">
                  {stage.title}
                </h3>

                <p
                  className="text-justify-word font-sans text-xs text-neutral-400 leading-relaxed"
                  style={{ textAlign: 'justify', textJustify: 'inter-word', hyphens: 'none', WebkitHyphens: 'none' }}
                >
                  {stage.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Clean Closing Navigation Strip */}
          <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <span className="font-mono text-[10px] text-amber-400 uppercase tracking-widest font-bold block">
                CONTINUE EXPLORING TEAM PHOENIX
              </span>
              <h3 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-bold text-white">
                Inspect Active Hardware &amp; Competition Campaigns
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
                <span>Projects Hangar</span>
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

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('/partnerships');
                }}
                className="rounded-full border border-white/20 bg-black/50 hover:border-amber-500 hover:bg-amber-500/10 text-white font-mono text-xs font-bold uppercase tracking-widest px-5 py-2.5 transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Partnerships</span>
                <ArrowRight className="w-3.5 h-3.5 text-sky-400" />
              </button>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
