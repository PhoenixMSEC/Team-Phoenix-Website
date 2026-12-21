import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Cpu, 
  CheckCircle2, 
  AlertTriangle, 
  Layers, 
  Compass, 
  FileText, 
  Wrench,
  Activity,
  ArrowUpRight,
  Mail
} from 'lucide-react';
import { PilotProfile } from '../../types/auth';
import { PhoenixDatabaseSchema, updateProjectGatewayInDb } from '../../server/databaseStore';
import { soundEngine } from '../../utils/soundEngine';
import { EmailComposerModal } from '../connect/EmailComposerModal';

interface TechnicalAffairsConsoleProps {
  user: PilotProfile;
  db: PhoenixDatabaseSchema;
  onRefreshDb: () => void;
}

export const TechnicalAffairsConsole: React.FC<TechnicalAffairsConsoleProps> = ({
  user,
  db,
  onRefreshDb
}) => {
  const [activeTab, setActiveTab] = useState<'gateways' | 'standards' | 'scrutineering' | 'telemetry'>('gateways');
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

  const handleToggleGate = (projectId: string, gate: 'pdr' | 'cdr', currentStatus: string) => {
    soundEngine.playClick();
    const nextStatus = currentStatus === 'APPROVED' ? 'REVISIONS_REQUESTED' : 'APPROVED';
    updateProjectGatewayInDb(projectId, gate, nextStatus as any, `${user.fullName} (Head of Technical Affairs)`);
    onRefreshDb();
  };

  return (
    <div className="rounded-2xl border-2 border-red-500/40 bg-neutral-950/90 p-6 md:p-8 text-left space-y-6 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-neutral-800 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono text-red-400 uppercase tracking-widest font-bold mb-1">
            <Cpu className="w-4 h-4" />
            <span>TECHNICAL AFFAIRS &amp; CHIEF ENGINEERING CAPTAIN // CHAPTER IV &amp; V</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white font-['Space_Grotesk']">
            HEAD OF TECHNICAL AFFAIRS &bull; CHIEF ENGINEERING CAPTAIN
          </h2>
          <p className="text-xs text-neutral-400 mt-1">
            Principal engineering authority: Preliminary &amp; Critical Design Reviews (PDR/CDR), rulebook scrutineering, FEA stress safety factors, and dynamic track test clearances.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setIsEmailModalOpen(true);
            }}
            className="px-3.5 py-1.5 rounded-lg border border-red-500/40 bg-red-500/10 hover:bg-red-500/20 text-red-300 font-mono text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-sm"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Send Milestone Review Notice</span>
          </button>
          <span className="text-xs font-mono px-3 py-1.5 rounded-full border border-red-500/40 bg-red-500/10 text-red-300 font-bold flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            CHIEF CAPTAIN SCRUTINEERING
          </span>
        </div>
      </div>

      {/* Nav Subtabs */}
      <div className="flex flex-wrap gap-2 border-b border-neutral-800 pb-3">
        {[
          { id: 'gateways', label: 'PDR & CDR Engineering Gateways', icon: ShieldCheck },
          { id: 'standards', label: 'Technical Standards & Safety Factors', icon: Cpu },
          { id: 'scrutineering', label: 'National Rulebook Scrutineering', icon: FileText },
          { id: 'telemetry', label: 'Vehicle Dynamic Testing Protocols', icon: Activity },
        ].map(tab => {
          const isSelected = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => {
                soundEngine.playClick();
                setActiveTab(tab.id as any);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
                isSelected 
                  ? 'bg-red-500 text-white shadow-lg shadow-red-950/40' 
                  : 'bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* SUBTAB 1: PDR & CDR GATEWAYS */}
      {activeTab === 'gateways' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-xs uppercase tracking-widest text-red-400 font-bold">
                Engineering Gateway Sign-Offs (Chapter IV)
              </h4>
              <p className="text-[11px] text-neutral-400">
                Under Chapter IV, no chassis or aerial vehicle may conduct dynamic trials without Head of Technical Affairs sign-off.
              </p>
            </div>
            <span className="text-[10px] text-emerald-400 font-bold">3 VEHICLE PLATFORMS</span>
          </div>

          <div className="space-y-4">
            {db.projects.map(proj => (
              <div key={proj.id} className="p-5 rounded-xl bg-neutral-950 border border-neutral-800 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-800 pb-3">
                  <div>
                    <span className="text-[10px] text-amber-400 font-bold">{proj.code} &bull; {proj.division.toUpperCase()}</span>
                    <h5 className="text-base font-bold text-white font-['Space_Grotesk']">{proj.title}</h5>
                    <div className="text-[11px] text-neutral-400">
                      Lead: <strong className="text-white">{proj.leadResearcher}</strong> &bull; Mentor: {proj.facultyMentor}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleToggleGate(proj.id, 'pdr', proj.pdrStatus)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                        proj.pdrStatus === 'APPROVED' ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400' : 'bg-neutral-800 text-neutral-400'
                      }`}
                    >
                      PDR: {proj.pdrStatus}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleToggleGate(proj.id, 'cdr', proj.cdrStatus)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                        proj.cdrStatus === 'APPROVED' ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400' : 'bg-neutral-800 text-neutral-400'
                      }`}
                    >
                      CDR: {proj.cdrStatus}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
                  <div className="p-2.5 rounded bg-neutral-900 border border-neutral-800">
                    <span className="text-neutral-500 block text-[10px]">FEA SAFETY FACTOR</span>
                    <span className="text-emerald-400 font-bold">{proj.safetyFactor} (Exceeds 1.5x)</span>
                  </div>
                  <div className="p-2.5 rounded bg-neutral-900 border border-neutral-800">
                    <span className="text-neutral-500 block text-[10px]">CURRENT PHASE</span>
                    <span className="text-cyan-400 font-bold">{proj.status}</span>
                  </div>
                  <div className="p-2.5 rounded bg-neutral-900 border border-neutral-800">
                    <span className="text-neutral-500 block text-[10px]">TRACK PERMIT</span>
                    <span className="text-amber-400 font-bold">{proj.airfieldOrTrackClearance ? 'SANCTIONED ✓' : 'BENCH ONLY'}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 2: TECHNICAL STANDARDS & FEA */}
      {activeTab === 'standards' && (
        <div className="p-5 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-4 font-mono text-xs">
          <h4 className="text-xs uppercase tracking-widest text-red-400 font-bold">
            Engineering Design Standards &amp; Material Stress Factors
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
              <span className="text-xs font-bold text-red-400">SAE BAJA ROLL-CAGE</span>
              <p className="text-[11px] text-neutral-300">
                Tubular AISI 4130 steel weldment with minimum bending strength 395 N-m and stiffness 3,000 N-m/deg.
              </p>
              <div className="text-[10px] text-emerald-400 font-bold">COMPLIANT (FEA Stress 2.14x)</div>
            </div>

            <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
              <span className="text-xs font-bold text-sky-400">AERIS DUCTED ROTOR</span>
              <p className="text-[11px] text-neutral-300">
                Carbon fiber prepreg aerodynamic shroud tested at 12,000 RPM with containment safety margin.
              </p>
              <div className="text-[10px] text-emerald-400 font-bold">COMPLIANT (CFD Margin 2.40x)</div>
            </div>

            <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
              <span className="text-xs font-bold text-emerald-400">AGRIFLEX PNEUMATIC EXOSUIT</span>
              <p className="text-[11px] text-neutral-300">
                Pneumatic artificial muscle pressure regulator safety valve bursting threshold certified 6 bar max.
              </p>
              <div className="text-[10px] text-emerald-400 font-bold">COMPLIANT (Proof Tested 10 Bar)</div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 3 & 4 FALLBACK */}
      {(activeTab === 'scrutineering' || activeTab === 'telemetry') && (
        <div className="p-5 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-3 font-mono text-xs">
          <h4 className="text-xs uppercase tracking-widest text-red-400 font-bold">
            National Competition Scrutineering Inspection Checklist
          </h4>
          <p className="text-xs text-neutral-300">
            Kill switch circuitry, five-point safety harness mounting, firewall fluid containment, and brake light interlocks verified by Captain Sanjay Kumar S.
          </p>
        </div>
      )}

      {/* Context-Aware Email Composer Modal */}
      <EmailComposerModal
        isOpen={isEmailModalOpen}
        onClose={() => setIsEmailModalOpen(false)}
        currentUser={user}
        initialDomain="PROJECT"
        initialSubject="AGV & Aerial Systems — Weekly Progress Review & Milestone Verification"
        onEmailSent={() => {
          onRefreshDb();
        }}
      />
    </div>
  );
};
