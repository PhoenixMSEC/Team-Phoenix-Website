import React, { useState } from 'react';
import { 
  ArrowRight, 
  ChevronRight, 
  Compass, 
  Flame, 
  Cpu, 
  Wrench, 
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

interface PitstopGaragesProps {
  onNavigateDivision: (divisionId: string) => void;
}

export const PitstopGarages: React.FC<PitstopGaragesProps> = ({ onNavigateDivision }) => {
  const [activeBay, setActiveBay] = useState<'aeris' | 'velocis' | 'ignis'>('aeris');

  const pitBays = [
    {
      id: 'aeris' as const,
      number: 'BAY 01',
      codename: 'PHOENIX AERIS',
      domain: 'AERIAL SYSTEMS & AEROSPACE',
      shortBrief: 'Autonomous unmanned aerial systems, computational fluid dynamics (CFD), multi-rotor waypoint navigation, and autonomous perching claws.',
      specHighlights: ['Autonomous Flight Platform', 'ANSYS Aerodynamics', 'PX4 Autopilot', 'Perching Mechanism'],
      image: '/assets/images/uav-aeris-hero.png',
      badgeColor: 'text-sky-400 border-sky-400/30 bg-sky-400/10',
      tagline: 'UAV & AERODYNAMICS CLUSTER',
      icon: Compass,
      routeId: 'aeris'
    },
    {
      id: 'velocis' as const,
      number: 'BAY 02',
      codename: 'PHOENIX VELOCIS',
      domain: 'GROUND MOBILITY & MOTORSPORT',
      shortBrief: 'High-strength space-frame chassis design, double-wishbone suspension kinematics, BAJA all-terrain endurance, and autonomous drive-by-wire.',
      specHighlights: ['Tubular Spaceframe', 'Double-Wishbone SLA', '280mm Damper Travel', 'BAJA SAEINDIA'],
      image: '/assets/images/vehicle-velocis-chassis.jpeg',
      badgeColor: 'text-phoenix-orange border-phoenix-orange/30 bg-phoenix-orange/10',
      tagline: 'VEHICLE KINEMATICS CLUSTER',
      icon: Flame,
      routeId: 'velocis'
    },
    {
      id: 'ignis' as const,
      number: 'BAY 03',
      codename: 'PHOENIX IGNIS',
      domain: 'EMBEDDED INTELLIGENCE & RC',
      shortBrief: 'High-speed 1:10 scale RC dynamic drift platforms, SMT microcontroller firmware, sensor fusion telemetry, and rapid workshop prototyping.',
      specHighlights: ['32,000 RPM Brushless Core', 'ESP32/STM32 Firmware', 'Custom PCB Traces', 'Tactical Robotics'],
      image: '/assets/images/embedded-ignis-core.png',
      badgeColor: 'text-amber-400 border-amber-400/30 bg-amber-400/10',
      tagline: 'RAPID PROTOTYPING INCUBATOR',
      icon: Cpu,
      routeId: 'ignis'
    }
  ];

  return (
    <div className="w-full bg-phoenix-charcoal border border-phoenix-border rounded-xs overflow-hidden shadow-2xl">
      {/* Pit Lane Overhead Marker Header */}
      <div className="px-5 py-4 bg-phoenix-charcoalDark border-b border-phoenix-border flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-phoenix-orange animate-pulse" />
            <span className="font-mono-telemetry text-xs uppercase tracking-widest text-phoenix-orange font-bold">
              TRACK CHECKPOINT // PIT LANE 01
            </span>
          </div>
          <h3 className="text-xl md:text-2xl font-black uppercase text-phoenix-warmWhite mt-1 tracking-tight">
            Tri-Core Engineering Pit Garages
          </h3>
          <p className="text-xs text-phoenix-mutedGrey mt-0.5">
            The three specialized technical divisions powering the TEAM PHOENIX engineering ecosystem.
          </p>
        </div>

        <div className="font-mono-telemetry text-xs text-phoenix-mutedGrey">
          <span>STATUS: </span>
          <span className="text-emerald-400 font-bold">ALL BAYS OPERATIONAL</span>
        </div>
      </div>

      {/* Pit Bay Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-phoenix-border">
        {pitBays.map((bay) => {
          const Icon = bay.icon;
          return (
            <div
              key={bay.id}
              className="p-5 md:p-6 bg-phoenix-charcoal flex flex-col justify-between hover:bg-phoenix-graphite/30 transition-all duration-300 group"
            >
              <div>
                {/* Bay Header */}
                <div className="flex items-center justify-between mb-3 font-mono-telemetry text-xs">
                  <span className="font-black text-phoenix-orange tracking-widest">{bay.number}</span>
                  <span className={`px-2 py-0.5 rounded-xs border font-bold uppercase text-[10px] ${bay.badgeColor}`}>
                    {bay.tagline}
                  </span>
                </div>

                {/* Bay Visual */}
                <div className="relative aspect-[16/10] rounded-xs overflow-hidden bg-phoenix-charcoalDark mb-4 border border-phoenix-border group-hover:border-phoenix-orange/40 transition-colors">
                  <img
                    src={bay.image}
                    alt={bay.codename}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-phoenix-charcoalDark via-transparent to-transparent opacity-80" />
                  
                  <div className="absolute bottom-2 left-2 flex items-center gap-1.5 text-[10px] font-mono-telemetry text-phoenix-warmWhite bg-phoenix-charcoal/80 px-2 py-0.5 rounded-xs">
                    <Icon className="w-3 h-3 text-phoenix-orange" />
                    <span className="font-bold">{bay.domain}</span>
                  </div>
                </div>

                {/* Bay Narrative */}
                <h4 className="text-lg font-black uppercase text-phoenix-warmWhite group-hover:text-phoenix-orange transition-colors tracking-tight">
                  {bay.codename}
                </h4>
                <p className="text-xs text-phoenix-mutedGrey leading-relaxed mt-2">
                  {bay.shortBrief}
                </p>

                {/* Spec Pills */}
                <div className="pt-3 flex flex-wrap gap-1.5">
                  {bay.specHighlights.map((spec, i) => (
                    <span
                      key={i}
                      className="text-[10px] font-mono-telemetry px-2 py-0.5 bg-phoenix-charcoalDark border border-phoenix-border rounded-xs text-phoenix-warmWhite/80"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6">
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    onNavigateDivision(bay.routeId);
                  }}
                  className="w-full py-2.5 px-3 bg-phoenix-graphite hover:bg-phoenix-orange text-phoenix-warmWhite hover:text-white rounded-xs font-mono-telemetry text-xs uppercase font-bold tracking-wider transition-all flex items-center justify-between"
                >
                  <span>Enter {bay.codename} Bay</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
