import React, { useState } from 'react';
import { 
  X, 
  Linkedin, 
  Copy, 
  Check, 
  ExternalLink, 
  ShieldCheck, 
  Award, 
  Share2, 
  AlertCircle,
  FileText,
  Sparkles,
  Zap,
  Briefcase,
  Rocket,
  Cpu
} from 'lucide-react';
import { PilotProfile, CollegiateExperience, CollegiateProject, CollegiateCertification } from '../../types/auth';
import { soundEngine } from '../../utils/soundEngine';

interface LinkedInSyncAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: PilotProfile;
}

export const LinkedInSyncAssistantModal: React.FC<LinkedInSyncAssistantModalProps> = ({
  isOpen,
  onClose,
  profile
}) => {
  const [activeTab, setActiveTab] = useState<'matrix' | 'bookmarklet' | 'intent'>('matrix');
  const [copiedHeadline, setCopiedHeadline] = useState(false);
  const [copiedBio, setCopiedBio] = useState(false);
  const [copiedExperience, setCopiedExperience] = useState(false);
  const [copiedSkills, setCopiedSkills] = useState(false);
  const [copiedScript, setCopiedScript] = useState(false);

  if (!isOpen) return null;

  const memberId = profile.memberId || profile.id || 'PHX-MEM-2026-0001';
  const roleTitle = profile.role || 'Apprentice Research Engineer';
  const orgName = 'Team Phoenix - SAEINDIA Collegiate Club';
  const verifyUrl = `${window.location.origin}/#/dashboard/profile`;

  // 1. Formatted LinkedIn Headline
  const linkedInHeadline = `${roleTitle} | ${profile.department || 'Department of Mechanical Engineering'} • Mepco Schlenk Engineering College (Autonomous)`;

  // 2. Formatted LinkedIn About Summary
  const allSkillsList = [
    ...(profile.cadTools || ['SolidWorks', 'ANSYS Fluent']),
    ...(profile.programmingLanguages || ['Python', 'C++', 'ROS2 Humble']),
    ...(profile.technicalSkills || ['FEA Stress Analysis', 'Aerial Aerodynamics'])
  ];

  const linkedInAbout = `${profile.bio || 'Collegiate engineer and researcher at Team Phoenix, SAEINDIA Collegiate Club of Mepco Schlenk Engineering College (Autonomous).'}\n\nCore Engineering Competencies:\n• CAD & Simulation: ${(profile.cadTools || ['SolidWorks', 'ANSYS Fluent']).join(', ')}\n• Programming & Flight Stack: ${(profile.programmingLanguages || ['Python', 'C++', 'ROS2']).join(', ')}\n• Engineering Domains: ${(profile.technicalSkills || ['FEA Stress Analysis', 'Aerial Aerodynamics']).join(', ')}\n\nMember ID: ${memberId} • Autonomous Chapter Session 2026-27`;

  // 3. Formatted LinkedIn Experience Block
  const experiences: CollegiateExperience[] = (profile.experiences && profile.experiences.length > 0)
    ? profile.experiences
    : [
        {
          id: 'EXP-01',
          role: roleTitle,
          organization: orgName,
          period: '2026 - Present',
          division: profile.division || 'Aeris',
          description: `Leadership and technical engineering responsibilities under Chapter III of the Official Charter. Overseeing ${profile.division || 'Aeris'} division milestones, PDR/CDR engineering gateways, and composite manufacturing.`,
          isCurrent: true
        }
      ];

  const linkedInExperienceText = experiences.map(exp => 
    `Role: ${exp.role}\nOrganization: ${exp.organization}\nPeriod: ${exp.period}\nResponsibilities:\n• ${exp.description}\n• Department of Mechanical Engineering, Mepco Schlenk Engineering College (Autonomous), Sivakasi.`
  ).join('\n\n---\n\n');

  // 4. Official LinkedIn "Add to Profile" Certification Deep Link URL
  const linkedInCertUrl = `https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=${encodeURIComponent(
    `${roleTitle} — Team Phoenix`
  )}&organizationName=${encodeURIComponent(
    orgName
  )}&issueYear=2026&issueMonth=6&certUrl=${encodeURIComponent(
    verifyUrl
  )}&certId=${encodeURIComponent(memberId)}`;

  // 5. LinkedIn Share URL
  const linkedInShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(verifyUrl)}`;

  // 6. Live Auto-Sync Bookmarklet Code
  const liveSyncScript = `javascript:(function(){const d=${JSON.stringify({
    fullName: profile.fullName,
    headline: linkedInHeadline,
    about: linkedInAbout,
    skills: allSkillsList.join(', ')
  })};const e=document.getElementById('phx-hud');if(e)e.remove();const h=document.createElement('div');h.id='phx-hud';h.style.cssText='position:fixed;top:70px;right:20px;z-index:999999;background:#0d0e12;border:2px solid #f26a21;border-radius:16px;padding:16px;color:#fff;font-family:sans-serif;width:340px;box-shadow:0 20px 40px rgba(0,0,0,0.8);';h.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><strong style="color:#f26a21;font-size:13px;">⚡ PHOENIX LIVE SYNC</strong><button onclick="this.parentElement.parentElement.remove()" style="background:none;border:none;color:#aaa;cursor:pointer;">✕</button></div><div style="font-size:11px;color:#ccc;margin-bottom:12px;">Syncing profile for: <strong>'+d.fullName+'</strong></div><button id="p-hl" style="width:100%;margin-bottom:6px;padding:8px;background:#f26a21;color:#000;font-weight:bold;border:none;border-radius:8px;cursor:pointer;">1. Copy Headline</button><button id="p-ab" style="width:100%;margin-bottom:6px;padding:8px;background:#1e293b;color:#fff;font-weight:bold;border:1px solid #475569;border-radius:8px;cursor:pointer;">2. Copy About</button><button id="p-sk" style="width:100%;padding:8px;background:#1e293b;color:#fff;font-weight:bold;border:1px solid #475569;border-radius:8px;cursor:pointer;">3. Copy All Skills</button>';document.body.appendChild(h);document.getElementById('p-hl').onclick=function(){navigator.clipboard.writeText(d.headline);alert('✓ Headline copied! Click the pencil on your LinkedIn Intro card and paste.');};document.getElementById('p-ab').onclick=function(){navigator.clipboard.writeText(d.about);alert('✓ About / Bio copied! Click the pencil on your LinkedIn About section and paste.');};document.getElementById('p-sk').onclick=function(){navigator.clipboard.writeText(d.skills);alert('✓ Skills copied! Open your Skills section and paste.');};})();`;

  const copyToClipboard = (text: string, setter: (val: boolean) => void) => {
    soundEngine.playClick();
    navigator.clipboard.writeText(text);
    setter(true);
    setTimeout(() => setter(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md select-none font-sans overflow-y-auto">
      <div className="bg-[#0D0E12] border border-neutral-800 rounded-3xl max-w-3xl w-full p-6 sm:p-8 text-left space-y-6 shadow-2xl relative text-xs text-white my-8 max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-neutral-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Linkedin className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white font-['Space_Grotesk'] tracking-tight flex items-center gap-2">
                <span>LinkedIn Parallel Live Synchronization Engine</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </h2>
              <p className="text-[11px] text-neutral-400 mt-0.5">
                Multi-section parallel reflection: whatever is added in Team Phoenix is mirrored for LinkedIn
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

        {/* Tab Switcher */}
        <div className="grid grid-cols-3 gap-2 bg-neutral-900/60 p-1.5 rounded-2xl border border-neutral-800 shrink-0">
          <button
            type="button"
            onClick={() => { soundEngine.playClick(); setActiveTab('matrix'); }}
            className={`py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'matrix'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-950/40'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-800/50'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Parallel Sync Matrix</span>
          </button>

          <button
            type="button"
            onClick={() => { soundEngine.playClick(); setActiveTab('bookmarklet'); }}
            className={`py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'bookmarklet'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-950/40'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-800/50'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>1-Click Live Auto-Sync</span>
          </button>

          <button
            type="button"
            onClick={() => { soundEngine.playClick(); setActiveTab('intent'); }}
            className={`py-2 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'intent'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-950/40'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-800/50'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>Official Credential Deep Link</span>
          </button>
        </div>

        {/* Informational Policy Banner */}
        <div className="p-3.5 rounded-2xl bg-neutral-950 border border-blue-500/30 flex items-start gap-2.5 shrink-0">
          <AlertCircle className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
          <div className="space-y-1 text-[11px] leading-relaxed">
            <span className="font-bold text-blue-300 block">Why LinkedIn Requires Member-Approved Parallel Sync</span>
            <p className="text-neutral-300">
              To prevent identity theft, LinkedIn’s API policies forbid third-party platforms from silently overwriting member profiles behind the scenes. Our <strong>Parallel Sync Bridge</strong> generates the exact live values for every section so you can reflect updates on your LinkedIn profile in seconds.
            </p>
          </div>
        </div>

        {/* Scrollable Canvas */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          
          {/* =========================================================================
              TAB 1: PARALLEL SYNC MATRIX (EVERY SECTION)
              ========================================================================= */}
          {activeTab === 'matrix' && (
            <div className="space-y-4">
              
              {/* Section 1: Intro & Headline */}
              <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="font-bold text-white uppercase font-mono text-[11px]">1. Header &amp; Professional Headline</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => copyToClipboard(linkedInHeadline, setCopiedHeadline)}
                      className="px-2.5 py-1 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      {copiedHeadline ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedHeadline ? 'Copied' : 'Copy'}</span>
                    </button>
                    <a
                      href="https://www.linkedin.com/in/me/edit/intro/"
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>Open LinkedIn Intro &rarr;</span>
                    </a>
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-200 text-xs">
                  {linkedInHeadline}
                </div>
              </div>

              {/* Section 2: About / Summary */}
              <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="font-bold text-white uppercase font-mono text-[11px]">2. About &amp; Engineering Summary</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => copyToClipboard(linkedInAbout, setCopiedBio)}
                      className="px-2.5 py-1 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      {copiedBio ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedBio ? 'Copied' : 'Copy'}</span>
                    </button>
                    <a
                      href="https://www.linkedin.com/in/me/edit/about/"
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>Open LinkedIn About &rarr;</span>
                    </a>
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 text-xs max-h-24 overflow-y-auto whitespace-pre-line leading-relaxed">
                  {linkedInAbout}
                </div>
              </div>

              {/* Section 3: Experience & Positions */}
              <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="font-bold text-white uppercase font-mono text-[11px]">3. Experience &amp; Appointments ({experiences.length})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => copyToClipboard(linkedInExperienceText, setCopiedExperience)}
                      className="px-2.5 py-1 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      {copiedExperience ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedExperience ? 'Copied' : 'Copy Roles'}</span>
                    </button>
                    <a
                      href="https://www.linkedin.com/in/me/edit/position/new/"
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>Add Position on LinkedIn &rarr;</span>
                    </a>
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 text-xs max-h-28 overflow-y-auto whitespace-pre-line leading-relaxed">
                  {linkedInExperienceText}
                </div>
              </div>

              {/* Section 4: Skills Stack */}
              <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="font-bold text-white uppercase font-mono text-[11px]">4. Top Skills &amp; Computational Stacks</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => copyToClipboard(allSkillsList.join(', '), setCopiedSkills)}
                      className="px-2.5 py-1 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      {copiedSkills ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedSkills ? 'Copied' : 'Copy All Skills'}</span>
                    </button>
                    <a
                      href="https://www.linkedin.com/in/me/details/skills/"
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>Open LinkedIn Skills &rarr;</span>
                    </a>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 p-2 rounded-xl bg-neutral-900 border border-neutral-800">
                  {allSkillsList.map((skill, i) => (
                    <span key={i} className="px-2.5 py-0.5 rounded-md bg-neutral-800 text-neutral-200 text-[11px] font-mono">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* =========================================================================
              TAB 2: 1-CLICK LIVE AUTO-SYNC INJECTOR
              ========================================================================= */}
          {activeTab === 'bookmarklet' && (
            <div className="p-5 rounded-2xl bg-neutral-950 border border-blue-500/40 space-y-4">
              <div className="flex items-center gap-2 text-white font-bold text-sm">
                <Sparkles className="w-5 h-5 text-amber-300" />
                <span>1-Click Parallel Live Injector for LinkedIn</span>
              </div>

              <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                Drag the button below directly to your browser's <strong>Bookmarks Bar</strong>. When you open your LinkedIn profile tab, click the bookmarklet to open the <strong>Phoenix Live Sync Floating HUD</strong> right on LinkedIn, enabling 1-click filling of your Headline, About, and Skills without typing!
              </p>

              {/* Draggable Bookmarklet Button */}
              <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 text-center space-y-2">
                <a
                  href={liveSyncScript}
                  onClick={(e) => { e.preventDefault(); alert("Drag this button to your browser Bookmarks Bar, or copy the script below!"); }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-black font-black text-xs uppercase tracking-wider shadow-lg cursor-grab active:cursor-grabbing hover:scale-105 transition-transform"
                >
                  <Zap className="w-4 h-4 fill-black" />
                  <span>⚡ Drag Me: Phoenix to LinkedIn Sync</span>
                </a>
                <span className="text-[10px] text-neutral-400 block font-mono">
                  &uarr; Drag to your Chrome / Safari / Edge Bookmarks Bar
                </span>
              </div>

              {/* Direct Copy Runner Script */}
              <div className="space-y-2 pt-2 border-t border-neutral-800">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-neutral-400 uppercase font-mono font-bold">Or Copy Browser DevTools Script</span>
                  <button
                    onClick={() => copyToClipboard(liveSyncScript, setCopiedScript)}
                    className="px-3 py-1 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-xs font-semibold text-neutral-200 flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {copiedScript ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedScript ? 'Script Copied!' : 'Copy Script'}</span>
                  </button>
                </div>
                <div className="p-2.5 rounded-xl bg-black border border-neutral-800 text-neutral-400 font-mono text-[10px] truncate">
                  {liveSyncScript}
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              TAB 3: OFFICIAL CREDENTIAL DEEP LINK
              ========================================================================= */}
          {activeTab === 'intent' && (
            <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-orange-400" />
                  <span className="font-bold text-white text-xs uppercase tracking-wider font-mono">
                    Official LinkedIn Certification Deep Link
                  </span>
                </div>
                <span className="text-[10px] text-emerald-400 font-mono font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
                  PRE-FILLED INTENT
                </span>
              </div>

              <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                Launches LinkedIn's official "Licenses &amp; Certifications" form with your designation (<strong>{roleTitle}</strong>), collegiate organization (<strong>{orgName}</strong>), and verified ID (<strong>{memberId}</strong>) pre-populated.
              </p>

              <a
                href={linkedInCertUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-blue-950/40"
              >
                <Linkedin className="w-4 h-4" />
                <span>Add Certification to LinkedIn Now &rarr;</span>
              </a>

              {/* Feed Share */}
              <div className="pt-3 border-t border-neutral-800 flex justify-between items-center text-xs">
                <span className="text-neutral-400">Share verified appointment to LinkedIn feed:</span>
                <a
                  href={linkedInShareUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-200 font-semibold text-xs flex items-center gap-1.5 transition-colors"
                >
                  <Share2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Share Update</span>
                </a>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-neutral-800 flex items-center justify-between gap-3 shrink-0">
          <a
            href={profile.linkedinUrl || 'https://www.linkedin.com/in/'}
            target="_blank"
            rel="noreferrer"
            className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1.5 underline"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open My LinkedIn Profile in New Tab</span>
          </a>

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
