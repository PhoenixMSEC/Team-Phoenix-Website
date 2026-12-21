import React from 'react';
import { ArrowRight, ArrowUpRight, Download, FileText, ShieldCheck } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

interface PartnershipsPageProps {
  onNavigate: (path: string) => void;
  onOpenProspectus: (projectName?: string) => void;
}

export const PartnershipsPage: React.FC<PartnershipsPageProps> = ({ onNavigate }) => {
  const PATRONS_LIST = [
    {
      kicker: '01 · INSTITUTIONAL HOST',
      badge: 'Autonomous Campus',
      name: 'Mepco Schlenk Engineering College (Autonomous)',
      tagline: 'Estd. Oct 17, 1984 · Sivakasi, Tamil Nadu · Anna University Affiliated',
      logo: '/assets/images/patrons/mepco-clean.png',
      image: '/assets/images/mepco-main-building-front.jpg',
      imageAlt: 'Mepco Schlenk Engineering College Campus',
      themeColor: '#f59e0b',
      paragraph: 'Founded on October 17, 1984 by Mepco Schlenk Charities, Mepco Schlenk Engineering College holds UGC Autonomous status since 2013–14 alongside permanent affiliation to Anna University, Chennai. Accredited with NAAC "A" Grade, NBA Tier-I across engineering programs, and ranked in the NIRF 101–150 band, the institution supports Team Phoenix through the Department of Mechanical Engineering workshops, CAE computing suites, faculty mentorship, and institutional competition grants.',
      specs: [
        { label: 'FOUNDED', value: 'Oct 17, 1984' },
        { label: 'ACCREDITATION', value: 'NAAC "A" & NBA Tier-I' },
        { label: 'RANKING', value: 'NIRF 101–150 Band' }
      ],
      url: 'https://www.mepcoeng.ac.in/',
      urlLabel: 'Visit Website'
    },
    {
      kicker: '02 · GOVERNING SOCIETY',
      badge: 'Mobility Chapter',
      name: 'SAEINDIA · Southern Section & Chapter No. 2005-TN',
      tagline: 'Founded 1994 (SAE International Affiliate) · Chartered Jan 30, 2005',
      logo: '/assets/images/patrons/saeindia-clean.png',
      image: '/assets/images/patrons/saeindia-showcase.jpg',
      imageAlt: 'SAEINDIA Collegiate Off-Road Competition Arena',
      imagePos: 'object-[50%_68%]',
      themeColor: '#38bdf8',
      paragraph: 'Established in 1994 as an official affiliate of SAE International, SAEINDIA advances automotive, aerospace, and commercial vehicle technology across India. Chartered on January 30, 2005 under the Department of Mechanical Engineering, Collegiate Club No. 2005-TN connects Mepco student engineers with SAEINDIA Southern Section (SAEISS, Chennai), technical regulations, safety scrutineering, and collegiate design competitions.',
      specs: [
        { label: 'SOCIETY ESTD', value: '1994 (SAE Int.)' },
        { label: 'CHAPTER ID', value: 'No. 2005-TN (Jan 2005)' },
        { label: 'SECTION', value: 'SAEISS Southern (1996)' }
      ],
      url: 'https://saeindia.org/',
      urlLabel: 'Visit Website'
    },
    {
      kicker: '03 · SIMULATION SUITE',
      badge: 'Simulation Partner',
      name: 'Ansys Simulation Suite (Part of Synopsys)',
      tagline: 'Ansys Fluent CFD · Ansys Mechanical FEA · Student Team Partnership',
      logo: '/assets/images/patrons/ansys-clean.png',
      image: '/assets/images/patrons/ansys-showcase.jpg',
      imageAlt: 'Ansys Part of Synopsys Multiphysics Simulation',
      themeColor: '#f59e0b',
      paragraph: 'Ansys, part of Synopsys, sets the global benchmark in multiphysics engineering simulation across aerospace, automotive, and electronics sectors. Through Ansys Fluent computational fluid dynamics and Ansys Mechanical structural finite element analysis solvers, eligible student competition teams worldwide validate structural frame safety and aerodynamic efficiency virtually under the Ansys Student Team Partnership program.',
      specs: [
        { label: 'CFD SOLVER', value: 'Ansys Fluent' },
        { label: 'STRUCTURAL FEA', value: 'Mechanical & Explicit' },
        { label: 'CORPORATE', value: 'Part of Synopsys' }
      ],
      url: 'https://www.ansys.com/',
      urlLabel: 'Visit Website'
    },
    {
      kicker: '04 · 3D CAD PLATFORM',
      badge: 'CAD Platform',
      name: 'SOLIDWORKS (Dassault Systèmes)',
      tagline: 'Parametric Assemblies · Weldments · Simulation · CSWA / CSWP Tracks',
      logo: '/assets/images/patrons/solidworks-clean.png',
      image: '/assets/images/patrons/solidworks-showcase.webp',
      imageAlt: 'SOLIDWORKS Student Sponsorship & Engineering Design',
      themeColor: '#ef4444',
      paragraph: 'Developed by Dassault Systèmes, SOLIDWORKS delivers the parametric 3D computer-aided design platform powering end-to-end mechanical development from conceptual sketches to multi-body assemblies. Incorporating tubular structural weldments, neutral STEP exchange, interference checking, and CSWA/CSWP student certification tracks, SOLIDWORKS actively backs collegiate competition teams worldwide.',
      specs: [
        { label: 'DEVELOPER', value: 'Dassault Systèmes' },
        { label: 'CERTIFICATIONS', value: 'CSWA & CSWP Tracks' },
        { label: 'PROGRAM', value: 'Student Team Sponsor' }
      ],
      url: 'https://www.solidworks.com/',
      urlLabel: 'Visit Website'
    },
    {
      kicker: '05 · MULTIDISCIPLINARY GUILD',
      badge: 'Student Guild',
      name: 'Team Phoenix Engineering Network',
      tagline: '50+ Student Engineers · Mechanical, ECE, EEE & CSE · Revived 2026',
      logo: '/assets/images/patrons/phoenix-crest-clean.png',
      image: '/assets/images/team-fistbump.jpg',
      imageAlt: 'Team Phoenix Engineering Guild',
      dimWithBrand: 'PHOENIX',
      themeColor: '#f59e0b',
      paragraph: 'Serving as the operational student engineering guild within Mepco Schlenk Engineering College, Team Phoenix unites over 50 undergraduate members across four departments into Aeris (Aerial Systems), Velocis (Ground Mobility), and Ignis (Robotics & Cyber-Physical Platforms). Carrying forward 60+ national awards earned since 2005, the collective pairs peer technical mentorship with open digital simulation.',
      specs: [
        { label: 'ROSTER', value: '50+ Student Engineers' },
        { label: 'VERTICALS', value: 'Aeris · Velocis • Ignis' },
        { label: 'HERITAGE', value: '60+ National Podiums' }
      ],
      url: '/crew',
      urlLabel: 'Meet The Crew'
    }
  ];

  return (
    <div className="min-h-screen bg-[#050609] text-white selection:bg-amber-500 selection:text-black text-left font-sans relative overflow-x-hidden">

      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.07),transparent_48%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:48px_48px]" />
      </div>

      {/* =========================================================================
          SPLIT HERO & SPONSORSHIP PROSPECTUS MODULE
          ========================================================================= */}
      <section className="relative z-10 pt-28 sm:pt-32 pb-12 px-6 sm:px-10 max-w-7xl xl:max-w-[1480px] mx-auto border-b border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">

          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-amber-400 font-bold">
                INSTITUTIONAL BACKING &middot; TOOLCHAIN PATRONS
              </p>

              <h1 className="font-['Space_Grotesk'] text-5xl sm:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.03] text-white">
                Partners &amp;{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400">
                  Patrons.
                </span>
              </h1>

              <p
                className="text-justify-word font-sans text-sm sm:text-[15px] text-neutral-300 leading-relaxed max-w-2xl"
                style={{ textAlign: 'justify', textJustify: 'inter-word', hyphens: 'none', WebkitHyphens: 'none' }}
              >
                The academic institution, national automotive society, and global CAD/simulation software ecosystems empowering Team Phoenix across national research benchmarks and endurance competitions.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('/projects');
                }}
                className="rounded-full bg-amber-500 hover:bg-amber-400 text-black font-mono text-xs font-bold uppercase tracking-widest px-5 py-2.5 transition-all flex items-center gap-2 cursor-pointer focus:outline-none"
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
                className="rounded-full border border-white/20 bg-black/50 hover:border-amber-500 hover:bg-amber-500/10 text-white font-mono text-xs font-bold uppercase tracking-widest px-5 py-2.5 transition-all flex items-center gap-2 cursor-pointer focus:outline-none"
              >
                <span>Meet The Crew</span>
                <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
              </button>
            </div>
          </div>

          {/* Right 5 Cols: Sponsorship Prospectus Module */}
          <div className="lg:col-span-5 rounded-2xl border border-amber-500/35 bg-[#080a10]/95 p-6 flex flex-col justify-between gap-5 shadow-2xl">
            <div className="space-y-2">
              <div className="flex items-center justify-between pb-2 border-b border-white/10">
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-amber-400">
                  CORPORATE PARTNERSHIP DOSSIER
                </span>
                <span className="font-mono text-[10px] text-neutral-400">2026–2027</span>
              </div>

              <h2 className="font-['Space_Grotesk'] text-2xl font-bold text-white tracking-tight">
                Team Phoenix Sponsorship Prospectus
              </h2>

              <p
                className="text-justify-word font-sans text-xs text-neutral-300 leading-relaxed"
                style={{ textAlign: 'justify', textJustify: 'inter-word', hyphens: 'none', WebkitHyphens: 'none' }}
              >
                Review corporate branding tiers on vehicle and UAV surfaces, student talent recruitment pathways, laboratory sponsorship options, and competition milestone disclosures.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/10">
              <a
                href="/assets/docs/Sponsorship_TP.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundEngine.playClick()}
                className="flex-1 min-w-[175px] rounded-full bg-amber-500 hover:bg-amber-400 text-black font-mono text-[10.5px] font-bold uppercase tracking-wider px-4 py-2.5 transition-all flex items-center justify-center gap-1.5"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Open Prospectus (PDF)</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href="/assets/docs/Sponsorship_TP.pdf"
                download="Team-Phoenix-Sponsorship-Prospectus.pdf"
                onClick={() => soundEngine.playClick()}
                className="rounded-full border border-white/20 bg-black/50 hover:border-amber-500 hover:text-amber-400 text-white font-mono text-[10.5px] font-bold uppercase tracking-wider px-4 py-2.5 transition-all flex items-center justify-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          STRATEGIC PATRON SHOWCASE (CLEAN ALTERNATING HORIZONTAL DOSSIERS)
          ========================================================================= */}
      <section className="relative z-10 py-14 sm:py-16 px-6 sm:px-10 max-w-7xl xl:max-w-[1480px] mx-auto space-y-8">

        <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/10">
          <h2 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-bold text-white tracking-tight leading-none">
            Official Alliance{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400">
              Directory.
            </span>
          </h2>
          <span className="font-mono text-[10.5px] text-neutral-400 uppercase tracking-widest">
            5 Core Patrons &amp; Partners
          </span>
        </div>

        <div className="space-y-6">
          {PATRONS_LIST.map((item) => (
            <article
              key={item.name}
              className="rounded-2xl border border-white/15 bg-[#080a10]/95 hover:border-amber-500/40 p-6 transition-all shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              {/* Left 7 Cols: Crest, Narrative, Specs, Footer */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest" style={{ color: item.themeColor }}>
                    {item.kicker}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[9.5px] font-mono font-semibold text-emerald-400">
                    <ShieldCheck className="w-3 h-3" />
                    <span>{item.badge}</span>
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-white p-2 flex items-center justify-center shrink-0 border border-white/20 shadow">
                    <img src={item.logo} alt={item.name} className="w-full h-full object-contain" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-['Space_Grotesk'] text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {item.name}
                    </h3>
                    <p className="font-mono text-[10px] truncate mt-0.5" style={{ color: item.themeColor }}>
                      {item.tagline}
                    </p>
                  </div>
                </div>

                <p
                  className="text-justify-word font-sans text-xs sm:text-[13.5px] text-neutral-300 leading-relaxed"
                  style={{ textAlign: 'justify', textJustify: 'inter-word', hyphens: 'none', WebkitHyphens: 'none' }}
                >
                  {item.paragraph}
                </p>

                <div className="grid grid-cols-3 divide-x divide-white/10 rounded-xl border border-white/10 bg-white/[0.025] overflow-hidden">
                  {item.specs.map((sp) => (
                    <div key={sp.label} className="px-3 py-2 text-left">
                      <span className="text-[8px] font-mono text-neutral-500 uppercase block">{sp.label}</span>
                      <span className="text-[11px] font-['Space_Grotesk'] font-semibold text-white block truncate mt-0.5">{sp.value}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-white/10 flex justify-end">
                  {item.url.startsWith('/') ? (
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        onNavigate(item.url);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-amber-500/40 bg-amber-500/15 hover:bg-amber-500 hover:text-black text-amber-300 font-mono text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer focus:outline-none"
                    >
                      <span>{item.urlLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-amber-500/40 bg-amber-500/15 hover:bg-amber-500 hover:text-black text-amber-300 font-mono text-[10px] font-bold uppercase tracking-wider transition-all"
                    >
                      <span>{item.urlLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Right 5 Cols: Clean Pure Showcase Photo */}
              <div className="lg:col-span-5 relative aspect-[16/10] rounded-xl overflow-hidden border border-white/15 bg-black group">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className={`w-full h-full object-cover ${item.imagePos || 'object-center'} ${
                    item.dimWithBrand ? 'brightness-[0.52] contrast-[1.06]' : ''
                  } group-hover:scale-105 transition-transform duration-700`}
                />
                {item.dimWithBrand && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/25 to-black/45 pointer-events-none flex items-center justify-center">
                    <div className="flex flex-col items-center gap-1.5">
                      <span className="font-['Space_Grotesk'] text-3xl font-bold tracking-[0.32em] pl-[0.32em] text-white uppercase drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
                        {item.dimWithBrand}
                      </span>
                      <div className="w-20 h-0.5 rounded-full bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-90" />
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

      </section>

    </div>
  );
};
