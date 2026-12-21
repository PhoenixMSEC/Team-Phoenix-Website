import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronRight,
  ChevronLeft,
  ArrowUpRight,
  Megaphone,
  Compass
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
  onOpenLoginModal
}) => {
  const totalStops = 5;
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
  const [bgVideoAvailable, setBgVideoAvailable] = useState<boolean>(true);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  // Restore saved stop position instantly on mount without any autonomous scroll animation
  useEffect(() => {
    if (currentStop > 1) {
      const target = sectionRefs.current[currentStop - 1];
      if (target) {
        target.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' });
      }
    }
    // Run only once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist active stop for navigation continuity
  useEffect(() => {
    try {
      sessionStorage.setItem('phoenix_current_stop', String(currentStop));
    } catch {}
  }, [currentStop]);

  // Observe user-driven native scroll position to update telemetry & stop indicator cleanly
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const viewHeight = container.clientHeight || window.innerHeight;
      if (viewHeight <= 0) return;
      const idx = Math.round(container.scrollTop / viewHeight) + 1;
      const clamped = Math.max(1, Math.min(totalStops, idx));
      setCurrentStop((prev) => (prev !== clamped ? clamped : prev));
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, [totalStops]);

  const scrollToStop = (stopNumber: number) => {
    const clamped = Math.max(1, Math.min(totalStops, stopNumber));
    const el = sectionRefs.current[clamped - 1];
    if (el) {
      soundEngine.playClick();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setCurrentStop(clamped);
    }
  };

  const goToNextStop = () => {
    if (currentStop < totalStops) {
      scrollToStop(currentStop + 1);
    }
  };

  const goToPrevStop = () => {
    if (currentStop > 1) {
      scrollToStop(currentStop - 1);
    }
  };

  // Keyboard navigation (skipped cleanly when typing or inside Phoenix AI panel)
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
        e.preventDefault();
        scrollToStop(currentStop + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        scrollToStop(currentStop - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        scrollToStop(1);
      } else if (e.key === 'End') {
        e.preventDefault();
        scrollToStop(totalStops);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentStop, totalStops]);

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

  return (
    <main className="relative w-screen h-screen bg-black text-[#f7f6f2] overflow-hidden select-none font-mono">
      {/* =========================================================================
          BACKGROUND LAYER: PERSISTENT CONTINUOUS VIDEO FIXED ACROSS ALL STOPS
          ========================================================================= */}
      <div className="fixed inset-0 z-0 bg-black overflow-hidden pointer-events-none">
        {bgVideoAvailable && (
          <video
            autoPlay
            loop
            muted
            playsInline
            onError={() => setBgVideoAvailable(false)}
            className="absolute inset-0 w-full h-full object-cover opacity-90 pointer-events-none"
          >
            <source src="/background-video.mp4" type="video/mp4" />
            <source src="/background.mov" type="video/quicktime" />
          </video>
        )}

        <div
          className={`absolute inset-0 transition-colors duration-300 pointer-events-none ${
            currentStop === 1
              ? 'bg-black/25'
              : currentStop === 2
                ? 'bg-black/90'
                : 'bg-black/75'
          }`}
        />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.85)_100%)] pointer-events-none" />
      </div>

      {/* =========================================================================
          FIXED HUD CHROME (NAVBAR, TELEMETRY, STOP PILL)
          ========================================================================= */}
      <Navbar
        currentPath="/"
        onNavigate={(path) => {
          onNavigate(path);
        }}
        onOpenLoginModal={onOpenLoginModal}
        onHomeClick={() => scrollToStop(1)}
        homeActive={currentStop === 1}
        variant="transparent"
      />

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
          NATIVE MACOS TRACKPAD & WHEEL SNAP SCROLL STREAM (100% USER-DRIVEN)
          ========================================================================= */}
      <div
        ref={scrollContainerRef}
        className="relative z-20 w-full h-screen overflow-y-auto overflow-x-hidden snap-y snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {/* STOP 01: OPENING HERO */}
        <section
          ref={(el) => {
            sectionRefs.current[0] = el;
          }}
          className="relative w-full h-screen min-h-[640px] snap-start snap-always flex flex-col items-center justify-center text-center px-4 shrink-0"
        >
          <div className="absolute w-[600px] h-[300px] bg-red-600/20 rounded-full blur-[100px] pointer-events-none" />

          <p className="relative text-xs sm:text-sm font-sans tracking-[0.25em] text-white/80 uppercase mb-4 drop-shadow-md">
            Mepco Schlenk Engineering College (Autonomous), Sivakasi
          </p>

          <h1 className="relative font-anton text-7xl sm:text-9xl md:text-[130px] tracking-[0.06em] text-white uppercase drop-shadow-[0_0_40px_rgba(255,255,255,0.3)] leading-none my-2">
            PHOENIX
          </h1>

          <p className="relative text-xs sm:text-sm font-sans tracking-[0.16em] sm:tracking-[0.2em] text-white/85 mt-4 whitespace-nowrap drop-shadow-md">
            An Official Team Operating under the SAEINDIA Collegiate Club
          </p>
        </section>

        {/* STOP 02: HOLOGRAPHIC 3D & INSTITUTION DECK */}
        <section
          ref={(el) => {
            sectionRefs.current[1] = el;
          }}
          className="relative w-full h-screen min-h-[640px] snap-start snap-always flex items-center justify-center pt-16 pb-20 lg:pb-8 px-4 sm:px-6 lg:px-8 shrink-0"
        >
          <HolographicInteractiveDeck onNavigate={onNavigate} />
        </section>

        {/* STOP 03: STRATEGIC ALLIANCES & PATRONS */}
        <section
          ref={(el) => {
            sectionRefs.current[2] = el;
          }}
          className="relative w-full h-screen min-h-[640px] snap-start snap-always flex items-center justify-center pt-16 pb-20 lg:pb-8 px-4 sm:px-6 lg:px-8 shrink-0"
        >
          <StrategicPatronsNexus onNavigate={onNavigate} />
        </section>

        {/* STOP 04: PROJECT UNDERTAKINGS */}
        <section
          ref={(el) => {
            sectionRefs.current[3] = el;
          }}
          className="relative w-full h-screen min-h-[640px] snap-start snap-always flex items-center justify-center pt-16 pb-20 lg:pb-8 px-4 sm:px-6 lg:px-8 shrink-0"
        >
          <ProjectUndertakingsHangar onNavigate={onNavigate} />
        </section>

        {/* STOP 05: WANT TO EXPLORE MORE */}
        <section
          ref={(el) => {
            sectionRefs.current[4] = el;
          }}
          className="relative w-full h-screen min-h-[640px] snap-start snap-always flex flex-col items-center justify-center p-4 sm:p-8 shrink-0"
        >
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 overflow-hidden">
            <svg
              className="w-[1100px] h-[550px] max-w-none animate-speed-loop opacity-70"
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

          <div className="absolute left-6 sm:left-14 top-1/2 -translate-y-1/2 z-10 opacity-30 pointer-events-none hidden md:block">
            <div className="w-36 h-48 bg-checkered-racing transform -skew-y-12 mask-radial" />
          </div>

          <div className="relative z-20 flex flex-col items-center text-center max-w-4xl space-y-4">
            <div className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-black/80 border border-amber-500/60 shadow-[0_0_20px_rgba(245,158,11,0.35)] backdrop-blur-md">
              <span className="text-amber-500 font-black tracking-widest text-sm">///</span>
              <span className="font-anton text-base sm:text-lg tracking-widest text-white uppercase">
                PHOENIX
              </span>
            </div>

            <div className="relative my-2">
              <h2 className="font-racing-italics text-5xl sm:text-7xl md:text-8xl lg:text-[96px] tracking-tight text-white uppercase italic drop-shadow-[0_0_45px_rgba(255,255,255,0.4)] leading-tight">
                Want to Explore more?
              </h2>
            </div>

            <p className="font-sans text-xs sm:text-sm text-white/75 max-w-xl mx-auto leading-relaxed font-normal">
              Discover the multidisciplinary engineering guild behind Team Phoenix, or explore our latest press dispatches, publications, and media relations.
            </p>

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
        </section>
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
