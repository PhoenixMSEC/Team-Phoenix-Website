import React from 'react';
import { Flag, Navigation, Activity } from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

interface TrackMiniMapProps {
  scrollProgress: number; // 0 to 1
  onJumpToSector: (sectorId: string) => void;
}

export const TrackMiniMap: React.FC<TrackMiniMapProps> = ({ 
  scrollProgress, 
  onJumpToSector 
}) => {
  const sectors = [
    { id: 'sector-launch', name: 'START GRID', progress: 0.05, label: '01 GRID' },
    { id: 'sector-continuum', name: 'DIVISION RUN', progress: 0.20, label: '02 CONTINUUM' },
    { id: 'sector-pitstop', name: 'PIT LANE', progress: 0.42, label: '03 PITSTOP' },
    { id: 'sector-methodology', name: 'CHICANE', progress: 0.58, label: '04 METHOD' },
    { id: 'sector-scale', name: 'SPEED TRAP', progress: 0.72, label: '05 SCALE' },
    { id: 'sector-arena', name: 'SIMULATOR ARENA', progress: 0.86, label: '06 ARENA' },
    { id: 'sector-gateway', name: 'FINISH STRAIGHT', progress: 0.96, label: '07 FINISH' },
  ];

  const currentSectorIndex = sectors.findIndex((s, i) => {
    const nextProg = sectors[i + 1]?.progress ?? 1.1;
    return scrollProgress >= s.progress - 0.08 && scrollProgress < nextProg - 0.08;
  });

  const activeSector = sectors[Math.max(0, currentSectorIndex)] || sectors[0];

  return (
    <div className="fixed bottom-6 left-6 z-40 hidden xl:flex items-center gap-3 bg-phoenix-charcoalDark/95 backdrop-blur-md border border-phoenix-border px-4 py-2.5 rounded-xs font-mono-telemetry text-xs shadow-2xl">
      {/* Track Sector Indicator */}
      <div className="flex items-center gap-2 border-r border-phoenix-border/70 pr-3">
        <Navigation className="w-3.5 h-3.5 text-phoenix-orange animate-pulse" />
        <div>
          <span className="text-[10px] text-phoenix-mutedGrey uppercase block">CIRCUIT SECTOR</span>
          <span className="text-xs font-black text-phoenix-warmWhite uppercase">
            {activeSector.name}
          </span>
        </div>
      </div>

      {/* Progress Track Line with Waypoint Dots */}
      <div className="flex items-center gap-2">
        {sectors.map((sec) => {
          const isPassed = scrollProgress >= sec.progress - 0.05;
          const isCurrent = activeSector.id === sec.id;
          return (
            <button
              key={sec.id}
              onClick={() => {
                soundEngine.playClick();
                onJumpToSector(sec.id);
              }}
              title={`Jump to ${sec.name}`}
              className="group flex flex-col items-center gap-1 focus:outline-hidden"
            >
              <div 
                className={`w-2.5 h-2.5 rounded-full transition-all duration-200 border ${
                  isCurrent 
                    ? 'bg-phoenix-orange border-white scale-125 shadow-[0_0_8px_#F26A21]' 
                    : isPassed 
                    ? 'bg-emerald-500 border-emerald-400' 
                    : 'bg-phoenix-graphite border-phoenix-border'
                }`}
              />
              <span className={`text-[9px] uppercase transition-colors ${
                isCurrent ? 'text-phoenix-orange font-bold' : 'text-phoenix-mutedGrey group-hover:text-phoenix-warmWhite'
              }`}>
                {sec.label.split(' ')[0]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Lap Progress Percentage */}
      <div className="border-l border-phoenix-border/70 pl-3 text-right">
        <span className="text-[10px] text-phoenix-mutedGrey uppercase block">LAP RUN</span>
        <span className="text-xs font-bold text-emerald-400">
          {Math.min(100, Math.floor(scrollProgress * 100))}%
        </span>
      </div>
    </div>
  );
};
