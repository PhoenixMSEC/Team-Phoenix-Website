import React from 'react';
import { X, Download, FileText, CheckCircle2, Sparkles, ArrowUpRight } from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

interface PhoenixProspectusModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PhoenixProspectusModal: React.FC<PhoenixProspectusModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const prospectusUrl = '/assets/docs/Sponsorship_TP.pdf';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-xl animate-fade-in select-none">
      <div className="relative w-full max-w-2xl bg-[#0b0c10] border-2 border-amber-500 rounded-xl shadow-[0_0_50px_rgba(245,158,11,0.35)] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-5 py-4 border-b border-white/10 bg-[#121217] flex items-center justify-between font-mono">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse shadow-[0_0_8px_#f59e0b]" />
            <span className="text-xs sm:text-sm font-black uppercase text-white tracking-wider">
              TEAM PHOENIX // OFFICIAL CORPORATE PROSPECTUS
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            className="p-1.5 rounded-md bg-white/5 hover:bg-amber-500 hover:text-black text-white/70 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 font-mono text-xs">
          {/* Cover Teaser */}
          <div className="relative rounded-lg border border-amber-500/30 bg-gradient-to-br from-[#171922] to-[#0a0a0e] p-6 text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/40 font-bold uppercase tracking-widest text-[10px]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>OFFICIAL 2026–2027 EDITION &bull; SAEINDIA COLLEGIATE CLUB &bull; MEPCO SCHLENK</span>
            </div>

            <h3 className="font-anton text-3xl sm:text-4xl uppercase text-white tracking-wide">
              ENGINEERING BENCHMARKS &amp; ALLIANCES
            </h3>
            <p className="text-white/70 text-xs max-w-lg mx-auto leading-relaxed font-sans">
              Explore multidisciplinary engineering sponsorships, vehicle body and UAV wing branding matrices, talent recruitment access to 50+ student engineers, and our national competition roadmap.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <a
                href={prospectusUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundEngine.playClick()}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-amber-500 hover:bg-white text-black font-black uppercase text-xs tracking-wider transition-all shadow-[0_0_20px_rgba(245,158,11,0.5)] active:scale-95 font-mono"
              >
                <FileText className="w-4 h-4" />
                <span>OPEN IN BROWSER (PDF)</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={prospectusUrl}
                download="Team-Phoenix-Sponsorship-Prospectus.pdf"
                onClick={() => soundEngine.playClick()}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/25 bg-black/50 hover:border-amber-500 text-white hover:text-amber-400 font-bold uppercase text-xs tracking-wider transition-all font-mono"
              >
                <Download className="w-4 h-4" />
                <span>DOWNLOAD PDF</span>
              </a>
            </div>
          </div>

          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { val: '50+', lbl: 'STUDENT ENGINEERS' },
              { val: '3', lbl: 'DIVISIONS (AERIS/VELOCIS/IGNIS)' },
              { val: '60+', lbl: 'NATIONAL AWARDS LEGACY' },
              { val: '2027', lbl: 'BAJA & NIDAR BENCHMARK' }
            ].map((stat, idx) => (
              <div key={idx} className="p-3 bg-[#121217] border border-white/10 rounded-md text-center">
                <span className="font-anton text-lg text-white block">{stat.val}</span>
                <span className="text-[10px] text-amber-400 font-bold block mt-0.5">{stat.lbl}</span>
              </div>
            ))}
          </div>

          {/* Key Contents List */}
          <div className="space-y-2 text-left">
            <span className="text-xs font-bold uppercase text-white block">Prospectus Contents Summary:</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-white/75 font-sans text-xs">
              {[
                'Vehicle Chassis & UAV Wing Surface Branding Matrix',
                'Tiered Partnership Pathways (Founding to Component)',
                'Direct Student Talent Acquisition & Resume Access',
                'Track Hardware Validation & Testing Protocols',
                'Collegiate Chapter Governance, Accounts & CSR Eligibility',
                'VIP Pit Lane Passes & Prototype Unveiling Invitations'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Institutional Alliances & Software Partners */}
          <div className="p-3 bg-[#121217] border border-white/10 rounded-md flex flex-wrap items-center justify-between gap-3">
            <span className="text-[10px] uppercase text-white/50 font-bold">
              Engineering Alliances &amp; Software Partners:
            </span>
            <div className="flex items-center gap-2">
              <div className="h-6 px-2 bg-white rounded flex items-center justify-center border border-white/20" title="Mepco Schlenk Engineering College">
                <img src="/assets/images/logos/mepco-official-logo.png" alt="Mepco" className="h-4 w-auto object-contain" />
              </div>
              <div className="h-6 px-2 bg-white rounded flex items-center justify-center border border-white/20" title="SAEINDIA">
                <img src="/assets/images/logos/saeindia-official-logo.png" alt="SAEINDIA" className="h-4 w-auto object-contain" />
              </div>
              <div className="h-6 px-2 bg-white rounded flex items-center justify-center border border-white/20" title="ANSYS">
                <img src="/assets/images/logos/ansys-official-logo.png" alt="ANSYS" className="h-3.5 w-auto object-contain" />
              </div>
              <div className="h-6 px-2 bg-white rounded flex items-center justify-center border border-white/20" title="SOLIDWORKS">
                <img src="/assets/images/logos/solidworks-official-logo.png" alt="SOLIDWORKS" className="h-3 w-auto object-contain" />
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3 border-t border-white/10 bg-[#121217] flex items-center justify-between font-mono text-[11px] text-white/50">
          <span className="truncate">Team Phoenix &bull; Mepco Schlenk Engineering College (Autonomous)</span>
          <a
            href={prospectusUrl}
            download="Team-Phoenix-Sponsorship-Prospectus.pdf"
            onClick={() => soundEngine.playClick()}
            className="text-amber-500 hover:text-white font-bold uppercase flex items-center gap-1 shrink-0 ml-2"
          >
            <span>Direct Download (PDF)</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
};
