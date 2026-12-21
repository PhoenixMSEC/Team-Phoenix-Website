import React from 'react';
import { BookOpen, Clock } from 'lucide-react';

interface MemberChroniclesSectionProps {
  compact?: boolean;
  onContactClick?: () => void;
}

export const MemberChroniclesSection: React.FC<MemberChroniclesSectionProps> = () => {
  return (
    <div className="space-y-4 text-left">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3 border-b border-white/10">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-amber-400 font-bold flex items-center gap-1.5 mb-1">
            <BookOpen className="w-3.5 h-3.5" />
            <span>MEMBER ARCHIVE &middot; ENGINEERING BLOGS &amp; DISPATCHES</span>
          </span>
          <h2 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-bold text-white tracking-tight leading-none">
            Engineering{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400">
              Chronicles.
            </span>
          </h2>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 font-mono text-[10px] font-bold uppercase tracking-wider self-start sm:self-auto">
          <Clock className="w-3 h-3" />
          <span>Coming Soon</span>
        </span>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#080a10]/90 p-6 sm:p-8 text-center space-y-2">
        <p className="font-['Space_Grotesk'] text-xl font-bold text-white">
          Blogs &amp; Engineering Chronicles — Coming Soon
        </p>
        <p className="font-sans text-xs sm:text-sm text-neutral-400 max-w-lg mx-auto">
          Competition dispatches, CAD build logs, and workshop stories will be published here soon.
        </p>
      </div>
    </div>
  );
};
