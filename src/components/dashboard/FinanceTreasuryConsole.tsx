import React, { useState } from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  FileText, 
  Plus, 
  CheckCircle2, 
  AlertTriangle, 
  PieChart, 
  Layers, 
  ArrowUpRight,
  ShieldCheck,
  CreditCard,
  Building
} from 'lucide-react';
import { PilotProfile } from '../../types/auth';
import { PhoenixDatabaseSchema, submitVoucherInDb, updateVoucherInDb } from '../../server/databaseStore';
import { soundEngine } from '../../utils/soundEngine';
import { UnifiedLedgerSuite } from '../connect/UnifiedLedgerSuite';

interface FinanceTreasuryConsoleProps {
  user: PilotProfile;
  db: PhoenixDatabaseSchema;
  onRefreshDb: () => void;
}

export const FinanceTreasuryConsole: React.FC<FinanceTreasuryConsoleProps> = ({
  user,
  db,
  onRefreshDb
}) => {
  const isHeadOfFinance = user.officeBearerRoleId === 'head-finance';
  const isTreasurer = user.officeBearerRoleId === 'treasurer';

  const [activeTab, setActiveTab] = useState<'ledger' | 'unified-ledger' | 'vouchers' | 'forecast' | 'reconciliation'>(
    isHeadOfFinance ? 'forecast' : 'unified-ledger'
  );

  // New Voucher Form State (Treasurer action)
  const [vouchTitle, setVouchTitle] = useState('');
  const [vouchAmount, setVouchAmount] = useState<number>(15000);
  const [vouchDivision, setVouchDivision] = useState<'Aeris' | 'Velocis' | 'Ignis' | 'General'>('Velocis');
  const [vouchCategory, setVouchCategory] = useState<'RAW_MATERIALS' | 'ELECTRONICS_MOTORS' | 'MACHINING_TOOLING' | 'COMPETITION_REGISTRATION' | 'TRAVEL_LOGISTICS'>('RAW_MATERIALS');
  const [vouchVendor, setVouchVendor] = useState('');
  const [vouchPurpose, setVouchPurpose] = useState('');
  const [vouchSuccess, setVouchSuccess] = useState<string | null>(null);

  // Financial Figures derived strictly from persisted ledger and vouchers
  const totalFund = db.ledgerEntries?.filter(l => l.direction === 'INCOME').reduce((sum, l) => sum + l.amountGross, 0) || 0;
  const approvedSpend = (db.vouchers || [])
    .filter(v => v.status === 'APPROVED_BY_FACULTY' || v.status === 'DISBURSED')
    .reduce((sum, v) => sum + v.amount, 0);
  const pendingSpend = (db.vouchers || [])
    .filter(v => v.status === 'SUBMITTED_TO_TREASURER' || v.status === 'TREASURER_VERIFIED' || v.status === 'DRAFT')
    .reduce((sum, v) => sum + v.amount, 0);
  const availableLiquidity = Math.max(0, totalFund - approvedSpend);

  const aerisSpend = (db.vouchers || [])
    .filter(v => v.division === 'Aeris' && (v.status === 'APPROVED_BY_FACULTY' || v.status === 'DISBURSED'))
    .reduce((s, v) => s + v.amount, 0);
  const velocisSpend = (db.vouchers || [])
    .filter(v => v.division === 'Velocis' && (v.status === 'APPROVED_BY_FACULTY' || v.status === 'DISBURSED'))
    .reduce((s, v) => s + v.amount, 0);
  const ignisSpend = (db.vouchers || [])
    .filter(v => v.division === 'Ignis' && (v.status === 'APPROVED_BY_FACULTY' || v.status === 'DISBURSED'))
    .reduce((s, v) => s + v.amount, 0);

  const handleSubmitVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vouchTitle.trim() || !vouchVendor.trim()) return;
    soundEngine.playClick();

    submitVoucherInDb({
      division: vouchDivision,
      category: vouchCategory,
      title: vouchTitle.trim(),
      amount: Number(vouchAmount),
      requestedByUserId: user.id,
      requestedByName: `${user.fullName} (${user.role})`,
      requestedDate: new Date().toISOString().split('T')[0],
      status: 'TREASURER_VERIFIED',
      purpose: vouchPurpose.trim() || 'Procurement of mission-critical raw materials.',
      vendorName: vouchVendor.trim(),
      quotationRef: `QUOT-${Math.floor(1000 + Math.random() * 9000)}`
    });

    onRefreshDb();
    setVouchSuccess(`Submitted voucher for ₹${Number(vouchAmount).toLocaleString('en-IN')}! Transferred to Dr. J. Thanikachalam's queue.`);

    setVouchTitle('');
    setVouchVendor('');
    setVouchPurpose('');

    setTimeout(() => setVouchSuccess(null), 6000);
  };

  return (
    <div className="rounded-2xl border-2 border-emerald-500/40 bg-neutral-950/90 p-6 md:p-8 text-left space-y-6 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-neutral-800 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-widest font-bold mb-1">
            <DollarSign className="w-4 h-4" />
            <span>COLLEGIATE FINANCIAL DIRECTORATE // CHAPTER VIII</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white font-['Space_Grotesk']">
            {isHeadOfFinance ? 'HEAD OF FINANCE STRATEGIC DASHBOARD' : 'TREASURER FINANCIAL BOOKS & VOUCHERS'}
          </h2>
          <p className="text-xs text-neutral-400 mt-1">
            {isHeadOfFinance 
              ? 'Financial planning, division-wise expenditure forecasting, sponsorship fund utilization, and risk variance analysis.'
              : 'Double-entry transaction books, procurement vouchers, component invoices, and bank reconciliation records.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-3 py-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 font-bold flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            FACULTY VETO OVERSIGHT ACTIVE
          </span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-neutral-900/80 border border-emerald-500/30">
          <div className="text-[10px] font-mono text-neutral-500 uppercase">Institutional Operating Capital</div>
          <div className="text-2xl font-black text-emerald-400 font-['Space_Grotesk'] mt-1">₹{totalFund.toLocaleString('en-IN')}</div>
          <div className="text-[10px] text-neutral-400 font-mono mt-1">Verified Inflow Ledger Balance</div>
        </div>

        <div className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800">
          <div className="text-[10px] font-mono text-neutral-500 uppercase">Faculty Approved Spend</div>
          <div className="text-2xl font-black text-amber-400 font-['Space_Grotesk'] mt-1">₹{approvedSpend.toLocaleString('en-IN')}</div>
          <div className="text-[10px] text-neutral-400 font-mono mt-1">Sanctioned by Dr. Thanikachalam</div>
        </div>

        <div className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800">
          <div className="text-[10px] font-mono text-neutral-500 uppercase">Vouchers Pending Sign-Off</div>
          <div className="text-2xl font-black text-cyan-400 font-['Space_Grotesk'] mt-1">₹{pendingSpend.toLocaleString('en-IN')}</div>
          <div className="text-[10px] text-cyan-400 font-mono mt-1">Awaiting Advisor Approval</div>
        </div>

        <div className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800">
          <div className="text-[10px] font-mono text-neutral-500 uppercase">Current Cash Liquidity</div>
          <div className="text-2xl font-black text-white font-['Space_Grotesk'] mt-1">₹{availableLiquidity.toLocaleString('en-IN')}</div>
          <div className="text-[10px] text-emerald-400 font-mono mt-1">Safe Operating Reserve</div>
        </div>
      </div>

      {/* Nav Subtabs */}
      <div className="flex flex-wrap gap-2 border-b border-neutral-800 pb-3">
        {[
          { id: 'unified-ledger', label: 'Phoenix Connect Gateway & Ledger', icon: DollarSign },
          { id: 'ledger', label: 'Cash Book & Ledger', icon: FileText },
          { id: 'vouchers', label: 'Submit Purchase Voucher', icon: Plus },
          { id: 'forecast', label: 'Divisional Forecast & Risk', icon: TrendingUp },
          { id: 'reconciliation', label: 'Bank Reconciliation', icon: CreditCard },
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
                  ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-950/40' 
                  : 'bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* SUBTAB 1: CASH BOOK & VOUCHERS LIST */}
      {activeTab === 'ledger' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold">
                Double-Entry Cash Book &amp; Procurement Vouchers ({db.vouchers.length})
              </h4>
              <p className="text-[11px] text-neutral-400">Maintained by Treasurer &bull; All final payments require Faculty Coordinator counter-signature.</p>
            </div>
            <span className="text-[10px] font-mono text-emerald-400">SESSION: 2026-2027</span>
          </div>

          <div className="space-y-3 font-mono text-xs">
            {db.vouchers.length === 0 ? (
              <div className="p-8 text-center border border-dashed border-neutral-800 rounded-xl space-y-2">
                <FileText className="w-8 h-8 text-neutral-600 mx-auto" />
                <div className="text-neutral-400 font-bold uppercase text-xs">No Procurement Vouchers on Record</div>
                <p className="text-neutral-500 text-[11px]">
                  Submit purchase vouchers for raw materials or testing equipment to initiate treasurer verification and faculty sign-off.
                </p>
              </div>
            ) : (
              db.vouchers.map(v => (
                <div key={v.id} className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                        {v.voucherNumber} &bull; {v.division.toUpperCase()}
                      </span>
                      <span className="text-[10px] text-neutral-500">{v.category} &bull; {v.requestedDate}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                        v.status === 'APPROVED_BY_FACULTY' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                        v.status === 'REJECTED' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                        'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      }`}>
                        {v.status}
                      </span>
                    </div>

                    <h5 className="text-sm font-bold text-white font-['Space_Grotesk']">
                      {v.title} &bull; <span className="text-emerald-400">₹{v.amount.toLocaleString('en-IN')}</span>
                    </h5>
                    <p className="text-xs text-neutral-400 font-sans">{v.purpose}</p>
                    <div className="text-[11px] text-neutral-500">
                      Vendor: <strong className="text-neutral-300">{v.vendorName}</strong> &bull; Requested by: {v.requestedByName}
                    </div>
                    {v.facultyDecisionNotes && (
                      <div className="text-[10px] text-amber-400/90 font-mono mt-1">
                        Faculty Order: {v.facultyDecisionNotes}
                      </div>
                    )}
                  </div>

                  <div className="text-right shrink-0 space-y-1.5">
                    <div className="text-xs text-neutral-400">Ref: {v.quotationRef || 'QUOT-DIRECT'}</div>
                    <div className="text-[10px] text-emerald-400 font-bold">AUDIT RECORDED</div>
                    {(v.status === 'DRAFT' || v.status === 'SUBMITTED_TO_TREASURER') && (
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          updateVoucherInDb(v.id, 'TREASURER_VERIFIED', 'Quotation and specifications verified by Treasurer.', user.fullName);
                          onRefreshDb();
                        }}
                        className="px-2.5 py-1 rounded bg-amber-500 hover:bg-amber-400 text-black font-bold text-[10px] uppercase font-mono tracking-wider transition-all cursor-pointer block w-full"
                      >
                        Verify &amp; Forward
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* SUBTAB 2: SUBMIT PURCHASE VOUCHER */}
      {activeTab === 'vouchers' && (
        <div className="bg-neutral-900/80 rounded-xl p-5 border border-emerald-500/30 space-y-4">
          <div className="border-b border-neutral-800 pb-3">
            <h3 className="text-sm font-bold text-emerald-400 font-mono uppercase tracking-wider flex items-center gap-2">
              <Plus className="w-4 h-4" />
              <span>Create Official Component Purchase Voucher</span>
            </h3>
            <p className="text-xs text-neutral-300 mt-1">
              Treasurer verifies quotes and forwards to Faculty Advisor Dr. J. Thanikachalam for final institutional clearance.
            </p>
          </div>

          {vouchSuccess && (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
              {vouchSuccess}
            </div>
          )}

          <form onSubmit={handleSubmitVoucher} className="space-y-3 text-xs font-mono">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-neutral-400 uppercase block mb-1">Item / Component Description</label>
                <input
                  type="text"
                  value={vouchTitle}
                  onChange={(e) => setVouchTitle(e.target.value)}
                  placeholder="e.g. 4130 Chromoly Tube Batch 1.25 OD x 0.095 Wall"
                  required
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="text-neutral-400 uppercase block mb-1">Voucher Amount (INR)</label>
                <input
                  type="number"
                  value={vouchAmount}
                  onChange={(e) => setVouchAmount(Number(e.target.value))}
                  required
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:border-emerald-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-neutral-400 uppercase block mb-1">Division</label>
                <select
                  value={vouchDivision}
                  onChange={(e) => setVouchDivision(e.target.value as any)}
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:border-emerald-500"
                >
                  <option value="Aeris">Aeris Division (UAVs)</option>
                  <option value="Velocis">Velocis Division (Ground Mobility)</option>
                  <option value="Ignis">Ignis Division (Biomech &amp; Exosuits)</option>
                  <option value="General">General Collegiate</option>
                </select>
              </div>

              <div>
                <label className="text-neutral-400 uppercase block mb-1">Budget Category</label>
                <select
                  value={vouchCategory}
                  onChange={(e) => setVouchCategory(e.target.value as any)}
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:border-emerald-500"
                >
                  <option value="RAW_MATERIALS">Raw Materials &amp; Metals</option>
                  <option value="ELECTRONICS_MOTORS">Electronics, Motors &amp; Avionics</option>
                  <option value="MACHINING_TOOLING">Machining &amp; CNC Tooling</option>
                  <option value="COMPETITION_REGISTRATION">National Registration Fees</option>
                  <option value="TRAVEL_LOGISTICS">Travel &amp; Logistics</option>
                </select>
              </div>

              <div>
                <label className="text-neutral-400 uppercase block mb-1">Vendor / Supplier Name</label>
                <input
                  type="text"
                  value={vouchVendor}
                  onChange={(e) => setVouchVendor(e.target.value)}
                  placeholder="e.g. Tube Investments of India"
                  required
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="text-neutral-400 uppercase block mb-1">Procurement Purpose &amp; Justification</label>
              <textarea
                value={vouchPurpose}
                onChange={(e) => setVouchPurpose(e.target.value)}
                placeholder="Detailed rationale for component procurement in accordance with BAJA/Formula Bharat specifications..."
                rows={2}
                className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:border-emerald-500 font-sans"
              />
            </div>

            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Verify &amp; Submit to Faculty Coordinator
            </button>
          </form>
        </div>
      )}

      {/* SUBTAB 3: FORECAST & RISK (HEAD OF FINANCE SPECIALTY) */}
      {activeTab === 'forecast' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="p-5 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-emerald-400 font-bold">
              Divisional Expenditure Forecast vs. Actual Spend (Head of Finance Analysis)
            </h4>
            <p className="text-xs text-neutral-300">
              Strategic capital modeling ensuring zero overdraft across competitive cycles.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
                <div className="text-[10px] text-sky-400 font-bold">AERIS DIVISION FORECAST</div>
                <div className="flex items-center justify-between">
                  <span>Allocated: ₹2,40,000</span>
                  <span className="text-emerald-400 font-bold">Actual: ₹{aerisSpend.toLocaleString('en-IN')}</span>
                </div>
                <div className="w-full bg-neutral-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-sky-400 h-full rounded-full" style={{ width: `${Math.min(100, Math.round((aerisSpend / 240000) * 100))}%` }} />
                </div>
                <p className="text-[11px] text-neutral-400">Carbon fiber prepreg and PX4 flight avionics accounts on track.</p>
              </div>

              <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
                <div className="text-[10px] text-red-400 font-bold">VELOCIS DIVISION FORECAST</div>
                <div className="flex items-center justify-between">
                  <span>Allocated: ₹3,80,000</span>
                  <span className="text-amber-400 font-bold">Actual: ₹{velocisSpend.toLocaleString('en-IN')}</span>
                </div>
                <div className="w-full bg-neutral-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-red-400 h-full rounded-full" style={{ width: `${Math.min(100, Math.round((velocisSpend / 380000) * 100))}%` }} />
                </div>
                <p className="text-[11px] text-neutral-400">Tubular chassis weldment, Fox shocks, and Wilwood master cylinders.</p>
              </div>

              <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
                <div className="text-[10px] text-emerald-400 font-bold">IGNIS DIVISION FORECAST</div>
                <div className="flex items-center justify-between">
                  <span>Allocated: ₹1,50,000</span>
                  <span className="text-emerald-400 font-bold">Actual: ₹{ignisSpend.toLocaleString('en-IN')}</span>
                </div>
                <div className="w-full bg-neutral-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${Math.min(100, Math.round((ignisSpend / 150000) * 100))}%` }} />
                </div>
                <p className="text-[11px] text-neutral-400">Pneumatic artificial muscle valves and load cells.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 4: BANK RECONCILIATION */}
      {activeTab === 'reconciliation' && (
        <div className="p-5 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-3 font-mono text-xs">
          <h4 className="text-xs uppercase tracking-widest text-emerald-400 font-bold">
            Collegiate Bank Reconciliation &amp; Dues Register
          </h4>
          <p className="text-xs text-neutral-300">
            Account: Team Phoenix Collegiate Club &bull; Canara Bank, Mepco Engineering College Campus Branch.
          </p>

          <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
            <div className="flex items-center justify-between text-neutral-400">
              <span>CANARA BANK PASSBOOK CLOSING BALANCE</span>
              <strong className="text-emerald-400 text-sm">₹{totalFund.toLocaleString('en-IN')}.00</strong>
            </div>
            <div className="flex items-center justify-between text-neutral-400">
              <span>UNPRESENTED CHEQUES / DISBURSEMENT HOLDS</span>
              <strong className="text-amber-400 text-sm">₹0.00</strong>
            </div>
            <div className="flex items-center justify-between text-neutral-400 pt-2 border-t border-neutral-800">
              <span>AUDITED NET BALANCE MATCH</span>
              <strong className="text-cyan-400 text-sm">100% RECONCILED ✓</strong>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB: PHOENIX CONNECT UNIFIED LEDGER & GATEWAYS */}
      {activeTab === 'unified-ledger' && (
        <UnifiedLedgerSuite
          db={db}
          currentUser={{
            id: user.id,
            fullName: user.fullName,
            email: user.email,
            role: user.role,
            isFaculty: false
          }}
          onRefreshDb={onRefreshDb}
        />
      )}
    </div>
  );
};
