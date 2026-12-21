import React, { useState } from 'react';
import { 
  Building, 
  FileText, 
  Download, 
  Send, 
  CheckCircle2, 
  Award, 
  ArrowUpRight, 
  ShieldCheck, 
  Layers, 
  Globe
} from 'lucide-react';
import { PilotProfile } from '../../types/auth';
import { PhoenixDatabaseSchema } from '../../server/databaseStore';
import { soundEngine } from '../../utils/soundEngine';

interface ExternalPartnerConsoleProps {
  user: PilotProfile;
  db: PhoenixDatabaseSchema;
  onOpenProspectus: () => void;
  onNavigate: (path: string) => void;
}

export const ExternalPartnerConsole: React.FC<ExternalPartnerConsoleProps> = ({
  user,
  db,
  onOpenProspectus,
  onNavigate
}) => {
  const [activeTab, setActiveTab] = useState<'highlights' | 'papers' | 'proposals' | 'contact'>('highlights');

  const [inquirySubject, setInquirySubject] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [inquirySuccess, setInquirySuccess] = useState<string | null>(null);

  const handleSendInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquirySubject.trim() || !inquiryMessage.trim()) return;
    soundEngine.playClick();
    setInquirySuccess('Inquiry received! Forwarded to Dr. J. Thanikachalam (Faculty Coordinator) and Head of External Relations.');
    setInquirySubject('');
    setInquiryMessage('');
    setTimeout(() => setInquirySuccess(null), 6000);
  };

  return (
    <div className="rounded-2xl border-2 border-sky-500/40 bg-neutral-950/90 p-6 md:p-8 text-left space-y-6 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-neutral-800 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono text-sky-400 uppercase tracking-widest font-bold mb-1">
            <Building className="w-4 h-4" />
            <span>EXTERNAL PARTNER &amp; CORPORATE COLLABORATOR PORTAL</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white font-['Space_Grotesk']">
            INDUSTRY PARTNER SUITE &bull; {user.fullName.toUpperCase()}
          </h2>
          <p className="text-xs text-neutral-400 mt-1">
            Affiliation: <strong className="text-white">{user.department}</strong> &bull; Authenticated Institutional Guest Access
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onOpenProspectus();
            }}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-black font-black uppercase tracking-wider text-xs transition-all shadow-lg flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download Sponsorship Prospectus</span>
          </button>
        </div>
      </div>

      {/* Nav Subtabs */}
      <div className="flex flex-wrap gap-2 border-b border-neutral-800 pb-3 font-mono text-xs">
        {[
          { id: 'highlights', label: 'Approved Project Highlights', icon: Layers },
          { id: 'papers', label: 'Verified Technical White Papers', icon: FileText },
          { id: 'proposals', label: 'Sponsorship Tier Packages', icon: Award },
          { id: 'contact', label: 'Inquiry & Liaison Portal', icon: Send },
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
              className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
                isSelected 
                  ? 'bg-sky-500 text-black shadow-lg shadow-sky-950/40' 
                  : 'bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* SUBTAB 1: PROJECT HIGHLIGHTS */}
      {activeTab === 'highlights' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-xs uppercase tracking-widest text-sky-400 font-bold">
                Approved Capstone Research Undertakings
              </h4>
              <p className="text-[11px] text-neutral-400">Public and partner-cleared engineering showcases from Mepco Schlenk Engineering College.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {db.projects.map(p => (
              <div key={p.id} className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
                <span className="text-[10px] text-sky-400 font-bold">{p.code} &bull; {p.division.toUpperCase()}</span>
                <h5 className="text-sm font-bold text-white font-['Space_Grotesk']">{p.title}</h5>
                <p className="text-xs text-neutral-400 font-sans line-clamp-3">{p.abstract}</p>
                <div className="text-[10px] text-amber-300 pt-2 border-t border-neutral-900">
                  Lead: {p.leadResearcher} &bull; Mentor: {p.facultyMentor}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 2: TECHNICAL WHITE PAPERS */}
      {activeTab === 'papers' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="p-5 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-sky-400 font-bold">
              Shared Technical White Papers &amp; CAD/CFD Telemetry
            </h4>
            <p className="text-xs text-neutral-300">
              Verified dossiers released to collegiate industrial partners under non-disclosure governance.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
                <span className="text-[10px] text-emerald-400 font-bold">WHITE PAPER #01</span>
                <h5 className="text-sm font-bold text-white font-['Space_Grotesk']">Inductive Wire Recharge in Autonomous UAVs</h5>
                <p className="text-[11px] text-neutral-400">Electromagnetic field harvesting from 11kV transmission conductors.</p>
                <button
                  type="button"
                  onClick={() => soundEngine.playClick()}
                  className="w-full py-1.5 rounded bg-neutral-800 hover:bg-neutral-700 text-white text-[10px] font-bold"
                >
                  Download Summary PDF
                </button>
              </div>

              <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
                <span className="text-[10px] text-amber-400 font-bold">WHITE PAPER #02</span>
                <h5 className="text-sm font-bold text-white font-['Space_Grotesk']">Bio-Inspired Pneumatic Artificial Muscle Modeling</h5>
                <p className="text-[11px] text-neutral-400">Biomechanic shoulder fatigue reduction in agricultural harvesters.</p>
                <button
                  type="button"
                  onClick={() => soundEngine.playClick()}
                  className="w-full py-1.5 rounded bg-neutral-800 hover:bg-neutral-700 text-white text-[10px] font-bold"
                >
                  Download Summary PDF
                </button>
              </div>

              <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
                <span className="text-[10px] text-sky-400 font-bold">WHITE PAPER #03</span>
                <h5 className="text-sm font-bold text-white font-['Space_Grotesk']">Decentralized SLAM in Modular AGV Fleets</h5>
                <p className="text-[11px] text-neutral-400">Multi-robot floor mapping using ROS2 and low-latency WiFi telemetry.</p>
                <button
                  type="button"
                  onClick={() => soundEngine.playClick()}
                  className="w-full py-1.5 rounded bg-neutral-800 hover:bg-neutral-700 text-white text-[10px] font-bold"
                >
                  Download Summary PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 3: SPONSORSHIP TIERS */}
      {activeTab === 'proposals' && (
        <div className="p-5 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-4 font-mono text-xs">
          <h4 className="text-xs uppercase tracking-widest text-sky-400 font-bold">
            2026-2027 Strategic Sponsorship Tiers &amp; Deliverables
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-xl bg-neutral-950 border border-amber-500/30 space-y-3">
              <span className="text-xs font-bold text-amber-400">TITANIUM PATRON</span>
              <div className="text-2xl font-black text-white font-['Space_Grotesk']">₹3,00,000+</div>
              <ul className="text-[11px] text-neutral-300 space-y-1.5 list-disc pl-4">
                <li>Primary vehicle livery placement on front cowl</li>
                <li>Exclusive campus pre-placement interview access</li>
                <li>Full telemetry test data sharing &amp; conference credits</li>
              </ul>
            </div>

            <div className="p-5 rounded-xl bg-neutral-950 border border-neutral-800 space-y-3">
              <span className="text-xs font-bold text-neutral-300">PLATINUM PARTNER</span>
              <div className="text-2xl font-black text-white font-['Space_Grotesk']">₹1,50,000+</div>
              <ul className="text-[11px] text-neutral-300 space-y-1.5 list-disc pl-4">
                <li>Side-pod and rear-wing livery branding</li>
                <li>Access to student talent directory and resumes</li>
                <li>Quarterly technical milestone dispatches</li>
              </ul>
            </div>

            <div className="p-5 rounded-xl bg-neutral-950 border border-neutral-800 space-y-3">
              <span className="text-xs font-bold text-sky-400">TECHNOLOGY PATRON</span>
              <div className="text-2xl font-black text-white font-['Space_Grotesk']">SOFTWARE / TOOLING</div>
              <ul className="text-[11px] text-neutral-300 space-y-1.5 list-disc pl-4">
                <li>In-kind computational licenses or raw stock</li>
                <li>Logo on national competition banners &amp; pit stalls</li>
                <li>Attribution in national design defense presentations</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 4: INQUIRY PORTAL */}
      {activeTab === 'contact' && (
        <div className="bg-neutral-900/80 rounded-xl p-5 border border-sky-500/30 space-y-4 font-mono text-xs">
          <div className="border-b border-neutral-800 pb-3">
            <h4 className="text-sm font-bold text-sky-400 uppercase tracking-wider flex items-center gap-2">
              <Send className="w-4 h-4" />
              <span>Direct Liaison to Faculty Coordinator &amp; External Relations</span>
            </h4>
            <p className="text-xs text-neutral-400 mt-1">
              Submit partnership proposals, technical inquiries, or guest lecture invitations directly to Dr. J. Thanikachalam.
            </p>
          </div>

          {inquirySuccess && (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
              {inquirySuccess}
            </div>
          )}

          <form onSubmit={handleSendInquiry} className="space-y-3">
            <div>
              <label className="text-neutral-400 uppercase block mb-1">Inquiry Subject</label>
              <input
                type="text"
                value={inquirySubject}
                onChange={(e) => setInquirySubject(e.target.value)}
                placeholder="e.g. Corporate Technical Sponsorship Proposal 2026-2027"
                required
                className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:border-sky-500"
              />
            </div>

            <div>
              <label className="text-neutral-400 uppercase block mb-1">Proposal Details</label>
              <textarea
                value={inquiryMessage}
                onChange={(e) => setInquiryMessage(e.target.value)}
                placeholder="Describe organization background, proposed partnership scope, or equipment donation..."
                rows={4}
                required
                className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:border-sky-500 font-sans"
              />
            </div>

            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-black font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Dispatch Proposal to Institutional Advisory Desk
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
