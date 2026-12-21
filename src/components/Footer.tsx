import React from 'react';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { ORGANIZATION_CONFIG } from '../data/organization';
import { soundEngine } from '../utils/soundEngine';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenProspectus?: () => void;
  onOpenOrgChart?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenOrgChart }) => {
  const handleNav = (path: string) => {
    soundEngine.playClick();
    onNavigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const QUICK_LINKS = [
    { label: 'HOME', path: '/' },
    { label: 'ABOUT', path: '/about' },
    { label: 'DIVISIONS', path: '/divisions' },
    { label: 'PROJECTS', path: '/projects' },
    { label: 'THE CREW', path: '/crew' },
    { label: 'PARTNERSHIPS', path: '/partnerships' },
    { label: 'MEDIA', path: '/media' },
  ];

  const ECOSYSTEM_LOGOS = [
    {
      name: 'Mepco Schlenk Engineering College',
      src: '/assets/images/logos/mepco-official-logo.png',
      url: 'https://www.mepcoeng.ac.in/',
      imgClass: 'h-5 w-auto'
    },
    {
      name: 'SAEINDIA',
      src: '/assets/images/logos/saeindia-official-logo.png',
      url: 'https://saeindia.org/',
      imgClass: 'h-4 w-auto'
    },
    {
      name: 'ANSYS (Synopsys)',
      src: '/assets/images/logos/ansys-official-logo.png',
      url: 'https://www.ansys.com/',
      imgClass: 'h-4 w-auto'
    },
    {
      name: 'SOLIDWORKS (Dassault Systèmes)',
      src: '/assets/images/logos/solidworks-official-logo.png',
      url: 'https://www.solidworks.com/',
      imgClass: 'h-3.5 w-auto'
    }
  ];

  return (
    <footer className="relative bg-[#050609]/95 backdrop-blur-xl border-t border-white/10 text-white mt-auto select-none z-20">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent pointer-events-none" />

      <div className="max-w-7xl xl:max-w-[1480px] mx-auto px-6 sm:px-10 py-10 sm:py-12 space-y-10">

        {/* TOP HEADER-ALIGNED BRAND + SINGLE-ROW PILL NAVIGATION */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <button
            type="button"
            onClick={() => handleNav('/')}
            className="flex items-center gap-3 text-left focus:outline-none cursor-pointer group shrink-0"
          >
            <div className="w-9 h-9 rounded-full overflow-hidden border border-amber-500/50 bg-white p-0.5 shadow-[0_0_12px_rgba(245,158,11,0.35)] shrink-0 group-hover:border-amber-400 group-hover:scale-105 transition-all">
              <img
                src="/assets/images/logos/phoenix-official-logo.png"
                alt="Team Phoenix Official Crest"
                className="w-full h-full object-contain rounded-full"
              />
            </div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="font-anton text-2xl tracking-wider text-white uppercase group-hover:text-amber-500 transition-colors">
                PHOENIX
              </span>
              <span className="text-white/40 text-sm font-light hidden sm:inline">|</span>
              <span className="text-xs text-white/70 font-sans tracking-wide hidden sm:inline whitespace-nowrap">
                Mepco Schlenk Engineering College (Autonomous), Sivakasi
              </span>
            </div>
          </button>

          <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] sm:text-[10.5px] font-bold tracking-wider shrink-0">
            {QUICK_LINKS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item.path)}
                className="rounded-full border border-white/15 bg-black/50 px-3 py-1.5 text-white/75 backdrop-blur-md transition-all hover:border-amber-500 hover:text-white hover:bg-amber-500/10 active:scale-95 cursor-pointer whitespace-nowrap focus:outline-none"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* MIDDLE ORGANIZED 12-COL DIRECTORY */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">

          <div className="lg:col-span-5 space-y-4">
            <div className="space-y-1.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-amber-400 font-bold block">
                {ORGANIZATION_CONFIG.tagline}
              </span>
              <p className="font-sans text-xs sm:text-[13px] text-neutral-300 leading-relaxed max-w-md">
                {ORGANIZATION_CONFIG.mottoStatement} Operating under SAEINDIA Collegiate Chapter No. 2005-TN at the Department of Mechanical Engineering, Sivakasi.
              </p>
            </div>

            <div className="space-y-2 pt-1 font-sans text-xs text-neutral-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  {ORGANIZATION_CONFIG.addressFull}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a
                  href={`mailto:${ORGANIZATION_CONFIG.email}`}
                  className="font-mono text-white/85 hover:text-amber-400 transition-colors"
                >
                  {ORGANIZATION_CONFIG.email}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 font-bold pb-2 border-b border-white/10">
              Technical Verticals
            </h4>
            <ul className="space-y-2.5">
              {[
                { name: 'Phoenix Aeris', sub: 'Autonomous Aerial Systems & UAVs' },
                { name: 'Phoenix Velocis', sub: 'All-Terrain & Ground Mobility' },
                { name: 'Phoenix Ignis', sub: 'Robotics & Cyber-Physical Platforms' }
              ].map((divItem) => (
                <li key={divItem.name}>
                  <button
                    type="button"
                    onClick={() => handleNav('/divisions')}
                    className="group text-left block cursor-pointer"
                  >
                    <span className="font-['Space_Grotesk'] text-xs sm:text-[13px] font-bold text-white group-hover:text-amber-400 transition-colors block">
                      {divItem.name}
                    </span>
                    <span className="font-sans text-[11px] text-neutral-500 group-hover:text-neutral-400 transition-colors block">
                      {divItem.sub}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <div className="space-y-3">
              <h4 className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 font-bold pb-2 border-b border-white/10">
                The Crew &amp; Governance
              </h4>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 font-mono text-[11px]">
                {[
                  { label: 'The Crew Roster', path: '/crew' },
                  { label: 'Organizational Chart', path: '/org-chart' },
                  { label: 'Official Charter', path: '/charter' },
                  { label: 'Team Careers', path: '/careers' },
                  { label: 'Phoenix Connect', path: '/connect' },
                  { label: 'Contact Us', path: '/contact' }
                ].map((link) => (
                  <button
                    key={link.path}
                    type="button"
                    onClick={() => {
                      if (link.path === '/org-chart') {
                        soundEngine.playClick();
                        if (onOpenOrgChart) onOpenOrgChart();
                        else window.dispatchEvent(new CustomEvent('phoenix-open-org-chart'));
                      } else {
                        handleNav(link.path);
                      }
                    }}
                    className="text-left text-neutral-400 hover:text-amber-400 transition-colors cursor-pointer truncate"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 space-y-2">
              <span className="font-mono text-[9.5px] uppercase tracking-widest text-neutral-500 block">
                Strategic Patrons &amp; Toolchains
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {ECOSYSTEM_LOGOS.map((patron) => (
                  <a
                    key={patron.name}
                    href={patron.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={patron.name}
                    className="h-8 px-2.5 rounded-lg bg-white border border-white/20 flex items-center justify-center hover:scale-105 hover:border-amber-400 transition-all shadow-sm"
                  >
                    <img
                      src={patron.src}
                      alt={patron.name}
                      className={`${patron.imgClass} object-contain`}
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* BOTTOM STATUS BAR */}
        <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-neutral-500">
          <span>
            &copy; {new Date().getFullYear()} {ORGANIZATION_CONFIG.name} &middot; {ORGANIZATION_CONFIG.subname} (Chapter No. 2005-TN)
          </span>
          <span className="text-amber-400/90 font-bold tracking-widest">
            {ORGANIZATION_CONFIG.tagline}
          </span>
        </div>

      </div>
    </footer>
  );
};
