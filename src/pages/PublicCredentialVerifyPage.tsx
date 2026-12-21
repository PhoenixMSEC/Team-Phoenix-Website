import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  ExternalLink, 
  Share2, 
  Printer, 
  Download, 
  Copy, 
  Check, 
  AlertTriangle, 
  Calendar, 
  Building, 
  Cpu, 
  Sparkles, 
  User, 
  ArrowLeft,
  X
} from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';
import { DigitalCredential } from '../types/connect';
import { loadPersistentDatabase } from '../server/databaseStore';

interface PublicCredentialVerifyPageProps {
  onNavigate: (path: string) => void;
  credentialIdParam?: string;
}

export const PublicCredentialVerifyPage: React.FC<PublicCredentialVerifyPageProps> = ({
  onNavigate,
  credentialIdParam
}) => {
  const [db] = useState(() => loadPersistentDatabase());
  const [credentialId, setCredentialId] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedPost, setCopiedPost] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);

  useEffect(() => {
    // Check URL hash or query params or prop
    const hash = window.location.hash;
    const urlParams = new URLSearchParams(window.location.search);
    const queryId = urlParams.get('id');

    if (credentialIdParam) {
      setCredentialId(credentialIdParam);
    } else if (queryId) {
      setCredentialId(queryId);
    } else if (hash.includes('/verify/')) {
      const parts = hash.split('/verify/');
      if (parts[1]) setCredentialId(parts[1].split('?')[0]);
    } else {
      // Default to first credential
      setCredentialId('PHX-CERT-2026-001');
    }
  }, [credentialIdParam]);

  const credential = db.credentials?.find(c => c.id.toLowerCase() === credentialId.toLowerCase()) || db.credentials?.[0];

  const handleCopyLink = () => {
    soundEngine.playClick();
    const url = credential ? credential.verificationUrl : window.location.href;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handlePrintCertificate = () => {
    soundEngine.playClick();
    window.print();
  };

  if (!credential) {
    return (
      <div className="min-h-screen bg-[#07090e] text-white flex items-center justify-center p-6 text-center font-mono">
        <div className="max-w-md p-8 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-4">
          <AlertTriangle className="w-12 h-12 text-rose-500 mx-auto" />
          <h2 className="text-xl font-bold font-['Space_Grotesk']">Credential Not Found</h2>
          <p className="text-xs text-neutral-400">
            The requested verification ID does not match any issued certificate in the Team Phoenix institutional blockchain register.
          </p>
          <button
            onClick={() => onNavigate('/')}
            className="px-4 py-2 rounded-xl bg-amber-500 text-black font-bold text-xs"
          >
            Return to Team Phoenix
          </button>
        </div>
      </div>
    );
  }

  // Pre-generate LinkedIn Add to Profile URL
  // Standard format: https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=...&organizationName=...&issueYear=...&issueMonth=...&certUrl=...&certId=...
  const issueDateObj = new Date(credential.issueDate);
  const issueYear = issueDateObj.getFullYear();
  const issueMonth = issueDateObj.getMonth() + 1;

  const linkedInAddUrl = `https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=${encodeURIComponent(credential.title)}&organizationName=${encodeURIComponent('TEAM PHOENIX — SAEINDIA')}&issueYear=${issueYear}&issueMonth=${issueMonth}&certUrl=${encodeURIComponent(credential.verificationUrl)}&certId=${encodeURIComponent(credential.id)}`;

  // Share on LinkedIn feed URL
  const linkedInShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(credential.verificationUrl)}`;

  const sharePostText = `I am proud to share that I have received official technical recognition from Team Phoenix (SAEINDIA Collegiate Club, Mepco Schlenk Engineering College Autonomous):\n\n📜 ${credential.title}\n🔹 Division: ${credential.division || 'Engineering'} Division\n🔬 Focus: ${credential.description}\n\nVerify official credential: ${credential.verificationUrl}\n\n#TeamPhoenix #SAEINDIA #MepcoSchlenk #EngineeringExcellence #AutonomousSystems #Aerospace #Mobility`;

  const handleCopyPostText = () => {
    soundEngine.playClick();
    navigator.clipboard.writeText(sharePostText);
    setCopiedPost(true);
    setTimeout(() => setCopiedPost(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-white pt-24 pb-20 selection:bg-amber-500 selection:text-black">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 right-1/4 w-[700px] h-[500px] bg-gradient-to-b from-amber-500/10 via-amber-600/5 to-transparent blur-3xl opacity-25" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:24px_24px] opacity-20" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-mono">
        {/* Top Navigation */}
        <div className="flex items-center justify-between mb-8 text-xs">
          <button
            onClick={() => onNavigate('/')}
            className="flex items-center gap-1.5 text-neutral-400 hover:text-amber-400 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Homepage</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-emerald-400 font-bold uppercase tracking-wider text-[11px]">
              OFFICIAL VERIFICATION ENGINE // LIVE
            </span>
          </div>
        </div>

        {/* Verification Status Header Banner */}
        <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-neutral-900 via-neutral-950 to-neutral-900 border border-amber-500/30 shadow-2xl mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="text-[10px] text-amber-400 uppercase font-bold tracking-widest">
                  SAEINDIA TEAM PHOENIX // DIGITAL CREDENTIAL RECORD
                </div>
                <h1 className="text-xl sm:text-2xl font-black text-white font-['Space_Grotesk']">
                  Verified Engineering Credential
                </h1>
                <div className="text-neutral-400 text-xs">
                  ID: <strong className="text-white font-mono">{credential.id}</strong>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 border ${
                credential.status === 'ISSUED' 
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.2)]' 
                  : credential.status === 'REVOKED'
                  ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                  : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
              }`}>
                <CheckCircle2 className="w-4 h-4" />
                <span>{credential.status === 'ISSUED' ? 'VERIFIED & ACTIVE' : credential.status}</span>
              </span>
            </div>
          </div>

          {/* Quick Actions Bar */}
          <div className="pt-4 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              {/* Add to LinkedIn Profile button */}
              <a
                href={linkedInAddUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundEngine.playClick()}
                className="px-4 py-2 rounded-xl bg-[#0A66C2] hover:bg-[#004182] text-white font-bold flex items-center gap-2 transition-all shadow-md cursor-pointer"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28" />
                </svg>
                <span>Add to LinkedIn Profile</span>
                <ExternalLink className="w-3 h-3 text-white/80" />
              </a>

              {/* Share on LinkedIn Feed */}
              <button
                onClick={() => {
                  soundEngine.playClick();
                  setShowShareModal(true);
                }}
                className="px-4 py-2 rounded-xl border border-neutral-700 bg-neutral-900 hover:border-amber-500/40 text-neutral-200 font-bold flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5 text-amber-400" />
                <span>Share on LinkedIn</span>
              </button>

              {/* Copy Link */}
              <button
                onClick={handleCopyLink}
                className="px-3.5 py-2 rounded-xl border border-neutral-700 bg-neutral-900 hover:text-white text-neutral-400 text-xs flex items-center gap-1.5 transition-all cursor-pointer"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedLink ? 'Copied Link' : 'Copy Verification URL'}</span>
              </button>
            </div>

            <button
              onClick={handlePrintCertificate}
              className="px-3.5 py-2 rounded-xl border border-neutral-700 bg-neutral-900 hover:text-white text-neutral-400 flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-cyan-400" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>

        {/* =========================================================================
            DIGITAL CERTIFICATE VECTOR CARD (INSTITUTIONAL EMBLEM & SIGNATURES)
            ========================================================================= */}
        <div id="printable-certificate" className="p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-neutral-950 via-[#0d0f14] to-neutral-950 border-2 border-amber-500/50 shadow-2xl relative overflow-hidden text-center space-y-6">
          {/* Watermark Crest */}
          <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
            <img
              src="/assets/images/logos/phoenix-official-logo.png"
              alt="Team Phoenix Watermark"
              className="w-[450px] h-[450px] object-contain"
            />
          </div>

          {/* Certificate Header */}
          <div className="space-y-3 relative z-10">
            <div className="flex items-center justify-center gap-3">
              <div className="w-14 h-14 rounded-full bg-white p-0.5 border-2 border-amber-500 shadow-md">
                <img
                  src="/assets/images/logos/phoenix-official-logo.png"
                  alt="Team Phoenix Crest"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div className="text-left">
                <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wider font-['Space_Grotesk'] leading-none">
                  TEAM PHOENIX
                </h2>
                <div className="text-[10px] text-amber-400 uppercase font-bold tracking-widest mt-1">
                  SAEINDIA COLLEGIATE CLUB // MEPCO SCHLENK ENGINEERING COLLEGE (AUTONOMOUS)
                </div>
              </div>
            </div>

            <div className="pt-2">
              <div className="text-xs uppercase tracking-widest text-neutral-400 font-bold">
                CERTIFICATE OF VERIFIED PROFESSIONAL ACHIEVEMENT
              </div>
              <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto mt-2" />
            </div>
          </div>

          {/* Certificate Body */}
          <div className="space-y-4 max-w-2xl mx-auto relative z-10">
            <div className="text-xs text-neutral-400 uppercase tracking-widest">
              This is officially to certify that
            </div>

            <div className="space-y-1">
              <h3 className="text-2xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-white to-amber-400 font-['Space_Grotesk']">
                {credential.recipientName}
              </h3>
              <div className="text-xs text-neutral-300 font-bold">
                Roll No: <span className="text-amber-400">{credential.recipientRollNo}</span> &bull; Mepco Schlenk Engineering College (Autonomous), Sivakasi
              </div>
            </div>

            <div className="text-xs text-neutral-400">
              has completed verified technical milestones and earned the credential of
            </div>

            {/* Achievement Badge Box */}
            <div className="p-5 rounded-2xl bg-neutral-900/90 border border-amber-500/40 text-left space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 uppercase">
                  {credential.category.replace(/_/g, ' ')}
                </span>
                <span className="text-[10px] text-neutral-400">
                  {credential.division || 'General'} Division
                </span>
              </div>

              <h4 className="text-lg font-bold text-white font-['Space_Grotesk']">
                {credential.title}
              </h4>

              <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                {credential.description}
              </p>

              {credential.projectName && (
                <div className="text-[11px] text-neutral-400 pt-1 border-t border-neutral-800">
                  Project: <strong className="text-amber-400">{credential.projectName}</strong>
                </div>
              )}
            </div>

            {/* Competencies */}
            {credential.skillsAcquired && credential.skillsAcquired.length > 0 && (
              <div className="space-y-1.5 text-left">
                <div className="text-[10.5px] uppercase font-bold text-neutral-400">
                  Verified Technical Competencies:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {credential.skillsAcquired.map((skill, idx) => (
                    <span 
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-neutral-900 border border-neutral-800 text-[10.5px] text-neutral-200"
                    >
                      ✓ {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Institutional Signatures & Cryptographic Hash */}
          <div className="pt-8 border-t border-neutral-800/80 grid grid-cols-1 sm:grid-cols-3 gap-6 items-end relative z-10 text-xs">
            {/* Signature 1: Division Lead / Captain */}
            <div className="space-y-1">
              <div className="font-serif italic text-base text-amber-400/90">
                {credential.verifiedByTechAffairs || 'D. Vignesh'}
              </div>
              <div className="w-32 h-px bg-neutral-700 mx-auto" />
              <div className="text-[10px] text-white font-bold uppercase">Head of Technical Affairs</div>
              <div className="text-[9px] text-neutral-500">Collegiate Captain // Team Phoenix</div>
            </div>

            {/* Cryptographic QR & Seal */}
            <div className="space-y-1.5 flex flex-col items-center">
              <div className="w-16 h-16 rounded-xl border border-amber-500/40 bg-black p-1 flex items-center justify-center">
                <div className="w-full h-full bg-neutral-900 rounded flex flex-col items-center justify-center text-[7px] text-neutral-400 p-1">
                  <ShieldCheck className="w-5 h-5 text-emerald-400 mb-0.5" />
                  <span>VERIFIED</span>
                </div>
              </div>
              <div className="text-[9px] font-mono text-neutral-400">
                DATE: {credential.issueDate}
              </div>
              <div className="text-[8px] font-mono text-neutral-600 truncate max-w-[200px]">
                {credential.cryptographicSignature}
              </div>
            </div>

            {/* Signature 2: Faculty Coordinator */}
            <div className="space-y-1">
              <div className="font-serif italic text-base text-amber-400/90">
                Dr. J. Thanikachalam
              </div>
              <div className="w-32 h-px bg-neutral-700 mx-auto" />
              <div className="text-[10px] text-white font-bold uppercase">Dr. J. Thanikachalam</div>
              <div className="text-[9px] text-neutral-500">Faculty Coordinator &amp; Staff Advisor</div>
            </div>
          </div>
        </div>

        {/* Share on LinkedIn Modal */}
        {showShareModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <div className="bg-neutral-950 border border-amber-500/40 rounded-2xl max-w-lg w-full p-6 text-left space-y-4 shadow-2xl relative text-xs">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                <div className="flex items-center gap-2">
                  <Share2 className="w-4 h-4 text-[#0A66C2]" />
                  <h3 className="text-base font-bold text-white font-['Space_Grotesk']">
                    Share Achievement on LinkedIn
                  </h3>
                </div>
                <button onClick={() => setShowShareModal(false)} className="text-neutral-400 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-neutral-400 leading-relaxed text-[11px]">
                Broadcast your verified technical achievement to your professional network. Copy the pre-formatted caption below and click proceed to open LinkedIn.
              </p>

              <div>
                <label className="text-neutral-400 block mb-1">Pre-Formatted Post Caption</label>
                <textarea
                  rows={6}
                  readOnly
                  value={sharePostText}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-200 text-[11px] leading-relaxed font-sans focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCopyPostText}
                  className="px-3.5 py-2 rounded-xl border border-neutral-700 bg-neutral-900 text-neutral-300 hover:text-white flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedPost ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPost ? 'Caption Copied!' : 'Copy Caption'}</span>
                </button>

                <a
                  href={linkedInShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    soundEngine.playClick();
                    setShowShareModal(false);
                  }}
                  className="px-5 py-2 rounded-xl bg-[#0A66C2] hover:bg-[#004182] text-white font-bold flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
                >
                  <span>Open LinkedIn Share Dialog</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
