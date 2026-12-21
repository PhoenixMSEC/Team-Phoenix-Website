import React, { useState, useMemo } from 'react';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

interface StrategicPatronsNexusProps {
  onNavigate: (path: string) => void;
}

type PatronId = 'mepco' | 'saeindia' | 'phoenix-guild' | 'ansys' | 'solidworks';

interface PatronItem {
  id: PatronId;
  displayName: string;
  category: string;
  title: string;
  officialName: string;
  tagline: string;
  badge: string;
  logo: string;
  themeColor: string;
  showcaseImage: string;
  showcaseAlt: string;
  showcasePosition?: string;
  showcaseDimmed?: boolean;
  showcaseCenterText?: string;
  desc: string;
  specs: { label: string; value: string }[];
  footerNote: string;
  url: string;
  urlLabel: string;
}

export const StrategicPatronsNexus: React.FC<StrategicPatronsNexusProps> = ({ onNavigate }) => {
  const [activePatronId, setActivePatronId] = useState<PatronId>('mepco');

  // 5 Strategic Patrons with expanded, authoritative profiles & dedicated organizational visuals
  const patrons = useMemo<PatronItem[]>(() => [
    {
      id: 'mepco' as PatronId,
      displayName: 'Mepco',
      category: 'HOST INSTITUTION',
      title: 'Mepco Schlenk Engineering College',
      officialName: 'Mepco Schlenk Engineering College (Autonomous)',
      tagline: 'Estd. Oct 17, 1984 • Sivakasi, Tamil Nadu • Anna University Affiliated',
      badge: 'Institutional Host',
      logo: '/assets/images/patrons/mepco-clean.png',
      themeColor: '#f59e0b',
      showcaseImage: '/assets/images/mepco-main-building-front.jpg',
      showcaseAlt: 'Mepco Schlenk Engineering College Campus',
      desc: 'Founded on October 17, 1984 by Mepco Schlenk Charities in Sivakasi, Tamil Nadu, Mepco Schlenk Engineering College is a premier self-financing institution granted UGC Autonomous status since 2013–14 and permanently affiliated with Anna University, Chennai. Accredited with NAAC "A" Grade, NBA Tier-I across core undergraduate and postgraduate engineering programs, and ranked within the NIRF 101–150 band, the campus houses dedicated engineering departments, academic design laboratories, and institutional R&D infrastructure.',
      specs: [
        { label: 'ACCREDITATION', value: 'NAAC "A" & NBA Tier-I' },
        { label: 'RANKING', value: 'NIRF 101–150 Band' },
        { label: 'FOUNDED', value: 'Oct 17, 1984' }
      ],
      footerNote: 'UGC Autonomous • Anna University, Chennai',
      url: 'https://www.mepcoeng.ac.in/',
      urlLabel: 'Visit Website'
    },
    {
      id: 'saeindia' as PatronId,
      displayName: 'SAEINDIA',
      category: 'GOVERNING SOCIETY',
      title: 'SAEINDIA',
      officialName: 'SAEINDIA • Southern Section & Collegiate Chapter',
      tagline: 'Founded 1994 (SAE International Affiliate) • Chapter No. 2005-TN',
      badge: 'Mobility Society',
      logo: '/assets/images/patrons/saeindia-clean.png',
      themeColor: '#38bdf8',
      showcaseImage: '/assets/images/patrons/saeindia-showcase.jpg',
      showcaseAlt: 'SAEINDIA Mobility Engineering Society Showcase',
      showcasePosition: 'object-[50%_68%]',
      desc: 'Established in 1994 as an official affiliate society of SAE International (founded in 1905), SAEINDIA is India’s non-profit engineering and scientific organization advancing automotive, aerospace, and commercial vehicle technology across industry and academia. Headquartered via its Southern Section (SAEISS, formed in 1996) in Chennai, the society connects student chapters like MSEC Chapter No. 2005-TN (chartered Jan 30, 2005) directly with engineering standards, symposia, and collegiate mobility frameworks.',
      specs: [
        { label: 'SOCIETY ESTD', value: '1994 (SAE Int.)' },
        { label: 'CHAPTER ID', value: 'No. 2005-TN (Jan 2005)' },
        { label: 'SECTION', value: 'SAEISS Southern (1996)' }
      ],
      footerNote: 'Affiliate Society of SAE International',
      url: 'https://saeindia.org/',
      urlLabel: 'Visit Website'
    },
    {
      id: 'phoenix-guild' as PatronId,
      displayName: 'Phoenix',
      category: 'STUDENT COLLECTIVE',
      title: 'Team Phoenix',
      officialName: 'Team Phoenix Engineering Guild',
      tagline: 'Four Academic Departments • Three Technical Verticals • Revived 2026',
      badge: 'Student Guild',
      logo: '/assets/images/patrons/phoenix-crest-clean.png',
      themeColor: '#f59e0b',
      showcaseImage: '/assets/images/team-fistbump.jpg',
      showcaseAlt: 'Team Phoenix Student Engineering Collective',
      showcaseDimmed: true,
      showcaseCenterText: 'PHOENIX',
      desc: 'Operating as the flagship multidisciplinary undergraduate collective at Mepco Schlenk Engineering College, Team Phoenix brings together 50+ student engineers across Mechanical, Electronics & Communication, Electrical & Electronics, and Computer Science departments. Organized into three dedicated engineering divisions—Velocis (Ground Mobility), Aeris (Aerial Systems), and Ignis (Robotics & Cyber-Physical Platforms)—the guild builds upon 60+ national awards earned since 2005.',
      specs: [
        { label: 'ROSTER', value: '50+ Student Engineers' },
        { label: 'VERTICALS', value: 'Aeris • Velocis • Ignis' },
        { label: 'HERITAGE', value: '60+ National Podiums' }
      ],
      footerNote: 'SAEINDIA Collegiate Chapter No. 2005-TN',
      url: '/about',
      urlLabel: 'Explore More'
    },
    {
      id: 'ansys' as PatronId,
      displayName: 'ANSYS',
      category: 'SIMULATION SUITE',
      title: 'Ansys (Synopsys)',
      officialName: 'Ansys Simulation Suite (Synopsys)',
      tagline: 'Fluent CFD • Ansys Mechanical • Explicit Dynamics • Student Team Partner',
      badge: 'Simulation Partner',
      logo: '/assets/images/patrons/ansys-clean.png',
      themeColor: '#f59e0b',
      showcaseImage: '/assets/images/patrons/ansys-showcase.jpg',
      showcaseAlt: 'Ansys Part of Synopsys Engineering Simulation',
      desc: 'Ansys, operating as part of Synopsys following its landmark silicon-to-systems acquisition, is the global standard in engineering multiphysics simulation across aerospace, automotive, and electronics industries. Through flagship modules including Ansys Fluent computational fluid dynamics, Ansys Mechanical structural finite element solvers, and Explicit Dynamics, the suite also supports eligible collegiate engineering teams worldwide via the Ansys Student Team Partnership program.',
      specs: [
        { label: 'CFD SOLVER', value: 'Ansys Fluent' },
        { label: 'STRUCTURAL FEA', value: 'Mechanical & Explicit' },
        { label: 'CORPORATE', value: 'Part of Synopsys' }
      ],
      footerNote: 'Ansys Student Team Partnership Program',
      url: 'https://www.ansys.com/',
      urlLabel: 'Visit Website'
    },
    {
      id: 'solidworks' as PatronId,
      displayName: 'SolidWorks',
      category: 'CAD & ENGINEERING',
      title: 'SOLIDWORKS',
      officialName: 'Dassault Systèmes SOLIDWORKS 3D CAD',
      tagline: 'Parametric 3D Modeling • Weldments • Simulation • STEP Exchange',
      badge: 'CAD Platform',
      logo: '/assets/images/patrons/solidworks-clean.png',
      themeColor: '#ef4444',
      showcaseImage: '/assets/images/patrons/solidworks-showcase.webp',
      showcaseAlt: 'Dassault Systèmes SOLIDWORKS Engineering Design & Sponsorship',
      desc: 'Developed by Dassault Systèmes, SOLIDWORKS is the industry-standard parametric 3D computer-aided design ecosystem powering full mechanical product development from conceptual sketches to production assemblies. Combining multi-body assembly mates, structural weldments with automated cut-lists, integrated FEA and flow validation, neutral STEP exchange, and CSWA/CSWP certification tracks, SOLIDWORKS actively backs student competition teams globally.',
      specs: [
        { label: 'DEVELOPER', value: 'Dassault Systèmes' },
        { label: 'CERTIFICATIONS', value: 'CSWA & CSWP Tracks' },
        { label: 'PROGRAM', value: 'Student Team Sponsor' }
      ],
      footerNote: 'Dassault Systèmes SOLIDWORKS Corp.',
      url: 'https://www.solidworks.com/',
      urlLabel: 'Visit Website'
    }
  ], []);

  const activePatron = useMemo(() => {
    return patrons.find(p => p.id === activePatronId) || patrons[0];
  }, [patrons, activePatronId]);

  return (
    <div className="relative w-full h-full max-w-7xl xl:max-w-[1480px] mx-auto flex flex-col justify-between select-none font-mono text-white py-1">

      {/* =========================================================================
          TOP UNIFIED HEADER BAR (CLEAN TITLE ALONE — MATCHING STEP 02 SPACE)
          ========================================================================= */}
      <div className="flex items-end justify-between gap-3 pb-2.5 border-b border-white/10 mb-3 relative z-20 shrink-0">
        <h2 className="font-['Space_Grotesk'] text-3xl sm:text-4xl font-bold text-white tracking-tight leading-none text-left">
          Strategic{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400">
            Patrons.
          </span>
        </h2>
      </div>

      {/* =========================================================================
          2-ZONE MASTER GRID (STRETCHES TO UTILIZE FULL VERTICAL STAGE CLEANLY)
          ========================================================================= */}
      <div className="relative z-20 w-full flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

        {/* =========================================================================
            LEFT 6 COLS: THE LIVING TECH TREE
            ========================================================================= */}
        <div className="lg:col-span-6 h-[320px] sm:h-[420px] lg:h-full lg:min-h-[480px] relative flex items-center justify-center pointer-events-auto rounded-2xl border border-white/15 bg-[#080a10]/75 backdrop-blur-xl p-2 overflow-hidden shadow-2xl">
          
          {/* Ambient Canopy Radial Aura */}
          <div 
            className="absolute top-10 w-80 h-80 rounded-full blur-[90px] pointer-events-none transition-all duration-700 opacity-25"
            style={{ backgroundColor: activePatron.themeColor }}
          />

          {/* Master SVG Living Tree (Wide 540 x 460 coordinate space) */}
          <svg 
            className="w-full h-full max-h-[540px] overflow-visible" 
            viewBox="0 0 540 460"
          >
            <defs>
              {/* Complex Multi-tone Bark Gradients */}
              <linearGradient id="tree-bark-base" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1a0f05" />
                <stop offset="18%" stopColor="#3d1d08" />
                <stop offset="42%" stopColor="#78350f" />
                <stop offset="68%" stopColor="#92400e" />
                <stop offset="85%" stopColor="#451a03" />
                <stop offset="100%" stopColor="#1c0b02" />
              </linearGradient>

              <linearGradient id="trunk-woodgrain" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#78350f" />
                <stop offset="45%" stopColor="#b45309" />
                <stop offset="80%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#fef08a" />
              </linearGradient>

              {/* Foliage Gradients */}
              <linearGradient id="leaf-emerald" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#064e3b" />
                <stop offset="60%" stopColor="#059669" />
                <stop offset="100%" stopColor="#34d399" />
              </linearGradient>

              <linearGradient id="leaf-amber" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#78350f" />
                <stop offset="50%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#fef08a" />
              </linearGradient>

              <linearGradient id="leaf-sky" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#0369a1" />
                <stop offset="50%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#bae6fd" />
              </linearGradient>

              <linearGradient id="leaf-crimson" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#7f1d1d" />
                <stop offset="50%" stopColor="#ef4444" />
                <stop offset="100%" stopColor="#fca5a5" />
              </linearGradient>

              {/* Ground & Root Subterranean Glow */}
              <radialGradient id="soil-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.45" />
                <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
              </radialGradient>

              {/* Bioluminescent Glow Filters */}
              <filter id="tree-intense-glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="4" result="blur1" />
                <feGaussianBlur stdDeviation="2" result="blur2" />
                <feMerge>
                  <feMergeNode in="blur1" />
                  <feMergeNode in="blur2" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              <filter id="foliage-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* ===================================================================
                LAYER 1: BACKGROUND CANOPY FOLIAGE CLOUDS
                =================================================================== */}
            <g opacity="0.3" filter="url(#foliage-glow)">
              <circle cx="270" cy="65" r="58" fill="#064e3b" />
              <circle cx="230" cy="75" r="44" fill="#047857" />
              <circle cx="310" cy="75" r="44" fill="#047857" />
              <circle cx="270" cy="35" r="40" fill="#059669" />

              <circle cx="195" cy="180" r="38" fill="#064e3b" />
              <circle cx="165" cy="205" r="32" fill="#047857" />

              <circle cx="345" cy="180" r="38" fill="#064e3b" />
              <circle cx="375" cy="205" r="32" fill="#047857" />

              <circle cx="195" cy="335" r="34" fill="#064e3b" />
              <circle cx="345" cy="335" r="34" fill="#064e3b" />
            </g>

            {/* ===================================================================
                LAYER 2: SUBTERRANEAN ROOTS & SOIL FOUNDATION
                =================================================================== */}
            <g>
              <ellipse cx="270" cy="438" rx="130" ry="20" fill="url(#soil-glow)" />

              <path d="M 170 442 Q 220 454 270 454 Q 320 454 370 442" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3 3" fill="none" opacity="0.4" />
              <path d="M 190 450 Q 230 458 270 458 Q 310 458 350 450" stroke="#f59e0b" strokeWidth="0.8" strokeDasharray="2 3" fill="none" opacity="0.3" />

              {/* Far Left Root Buttress */}
              <path 
                d="M 255 410 C 230 420, 200 435, 170 448 C 150 455, 130 458, 110 460" 
                stroke="#451a03" strokeWidth="7" fill="none" strokeLinecap="round" 
              />
              <path 
                d="M 255 410 C 230 420, 200 435, 170 448 C 150 455, 130 458, 110 460" 
                stroke="#b45309" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.75"
              />
              <path d="M 185 440 Q 160 450 140 458" stroke="#78350f" strokeWidth="3" fill="none" strokeLinecap="round" />

              {/* Inner Left Root */}
              <path d="M 262 415 Q 235 432 205 456" stroke="#3d1d08" strokeWidth="5.5" fill="none" strokeLinecap="round" />
              <path d="M 262 415 Q 235 432 205 456" stroke="#f59e0b" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.8" />

              {/* Deep Central Taproot */}
              <path d="M 270 420 Q 270 440 268 460" stroke="#3d1d08" strokeWidth="6" fill="none" strokeLinecap="round" />
              <path d="M 270 420 Q 270 440 268 460" stroke="#fef08a" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.9" />

              {/* Inner Right Root */}
              <path d="M 278 415 Q 305 432 335 456" stroke="#3d1d08" strokeWidth="5.5" fill="none" strokeLinecap="round" />
              <path d="M 278 415 Q 305 432 335 456" stroke="#f59e0b" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.8" />

              {/* Far Right Root Buttress */}
              <path 
                d="M 285 410 C 310 420, 340 435, 370 448 C 390 455, 410 458, 430 460" 
                stroke="#451a03" strokeWidth="7" fill="none" strokeLinecap="round" 
              />
              <path 
                d="M 285 410 C 310 420, 340 435, 370 448 C 390 455, 410 458, 430 460" 
                stroke="#b45309" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.75"
              />
              <path d="M 355 440 Q 380 450 400 458" stroke="#78350f" strokeWidth="3" fill="none" strokeLinecap="round" />
            </g>

            {/* ===================================================================
                LAYER 3: GNARLED ORGANIC TRUNK SILHOUETTE & BARK
                =================================================================== */}
            <g>
              {/* Massive Flared Trunk Base */}
              <path 
                d="M 248 415 
                   C 254 365, 260 315, 262 265 
                   C 264 220, 266 185, 268 150 
                   C 272 150, 272 150, 272 150 
                   C 274 185, 276 220, 278 265 
                   C 280 315, 286 365, 292 415 
                   Z" 
                fill="url(#tree-bark-base)" 
              />

              {/* Organic Bark Grain Contours */}
              <path d="M 255 410 C 259 360, 263 310, 265 260 C 267 220, 268 180, 270 150" stroke="#1c0b02" strokeWidth="3.5" fill="none" opacity="0.8" />
              <path d="M 285 410 C 281 360, 277 310, 275 260 C 273 220, 272 180, 270 150" stroke="#1c0b02" strokeWidth="3.5" fill="none" opacity="0.8" />
              
              <path d="M 260 405 C 264 350, 267 300, 268 250 C 269 210, 269 170, 270 150" stroke="#78350f" strokeWidth="2.5" fill="none" opacity="0.75" />
              <path d="M 280 405 C 276 350, 273 300, 272 250 C 271 210, 271 170, 270 150" stroke="#92400e" strokeWidth="2.5" fill="none" opacity="0.75" />

              {/* Central Glowing Sap Conduit (Bioluminescent Vein) */}
              <path 
                d="M 270 420 C 270 355, 270 295, 270 235 C 270 185, 270 145, 270 110" 
                stroke="url(#trunk-woodgrain)" 
                strokeWidth="3.5" 
                fill="none" 
                filter="url(#tree-intense-glow)"
              />
              <path 
                d="M 270 420 C 270 355, 270 295, 270 235 C 270 185, 270 145, 270 110" 
                stroke="#ffffff" 
                strokeWidth="1" 
                fill="none" 
                opacity="0.9"
              />

              {/* Natural Tree Knots */}
              <g transform="translate(266, 340)">
                <ellipse cx="0" cy="0" rx="3.5" ry="5" fill="#1c0b02" stroke="#78350f" strokeWidth="1" />
                <ellipse cx="0" cy="0" rx="1.5" ry="2.5" fill="#0f0501" />
              </g>
              <g transform="translate(274, 230)">
                <ellipse cx="0" cy="0" rx="3" ry="4" fill="#1c0b02" stroke="#92400e" strokeWidth="1" />
                <ellipse cx="0" cy="0" rx="1.2" ry="2" fill="#0f0501" />
              </g>
            </g>

            {/* ===================================================================
                LAYER 4: 5 MAJOR ORGANIC BOUGHS & SECONDARY BRANCHLETS
                =================================================================== */}
            <g>
              {/* BRANCH: MEPCO (Lower Left: connected to 145, 350) */}
              <path 
                d="M 262 315 C 230 318, 195 338, 145 350" 
                stroke="#451a03" strokeWidth="11" fill="none" strokeLinecap="round" 
              />
              <path 
                d="M 262 315 C 230 318, 195 338, 145 350" 
                stroke="#78350f" strokeWidth="7" fill="none" strokeLinecap="round" 
              />
              <path 
                d="M 262 315 C 230 318, 195 338, 145 350" 
                stroke={activePatronId === 'mepco' ? '#f59e0b' : 'rgba(245, 158, 11, 0.45)'} 
                strokeWidth={activePatronId === 'mepco' ? '4' : '2'} 
                fill="none" 
                filter={activePatronId === 'mepco' ? 'url(#tree-intense-glow)' : undefined}
              />
              {/* Twigs */}
              <path d="M 215 322 Q 195 300 170 295" stroke="#522504" strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M 215 322 Q 195 300 170 295" stroke="#f59e0b" strokeWidth="1" fill="none" opacity="0.6" />

              <path d="M 185 340 Q 165 365 140 375" stroke="#522504" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M 185 340 Q 165 365 140 375" stroke="#f59e0b" strokeWidth="0.8" fill="none" opacity="0.6" />

              {/* BRANCH: SAEINDIA (Upper Left: connected to 145, 170) */}
              <path 
                d="M 266 205 C 230 195, 195 180, 145 170" 
                stroke="#451a03" strokeWidth="9.5" fill="none" strokeLinecap="round" 
              />
              <path 
                d="M 266 205 C 230 195, 195 180, 145 170" 
                stroke="#78350f" strokeWidth="6" fill="none" strokeLinecap="round" 
              />
              <path 
                d="M 266 205 C 230 195, 195 180, 145 170" 
                stroke={activePatronId === 'saeindia' ? '#38bdf8' : 'rgba(56, 189, 248, 0.45)'} 
                strokeWidth={activePatronId === 'saeindia' ? '4' : '2'} 
                fill="none" 
                filter={activePatronId === 'saeindia' ? 'url(#tree-intense-glow)' : undefined}
              />
              {/* Twigs */}
              <path d="M 220 195 Q 195 160 175 145" stroke="#522504" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M 220 195 Q 195 160 175 145" stroke="#38bdf8" strokeWidth="1" fill="none" opacity="0.6" />

              <path d="M 190 182 Q 170 210 148 220" stroke="#522504" strokeWidth="2.2" fill="none" strokeLinecap="round" />
              <path d="M 190 182 Q 170 210 148 220" stroke="#38bdf8" strokeWidth="0.8" fill="none" opacity="0.6" />

              {/* CROWN: PHOENIX (Apex Center: connected to 270, 66) */}
              <path 
                d="M 270 150 C 270 120, 270 90, 270 66" 
                stroke="#451a03" strokeWidth="11" fill="none" strokeLinecap="round" 
              />
              <path 
                d="M 270 150 C 270 120, 270 90, 270 66" 
                stroke="#78350f" strokeWidth="7" fill="none" strokeLinecap="round" 
              />
              <path 
                d="M 270 150 C 270 120, 270 90, 270 66" 
                stroke={activePatronId === 'phoenix-guild' ? '#f59e0b' : 'rgba(245, 158, 11, 0.5)'} 
                strokeWidth={activePatronId === 'phoenix-guild' ? '5' : '2.5'} 
                fill="none" 
                filter={activePatronId === 'phoenix-guild' ? 'url(#tree-intense-glow)' : undefined}
              />
              {/* Flanking Crown Boughs */}
              <path d="M 270 115 Q 235 80 215 60" stroke="#78350f" strokeWidth="4.5" fill="none" strokeLinecap="round" />
              <path d="M 270 115 Q 235 80 215 60" stroke="#f59e0b" strokeWidth="2" fill="none" opacity={activePatronId === 'phoenix-guild' ? '1' : '0.5'} />

              <path d="M 270 115 Q 305 80 325 60" stroke="#78350f" strokeWidth="4.5" fill="none" strokeLinecap="round" />
              <path d="M 270 115 Q 305 80 325 60" stroke="#f59e0b" strokeWidth="2" fill="none" opacity={activePatronId === 'phoenix-guild' ? '1' : '0.5'} />

              {/* BRANCH: ANSYS (Upper Right: connected to 395, 170) */}
              <path 
                d="M 274 205 C 310 195, 345 180, 395 170" 
                stroke="#451a03" strokeWidth="9.5" fill="none" strokeLinecap="round" 
              />
              <path 
                d="M 274 205 C 310 195, 345 180, 395 170" 
                stroke="#78350f" strokeWidth="6" fill="none" strokeLinecap="round" 
              />
              <path 
                d="M 274 205 C 310 195, 345 180, 395 170" 
                stroke={activePatronId === 'ansys' ? '#f59e0b' : 'rgba(245, 158, 11, 0.45)'} 
                strokeWidth={activePatronId === 'ansys' ? '4' : '2'} 
                fill="none" 
                filter={activePatronId === 'ansys' ? 'url(#tree-intense-glow)' : undefined}
              />
              {/* Twigs */}
              <path d="M 320 195 Q 345 160 365 145" stroke="#522504" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M 320 195 Q 345 160 365 145" stroke="#f59e0b" strokeWidth="1" fill="none" opacity="0.6" />

              <path d="M 350 182 Q 370 210 392 220" stroke="#522504" strokeWidth="2.2" fill="none" strokeLinecap="round" />
              <path d="M 350 182 Q 370 210 392 220" stroke="#f59e0b" strokeWidth="0.8" fill="none" opacity="0.6" />

              {/* BRANCH: SOLIDWORKS (Lower Right: connected to 395, 350) */}
              <path 
                d="M 278 315 C 310 318, 345 338, 395 350" 
                stroke="#451a03" strokeWidth="11" fill="none" strokeLinecap="round" 
              />
              <path 
                d="M 278 315 C 310 318, 345 338, 395 350" 
                stroke="#78350f" strokeWidth="7" fill="none" strokeLinecap="round" 
              />
              <path 
                d="M 278 315 C 310 318, 345 338, 395 350" 
                stroke={activePatronId === 'solidworks' ? '#ef4444' : 'rgba(239, 68, 68, 0.45)'} 
                strokeWidth={activePatronId === 'solidworks' ? '4' : '2'} 
                fill="none" 
                filter={activePatronId === 'solidworks' ? 'url(#tree-intense-glow)' : undefined}
              />
              {/* Twigs */}
              <path d="M 325 322 Q 345 300 370 295" stroke="#522504" strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M 325 322 Q 345 300 370 295" stroke="#ef4444" strokeWidth="1" fill="none" opacity="0.6" />

              <path d="M 355 340 Q 375 365 400 375" stroke="#522504" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M 355 340 Q 375 365 400 375" stroke="#ef4444" strokeWidth="0.8" fill="none" opacity="0.6" />
            </g>

            {/* ===================================================================
                LAYER 5: BOTANICAL LEAF CLUSTERS & GLOWING FOLIAGE
                =================================================================== */}
            <g filter="url(#foliage-glow)">
              {/* APEX CROWN FOLIAGE (Phoenix) */}
              {[
                { x: 245, y: 65, rot: -25, scale: 1.1 },
                { x: 270, y: 35, rot: 0, scale: 1.3 },
                { x: 295, y: 65, rot: 25, scale: 1.1 },
                { x: 220, y: 50, rot: -40, scale: 1.0 },
                { x: 320, y: 50, rot: 40, scale: 1.0 },
                { x: 260, y: 90, rot: -15, scale: 0.9 },
                { x: 280, y: 90, rot: 15, scale: 0.9 }
              ].map((pos, idx) => {
                const isCrownActive = activePatronId === 'phoenix-guild';
                return (
                  <g key={`crown-leaf-${idx}`} transform={`translate(${pos.x}, ${pos.y}) rotate(${pos.rot}) scale(${pos.scale})`}>
                    <path 
                      d="M 0 0 C -7 -10, -7 -18, 0 -24 C 7 -18, 7 -10, 0 0 Z" 
                      fill={isCrownActive ? 'url(#leaf-amber)' : 'url(#leaf-emerald)'} 
                      opacity={isCrownActive ? 0.95 : 0.75}
                    />
                    <path d="M 0 0 L 0 -22" stroke={isCrownActive ? '#ffffff' : '#a7f3d0'} strokeWidth="0.8" opacity="0.8" />
                  </g>
                );
              })}

              {/* BRANCH FOLIAGE: MEPCO */}
              {[
                { x: 170, y: 295, rot: -45, scale: 0.95 },
                { x: 195, y: 315, rot: -30, scale: 0.9 },
                { x: 140, y: 375, rot: 50, scale: 0.85 },
                { x: 165, y: 342, rot: 20, scale: 0.9 }
              ].map((pos, idx) => {
                const isActive = activePatronId === 'mepco';
                return (
                  <g key={`mepco-leaf-${idx}`} transform={`translate(${pos.x}, ${pos.y}) rotate(${pos.rot}) scale(${pos.scale})`}>
                    <path 
                      d="M 0 0 C -6 -8, -6 -15, 0 -20 C 6 -15, 6 -8, 0 0 Z" 
                      fill={isActive ? 'url(#leaf-amber)' : 'url(#leaf-emerald)'} 
                      opacity={isActive ? 0.95 : 0.7}
                    />
                    <path d="M 0 0 L 0 -18" stroke={isActive ? '#ffffff' : '#a7f3d0'} strokeWidth="0.7" opacity="0.7" />
                  </g>
                );
              })}

              {/* BRANCH FOLIAGE: SAEINDIA */}
              {[
                { x: 175, y: 145, rot: -35, scale: 0.95 },
                { x: 200, y: 175, rot: -20, scale: 0.9 },
                { x: 148, y: 220, rot: 45, scale: 0.85 },
                { x: 168, y: 188, rot: 15, scale: 0.9 }
              ].map((pos, idx) => {
                const isActive = activePatronId === 'saeindia';
                return (
                  <g key={`sae-leaf-${idx}`} transform={`translate(${pos.x}, ${pos.y}) rotate(${pos.rot}) scale(${pos.scale})`}>
                    <path 
                      d="M 0 0 C -6 -8, -6 -15, 0 -20 C 6 -15, 6 -8, 0 0 Z" 
                      fill={isActive ? 'url(#leaf-sky)' : 'url(#leaf-emerald)'} 
                      opacity={isActive ? 0.95 : 0.7}
                    />
                    <path d="M 0 0 L 0 -18" stroke={isActive ? '#ffffff' : '#a7f3d0'} strokeWidth="0.7" opacity="0.7" />
                  </g>
                );
              })}

              {/* BRANCH FOLIAGE: ANSYS */}
              {[
                { x: 365, y: 145, rot: 35, scale: 0.95 },
                { x: 340, y: 175, rot: 20, scale: 0.9 },
                { x: 392, y: 220, rot: -45, scale: 0.85 },
                { x: 372, y: 188, rot: -15, scale: 0.9 }
              ].map((pos, idx) => {
                const isActive = activePatronId === 'ansys';
                return (
                  <g key={`ansys-leaf-${idx}`} transform={`translate(${pos.x}, ${pos.y}) rotate(${pos.rot}) scale(${pos.scale})`}>
                    <path 
                      d="M 0 0 C -6 -8, -6 -15, 0 -20 C 6 -15, 6 -8, 0 0 Z" 
                      fill={isActive ? 'url(#leaf-amber)' : 'url(#leaf-emerald)'} 
                      opacity={isActive ? 0.95 : 0.7}
                    />
                    <path d="M 0 0 L 0 -18" stroke={isActive ? '#ffffff' : '#a7f3d0'} strokeWidth="0.7" opacity="0.7" />
                  </g>
                );
              })}

              {/* BRANCH FOLIAGE: SOLIDWORKS */}
              {[
                { x: 370, y: 295, rot: 45, scale: 0.95 },
                { x: 345, y: 315, rot: 30, scale: 0.9 },
                { x: 400, y: 375, rot: -50, scale: 0.85 },
                { x: 375, y: 342, rot: -20, scale: 0.9 }
              ].map((pos, idx) => {
                const isActive = activePatronId === 'solidworks';
                return (
                  <g key={`sw-leaf-${idx}`} transform={`translate(${pos.x}, ${pos.y}) rotate(${pos.rot}) scale(${pos.scale})`}>
                    <path 
                      d="M 0 0 C -6 -8, -6 -15, 0 -20 C 6 -15, 6 -8, 0 0 Z" 
                      fill={isActive ? 'url(#leaf-crimson)' : 'url(#leaf-emerald)'} 
                      opacity={isActive ? 0.95 : 0.7}
                    />
                    <path d="M 0 0 L 0 -18" stroke={isActive ? '#ffffff' : '#a7f3d0'} strokeWidth="0.7" opacity="0.7" />
                  </g>
                );
              })}
            </g>

            {/* ===================================================================
                LAYER 6: CONTINUOUS ANIMATED SAP PHOTON (ENERGY SURGE TO ACTIVE BRANCH)
                =================================================================== */}
            <circle r="4.5" fill="#ffffff" filter="url(#tree-intense-glow)">
              <animateMotion 
                dur="1.7s" 
                repeatCount="indefinite"
                path={
                  activePatronId === 'mepco' ? 'M 270 440 C 270 380, 268 335, 262 315 C 230 318, 195 338, 145 350' :
                  activePatronId === 'saeindia' ? 'M 270 440 C 270 330, 268 250, 266 205 C 230 195, 195 180, 145 170' :
                  activePatronId === 'phoenix-guild' ? 'M 270 440 C 270 300, 270 160, 270 66' :
                  activePatronId === 'ansys' ? 'M 270 440 C 270 330, 272 250, 274 205 C 310 195, 345 180, 395 170' :
                  'M 270 440 C 270 380, 272 335, 278 315 C 310 318, 345 338, 395 350'
                }
              />
            </circle>

            {/* Floating Spores */}
            <circle cx="210" cy="110" r="1.5" fill="#fef08a" opacity="0.8">
              <animate attributeName="cy" values="110;95;110" dur="4s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.3;0.9;0.3" dur="4s" repeatCount="indefinite" />
            </circle>
            <circle cx="330" cy="130" r="1.8" fill="#bae6fd" opacity="0.8">
              <animate attributeName="cy" values="130;115;130" dur="3.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.4;1;0.4" dur="3.5s" repeatCount="indefinite" />
            </circle>
            <circle cx="230" cy="260" r="1.5" fill="#f59e0b" opacity="0.7">
              <animate attributeName="cy" values="260;245;260" dur="5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.2;0.8;0.2" dur="5s" repeatCount="indefinite" />
            </circle>
            <circle cx="310" cy="280" r="1.6" fill="#fca5a5" opacity="0.7">
              <animate attributeName="cy" values="280;262;280" dur="4.2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.3;0.85;0.3" dur="4.2s" repeatCount="indefinite" />
            </circle>

            {/* ===================================================================
                LAYER 7: 5 INTERACTIVE PATRON NODE CAPSULES
                Clean names alone (no numbers), mathematically resting on branch tips!
                =================================================================== */}

            {/* NODE: MEPCO (Lower Left: x=20..145, y=325..375) */}
            <g 
              className="cursor-pointer group"
              onClick={() => {
                soundEngine.playClick();
                setActivePatronId('mepco');
              }}
            >
              {activePatronId === 'mepco' && (
                <rect x="18" y="323" width="129" height="54" rx="12" fill="none" stroke="#f59e0b" strokeWidth="2" opacity="0.45" filter="url(#tree-intense-glow)" />
              )}
              <rect 
                x="20" y="325" width="125" height="50" rx="10"
                fill={activePatronId === 'mepco' ? '#14110b' : '#0a0a0c'}
                stroke={activePatronId === 'mepco' ? '#f59e0b' : 'rgba(255,255,255,0.22)'}
                strokeWidth={activePatronId === 'mepco' ? '2' : '1'}
              />
              <rect x="27" y="333" width="34" height="34" rx="7" fill="#ffffff" />
              <image href="/assets/images/patrons/mepco-clean.png" x="29" y="335" width="30" height="30" preserveAspectRatio="xMidYMid meet" />
              <text x="70" y="350" dominantBaseline="middle" fill="#f59e0b" fontSize="13" fontFamily="monospace" fontWeight="bold">Mepco</text>
              <circle cx="137" cy="333" r="2.5" fill={activePatronId === 'mepco' ? '#f59e0b' : 'rgba(255,255,255,0.2)'} />
            </g>

            {/* NODE: SAEINDIA (Upper Left: x=20..145, y=145..195) */}
            <g 
              className="cursor-pointer group"
              onClick={() => {
                soundEngine.playClick();
                setActivePatronId('saeindia');
              }}
            >
              {activePatronId === 'saeindia' && (
                <rect x="18" y="143" width="129" height="54" rx="12" fill="none" stroke="#38bdf8" strokeWidth="2" opacity="0.45" filter="url(#tree-intense-glow)" />
              )}
              <rect 
                x="20" y="145" width="125" height="50" rx="10"
                fill={activePatronId === 'saeindia' ? '#0b1318' : '#0a0a0c'}
                stroke={activePatronId === 'saeindia' ? '#38bdf8' : 'rgba(255,255,255,0.22)'}
                strokeWidth={activePatronId === 'saeindia' ? '2' : '1'}
              />
              <rect x="27" y="153" width="34" height="34" rx="7" fill="#ffffff" />
              <image href="/assets/images/patrons/saeindia-clean.png" x="29" y="155" width="30" height="30" preserveAspectRatio="xMidYMid meet" />
              <text x="68" y="170" dominantBaseline="middle" fill="#38bdf8" fontSize="12" fontFamily="monospace" fontWeight="bold">SAEINDIA</text>
              <circle cx="137" cy="153" r="2.5" fill={activePatronId === 'saeindia' ? '#38bdf8' : 'rgba(255,255,255,0.2)'} />
            </g>

            {/* CROWN: PHOENIX (Apex Center: x=195..345, y=16..66) */}
            <g 
              className="cursor-pointer group"
              onClick={() => {
                soundEngine.playClick();
                setActivePatronId('phoenix-guild');
              }}
            >
              {activePatronId === 'phoenix-guild' && (
                <rect x="193" y="14" width="154" height="54" rx="12" fill="none" stroke="#f59e0b" strokeWidth="2.5" opacity="0.5" filter="url(#tree-intense-glow)" />
              )}
              <rect 
                x="195" y="16" width="150" height="50" rx="10"
                fill={activePatronId === 'phoenix-guild' ? '#1c1306' : '#0a0a0c'}
                stroke={activePatronId === 'phoenix-guild' ? '#f59e0b' : 'rgba(255,255,255,0.25)'}
                strokeWidth={activePatronId === 'phoenix-guild' ? '2.5' : '1'}
              />
              <rect x="205" y="24" width="34" height="34" rx="7" fill="#ffffff" />
              <image href="/assets/images/patrons/phoenix-crest-clean.png" x="207" y="26" width="30" height="30" preserveAspectRatio="xMidYMid meet" />
              <text x="248" y="41" dominantBaseline="middle" fill="#f59e0b" fontSize="13" fontFamily="monospace" fontWeight="bold">Phoenix</text>
              <circle cx="337" cy="24" r="2.5" fill={activePatronId === 'phoenix-guild' ? '#f59e0b' : 'rgba(255,255,255,0.2)'} />
            </g>

            {/* NODE: ANSYS (Upper Right: x=395..520, y=145..195) */}
            <g 
              className="cursor-pointer group"
              onClick={() => {
                soundEngine.playClick();
                setActivePatronId('ansys');
              }}
            >
              {activePatronId === 'ansys' && (
                <rect x="393" y="143" width="129" height="54" rx="12" fill="none" stroke="#f59e0b" strokeWidth="2" opacity="0.45" filter="url(#tree-intense-glow)" />
              )}
              <rect 
                x="395" y="145" width="125" height="50" rx="10"
                fill={activePatronId === 'ansys' ? '#14110b' : '#0a0a0c'}
                stroke={activePatronId === 'ansys' ? '#f59e0b' : 'rgba(255,255,255,0.22)'}
                strokeWidth={activePatronId === 'ansys' ? '2' : '1'}
              />
              <rect x="402" y="153" width="34" height="34" rx="7" fill="#ffffff" />
              <image href="/assets/images/patrons/ansys-clean.png" x="404" y="155" width="30" height="30" preserveAspectRatio="xMidYMid meet" />
              <text x="445" y="170" dominantBaseline="middle" fill="#f59e0b" fontSize="13" fontFamily="monospace" fontWeight="bold">ANSYS</text>
              <circle cx="512" cy="153" r="2.5" fill={activePatronId === 'ansys' ? '#f59e0b' : 'rgba(255,255,255,0.2)'} />
            </g>

            {/* NODE: SOLIDWORKS (Lower Right: x=395..520, y=325..375) */}
            <g 
              className="cursor-pointer group"
              onClick={() => {
                soundEngine.playClick();
                setActivePatronId('solidworks');
              }}
            >
              {activePatronId === 'solidworks' && (
                <rect x="393" y="323" width="129" height="54" rx="12" fill="none" stroke="#ef4444" strokeWidth="2" opacity="0.45" filter="url(#tree-intense-glow)" />
              )}
              <rect 
                x="395" y="325" width="125" height="50" rx="10"
                fill={activePatronId === 'solidworks' ? '#170909' : '#0a0a0c'}
                stroke={activePatronId === 'solidworks' ? '#ef4444' : 'rgba(255,255,255,0.22)'}
                strokeWidth={activePatronId === 'solidworks' ? '2' : '1'}
              />
              <rect x="402" y="333" width="34" height="34" rx="7" fill="#ffffff" />
              <image href="/assets/images/patrons/solidworks-clean.png" x="404" y="335" width="30" height="30" preserveAspectRatio="xMidYMid meet" />
              <text x="443" y="350" dominantBaseline="middle" fill="#ef4444" fontSize="11" fontFamily="monospace" fontWeight="bold">Solidworks</text>
              <circle cx="512" cy="333" r="2.5" fill={activePatronId === 'solidworks' ? '#ef4444' : 'rgba(255,255,255,0.2)'} />
            </g>

          </svg>

        </div>

        {/* =========================================================================
            RIGHT 6 COLS: STREAMLINED PATRON PROFILE CARD
            Clean sequence: Header -> Logo & Expanded Copy -> Pure Image -> Specs -> Footer
            ========================================================================= */}
        <div className="lg:col-span-6 relative rounded-2xl border border-white/15 bg-[#080a10]/95 backdrop-blur-2xl shadow-2xl p-4 sm:p-5 text-left flex flex-col justify-between lg:h-full lg:min-h-[480px] gap-3 overflow-hidden pointer-events-auto">
          
          {/* Ambient Subtle Radial Accent */}
          <div 
            className="absolute -top-16 -right-16 w-56 h-56 rounded-full blur-[90px] pointer-events-none opacity-20 transition-all duration-500"
            style={{ backgroundColor: activePatron.themeColor }}
          />

          {/* 1. TOP BAR: CATEGORY & VERIFIED ROLE BADGE */}
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10 relative z-10 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: activePatron.themeColor }} />
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest truncate" style={{ color: activePatron.themeColor }}>
                {activePatron.category}
              </span>
            </div>

            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[9.5px] font-mono font-semibold text-emerald-400 shrink-0">
              <ShieldCheck className="w-3 h-3" />
              <span>{activePatron.badge}</span>
            </span>
          </div>

          {/* 2. CREST & TITLE */}
          <div className="flex items-center gap-3.5 relative z-10 shrink-0">
            <div className="w-14 h-14 rounded-xl bg-white p-2 flex items-center justify-center shadow-md ring-1 ring-white/20 shrink-0">
              <img 
                src={activePatron.logo} 
                alt={activePatron.title}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="min-w-0 flex-1 space-y-0.5">
              <h3 className="font-['Space_Grotesk'] text-base sm:text-[17px] font-bold text-white tracking-tight leading-snug">
                {activePatron.officialName}
              </h3>
              <p className="font-mono text-[10px] font-medium truncate" style={{ color: activePatron.themeColor }}>
                {activePatron.tagline}
              </p>
            </div>
          </div>

          {/* 3. EXPANDED JUSTIFIED OVERVIEW */}
          <p
            className="text-justify-word font-sans text-xs sm:text-[12.5px] text-neutral-300 leading-relaxed relative z-10 shrink-0"
            style={{ textAlign: 'justify', textJustify: 'inter-word', hyphens: 'none', WebkitHyphens: 'none', wordBreak: 'normal', overflowWrap: 'normal' }}
          >
            {activePatron.desc}
          </p>

          {/* 4. DEDICATED SHOWCASE IMAGE DIRECTLY BELOW CONTENT */}
          <div className="relative flex-1 min-h-[175px] rounded-xl overflow-hidden border border-white/15 bg-black group z-10">
            <img
              src={activePatron.showcaseImage}
              alt={activePatron.showcaseAlt}
              className={`w-full h-full object-cover ${activePatron.showcasePosition || 'object-center'} ${
                activePatron.showcaseDimmed ? 'brightness-[0.52] contrast-[1.06]' : ''
              } group-hover:scale-105 transition-transform duration-700`}
            />
            {activePatron.showcaseDimmed && (
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/30 to-black/45 pointer-events-none flex items-center justify-center">
                {activePatron.showcaseCenterText && (
                  <div className="flex flex-col items-center gap-1.5">
                    <span className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-bold tracking-[0.32em] pl-[0.32em] text-white uppercase drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
                      {activePatron.showcaseCenterText}
                    </span>
                    <div className="w-16 h-0.5 rounded-full bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-90" />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 5. UNIFIED 3-COLUMN CREDENTIALS STRIP */}
          <div className="grid grid-cols-3 divide-x divide-white/10 rounded-xl border border-white/10 bg-white/[0.025] relative z-10 overflow-hidden shrink-0">
            {activePatron.specs.map((spec, sIdx) => (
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
              {activePatron.footerNote}
            </span>

            <div className="flex items-center gap-2 shrink-0">
              {activePatron.url.startsWith('/') ? (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onNavigate(activePatron.url);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-amber-500/40 bg-amber-500/15 hover:bg-amber-500 hover:text-black text-amber-300 font-mono text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer"
                >
                  <span>{activePatron.urlLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <a
                  href={activePatron.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-amber-500/40 bg-amber-500/15 hover:bg-amber-500 hover:text-black text-amber-300 font-mono text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer"
                >
                  <span>{activePatron.urlLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

        </div>

      </div>

      {/* =======================================================================
          BOTTOM CENTERED PARTNERSHIPS ACTION (MATCHES STEP 02 DOCK BASELINE)
          ======================================================================= */}
      <div className="flex items-center justify-center pt-2.5 pb-0.5 mt-3 border-t border-white/10 z-20 pointer-events-auto shrink-0">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onNavigate('/partnerships');
          }}
          className="px-5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(245,158,11,0.28)] flex items-center gap-2 cursor-pointer group"
        >
          <span>Explore All Partnerships</span>
          <ArrowUpRight className="w-4 h-4 text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>

    </div>
  );
};
