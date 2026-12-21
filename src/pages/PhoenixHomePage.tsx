import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronRight, 
  ChevronLeft, 
  ArrowUpRight, 
  Zap, 
  Clock, 
  Megaphone,
  Sparkles,
  Layers,
  Compass,
  Plane,
  Car,
  Cpu,
  Award,
  ShieldCheck,
  Building2,
  CheckCircle2
} from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';
import { Navbar } from '../components/Navbar';
import { HolographicInteractiveDeck } from '../components/home/HolographicInteractiveDeck';
import { StrategicPatronsNexus } from '../components/home/StrategicPatronsNexus';
import { ProjectUndertakingsHangar } from '../components/home/ProjectUndertakingsHangar';

interface PhoenixHomePageProps {
  onNavigate: (path: string) => void;
  onOpenReactionModal: () => void;
  onOpenBrochureModal: () => void;
  onOpenLoginModal: () => void;
}

export const PhoenixHomePage: React.FC<PhoenixHomePageProps> = ({
  onNavigate,
  onOpenReactionModal,
  onOpenBrochureModal,
  onOpenLoginModal
}) => {
  // 5 Interactive Stops:
  // 1 = Opening Hero & PIT Docks (START / 05)
  // 2 = About Us (02 / 05)
  // 3 = Patrons & Strategic Alliances (03 / 05)
  // 4 = Projects & Undertakings (04 / 05)
  // 5 = Event Participation 2027 (05 / 05)
  const [currentStop, setCurrentStop] = useState<number>(() => {
    try {
      const saved = sessionStorage.getItem('phoenix_current_stop');
      if (saved) {
        const parsed = parseInt(saved, 10);
        if (parsed >= 1 && parsed <= 5) return parsed;
      }
    } catch {}
    return 1;
  });
  const totalStops = 5;
  const [bgVideoAvailable, setBgVideoAvailable] = useState<boolean>(true);

  // Persist active stop across route changes without autonomous resets
  useEffect(() => {
    try {
      sessionStorage.setItem('phoenix_current_stop', String(currentStop));
    } catch {}
  }, [currentStop]);

  // Status text based on current stop
  const getStatusText = () => {
    switch (currentStop) {
      case 1: return 'RACE READY';
      case 2: return 'ABOUT US';
      case 3: return 'STRATEGIC ALLIANCES';
      case 4: return 'PROJECT UNDERTAKINGS';
      case 5: return 'PIT LANE';
      default: return 'RACE READY';
    }
  };

  const getStopPillLabel = () => {
    switch (currentStop) {
      case 1: return '01 / 05';
      case 2: return '02 / 05';
      case 3: return '03 / 05';
      case 4: return '04 / 05';
      case 5: return '05 / 05';
      default: return '01 / 05';
    }
  };

  // Timestamp-based scroll throttling (immune to inertia skips & deadlocks)
  const lastScrollTimeRef = useRef(0);

  const goToNextStop = () => {
    setCurrentStop((prev) => {
      if (prev < totalStops) {
        soundEngine.playClick();
        return prev + 1;
      }
      return prev;
    });
  };

  const goToPrevStop = () => {
    setCurrentStop((prev) => {
      if (prev > 1) {
        soundEngine.playClick();
        return prev - 1;
      }
      return prev;
    });
  };

  // Calibrated 1-swipe = 1-stop trackpad controller using smoothed velocity & active-motion gating
  useEffect(() => {
    let deltaAccumulator = 0;
    let accResetTimer: ReturnType<typeof setTimeout> | null = null;
    let gestureConsumed = false;
    let lockedUntil = 0;
    let lastDir = 0;
    let lastActiveTime = 0;
    let emaAbsDelta = 0;

    const handleWheel = (e: WheelEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'CANVAS' || target.closest('[data-phoenix-ai-panel="true"]'))) {
        return;
      }

      // Allow scrolling inside Stops 02-04 on smaller screens when content overflows vertically
      const scrollableStop = target?.closest('[data-stop-scroll="true"]') as HTMLElement | null;
      if (scrollableStop && scrollableStop.scrollHeight > scrollableStop.clientHeight + 4) {
        const atTop = scrollableStop.scrollTop <= 2;
        const atBottom =
          scrollableStop.scrollTop + scrollableStop.clientHeight >= scrollableStop.scrollHeight - 2;
        if ((e.deltaY > 0 && !atBottom) || (e.deltaY < 0 && !atTop)) {
          deltaAccumulator = 0;
          return;
        }
      }

      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.4) {
        return;
      }

      const now = Date.now();
      const absDelta = Math.abs(e.deltaY);
      const dir = Math.sign(e.deltaY);
      if (absDelta < 1.5 || dir === 0) return;

      emaAbsDelta = emaAbsDelta === 0 ? absDelta : emaAbsDelta * 0.65 + absDelta * 0.35;

      // Active motion gap > 130ms (ignoring tiny < 7px macOS momentum dust) signals finger lift / new swipe
      const activeGap = now - lastActiveTime;
      if (absDelta >= 7) {
        lastActiveTime = now;
      }

      if (now < lockedUntil) {
        deltaAccumulator = 0;
        return;
      }

      if (gestureConsumed) {
        const isOppositeDir = dir !== lastDir && absDelta >= 10;
        const isVelocitySurge = absDelta >= 22 && absDelta > emaAbsDelta * 1.9;
        const isCleanPause = activeGap > 130 && absDelta >= 7;

        if (!isOppositeDir && !isVelocitySurge && !isCleanPause) {
          deltaAccumulator = 0;
          return;
        }
        gestureConsumed = false;
        deltaAccumulator = 0;
      }

      deltaAccumulator += e.deltaY;

      if (accResetTimer) clearTimeout(accResetTimer);
      accResetTimer = setTimeout(() => {
        deltaAccumulator = 0;
      }, 180);

      // Threshold 36: responsive to a single Mac trackpad swipe or mouse notch, filters accidental micro-brushes
      if (Math.abs(deltaAccumulator) >= 36) {
        const triggerDir = deltaAccumulator > 0 ? 1 : -1;
        deltaAccumulator = 0;
        gestureConsumed = true;
        lastDir = triggerDir;
        lockedUntil = now + 680;
        lastActiveTime = now;
        lastScrollTimeRef.current = now;

        if (triggerDir > 0) {
          goToNextStop();
        } else {
          goToPrevStop();
        }
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    return () => {
      window.removeEventListener('wheel', handleWheel);
      if (accResetTimer) clearTimeout(accResetTimer);
    };
  }, [totalStops]);

  const stopLayerClass = (stopNumber: number) => {
    const base =
      'absolute inset-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform]';
    if (currentStop === stopNumber) {
      return `${base} opacity-100 translate-y-0 scale-100 pointer-events-auto z-20`;
    }
    if (currentStop > stopNumber) {
      return `${base} opacity-0 -translate-y-4 scale-[0.988] pointer-events-none z-10`;
    }
    return `${base} opacity-0 translate-y-4 scale-[0.988] pointer-events-none z-10`;
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable ||
          target.closest('[data-phoenix-ai-panel="true"]'))
      ) {
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
        goToNextStop();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
        goToPrevStop();
      } else if (e.key === 'Home') {
        setCurrentStop(1);
      } else if (e.key === 'End') {
        setCurrentStop(totalStops);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [totalStops]);

  // Touch swipe navigation for trackpads and mobile devices
  useEffect(() => {
    let touchStartY = 0;

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches && e.touches.length > 0) {
        touchStartY = e.touches[0].clientY;
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const scrollableStop = (e.target as HTMLElement | null)?.closest('[data-stop-scroll="true"]') as HTMLElement | null;
      if (scrollableStop && scrollableStop.scrollHeight > scrollableStop.clientHeight + 4) {
        const atTop = scrollableStop.scrollTop <= 2;
        const atBottom =
          scrollableStop.scrollTop + scrollableStop.clientHeight >= scrollableStop.scrollHeight - 2;
        if ((e.changedTouches?.[0] && touchStartY - e.changedTouches[0].clientY > 0 && !atBottom) ||
            (e.changedTouches?.[0] && touchStartY - e.changedTouches[0].clientY < 0 && !atTop)) {
          return;
        }
      }
      if (e.changedTouches && e.changedTouches.length > 0) {
        const touchEndY = e.changedTouches[0].clientY;
        const diffY = touchStartY - touchEndY;
        if (Math.abs(diffY) >= 24) {
          if (diffY > 0) {
            goToNextStop();
          } else {
            goToPrevStop();
          }
        }
      }
    };

    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [totalStops]);

  // Stop 03 Strategic Patrons is cleanly encapsulated in <StrategicPatronsNexus />
  // Stop 04 Project Undertakings is cleanly encapsulated in <ProjectUndertakingsHangar />

  return (
    <main className="relative w-screen h-screen min-h-[640px] bg-black text-[#f7f6f2] overflow-hidden select-none font-mono">
      
      {/* =========================================================================
          BACKGROUND LAYER: PERSISTENT CONTINUOUS VIDEO RUNNING ACROSS ALL STOPS
          ========================================================================= */}
      <div className="absolute inset-0 z-0 bg-black overflow-hidden pointer-events-none">
        
        {/* The video plays continuously and never unmounts across all scrolls */}
        {bgVideoAvailable && (
          <video
            autoPlay
            loop
            muted
            playsInline
            onError={() => setBgVideoAvailable(false)}
            className="absolute inset-0 w-full h-full object-cover opacity-90 transition-opacity duration-700 pointer-events-none"
          >
            <source src="/background-video.mp4" type="video/mp4" />
            <source src="/background.mov" type="video/quicktime" />
          </video>
        )}

        {/* Ambient tint overlay for optimal HUD legibility across stops (pure GPU opacity without video blur stutter) */}
        <div
          className={`absolute inset-0 transition-colors duration-500 pointer-events-none ${
            currentStop === 1
              ? 'bg-black/25'
              : currentStop === 2
                ? 'bg-black/90'
                : 'bg-black/75'
          }`}
        />

        {/* Subtle radial vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.85)_100%)] pointer-events-none" />
      </div>

      {/* =========================================================================
          TOP NAVBAR: CONSTANT BRANDING & NAVIGATION ACROSS ALL PAGES
          ========================================================================= */}
      <Navbar
        currentPath="/"
        onNavigate={onNavigate}
        onOpenLoginModal={onOpenLoginModal}
        onHomeClick={() => setCurrentStop(1)}
        homeActive={currentStop === 1}
        variant="transparent"
      />

      {/* =========================================================================
          TOP LEFT TELEMETRY: STATUS (Rendered ONLY on Full-Bleed Stops 01 & 05)
          Prevents overlapping the interactive boxes on Stops 02, 03, and 04
          ========================================================================= */}
      {(currentStop === 1 || currentStop === 5) && (
        <div className="fixed top-20 left-6 sm:left-10 z-30 pointer-events-none text-left space-y-1 animate-fade-in">
          <span className="text-[9px] text-white/40 tracking-[0.25em] uppercase block">
            STATUS
          </span>
          <span className="text-xs font-black tracking-widest text-white uppercase block">
            {getStatusText()}
          </span>
        </div>
      )}

      {/* =========================================================================
          BOTTOM LEFT TELEMETRY: SECTOR 01 (Rendered on Stops 01 & 05)
          ========================================================================= */}
      {(currentStop === 1 || currentStop === 5) && (
        <div className="fixed bottom-8 left-6 sm:left-10 z-30 pointer-events-none text-left space-y-1 animate-fade-in">
          <span className="text-[9px] text-white/40 tracking-[0.25em] uppercase block">
            SECTOR
          </span>
          <span className="text-sm font-black tracking-widest text-white uppercase block">
            01
          </span>
        </div>
      )}

      {/* =========================================================================
          STOP 01: OPENING HERO CARD (SILKY IN-PLACE CROSSFADE)
          ========================================================================= */}
      <div className={`${stopLayerClass(1)} flex flex-col items-center justify-center text-center px-5 pointer-events-none`}>
        <div className="absolute w-[340px] sm:w-[600px] h-[220px] sm:h-[300px] bg-red-600/20 rounded-full blur-[90px] sm:blur-[100px] pointer-events-none" />

        <p className="relative text-[10.5px] sm:text-sm font-sans tracking-[0.18em] sm:tracking-[0.25em] text-white/80 uppercase mb-3 sm:mb-4 drop-shadow-md max-w-[92vw] leading-relaxed">
          Mepco Schlenk Engineering College (Autonomous), Sivakasi
        </p>

        <h1 className="relative font-anton text-7xl sm:text-9xl md:text-[130px] tracking-[0.06em] text-white uppercase drop-shadow-[0_0_40px_rgba(255,255,255,0.3)] leading-none my-2">
          PHOENIX
        </h1>

        <p className="relative text-[11px] sm:text-sm font-sans tracking-[0.1em] sm:tracking-[0.2em] text-white/85 mt-3 sm:mt-4 sm:whitespace-nowrap max-w-[92vw] leading-relaxed drop-shadow-md">
          An Official Team Operating under the SAEINDIA Collegiate Club
        </p>
      </div>

      {/* =========================================================================
          STOP 02 / 05: INNOVATIVE HOLOGRAPHIC 3D DECK
          ========================================================================= */}
      <div
        data-stop-scroll="true"
        className={`${stopLayerClass(2)} flex items-start lg:items-center justify-center overflow-y-auto lg:overflow-hidden overscroll-contain pt-20 pb-28 lg:pt-16 lg:pb-8 px-4 sm:px-6 lg:px-8`}
      >
        <HolographicInteractiveDeck onNavigate={onNavigate} />
      </div>

      {/* =========================================================================
          STOP 03 / 05: STRATEGIC ALLIANCES & PATRONS
          ========================================================================= */}
      <div
        data-stop-scroll="true"
        className={`${stopLayerClass(3)} flex items-start lg:items-center justify-center overflow-y-auto lg:overflow-hidden overscroll-contain pt-20 pb-28 lg:pt-16 lg:pb-8 px-4 sm:px-6 lg:px-8`}
      >
        <StrategicPatronsNexus onNavigate={onNavigate} />
      </div>

      {/* =========================================================================
          STOP 04 / 05: PROJECT UNDERTAKINGS
          ========================================================================= */}
      <div
        data-stop-scroll="true"
        className={`${stopLayerClass(4)} flex items-start lg:items-center justify-center overflow-y-auto lg:overflow-hidden overscroll-contain pt-20 pb-28 lg:pt-16 lg:pb-8 px-4 sm:px-6 lg:px-8`}
      >
        <ProjectUndertakingsHangar onNavigate={onNavigate} />
      </div>

      {/* =========================================================================
          STOP 05 / 05: EVENT PARTICIPATION 2027
          ========================================================================= */}
      <div className={`${stopLayerClass(5)} flex flex-col items-center justify-center p-4 sm:p-8`}>
          
          {/* Dynamic Glowing Speed Loop (Red Ellipse SVG encircling the center) */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 overflow-hidden">
            <svg 
              className="w-[540px] sm:w-[900px] lg:w-[1100px] h-[300px] sm:h-[460px] lg:h-[550px] max-w-none animate-speed-loop opacity-70"
              viewBox="0 0 1000 500" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <ellipse 
                cx="500" 
                cy="250" 
                rx="460" 
                ry="170" 
                transform="rotate(-5 500 250)" 
                stroke="url(#speed-gradient)" 
                strokeWidth="4" 
              />
              <defs>
                <linearGradient id="speed-gradient" x1="50" y1="250" x2="950" y2="250" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#ef4444" stopOpacity="0.1" />
                  <stop offset="0.3" stopColor="#ef4444" stopOpacity="0.9" />
                  <stop offset="0.7" stopColor="#f59e0b" stopOpacity="0.9" />
                  <stop offset="1" stopColor="#ef4444" stopOpacity="0.2" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Left Checkered Racing Grid Banner Decal */}
          <div className="absolute left-6 sm:left-14 top-1/2 -translate-y-1/2 z-10 opacity-30 pointer-events-none hidden md:block">
            <div className="w-36 h-48 bg-checkered-racing transform -skew-y-12 mask-radial" />
          </div>

          {/* Center Card Content */}
          <div className="relative z-20 flex flex-col items-center text-center max-w-4xl space-y-4">
            
            {/* Top Badge: /// PHOENIX */}
            <div className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-black/80 border border-amber-500/60 shadow-[0_0_20px_rgba(245,158,11,0.35)] backdrop-blur-md">
              <span className="text-amber-500 font-black tracking-widest text-sm">///</span>
              <span className="font-anton text-base sm:text-lg tracking-widest text-white uppercase">
                PHOENIX
              </span>
            </div>

            {/* Giant Fluid Typography: Want to Explore more? */}
            <div className="relative my-2 px-2">
              <h2 className="font-racing-italics text-4xl sm:text-7xl md:text-8xl lg:text-[96px] tracking-tight text-white uppercase italic drop-shadow-[0_0_45px_rgba(255,255,255,0.4)] leading-tight">
                Want to Explore more?
              </h2>
            </div>



            <p className="font-sans text-xs sm:text-sm text-white/75 max-w-xl mx-auto leading-relaxed font-normal">
              Discover the multidisciplinary engineering guild behind Team Phoenix, or explore our latest press dispatches, publications, and media relations.
            </p>

            {/* Action Buttons: Exactly Two - About Our Guild & External Relations (Media) */}
            <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('/about');
                }}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-amber-500 text-black hover:bg-white transition-all font-mono text-xs sm:text-[13px] font-black tracking-widest uppercase shadow-[0_0_30px_rgba(245,158,11,0.5)] cursor-pointer active:scale-95"
              >
                <Compass className="w-4 h-4 text-black" />
                <span>ABOUT OUR GUILD</span>
                <ArrowUpRight className="w-4 h-4 text-black" />
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('/media');
                }}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-black/80 border border-white/30 text-white hover:border-amber-500 hover:text-amber-500 transition-all font-mono text-xs sm:text-[13px] font-black tracking-widest uppercase backdrop-blur-md cursor-pointer active:scale-95 shadow-lg"
              >
                <Megaphone className="w-4 h-4 text-amber-500" />
                <span>EXTERNAL RELATIONS</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

      {/* =========================================================================
          BOTTOM RIGHT: CLEAN STOP CONTROLLER PILL (< STOP 01 / 05 >)
          ========================================================================= */}
      <div className="fixed bottom-6 right-6 sm:bottom-8 sm:right-10 z-30 pointer-events-auto flex items-center">
        <div className="flex items-center gap-2 rounded-full border border-white/20 bg-black/85 px-3 py-1.5 backdrop-blur-xl shadow-2xl">
          <button
            type="button"
            disabled={currentStop === 1}
            onClick={goToPrevStop}
            aria-label="Previous stop"
            className={`p-1.5 rounded-full transition-all ${
              currentStop === 1 
                ? 'text-white/20 cursor-not-allowed' 
                : 'text-white hover:text-amber-500 hover:bg-white/10 active:scale-90 cursor-pointer'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex flex-col items-center px-2.5 leading-none">
            <span className="text-[7px] text-white/50 tracking-[0.2em] uppercase font-bold block mb-0.5">
              {currentStop === totalStops ? 'ADVANCING' : 'STOP'}
            </span>
            <span className="text-[11px] font-black tracking-widest text-white whitespace-nowrap">
              0{currentStop} / 0{totalStops}
            </span>
          </div>

          <button
            type="button"
            disabled={currentStop === totalStops}
            onClick={goToNextStop}
            aria-label="Next stop"
            className={`p-1.5 rounded-full transition-all ${
              currentStop === totalStops 
                ? 'text-white/20 cursor-not-allowed' 
                : 'text-white hover:text-amber-500 hover:bg-white/10 active:scale-90 cursor-pointer'
            }`}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </main>
  );
};
