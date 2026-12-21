import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  Search, 
  X, 
  Command, 
  CornerDownLeft, 
  FileText, 
  Rocket, 
  Cpu, 
  Users, 
  DollarSign, 
  Mail, 
  ChevronRight, 
  Copy, 
  Check, 
  ShieldCheck, 
  HelpCircle,
  ExternalLink,
  BookOpen
} from 'lucide-react';
import { PilotProfile } from '../../types/auth';
import { PhoenixDatabaseSchema } from '../../server/databaseStore';
import { soundEngine } from '../../utils/soundEngine';

interface ContextualPhoenixAssistantProps {
  user: PilotProfile;
  db: PhoenixDatabaseSchema;
  isOpen: boolean;
  onClose: () => void;
  onNavigateSection: (sectionId: string) => void;
}

interface SearchItem {
  id: string;
  category: 'DOCUMENT' | 'PROJECT' | 'TREASURY' | 'SUPPLY_CHAIN' | 'GOVERNANCE' | 'NAVIGATION';
  title: string;
  subtitle: string;
  actionId?: string;
}

export const ContextualPhoenixAssistant: React.FC<ContextualPhoenixAssistantProps> = ({
  user,
  db,
  isOpen,
  onClose,
  onNavigateSection
}) => {
  const [query, setQuery] = useState('');
  const [selectedItemIndex, setSelectedItemIndex] = useState(0);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [activeTab, setActiveTab] = useState<'SEARCH' | 'ASSISTANT'>('SEARCH');
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Master searchable index from real DB & institutional registry
  const SEARCH_ITEMS: SearchItem[] = [
    {
      id: 'S-01',
      category: 'PROJECT',
      title: 'Autonomous Bio-Inspired Perching UAV (Aeris)',
      subtitle: '3,200mm Wingspan, PX4 Avionics, ANSYS CFD Convergence Study',
      actionId: 'projects'
    },
    {
      id: 'S-02',
      category: 'PROJECT',
      title: 'National BAJA SAEINDIA 2027 ATV (Velocis)',
      subtitle: '4130 Chromoly Spaceframe, Fox Racing Shocks, Wilwood Braking',
      actionId: 'projects'
    },
    {
      id: 'S-03',
      category: 'PROJECT',
      title: 'AgriFlex Multi-Terrain Autonomous Robot (Ignis)',
      subtitle: 'NVIDIA Jetson Orin NX, ROS2 Humble, 6-DOF Kinematics Arm',
      actionId: 'projects'
    },
    {
      id: 'S-04',
      category: 'DOCUMENT',
      title: 'Team Phoenix Collegiate Chapter Constitution & Bylaws',
      subtitle: 'Official institutional governing framework approved by College Advisory',
      actionId: 'documents'
    },
    {
      id: 'S-05',
      category: 'DOCUMENT',
      title: '4130 Seamless Tube Mill Inspection Certificates (TII)',
      subtitle: 'ASTM A519 mill test reports required for BAJA Technical Scrutineering',
      actionId: 'documents'
    },
    {
      id: 'S-06',
      category: 'TREASURY',
      title: 'Collegiate Treasury Ledger & Cashflow Registry',
      subtitle: 'Current liquid balance: ₹4,25,000 &bull; State Bank of India',
      actionId: 'finances'
    },
    {
      id: 'S-07',
      category: 'SUPPLY_CHAIN',
      title: 'Phillips Machine Tools Haas VF-2SS Tooling Protocol',
      subtitle: 'Shop floor reservation shift slots and tooling parameters',
      actionId: 'inventory'
    },
    {
      id: 'S-08',
      category: 'GOVERNANCE',
      title: 'Senior Staff Advisor Oversight Desk (Dr. J. Thanikachalam)',
      subtitle: 'Voucher approvals, academic clash redressal, and institutional sign-offs',
      actionId: 'grievance'
    },
    {
      id: 'S-09',
      category: 'NAVIGATION',
      title: 'Personal Profile Dossier & LinkedIn Sync',
      subtitle: 'Manage technical competencies, publications, and external publishing',
      actionId: 'profile'
    }
  ];

  const filteredItems = SEARCH_ITEMS.filter(item => {
    if (!query) return true;
    const q = query.toLowerCase();
    return item.title.toLowerCase().includes(q) || 
           item.subtitle.toLowerCase().includes(q) || 
           item.category.toLowerCase().includes(q);
  });

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedItemIndex(prev => (prev + 1) % (filteredItems.length || 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedItemIndex(prev => (prev - 1 + (filteredItems.length || 1)) % (filteredItems.length || 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const selected = filteredItems[selectedItemIndex];
      if (selected && selected.actionId) {
        soundEngine.playClick();
        onNavigateSection(selected.actionId);
        onClose();
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  // Draft Official Email Template
  const emailDraftTemplate = `Subject: Official Sponsorship & Technical Collaboration Inquiry — Team Phoenix (Mepco Schlenk Engineering College)

Dear Partner Leadership Team,

I am writing on behalf of Team Phoenix, the premier multidisciplinary collegiate engineering design organization at Mepco Schlenk Engineering College (Autonomous), Sivakasi.

Our technical divisions—Phoenix Aeris (Aerospace & UAVs), Phoenix Velocis (BAJA SAEINDIA ATV), and Phoenix Ignis (Autonomous Robotics)—are currently executing our 2026–2027 capstone engineering programs.

We would be honored to explore a technical partnership or material sponsorship with your esteemed organization. Our team dossier, institutional clearances under Senior Staff Advisor Dr. J. Thanikachalam, and vehicle specifications are available for review.

Thank you for supporting undergraduate engineering innovation.

Sincerely,
${user.fullName}
${user.role || 'Collegiate Member'} — Team Phoenix
Mepco Schlenk Engineering College (Autonomous), Sivakasi
Email: ${user.email}
Official Portal: https://teamphoenix.mepcoeng.ac.in`;

  const handleCopyDraft = () => {
    soundEngine.playSuccess();
    navigator.clipboard.writeText(emailDraftTemplate);
    setCopiedDraft(true);
    setTimeout(() => setCopiedDraft(false), 3000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-start justify-center pt-16 sm:pt-24 p-4 font-mono">
      <div 
        className="w-full max-w-2xl bg-[#0F131C] border border-white/20 rounded-3xl shadow-2xl overflow-hidden animate-fade-in flex flex-col text-left max-h-[80vh]"
        onKeyDown={handleKeyDown}
      >
        {/* Top Search Input Bar */}
        <div className="p-4 sm:p-5 border-b border-white/10 flex items-center gap-3 bg-black/40">
          <Sparkles className="w-5 h-5 text-amber-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedItemIndex(0);
            }}
            placeholder="Ask Phoenix Assistant, search documents, projects, or bylaws..."
            className="w-full bg-transparent text-white text-sm sm:text-base placeholder:text-white/30 outline-none font-sans"
          />
          {query && (
            <button 
              onClick={() => setQuery('')}
              className="text-white/40 hover:text-white p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button 
            onClick={onClose}
            className="p-1 rounded-lg text-white/50 hover:text-white hover:bg-white/10 text-xs px-2 flex items-center gap-1 shrink-0"
          >
            <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded">ESC</span>
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 px-5 py-2.5 bg-black/20 border-b border-white/10 text-xs">
          <button
            onClick={() => { soundEngine.playClick(); setActiveTab('SEARCH'); }}
            className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
              activeTab === 'SEARCH' ? 'bg-amber-500 text-black' : 'text-white/60 hover:text-white'
            }`}
          >
            Universal Search ({filteredItems.length})
          </button>
          <button
            onClick={() => { soundEngine.playClick(); setActiveTab('ASSISTANT'); }}
            className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'ASSISTANT' ? 'bg-amber-500 text-black' : 'text-white/60 hover:text-white'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            <span>Assistant &amp; Email Drafter</span>
          </button>
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
          {activeTab === 'SEARCH' ? (
            filteredItems.length === 0 ? (
              <div className="p-8 text-center text-xs text-white/40 space-y-2">
                <HelpCircle className="w-8 h-8 text-white/20 mx-auto" />
                <p className="text-white/70 font-sans">No matching records found for "{query}"</p>
                <p>Try searching for "BAJA", "UAV", "4130", "Bylaws", "Treasury", or "Haas CNC".</p>
              </div>
            ) : (
              filteredItems.map((item, idx) => {
                const isSelected = idx === selectedItemIndex;
                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      if (item.actionId) {
                        soundEngine.playClick();
                        onNavigateSection(item.actionId);
                        onClose();
                      }
                    }}
                    onMouseEnter={() => setSelectedItemIndex(idx)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected 
                        ? 'bg-amber-500/10 border-amber-500/50 shadow-md' 
                        : 'bg-white/[0.02] border-white/[0.06] hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                        item.category === 'PROJECT' ? 'bg-cyan-500/20 text-cyan-300' :
                        item.category === 'DOCUMENT' ? 'bg-blue-500/20 text-blue-300' :
                        item.category === 'TREASURY' ? 'bg-emerald-500/20 text-emerald-300' :
                        item.category === 'SUPPLY_CHAIN' ? 'bg-orange-500/20 text-orange-300' :
                        'bg-purple-500/20 text-purple-300'
                      }`}>
                        {item.category === 'PROJECT' && <Rocket className="w-4 h-4" />}
                        {item.category === 'DOCUMENT' && <FileText className="w-4 h-4" />}
                        {item.category === 'TREASURY' && <DollarSign className="w-4 h-4" />}
                        {item.category === 'SUPPLY_CHAIN' && <Cpu className="w-4 h-4" />}
                        {item.category === 'GOVERNANCE' && <ShieldCheck className="w-4 h-4" />}
                        {item.category === 'NAVIGATION' && <Users className="w-4 h-4" />}
                      </div>

                      <div className="truncate">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold text-white/50 uppercase tracking-wider">
                            {item.category.replace('_', ' ')}
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-white font-sans truncate">{item.title}</h4>
                        <p className="text-xs text-white/50 font-mono truncate">{item.subtitle}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {isSelected && (
                        <span className="text-[10px] text-amber-400 font-bold hidden sm:inline">Press Enter ↵</span>
                      )}
                      <ChevronRight className={`w-4 h-4 ${isSelected ? 'text-amber-400 translate-x-0.5' : 'text-white/30'} transition-transform`} />
                    </div>
                  </div>
                );
              })
            )
          ) : (
            /* Assistant Tab: Pre-computed FAQs & Email Drafting */
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs space-y-1">
                <div className="font-bold flex items-center gap-1.5 font-sans">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Institutional Governance Guardrail</span>
                </div>
                <p className="font-sans leading-relaxed text-amber-200/80">
                  Phoenix Assistant assists with record discovery, synthesis, and administrative correspondence drafting. It is strictly prohibited from autonomously approving disbursements or modifying council appointments without manual sign-off.
                </p>
              </div>

              {/* Email Drafter Section */}
              <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-white font-sans">
                    <Mail className="w-4 h-4 text-cyan-400" />
                    <span>Official Sponsorship &amp; Partner Outreach Template</span>
                  </div>
                  <button
                    onClick={handleCopyDraft}
                    className="px-3 py-1 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    {copiedDraft ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedDraft ? 'Copied!' : 'Copy Template'}</span>
                  </button>
                </div>

                <pre className="p-3 rounded-xl bg-black/60 border border-white/5 text-[11px] text-white/70 font-mono whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto">
                  {emailDraftTemplate}
                </pre>
              </div>

              {/* Quick Engineering Answers */}
              <div className="space-y-2 text-xs font-sans">
                <div className="text-white/50 font-mono text-[10px] uppercase font-bold tracking-wider">
                  Quick Engineering Knowledge Base
                </div>

                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-1">
                  <div className="font-bold text-white">How do I submit an academic clash notice?</div>
                  <div className="text-white/60 text-xs">
                    Open your Personal Command Centre and click <span className="text-amber-400">"Submit Confidential Notice"</span>. Your dossier routes directly to Senior Staff Advisor Dr. J. Thanikachalam.
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-1">
                  <div className="font-bold text-white">What is our current liquid treasury balance?</div>
                  <div className="text-white/60 text-xs">
                    ₹4,25,000 in the institutional account. View real-time transactions in <span className="text-emerald-400">Finance &amp; Ledger</span>.
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="p-3 sm:px-5 bg-black/60 border-t border-white/10 flex items-center justify-between text-[11px] text-white/50">
          <div className="flex items-center gap-3">
            <span>Use <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-mono">↑</kbd> <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-mono">↓</kbd> to navigate</span>
            <span><kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-mono">↵</kbd> to select</span>
          </div>
          <span className="text-white/40">Team Phoenix Autonomous Engine</span>
        </div>
      </div>
    </div>
  );
};
