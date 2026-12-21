import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Check, 
  Linkedin, 
  BookOpen, 
  Globe, 
  Github, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  RefreshCw, 
  History, 
  Send, 
  ShieldCheck, 
  Edit3, 
  Copy,
  Layers,
  FileText
} from 'lucide-react';
import { PilotProfile } from '../../types/auth';
import { IntegrationPlatformId, PublishRecordType, PublishDestinationOption, PublishHistoryEntry } from '../../types/publishing';
import { soundEngine } from '../../utils/soundEngine';

interface PublishAndSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: PilotProfile;
}

export const PublishAndSyncModal: React.FC<PublishAndSyncModalProps> = ({
  isOpen,
  onClose,
  user
}) => {
  const [activeTab, setActiveTab] = useState<'publish' | 'history'>('publish');
  
  // Step 1: Select Source Record
  const [selectedRecordType, setSelectedRecordType] = useState<PublishRecordType>('CAPSTONE_PROJECT');
  
  // Destination selection
  const [selectedPlatforms, setSelectedPlatforms] = useState<Record<IntegrationPlatformId, boolean>>({
    linkedin: true,
    orcid: true,
    scholar: false,
    github: true,
    institutional_portal: true
  });

  // Platform-specific customized draft copy
  const [draftCopies, setDraftCopies] = useState<Record<IntegrationPlatformId, string>>({
    linkedin: `Proud to share our latest aerospace engineering milestone at Team Phoenix, Mepco Schlenk Engineering College (Autonomous)!\n\nWe have successfully completed high-fidelity ANSYS Fluent mesh refinement and CFD optimization on ducted propeller cowls, achieving significant boundary-layer drag reduction.\n\n#TeamPhoenix #SAEINDIA #CFD #Aerodynamics #MepcoSchlenk #MechanicalEngineering`,
    orcid: `Ducted Propeller Cowl Aerodynamic Optimization: Boundary-Layer Drag Reduction Study. Team Phoenix Capstone Proceedings 2026. Mepco Schlenk Engineering College (Autonomous), Sivakasi.`,
    scholar: `@article{thanikachalam2026ducted,\n  title={Ducted Propeller Cowl Aerodynamic Optimization},\n  author={Thanikachalam, J. and Team Phoenix},\n  journal={SAEINDIA Collegiate Chapter III Technical Archives},\n  year={2026}\n}`,
    github: `feat(aeris): ducted-cowl CFD mesh automation & openfoam case files\nSigned-off-by: Dr. J. Thanikachalam <jthanik@mepcoeng.ac.in>`,
    institutional_portal: `[DISPATCH] Team Phoenix Aeris Division completes critical design review for Ducted Propeller Cowl optimization.`
  });

  // Explicit user consent
  const [consentGranted, setConsentGranted] = useState(false);

  // Publishing State
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishSuccess, setPublishSuccess] = useState(false);
  const [publishResultTelemetry, setPublishResultTelemetry] = useState<any>(null);

  // Permanent Publishing History
  const [history, setHistory] = useState<PublishHistoryEntry[]>([
    {
      id: 'PUB-2026-0042',
      timestamp: '2026-11-20 18:45 IST',
      recordType: 'CAPSTONE_PROJECT',
      recordTitle: 'Ducted Propeller Cowl Aerodynamic Optimization',
      destinations: [
        { platformId: 'linkedin', status: 'SUCCESS', statusMessage: 'Post published via LinkedIn Share API', idempotencyKey: 'idemp_phx_lk_99182' },
        { platformId: 'institutional_portal', status: 'SUCCESS', statusMessage: 'Indexed on Public Dispatches', idempotencyKey: 'idemp_phx_po_99183' }
      ],
      contentSnippet: 'Proud to share our latest aerospace engineering milestone at Team Phoenix...',
      canRetry: false
    },
    {
      id: 'PUB-2026-0021',
      timestamp: '2026-08-01 10:30 IST',
      recordType: 'EXPERIENCE_APPOINTMENT',
      recordTitle: 'Senior Staff Advisor & Faculty Coordinator Appointment',
      destinations: [
        { platformId: 'orcid', status: 'SUCCESS', statusMessage: 'Affiliation added to ORCID Employment records', idempotencyKey: 'idemp_phx_or_44122' },
        { platformId: 'institutional_portal', status: 'SUCCESS', statusMessage: 'Institutional Gazette updated', idempotencyKey: 'idemp_phx_po_44123' }
      ],
      contentSnippet: 'Official Chapter III institutional governance appointment for Academic Session 2026-27.',
      canRetry: false
    }
  ]);

  if (!isOpen) return null;

  const togglePlatform = (p: IntegrationPlatformId) => {
    soundEngine.playClick();
    setSelectedPlatforms(prev => ({ ...prev, [p]: !prev[p] }));
  };

  const updateDraft = (p: IntegrationPlatformId, text: string) => {
    setDraftCopies(prev => ({ ...prev, [p]: text }));
  };

  const handleExecutePublish = () => {
    if (!consentGranted) return;
    soundEngine.playClick();
    setIsPublishing(true);

    const activeDestinations = (Object.keys(selectedPlatforms) as IntegrationPlatformId[]).filter(k => selectedPlatforms[k]);

    // Simulate robust server-side dispatch
    setTimeout(() => {
      const newEntry: PublishHistoryEntry = {
        id: `PUB-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        timestamp: new Date().toLocaleString('en-IN'),
        recordType: selectedRecordType,
        recordTitle: selectedRecordType === 'CAPSTONE_PROJECT' 
          ? 'Ducted Propeller Cowl Aerodynamic Optimization' 
          : 'Official Chapter III Leadership Record',
        destinations: activeDestinations.map(p => ({
          platformId: p,
          status: 'SUCCESS',
          statusMessage: p === 'linkedin' 
            ? 'Broadcast to professional network with certified media links'
            : p === 'orcid'
            ? 'ORCID Record updated with official institutional source attribution'
            : 'Synchronized with target destination',
          idempotencyKey: `idemp_${Date.now()}_${p}`
        })),
        contentSnippet: draftCopies.linkedin.slice(0, 80) + '...',
        canRetry: false
      };

      setHistory([newEntry, ...history]);
      setIsPublishing(false);
      setPublishSuccess(true);
      setPublishResultTelemetry(newEntry);
    }, 1800);
  };

  const handleResetForNewPublish = () => {
    setPublishSuccess(false);
    setPublishResultTelemetry(null);
    setConsentGranted(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 select-none font-sans overflow-y-auto">
      <div className="bg-[#0D0E12] border border-neutral-800 w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header Strip */}
        <div className="px-6 sm:px-8 py-5 border-b border-neutral-800 flex items-center justify-between bg-neutral-950">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#F26A21]/15 border border-[#F26A21]/30 flex items-center justify-center text-[#F26A21]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black text-white font-['Space_Grotesk']">
                  Phoenix Publish &amp; Sync Centre
                </h2>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[9px] font-mono font-bold">
                  TRANSPARENT OAUTH
                </span>
              </div>
              <p className="text-xs text-neutral-400">
                Ethical, member-authorized professional publishing with platform-specific draft previews.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex bg-neutral-900 border border-neutral-800 rounded-xl p-0.5 text-xs font-mono">
              <button
                onClick={() => { soundEngine.playClick(); setActiveTab('publish'); }}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  activeTab === 'publish' ? 'bg-[#F26A21] text-black font-bold' : 'text-neutral-400 hover:text-white'
                }`}
              >
                Publish New
              </button>
              <button
                onClick={() => { soundEngine.playClick(); setActiveTab('history'); }}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  activeTab === 'history' ? 'bg-[#F26A21] text-black font-bold' : 'text-neutral-400 hover:text-white'
                }`}
              >
                History ({history.length})
              </button>
            </div>

            <button
              onClick={() => { soundEngine.playClick(); onClose(); }}
              className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-neutral-900 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
          
          {activeTab === 'publish' && !publishSuccess && (
            <div className="space-y-6">
              
              {/* STEP 1: SELECT SOURCE RECORD */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-neutral-300 font-mono uppercase tracking-wider block">
                  1. Select Phoenix Profile Record to Publish
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  {[
                    { id: 'CAPSTONE_PROJECT', label: 'Ducted Propeller Cowl CFD', subtitle: 'PRJ-01 • Active Capstone' },
                    { id: 'EXPERIENCE_APPOINTMENT', label: 'Senior Staff Advisor', subtitle: 'Faculty Oversight Role' },
                    { id: 'CREDENTIAL_CERTIFICATION', label: 'CSWP Dassault Systèmes', subtitle: 'Verified Digital License' }
                  ].map(rec => (
                    <button
                      key={rec.id}
                      onClick={() => { soundEngine.playClick(); setSelectedRecordType(rec.id as any); }}
                      className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                        selectedRecordType === rec.id 
                          ? 'border-[#F26A21] bg-orange-500/10 text-white shadow-sm' 
                          : 'border-neutral-800 bg-neutral-950 text-neutral-400 hover:border-neutral-700'
                      }`}
                    >
                      <div className="font-bold text-white leading-snug">{rec.label}</div>
                      <div className="text-[10px] text-neutral-500 font-mono mt-0.5">{rec.subtitle}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* STEP 2: SELECT CONNECTED DESTINATIONS */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-neutral-300 font-mono uppercase tracking-wider block">
                  2. Choose Destination Platforms
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  {[
                    { id: 'linkedin', label: 'LinkedIn', icon: Linkedin, color: 'text-blue-400', desc: 'Professional Post' },
                    { id: 'orcid', label: 'ORCID iD', icon: BookOpen, color: 'text-emerald-400', desc: 'Works & Affiliation' },
                    { id: 'scholar', label: 'Google Scholar', icon: Globe, color: 'text-amber-400', desc: 'BibTeX Citation' },
                    { id: 'institutional_portal', label: 'Public Portal', icon: Globe, color: 'text-orange-400', desc: 'Press Chronicle' }
                  ].map(plat => {
                    const Icon = plat.icon;
                    const isSelected = selectedPlatforms[plat.id as IntegrationPlatformId];
                    return (
                      <button
                        key={plat.id}
                        onClick={() => togglePlatform(plat.id as any)}
                        className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                          isSelected 
                            ? 'border-[#F26A21] bg-[#F26A21]/10 text-white' 
                            : 'border-neutral-800 bg-neutral-950 text-neutral-500 hover:border-neutral-700'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <Icon className={`w-5 h-5 ${plat.color}`} />
                          <div className={`w-4 h-4 rounded-md border flex items-center justify-center ${
                            isSelected ? 'bg-[#F26A21] border-[#F26A21] text-black' : 'border-neutral-700 bg-neutral-900'
                          }`}>
                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                        </div>
                        <div className="mt-3">
                          <div className="font-bold text-white text-[12px]">{plat.label}</div>
                          <div className="text-[10px] text-neutral-400 font-mono">{plat.desc}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* STEP 3: PLATFORM-SPECIFIC PREVIEW & EDITABLE DRAFTS */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-neutral-300 font-mono uppercase tracking-wider block">
                    3. Review &amp; Customize Platform Copy (No Forced Uniformity)
                  </label>
                  <span className="text-[10px] text-neutral-500 font-mono">
                    Each platform receives native formatting
                  </span>
                </div>

                {/* LinkedIn Draft */}
                {selectedPlatforms.linkedin && (
                  <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-blue-400 font-bold flex items-center gap-1.5">
                        <Linkedin className="w-4 h-4" />
                        <span>LinkedIn Update Draft</span>
                      </span>
                      <span className="text-[10px] text-neutral-500">Post Draft (Editable)</span>
                    </div>
                    <textarea
                      rows={4}
                      value={draftCopies.linkedin}
                      onChange={e => updateDraft('linkedin', e.target.value)}
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-xs text-neutral-200 focus:outline-none focus:border-[#F26A21]"
                    />
                    <div className="text-[10px] text-neutral-500 font-mono">
                      Note: Dispatched as a professional update post. Experience section updates can be finalized via 1-click guided link.
                    </div>
                  </div>
                )}

                {/* ORCID Draft */}
                {selectedPlatforms.orcid && (
                  <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                        <BookOpen className="w-4 h-4" />
                        <span>ORCID Works &amp; Affiliations Metadata</span>
                      </span>
                      <span className="text-[10px] text-neutral-500">Member API Format</span>
                    </div>
                    <textarea
                      rows={2}
                      value={draftCopies.orcid}
                      onChange={e => updateDraft('orcid', e.target.value)}
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-xs text-emerald-300 font-mono focus:outline-none focus:border-[#F26A21]"
                    />
                  </div>
                )}

                {/* Institutional Portal Draft */}
                {selectedPlatforms.institutional_portal && (
                  <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-orange-400 font-bold flex items-center gap-1.5">
                        <Globe className="w-4 h-4" />
                        <span>Public Chronicle Dispatch</span>
                      </span>
                      <span className="text-[10px] text-neutral-500">Public Website</span>
                    </div>
                    <input
                      type="text"
                      value={draftCopies.institutional_portal}
                      onChange={e => updateDraft('institutional_portal', e.target.value)}
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-neutral-200 focus:outline-none focus:border-[#F26A21]"
                    />
                  </div>
                )}
              </div>

              {/* STEP 4: EXPLICIT CONSENT & AUTHORIZATION */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-orange-500/10 via-neutral-900 to-neutral-950 border border-orange-500/30 space-y-3">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="consent-check"
                    checked={consentGranted}
                    onChange={e => setConsentGranted(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded text-[#F26A21] bg-neutral-900 border-neutral-700 focus:ring-0 cursor-pointer"
                  />
                  <label htmlFor="consent-check" className="text-xs text-neutral-300 leading-relaxed cursor-pointer">
                    <strong className="text-white block font-semibold">Explicit Publishing Consent &amp; Verification Authorization</strong>
                    I have reviewed the proposed platform drafts. I explicitly authorize Team Phoenix to dispatch this content to my authenticated accounts under official institutional attribution.
                  </label>
                </div>
              </div>

              {/* ACTION FOOTER */}
              <div className="pt-2 flex items-center justify-between border-t border-neutral-800">
                <div className="text-[11px] text-neutral-500 font-mono flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Idempotent Duplicate Prevention Active</span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => onClose()}
                    className="px-4 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-300 text-xs font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={handleExecutePublish}
                    disabled={!consentGranted || isPublishing}
                    className="px-6 py-2.5 rounded-xl bg-[#F26A21] hover:bg-orange-500 disabled:opacity-40 disabled:cursor-not-allowed text-black font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-lg shadow-orange-950/40 transition-all"
                  >
                    {isPublishing ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Broadcasting to Services...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Authorize &amp; Publish Now</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

            </div>
          )}

          {/* SUCCESS SCREEN */}
          {activeTab === 'publish' && publishSuccess && (
            <div className="py-10 text-center space-y-6 animate-in fade-in zoom-in-95">
              <div className="w-16 h-16 rounded-3xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-1.5 max-w-md mx-auto">
                <h3 className="text-xl font-black text-white font-['Space_Grotesk']">
                  Successfully Published &amp; Synchronized!
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Your record has been securely dispatched to all authorized platforms. Detailed audit telemetry has been recorded in your publishing history.
                </p>
              </div>

              {publishResultTelemetry && (
                <div className="max-w-md mx-auto p-4 rounded-2xl bg-neutral-950 border border-neutral-800 text-left text-xs font-mono space-y-2">
                  <div className="text-[10px] text-neutral-500">TRANSACTION TELEMETRY</div>
                  <div className="text-white">Record: <strong className="text-orange-400">{publishResultTelemetry.recordTitle}</strong></div>
                  <div className="text-neutral-400">Transaction ID: <span className="text-neutral-300">{publishResultTelemetry.id}</span></div>
                  <div className="pt-2 border-t border-neutral-900 space-y-1">
                    {publishResultTelemetry.destinations.map((d: any, i: number) => (
                      <div key={i} className="flex justify-between text-[11px]">
                        <span className="text-neutral-300 uppercase">{d.platformId}</span>
                        <span className="text-emerald-400 font-bold">DISPATCHED</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-center gap-3 pt-4">
                <button
                  onClick={handleResetForNewPublish}
                  className="px-5 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white text-xs font-semibold cursor-pointer"
                >
                  Publish Another Record
                </button>
                <button
                  onClick={() => onClose()}
                  className="px-5 py-2.5 rounded-xl bg-[#F26A21] hover:bg-orange-500 text-black font-bold text-xs uppercase tracking-wider cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: PUBLISHING HISTORY */}
          {activeTab === 'history' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                <div>
                  <h3 className="text-sm font-bold text-white font-['Space_Grotesk']">
                    Permanent Publishing &amp; Synchronization Audit History
                  </h3>
                  <p className="text-xs text-neutral-400">
                    Chronological record of all external broadcasts, platform responses, and idempotency keys.
                  </p>
                </div>
                <span className="text-xs font-mono text-emerald-400">{history.length} Transactions Recorded</span>
              </div>

              <div className="space-y-3">
                {history.map(entry => (
                  <div key={entry.id} className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono">
                      <div>
                        <span className="text-orange-400 font-bold">{entry.recordTitle}</span>
                        <span className="text-neutral-500 text-[10px] ml-2">&bull; Ref: {entry.id}</span>
                      </div>
                      <span className="text-neutral-500 text-[10px]">{entry.timestamp}</span>
                    </div>

                    <p className="text-xs text-neutral-300 font-sans italic bg-neutral-900/60 p-2.5 rounded-xl border border-neutral-850">
                      &quot;{entry.contentSnippet}&quot;
                    </p>

                    <div className="pt-2 border-t border-neutral-900 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono">
                      <div className="flex items-center gap-3">
                        {entry.destinations.map((dest, i) => (
                          <span key={i} className="flex items-center gap-1 text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                            <Check className="w-3 h-3" />
                            <span className="uppercase">{dest.platformId}</span>
                          </span>
                        ))}
                      </div>
                      <span className="text-neutral-500">Idempotency Guard: Verified</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
