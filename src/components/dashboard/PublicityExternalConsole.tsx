import React, { useState } from 'react';
import { 
  Radio, 
  Send, 
  Building, 
  CheckCircle2, 
  Clock, 
  Globe, 
  FileText, 
  ShieldCheck, 
  Layers, 
  Image,
  ArrowUpRight,
  Mail
} from 'lucide-react';
import { PilotProfile } from '../../types/auth';
import { PhoenixDatabaseSchema } from '../../server/databaseStore';
import { soundEngine } from '../../utils/soundEngine';
import { EmailComposerModal } from '../connect/EmailComposerModal';

interface PublicityExternalConsoleProps {
  user: PilotProfile;
  db: PhoenixDatabaseSchema;
}

export const PublicityExternalConsole: React.FC<PublicityExternalConsoleProps> = ({ user, db }) => {
  const isExternalRel = user.officeBearerRoleId === 'head-external-relations';
  const [activeTab, setActiveTab] = useState<'sponsors' | 'mou' | 'broadcast' | 'brand'>(
    isExternalRel ? 'sponsors' : 'broadcast'
  );
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

  // Corporate Sponsors Pipeline
  const [sponsorsList] = useState([
    { name: 'ANSYS India Pvt. Ltd.', tier: 'Title Computational Patron', status: 'ACTIVE_MOU', value: '100% FEA & CFD Licenses (₹14.5L equivalent)', deliverables: 'Front wing logo & research paper citation' },
    { name: 'Dassault Systèmes / SolidWorks', tier: 'CAD Modeling Partner', status: 'ACTIVE_MOU', value: '60 Education Network Seats', deliverables: 'Nosecone badge & campus workshop branding' },
    { name: 'MathWorks India', tier: 'Simulation & Model-Based Design', status: 'ACTIVE_MOU', value: 'Simulink / MATLAB Flight Licenses', deliverables: 'Telemetry dashboard attribution' },
    { name: 'Altair Engineering', tier: 'Topology Optimization Partner', status: 'ACTIVE_MOU', value: 'OptiStruct & Inspire Suite', deliverables: 'Lightweight suspension report' },
    { name: 'Tube Investments of India (TII)', tier: 'Raw Materials Patron', status: 'PIPELINE', value: '₹1.5L Seamless 4130 Tube Stock', deliverables: 'Chassis side-pod branding' }
  ]);

  // Social Media & Publicity Pipeline
  const [mediaPosts, setMediaPosts] = useState([
    { id: 'POST-01', platform: 'LinkedIn & YouTube', title: 'AgriFlex Exosuit Biomechanical Field Trials Video Teaser', date: '2026-11-22', status: 'SCHEDULED' },
    { id: 'POST-02', platform: 'Instagram & Web', title: 'Autonomous Perching UAV Induction Wire Grip CAD Showcase', date: '2026-11-25', status: 'IN_REVIEW' },
    { id: 'POST-03', platform: 'Press Release', title: 'Mepco Team Phoenix Qualifies for National SAE BAJA 2027 Virtuals', date: '2026-11-28', status: 'DRAFT' }
  ]);

  return (
    <div className="rounded-2xl border-2 border-pink-500/40 bg-neutral-950/90 p-6 md:p-8 text-left space-y-6 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-neutral-800 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono text-pink-400 uppercase tracking-widest font-bold mb-1">
            <Radio className="w-4 h-4" />
            <span>PUBLIC RELATIONS &amp; EXTERNAL ENGAGEMENT // CHAPTER VI</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white font-['Space_Grotesk']">
            {isExternalRel ? 'HEAD OF EXTERNAL RELATIONS & CORPORATE CRM' : 'PUBLICITY CHAIR MEDIA DISPATCH CONSOLE'}
          </h2>
          <p className="text-xs text-neutral-400 mt-1">
            {isExternalRel 
              ? 'Corporate outreach CRM, industrial sponsorship pipeline, bilateral MoUs, and partner deliverables fulfillment.'
              : 'Publicity calendar, press releases, social media broadcast schedule, official media archives, and brand compliance.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setIsEmailModalOpen(true);
            }}
            className="px-3.5 py-1.5 rounded-lg border border-pink-500/40 bg-pink-500/10 hover:bg-pink-500/20 text-pink-300 font-mono text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-sm"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Send Sponsor Outreach</span>
          </button>
          <span className="text-xs font-mono px-3 py-1.5 rounded-full border border-pink-500/40 bg-pink-500/10 text-pink-300 font-bold flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            EXTERNAL ENGAGEMENT
          </span>
        </div>
      </div>

      {/* Nav Subtabs */}
      <div className="flex flex-wrap gap-2 border-b border-neutral-800 pb-3">
        {[
          { id: 'sponsors', label: 'Corporate Sponsors & CRM', icon: Building },
          { id: 'mou', label: 'MoUs & Deliverables Tracking', icon: FileText },
          { id: 'broadcast', label: 'Media Broadcast Calendar', icon: Radio },
          { id: 'brand', label: 'Brand Guidelines & Press Kit', icon: Image },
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
                  ? 'bg-pink-500 text-black shadow-lg shadow-pink-950/40' 
                  : 'bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* SUBTAB 1: CORPORATE SPONSORS */}
      {activeTab === 'sponsors' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-xs uppercase tracking-widest text-pink-400 font-bold">
                Corporate Patrons &amp; Technology Alliances (Head of External Relations)
              </h4>
              <p className="text-[11px] text-neutral-400">Institutional MoUs managed under Faculty Coordinator supervision.</p>
            </div>
            <span className="text-[10px] text-emerald-400 font-bold">5 ACTIVE ALLIANCES</span>
          </div>

          <div className="space-y-3">
            {sponsorsList.map((s, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-white font-bold text-sm font-['Space_Grotesk']">{s.name}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-pink-500/10 text-pink-400 border border-pink-500/20 font-bold">
                      {s.tier}
                    </span>
                  </div>
                  <div className="text-[11px] text-emerald-400 font-bold">{s.value}</div>
                  <div className="text-[10px] text-neutral-400">Deliverable Commitment: {s.deliverables}</div>
                </div>

                <span className={`px-2.5 py-1 rounded text-[10px] font-bold border shrink-0 ${
                  s.status === 'ACTIVE_MOU' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                }`}>
                  {s.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 2: MOUS & DELIVERABLES */}
      {activeTab === 'mou' && (
        <div className="p-5 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-4 font-mono text-xs">
          <h4 className="text-xs uppercase tracking-widest text-pink-400 font-bold">
            Bilateral MoU Deliverable Fulfillment Checklists
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-white font-bold">ANSYS India Deliverables</span>
                <span className="text-emerald-400 font-bold text-[10px]">100% COMPLETE ✓</span>
              </div>
              <ul className="text-[11px] text-neutral-400 space-y-1 list-disc pl-4">
                <li>Vehicle front wing sticker placement verified</li>
                <li>CFD mesh simulation white paper citation generated</li>
                <li>Mid-term utilization report submitted to ANSYS Academic</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-white font-bold">Dassault Systèmes Deliverables</span>
                <span className="text-emerald-400 font-bold text-[10px]">100% COMPLETE ✓</span>
              </div>
              <ul className="text-[11px] text-neutral-400 space-y-1 list-disc pl-4">
                <li>SolidWorks badge on cockpit roll-cage frame</li>
                <li>Hands-on parametric modeling workshop hosted</li>
                <li>High-resolution render assets delivered to media team</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 3: MEDIA BROADCAST */}
      {activeTab === 'broadcast' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-xs uppercase tracking-widest text-pink-400 font-bold">
                Social Broadcast Pipeline (Publicity Chair)
              </h4>
              <p className="text-[11px] text-neutral-400">Planned media releases across LinkedIn, YouTube, and collegiate portals.</p>
            </div>
          </div>

          <div className="space-y-3">
            {mediaPosts.map(post => (
              <div key={post.id} className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 flex items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-pink-400 font-bold">{post.platform}</span>
                    <span className="text-[10px] text-neutral-500">&bull; {post.date}</span>
                  </div>
                  <h5 className="text-sm font-bold text-white font-['Space_Grotesk'] mt-1">{post.title}</h5>
                </div>
                <span className="px-2.5 py-1 rounded text-[10px] font-bold bg-amber-500/10 border border-amber-500/30 text-amber-300">
                  {post.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 4: BRAND GUIDELINES */}
      {activeTab === 'brand' && (
        <div className="p-5 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-3 font-mono text-xs">
          <h4 className="text-xs uppercase tracking-widest text-pink-400 font-bold">
            Team Phoenix Official Brand Identity Guidelines
          </h4>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2">
            <div className="p-3 rounded-lg bg-[#F26A21] text-black font-bold text-center">
              <div>#F26A21</div>
              <div className="text-[9px] uppercase">Phoenix Orange</div>
            </div>
            <div className="p-3 rounded-lg bg-[#17191D] text-white font-bold text-center border border-white/20">
              <div>#17191D</div>
              <div className="text-[9px] uppercase">Deep Charcoal</div>
            </div>
            <div className="p-3 rounded-lg bg-[#292D33] text-white font-bold text-center border border-white/20">
              <div>#292D33</div>
              <div className="text-[9px] uppercase">Graphite</div>
            </div>
            <div className="p-3 rounded-lg bg-[#F7F6F2] text-black font-bold text-center">
              <div>#F7F6F2</div>
              <div className="text-[9px] uppercase">Warm White</div>
            </div>
            <div className="p-3 rounded-lg bg-[#8A9099] text-black font-bold text-center">
              <div>#8A9099</div>
              <div className="text-[9px] uppercase">Muted Grey</div>
            </div>
          </div>
        </div>
      )}

      {/* Context-Aware Email Composer Modal */}
      <EmailComposerModal
        isOpen={isEmailModalOpen}
        onClose={() => setIsEmailModalOpen(false)}
        currentUser={user}
        initialDomain="SPONSORSHIP"
        initialSubject="TEAM PHOENIX // Corporate R&D Sponsorship & Technology Partnership Proposal 2026-2027"
        onEmailSent={() => {}}
      />
    </div>
  );
};
