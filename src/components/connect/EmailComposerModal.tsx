import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Send, 
  X, 
  Paperclip, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  Eye, 
  Edit3, 
  Trash2, 
  Clock, 
  Layers, 
  FileText,
  User,
  Check
} from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';
import { 
  OutgoingEmailRecord, 
  EmailDomainContext, 
  EmailAttachment 
} from '../../types/connect';
import { 
  sendOutgoingEmailInDb, 
  saveOutgoingEmailDraftInDb,
  loadPersistentDatabase, 
  PhoenixDatabaseSchema 
} from '../../server/databaseStore';

interface EmailComposerModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: {
    id: string;
    fullName: string;
    email: string;
    role: string;
    isFaculty?: boolean;
  };
  initialContext?: {
    domain?: EmailDomainContext;
    refId?: string;
    refTitle?: string;
    defaultTo?: string[];
    defaultSubject?: string;
    defaultBody?: string;
  };
  initialDomain?: EmailDomainContext;
  initialRecipient?: string;
  initialSubject?: string;
  initialBody?: string;
  relatedRefId?: string;
  relatedRefTitle?: string;
  onEmailSent?: (email: OutgoingEmailRecord) => void;
}

export const EmailComposerModal: React.FC<EmailComposerModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  initialContext,
  initialDomain,
  initialRecipient,
  initialSubject,
  initialBody,
  relatedRefId,
  relatedRefTitle,
  onEmailSent
}) => {
  if (!isOpen) return null;

  const [toInput, setToInput] = useState<string>(
    initialRecipient || initialContext?.defaultTo?.join(', ') || ''
  );
  const [ccInput, setCcInput] = useState<string>('');
  const [bccInput, setBccInput] = useState<string>('');
  const [showCcBcc, setShowCcBcc] = useState<boolean>(false);
  const [subject, setSubject] = useState<string>(
    initialSubject || initialContext?.defaultSubject || ''
  );
  const [bodyText, setBodyText] = useState<string>(
    initialBody || initialContext?.defaultBody || ''
  );
  const [domainContext, setDomainContext] = useState<EmailDomainContext>(
    initialDomain || initialContext?.domain || 'GENERAL'
  );
  const [refId, setRefId] = useState<string>(
    relatedRefId || initialContext?.refId || ''
  );
  const [refTitle, setRefTitle] = useState<string>(
    relatedRefTitle || initialContext?.refTitle || ''
  );
  const [attachments, setAttachments] = useState<EmailAttachment[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<string>('blank');
  const [isPreviewMode, setIsPreviewMode] = useState<boolean>(false);
  const [isSending, setIsSending] = useState<boolean>(false);
  const [sendConfirmationPending, setSendConfirmationPending] = useState<boolean>(false);
  const [sentSuccess, setSentSuccess] = useState<boolean>(false);

  // Email Templates
  const TEMPLATES: Record<string, { subject: string; body: string; domain: EmailDomainContext }> = {
    'blank': {
      subject: '',
      body: '',
      domain: 'GENERAL'
    },
    'project_review': {
      subject: 'AGV & Aerial Systems — Weekly Progress Review & Milestone Verification',
      body: `Dear Engineering Leads & Cadets,\n\nThis is an automated progress verification request for our ongoing project milestones under Team Phoenix.\n\nKey Verification Points:\n1. Completed Subsystems: Review CAD checked-out models and stress analyses.\n2. Overdue or Blocked Items: Report any component procurement or machine-time bottlenecks.\n3. Safety Protocol: Confirm FEA factor of safety exceeds institutional threshold (> 1.5x) before any physical machining.\n\nPlease submit updated progress logs before the weekly Friday Executive Council audit.\n\nRegards,\n${currentUser.fullName}\n${currentUser.role}\nTeam Phoenix, SAEINDIA Collegiate Club\nMepco Schlenk Engineering College (Autonomous), Sivakasi`,
      domain: 'PROJECT'
    },
    'council_notice': {
      subject: 'EXECUTIVE DIRECTIVE: Notice of General Body Council & Scrutineering Alignment',
      body: `To All Office Bearers, Division Heads, and Cadet Coordinators,\n\nPlease be informed that an extraordinary General Body Meeting has been convened to align pre-competition preparations for SAEINDIA BAJA 2027 and SAE Aero Design.\n\nAgenda:\n- Inter-divisional resource sharing & 3-Axis CNC shift allocations.\n- Double-entry expense voucher reconciliation with Treasurer.\n- Lab safety and 24/7 night workshop gate clearances.\n\nAttendance is mandatory for all primary portfolio holders.\n\nBy Order of Central Leadership\nTeam Phoenix Secretariat`,
      domain: 'ORGANIZATION'
    },
    'finance_voucher': {
      subject: 'FINANCIAL NOTICE: Material Purchase Voucher Verification & Disbursement Status',
      body: `Dear Project Team / Vendor,\n\nYour financial reimbursement voucher request has been logged into the Team Phoenix authoritative ledger. The quotation, technical validation, and budget head allocation have been verified.\n\nStatus: Verified by Treasurer & Sanctioned by Faculty Coordinator Dr. J. Thanikachalam.\nDisbursement Channel: Institutional Direct Bank NEFT / RazorpayX Payout.\n\nPlease preserve original physical tax invoices for semester statutory audit.\n\nOffice of the Treasurer & Faculty Coordinator\nTeam Phoenix`,
      domain: 'FINANCE'
    },
    'sponsor_outreach': {
      subject: 'TEAM PHOENIX // Corporate R&D Sponsorship & Technology Partnership Proposal 2026-2027',
      body: `Dear Industry Partner,\n\nGreetings from Team Phoenix, the multidisciplinary collegiate engineering guild of Mepco Schlenk Engineering College (Autonomous), Sivakasi.\n\nOur engineering divisions (Aeris Aerial Robotics, Velocis Ground Mobility, and Ignis Autonomous Systems) represent Tamil Nadu at premier national SAEINDIA collegiate championships.\n\nWe invite your esteemed organisation to partner with us for the 2026-2027 competition calendar. Attached is our Corporate Partnership Prospectus detailing tier benefits, branding avenues on vehicles and airframes, and mutual campus R&D talent engagement.\n\nWe welcome a brief virtual discussion at your convenience.\n\nWarm regards,\n${currentUser.fullName}\nDirectorate of External Relations & Strategic Patrons\nTeam Phoenix`,
      domain: 'SPONSORSHIP'
    },
    'grievance_confidential': {
      subject: 'CONFIDENTIAL: Faculty Advisor Grievance Redressal Direct Follow-up',
      body: `Confidential Communication — Restricted to Intended Recipient.\n\nDear Student Member,\n\nI have received your confidential grievance submission regarding lab facilities and workshop scheduling. As Faculty Coordinator and Staff Advisor, I assure you that your identity remains strictly protected.\n\nI have scheduled an individual mediation discussion to resolve the matter with complete institutional fairness. Please meet me during advisory office hours.\n\nSincerely,\nDr. J. Thanikachalam\nFaculty Coordinator & Senior Staff Advisor\nDepartment of Mechanical Engineering\nMepco Schlenk Engineering College (Autonomous), Sivakasi`,
      domain: 'GRIEVANCE'
    }
  };

  const handleTemplateChange = (tplKey: string) => {
    soundEngine.playClick();
    setSelectedTemplate(tplKey);
    const tpl = TEMPLATES[tplKey];
    if (tpl) {
      if (tpl.subject) setSubject(tpl.subject);
      if (tpl.body) setBodyText(tpl.body);
      setDomainContext(tpl.domain);
    }
  };

  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    soundEngine.playClick();

    const newAttachments: EmailAttachment[] = [];
    Array.from(files).forEach(file => {
      const sizeKB = (file.size / 1024).toFixed(1);
      const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
      const sizeStr = file.size > 1024 * 1024 ? `${sizeMB} MB` : `${sizeKB} KB`;
      newAttachments.push({
        filename: file.name,
        size: sizeStr,
        mimeType: file.type || 'application/octet-stream'
      });
    });

    setAttachments(prev => [...prev, ...newAttachments]);
  };

  const handleSaveDraft = () => {
    if (!subject.trim() && !bodyText.trim()) return;
    soundEngine.playClick();

    const toList = toInput ? toInput.split(',').map(s => s.trim()).filter(Boolean) : [];
    const ccList = ccInput ? ccInput.split(',').map(s => s.trim()).filter(Boolean) : undefined;
    const bccList = bccInput ? bccInput.split(',').map(s => s.trim()).filter(Boolean) : undefined;

    const { email } = saveOutgoingEmailDraftInDb({
      senderUserId: currentUser.id,
      fromEmail: currentUser.email,
      fromName: currentUser.fullName,
      to: toList,
      cc: ccList,
      bcc: bccList,
      subject: subject.trim() || '(Draft) Untitled Communication',
      bodyText: bodyText.trim(),
      relatedDomain: domainContext,
      relatedRefId: refId || undefined,
      relatedRefTitle: refTitle || undefined,
      attachments: attachments.length > 0 ? attachments : undefined,
      isConfidentialGrievance: domainContext === 'GRIEVANCE'
    });

    if (onEmailSent) onEmailSent(email);
    onClose();
  };

  // Add sample attachment helper
  const handleAddSampleAttachment = () => {
    soundEngine.playClick();
    const newAtt: EmailAttachment = {
      filename: `Phoenix_${domainContext}_Brief_${Date.now().toString().slice(-4)}.pdf`,
      size: '1.4 MB',
      mimeType: 'application/pdf'
    };
    setAttachments(prev => [...prev, newAtt]);
  };

  const handleRemoveAttachment = (idx: number) => {
    soundEngine.playClick();
    setAttachments(prev => prev.filter((_, i) => i !== idx));
  };

  const handleInitiateSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!toInput.trim() || !subject.trim() || !bodyText.trim()) return;
    soundEngine.playClick();
    setSendConfirmationPending(true);
  };

  const handleConfirmSend = () => {
    soundEngine.playClick();
    setIsSending(true);

    const toList = toInput.split(',').map(s => s.trim()).filter(Boolean);
    const ccList = ccInput ? ccInput.split(',').map(s => s.trim()).filter(Boolean) : undefined;
    const bccList = bccInput ? bccInput.split(',').map(s => s.trim()).filter(Boolean) : undefined;

    setTimeout(() => {
      const { email } = sendOutgoingEmailInDb({
        senderUserId: currentUser.id,
        fromEmail: currentUser.email,
        fromName: currentUser.fullName,
        to: toList,
        cc: ccList,
        bcc: bccList,
        subject: subject.trim(),
        bodyText: bodyText.trim(),
        relatedDomain: domainContext,
        relatedRefId: refId || undefined,
        relatedRefTitle: refTitle || undefined,
        attachments: attachments.length > 0 ? attachments : undefined,
        isConfidentialGrievance: domainContext === 'GRIEVANCE'
      });

      setIsSending(false);
      setSendConfirmationPending(false);
      setSentSuccess(true);
      if (onEmailSent) onEmailSent(email);

      setTimeout(() => {
        setSentSuccess(false);
        onClose();
      }, 1500);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md select-none font-mono">
      <div className="bg-neutral-950 border border-amber-500/40 rounded-2xl max-w-3xl w-full p-5 sm:p-6 text-left space-y-4 shadow-2xl relative max-h-[92vh] overflow-y-auto text-xs text-white">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] text-amber-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <span>PHOENIX CONNECT // IN-DASHBOARD EMAIL COMPOSER</span>
                <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 text-[9px] border border-emerald-500/40">
                  GMAIL OAUTH SEND ACTIVE
                </span>
              </div>
              <h3 className="text-base font-bold text-white font-['Space_Grotesk']">
                Dispatch Official Communication
              </h3>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="p-1 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {sentSuccess ? (
          <div className="py-12 text-center space-y-3">
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
              <Check className="w-7 h-7" />
            </div>
            <h4 className="text-lg font-black text-white font-['Space_Grotesk']">
              MESSAGE DISPATCHED SUCCESSFULLY
            </h4>
            <p className="text-xs text-neutral-400 max-w-md mx-auto">
              Delivered via authenticated Google Workspace API (<span className="text-amber-400">{currentUser.email}</span>). Logged into immutable organisational communication register.
            </p>
          </div>
        ) : (
          <form onSubmit={handleInitiateSend} className="space-y-3.5">
            {/* Sender & Context Header */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-xl bg-neutral-900/80 border border-neutral-800 text-[11px]">
              <div className="space-y-1">
                <span className="text-neutral-500 text-[10px] uppercase font-bold">Authorised Sender:</span>
                <div className="flex items-center gap-2 text-white font-bold truncate">
                  <User className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span className="truncate">{currentUser.fullName} ({currentUser.email})</span>
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-neutral-500 text-[10px] uppercase font-bold">Operational Scope / Domain:</span>
                <select
                  value={domainContext}
                  onChange={e => setDomainContext(e.target.value as any)}
                  className="w-full bg-black/60 border border-neutral-700 rounded-lg px-2.5 py-1 text-amber-300 text-[11px] focus:outline-none focus:border-amber-500"
                >
                  <option value="GENERAL">General Communication</option>
                  <option value="PROJECT">Project Milestone &amp; Engineering</option>
                  <option value="ORGANIZATION">Organisation Council &amp; Circulars</option>
                  <option value="FINANCE">Finance &amp; Voucher Disbursement</option>
                  <option value="SPONSORSHIP">Sponsorship &amp; External Relations</option>
                  {currentUser.isFaculty && (
                    <option value="GRIEVANCE">Confidential Grievance Redressal (Protected)</option>
                  )}
                </select>
              </div>
            </div>

            {/* Template Selector */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-[11px]">
                <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="text-neutral-400">Context Pre-fills:</span>
                <select
                  value={selectedTemplate}
                  onChange={e => handleTemplateChange(e.target.value)}
                  className="bg-neutral-900 border border-neutral-700 rounded-lg px-2.5 py-1 text-white text-[11px] focus:outline-none focus:border-amber-500"
                >
                  <option value="blank">Custom Message (Blank)</option>
                  <option value="project_review">Project Progress Review Request</option>
                  <option value="council_notice">Notice of General Body Meeting</option>
                  <option value="finance_voucher">Voucher Disbursement Notice</option>
                  <option value="sponsor_outreach">Corporate Sponsorship Proposal</option>
                  {currentUser.isFaculty && (
                    <option value="grievance_confidential">Confidential Grievance Notice (Faculty Only)</option>
                  )}
                </select>
              </div>

              <button
                type="button"
                onClick={() => setIsPreviewMode(!isPreviewMode)}
                className="px-2.5 py-1 rounded-lg border border-neutral-700 bg-neutral-900 hover:text-white text-neutral-400 text-[10.5px] flex items-center gap-1.5 transition-colors"
              >
                {isPreviewMode ? <Edit3 className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                <span>{isPreviewMode ? 'Back to Edit' : 'Preview Email'}</span>
              </button>
            </div>

            {/* Recipients */}
            <div className="space-y-2">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-neutral-400 text-[11px]">To (Recipients) *</label>
                  <button
                    type="button"
                    onClick={() => setShowCcBcc(!showCcBcc)}
                    className="text-[10px] text-amber-400 hover:underline"
                  >
                    {showCcBcc ? 'Hide CC/BCC' : 'Show CC/BCC'}
                  </button>
                </div>
                <input
                  type="text"
                  required
                  placeholder="e.g. jthanik@mepcoeng.ac.in, akhileshvs@mepcoeng.ac.in"
                  value={toInput}
                  onChange={e => setToInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500 text-xs"
                />
              </div>

              {/* CC / BCC */}
              {showCcBcc && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="text-neutral-400 text-[10.5px] block mb-1">CC</label>
                    <input
                      type="text"
                      placeholder="e.g. tech.affairs@mepcoeng.ac.in"
                      value={ccInput}
                      onChange={e => setCcInput(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-neutral-400 text-[10.5px] block mb-1">BCC</label>
                    <input
                      type="text"
                      placeholder="e.g. archive@phoenix.mepcoeng.ac.in"
                      value={bccInput}
                      onChange={e => setBccInput(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500 text-xs"
                    />
                  </div>
                </div>
              )}

              {/* Quick Group Shortcuts */}
              <div className="flex flex-wrap items-center gap-1.5 text-[9.5px]">
                <span className="text-neutral-500">Quick Pills:</span>
                <button
                  type="button"
                  onClick={() => setToInput(prev => prev ? `${prev}, jthanik@mepcoeng.ac.in` : 'jthanik@mepcoeng.ac.in')}
                  className="px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 hover:border-amber-500/40 text-neutral-300"
                >
                  + Faculty Advisor
                </button>
                <button
                  type="button"
                  onClick={() => setToInput(prev => prev ? `${prev}, all-office-bearers@phoenix.mepcoeng.ac.in` : 'all-office-bearers@phoenix.mepcoeng.ac.in')}
                  className="px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 hover:border-amber-500/40 text-neutral-300"
                >
                  + All 16 Office Bearers
                </button>
                <button
                  type="button"
                  onClick={() => setToInput(prev => prev ? `${prev}, aeris-division@phoenix.mepcoeng.ac.in` : 'aeris-division@phoenix.mepcoeng.ac.in')}
                  className="px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 hover:border-amber-500/40 text-neutral-300"
                >
                  + Aeris Division
                </button>
              </div>
            </div>

            {/* Subject */}
            <div>
              <label className="text-neutral-400 text-[11px] block mb-1">Subject *</label>
              <input
                type="text"
                required
                placeholder="Enter communication subject line..."
                value={subject}
                onChange={e => setSubject(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500 text-xs font-semibold"
              />
            </div>

            {/* Body or Preview */}
            {isPreviewMode ? (
              <div className="p-4 rounded-xl bg-black border border-neutral-800 min-h-[180px] space-y-3">
                <div className="border-b border-neutral-800 pb-2 text-[10.5px] text-neutral-400">
                  <div><strong>From:</strong> {currentUser.fullName} &lt;{currentUser.email}&gt;</div>
                  <div><strong>To:</strong> {toInput || 'None'}</div>
                  {ccInput && <div><strong>CC:</strong> {ccInput}</div>}
                  <div><strong>Subject:</strong> {subject || 'Untitled'}</div>
                </div>
                <div className="whitespace-pre-wrap text-neutral-200 text-xs leading-relaxed font-sans">
                  {bodyText || <span className="text-neutral-600 italic">No message content.</span>}
                </div>
              </div>
            ) : (
              <div>
                <label className="text-neutral-400 text-[11px] block mb-1">Message Body *</label>
                <textarea
                  rows={7}
                  required
                  placeholder="Type official communication message..."
                  value={bodyText}
                  onChange={e => setBodyText(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500 text-xs leading-relaxed font-sans"
                />
              </div>
            )}

            {/* Attachments */}
            <div className="space-y-2">
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileUpload} 
                className="hidden" 
                multiple 
              />
              <div className="flex items-center justify-between">
                <label className="text-neutral-400 text-[11px] flex items-center gap-1.5">
                  <Paperclip className="w-3.5 h-3.5 text-neutral-400" />
                  <span>Attachments ({attachments.length})</span>
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="text-[10px] text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Paperclip className="w-3 h-3" />
                    <span>Upload Local File</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleAddSampleAttachment}
                    className="text-[10px] text-neutral-400 hover:text-white flex items-center gap-1 cursor-pointer"
                  >
                    <span>+ Template Brief</span>
                  </button>
                </div>
              </div>

              {attachments.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {attachments.map((att, i) => (
                    <div key={i} className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-neutral-900 border border-neutral-800 text-[10.5px]">
                      <FileText className="w-3 h-3 text-amber-400" />
                      <span className="text-white truncate max-w-xs">{att.filename}</span>
                      <span className="text-neutral-500">({att.size})</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveAttachment(i)}
                        className="text-neutral-400 hover:text-rose-400 ml-1"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Buttons */}
            <div className="pt-3 border-t border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-[10px] text-neutral-500 flex items-center gap-1.5 font-mono">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>Authorized from {currentUser.email} &bull; Recorded in Phoenix Audit Registry</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-3.5 py-2 rounded-xl border border-neutral-800 text-neutral-400 hover:text-white text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveDraft}
                  className="px-4 py-2 rounded-xl border border-amber-500/40 bg-neutral-900 hover:bg-neutral-800 text-amber-400 font-bold text-xs cursor-pointer transition-colors"
                >
                  Save Draft
                </button>
                <button
                  type="submit"
                  disabled={isSending}
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50 text-xs shadow-md shadow-amber-950/40"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message</span>
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Confirmation Modal Overlay */}
        {sendConfirmationPending && (
          <div className="absolute inset-0 z-20 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm rounded-2xl">
            <div className="bg-neutral-900 border border-amber-500/60 rounded-xl max-w-md w-full p-5 text-center space-y-4 shadow-2xl">
              <div className="w-12 h-12 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-white font-['Space_Grotesk']">
                  Confirm Official Email Dispatch
                </h4>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  You are about to dispatch an official email from your authorised account (<strong className="text-amber-400">{currentUser.email}</strong>) to:
                </p>
                <div className="text-[11px] font-bold text-white bg-black/50 p-2 rounded-lg mt-2 break-all">
                  {toInput}
                </div>
              </div>

              <div className="pt-2 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setSendConfirmationPending(false)}
                  className="px-4 py-2 rounded-xl border border-neutral-700 text-neutral-300 hover:text-white text-xs"
                >
                  Return to Edit
                </button>
                <button
                  type="button"
                  onClick={handleConfirmSend}
                  disabled={isSending}
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  {isSending ? (
                    <span>Dispatching...</span>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Confirm &amp; Send Now</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
