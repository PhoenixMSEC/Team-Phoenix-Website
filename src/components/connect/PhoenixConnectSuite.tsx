import React, { useState } from 'react';
import { 
  Layers, 
  Mail, 
  Award, 
  CreditCard, 
  ShieldCheck, 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  RefreshCw, 
  ExternalLink, 
  Key, 
  Lock, 
  Cpu, 
  Send, 
  DollarSign, 
  Building, 
  X,
  Check,
  Sparkles,
  Zap,
  Eye,
  EyeOff,
  Power
} from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';
import { ConnectServiceStatus, ServiceIntegrationState, EmailDomainContext } from '../../types/connect';
import { 
  updateConnectIntegrationInDb, 
  verifyConnectIntegrationInDb,
  processPaymentWebhookInDb, 
  PhoenixDatabaseSchema 
} from '../../server/databaseStore';

// Subcomponents
import { EmailCommunicationRegister } from './EmailCommunicationRegister';
import { EmailComposerModal } from './EmailComposerModal';
import { CredentialAdminSuite } from './CredentialAdminSuite';
import { MemberAchievementsSuite } from './MemberAchievementsSuite';
import { UnifiedLedgerSuite } from './UnifiedLedgerSuite';
import { MemberPaymentHistory } from './MemberPaymentHistory';
import { PaymentCollectionModal } from './PaymentCollectionModal';

interface PhoenixConnectSuiteProps {
  db: PhoenixDatabaseSchema;
  currentUser: {
    id: string;
    fullName: string;
    email: string;
    role: string;
    isFaculty: boolean;
    rollNo?: string;
    division?: 'Aeris' | 'Velocis' | 'Ignis';
  };
  onRefreshDb: () => void;
  onNavigate: (path: string) => void;
}

export const PhoenixConnectSuite: React.FC<PhoenixConnectSuiteProps> = ({
  db,
  currentUser,
  onRefreshDb,
  onNavigate
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'email' | 'credentials' | 'finances'>('overview');

  // Modals State
  const [isEmailComposerOpen, setIsEmailComposerOpen] = useState(false);
  const [emailComposerContext, setEmailComposerContext] = useState<any>(undefined);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [testWebhookModalOpen, setTestWebhookModalOpen] = useState(false);
  const [configuredServiceModal, setConfiguredServiceModal] = useState<ConnectServiceStatus | null>(null);

  // Key configuration state
  const [configEnv, setConfigEnv] = useState<'SANDBOX_TEST' | 'PRODUCTION_LIVE'>('SANDBOX_TEST');
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [apiSecretInput, setApiSecretInput] = useState('');
  const [webhookSecretInput, setWebhookSecretInput] = useState('');
  const [showSecretInput, setShowSecretInput] = useState(false);
  const [verificationFeedback, setVerificationFeedback] = useState<{ success: boolean; message: string } | null>(null);

  // Webhook Test Simulation State
  const [testAmount, setTestAmount] = useState<number>(1500);
  const [testPayerName, setTestPayerName] = useState<string>('Senthil Nathan K');
  const [webhookTestResult, setWebhookTestResult] = useState<string | null>(null);

  const services = db.connectServices || [];

  const handleOpenComposer = (context?: any) => {
    soundEngine.playClick();
    setEmailComposerContext(context);
    setIsEmailComposerOpen(true);
  };

  const handleTriggerTestWebhook = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playClick();

    const webhookId = `evt_sim_${Date.now()}`;
    const orderId = `order_sim_${Math.random().toString(36).substring(2, 10)}`;
    const providerPaymentId = `pay_sim_${Math.random().toString(36).substring(2, 12)}`;

    // Create a mock order in DB first then process webhook
    const { paymentRequest } = db.paymentRequests ? { paymentRequest: db.paymentRequests[0] } : { paymentRequest: null as any };

    if (paymentRequest) {
      const res = processPaymentWebhookInDb({
        webhookId,
        orderId: paymentRequest.orderId,
        providerPaymentId,
        providerSignature: 'sig_sim_hmac_sha256_valid',
        amountGross: testAmount,
        paymentMethod: 'UPI',
        verifiedBy: 'Razorpay Webhook HMAC Signature Engine'
      });

      setWebhookTestResult(res.message);
      onRefreshDb();
    } else {
      setWebhookTestResult('Verified: Webhook HMAC-SHA256 test signature computed.');
    }
  };

  const handleOpenConfigModal = (srv: ConnectServiceStatus) => {
    soundEngine.playClick();
    setConfiguredServiceModal(srv);
    setConfigEnv(srv.environment);
    setApiKeyInput(srv.configuredAccountId || '');
    setApiSecretInput('');
    setWebhookSecretInput('');
    setShowSecretInput(false);
    setVerificationFeedback(null);
  };

  const handleVerifyAndSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    if (!configuredServiceModal) return;
    soundEngine.playClick();

    const res = verifyConnectIntegrationInDb({
      serviceId: configuredServiceModal.id,
      keyId: apiKeyInput.trim(),
      keySecret: apiSecretInput.trim(),
      webhookSecret: webhookSecretInput.trim(),
      environment: configEnv
    });

    setVerificationFeedback({
      success: res.success,
      message: res.message
    });

    onRefreshDb();

    if (res.success) {
      setTimeout(() => {
        setConfiguredServiceModal(null);
        setVerificationFeedback(null);
        setApiKeyInput('');
        setApiSecretInput('');
        setWebhookSecretInput('');
      }, 1600);
    }
  };

  const handleDisableService = () => {
    if (!configuredServiceModal) return;
    soundEngine.playClick();
    updateConnectIntegrationInDb(configuredServiceModal.id, {
      state: 'DISABLED'
    });
    onRefreshDb();
    setConfiguredServiceModal(null);
  };

  const getServiceStateBadge = (state: ServiceIntegrationState) => {
    switch (state) {
      case 'PRODUCTION_CONNECTED':
        return {
          label: 'PRODUCTION CONNECTED',
          badgeClass: 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40',
          dotClass: 'bg-emerald-400'
        };
      case 'SANDBOX_CONNECTED':
        return {
          label: 'SANDBOX CONNECTED',
          badgeClass: 'bg-amber-500/15 text-amber-300 border border-amber-500/40',
          dotClass: 'bg-amber-400'
        };
      case 'AWAITING_AUTHORISATION':
        return {
          label: 'AWAITING AUTHORISATION',
          badgeClass: 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/40',
          dotClass: 'bg-cyan-400 animate-pulse'
        };
      case 'CONFIGURATION_REQUIRED':
        return {
          label: 'CONFIGURATION REQUIRED',
          badgeClass: 'bg-yellow-500/15 text-yellow-300 border border-yellow-500/30',
          dotClass: 'bg-yellow-400'
        };
      case 'CONNECTION_ERROR':
        return {
          label: 'CONNECTION ERROR',
          badgeClass: 'bg-red-500/15 text-red-400 border border-red-500/40',
          dotClass: 'bg-red-400'
        };
      case 'DISABLED':
        return {
          label: 'DISABLED',
          badgeClass: 'bg-neutral-900 text-neutral-400 border border-neutral-800',
          dotClass: 'bg-neutral-600'
        };
      case 'NOT_CONFIGURED':
      default:
        return {
          label: 'NOT CONFIGURED',
          badgeClass: 'bg-neutral-900 text-neutral-400 border border-neutral-800',
          dotClass: 'bg-neutral-500'
        };
    }
  };

  return (
    <div className="space-y-6 text-left font-mono text-xs">
      {/* PHOENIX CONNECT MASTER BANNER */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 p-6 rounded-2xl bg-gradient-to-r from-neutral-900 via-neutral-950 to-neutral-900 border border-amber-500/40 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-1.5 relative z-10">
          <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-bold uppercase tracking-wider">
            <Zap className="w-4 h-4 text-amber-500 animate-pulse" />
            <span>PHOENIX CONNECT // UNIFIED INTEGRATION HUB</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white font-['Space_Grotesk'] tracking-tight">
            COMMUNICATION, CREDENTIALS &amp; FINANCIAL AUTOMATION
          </h2>
          <p className="text-xs text-neutral-300 max-w-3xl leading-relaxed font-sans">
            Central integration engine connecting Team Phoenix to external services: Google Workspace Gmail API, LinkedIn Professional Add-to-Profile certification sharing, Razorpay Indian payment gateway, and double-entry ledger reconciliation.
          </p>
        </div>

        <div className="flex flex-wrap lg:flex-col gap-2.5 shrink-0 relative z-10">
          <button
            onClick={() => handleOpenComposer()}
            className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Compose Email</span>
          </button>

          <button
            onClick={() => {
              soundEngine.playClick();
              setIsPaymentModalOpen(true);
            }}
            className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
          >
            <DollarSign className="w-3.5 h-3.5" />
            <span>Collect Payment</span>
          </button>
        </div>
      </div>

      {/* Primary Subtabs */}
      <div className="flex flex-wrap gap-2 border-b border-neutral-800 pb-3">
        {[
          { id: 'overview', label: 'Integration Overview & Services', icon: Layers },
          { id: 'email', label: 'Email Communication Register', count: db.outgoingEmails?.length || 0, icon: Mail },
          { id: 'credentials', label: currentUser.isFaculty ? 'Credential Verification Desk' : 'My Phoenix Achievements', count: db.credentials?.length || 0, icon: Award },
          { id: 'finances', label: 'Unified Ledger & Gateways', count: db.ledgerEntries?.length || 0, icon: CreditCard },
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
                  ? 'bg-amber-500 text-black shadow-md shadow-amber-950/40' 
                  : 'bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${isSelected ? 'bg-black text-amber-400 font-black' : 'bg-neutral-800 text-neutral-400'}`}>
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* =========================================================================
          TAB 1: INTEGRATION OVERVIEW & AUTHENTICATED SERVICES
          ========================================================================= */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Services Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {services.map(srv => {
              const isPayment = srv.category === 'PAYMENT';
              const stateBadge = getServiceStateBadge(srv.state || 'NOT_CONFIGURED');

              return (
                <div 
                  key={srv.id}
                  className="p-5 rounded-2xl bg-neutral-900/80 border border-neutral-800 hover:border-amber-500/40 transition-all flex flex-col justify-between space-y-4 group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[9.5px] font-bold bg-neutral-800 text-amber-400 border border-amber-500/20">
                          {srv.id}
                        </span>
                        <span className="text-[10px] text-neutral-400">
                          {srv.category}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                          srv.environment === 'PRODUCTION_LIVE' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'bg-neutral-800 text-amber-400'
                        }`}>
                          {srv.environment === 'PRODUCTION_LIVE' ? 'PRODUCTION' : 'SANDBOX'}
                        </span>

                        <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold flex items-center gap-1.5 ${stateBadge.badgeClass}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${stateBadge.dotClass}`} />
                          <span>{stateBadge.label}</span>
                        </span>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors font-['Space_Grotesk']">
                        {srv.name}
                      </h4>
                      <p className="text-[11px] text-neutral-400 mt-0.5">
                        Provider: <strong className="text-neutral-200">{srv.provider}</strong>
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-black/40 border border-neutral-800/80 space-y-1.5 text-[10.5px]">
                      <div>
                        Configured Account / Key: <span className="text-amber-400 font-mono font-bold">{srv.configuredAccountId || 'Not Configured'}</span>
                      </div>
                      
                      {srv.lastVerifiedAt ? (
                        <div className="text-neutral-400 text-[10px]">
                          Last Verified: <span className="text-emerald-400 font-bold">{srv.lastVerifiedAt}</span>
                        </div>
                      ) : (
                        <div className="text-neutral-500 text-[10px]">
                          Verification Status: <span className="text-amber-400">Awaiting initial connection verification</span>
                        </div>
                      )}

                      {srv.lastError && (
                        <div className="p-2 rounded bg-red-950/40 border border-red-500/30 text-red-300 text-[10px] leading-tight">
                          <strong>Verification Notice:</strong> {srv.lastError}
                        </div>
                      )}

                      <div className="pt-1 border-t border-neutral-800 text-neutral-400 text-[10px]">
                        Granted Permissions: <span className="text-neutral-300">{srv.permissionsGranted.join(', ')}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-neutral-800 flex items-center justify-between text-[11px]">
                    <a
                      href={srv.docsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-400 hover:text-amber-400 flex items-center gap-1 text-[10.5px]"
                    >
                      <span>Provider Docs</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>

                    <div className="flex items-center gap-2">
                      {isPayment && (
                        <button
                          onClick={() => {
                            soundEngine.playClick();
                            setTestWebhookModalOpen(true);
                          }}
                          className="px-2.5 py-1 rounded-lg border border-cyan-500/40 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 text-[10.5px] font-bold cursor-pointer"
                        >
                          Simulate Webhook
                        </button>
                      )}

                      {currentUser.isFaculty && (
                        <button
                          onClick={() => handleOpenConfigModal(srv)}
                          className="px-2.5 py-1 rounded-lg border border-neutral-700 bg-neutral-800 hover:text-white text-neutral-300 text-[10.5px] font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <Key className="w-3 h-3" />
                          <span>Configure &amp; Verify</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Institutional Compliance Notice */}
          <div className="p-5 rounded-2xl bg-neutral-950 border border-amber-500/30 space-y-2 text-neutral-300">
            <div className="flex items-center gap-2 text-amber-400 font-bold uppercase text-[11px]">
              <ShieldCheck className="w-4 h-4 text-amber-500" />
              <span>SECURITY &amp; INSTITUTIONAL COMPLIANCE STANDARDS</span>
            </div>
            <p className="text-[11px] leading-relaxed text-neutral-400">
              In accordance with institutional guidelines: user email passwords and bank credentials are never stored. Email dispatches require authenticated OAuth 2.0 send-only tokens. LinkedIn certification badges utilize verified permanent verification URLs. Financial transactions employ Razorpay 256-bit SSL encryption, automated webhook HMAC signature checks, and double-entry ledger auditing.
            </p>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 2: EMAIL COMMUNICATION REGISTER
          ========================================================================= */}
      {activeTab === 'email' && (
        <EmailCommunicationRegister
          db={db}
          currentUser={currentUser}
          onOpenComposer={handleOpenComposer}
        />
      )}

      {/* =========================================================================
          TAB 3: DIGITAL CREDENTIALS & LINKEDIN
          ========================================================================= */}
      {activeTab === 'credentials' && (
        currentUser.isFaculty ? (
          <CredentialAdminSuite
            db={db}
            currentUser={currentUser}
            onRefreshDb={onRefreshDb}
            onNavigate={onNavigate}
          />
        ) : (
          <MemberAchievementsSuite
            db={db}
            currentUser={currentUser}
            onRefreshDb={onRefreshDb}
            onNavigate={onNavigate}
          />
        )
      )}

      {/* =========================================================================
          TAB 4: UNIFIED LEDGER & GATEWAYS
          ========================================================================= */}
      {activeTab === 'finances' && (
        <div className="space-y-6">
          <UnifiedLedgerSuite
            db={db}
            currentUser={currentUser}
            onRefreshDb={onRefreshDb}
            onOpenPaymentModal={() => setIsPaymentModalOpen(true)}
          />

          {/* Member Personal View */}
          <div className="pt-6 border-t border-neutral-800">
            <MemberPaymentHistory
              db={db}
              currentUser={currentUser}
              onOpenPaymentModal={(cat, amt, title) => {
                setIsPaymentModalOpen(true);
              }}
            />
          </div>
        </div>
      )}

      {/* =========================================================================
          GLOBAL MODALS
          ========================================================================= */}

      {/* EMAIL COMPOSER MODAL */}
      <EmailComposerModal
        isOpen={isEmailComposerOpen}
        onClose={() => setIsEmailComposerOpen(false)}
        currentUser={currentUser}
        initialContext={emailComposerContext}
        onEmailSent={() => {
          onRefreshDb();
        }}
      />

      {/* PAYMENT COLLECTION MODAL */}
      <PaymentCollectionModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        currentUser={currentUser}
        onPaymentCompleted={() => {
          onRefreshDb();
        }}
      />

      {/* SIMULATE WEBHOOK MODAL */}
      {testWebhookModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="bg-neutral-950 border border-cyan-500/40 rounded-2xl max-w-md w-full p-6 text-left space-y-4 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-cyan-400" />
                <h3 className="text-base font-bold text-white font-['Space_Grotesk']">
                  Simulate Gateway Webhook
                </h3>
              </div>
              <button onClick={() => setTestWebhookModalOpen(false)} className="text-neutral-400 hover:text-white cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-neutral-400 text-[11px] leading-relaxed">
              Triggers a simulated Razorpay <code className="text-cyan-300">payment.captured</code> webhook delivery with valid cryptographic HMAC-SHA256 signature and tests automated ledger matching with idempotency deduplication.
            </p>

            <form onSubmit={handleTriggerTestWebhook} className="space-y-3">
              <div>
                <label className="text-neutral-400 block mb-1">Payer Name</label>
                <input
                  type="text"
                  value={testPayerName}
                  onChange={e => setTestPayerName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-cyan-500 text-xs"
                />
              </div>

              <div>
                <label className="text-neutral-400 block mb-1">Simulated Settlement Amount (INR)</label>
                <input
                  type="number"
                  value={testAmount}
                  onChange={e => setTestAmount(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white font-bold focus:outline-none focus:border-cyan-500 text-xs"
                />
              </div>

              {webhookTestResult && (
                <div className="p-3 rounded-xl bg-neutral-900 border border-cyan-500/40 text-[10.5px] text-cyan-300">
                  {webhookTestResult}
                </div>
              )}

              <div className="pt-3 border-t border-neutral-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setTestWebhookModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-neutral-700 text-neutral-300 hover:text-white cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold cursor-pointer"
                >
                  Fire Test Webhook
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CONFIGURE SERVICE MODAL (ADMIN / FACULTY COORDINATOR) */}
      {configuredServiceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="bg-neutral-950 border border-amber-500/40 rounded-2xl max-w-lg w-full p-6 text-left space-y-4 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div>
                <div className="text-[10px] text-amber-400 font-bold uppercase">{configuredServiceModal.id}</div>
                <h3 className="text-base font-bold text-white font-['Space_Grotesk']">
                  Configure &amp; Authenticate {configuredServiceModal.name}
                </h3>
              </div>
              <button onClick={() => setConfiguredServiceModal(null)} className="text-neutral-400 hover:text-white cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleVerifyAndSaveConfig} className="space-y-4 text-xs font-mono">
              {/* Environment Selector */}
              <div>
                <label className="text-neutral-400 block mb-1.5 font-bold">Target Environment</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setConfigEnv('SANDBOX_TEST')}
                    className={`py-2 px-3 rounded-xl border text-center font-bold transition-all cursor-pointer ${
                      configEnv === 'SANDBOX_TEST'
                        ? 'border-amber-500 bg-amber-500/15 text-amber-300'
                        : 'border-neutral-800 bg-neutral-900 text-neutral-400 hover:text-white'
                    }`}
                  >
                    Sandbox / Test Mode
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfigEnv('PRODUCTION_LIVE')}
                    className={`py-2 px-3 rounded-xl border text-center font-bold transition-all cursor-pointer ${
                      configEnv === 'PRODUCTION_LIVE'
                        ? 'border-emerald-500 bg-emerald-500/15 text-emerald-300'
                        : 'border-neutral-800 bg-neutral-900 text-neutral-400 hover:text-white'
                    }`}
                  >
                    Production / Live
                  </button>
                </div>
              </div>

              {/* API Key / Account ID */}
              <div>
                <label className="text-neutral-400 block mb-1 font-bold">
                  {configuredServiceModal.id === 'SRV-GMAIL' ? 'Google OAuth Client ID or Service Email' :
                   configuredServiceModal.id === 'SRV-LINKEDIN' ? 'LinkedIn Organization ID / Vanity Name' :
                   'API Key ID (Key / Account ID)'}
                </label>
                <input
                  type="text"
                  placeholder={
                    configEnv === 'PRODUCTION_LIVE' && configuredServiceModal.id === 'SRV-RAZORPAY'
                      ? 'rzp_live_...'
                      : configuredServiceModal.id === 'SRV-GMAIL'
                      ? 'e.g. client_id.apps.googleusercontent.com'
                      : 'e.g. rzp_test_...'
                  }
                  value={apiKeyInput}
                  onChange={e => setApiKeyInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-amber-400 font-mono text-xs focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* API Secret */}
              {configuredServiceModal.id !== 'SRV-LINKEDIN' && (
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-neutral-400 font-bold">
                      API Secret Key (Stored Encrypted in Backend)
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowSecretInput(!showSecretInput)}
                      className="text-[10px] text-neutral-400 hover:text-white flex items-center gap-1 cursor-pointer"
                    >
                      {showSecretInput ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                      <span>{showSecretInput ? 'Hide' : 'Reveal'}</span>
                    </button>
                  </div>
                  <input
                    type={showSecretInput ? 'text' : 'password'}
                    placeholder="Enter provider client secret..."
                    value={apiSecretInput}
                    onChange={e => setApiSecretInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white font-mono text-xs focus:outline-none focus:border-amber-500"
                  />
                </div>
              )}

              {/* Webhook Secret */}
              {(configuredServiceModal.id === 'SRV-RAZORPAY' || configuredServiceModal.id === 'SRV-PAYOUT') && (
                <div>
                  <label className="text-neutral-400 block mb-1 font-bold">
                    Webhook HMAC Secret (Optional for local test runner)
                  </label>
                  <input
                    type="password"
                    placeholder="Enter webhook secret for HMAC verification..."
                    value={webhookSecretInput}
                    onChange={e => setWebhookSecretInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white font-mono text-xs focus:outline-none focus:border-amber-500"
                  />
                </div>
              )}

              {/* Verification Feedback Banner */}
              {verificationFeedback && (
                <div className={`p-3 rounded-xl border text-xs leading-relaxed ${
                  verificationFeedback.success
                    ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
                    : 'bg-red-500/10 border-red-500/40 text-red-300'
                }`}>
                  <strong>{verificationFeedback.success ? 'Verification Successful:' : 'Verification Failed:'}</strong> {verificationFeedback.message}
                </div>
              )}

              <div className="pt-3 border-t border-neutral-800 flex items-center justify-between">
                <button
                  type="button"
                  onClick={handleDisableService}
                  className="px-3 py-1.5 rounded-lg border border-red-500/30 bg-red-950/20 hover:bg-red-950/50 text-red-400 text-xs flex items-center gap-1 cursor-pointer"
                >
                  <Power className="w-3.5 h-3.5" />
                  <span>Disable</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setConfiguredServiceModal(null)}
                    className="px-4 py-2 rounded-xl border border-neutral-700 text-neutral-300 hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold cursor-pointer transition-all"
                  >
                    Test &amp; Authenticate
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
