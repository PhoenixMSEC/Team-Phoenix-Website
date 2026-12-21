import React, { useState } from 'react';
import { 
  Mail, 
  Send, 
  Search, 
  Filter, 
  Paperclip, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  AlertTriangle, 
  Eye, 
  X, 
  Layers, 
  FileText,
  User,
  ArrowUpRight
} from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';
import { OutgoingEmailRecord, EmailDomainContext } from '../../types/connect';
import { PhoenixDatabaseSchema } from '../../server/databaseStore';

interface EmailCommunicationRegisterProps {
  db: PhoenixDatabaseSchema;
  currentUser: {
    id: string;
    fullName: string;
    email: string;
    role: string;
    isFaculty: boolean;
  };
  onOpenComposer: (context?: { domain?: EmailDomainContext; refId?: string; refTitle?: string; defaultTo?: string[]; defaultSubject?: string; defaultBody?: string }) => void;
}

export const EmailCommunicationRegister: React.FC<EmailCommunicationRegisterProps> = ({
  db,
  currentUser,
  onOpenComposer
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [domainFilter, setDomainFilter] = useState<string>('ALL');
  const [selectedEmail, setSelectedEmail] = useState<OutgoingEmailRecord | null>(null);

  const emails = db.outgoingEmails || [];

  const filteredEmails = emails.filter(em => {
    // Domain Filter
    if (domainFilter !== 'ALL' && em.relatedDomain !== domainFilter) return false;
    
    // Grievance Privacy Protection: non-faculty users cannot see confidential grievance communications
    if (em.relatedDomain === 'GRIEVANCE' && !currentUser.isFaculty && em.senderUserId !== currentUser.id && !em.to.includes(currentUser.email)) {
      return false;
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchSub = em.subject.toLowerCase().includes(q);
      const matchTo = em.to.some(t => t.toLowerCase().includes(q));
      const matchFrom = em.fromEmail.toLowerCase().includes(q) || em.fromName.toLowerCase().includes(q);
      const matchBody = em.bodyText.toLowerCase().includes(q);
      if (!matchSub && !matchTo && !matchFrom && !matchBody) return false;
    }
    return true;
  });

  return (
    <div className="space-y-5 text-left font-mono text-xs">
      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-neutral-900/60 border border-neutral-800">
        <div>
          <div className="flex items-center gap-2 text-amber-400 font-bold uppercase tracking-wider text-[11px]">
            <Mail className="w-4 h-4 text-amber-500" />
            <span>ORGANISATIONAL COMMUNICATION REGISTER &bull; AUDIT TRAIL</span>
          </div>
          <p className="text-neutral-400 text-xs mt-0.5">
            Immutable log of all official email dispatches authenticated via Google Workspace OAuth and institutional mail servers.
          </p>
        </div>

        <button
          onClick={() => {
            soundEngine.playClick();
            onOpenComposer();
          }}
          className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-md shrink-0 self-start sm:self-auto"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Compose New Email</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 rounded-xl bg-neutral-900/40 border border-neutral-800">
        <div className="flex items-center gap-2 flex-1">
          <Search className="w-4 h-4 text-neutral-500 shrink-0" />
          <input
            type="text"
            placeholder="Search communication logs by subject, recipient, or keywords..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-transparent border-0 text-white placeholder-neutral-500 focus:outline-none text-xs"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="text-neutral-500 hover:text-white">
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
          <Filter className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
          <span className="text-neutral-500">Domain:</span>
          {['ALL', 'PROJECT', 'ORGANIZATION', 'FINANCE', 'SPONSORSHIP', 'GRIEVANCE'].map(dom => {
            if (dom === 'GRIEVANCE' && !currentUser.isFaculty) return null;
            return (
              <button
                key={dom}
                onClick={() => {
                  soundEngine.playClick();
                  setDomainFilter(dom);
                }}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase transition-all ${
                  domainFilter === dom
                    ? 'bg-amber-500 text-black'
                    : 'bg-neutral-800 text-neutral-400 hover:text-white'
                }`}
              >
                {dom}
              </button>
            );
          })}
        </div>
      </div>

      {/* Emails List */}
      <div className="space-y-2.5">
        {filteredEmails.length === 0 ? (
          <div className="py-12 text-center text-neutral-500 font-mono text-xs border border-dashed border-neutral-800 rounded-2xl">
            No communication records match the search filter.
          </div>
        ) : (
          filteredEmails.map(em => {
            return (
              <div
                key={em.id}
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedEmail(em);
                }}
                className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800 hover:border-amber-500/40 transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
              >
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[9.5px] font-bold bg-neutral-800 text-amber-400 border border-amber-500/20">
                      {em.id}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-neutral-800 text-neutral-300">
                      {em.relatedDomain}
                    </span>
                    {em.isConfidentialGrievance && (
                      <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-rose-500/20 text-rose-300 border border-rose-500/40">
                        CONFIDENTIAL
                      </span>
                    )}
                    <span className="text-neutral-500 text-[10px]">
                      {em.timestamp}
                    </span>
                  </div>

                  <h5 className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors font-['Space_Grotesk'] truncate">
                    {em.subject}
                  </h5>

                  <div className="flex flex-wrap items-center gap-3 text-[10.5px] text-neutral-400">
                    <div>
                      From: <strong className="text-white">{em.fromName}</strong> ({em.fromEmail})
                    </div>
                    <div>
                      To: <strong className="text-amber-400">{em.to.join(', ')}</strong>
                    </div>
                    {em.attachments && em.attachments.length > 0 && (
                      <div className="flex items-center gap-1 text-cyan-400">
                        <Paperclip className="w-3 h-3" />
                        <span>{em.attachments.length} attached</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 ${
                    em.status === 'DELIVERED' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' :
                    em.status === 'SENT' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' :
                    'bg-neutral-800 text-neutral-400'
                  }`}>
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{em.status}</span>
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Email Inspection Modal */}
      {selectedEmail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="bg-neutral-950 border border-amber-500/40 rounded-2xl max-w-2xl w-full p-6 text-left space-y-4 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between border-b border-neutral-800 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-amber-400 uppercase">{selectedEmail.id}</span>
                  <span className="px-2 py-0.5 rounded text-[9px] bg-neutral-800 text-neutral-300">{selectedEmail.relatedDomain}</span>
                  <span className="text-neutral-500 text-[10px]">{selectedEmail.timestamp}</span>
                </div>
                <h4 className="text-lg font-black text-white font-['Space_Grotesk'] mt-1">
                  {selectedEmail.subject}
                </h4>
              </div>

              <button onClick={() => setSelectedEmail(null)} className="text-neutral-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Email Meta Strip */}
            <div className="p-3.5 rounded-xl bg-neutral-900/80 border border-neutral-800 space-y-1.5 text-[11px]">
              <div><strong>From:</strong> {selectedEmail.fromName} &lt;{selectedEmail.fromEmail}&gt;</div>
              <div><strong>To:</strong> {selectedEmail.to.join(', ')}</div>
              {selectedEmail.cc && selectedEmail.cc.length > 0 && (
                <div><strong>CC:</strong> {selectedEmail.cc.join(', ')}</div>
              )}
              {selectedEmail.providerMessageId && (
                <div className="text-neutral-500 text-[10px]">
                  Provider Message ID: <span className="font-mono text-amber-400">{selectedEmail.providerMessageId}</span>
                </div>
              )}
            </div>

            {/* Body */}
            <div className="p-4 rounded-xl bg-black border border-neutral-800 whitespace-pre-wrap text-neutral-200 text-xs leading-relaxed font-sans min-h-[160px]">
              {selectedEmail.bodyText}
            </div>

            {/* Attachments */}
            {selectedEmail.attachments && selectedEmail.attachments.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-neutral-400 text-[10px] uppercase font-bold">Attached Documents:</div>
                <div className="flex flex-wrap gap-2">
                  {selectedEmail.attachments.map((att, i) => (
                    <div key={i} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-[11px]">
                      <FileText className="w-3.5 h-3.5 text-amber-400" />
                      <span className="text-white">{att.filename}</span>
                      <span className="text-neutral-500">({att.size})</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-3 border-t border-neutral-800 flex justify-end">
              <button
                onClick={() => setSelectedEmail(null)}
                className="px-4 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-bold"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
