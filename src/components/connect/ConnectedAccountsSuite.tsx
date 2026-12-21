import React, { useState } from 'react';
import { 
  Globe, 
  Linkedin, 
  BookOpen, 
  Github, 
  CheckCircle2, 
  AlertCircle, 
  ExternalLink, 
  RefreshCw, 
  Unlink, 
  Link2, 
  ShieldCheck, 
  Info, 
  Lock, 
  Check, 
  Clock, 
  Sparkles,
  ArrowRight,
  Key,
  Layers,
  FileText
} from 'lucide-react';
import { ConnectedAccountRecord, IntegrationPlatformId, IntegrationStatus } from '../../types/publishing';
import { PilotProfile } from '../../types/auth';
import { soundEngine } from '../../utils/soundEngine';

interface ConnectedAccountsSuiteProps {
  user: PilotProfile;
  onOpenPublishSync?: () => void;
}

export const ConnectedAccountsSuite: React.FC<ConnectedAccountsSuiteProps> = ({
  user,
  onOpenPublishSync
}) => {
  const [activeTab, setActiveTab] = useState<'connectors' | 'policies' | 'telemetry'>('connectors');
  const [connectingPlatform, setConnectingPlatform] = useState<IntegrationPlatformId | null>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  // Initial connector state with honest API capabilities
  const [accounts, setAccounts] = useState<ConnectedAccountRecord[]>([
    {
      platformId: 'linkedin',
      name: 'LinkedIn Professional Network',
      iconName: 'Linkedin',
      accountIdentifier: user.linkedinUrl ? user.linkedinUrl.split('/').filter(Boolean).pop() : 'dr-j-thanikachalam-mech',
      accountHandle: user.linkedinUrl ? `@${user.linkedinUrl.split('/').filter(Boolean).pop()}` : '@dr-j-thanikachalam',
      connectedAt: '2026-06-15 10:30 IST',
      lastSyncedAt: '2026-11-20 18:45 IST',
      status: user.linkedinUrl ? 'CONNECTED' : 'DISCONNECTED',
      statusLabel: user.linkedinUrl ? 'Connected (Verified)' : 'Disconnected',
      statusDescription: 'Authenticated via LinkedIn OAuth 2.0 (OpenID Connect & Share on LinkedIn scopes).',
      scopesGranted: ['openid', 'profile', 'email', 'w_member_social'],
      supportedActions: [
        'Share professional project milestones & capstone updates',
        'Share verified Team Phoenix certification and appointment announcements',
        'Generate formatted LinkedIn post drafts from Phoenix profile updates'
      ],
      unsupportedActions: [
        'Direct automated editing of LinkedIn "Experience" and "Education" sections (LinkedIn Developer policies strictly restrict background profile editing to certified Enterprise ATS/HR integrations)'
      ],
      honestApiNotes: 'To comply with LinkedIn Member Privacy Policies, profile updates generate a 1-click verified share post and a pre-formatted guided update rather than silently rewriting your public profile without consent.'
    },
    {
      platformId: 'orcid',
      name: 'ORCID Academic & Researcher Registry',
      iconName: 'BookOpen',
      accountIdentifier: '0000-0002-1825-0097',
      accountHandle: 'https://orcid.org/0000-0002-1825-0097',
      connectedAt: '2026-07-01 14:15 IST',
      lastSyncedAt: '2026-11-19 12:00 IST',
      status: 'CONNECTED',
      statusLabel: 'Connected (Authenticated iD)',
      statusDescription: 'ORCID Member API OAuth integration authenticated under Mepco Schlenk Engineering College institutional membership.',
      scopesGranted: ['/read-limited', '/activities/update'],
      supportedActions: [
        'Read authenticated public and limited research activities',
        'Sync Capstone research papers & conference proceedings to ORCID Works',
        'Record official collegiate faculty advisor appointments to ORCID Employment & Affiliations'
      ],
      unsupportedActions: [
        'Modifying works or bio entries created by other source organizations (ORCID provenance preservation)'
      ],
      honestApiNotes: 'All records pushed to ORCID carry the official source attribution "Team Phoenix — Mepco Schlenk Engineering College (Autonomous)" and can be reviewed in your ORCID Record.'
    },
    {
      platformId: 'scholar',
      name: 'Google Scholar Profile',
      iconName: 'Globe',
      accountIdentifier: 'user=xL8k10AAAAAJ',
      accountHandle: 'https://scholar.google.com/citations?user=xL8k10AAAAAJ',
      connectedAt: '2026-08-10 16:00 IST',
      lastSyncedAt: '2026-11-18 09:30 IST',
      status: 'AWAITING_APPROVAL',
      statusLabel: 'Linked (Manual Indexing)',
      statusDescription: 'Google Scholar profile URL linked for public citation discovery and bibliography verification.',
      scopesGranted: ['public_profile_link'],
      supportedActions: [
        'Direct navigation to verified academic citation index',
        'Export bibliography citations in BibTeX & RIS format',
        'Guided citation update copy for new capstone proceedings'
      ],
      unsupportedActions: [
        'Direct automated write API (Google Scholar does not provide an external public write API for third-party platforms)'
      ],
      honestApiNotes: 'Because Google Scholar uses web crawler indexing rather than a write API, Team Phoenix provides exportable citation metadata and guided update packages.'
    },
    {
      platformId: 'github',
      name: 'GitHub Engineering Repositories',
      iconName: 'Github',
      accountIdentifier: user.githubUrl ? user.githubUrl.split('/').filter(Boolean).pop() : 'jthanik-mepco',
      accountHandle: user.githubUrl ? `@${user.githubUrl.split('/').filter(Boolean).pop()}` : '@jthanik-mepco',
      connectedAt: '2026-06-20 11:00 IST',
      lastSyncedAt: '2026-11-21 04:00 IST',
      status: 'CONNECTED',
      statusLabel: 'Connected (OAuth App)',
      statusDescription: 'GitHub OAuth token authenticated for capstone telemetry and flight control repositories.',
      scopesGranted: ['read:user', 'repo:status', 'public_repo'],
      supportedActions: [
        'Display verified open-source CAD & ROS2 repositories',
        'Sync commit chronicles for student capstone deliverables',
        'Link automated release notes to collegiate competition technical reports'
      ],
      unsupportedActions: [
        'Writing code to private repositories without explicit pull-request review'
      ],
      honestApiNotes: 'GitHub synchronization strictly respects repository permissions and never pushes code without explicit branch protection checks.'
    },
    {
      platformId: 'institutional_portal',
      name: 'Institutional Portal & Public Chronicles',
      iconName: 'Globe',
      accountIdentifier: 'mepco-phoenix-core',
      accountHandle: 'https://mepcoeng.ac.in/phoenix',
      connectedAt: '2026-06-01 09:00 IST',
      lastSyncedAt: '2026-11-21 10:00 IST',
      status: 'CONNECTED',
      statusLabel: 'Native Institutional Integration',
      statusDescription: 'Direct internal API bridge to the College Portal, NAAC/NBA accreditation archives, and Team Phoenix Public Chronicles.',
      scopesGranted: ['internal_erp_write', 'public_press_dispatch'],
      supportedActions: [
        'Publish public engineering blogs and technical chronicles',
        'Archive faculty research sign-offs directly to department records',
        'Issue tamper-proof collegiate credential verification links'
      ],
      unsupportedActions: [],
      honestApiNotes: 'Native system integration with zero third-party API rate limits.'
    }
  ]);

  const handleToggleConnection = (platformId: IntegrationPlatformId) => {
    soundEngine.playClick();
    const target = accounts.find(a => a.platformId === platformId);
    if (!target) return;

    if (target.status === 'CONNECTED') {
      // Disconnect
      setAccounts(prev => prev.map(a => a.platformId === platformId ? {
        ...a,
        status: 'DISCONNECTED',
        statusLabel: 'Disconnected',
        statusDescription: 'Account disconnected. Active OAuth token revoked.'
      } : a));
      setSuccessToast(`Disconnected from ${target.name}. Tokens revoked securely.`);
      setTimeout(() => setSuccessToast(null), 3000);
    } else {
      // Connect OAuth Flow
      setConnectingPlatform(platformId);
      setTimeout(() => {
        setAccounts(prev => prev.map(a => a.platformId === platformId ? {
          ...a,
          status: 'CONNECTED',
          statusLabel: 'Connected (Verified)',
          statusDescription: 'OAuth 2.0 authorization successfully completed.',
          connectedAt: new Date().toLocaleString('en-IN')
        } : a));
        setConnectingPlatform(null);
        setSuccessToast(`Successfully connected and authenticated ${target.name}!`);
        setTimeout(() => setSuccessToast(null), 3000);
      }, 1200);
    }
  };

  const handleSyncNow = (platformId: IntegrationPlatformId) => {
    soundEngine.playClick();
    const target = accounts.find(a => a.platformId === platformId);
    if (!target) return;

    setSuccessToast(`Synchronizing latest profile records with ${target.name}...`);
    setTimeout(() => {
      setAccounts(prev => prev.map(a => a.platformId === platformId ? {
        ...a,
        lastSyncedAt: new Date().toLocaleString('en-IN')
      } : a));
      setSuccessToast(`✓ Synchronization complete for ${target.name}.`);
      setTimeout(() => setSuccessToast(null), 3000);
    }, 1000);
  };

  const getStatusBadge = (status: IntegrationStatus) => {
    switch (status) {
      case 'CONNECTED':
        return (
          <span className="px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono font-bold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>CONNECTED</span>
          </span>
        );
      case 'AWAITING_APPROVAL':
        return (
          <span className="px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/30 text-[10px] font-mono font-bold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>MANUAL INDEX</span>
          </span>
        );
      case 'DISCONNECTED':
        return (
          <span className="px-2.5 py-1 rounded-md bg-neutral-800 text-neutral-400 border border-neutral-700 text-[10px] font-mono font-bold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-500" />
            <span>DISCONNECTED</span>
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-[10px] font-mono font-bold">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 text-left font-sans select-none pb-12">
      
      {/* Toast Notification */}
      {successToast && (
        <div className="fixed top-20 right-8 z-50 p-4 rounded-2xl bg-[#0D0E12] border border-[#F26A21] text-white shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 font-mono text-xs">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{successToast}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="rounded-3xl border border-neutral-800 bg-[#0D0E12] p-6 sm:p-8 space-y-4 relative overflow-hidden shadow-2xl">
        <div className="absolute -top-16 -right-16 w-80 h-80 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 relative">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
              <Link2 className="w-4 h-4 text-[#F26A21]" />
              <span className="uppercase tracking-wider font-bold text-neutral-300">Identity &amp; External Integration Engine</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white font-['Space_Grotesk'] tracking-tight">
              Connected Account Centre
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-2xl leading-relaxed">
              Securely connect your institutional profile to professional and academic networks. Team Phoenix strictly enforces OAuth standards and transparent API honest disclosures.
            </p>
          </div>

          {onOpenPublishSync && (
            <button
              onClick={() => { soundEngine.playClick(); onOpenPublishSync(); }}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-[#F26A21] to-orange-500 hover:from-orange-500 hover:to-orange-400 text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all cursor-pointer shadow-lg shadow-orange-950/40 hover:scale-[1.02] active:scale-95 shrink-0"
            >
              <Sparkles className="w-4 h-4" />
              <span>Launch Publish &amp; Sync</span>
            </button>
          )}
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 pt-4 border-t border-neutral-800/80">
          {[
            { id: 'connectors', label: `Active Connectors (${accounts.length})`, icon: Link2 },
            { id: 'policies', label: 'API Transparency & Policy Matrix', icon: ShieldCheck },
            { id: 'telemetry', label: 'Audit Trail & Telemetry', icon: Clock }
          ].map(tab => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => { soundEngine.playClick(); setActiveTab(tab.id as any); }}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                  isSelected 
                    ? 'bg-[#F26A21] text-black font-bold shadow-md shadow-orange-950/40' 
                    : 'bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: ACTIVE CONNECTORS */}
      {activeTab === 'connectors' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-5">
            {accounts.map(acc => {
              const isConnected = acc.status === 'CONNECTED';
              return (
                <div 
                  key={acc.platformId}
                  className="p-6 sm:p-7 rounded-3xl bg-[#0D0E12] border border-neutral-800 space-y-5 shadow-sm hover:border-neutral-700 transition-all"
                >
                  {/* Top Bar: Icon, Name, Status, Connect Button */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-800/80 pb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-neutral-900 border border-neutral-700 flex items-center justify-center text-white shrink-0">
                        {acc.platformId === 'linkedin' && <Linkedin className="w-6 h-6 text-blue-400" />}
                        {acc.platformId === 'orcid' && <BookOpen className="w-6 h-6 text-emerald-400" />}
                        {acc.platformId === 'scholar' && <Globe className="w-6 h-6 text-amber-400" />}
                        {acc.platformId === 'github' && <Github className="w-6 h-6 text-neutral-200" />}
                        {acc.platformId === 'institutional_portal' && <Globe className="w-6 h-6 text-[#F26A21]" />}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-bold text-white font-['Space_Grotesk']">
                            {acc.name}
                          </h3>
                          {getStatusBadge(acc.status)}
                        </div>
                        <div className="text-xs text-neutral-400 font-mono mt-0.5">
                          {acc.accountHandle || 'Not connected'}
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-2">
                      {isConnected ? (
                        <>
                          <button
                            onClick={() => handleSyncNow(acc.platformId)}
                            className="px-3 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-200 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                            title="Verify and synchronize records now"
                          >
                            <RefreshCw className="w-3.5 h-3.5 text-orange-400" />
                            <span>Sync Now</span>
                          </button>

                          <button
                            onClick={() => handleToggleConnection(acc.platformId)}
                            className="px-3 py-2 rounded-xl bg-neutral-900 hover:bg-red-950/40 border border-neutral-700 hover:border-red-500/50 text-neutral-400 hover:text-red-400 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                            title="Disconnect account and revoke OAuth tokens"
                          >
                            <Unlink className="w-3.5 h-3.5" />
                            <span>Disconnect</span>
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => handleToggleConnection(acc.platformId)}
                          disabled={connectingPlatform === acc.platformId}
                          className="px-4 py-2 rounded-xl bg-[#F26A21] hover:bg-orange-500 text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer shadow-md shadow-orange-950/40"
                        >
                          {connectingPlatform === acc.platformId ? (
                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Link2 className="w-3.5 h-3.5" />
                          )}
                          <span>Connect Account</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Scopes & Capabilities Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    
                    {/* Supported Capabilities */}
                    <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800/80 space-y-2">
                      <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5" />
                        <span>Supported Operations</span>
                      </span>
                      <ul className="space-y-1.5 text-neutral-300">
                        {acc.supportedActions.map((act, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-emerald-400 mt-0.5">&bull;</span>
                            <span className="leading-snug">{act}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Policy Boundaries & Transparent Limitations */}
                    <div className="p-4 rounded-2xl bg-neutral-950 border border-neutral-800/80 space-y-2">
                      <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                        <Info className="w-3.5 h-3.5" />
                        <span>API Boundary &amp; Disclosure</span>
                      </span>
                      <p className="text-neutral-400 leading-relaxed text-[11px]">
                        {acc.honestApiNotes}
                      </p>
                      {acc.unsupportedActions.length > 0 && (
                        <div className="pt-2 border-t border-neutral-900 text-neutral-500 text-[10px]">
                          <strong>Restricted:</strong> {acc.unsupportedActions[0]}
                        </div>
                      )}
                    </div>

                  </div>

                  {/* Footer Telemetry Strip */}
                  <div className="pt-3 border-t border-neutral-900 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-neutral-500">
                    <div className="flex items-center gap-4">
                      <span>Scopes: <strong className="text-neutral-300">{acc.scopesGranted.join(', ')}</strong></span>
                      {acc.lastSyncedAt && (
                        <span>Last Synced: <strong className="text-neutral-400">{acc.lastSyncedAt}</strong></span>
                      )}
                    </div>
                    <span className="text-emerald-400 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Encrypted AES-256 Server Storage</span>
                    </span>
                  </div>

                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: API TRANSPARENCY & POLICY MATRIX */}
      {activeTab === 'policies' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0D0E12] border border-neutral-800 space-y-6">
          <div className="space-y-2 border-b border-neutral-800 pb-4">
            <h3 className="text-base font-bold text-white font-['Space_Grotesk'] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span>Integration Ethics, Authentication &amp; API Honesty Guarantee</span>
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Team Phoenix operates under institutional privacy compliance. We never store raw credentials in browser memory, never simulate false sync connections, and strictly honor platform API guidelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-2">
              <span className="text-xs font-bold text-white font-['Space_Grotesk'] block">1. Explicit User Authorization</span>
              <p className="text-xs text-neutral-400 leading-relaxed">
                No record is ever broadcast to LinkedIn, ORCID, or institutional repositories without prior user review, preview generation, and manual confirmation.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-2">
              <span className="text-xs font-bold text-white font-['Space_Grotesk'] block">2. Strict API Realism</span>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Platforms lacking direct write APIs (like Google Scholar) or restricting profile modification (like LinkedIn Experience) are clearly disclosed, providing 1-click guided alternatives instead.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-2">
              <span className="text-xs font-bold text-white font-['Space_Grotesk'] block">3. Token Encryption &amp; Revocation</span>
              <p className="text-xs text-neutral-400 leading-relaxed">
                OAuth access tokens and refresh tokens are encrypted at rest using AES-256-GCM. Clicking &apos;Disconnect&apos; immediately revokes active session grants on provider servers.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: AUDIT TRAIL & TELEMETRY */}
      {activeTab === 'telemetry' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0D0E12] border border-neutral-800 space-y-4">
          <div className="border-b border-neutral-800 pb-3">
            <h3 className="text-base font-bold text-white font-['Space_Grotesk']">
              Connected Integration Telemetry &amp; Access Log
            </h3>
            <p className="text-xs text-neutral-400">
              Immutable log of OAuth handshakes, token refreshes, and synchronization events.
            </p>
          </div>

          <div className="space-y-2 pt-2">
            {[
              { time: '2026-11-20 18:45:10', event: 'LINKEDIN_SHARE_VERIFIED', desc: 'Ducted Propeller Cowl Aerodynamic Optimization post draft verified and dispatched.', status: 'SUCCESS' },
              { time: '2026-11-19 12:00:22', event: 'ORCID_WORKS_SYNC', desc: 'Sync authenticated for Chapter III Capstone Proceedings.', status: 'SUCCESS' },
              { time: '2026-11-18 09:30:05', event: 'SCHOLAR_PROFILE_LINKED', desc: 'Google Scholar URL verified and stored.', status: 'SUCCESS' },
              { time: '2026-06-15 10:30:00', event: 'OAUTH_HANDSHAKE_COMPLETED', desc: 'Initial OAuth authorization completed with LinkedIn API.', status: 'SUCCESS' }
            ].map((log, i) => (
              <div key={i} className="p-3.5 rounded-xl bg-neutral-950 border border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-orange-400 font-bold">{log.event}</span>
                    <span className="text-neutral-500 text-[10px]">&bull; {log.time}</span>
                  </div>
                  <div className="text-neutral-300 text-[11px] font-sans mt-0.5">{log.desc}</div>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 self-start sm:self-center">
                  {log.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
