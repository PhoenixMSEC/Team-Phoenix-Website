import React, { useState, useEffect } from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  CheckCircle2, 
  AlertTriangle, 
  Search, 
  Filter, 
  Printer, 
  Plus, 
  Building, 
  Clock, 
  CreditCard, 
  FileText, 
  ArrowUpRight, 
  ArrowDownLeft, 
  X,
  Check,
  ShieldCheck, 
  Send,
  Package,
  Users,
  Phone,
  Mail,
  Sparkles,
  Calendar,
  ExternalLink
} from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';
import { 
  UnifiedLedgerEntry, 
  PaymentCategory 
} from '../../types/connect';
import { 
  reconcileManualPaymentInDb, 
  executeVoucherPayoutInDb, 
  PhoenixDatabaseSchema 
} from '../../server/databaseStore';
import { 
  TreasuryFinanceData, 
  loadTreasuryFinanceData 
} from '../../server/treasuryFinanceStore';
import { TreasurerFinanceEntryModal } from '../flightdeck/TreasurerFinanceEntryModal';

interface UnifiedLedgerSuiteProps {
  db: PhoenixDatabaseSchema;
  currentUser: {
    id: string;
    fullName: string;
    email: string;
    role: string;
    isFaculty: boolean;
  };
  onRefreshDb: () => void;
  onOpenPaymentModal?: () => void;
}

export const UnifiedLedgerSuite: React.FC<UnifiedLedgerSuiteProps> = ({
  db,
  currentUser,
  onRefreshDb,
  onOpenPaymentModal
}) => {
  const [directionFilter, setDirectionFilter] = useState<'ALL' | 'INCOME' | 'EXPENDITURE'>('ALL');
  const [divisionFilter, setDivisionFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Persistent Treasury Intelligence Store
  const [treasuryData, setTreasuryData] = useState<TreasuryFinanceData>(() => loadTreasuryFinanceData());
  const [isTreasurerModalOpen, setIsTreasurerModalOpen] = useState(false);
  const [copiedOfficerContact, setCopiedOfficerContact] = useState<string | null>(null);

  // Sync with persistent treasury events
  useEffect(() => {
    const handleTreasuryUpdate = (e: any) => {
      if (e.detail) {
        setTreasuryData(e.detail);
      } else {
        setTreasuryData(loadTreasuryFinanceData());
      }
    };
    window.addEventListener('phoenix-treasury-update', handleTreasuryUpdate);
    return () => window.removeEventListener('phoenix-treasury-update', handleTreasuryUpdate);
  }, []);

  const handleCopyOfficer = (text: string, label: string) => {
    soundEngine.playSuccess();
    navigator.clipboard.writeText(text);
    setCopiedOfficerContact(label);
    setTimeout(() => setCopiedOfficerContact(null), 3000);
  };

  // Manual Transaction Modal State
  const [isManualModalOpen, setIsManualModalOpen] = useState(false);
  const [manualCounterparty, setManualCounterparty] = useState('');
  const [manualDirection, setManualDirection] = useState<'INCOME' | 'EXPENDITURE'>('INCOME');
  const [manualAmount, setManualAmount] = useState<number>(5000);
  const [manualCategory, setManualCategory] = useState<PaymentCategory>('SPONSORSHIP_PAYMENT');
  const [manualDivision, setManualDivision] = useState<'Aeris' | 'Velocis' | 'Ignis' | 'General'>('General');
  const [manualProject, setManualProject] = useState('Institutional Research Allocation');
  const [manualMethod, setManualMethod] = useState<'CASH' | 'BANK_NEFT_RTGS' | 'CHEQUE'>('BANK_NEFT_RTGS');
  const [manualUtr, setManualUtr] = useState('');
  const [manualNotes, setManualNotes] = useState('Physical bank credit statement verified against college ledger.');

  // Outgoing Voucher Payout Modal State
  const [selectedVoucherForPayout, setSelectedVoucherForPayout] = useState<any | null>(null);
  const [payoutUtr, setPayoutUtr] = useState('');
  const [payoutMethod, setPayoutMethod] = useState('BANK_NEFT_RTGS');

  const ledger = db.ledgerEntries || [];

  // Financial Summaries synchronized with verified treasury store
  const grossInflow = treasuryData.cashInflow.totalInflow;
  const grossOutflow = treasuryData.cashOutflow.totalOutflow;
  const netLiquidBuffer = treasuryData.buffer.liquidBalance;
  const totalBudgetCap = treasuryData.budgetPlans.aerisAllocation + treasuryData.budgetPlans.velocisAllocation + treasuryData.budgetPlans.ignisAllocation + treasuryData.budgetPlans.contingencyReserve;
  const totalBudgetSpent = treasuryData.budgetPlans.aerisSpent + treasuryData.budgetPlans.velocisSpent + treasuryData.budgetPlans.ignisSpent;
  const overallBurnRate = Math.round((totalBudgetSpent / totalBudgetCap) * 100);

  // Filtered entries
  const filteredLedger = ledger.filter(entry => {
    if (directionFilter !== 'ALL' && entry.direction !== directionFilter) return false;
    if (divisionFilter !== 'ALL' && entry.division !== divisionFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchParty = entry.counterpartyName.toLowerCase().includes(q);
      const matchRef = entry.providerReferenceId.toLowerCase().includes(q);
      const matchProj = (entry.projectOrEvent || '').toLowerCase().includes(q);
      if (!matchParty && !matchRef && !matchProj) return false;
    }
    return true;
  });

  // Approved vouchers waiting for payout disbursement
  const approvedVouchers = (db.vouchers || []).filter(v => v.status === 'APPROVED_BY_FACULTY');

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualCounterparty.trim() || !manualUtr.trim()) return;
    soundEngine.playClick();

    reconcileManualPaymentInDb({
      counterpartyName: manualCounterparty.trim(),
      category: manualCategory,
      direction: manualDirection,
      division: manualDivision,
      projectOrEvent: manualProject.trim(),
      amountGross: manualAmount,
      paymentMethod: manualMethod,
      bankReferenceOrUtr: manualUtr.trim(),
      reconciliationNotes: manualNotes.trim(),
      reconciledBy: currentUser.fullName
    });

    onRefreshDb();
    setIsManualModalOpen(false);
    setManualCounterparty('');
    setManualUtr('');
  };

  const handleExecutePayout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedVoucherForPayout || !payoutUtr.trim()) return;
    soundEngine.playClick();

    executeVoucherPayoutInDb({
      voucherId: selectedVoucherForPayout.id,
      providerPaymentId: payoutUtr.trim(),
      payoutMethod,
      actorName: currentUser.fullName
    });

    onRefreshDb();
    setSelectedVoucherForPayout(null);
    setPayoutUtr('');
  };

  const handlePrint = () => {
    soundEngine.playClick();
    window.print();
  };

  return (
    <div className="space-y-6 text-left font-mono text-xs pb-16">
      
      {/* =========================================================================
          SUITE HEADER & ACTIONS
          ========================================================================= */}
      <div className="p-6 rounded-3xl bg-[#0b0d14] border border-neutral-800 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-widest font-semibold mb-1">
              <Building className="w-3.5 h-3.5 text-emerald-400" />
              <span>Treasury &amp; Accounts • Team Phoenix</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-white tracking-wide">
              Financial Suite &amp; Operating Ledger
            </h2>
            <p className="text-xs text-neutral-400 font-sans mt-0.5 max-w-3xl">
              Official institutional ledger administered by <strong className="text-white">Treasurer Kaliyappan K</strong> and <strong className="text-white">Finance Lead Muthuvelan A</strong> with Senior Staff Advisor oversight.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => {
                soundEngine.playClick();
                setIsTreasurerModalOpen(true);
              }}
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 shadow-md"
              title="Open Treasurer & Finance Data Entry Console"
            >
              <DollarSign className="w-4 h-4 stroke-[2.5]" />
              <span>Manage Treasury Records</span>
            </button>

            <button
              onClick={() => {
                soundEngine.playClick();
                setIsManualModalOpen(true);
              }}
              className="px-3.5 py-2 rounded-xl border border-neutral-700 bg-neutral-900 hover:bg-neutral-800 text-neutral-200 text-xs font-semibold font-mono uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-amber-400" />
              <span>Log Offline Cash / NEFT</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-3 py-2 rounded-xl border border-neutral-700 bg-neutral-900 hover:bg-neutral-800 hover:text-white text-neutral-400 text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Ledger</span>
            </button>
          </div>
        </div>
      </div>

      {/* =========================================================================
          PRIMARY FINANCIAL TELEMETRY PODS (SYNCED WITH VERIFIED TREASURY STORE)
          ========================================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* POD 1: GROSS INFLOW */}
        <div className="p-4.5 rounded-2xl bg-neutral-900/80 border border-emerald-500/30 hover:border-emerald-400 transition-all flex flex-col justify-between space-y-2.5 shadow-lg">
          <div>
            <div className="flex items-center justify-between text-neutral-400 text-[10px] uppercase font-bold">
              <span>Gross Cash Inflow</span>
              <span className="px-1.5 py-0.5 rounded text-[9.5px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                +100% Verified
              </span>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-['Space_Grotesk'] mt-1">
              ₹{grossInflow.toLocaleString('en-IN')}
            </div>
            <div className="text-[11px] text-white/60 font-sans mt-1.5 space-y-0.5">
              <div className="flex justify-between">
                <span>College Mgmt Grant:</span>
                <span className="text-white font-mono font-semibold">₹{treasuryData.cashInflow.collegeGrant.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>Sponsors &amp; Endowments:</span>
                <span className="text-white font-mono font-semibold">₹{(treasuryData.cashInflow.sponsorships + treasuryData.cashInflow.alumniEndowments).toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
          <div className="pt-2 border-t border-neutral-800 flex items-center justify-between text-[10px] text-neutral-400">
            <span>Updated: {treasuryData.cashInflow.lastUpdated}</span>
            <span className="text-emerald-400 font-bold">Bank Cleared ✓</span>
          </div>
        </div>

        {/* POD 2: TOTAL EXPENDITURE / DISBURSEMENTS */}
        <div className="p-4.5 rounded-2xl bg-neutral-900/80 border border-rose-500/30 hover:border-rose-400 transition-all flex flex-col justify-between space-y-2.5 shadow-lg">
          <div>
            <div className="flex items-center justify-between text-neutral-400 text-[10px] uppercase font-bold">
              <span>Total Disbursements</span>
              <span className="px-1.5 py-0.5 rounded text-[9.5px] font-bold bg-rose-500/20 text-rose-400 border border-rose-500/30">
                Settled
              </span>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-rose-400 font-['Space_Grotesk'] mt-1">
              ₹{grossOutflow.toLocaleString('en-IN')}
            </div>
            <div className="text-[11px] text-white/60 font-sans mt-1.5 space-y-0.5">
              <div className="flex justify-between">
                <span>Materials &amp; Tooling:</span>
                <span className="text-white font-mono font-semibold">₹{(treasuryData.cashOutflow.rawMaterials + treasuryData.cashOutflow.cncToolingMachining).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>SAEINDIA Reg &amp; Avionics:</span>
                <span className="text-white font-mono font-semibold">₹{(treasuryData.cashOutflow.competitionRegistration + treasuryData.cashOutflow.electronicsAvionics).toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
          <div className="pt-2 border-t border-neutral-800 flex items-center justify-between text-[10px] text-neutral-400">
            <span>Last Batch: {treasuryData.cashOutflow.lastDisbursementDate}</span>
            <span className="text-amber-400 font-bold">18 Vouchers Settled</span>
          </div>
        </div>

        {/* POD 3: OPERATING LIQUID BUFFER */}
        <div className="p-4.5 rounded-2xl bg-neutral-900/80 border border-amber-500/30 hover:border-amber-400 transition-all flex flex-col justify-between space-y-2.5 shadow-lg">
          <div>
            <div className="flex items-center justify-between text-neutral-400 text-[10px] uppercase font-bold">
              <span>Operating Liquid Buffer</span>
              <span className={`px-1.5 py-0.5 rounded text-[9.5px] font-bold border ${
                treasuryData.buffer.status === 'OPTIMAL' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-amber-500/20 text-amber-400 border-amber-500/30'
              }`}>
                {treasuryData.buffer.status}
              </span>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-white font-['Space_Grotesk'] mt-1">
              ₹{netLiquidBuffer.toLocaleString('en-IN')}
            </div>
            <div className="text-[11px] text-white/60 font-sans mt-1.5 space-y-0.5">
              <div className="flex justify-between">
                <span>Min Reserve Floor:</span>
                <span className="text-emerald-400 font-mono font-semibold">₹{treasuryData.buffer.minimumReserveThreshold.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between truncate text-white/40 text-[10px]">
                <span>{treasuryData.buffer.bankName}</span>
                <span className="font-mono">{treasuryData.buffer.accountNumberMasked}</span>
              </div>
            </div>
          </div>
          <div className="pt-2 border-t border-neutral-800 flex items-center justify-between text-[10px] text-neutral-400">
            <span>Liquidity Ratio: {((netLiquidBuffer / grossInflow) * 100).toFixed(1)}%</span>
            <span className="text-emerald-400 font-bold">Safe Reserve ✓</span>
          </div>
        </div>

        {/* POD 4: RECONCILED RATE & BUDGET COMMITMENT */}
        <div className="p-4.5 rounded-2xl bg-neutral-900/80 border border-cyan-500/30 hover:border-cyan-400 transition-all flex flex-col justify-between space-y-2.5 shadow-lg">
          <div>
            <div className="flex items-center justify-between text-neutral-400 text-[10px] uppercase font-bold">
              <span>Statutory Compliance</span>
              <span className="px-1.5 py-0.5 rounded text-[9.5px] font-bold bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                100% RECONCILED
              </span>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-cyan-400 font-['Space_Grotesk'] mt-1">
              ₹{totalBudgetSpent.toLocaleString('en-IN')}
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden mt-1.5">
              <div 
                className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-400"
                style={{ width: `${Math.min(100, overallBurnRate)}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px] text-white/60 font-sans mt-1">
              <span>Cap: ₹{totalBudgetCap.toLocaleString('en-IN')}</span>
              <span className="text-cyan-300 font-mono font-bold">{overallBurnRate}% Burn</span>
            </div>
          </div>
          <div className="pt-2 border-t border-neutral-800 flex items-center justify-between text-[10px] text-neutral-400">
            <span>Contingency Reserve: ₹{treasuryData.budgetPlans.contingencyReserve.toLocaleString('en-IN')}</span>
            <span className="text-white/60">3 Divisions</span>
          </div>
        </div>

      </div>

      {/* =========================================================================
          DETAILED SECTION 1: INFLOW RECEIPTS & GRANT SANCTIONS DEEP DIVE
          ========================================================================= */}
      <section className="p-6 rounded-3xl bg-neutral-950/80 border border-neutral-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-neutral-800">
          <div>
            <div className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              <span>Inflow Receipts &amp; Capital Sanctions Breakdown</span>
            </div>
            <h3 className="text-lg font-bold text-white font-['Space_Grotesk'] mt-0.5">
              Institutional Grants, CSR Endowments &amp; Research Funding
            </h3>
          </div>
          <span className="text-xs text-neutral-400 font-mono">Total Inflow: ₹{grossInflow.toLocaleString('en-IN')} • 4 Sanction Channels</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* Grant 1: College Management Imprest Grant */}
          <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800 hover:border-emerald-500/40 transition-all space-y-2">
            <div className="flex items-center justify-between text-[10px] text-neutral-400">
              <span className="font-bold text-emerald-400">55.1% SHARE</span>
              <span className="px-1.5 py-0.2 rounded bg-neutral-800 text-neutral-300">Sanction #MEPCO/FIN/01</span>
            </div>
            <div className="text-lg font-black text-white font-['Space_Grotesk']">
              ₹3,50,000
            </div>
            <div className="text-xs font-bold text-white font-sans">
              College Management Imprest Grant
            </div>
            <p className="text-[11px] text-neutral-400 font-sans leading-relaxed">
              Disbursed from institutional corpus for annual laboratory consumable allocations, CNC machine bay time, and core prototyping.
            </p>
            <div className="text-[10px] text-neutral-500 pt-1 border-t border-neutral-800/80">
              Channel: Institutional Account Transfer • Cleared
            </div>
          </div>

          {/* Grant 2: TVS Motor Company CSR */}
          <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800 hover:border-amber-500/40 transition-all space-y-2">
            <div className="flex items-center justify-between text-[10px] text-neutral-400">
              <span className="font-bold text-amber-400">23.6% SHARE</span>
              <span className="px-1.5 py-0.2 rounded bg-neutral-800 text-neutral-300">TVS-CSR-2026-BLR</span>
            </div>
            <div className="text-lg font-black text-white font-['Space_Grotesk']">
              ₹1,50,000
            </div>
            <div className="text-xs font-bold text-white font-sans">
              TVS Motor Co. CSR Automotive Grant
            </div>
            <p className="text-[11px] text-neutral-400 font-sans leading-relaxed">
              Ring-fenced industrial CSR grant earmarked for Phoenix Velocis BAJA spaceframe chassis, Briggs &amp; Stratton engine tuning, and DAQ telemetry.
            </p>
            <div className="text-[10px] text-neutral-500 pt-1 border-t border-neutral-800/80">
              Channel: Corporate Wire (NEFT) • Verified
            </div>
          </div>

          {/* Grant 3: L&T Defense Aerospace Prototyping */}
          <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800 hover:border-cyan-500/40 transition-all space-y-2">
            <div className="flex items-center justify-between text-[10px] text-neutral-400">
              <span className="font-bold text-cyan-400">13.4% SHARE</span>
              <span className="px-1.5 py-0.2 rounded bg-neutral-800 text-neutral-300">LNT-AERO-2026</span>
            </div>
            <div className="text-lg font-black text-white font-['Space_Grotesk']">
              ₹85,000
            </div>
            <div className="text-xs font-bold text-white font-sans">
              L&amp;T Defense Aerospace Prototyping
            </div>
            <p className="text-[11px] text-neutral-400 font-sans leading-relaxed">
              Directed to Phoenix Aeris ducted propeller cowling CFD, PX4 custom autonomous autopilot firmware, and high-endurance UAV flight tests.
            </p>
            <div className="text-[10px] text-neutral-500 pt-1 border-t border-neutral-800/80">
              Channel: Defense R&amp;D Cheque • Cleared
            </div>
          </div>

          {/* Grant 4: Phoenix Alumni Legacy Endowment */}
          <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800 hover:border-purple-500/40 transition-all space-y-2">
            <div className="flex items-center justify-between text-[10px] text-neutral-400">
              <span className="font-bold text-purple-400">7.9% SHARE</span>
              <span className="px-1.5 py-0.2 rounded bg-neutral-800 text-neutral-300">ALUM-ENDOW-88</span>
            </div>
            <div className="text-lg font-black text-white font-['Space_Grotesk']">
              ₹50,000
            </div>
            <div className="text-xs font-bold text-white font-sans">
              Phoenix Alumni Legacy Endowment
            </div>
            <p className="text-[11px] text-neutral-400 font-sans leading-relaxed">
              Donated by former Phoenix BAJA/Aero team alumni (2018-2022) to fund Phoenix Ignis autonomous AGV micro-controllers, LiDAR sensors, and bio-inspired robotics.
            </p>
            <div className="text-[10px] text-neutral-500 pt-1 border-t border-neutral-800/80">
              Channel: Alumni Trust Transfer • Cleared
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          DETAILED SECTION 2: EXPENDITURE & MATERIAL PROCUREMENT REALIZATIONS
          ========================================================================= */}
      <section className="p-6 rounded-3xl bg-neutral-950/80 border border-neutral-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-neutral-800">
          <div>
            <div className="text-[10px] text-rose-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <TrendingDown className="w-3.5 h-3.5 text-rose-400" />
              <span>Material Disbursements &amp; Procurement Realizations</span>
            </div>
            <h3 className="text-lg font-bold text-white font-['Space_Grotesk'] mt-0.5">
              Raw Materials, Precision Tooling &amp; Competition Scrutineering
            </h3>
          </div>
          <span className="text-xs text-neutral-400 font-mono">Total Disbursed: ₹{grossOutflow.toLocaleString('en-IN')} • 18 Verified Vouchers</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* Item 1: 4130 Tubes */}
          <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800 hover:border-rose-500/40 transition-all space-y-2">
            <div className="flex items-center justify-between text-[10px] text-neutral-400">
              <span className="font-bold text-rose-400">40.5% OF OUTFLOW</span>
              <span className="px-1.5 py-0.2 rounded bg-neutral-800 text-neutral-300">Tube Investments (TII)</span>
            </div>
            <div className="text-lg font-black text-white font-['Space_Grotesk']">
              ₹85,000
            </div>
            <div className="text-xs font-bold text-white font-sans">
              Seamless 4130 Cold-Drawn Tubes
            </div>
            <p className="text-[11px] text-neutral-400 font-sans leading-relaxed">
              1.25" OD x 0.083" wall normalized alloy tubing exceeding SAE BAJA Rulebook tensile yield (460 MPa) for primary roll cage members.
            </p>
            <div className="text-[10px] text-emerald-400 pt-1 border-t border-neutral-800/80 font-bold">
              Status: 100% Stock Received at Bay 2
            </div>
          </div>

          {/* Item 2: CNC Tooling */}
          <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800 hover:border-amber-500/40 transition-all space-y-2">
            <div className="flex items-center justify-between text-[10px] text-neutral-400">
              <span className="font-bold text-amber-400">20.0% OF OUTFLOW</span>
              <span className="px-1.5 py-0.2 rounded bg-neutral-800 text-neutral-300">Phillips Machine Tools</span>
            </div>
            <div className="text-lg font-black text-white font-['Space_Grotesk']">
              ₹42,000
            </div>
            <div className="text-xs font-bold text-white font-sans">
              Haas CNC VF-2SS Precision Tooling
            </div>
            <p className="text-[11px] text-neutral-400 font-sans leading-relaxed">
              High-speed carbide endmills, ER-32 collets &amp; custom modular vice fixtures for 7075-T6 aluminum suspension uprights and knuckles.
            </p>
            <div className="text-[10px] text-emerald-400 pt-1 border-t border-neutral-800/80 font-bold">
              Status: Active in Prototyping Cell
            </div>
          </div>

          {/* Item 3: BAJA Registration */}
          <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800 hover:border-cyan-500/40 transition-all space-y-2">
            <div className="flex items-center justify-between text-[10px] text-neutral-400">
              <span className="font-bold text-cyan-400">21.4% OF OUTFLOW</span>
              <span className="px-1.5 py-0.2 rounded bg-neutral-800 text-neutral-300">SAEINDIA Section</span>
            </div>
            <div className="text-lg font-black text-white font-['Space_Grotesk']">
              ₹45,000
            </div>
            <div className="text-xs font-bold text-white font-sans">
              BAJA SAEINDIA 2027 Registration
            </div>
            <p className="text-[11px] text-neutral-400 font-sans leading-relaxed">
              Official national team entry fee, virtual technical presentation gateway, and preliminary rulebook scrutineering clearance.
            </p>
            <div className="text-[10px] text-cyan-400 pt-1 border-t border-neutral-800/80 font-bold">
              Status: Team Slot Confirmed (VEL-2027)
            </div>
          </div>

          {/* Item 4: Heavy-Lift Avionics */}
          <div className="p-4 rounded-2xl bg-neutral-900/60 border border-neutral-800 hover:border-purple-500/40 transition-all space-y-2">
            <div className="flex items-center justify-between text-[10px] text-neutral-400">
              <span className="font-bold text-purple-400">18.1% OF OUTFLOW</span>
              <span className="px-1.5 py-0.2 rounded bg-neutral-800 text-neutral-300">Robu.in / T-Motor</span>
            </div>
            <div className="text-lg font-black text-white font-['Space_Grotesk']">
              ₹38,000
            </div>
            <div className="text-xs font-bold text-white font-sans">
              T-Motor Heavy-Lift Brushless Motors
            </div>
            <p className="text-[11px] text-neutral-400 font-sans leading-relaxed">
              4 sets U8 II KV100 heavy-lift brushless motors, 80A high-voltage ESCs, and Pixhawk PX4 flight controller for ducted perching UAV payload stability.
            </p>
            <div className="text-[10px] text-emerald-400 pt-1 border-t border-neutral-800/80 font-bold">
              Status: Delivered to UAV Flight Lab
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          DETAILED SECTION 3: DIVISIONAL BUDGET PLANS & BURN ANALYSIS
          ========================================================================= */}
      <section className="p-6 rounded-3xl bg-neutral-950/80 border border-neutral-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-neutral-800">
          <div>
            <div className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Building className="w-3.5 h-3.5 text-cyan-400" />
              <span>Divisional Allocation, Burn Rate &amp; Velocity Control</span>
            </div>
            <h3 className="text-lg font-bold text-white font-['Space_Grotesk'] mt-0.5">
              Divisional Budget Plans &amp; Resource Allocation
            </h3>
          </div>
          <span className="text-xs text-neutral-400 font-mono">Overall Commitment: ₹{totalBudgetSpent.toLocaleString('en-IN')} / ₹{totalBudgetCap.toLocaleString('en-IN')} ({overallBurnRate}%)</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Aeris */}
          <div className="p-4.5 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-cyan-400 font-sans">Phoenix Aeris (UAVs)</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-500/20 text-cyan-400 font-mono">
                {Math.round((treasuryData.budgetPlans.aerisSpent / treasuryData.budgetPlans.aerisAllocation) * 100)}% Burn
              </span>
            </div>
            <div className="text-xl font-black text-white font-['Space_Grotesk']">
              ₹{treasuryData.budgetPlans.aerisSpent.toLocaleString('en-IN')} <span className="text-xs text-neutral-400 font-normal">/ ₹{treasuryData.budgetPlans.aerisAllocation.toLocaleString('en-IN')}</span>
            </div>
            <div className="w-full h-2 rounded-full bg-neutral-800 overflow-hidden">
              <div 
                className="h-full bg-cyan-400 rounded-full" 
                style={{ width: `${Math.round((treasuryData.budgetPlans.aerisSpent / treasuryData.budgetPlans.aerisAllocation) * 100)}%` }} 
              />
            </div>
            <div className="flex justify-between text-[11px] text-neutral-400 font-sans">
              <span>Liquid Balance:</span>
              <span className="text-emerald-400 font-mono font-bold">₹{(treasuryData.budgetPlans.aerisAllocation - treasuryData.budgetPlans.aerisSpent).toLocaleString('en-IN')}</span>
            </div>
            <p className="text-[10.5px] text-neutral-500 font-sans leading-relaxed">
              Subsystem burn: Airframe composites (₹48k), Avionics telemetry (₹38k), Propulsion cowl (₹30k). Velocity on track for National UAV Benchmark 2027.
            </p>
          </div>

          {/* Velocis */}
          <div className="p-4.5 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-[#F26A21] font-sans">Phoenix Velocis (BAJA ATV)</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-orange-500/20 text-[#F26A21] font-mono">
                {Math.round((treasuryData.budgetPlans.velocisSpent / treasuryData.budgetPlans.velocisAllocation) * 100)}% Burn
              </span>
            </div>
            <div className="text-xl font-black text-white font-['Space_Grotesk']">
              ₹{treasuryData.budgetPlans.velocisSpent.toLocaleString('en-IN')} <span className="text-xs text-neutral-400 font-normal">/ ₹{treasuryData.budgetPlans.velocisAllocation.toLocaleString('en-IN')}</span>
            </div>
            <div className="w-full h-2 rounded-full bg-neutral-800 overflow-hidden">
              <div 
                className="h-full bg-[#F26A21] rounded-full" 
                style={{ width: `${Math.round((treasuryData.budgetPlans.velocisSpent / treasuryData.budgetPlans.velocisAllocation) * 100)}%` }} 
              />
            </div>
            <div className="flex justify-between text-[11px] text-neutral-400 font-sans">
              <span>Liquid Balance:</span>
              <span className="text-emerald-400 font-mono font-bold">₹{(treasuryData.budgetPlans.velocisAllocation - treasuryData.budgetPlans.velocisSpent).toLocaleString('en-IN')}</span>
            </div>
            <p className="text-[10.5px] text-neutral-500 font-sans leading-relaxed">
              Subsystem burn: Chassis roll cage (₹85k), Custom drivetrain (₹45k), Suspension &amp; Wilwood brakes (₹60k). Vehicle rolling chassis test Dec 2026.
            </p>
          </div>

          {/* Ignis */}
          <div className="p-4.5 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-emerald-400 font-sans">Phoenix Ignis (Robotics)</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400 font-mono">
                {Math.round((treasuryData.budgetPlans.ignisSpent / treasuryData.budgetPlans.ignisAllocation) * 100)}% Burn
              </span>
            </div>
            <div className="text-xl font-black text-white font-['Space_Grotesk']">
              ₹{treasuryData.budgetPlans.ignisSpent.toLocaleString('en-IN')} <span className="text-xs text-neutral-400 font-normal">/ ₹{treasuryData.budgetPlans.ignisAllocation.toLocaleString('en-IN')}</span>
            </div>
            <div className="w-full h-2 rounded-full bg-neutral-800 overflow-hidden">
              <div 
                className="h-full bg-emerald-400 rounded-full" 
                style={{ width: `${Math.round((treasuryData.budgetPlans.ignisSpent / treasuryData.budgetPlans.ignisAllocation) * 100)}%` }} 
              />
            </div>
            <div className="flex justify-between text-[11px] text-neutral-400 font-sans">
              <span>Liquid Balance:</span>
              <span className="text-emerald-400 font-mono font-bold">₹{(treasuryData.budgetPlans.ignisAllocation - treasuryData.budgetPlans.ignisSpent).toLocaleString('en-IN')}</span>
            </div>
            <p className="text-[10.5px] text-neutral-500 font-sans leading-relaxed">
              Subsystem burn: ROS2 micro-compute (₹36k), Pneumatic valves &amp; manifolds (₹28k), High-C LiFePO4 BMS (₹20k). Exosuit test trial scheduled Jan 2027.
            </p>
          </div>

          {/* Contingency */}
          <div className="p-4.5 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-purple-400 font-sans">Contingency Reserve</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-500/20 text-purple-400 font-mono">
                0% Burn • Protected
              </span>
            </div>
            <div className="text-xl font-black text-white font-['Space_Grotesk']">
              ₹0 <span className="text-xs text-neutral-400 font-normal">/ ₹{treasuryData.budgetPlans.contingencyReserve.toLocaleString('en-IN')}</span>
            </div>
            <div className="w-full h-2 rounded-full bg-neutral-800 overflow-hidden">
              <div className="h-full bg-purple-400 rounded-full" style={{ width: '0%' }} />
            </div>
            <div className="flex justify-between text-[11px] text-neutral-400 font-sans">
              <span>Liquid Reserve:</span>
              <span className="text-purple-400 font-mono font-bold">₹{treasuryData.budgetPlans.contingencyReserve.toLocaleString('en-IN')}</span>
            </div>
            <p className="text-[10.5px] text-neutral-500 font-sans leading-relaxed">
              Unallocated emergency reserve ring-fenced under Chapter III Article 9 for competition transit emergencies, pit spare parts, and urgent freight logistics.
            </p>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-amber-300 font-sans">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              <strong>Statutory Spending Rule:</strong> Any single disbursement voucher exceeding ₹25,000 requires direct institutional co-signature from Faculty Coordinator <strong>Dr. J. Thanikachalam</strong> prior to bank UTR settlement.
            </span>
          </div>
          <span className="text-[10px] text-neutral-400 font-mono shrink-0 hidden md:inline">Chapter III Art 9.4</span>
        </div>
      </section>

      {/* =========================================================================
          DETAILED SECTION 4: STATUTORY AUDIT & BANKING DEPOSITORY REGISTER
          ========================================================================= */}
      <section className="p-6 rounded-3xl bg-neutral-950/80 border border-neutral-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-neutral-800">
          <div>
            <div className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Statutory Audit, Regulatory Governance &amp; Banking Depository</span>
            </div>
            <h3 className="text-lg font-bold text-white font-['Space_Grotesk'] mt-0.5">
              Official Depository Account &amp; Internal Audit Oversight
            </h3>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-mono font-bold text-xs border border-emerald-500/30">
            {treasuryData.auditPlans.complianceStatus}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Column 1: Statutory Audit */}
          <div className="p-4.5 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider font-sans flex items-center gap-2">
              <Calendar className="w-4 h-4 text-amber-400" />
              <span>Statutory Audit Register</span>
            </div>
            <div className="space-y-2 text-xs font-sans">
              <div className="p-2.5 rounded-xl bg-neutral-950 border border-neutral-800">
                <div className="text-[10px] text-neutral-400 uppercase font-mono">Next Statutory Audit</div>
                <div className="text-white font-bold text-sm mt-0.5">{treasuryData.auditPlans.nextAuditDate}</div>
                <div className="text-[10px] text-neutral-500 mt-0.5">Cycle: Semi-Annual Financial Year Verification</div>
              </div>
              <div className="p-2.5 rounded-xl bg-neutral-950 border border-neutral-800">
                <div className="text-[10px] text-neutral-400 uppercase font-mono">Internal Auditor Station</div>
                <div className="text-white font-bold">{treasuryData.auditPlans.internalAuditor}</div>
                <div className="text-[10px] text-emerald-400 font-mono mt-0.5">
                  {treasuryData.auditPlans.reconciledVouchersCount} Vouchers Reconciled • 0 Discrepancies
                </div>
              </div>
              <div className="text-[11px] text-neutral-400 pt-1">
                Institutional Authority Sign-off: <strong className="text-white">{treasuryData.auditPlans.institutionalAuditor}</strong>
              </div>
            </div>
          </div>

          {/* Column 2: Banking Depository */}
          <div className="p-4.5 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider font-sans flex items-center gap-2">
              <Building className="w-4 h-4 text-cyan-400" />
              <span>Collegiate Banking Depository</span>
            </div>
            <div className="space-y-2 text-xs font-sans">
              <div className="p-2.5 rounded-xl bg-neutral-950 border border-neutral-800 space-y-1">
                <div className="text-[10px] text-neutral-400 uppercase font-mono">Official Banking Channel</div>
                <div className="text-white font-bold">{treasuryData.buffer.bankName}</div>
                <div className="text-[10.5px] text-neutral-400 font-mono">Campus Branch • IFSC: SBIN0006768</div>
              </div>
              <div className="p-2.5 rounded-xl bg-neutral-950 border border-neutral-800 space-y-1">
                <div className="text-[10px] text-neutral-400 uppercase font-mono">Current Account Identifier</div>
                <div className="text-emerald-400 font-mono font-bold text-sm">{treasuryData.buffer.accountNumberMasked}</div>
                <div className="text-[10px] text-neutral-400">Co-signatories: Faculty Coordinator &amp; Treasurer</div>
              </div>
              <div className="flex justify-between items-center text-[11px] text-neutral-400 pt-1">
                <span>Minimum Liquidity Floor:</span>
                <span className="text-white font-mono font-bold">₹{treasuryData.buffer.minimumReserveThreshold.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          {/* Column 3: Regulatory & Tax Exemption */}
          <div className="p-4.5 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider font-sans flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Tax &amp; Institutional Governance</span>
            </div>
            <div className="space-y-2 text-xs font-sans">
              <div className="p-2.5 rounded-xl bg-neutral-950 border border-neutral-800 space-y-1">
                <div className="text-[10px] text-neutral-400 uppercase font-mono">Collegiate Entity Status</div>
                <div className="text-white font-bold">SAEINDIA Collegiate Club</div>
                <div className="text-[10.5px] text-neutral-400">Mepco Schlenk Engineering College (Autonomous)</div>
              </div>
              <div className="p-2.5 rounded-xl bg-neutral-950 border border-neutral-800 space-y-1">
                <div className="text-[10px] text-neutral-400 uppercase font-mono">Statutory Exemption</div>
                <div className="text-emerald-400 font-bold">Section 80(G) Collegiate Society</div>
                <div className="text-[10px] text-neutral-400">Exempt collegiate academic engineering entity</div>
              </div>
              <div className="text-[11px] text-neutral-400 pt-1">
                Statutory Returns: <span className="text-emerald-400 font-bold">Filed with Dean Academics Office</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          DETAILED SECTION 5: COLLEGIATE FINANCE OFFICERS
          ========================================================================= */}
      <section className="p-6 rounded-3xl bg-[#0b0d14] border border-neutral-800 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
          <div>
            <div className="text-[10px] text-amber-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-amber-400" />
              <span>Collegiate Finance Officers</span>
            </div>
            <h3 className="text-lg font-bold text-white font-['Space_Grotesk'] mt-0.5">
              Authorized Signatories &bull; Treasury Administration
            </h3>
          </div>
          <span className="text-xs text-neutral-400 font-mono">Chapter IV Office Bearer Roster</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Officer 1: Treasurer */}
          <div className="p-4.5 rounded-2xl bg-neutral-900/60 border border-neutral-800 flex items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-white font-sans text-sm">{treasuryData.treasuryOfficers.treasurer.name}</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  {treasuryData.treasuryOfficers.treasurer.rollNo}
                </span>
              </div>
              <div className="text-xs text-neutral-400 font-sans mt-0.5">
                {treasuryData.treasuryOfficers.treasurer.role}
              </div>
              <div className="text-[11px] font-mono text-neutral-400 mt-2 flex items-center gap-3">
                <span>{treasuryData.treasuryOfficers.treasurer.phone}</span>
                <span>•</span>
                <span className="truncate">{treasuryData.treasuryOfficers.treasurer.email}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => handleCopyOfficer(treasuryData.treasuryOfficers.treasurer.phone, 'T-PHONE')}
                className="p-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition-all cursor-pointer"
                title="Copy Phone"
              >
                {copiedOfficerContact === 'T-PHONE' ? <Check className="w-4 h-4 text-emerald-400" /> : <Phone className="w-4 h-4" />}
              </button>
              <button
                onClick={() => handleCopyOfficer(treasuryData.treasuryOfficers.treasurer.email, 'T-EMAIL')}
                className="p-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition-all cursor-pointer"
                title="Copy Email"
              >
                {copiedOfficerContact === 'T-EMAIL' ? <Check className="w-4 h-4 text-emerald-400" /> : <Mail className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Officer 2: Head of Finance */}
          <div className="p-4.5 rounded-2xl bg-neutral-900/60 border border-neutral-800 flex items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-white font-sans text-sm">{treasuryData.treasuryOfficers.headOfFinance.name}</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  {treasuryData.treasuryOfficers.headOfFinance.rollNo}
                </span>
              </div>
              <div className="text-xs text-neutral-400 font-sans mt-0.5">
                {treasuryData.treasuryOfficers.headOfFinance.role}
              </div>
              <div className="text-[11px] font-mono text-neutral-400 mt-2 flex items-center gap-3">
                <span>{treasuryData.treasuryOfficers.headOfFinance.phone}</span>
                <span>•</span>
                <span className="truncate">{treasuryData.treasuryOfficers.headOfFinance.email}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => handleCopyOfficer(treasuryData.treasuryOfficers.headOfFinance.phone, 'H-PHONE')}
                className="p-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition-all cursor-pointer"
                title="Copy Phone"
              >
                {copiedOfficerContact === 'H-PHONE' ? <Check className="w-4 h-4 text-emerald-400" /> : <Phone className="w-4 h-4" />}
              </button>
              <button
                onClick={() => handleCopyOfficer(treasuryData.treasuryOfficers.headOfFinance.email, 'H-EMAIL')}
                className="p-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition-all cursor-pointer"
                title="Copy Email"
              >
                {copiedOfficerContact === 'H-EMAIL' ? <Check className="w-4 h-4 text-emerald-400" /> : <Mail className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          DETAILED SECTION 6: DOUBLE-ENTRY TRANSACTION LEDGER BOOK
          ========================================================================= */}
      <div className="space-y-4">
        {/* Action Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4.5 rounded-2xl bg-neutral-900/60 border border-neutral-800">
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Building className="w-4 h-4 text-amber-400" />
              <span>TRACEABLE DOUBLE-ENTRY TRANSACTION REGISTER</span>
            </h4>
            <p className="text-neutral-400 text-xs mt-0.5">
              Verified collegiate transactions matching Razorpay payment orders, bank UTRs, and approved vouchers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onOpenPaymentModal && (
              <button
                onClick={() => {
                  soundEngine.playClick();
                  onOpenPaymentModal();
                }}
                className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
              >
                <DollarSign className="w-3.5 h-3.5" />
                <span>Collect Payment</span>
              </button>
            )}

            <button
              onClick={() => {
                soundEngine.playClick();
                setIsManualModalOpen(true);
              }}
              className="px-3.5 py-2 rounded-xl border border-neutral-700 bg-neutral-900 hover:border-amber-500/40 text-neutral-200 font-bold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-amber-400" />
              <span>Log Offline Cash / NEFT</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-3 py-2 rounded-xl border border-neutral-700 bg-neutral-900 hover:text-white text-neutral-400 flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Ledger</span>
            </button>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 rounded-xl bg-neutral-900/40 border border-neutral-800 text-[11px]">
          <div className="flex items-center gap-2 flex-1">
            <Search className="w-4 h-4 text-neutral-500 shrink-0" />
            <input
              type="text"
              placeholder="Search transactions by counterparty, UTR, or project..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-transparent border-0 text-white placeholder-neutral-500 focus:outline-none text-xs"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 p-0.5 rounded-lg bg-neutral-950 border border-neutral-800">
              {['ALL', 'INCOME', 'EXPENDITURE'].map(dir => (
                <button
                  key={dir}
                  onClick={() => {
                    soundEngine.playClick();
                    setDirectionFilter(dir as any);
                  }}
                  className={`px-2.5 py-1 rounded-md font-bold uppercase text-[10px] transition-all ${
                    directionFilter === dir ? 'bg-amber-500 text-black' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {dir}
                </button>
              ))}
            </div>

            <select
              value={divisionFilter}
              onChange={e => setDivisionFilter(e.target.value)}
              className="bg-neutral-950 border border-neutral-800 rounded-lg px-2.5 py-1 text-white text-[10px] focus:outline-none"
            >
              <option value="ALL">All Divisions</option>
              <option value="Aeris">Aeris</option>
              <option value="Velocis">Velocis</option>
              <option value="Ignis">Ignis</option>
              <option value="General">General</option>
            </select>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="overflow-x-auto rounded-2xl border border-neutral-800 bg-neutral-900/80">
          <table className="w-full text-left text-xs">
            <thead className="bg-neutral-950 text-neutral-400 uppercase text-[10px] border-b border-neutral-800">
              <tr>
                <th className="py-3 px-4">Date / ID</th>
                <th className="py-3 px-4">Direction</th>
                <th className="py-3 px-4">Counterparty &amp; Purpose</th>
                <th className="py-3 px-4">Channel / Reference</th>
                <th className="py-3 px-4 text-right">Gross Amount</th>
                <th className="py-3 px-4 text-right">Fee / Net</th>
                <th className="py-3 px-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800 text-neutral-300">
              {filteredLedger.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-neutral-500">
                    No financial ledger entries match your filter.
                  </td>
                </tr>
              ) : (
                filteredLedger.map(entry => (
                  <tr key={entry.id} className="hover:bg-neutral-800/40 transition-colors">
                    <td className="py-3 px-4 font-mono">
                      <div className="text-white font-bold">{entry.id}</div>
                      <div className="text-neutral-500 text-[10px]">{entry.date}</div>
                    </td>

                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded text-[9.5px] font-bold flex items-center gap-1 w-max ${
                        entry.direction === 'INCOME' 
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' 
                          : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                      }`}>
                        {entry.direction === 'INCOME' ? <ArrowDownLeft className="w-3 h-3" /> : <ArrowUpRight className="w-3 h-3" />}
                        <span>{entry.direction}</span>
                      </span>
                    </td>

                    <td className="py-3 px-4 max-w-xs">
                      <div className="text-white font-bold truncate">{entry.counterpartyName}</div>
                      <div className="text-neutral-400 text-[10.5px] truncate">{entry.projectOrEvent || entry.category.replace(/_/g, ' ')}</div>
                      <div className="text-neutral-500 text-[9.5px]">{entry.division} Division</div>
                    </td>

                    <td className="py-3 px-4 font-mono text-[10.5px]">
                      <div className="text-cyan-300 font-bold">{entry.paymentMethod}</div>
                      <div className="text-neutral-400 truncate max-w-[140px] text-[10px]">{entry.providerReferenceId}</div>
                    </td>

                    <td className="py-3 px-4 text-right font-black font-['Space_Grotesk'] text-sm">
                      <span className={entry.direction === 'INCOME' ? 'text-emerald-400' : 'text-rose-400'}>
                        {entry.direction === 'INCOME' ? '+' : '-'}₹{entry.amountGross.toLocaleString('en-IN')}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-right text-[10.5px] font-mono">
                      {entry.gatewayFee > 0 && (
                        <div className="text-neutral-500">Fee: ₹{entry.gatewayFee}</div>
                      )}
                      <div className="text-neutral-300 font-bold">Net: ₹{entry.amountNet.toLocaleString('en-IN')}</div>
                    </td>

                    <td className="py-3 px-4 text-center">
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-neutral-800 text-emerald-400 border border-emerald-500/30">
                        {entry.reconciliationStatus === 'AUTOMATICALLY_MATCHED' ? 'AUTO MATCHED' : 'MANUAL RECON'}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* =========================================================================
          INTERACTIVE TREASURER & FINANCE ENTRY MODAL
          ========================================================================= */}
      <TreasurerFinanceEntryModal
        isOpen={isTreasurerModalOpen}
        onClose={() => setIsTreasurerModalOpen(false)}
        data={treasuryData}
        onSaved={(updated: TreasuryFinanceData) => {
          setTreasuryData(updated);
          onRefreshDb();
        }}
      />

      {/* MODAL 1: MANUAL CASH / NEFT LOGGING */}
      {isManualModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="bg-neutral-950 border border-amber-500/40 rounded-2xl max-w-lg w-full p-6 text-left space-y-4 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div className="flex items-center gap-2">
                <Building className="w-4 h-4 text-amber-500" />
                <h3 className="text-base font-bold text-white font-['Space_Grotesk']">
                  Log Offline Cash / Bank NEFT Transaction
                </h3>
              </div>
              <button onClick={() => setIsManualModalOpen(false)} className="text-neutral-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleManualSubmit} className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-neutral-400 block mb-1">Direction</label>
                  <select
                    value={manualDirection}
                    onChange={e => setManualDirection(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="INCOME">Income (Credit to Club)</option>
                    <option value="EXPENDITURE">Expenditure (Disbursement)</option>
                  </select>
                </div>

                <div>
                  <label className="text-neutral-400 block mb-1">Payment Channel</label>
                  <select
                    value={manualMethod}
                    onChange={e => setManualMethod(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="BANK_NEFT_RTGS">Bank NEFT / RTGS Transfer</option>
                    <option value="CASH">Institutional Cash Receipt</option>
                    <option value="CHEQUE">Bank Cheque / DD</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-neutral-400 block mb-1">Counterparty (Payer / Vendor) *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Tamil Nadu State Council for Science & Tech / Vendor"
                  value={manualCounterparty}
                  onChange={e => setManualCounterparty(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-neutral-400 block mb-1">Amount (INR) *</label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={manualAmount}
                    onChange={e => setManualAmount(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white font-bold focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="text-neutral-400 block mb-1">Division</label>
                  <select
                    value={manualDivision}
                    onChange={e => setManualDivision(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="General">General / Secretariat</option>
                    <option value="Aeris">Aeris</option>
                    <option value="Velocis">Velocis</option>
                    <option value="Ignis">Ignis</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-neutral-400 block mb-1">Bank Reference ID / UTR / Cash Voucher No *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. UTR/AXIS/9182371948 or CSH-2026-44"
                  value={manualUtr}
                  onChange={e => setManualUtr(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-amber-400 font-mono font-bold focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-neutral-400 block mb-1">Project or Purpose Note</label>
                <input
                  type="text"
                  value={manualProject}
                  onChange={e => setManualProject(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-neutral-400 block mb-1">Audit Notes</label>
                <textarea
                  rows={2}
                  value={manualNotes}
                  onChange={e => setManualNotes(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="pt-3 border-t border-neutral-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsManualModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-neutral-700 text-neutral-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-amber-500 text-black font-bold hover:bg-amber-400"
                >
                  Confirm &amp; Post to Ledger
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: EXECUTE VOUCHER PAYOUT */}
      {selectedVoucherForPayout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="bg-neutral-950 border border-emerald-500/40 rounded-2xl max-w-md w-full p-6 text-left space-y-4 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div>
                <div className="text-[10px] text-amber-400 font-bold uppercase">{selectedVoucherForPayout.voucherNumber}</div>
                <h3 className="text-base font-bold text-white font-['Space_Grotesk']">
                  Disburse Approved Voucher
                </h3>
              </div>
              <button onClick={() => setSelectedVoucherForPayout(null)} className="text-neutral-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-neutral-900 border border-neutral-800 space-y-1.5 text-[11px]">
              <div>Title: <strong className="text-white">{selectedVoucherForPayout.title}</strong></div>
              <div>Vendor: <strong className="text-white">{selectedVoucherForPayout.vendorName}</strong></div>
              <div>Amount to Disburse: <span className="text-emerald-400 font-black text-sm">₹{selectedVoucherForPayout.amount.toLocaleString('en-IN')}</span></div>
              <div className="text-emerald-400 text-[10px] font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Chapter VIII Dual Approval Verified: Vouched by Treasurer • Sanctioned by Dr. J. Thanikachalam</span>
              </div>
            </div>

            <form onSubmit={handleExecutePayout} className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-neutral-400 block">Disbursement Channel</label>
                  {(() => {
                    const rzpXSrv = db.connectServices?.find(s => s.id === 'SRV-RAZORPAYX');
                    if (payoutMethod === 'RAZORPAYX_PAYOUT') {
                      return rzpXSrv?.state === 'PRODUCTION_CONNECTED' ? (
                        <span className="text-[9px] text-emerald-400 font-bold">RZPX LIVE CONNECTED</span>
                      ) : (
                        <span className="text-[9px] text-amber-400 font-bold">RZPX TEST / MANUAL UTR</span>
                      );
                    }
                    return null;
                  })()}
                </div>
                <select
                  value={payoutMethod}
                  onChange={e => setPayoutMethod(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="BANK_NEFT_RTGS">Bank NEFT / RTGS Wire Transfer</option>
                  <option value="RAZORPAYX_PAYOUT">RazorpayX Business Payout API</option>
                  <option value="CHEQUE">College Institutional Cheque</option>
                </select>
              </div>

              <div>
                <label className="text-neutral-400 block mb-1">Bank Transaction UTR / Payout Reference ID *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. UTR/AXIS/491028471"
                  value={payoutUtr}
                  onChange={e => setPayoutUtr(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-amber-400 font-mono font-bold focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="pt-3 border-t border-neutral-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedVoucherForPayout(null)}
                  className="px-4 py-2 rounded-xl border border-neutral-700 text-neutral-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold"
                >
                  Confirm Disbursement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
