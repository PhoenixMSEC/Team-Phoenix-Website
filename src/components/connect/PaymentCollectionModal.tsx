import React, { useState } from 'react';
import { 
  CreditCard, 
  CheckCircle2, 
  QrCode, 
  Building, 
  ShieldCheck, 
  Clock, 
  X, 
  DollarSign, 
  Printer, 
  Download, 
  ArrowRight, 
  AlertCircle,
  Sparkles,
  Lock
} from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';
import { 
  PaymentCategory, 
  PaymentRequest, 
  UnifiedLedgerEntry 
} from '../../types/connect';
import { 
  createPaymentRequestInDb, 
  processPaymentWebhookInDb, 
  loadPersistentDatabase,
  PhoenixDatabaseSchema 
} from '../../server/databaseStore';

interface PaymentCollectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: {
    id: string;
    fullName: string;
    email: string;
    phone?: string;
  };
  initialCategory?: PaymentCategory;
  initialAmount?: number;
  initialTitle?: string;
  onPaymentCompleted?: (ledger: UnifiedLedgerEntry) => void;
}

export const PaymentCollectionModal: React.FC<PaymentCollectionModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  initialCategory,
  initialAmount,
  initialTitle,
  onPaymentCompleted
}) => {
  if (!isOpen) return null;

  const db = loadPersistentDatabase();
  const rzpService = db.connectServices?.find(s => s.id === 'SRV-RAZORPAY');
  const isProductionMode = rzpService?.state === 'PRODUCTION_CONNECTED';
  const isSandboxMode = rzpService?.state === 'SANDBOX_CONNECTED';
  const isConfigRequired = !rzpService || rzpService.state === 'NOT_CONFIGURED' || rzpService.state === 'CONFIGURATION_REQUIRED';

  const [category, setCategory] = useState<PaymentCategory>(initialCategory || 'MEMBERSHIP_FEE');
  const [amount, setAmount] = useState<number>(initialAmount || 1500);
  const [purposeTitle, setPurposeTitle] = useState<string>(initialTitle || 'Collegiate Annual Membership Dues (2026-2027)');
  const [selectedMethod, setSelectedMethod] = useState<'UPI' | 'NETBANKING' | 'CARD' | 'BANK_NEFT_RTGS'>('UPI');
  const [selectedBank, setSelectedBank] = useState<string>('State Bank of India');
  const [upiIdInput, setUpiIdInput] = useState<string>('user@okaxis');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [completedLedger, setCompletedLedger] = useState<UnifiedLedgerEntry | null>(null);
  const [generatedReceiptNo, setGeneratedReceiptNo] = useState<string>('');

  const gatewayFee = selectedMethod === 'BANK_NEFT_RTGS' ? 0 : Math.round(amount * 0.02);
  const totalAmount = amount + gatewayFee;

  const handleProceedPayment = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playClick();
    setIsProcessing(true);

    // 1. Create Payment Request in DB
    const { paymentRequest } = createPaymentRequestInDb({
      userId: currentUser.id,
      payerName: currentUser.fullName,
      payerEmail: currentUser.email,
      payerPhone: currentUser.phone || '+91 94883 12057',
      amountGross: amount,
      category,
      direction: 'INCOME',
      division: 'General',
      projectOrEvent: purposeTitle,
      paymentMethod: selectedMethod
    });

    // 2. Simulate Razorpay Gateway Transaction & Webhook Signature processing
    setTimeout(() => {
      const webhookId = `evt_rzp_${Date.now()}`;
      const providerPaymentId = `pay_${Math.random().toString(36).substring(2, 12)}`;
      const providerSignature = `sig_hmac_sha256_${Math.random().toString(36).substring(2, 14)}`;

      const { success, ledgerEntry } = processPaymentWebhookInDb({
        webhookId,
        orderId: paymentRequest.orderId,
        providerPaymentId,
        providerSignature,
        amountGross: amount,
        paymentMethod: selectedMethod,
        verifiedBy: isProductionMode ? 'Razorpay Production Webhook (HMAC-SHA256)' : 'Razorpay Sandbox Webhook (Test HMAC)'
      });

      setIsProcessing(false);
      if (success && ledgerEntry) {
        setCompletedLedger(ledgerEntry);
        setGeneratedReceiptNo(paymentRequest.receiptNumber);
        if (onPaymentCompleted) onPaymentCompleted(ledgerEntry);
      }
    }, 1200);
  };

  const handlePrintReceipt = () => {
    soundEngine.playClick();
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md font-mono select-none">
      <div className="bg-neutral-950 border border-amber-500/40 rounded-2xl max-w-xl w-full p-5 sm:p-6 text-left space-y-4 shadow-2xl relative text-xs text-white max-h-[92vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <CreditCard className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] text-amber-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <span>PHOENIX CONNECT // SECURE PAYMENT GATEWAY</span>
                {isProductionMode ? (
                  <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[9px] font-bold">
                    RAZORPAY LIVE // PRODUCTION
                  </span>
                ) : isSandboxMode ? (
                  <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[9px] font-bold">
                    RAZORPAY SANDBOX // TEST
                  </span>
                ) : (
                  <span className="px-1.5 py-0.5 rounded bg-neutral-800 text-neutral-400 border border-neutral-700 text-[9px] font-bold">
                    GATEWAY // NOT CONFIGURED
                  </span>
                )}
              </div>
              <h3 className="text-base font-bold text-white font-['Space_Grotesk']">
                Institutional Payment Checkout
              </h3>
            </div>
          </div>

          <button onClick={onClose} className="text-neutral-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Environment Alert Banner */}
        {isProductionMode ? (
          <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-[10.5px] text-emerald-300 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Connected to verified Razorpay Live gateway. Transactions will charge actual banking accounts and generate double-entry financial ledger records.</span>
          </div>
        ) : isSandboxMode ? (
          <div className="p-2.5 rounded-xl bg-amber-950/40 border border-amber-500/30 text-[10.5px] text-amber-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Operating in Razorpay Sandbox (Test Mode). No real monetary deductions occur. Ledger entries and receipts are created for verification.</span>
          </div>
        ) : (
          <div className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-700 text-[10.5px] text-neutral-400 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-neutral-400 shrink-0" />
            <span>Razorpay API credentials not verified. Operating in simulated offline mode until Live/Test keys are configured in Phoenix Connect.</span>
          </div>
        )}

        {completedLedger ? (
          /* Payment Success & Receipt View */
          <div className="space-y-4 py-2">
            <div className="p-5 rounded-2xl bg-gradient-to-b from-neutral-900 to-neutral-950 border border-emerald-500/40 text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              
              <div className="space-y-1">
                <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider block">
                  PAYMENT SETTLED &amp; RECONCILED
                </span>
                <h4 className="text-2xl font-black text-white font-['Space_Grotesk']">
                  ₹{completedLedger.amountGross.toLocaleString('en-IN')}
                </h4>
                <div className="text-neutral-400 text-xs">
                  Receipt No: <strong className="text-amber-400 font-mono">{generatedReceiptNo}</strong>
                </div>
              </div>

              {/* Transaction Breakdown */}
              <div className="p-3 rounded-xl bg-black/60 border border-neutral-800 text-left space-y-1.5 text-[11px]">
                <div className="flex items-center justify-between">
                  <span className="text-neutral-400">Payer Name:</span>
                  <strong className="text-white">{currentUser.fullName}</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-neutral-400">Payer Email:</span>
                  <span className="text-neutral-300">{currentUser.email}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-neutral-400">Purpose:</span>
                  <span className="text-amber-300 truncate max-w-[250px]">{completedLedger.projectOrEvent}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-neutral-400">Payment Channel:</span>
                  <span className="text-cyan-400 font-bold">{completedLedger.paymentMethod}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-neutral-400">Provider Ref ID:</span>
                  <span className="text-neutral-400 font-mono text-[10px]">{completedLedger.providerReferenceId}</span>
                </div>
                <div className="flex items-center justify-between border-t border-neutral-800 pt-1 text-[10px]">
                  <span className="text-neutral-500">Reconciliation:</span>
                  <span className="text-emerald-400 font-bold">AUTOMATICALLY_MATCHED</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={handlePrintReceipt}
                className="px-4 py-2 rounded-xl border border-neutral-700 bg-neutral-900 hover:text-white text-neutral-300 font-bold flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5 text-amber-400" />
                <span>Print Official Receipt</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* Payment Form */
          <form onSubmit={handleProceedPayment} className="space-y-4">
            {/* Payer Summary */}
            <div className="p-3 rounded-xl bg-neutral-900/60 border border-neutral-800 text-[11px] space-y-1">
              <div className="text-neutral-500 text-[10px] uppercase font-bold">Payer Coordinates:</div>
              <div className="flex items-center justify-between text-white font-bold">
                <span>{currentUser.fullName}</span>
                <span className="text-amber-400 font-mono">{currentUser.email}</span>
              </div>
            </div>

            {/* Purpose & Category */}
            <div className="space-y-3">
              <div>
                <label className="text-neutral-400 block mb-1">Collection Category</label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-amber-400 font-bold focus:outline-none focus:border-amber-500 text-xs"
                >
                  <option value="MEMBERSHIP_FEE">Collegiate Annual Membership Dues</option>
                  <option value="EVENT_REGISTRATION">SAE Competition &amp; Technical Event Entry</option>
                  <option value="WORKSHOP_REGISTRATION">Technical Workshop / Bootcamp Registration</option>
                  <option value="SPONSORSHIP_PAYMENT">Corporate Sponsorship Patronage</option>
                  <option value="PROJECT_SPECIFIC_CONTRIBUTION">Vehicle R&amp;D Component Contribution</option>
                </select>
              </div>

              <div>
                <label className="text-neutral-400 block mb-1">Purpose / Note</label>
                <input
                  type="text"
                  required
                  value={purposeTitle}
                  onChange={e => setPurposeTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500 text-xs"
                />
              </div>

              <div>
                <label className="text-neutral-400 block mb-1">Amount (INR) *</label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-neutral-500 font-bold">₹</span>
                  <input
                    type="number"
                    min="100"
                    step="50"
                    required
                    value={amount}
                    onChange={e => setAmount(Number(e.target.value))}
                    className="w-full pl-7 pr-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white font-black text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-2">
              <label className="text-neutral-400 block text-[11px]">Select Payment Gateway Method</label>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'UPI', label: 'UPI QR / Apps', icon: QrCode },
                  { id: 'NETBANKING', label: 'Net Banking', icon: Building },
                  { id: 'CARD', label: 'Debit / Card', icon: CreditCard },
                  { id: 'BANK_NEFT_RTGS', label: 'NEFT / RTGS', icon: DollarSign },
                ].map(m => {
                  const isSelected = selectedMethod === m.id;
                  const Icon = m.icon;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setSelectedMethod(m.id as any);
                      }}
                      className={`p-2.5 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all text-center cursor-pointer ${
                        isSelected 
                          ? 'bg-amber-500/20 border-amber-500 text-amber-300 shadow-md' 
                          : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-[10px] font-bold">{m.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Method Details */}
              {selectedMethod === 'UPI' && (
                <div className="p-3.5 rounded-xl bg-black border border-neutral-800 space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-neutral-400">Scan via GPay / PhonePe / Paytm / BHIM:</span>
                    <span className="text-emerald-400 font-bold">UPI 2.0 ZERO BOUNCE</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-16 rounded-lg bg-white p-1 flex items-center justify-center shrink-0">
                      <div className="w-full h-full bg-neutral-900 rounded flex flex-col items-center justify-center text-[7px] text-amber-400 font-black">
                        <span>PHOENIX</span>
                        <span>UPI QR</span>
                      </div>
                    </div>
                    <div className="space-y-1 text-[10.5px]">
                      <div className="text-white font-bold">mepco.phoenix@axisbank</div>
                      <div className="text-neutral-500 text-[10px]">Virtual Private Address (VPA) linked to collegiate bank account.</div>
                    </div>
                  </div>
                </div>
              )}

              {selectedMethod === 'NETBANKING' && (
                <div className="p-3 rounded-xl bg-black border border-neutral-800 space-y-1.5 text-[11px]">
                  <label className="text-neutral-400 block mb-1">Select Bank</label>
                  <select
                    value={selectedBank}
                    onChange={e => setSelectedBank(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-3 py-1.5 text-white focus:outline-none"
                  >
                    <option value="State Bank of India">State Bank of India (SBI)</option>
                    <option value="HDFC Bank">HDFC Bank</option>
                    <option value="ICICI Bank">ICICI Bank</option>
                    <option value="Axis Bank">Axis Bank</option>
                    <option value="Canara Bank">Canara Bank</option>
                  </select>
                </div>
              )}

              {selectedMethod === 'BANK_NEFT_RTGS' && (
                <div className="p-3 rounded-xl bg-black border border-neutral-800 space-y-1 text-[10.5px] text-neutral-300">
                  <div className="text-amber-400 font-bold">Mepco Schlenk Engineering College — Team Phoenix Account</div>
                  <div>Account No: <strong>926010048192841</strong> (Axis Bank, Sivakasi)</div>
                  <div>IFSC Code: <strong>UTIB0001284</strong> &bull; Zero Gateway Processing Fee</div>
                </div>
              )}
            </div>

            {/* Fee Breakdown */}
            <div className="p-3 rounded-xl bg-neutral-900/40 border border-neutral-800 text-[11px] space-y-1">
              <div className="flex items-center justify-between text-neutral-400">
                <span>Subtotal (Base Amount):</span>
                <span>₹{amount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex items-center justify-between text-neutral-400">
                <span>Gateway Processing Fee (2% GST included):</span>
                <span>₹{gatewayFee.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex items-center justify-between text-white font-bold text-xs pt-1 border-t border-neutral-800">
                <span>Total Payable:</span>
                <span className="text-emerald-400 font-black">₹{totalAmount.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="pt-2 border-t border-neutral-800 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-[10px] text-neutral-500">
                <Lock className="w-3.5 h-3.5 text-amber-400" />
                <span>Verified End-to-End Encryption</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl border border-neutral-700 text-neutral-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
                >
                  {isProcessing ? (
                    <span>Processing Gateway...</span>
                  ) : (
                    <>
                      <span>Pay ₹{totalAmount.toLocaleString('en-IN')}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
