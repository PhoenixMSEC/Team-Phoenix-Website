import React, { useState } from 'react';
import { 
  CreditCard, 
  CheckCircle2, 
  Clock, 
  Printer, 
  Download, 
  DollarSign, 
  FileText, 
  ShieldCheck, 
  ArrowUpRight, 
  X,
  ExternalLink
} from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';
import { PaymentRequest } from '../../types/connect';
import { PhoenixDatabaseSchema } from '../../server/databaseStore';

interface MemberPaymentHistoryProps {
  db: PhoenixDatabaseSchema;
  currentUser: {
    id: string;
    fullName: string;
    email: string;
    rollNo?: string;
  };
  onOpenPaymentModal: (category?: any, amount?: number, title?: string) => void;
}

export const MemberPaymentHistory: React.FC<MemberPaymentHistoryProps> = ({
  db,
  currentUser,
  onOpenPaymentModal
}) => {
  const [selectedReceipt, setSelectedReceipt] = useState<PaymentRequest | null>(null);

  // Filter payments for this user
  const userPayments = (db.paymentRequests || []).filter(p => 
    p.userId === currentUser.id ||
    p.payerEmail.toLowerCase() === currentUser.email.toLowerCase()
  );

  const handlePrintReceipt = () => {
    soundEngine.playClick();
    window.print();
  };

  return (
    <div className="space-y-6 text-left font-mono text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-neutral-900 via-neutral-950 to-neutral-900 border border-amber-500/30 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-bold uppercase tracking-wider">
            <CreditCard className="w-4 h-4 text-amber-500" />
            <span>FINANCIAL OBLIGATIONS &bull; MEMBER PAYMENT LEDGER</span>
          </div>
          <h3 className="text-xl md:text-2xl font-black text-white font-['Space_Grotesk'] tracking-tight">
            MY FINANCIAL CONTRIBUTIONS &amp; RECEIPTS
          </h3>
          <p className="text-xs text-neutral-400 max-w-2xl leading-relaxed">
            Traceable personal payment history for annual membership dues, competition travel pools, and workshop registrations.
          </p>
        </div>

        <button
          onClick={() => {
            soundEngine.playClick();
            onOpenPaymentModal();
          }}
          className="px-4 py-2 rounded-xl text-xs font-mono font-bold bg-amber-500 hover:bg-amber-400 text-black transition-all flex items-center gap-1.5 cursor-pointer shadow-lg shadow-amber-950/40 shrink-0 self-start sm:self-auto"
        >
          <DollarSign className="w-3.5 h-3.5" />
          <span>Make Payment / Clear Dues</span>
        </button>
      </div>

      {/* Payment History List */}
      <div className="space-y-3">
        {userPayments.length === 0 ? (
          <div className="py-12 text-center text-neutral-500 font-mono text-xs border border-dashed border-neutral-800 rounded-2xl">
            No personal payment records found. If you have upcoming membership or workshop obligations, click 'Make Payment' above.
          </div>
        ) : (
          userPayments.map(pay => (
            <div
              key={pay.id}
              className="p-5 rounded-2xl bg-neutral-900/80 border border-neutral-800 hover:border-amber-500/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
            >
              <div className="space-y-1.5 flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-neutral-800 text-amber-400 border border-amber-500/20">
                    {pay.id}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[9.5px] font-bold bg-neutral-800 text-neutral-300">
                    {pay.category.replace(/_/g, ' ')}
                  </span>
                  <span className="text-[10px] text-neutral-500">
                    Created: {pay.createdAt}
                  </span>
                </div>

                <h4 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors font-['Space_Grotesk'] leading-snug">
                  {pay.projectOrEvent}
                </h4>

                <div className="flex flex-wrap items-center gap-3 text-[11px] text-neutral-400">
                  <div>
                    Channel: <strong className="text-cyan-400">{pay.paymentMethod}</strong>
                  </div>
                  {pay.providerPaymentId && (
                    <div>
                      Ref: <strong className="text-neutral-300 font-mono">{pay.providerPaymentId}</strong>
                    </div>
                  )}
                  {pay.paidAt && (
                    <div>
                      Paid on: <strong className="text-emerald-400">{pay.paidAt}</strong>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col sm:items-end gap-2 shrink-0">
                <div className="text-right">
                  <div className="text-lg font-black text-white font-['Space_Grotesk']">
                    ₹{pay.amountGross.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[10px] text-neutral-500">
                    Fee: ₹{pay.gatewayFee} &bull; Net: ₹{pay.amountNet.toLocaleString('en-IN')}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 ${
                    pay.status === 'PAID_CONFIRMED' || pay.status === 'RECONCILED_MANUAL'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  }`}>
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{pay.status === 'PAID_CONFIRMED' ? 'SETTLED' : pay.status}</span>
                  </span>

                  {(pay.status === 'PAID_CONFIRMED' || pay.status === 'RECONCILED_MANUAL') && (
                    <button
                      onClick={() => {
                        soundEngine.playClick();
                        setSelectedReceipt(pay);
                      }}
                      className="px-2.5 py-1 rounded-lg border border-neutral-700 bg-neutral-800 hover:text-white text-neutral-300 text-[10.5px] font-bold flex items-center gap-1"
                    >
                      <Printer className="w-3 h-3 text-amber-400" />
                      <span>Receipt</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Official Receipt Modal */}
      {selectedReceipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="bg-neutral-950 border border-amber-500/40 rounded-2xl max-w-lg w-full p-6 text-left space-y-4 shadow-2xl relative font-mono text-xs">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-amber-500" />
                <h3 className="text-base font-bold text-white font-['Space_Grotesk']">
                  Official Institutional Receipt
                </h3>
              </div>
              <button onClick={() => setSelectedReceipt(null)} className="text-neutral-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Printable Receipt Body */}
            <div className="p-5 rounded-xl bg-black border border-neutral-800 space-y-3">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
                <div>
                  <div className="font-black text-sm text-white font-['Space_Grotesk']">TEAM PHOENIX &bull; SAEINDIA</div>
                  <div className="text-[9px] text-neutral-400">Mepco Schlenk Engineering College (Autonomous), Sivakasi</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-amber-400 font-bold">{selectedReceipt.receiptNumber}</div>
                  <div className="text-[9px] text-neutral-500">{selectedReceipt.paidAt || selectedReceipt.createdAt}</div>
                </div>
              </div>

              <div className="space-y-1 text-[11px] text-neutral-300">
                <div>Received With Thanks From: <strong className="text-white">{selectedReceipt.payerName}</strong></div>
                <div>Institutional Email: <span className="text-amber-400">{selectedReceipt.payerEmail}</span></div>
                <div>On Account Of: <strong className="text-neutral-200">{selectedReceipt.projectOrEvent}</strong></div>
                <div>Payment Method: <span className="text-cyan-400 font-bold">{selectedReceipt.paymentMethod}</span></div>
                <div>Provider Transaction Ref / UTR: <span className="text-neutral-400 font-mono text-[10px]">{selectedReceipt.providerPaymentId}</span></div>
              </div>

              <div className="pt-2 border-t border-neutral-800 flex items-center justify-between text-xs font-bold text-white">
                <span>Total Amount Paid:</span>
                <span className="text-emerald-400 font-black text-sm">₹{selectedReceipt.amountGross.toLocaleString('en-IN')}</span>
              </div>

              <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between text-[9px] text-neutral-500">
                <span>Verified via Razorpay Gateway</span>
                <span>Dr. J. Thanikachalam (Faculty Coordinator)</span>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between">
              <button
                type="button"
                onClick={handlePrintReceipt}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Receipt</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedReceipt(null)}
                className="px-4 py-2 rounded-xl border border-neutral-700 text-neutral-300 hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
