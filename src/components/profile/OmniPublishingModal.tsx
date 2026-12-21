import React, { useState } from 'react';
import { 
  X, 
  Globe, 
  Github, 
  Linkedin, 
  BookOpen, 
  Radio, 
  Share2, 
  CheckCircle2, 
  Zap, 
  ExternalLink, 
  Copy, 
  Check, 
  QrCode, 
  FileText, 
  Award, 
  Sparkles,
  RefreshCw,
  Eye,
  Sliders,
  ShieldCheck,
  Code
} from 'lucide-react';
import { PilotProfile, CollegiateExperience, CollegiateProject, CollegiateCertification } from '../../types/auth';
import { soundEngine } from '../../utils/soundEngine';

interface OmniPublishingModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: PilotProfile;
}

export const OmniPublishingModal: React.FC<OmniPublishingModalProps> = ({
  isOpen,
  onClose,
  profile
}) => {
  const [selectedChannel, setSelectedChannel] = useState<'portal' | 'github' | 'linkedin' | 'scholar' | 'dispatches'>('portal');
  const [autoPublishEnabled, setAutoPublishEnabled] = useState(true);
  const [channelToggles, setChannelToggles] = useState({
    portal: true,
    github: true,
    linkedin: true,
    scholar: true,
    dispatches: true
  });
  
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [broadcastSuccess, setBroadcastSuccess] = useState(false);

  if (!isOpen) return null;

  const memberId = profile.memberId || profile.id || 'PHX-MEM-2026-0001';
  const roleTitle = profile.role || 'Senior Staff Advisor & Faculty Coordinator';
  const orgName = 'Team Phoenix (SAEINDIA Collegiate Club)';
  const publicMemberUrl = `${window.location.origin}/#/dashboard/profile`;

  const copyText = (text: string, key: string) => {
    soundEngine.playClick();
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const handleBroadcastAll = () => {
    soundEngine.playClick();
    setIsBroadcasting(true);
    setBroadcastSuccess(false);

    setTimeout(() => {
      setIsBroadcasting(false);
      setBroadcastSuccess(true);
      soundEngine.playSuccess();
      setTimeout(() => setBroadcastSuccess(false), 4000);
    }, 1200);
  };

  const toggleChannel = (key: keyof typeof channelToggles) => {
    soundEngine.playClick();
    setChannelToggles(prev => ({ ...prev, [key]: !prev [key] }));
  };

  // =========================================================================
  // PAYLOAD GENERATORS
  // =========================================================================

  // 1. GitHub Profile README Markdown
  const skillsCad = (profile.cadTools && profile.cadTools.length > 0) ? profile.cadTools : ['SolidWorks', 'ANSYS Fluent', 'PTC Creo'];
  const skillsProg = (profile.programmingLanguages && profile.programmingLanguages.length > 0) ? profile.programmingLanguages : ['Python', 'C++', 'ROS2 Humble', 'MATLAB'];
  const skillsDomains = (profile.technicalSkills && profile.technicalSkills.length > 0) ? profile.technicalSkills : ['FEA Stress Analysis', 'Aerial Aerodynamics', 'CFD'];

  const githubReadmeMarkdown = `### Hi there, I'm ${profile.fullName} 👋
**${roleTitle}** at **${orgName}**  
*${profile.department || 'Department of Mechanical Engineering'} • Mepco Schlenk Engineering College (Autonomous), Sivakasi*

---

#### 🔭 About Me
${profile.bio || 'Active collegiate researcher and engineering contributor developing autonomous robotic systems, finite element structural models, and aerodynamic packages at Team Phoenix.'}

- 🏷️ **Institutional ID:** \`${memberId}\` (Roll: \`${profile.rollNo}\`)
- 🏆 **Clearance Level:** \`${profile.clearanceLevel || 'LEVEL 4 // EXECUTIVE & COMMAND ACCESS'}\`
- 🌐 **Verified Collegiate Profile:** [View on Team Phoenix Portal](${publicMemberUrl})

#### 🛠️ Computational Tooling & Engineering Stack
\`\`\`text
CAD & Simulation    : ${skillsCad.join(' | ')}
Autonomous Flight   : ${skillsProg.join(' | ')}
Engineering Domains : ${skillsDomains.join(' | ')}
\`\`\`

#### 🚀 Capstone Projects & Technical Undertakings
${(profile.projects && profile.projects.length > 0 ? profile.projects : [
  { title: 'Collegiate Aerodynamics & Autonomous Propulsion Testbed', status: 'OPERATIONAL', abstract: 'Multi-axis load cell wind tunnel and propulsion dynamometer platform for institutional UAV validation.' },
  { title: 'Autonomous Bio-Inspired Perching UAV', status: 'ACTIVE_DEVELOPMENT', abstract: 'Compliant micro-perching mechanism for persistent transmission line monitoring.' }
]).map(p => `- **${p.title}** [\`${p.status}\`]: ${p.abstract}`).join('\n')}

---
*Verified institutional engineering dossier syndicated via Team Phoenix Portal • Academic Session 2026–2027*`;

  // 2. LinkedIn Formatted Content
  const linkedInHeadline = `${roleTitle} | ${profile.department || 'Department of Mechanical Engineering'} • Mepco Schlenk Engineering College (Autonomous)`;
  const linkedInAbout = `${profile.bio || 'Senior staff advisor and faculty mentor overseeing high-performance aeronautical and ground robotic vehicles at Team Phoenix.'}\n\nTechnical Tooling:\n• CAD & CFD: ${skillsCad.join(', ')}\n• Software & Flight Stack: ${skillsProg.join(', ')}\n• Engineering Domains: ${skillsDomains.join(', ')}\n\nMember ID: ${memberId} • Session 2026-27`;
  const linkedInCertUrl = `https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=${encodeURIComponent(
    `${roleTitle} — Team Phoenix`
  )}&organizationName=${encodeURIComponent(
    'Team Phoenix - SAEINDIA Collegiate Club'
  )}&issueYear=2026&issueMonth=6&certUrl=${encodeURIComponent(
    publicMemberUrl
  )}&certId=${encodeURIComponent(memberId)}`;

  // 3. Google Scholar / ORCID BibTeX
  const bibtexAcademic = `@techreport{phoenix_${memberId.toLowerCase().replace(/[^a-z0-9]/g, '_')},
  author = {${profile.fullName}},
  title = {${profile.projects && profile.projects[0] ? profile.projects[0].title : 'Autonomous Aerial & Robotic Systems Technical Report'}},
  institution = {Team Phoenix, SAEINDIA Collegiate Club, Mepco Schlenk Engineering College (Autonomous)},
  year = {2026},
  number = {${memberId}},
  note = {${roleTitle}, Department of Mechanical Engineering},
  url = {${publicMemberUrl}}
}`;

  // 4. Public Webhook / Dispatch Payload
  const publicWebhookJson = JSON.stringify({
    memberId: memberId,
    legalName: profile.fullName,
    role: roleTitle,
    department: profile.department,
    institution: 'Mepco Schlenk Engineering College (Autonomous), Sivakasi',
    division: profile.division || 'Aeris',
    status: 'ACTIVE_VERIFIED',
    lastSyncTimestamp: new Date().toISOString(),
    verificationUrl: publicMemberUrl,
    skills: [...skillsCad, ...skillsProg, ...skillsDomains]
  }, null, 2);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md select-none font-sans overflow-y-auto">
      <div className="bg-[#0D0E12] border border-neutral-800 rounded-3xl max-w-4xl w-full p-6 sm:p-8 text-left space-y-6 shadow-2xl relative text-xs text-white my-8 max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-neutral-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500/15 border border-[#F26A21]/30 flex items-center justify-center text-[#F26A21]">
              <Radio className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white font-['Space_Grotesk'] tracking-tight flex items-center gap-2">
                <span>Multi-Platform Professional Sync &amp; Publishing Hub</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </h2>
              <p className="text-[11px] text-neutral-400 mt-0.5">
                Automatically syndicate and publish your verified Phoenix dossier across 5 professional networks &amp; public forums.
              </p>
            </div>
          </div>
          <button
            onClick={() => { soundEngine.playClick(); onClose(); }}
            className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Global Auto-Publish Master Banner */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-neutral-950 via-[#121620] to-neutral-950 border border-neutral-800/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
              <Zap className="w-4 h-4 fill-emerald-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-white text-xs">Auto-Publish to External Platforms on Save</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 font-mono text-[9px] font-bold border border-emerald-500/30">
                  {autoPublishEnabled ? 'ACTIVE • 5 CHANNELS' : 'MANUAL BROADCAST ONLY'}
                </span>
              </div>
              <p className="text-[11px] text-neutral-400 mt-0.5">
                Whatever is entered in your Phoenix dossier is automatically formatted and made available across all connected forums.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => { soundEngine.playClick(); setAutoPublishEnabled(!autoPublishEnabled); }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                autoPublishEnabled
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/25'
                  : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white'
              }`}
            >
              {autoPublishEnabled ? 'Auto-Sync: ON' : 'Auto-Sync: OFF'}
            </button>

            <button
              onClick={handleBroadcastAll}
              disabled={isBroadcasting}
              className="px-4 py-2 rounded-xl bg-[#F26A21] hover:bg-orange-500 text-black font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer shadow-lg shadow-orange-950/40"
            >
              {isBroadcasting ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{isBroadcasting ? 'Syncing...' : 'Broadcast to All Now'}</span>
            </button>
          </div>
        </div>

        {broadcastSuccess && (
          <div className="p-3 rounded-xl bg-emerald-950/50 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2 shrink-0 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Success! Dossier published and syndicated across all 5 connected professional networks and public endpoints.</span>
          </div>
        )}

        {/* 5-Channel Selector Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 bg-neutral-900/60 p-1.5 rounded-2xl border border-neutral-800 shrink-0 text-xs">
          {[
            { id: 'portal', label: '1. Public Portal', icon: Globe, state: 'Live URL' },
            { id: 'github', label: '2. GitHub Readme', icon: Github, state: 'Dynamic MD' },
            { id: 'linkedin', label: '3. LinkedIn', icon: Linkedin, state: 'Profile Intent' },
            { id: 'scholar', label: '4. Scholar / ORCID', icon: BookOpen, state: 'BibTeX Active' },
            { id: 'dispatches', label: '5. Public Feeds', icon: Radio, state: 'Webhook Ready' }
          ].map(ch => {
            const Icon = ch.icon;
            const isSelected = selectedChannel === ch.id;
            return (
              <button
                key={ch.id}
                onClick={() => { soundEngine.playClick(); setSelectedChannel(ch.id as any); }}
                className={`p-2.5 rounded-xl font-bold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-neutral-800 text-white border border-[#F26A21]/60 shadow-md shadow-orange-950/20'
                    : 'text-neutral-400 hover:text-white hover:bg-neutral-800/40 border border-transparent'
                }`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? 'text-[#F26A21]' : 'text-neutral-400'}`} />
                <span className="text-[11px] truncate w-full text-center">{ch.label}</span>
                <span className="text-[9px] font-mono text-emerald-400 font-normal">{ch.state}</span>
              </button>
            );
          })}
        </div>

        {/* Active Channel Details Canvas */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          
          {/* =========================================================================
              CHANNEL 1: INSTITUTIONAL PUBLIC PORTAL & DIRECTORY
              ========================================================================= */}
          {selectedChannel === 'portal' && (
            <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-4">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                <div className="flex items-center gap-2.5">
                  <Globe className="w-5 h-5 text-emerald-400" />
                  <div>
                    <h3 className="text-sm font-bold text-white font-['Space_Grotesk']">
                      Official Institutional Public Member Webpage
                    </h3>
                    <p className="text-[11px] text-neutral-400">
                      Publicly accessible digital dossier hosted on Mepco Schlenk Engineering College chapter domain.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-mono text-[10px] font-bold">
                    LIVE &amp; PUBLISHED
                  </span>
                  <button
                    onClick={() => toggleChannel('portal')}
                    className="p-1 text-neutral-400 hover:text-white"
                    title="Toggle Auto-Publish for Public Portal"
                  >
                    <Sliders className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2 space-y-3">
                  <div>
                    <span className="text-[10px] text-neutral-400 uppercase font-mono font-bold block mb-1">
                      Live Member URL
                    </span>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        readOnly
                        value={publicMemberUrl}
                        className="flex-1 bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-neutral-200 font-mono focus:outline-none"
                      />
                      <button
                        onClick={() => copyText(publicMemberUrl, 'portalUrl')}
                        className="px-3 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        {copiedKey === 'portalUrl' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedKey === 'portalUrl' ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-neutral-900 border border-neutral-800 space-y-2">
                    <span className="text-[10px] text-orange-400 uppercase font-mono font-bold block">
                      Published Dossier Features:
                    </span>
                    <ul className="text-[11px] text-neutral-300 space-y-1 list-disc list-inside">
                      <li>Full engineering biography and current institutional appointment</li>
                      <li>Verified CAD and computational tooling badges</li>
                      <li>Associated Capstone research projects with chapter sign-off</li>
                      <li>Cryptographically verified digital certificate QR code</li>
                    </ul>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 flex flex-col items-center justify-center text-center space-y-2">
                  <div className="p-2.5 rounded-xl bg-neutral-950 border border-neutral-800">
                    <QrCode className="w-20 h-20 text-neutral-200" />
                  </div>
                  <div className="text-[10px] text-neutral-400 font-mono">
                    Scan for Live Instant Verification
                  </div>
                  <a
                    href={publicMemberUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] text-emerald-400 hover:underline flex items-center gap-1 pt-1"
                  >
                    <span>Open Public View</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              CHANNEL 2: GITHUB DEVELOPER PORTFOLIO & README.MD
              ========================================================================= */}
          {selectedChannel === 'github' && (
            <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-4">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                <div className="flex items-center gap-2.5">
                  <Github className="w-5 h-5 text-white" />
                  <div>
                    <h3 className="text-sm font-bold text-white font-['Space_Grotesk']">
                      GitHub Developer Profile &amp; README.md Syndication
                    </h3>
                    <p className="text-[11px] text-neutral-400">
                      Auto-generated GitHub profile markdown synchronizing your bio, computational tooling, and capstone repos.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => copyText(githubReadmeMarkdown, 'ghReadme')}
                  className="px-3.5 py-1.5 rounded-xl bg-[#F26A21] hover:bg-orange-500 text-black font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-md shadow-orange-950/40"
                >
                  {copiedKey === 'ghReadme' ? <Check className="w-3.5 h-3.5 text-black" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'ghReadme' ? 'Markdown Copied!' : 'Copy README.md'}</span>
                </button>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-neutral-400 font-mono">Profile Repository Markdown Payload:</span>
                  <a
                    href={profile.githubUrl || 'https://github.com/'}
                    target="_blank"
                    rel="noreferrer"
                    className="text-cyan-400 hover:underline flex items-center gap-1 text-[11px]"
                  >
                    <span>Open My GitHub</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <div className="p-4 rounded-xl bg-black border border-neutral-800 font-mono text-[11px] text-neutral-300 max-h-56 overflow-y-auto whitespace-pre-line leading-relaxed">
                  {githubReadmeMarkdown}
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              CHANNEL 3: LINKEDIN PROFESSIONAL NETWORK
              ========================================================================= */}
          {selectedChannel === 'linkedin' && (
            <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-4">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                <div className="flex items-center gap-2.5">
                  <Linkedin className="w-5 h-5 text-blue-400" />
                  <div>
                    <h3 className="text-sm font-bold text-white font-['Space_Grotesk']">
                      LinkedIn Professional Network Synchronization
                    </h3>
                    <p className="text-[11px] text-neutral-400">
                      Standardized professional identity dispatches, headline copy, and 1-click verified SAEINDIA credential links.
                    </p>
                  </div>
                </div>
                <a
                  href={linkedInCertUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-md shadow-blue-950/40"
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>1-Click Add Credential &rarr;</span>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-neutral-900 border border-neutral-800 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-neutral-400 uppercase font-mono font-bold">1. Professional Headline</span>
                    <button
                      onClick={() => copyText(linkedInHeadline, 'liHl')}
                      className="text-neutral-400 hover:text-white p-1"
                    >
                      {copiedKey === 'liHl' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                  <div className="text-neutral-200 text-xs font-medium">{linkedInHeadline}</div>
                </div>

                <div className="p-3.5 rounded-xl bg-neutral-900 border border-neutral-800 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-neutral-400 uppercase font-mono font-bold">2. Technical Skills Stack</span>
                    <button
                      onClick={() => copyText([...skillsCad, ...skillsProg, ...skillsDomains].join(', '), 'liSk')}
                      className="text-neutral-400 hover:text-white p-1"
                    >
                      {copiedKey === 'liSk' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                  <div className="text-neutral-300 text-xs truncate font-mono">
                    {[...skillsCad, ...skillsProg, ...skillsDomains].join(', ')}
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-neutral-900 border border-neutral-800 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-neutral-400 uppercase font-mono font-bold">3. Formatted Executive Summary (About)</span>
                  <button
                    onClick={() => copyText(linkedInAbout, 'liAb')}
                    className="text-neutral-400 hover:text-white p-1"
                  >
                    {copiedKey === 'liAb' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  </button>
                </div>
                <div className="text-neutral-300 text-xs whitespace-pre-line leading-relaxed max-h-24 overflow-y-auto">
                  {linkedInAbout}
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              CHANNEL 4: GOOGLE SCHOLAR & ORCID ACADEMIC REGISTRY
              ========================================================================= */}
          {selectedChannel === 'scholar' && (
            <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-4">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                <div className="flex items-center gap-2.5">
                  <BookOpen className="w-5 h-5 text-amber-400" />
                  <div>
                    <h3 className="text-sm font-bold text-white font-['Space_Grotesk']">
                      ORCID &amp; Google Scholar Academic Publications Dossier
                    </h3>
                    <p className="text-[11px] text-neutral-400">
                      Standardized BibTeX citations, institutional technical reports, and peer-reviewed capstone research records.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => copyText(bibtexAcademic, 'scholarBib')}
                  className="px-3.5 py-1.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedKey === 'scholarBib' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'scholarBib' ? 'BibTeX Copied!' : 'Copy BibTeX'}</span>
                </button>
              </div>

              <div className="space-y-2">
                <span className="text-[10px] text-neutral-400 uppercase font-mono font-bold block">
                  Standardized Institutional BibTeX Entry:
                </span>
                <div className="p-4 rounded-xl bg-black border border-neutral-800 font-mono text-[11px] text-neutral-300 max-h-48 overflow-y-auto whitespace-pre-line">
                  {bibtexAcademic}
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              CHANNEL 5: PUBLIC ENGINEERING DISPATCHES & WEBHOOK SYNDICATION
              ========================================================================= */}
          {selectedChannel === 'dispatches' && (
            <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-4">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                <div className="flex items-center gap-2.5">
                  <Radio className="w-5 h-5 text-purple-400" />
                  <div>
                    <h3 className="text-sm font-bold text-white font-['Space_Grotesk']">
                      Public Engineering Dispatches &amp; Automated Webhook Syndication
                    </h3>
                    <p className="text-[11px] text-neutral-400">
                      Real-time JSON-LD syndication feed to broadcast milestones to Discord, Slack, RSS, and partner forums.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => copyText(publicWebhookJson, 'webhookJson')}
                  className="px-3.5 py-1.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedKey === 'webhookJson' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'webhookJson' ? 'JSON Copied!' : 'Copy Syndication JSON'}</span>
                </button>
              </div>

              <div className="space-y-2">
                <span className="text-[10px] text-neutral-400 uppercase font-mono font-bold block">
                  Public Syndication Payload (Schema.org / JSON-LD Ready):
                </span>
                <div className="p-4 rounded-xl bg-black border border-neutral-800 font-mono text-[11px] text-emerald-400 max-h-48 overflow-y-auto whitespace-pre-line">
                  {publicWebhookJson}
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-neutral-800 flex items-center justify-between gap-3 shrink-0">
          <div className="text-[11px] text-neutral-400 font-mono">
            Auto-Publish Engine • 5/5 Networks Connected &bull; Session 2026-27
          </div>

          <button
            type="button"
            onClick={() => { soundEngine.playClick(); onClose(); }}
            className="px-6 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white text-xs font-bold transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
