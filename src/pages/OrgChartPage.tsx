import React from 'react';
import { BookOpen, Users } from 'lucide-react';
import { PhoenixOrgChartContent } from '../components/modals/PhoenixOrgChartModal';
import { soundEngine } from '../utils/soundEngine';

interface OrgChartPageProps {
  onNavigate: (path: string) => void;
  onOpenProspectus?: () => void;
}

export const OrgChartPage: React.FC<OrgChartPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#050609] text-white pt-28 pb-24 px-5 sm:px-8 lg:px-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <span className="font-mono text-[10px] tracking-[0.28em] text-amber-400 uppercase font-bold block">
              SAEINDIA CHAPTER 2005-TN &middot; CONSTITUTIONAL GOVERNANCE
            </span>
            <h1 className="font-['Space_Grotesk'] text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.06]">
              Organizational <span className="text-amber-400">Chart.</span>
            </h1>
            <p className="font-sans text-sm sm:text-base text-neutral-300 leading-relaxed">
              Structured reporting hierarchy connecting Faculty Advisory Oversight, Executive Council, functional operational divisions, and engineering guilds for the 2026–2027 tenure.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onNavigate('/crew');
              }}
              className="rounded-full bg-amber-500 hover:bg-amber-400 text-black font-mono text-xs font-bold uppercase tracking-widest px-5 py-2.5 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Users className="w-3.5 h-3.5" />
              <span>The Crew Roster</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onNavigate('/charter');
              }}
              className="rounded-full border border-white/20 bg-black/50 hover:border-amber-500 hover:bg-amber-500/10 text-white font-mono text-xs font-bold uppercase tracking-widest px-5 py-2.5 transition-all flex items-center gap-2 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-amber-400" />
              <span>Official Charter</span>
            </button>
          </div>
        </div>

        <PhoenixOrgChartContent onNavigate={onNavigate} compact={false} />
      </div>
    </div>
  );
};
