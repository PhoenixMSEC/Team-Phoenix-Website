import React, { useState } from 'react';
import { 
  Award, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  ShieldCheck, 
  Clock, 
  Search, 
  Filter, 
  ExternalLink, 
  User, 
  Check, 
  X,
  FileText
} from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';
import { DigitalCredential } from '../../types/connect';
import { 
  reviewCredentialInDb, 
  PhoenixDatabaseSchema 
} from '../../server/databaseStore';

interface CredentialAdminSuiteProps {
  db: PhoenixDatabaseSchema;
  currentUser: {
    id: string;
    fullName: string;
    email: string;
    role: string;
    isFaculty: boolean;
  };
  onRefreshDb: () => void;
  onNavigate: (path: string) => void;
}

export const CredentialAdminSuite: React.FC<CredentialAdminSuiteProps> = ({
  db,
  currentUser,
  onRefreshDb,
  onNavigate
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCredForAction, setSelectedCredForAction] = useState<DigitalCredential | null>(null);
  const [revocationReason, setRevocationReason] = useState('');

  const credentials = db.credentials || [];

  const filteredCredentials = credentials.filter(c => {
    if (filterStatus !== 'ALL' && c.status !== filterStatus) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = c.recipientName.toLowerCase().includes(q);
      const matchTitle = c.title.toLowerCase().includes(q);
      const matchRoll = c.recipientRollNo.toLowerCase().includes(q);
      if (!matchName && !matchTitle && !matchRoll) return false;
    }
    return true;
  });

  const handleUpdateStatus = (credId: string, status: DigitalCredential['status']) => {
    soundEngine.playClick();
    const reviewerRole = currentUser.isFaculty ? 'FACULTY_COORDINATOR' : 'TECH_AFFAIRS';

    reviewCredentialInDb({
      credentialId: credId,
      status,
      reviewerRole,
      reviewerName: currentUser.fullName,
      revocationReason: status === 'REVOKED' ? revocationReason : undefined
    });

    setSelectedCredForAction(null);
    setRevocationReason('');
    onRefreshDb();
  };

  return (
    <div className="space-y-5 text-left font-mono text-xs">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-neutral-900/60 border border-neutral-800">
        <div>
          <div className="flex items-center gap-2 text-amber-400 font-bold uppercase tracking-wider text-[11px]">
            <ShieldCheck className="w-4 h-4 text-amber-500" />
            <span>CREDENTIAL VERIFICATION DESK // MULTI-STAGE GOVERNANCE</span>
          </div>
          <p className="text-neutral-400 text-xs mt-0.5">
            Strict multi-tier credential verification: Division Lead checks contribution &bull; Captain certifies technical completion &bull; Faculty Coordinator Dr. J. Thanikachalam issues digital seal.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 font-bold text-[10px]">
            {credentials.filter(c => c.status === 'ISSUED').length} Active Verified
          </span>
          <span className="px-3 py-1 rounded-full border border-amber-500/40 bg-amber-500/10 text-amber-300 font-bold text-[10px]">
            {credentials.filter(c => c.status === 'SUBMITTED' || c.status === 'UNDER_DIVISION_REVIEW').length} Pending
          </span>
        </div>
      </div>

      {/* Filter and Search */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 rounded-xl bg-neutral-900/40 border border-neutral-800">
        <div className="flex items-center gap-2 flex-1">
          <Search className="w-4 h-4 text-neutral-500 shrink-0" />
          <input
            type="text"
            placeholder="Search credentials by student name, title, or roll number..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-transparent border-0 text-white placeholder-neutral-500 focus:outline-none text-xs"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
          <Filter className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
          <span className="text-neutral-500">Filter:</span>
          {['ALL', 'SUBMITTED', 'UNDER_DIVISION_REVIEW', 'ISSUED', 'REVOKED'].map(st => (
            <button
              key={st}
              onClick={() => {
                soundEngine.playClick();
                setFilterStatus(st);
              }}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase transition-all ${
                filterStatus === st
                  ? 'bg-amber-500 text-black'
                  : 'bg-neutral-800 text-neutral-400 hover:text-white'
              }`}
            >
              {st.replace(/_/g, ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Credentials Table / Cards */}
      <div className="space-y-3">
        {filteredCredentials.length === 0 ? (
          <div className="py-12 text-center text-neutral-500 font-mono text-xs border border-dashed border-neutral-800 rounded-2xl">
            No credential records found matching the active filter.
          </div>
        ) : (
          filteredCredentials.map(cred => (
            <div
              key={cred.id}
              className="p-5 rounded-2xl bg-neutral-900/80 border border-neutral-800 hover:border-amber-500/40 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group"
            >
              <div className="space-y-2 flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-neutral-800 text-amber-400 border border-amber-500/20">
                    {cred.id}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[9.5px] font-bold bg-neutral-800 text-neutral-300">
                    {cred.category.replace(/_/g, ' ')}
                  </span>
                  <span className="text-[10px] text-neutral-400">
                    {cred.division || 'General'}
                  </span>
                  <span className="text-[10px] text-neutral-500">
                    Applied: {cred.issueDate}
                  </span>
                </div>

                <h4 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors font-['Space_Grotesk'] leading-snug">
                  {cred.title}
                </h4>

                <div className="text-xs text-neutral-300">
                  Recipient: <strong className="text-white">{cred.recipientName}</strong> (<span className="text-amber-400">{cred.recipientRollNo}</span> &bull; {cred.recipientEmail})
                </div>

                <p className="text-xs text-neutral-400 leading-relaxed line-clamp-2">
                  {cred.description}
                </p>

                {/* Workflow Verification Trail */}
                <div className="flex flex-wrap items-center gap-3 pt-1 text-[10px] text-neutral-400">
                  {cred.reviewedByDivisionLead && (
                    <div className="flex items-center gap-1 text-emerald-400">
                      <span>✓ Division Verified: {cred.reviewedByDivisionLead}</span>
                    </div>
                  )}
                  {cred.verifiedByTechAffairs && (
                    <div className="flex items-center gap-1 text-cyan-400">
                      <span>✓ Tech Affairs Certified: {cred.verifiedByTechAffairs}</span>
                    </div>
                  )}
                  {cred.approvedByFaculty && (
                    <div className="flex items-center gap-1 text-amber-400 font-bold">
                      <span>★ Faculty Sanctioned: {cred.approvedByFaculty}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Status & Review Actions */}
              <div className="flex flex-col sm:flex-row md:flex-col items-end gap-2.5 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-neutral-800">
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1.5 ${
                  cred.status === 'ISSUED' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' :
                  cred.status === 'REVOKED' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' :
                  'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                }`}>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{cred.status.replace(/_/g, ' ')}</span>
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      soundEngine.playClick();
                      onNavigate(`/verify/${cred.id}`);
                    }}
                    className="px-2.5 py-1.5 rounded-lg border border-neutral-700 bg-neutral-800 hover:text-white text-neutral-300 text-[10.5px] font-bold flex items-center gap-1"
                  >
                    <span>Inspect</span>
                    <ExternalLink className="w-3 h-3 text-amber-400" />
                  </button>

                  {cred.status !== 'ISSUED' && (
                    <button
                      onClick={() => handleUpdateStatus(cred.id, 'ISSUED')}
                      className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black text-[10.5px] font-bold transition-all"
                    >
                      Approve &amp; Issue
                    </button>
                  )}

                  {cred.status === 'ISSUED' && (currentUser.isFaculty || currentUser.role.includes('CHAIR')) && (
                    <button
                      onClick={() => setSelectedCredForAction(cred)}
                      className="px-2.5 py-1.5 rounded-lg border border-rose-500/40 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 text-[10.5px] font-bold"
                    >
                      Revoke
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Revocation Modal */}
      {selectedCredForAction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="bg-neutral-950 border border-rose-500/50 rounded-2xl max-w-md w-full p-6 text-left space-y-4 shadow-2xl relative font-mono text-xs">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-500" />
                <h3 className="text-base font-bold text-white font-['Space_Grotesk']">
                  Revoke Credential #{selectedCredForAction.id}
                </h3>
              </div>
              <button onClick={() => setSelectedCredForAction(null)} className="text-neutral-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-neutral-400 leading-relaxed text-[11px]">
              Revoking this credential will immediately update its cryptographic verification URL to <strong className="text-rose-400">REVOKED</strong> and log an immutable disciplinary entry in the audit trail.
            </p>

            <div>
              <label className="text-neutral-400 block mb-1">Official Reason for Revocation *</label>
              <textarea
                rows={3}
                required
                value={revocationReason}
                onChange={e => setRevocationReason(e.target.value)}
                placeholder="State the academic or technical grounds for revoking this issued certificate..."
                className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-rose-500 text-xs"
              />
            </div>

            <div className="pt-3 border-t border-neutral-800 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedCredForAction(null)}
                className="px-4 py-2 rounded-xl border border-neutral-700 text-neutral-300 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleUpdateStatus(selectedCredForAction.id, 'REVOKED')}
                className="px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-400 text-white font-bold"
              >
                Confirm Revocation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
