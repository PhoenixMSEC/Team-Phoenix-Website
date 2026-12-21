import React, { useState } from 'react';
import { BajaSimulator } from './BajaSimulator';
import { DroneFlightSimulator } from './DroneFlightSimulator';
import { IgnisDriftSimulator } from './IgnisDriftSimulator';
import { 
  Compass, 
  Flame, 
  Cpu, 
  Activity, 
  ChevronRight, 
  Layers, 
  SlidersHorizontal,
  Maximize2,
  Sparkles
} from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

interface MotionArenaConsoleProps {
  initialTab?: 'velocis' | 'aeris' | 'ignis';
  onNavigateDivision?: (divisionId: string) => void;
}

export const MotionArenaConsole: React.FC<MotionArenaConsoleProps> = ({ 
  initialTab = 'velocis',
  onNavigateDivision 
}) => {
  const [activeTab, setActiveTab] = useState<'velocis' | 'aeris' | 'ignis'>(initialTab);

  const tabs = [
    {
      id: 'velocis' as const,
      label: 'VELOCIS - BAJA ALL-TERRAIN DYNAMICS',
      subtitle: 'Double-wishbone suspension, tubular spaceframe & high-rpm drive',
      tag: 'GROUND MOBILITY',
      color: 'text-phoenix-orange',
      badgeBg: 'bg-phoenix-orange/15 text-phoenix-orange border-phoenix-orange/30',
      activeBorder: 'border-b-2 border-phoenix-orange text-phoenix-warmWhite bg-phoenix-charcoalDark',
      icon: Flame
    },
    {
      id: 'aeris' as const,
      label: 'AERIS - AUTONOMOUS UAV FLIGHT SYSTEMS',
      subtitle: 'Quadrotor aerodynamics, cursor waypoint tracking & perching claw',
      tag: 'AERIAL PLATFORMS',
      color: 'text-sky-400',
      badgeBg: 'bg-sky-400/15 text-sky-400 border-sky-400/30',
      activeBorder: 'border-b-2 border-sky-400 text-phoenix-warmWhite bg-phoenix-charcoalDark',
      icon: Compass
    },
    {
      id: 'ignis' as const,
      label: 'IGNIS - RC DYNAMICS & EMBEDDED INTELLIGENCE',
      subtitle: 'Brushless drift slip kinematics, glowing PCB traces & robotic manipulation',
      tag: 'EMBEDDED & RC',
      color: 'text-amber-400',
      badgeBg: 'bg-amber-400/15 text-amber-400 border-amber-400/30',
      activeBorder: 'border-b-2 border-amber-400 text-phoenix-warmWhite bg-phoenix-charcoalDark',
      icon: Cpu
    }
  ];

  const handleTabChange = (tabId: 'velocis' | 'aeris' | 'ignis') => {
    soundEngine.playClick();
    setActiveTab(tabId);
  };

  return (
    <div className="w-full bg-phoenix-charcoal border border-phoenix-border rounded-xs overflow-hidden shadow-2xl">
      {/* Console Header Bar */}
      <div className="px-5 py-4 bg-phoenix-charcoalDark border-b border-phoenix-border flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-phoenix-orange animate-pulse" />
            <span className="font-mono-telemetry text-xs uppercase tracking-widest text-phoenix-orange font-bold">
              PHOENIX SIMULATION HUB - 60 FPS INTERACTIVE ARENA
            </span>
          </div>
          <h3 className="text-lg md:text-xl font-black uppercase text-phoenix-warmWhite mt-1 tracking-tight">
            Live Division Dynamics & Hardware Emulators
          </h3>
          <p className="text-xs text-phoenix-mutedGrey mt-0.5">
            Interact with authentic physics-modeled hardware developed by our multidisciplinary student engineering teams.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {onNavigateDivision && (
            <button
              onClick={() => onNavigateDivision(activeTab)}
              className="px-3 py-1.5 bg-phoenix-graphite hover:bg-phoenix-orange hover:text-white border border-phoenix-border text-phoenix-warmWhite font-mono-telemetry text-xs uppercase tracking-wider font-semibold rounded-xs transition-colors flex items-center gap-1.5"
            >
              <span>Explore {activeTab.toUpperCase()} Specs</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="grid grid-cols-1 md:grid-cols-3 border-b border-phoenix-border bg-phoenix-charcoal">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`text-left p-3.5 md:p-4 transition-all border-b md:border-b-0 md:border-r border-phoenix-border last:border-r-0 relative ${
                isActive
                  ? 'bg-phoenix-charcoalDark text-phoenix-warmWhite border-l-4 md:border-l-0 md:border-t-2 border-phoenix-orange'
                  : 'text-phoenix-mutedGrey hover:text-phoenix-warmWhite hover:bg-phoenix-graphite/40'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <Icon className={`w-4 h-4 ${isActive ? tab.color : 'text-phoenix-mutedGrey'}`} />
                  <span className={`text-[10px] font-mono-telemetry font-bold px-1.5 py-0.5 rounded-xs border uppercase ${tab.badgeBg}`}>
                    {tab.tag}
                  </span>
                </div>
                {isActive && (
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-phoenix-orange opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-phoenix-orange"></span>
                  </span>
                )}
              </div>

              <div className={`text-xs md:text-sm font-bold uppercase tracking-tight ${isActive ? 'text-phoenix-warmWhite' : 'text-phoenix-mutedGrey'}`}>
                {tab.id.toUpperCase()}
              </div>

              <div className="text-[11px] text-phoenix-mutedGrey line-clamp-1 mt-0.5">
                {tab.subtitle}
              </div>
            </button>
          );
        })}
      </div>

      {/* Simulator Display Surface */}
      <div className="p-3 md:p-6 bg-phoenix-charcoalDark">
        {activeTab === 'velocis' && (
          <div className="animate-fade-in space-y-4">
            <BajaSimulator />
            <div className="p-3 rounded-xs bg-phoenix-charcoal border border-phoenix-border flex flex-wrap items-center justify-between gap-3 text-xs font-mono-telemetry">
              <div className="text-phoenix-mutedGrey">
                <span className="text-phoenix-orange font-bold">PHYSICS MODEL:</span> Tubular Spaceframe, Double-Wishbone Front SLA, 280mm Coilovers, 60 FPS Hill Terrain.
              </div>
              <div className="text-phoenix-warmWhite">
                Controls: Click/Hold <span className="text-phoenix-orange font-bold">[PRESS GAS PEDAL]</span> or hold Space to accelerate.
              </div>
            </div>
          </div>
        )}

        {activeTab === 'aeris' && (
          <div className="animate-fade-in space-y-4">
            <DroneFlightSimulator />
            <div className="p-3 rounded-xs bg-phoenix-charcoal border border-phoenix-border flex flex-wrap items-center justify-between gap-3 text-xs font-mono-telemetry">
              <div className="text-phoenix-mutedGrey">
                <span className="text-sky-400 font-bold">PHYSICS MODEL:</span> Quadrotor Aerodynamic Thrust, Velocity Vector Damping, Blade Disc Stroboscopic Blur, Perching Claws.
              </div>
              <div className="text-phoenix-warmWhite">
                Controls: Move cursor over canvas to set Waypoints, click canvas to command target, toggle Perching Claw.
              </div>
            </div>
          </div>
        )}

        {activeTab === 'ignis' && (
          <div className="animate-fade-in space-y-4">
            <IgnisDriftSimulator />
            <div className="p-3 rounded-xs bg-phoenix-charcoal border border-phoenix-border flex flex-wrap items-center justify-between gap-3 text-xs font-mono-telemetry">
              <div className="text-phoenix-mutedGrey">
                <span className="text-amber-400 font-bold">PHYSICS MODEL:</span> 1:10 Scale RC Kinematics, Counter-Steering Drift Slip, Skid Mark Buffering, PCB Circuit Traces.
              </div>
              <div className="text-phoenix-warmWhite">
                Controls: Use W/A/S/D or Arrow keys or click buttons below to Steer, Accelerate, and Deploy Manipulator Arm.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
