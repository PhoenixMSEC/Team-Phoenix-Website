import React, { useState, useEffect } from 'react';
import { X, WifiOff, Gamepad2, Plane, Car, Cpu, Sparkles, Volume2, VolumeX, ShieldAlert } from 'lucide-react';
import { DroneFlightSimulator } from './simulators/DroneFlightSimulator';
import { BajaSimulator } from './simulators/BajaSimulator';
import { IgnisDriftSimulator } from './simulators/IgnisDriftSimulator';
import { soundEngine } from '../utils/soundEngine';

interface OfflineArcadeModalProps {
  isOpen: boolean;
  onClose: () => void;
  isAutoTriggeredByOffline?: boolean;
}

export const OfflineArcadeModal: React.FC<OfflineArcadeModalProps> = ({
  isOpen,
  onClose,
  isAutoTriggeredByOffline = false
}) => {
  const [selectedGame, setSelectedGame] = useState<'drone' | 'baja' | 'rc'>('baja');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-xl animate-fade-in font-mono select-none">
      {/* Container Box */}
      <div className="relative w-full max-w-6xl max-h-[92vh] flex flex-col rounded-2xl bg-[#0c0d12] border-2 border-amber-500 shadow-[0_0_60px_rgba(245,158,11,0.35)] overflow-hidden">
        
        {/* Header Strip */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#12141c]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/40">
              <Gamepad2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-anton text-xl sm:text-2xl text-white uppercase tracking-wider">
                  PHOENIX OFFLINE SIMULATORS HUB
                </span>
              </div>
              <p className="text-[11px] text-white/60 font-sans">
                {isAutoTriggeredByOffline
                  ? 'No network connection detected. Play Team Phoenix vehicle simulators offline without interruption!'
                  : 'Hardware-accelerated autonomous vehicle, all-terrain BAJA, and RC drift simulators.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              soundEngine.stopAllVehicleSounds();
              onClose();
            }}
            className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Game Selector Tabs */}
        <div className="grid grid-cols-3 gap-2 p-3 bg-black/60 border-b border-white/10 text-xs">
          {/* Game 1: Aeris Drone */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              soundEngine.stopAllVehicleSounds();
              setSelectedGame('drone');
            }}
            className={`p-3 rounded-xl border flex items-center justify-center gap-2.5 transition-all cursor-pointer font-bold ${
              selectedGame === 'drone'
                ? 'border-sky-500 bg-sky-500/20 text-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.25)]'
                : 'border-white/10 bg-white/5 text-white/70 hover:border-sky-500/40 hover:text-white'
            }`}
          >
            <Plane className="w-4 h-4" />
            <span className="font-anton text-sm tracking-wide">AERIS NIDAR UAV</span>
          </button>

          {/* Game 2: Velocis BAJA Buggy */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              soundEngine.stopAllVehicleSounds();
              setSelectedGame('baja');
            }}
            className={`p-3 rounded-xl border flex items-center justify-center gap-2.5 transition-all cursor-pointer font-bold ${
              selectedGame === 'baja'
                ? 'border-amber-500 bg-amber-500/20 text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.25)]'
                : 'border-white/10 bg-white/5 text-white/70 hover:border-amber-500/40 hover:text-white'
            }`}
          >
            <Car className="w-4 h-4" />
            <span className="font-anton text-sm tracking-wide">VELOCIS BAJA RALLY</span>
          </button>

          {/* Game 3: Ignis RC Drift */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              soundEngine.stopAllVehicleSounds();
              setSelectedGame('rc');
            }}
            className={`p-3 rounded-xl border flex items-center justify-center gap-2.5 transition-all cursor-pointer font-bold ${
              selectedGame === 'rc'
                ? 'border-orange-500 bg-orange-500/20 text-orange-400 shadow-[0_0_15px_rgba(249,115,22,0.25)]'
                : 'border-white/10 bg-white/5 text-white/70 hover:border-orange-500/40 hover:text-white'
            }`}
          >
            <Cpu className="w-4 h-4" />
            <span className="font-anton text-sm tracking-wide">IGNIS 1:10 DRIFT RC</span>
          </button>
        </div>

        {/* Active Simulator Display Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 bg-black/80">
          {selectedGame === 'drone' && <DroneFlightSimulator />}
          {selectedGame === 'baja' && <BajaSimulator />}
          {selectedGame === 'rc' && <IgnisDriftSimulator />}
        </div>

        {/* Footer Info Strip */}
        <div className="px-6 py-2.5 bg-[#12141c] border-t border-white/10 flex flex-wrap items-center justify-between text-[11px] text-white/60 font-mono gap-2">
          <span className="text-white/80 font-bold">
            {selectedGame === 'drone' 
              ? 'Presented by Phoenix Aeris/Mepco Schlenk Engineering College' 
              : selectedGame === 'baja'
              ? 'Presented by Phoenix Velocis/Mepco Schlenk Engineering College'
              : 'Presented by Phoenix Ignis/Mepco Schlenk Engineering College'}
          </span>
          <span className="text-amber-400/90 italic text-[10.5px]">
            [Illustrative procedural layouts · Actual design may vary]
          </span>
        </div>

      </div>
    </div>
  );
};
