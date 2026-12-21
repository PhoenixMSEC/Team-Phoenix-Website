import React, { useState } from 'react';
import { 
  X, 
  Save, 
  DollarSign, 
  Sparkles, 
  TrendingUp, 
  ShieldCheck, 
  Package, 
  Users, 
  CheckCircle2, 
  Calendar,
  Building,
  AlertCircle
} from 'lucide-react';
import { 
  TreasuryFinanceData, 
  updateTreasuryFinanceData 
} from '../../server/treasuryFinanceStore';
import { soundEngine } from '../../utils/soundEngine';

interface TreasurerFinanceEntryModalProps {
  data: TreasuryFinanceData;
  isOpen: boolean;
  onClose: () => void;
  onSaved: (updated: TreasuryFinanceData) => void;
}

type FinanceModalTab = 'CASHFLOW' | 'BUDGET_PLANS' | 'AUDIT_PLANS' | 'INVENTORY' | 'OFFICERS';

export const TreasurerFinanceEntryModal: React.FC<TreasurerFinanceEntryModalProps> = ({
  data,
  isOpen,
  onClose,
  onSaved
}) => {
  const [activeTab, setActiveTab] = useState<FinanceModalTab>('CASHFLOW');

  // Cashflow Form State
  const [collegeGrant, setCollegeGrant] = useState(data.cashInflow.collegeGrant);
  const [sponsorships, setSponsorships] = useState(data.cashInflow.sponsorships);
  const [alumniEndowments, setAlumniEndowments] = useState(data.cashInflow.alumniEndowments);

  const [rawMaterials, setRawMaterials] = useState(data.cashOutflow.rawMaterials);
  const [cncTooling, setCncTooling] = useState(data.cashOutflow.cncToolingMachining);
  const [compReg, setCompReg] = useState(data.cashOutflow.competitionRegistration);
  const [electronics, setElectronics] = useState(data.cashOutflow.electronicsAvionics);

  const [liquidBuffer, setLiquidBuffer] = useState(data.buffer.liquidBalance);
  const [minThreshold, setMinThreshold] = useState(data.buffer.minimumReserveThreshold);

  // Budget Plans Form State
  const [aerisAlloc, setAerisAlloc] = useState(data.budgetPlans.aerisAllocation);
  const [aerisSpent, setAerisSpent] = useState(data.budgetPlans.aerisSpent);
  const [velocisAlloc, setVelocisAlloc] = useState(data.budgetPlans.velocisAllocation);
  const [velocisSpent, setVelocisSpent] = useState(data.budgetPlans.velocisSpent);
  const [ignisAlloc, setIgnisAlloc] = useState(data.budgetPlans.ignisAllocation);
  const [ignisSpent, setIgnisSpent] = useState(data.budgetPlans.ignisSpent);
  const [contingency, setContingency] = useState(data.budgetPlans.contingencyReserve);

  // Audit Plans Form State
  const [nextAuditDate, setNextAuditDate] = useState(data.auditPlans.nextAuditDate);
  const [internalAuditor, setInternalAuditor] = useState(data.auditPlans.internalAuditor);
  const [reconciledVouchers, setReconciledVouchers] = useState(data.auditPlans.reconciledVouchersCount);
  const [complianceStatus, setComplianceStatus] = useState(data.auditPlans.complianceStatus);

  // Inventory Form State
  const [assetValuation, setAssetValuation] = useState(data.inventorySummary.totalAssetValuation);
  const [activeBays, setActiveBays] = useState(data.inventorySummary.activeLabBaysCount);
  const [trackedAssets, setTrackedAssets] = useState(data.inventorySummary.criticalAssetsTrackedCount);
  const [rawStockStr, setRawStockStr] = useState(data.inventorySummary.rawMaterialsInStock.join('\n'));

  // Officers Form State
  const [treasurerName, setTreasurerName] = useState(data.treasuryOfficers.treasurer.name);
  const [treasurerPhone, setTreasurerPhone] = useState(data.treasuryOfficers.treasurer.phone);
  const [treasurerEmail, setTreasurerEmail] = useState(data.treasuryOfficers.treasurer.email);
  const [treasurerRoll, setTreasurerRoll] = useState(data.treasuryOfficers.treasurer.rollNo);

  const [headFinanceName, setHeadFinanceName] = useState(data.treasuryOfficers.headOfFinance.name);
  const [headFinancePhone, setHeadFinancePhone] = useState(data.treasuryOfficers.headOfFinance.phone);
  const [headFinanceEmail, setHeadFinanceEmail] = useState(data.treasuryOfficers.headOfFinance.email);
  const [headFinanceRoll, setHeadFinanceRoll] = useState(data.treasuryOfficers.headOfFinance.rollNo);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const calculatedInflow = collegeGrant + sponsorships + alumniEndowments;
  const calculatedOutflow = rawMaterials + cncTooling + compReg + electronics;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playSuccess();

    const updatedData: TreasuryFinanceData = {
      cashInflow: {
        totalInflow: calculatedInflow,
        collegeGrant,
        sponsorships,
        alumniEndowments,
        lastUpdated: new Date().toISOString().split('T')[0]
      },
      cashOutflow: {
        totalOutflow: calculatedOutflow,
        rawMaterials,
        cncToolingMachining: cncTooling,
        competitionRegistration: compReg,
        electronicsAvionics: electronics,
        lastDisbursementDate: new Date().toISOString().split('T')[0]
      },
      buffer: {
        ...data.buffer,
        liquidBalance: liquidBuffer,
        minimumReserveThreshold: minThreshold,
        status: liquidBuffer >= minThreshold ? 'OPTIMAL' : 'CRITICAL_BUFFER'
      },
      budgetPlans: {
        aerisAllocation: aerisAlloc,
        aerisSpent,
        velocisAllocation: velocisAlloc,
        velocisSpent,
        ignisAllocation: ignisAlloc,
        ignisSpent,
        contingencyReserve: contingency
      },
      auditPlans: {
        ...data.auditPlans,
        nextAuditDate,
        internalAuditor,
        reconciledVouchersCount: reconciledVouchers,
        complianceStatus
      },
      inventorySummary: {
        ...data.inventorySummary,
        totalAssetValuation: assetValuation,
        activeLabBaysCount: activeBays,
        criticalAssetsTrackedCount: trackedAssets,
        rawMaterialsInStock: rawStockStr.split('\n').map(s => s.trim()).filter(Boolean)
      },
      treasuryOfficers: {
        treasurer: {
          ...data.treasuryOfficers.treasurer,
          name: treasurerName.trim(),
          phone: treasurerPhone.trim(),
          email: treasurerEmail.trim(),
          rollNo: treasurerRoll.trim()
        },
        headOfFinance: {
          ...data.treasuryOfficers.headOfFinance,
          name: headFinanceName.trim(),
          phone: headFinancePhone.trim(),
          email: headFinanceEmail.trim(),
          rollNo: headFinanceRoll.trim()
        }
      }
    };

    updateTreasuryFinanceData(updatedData);
    onSaved(updatedData);
    setToastMessage('✓ Collegiate Treasury, Inflow/Outflow & Audit plans successfully updated and broadcasted!');
    setTimeout(() => {
      setToastMessage(null);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 font-mono">
      <div className="w-full max-w-3xl bg-[#0F131F] border border-white/20 rounded-3xl shadow-2xl overflow-hidden flex flex-col text-left max-h-[90vh] animate-fade-in">
        
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-white/10 flex items-center justify-between bg-black/40">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-400 mb-1">
              <Sparkles className="w-4 h-4" />
              <span>TREASURER • FINANCIAL LEDGER INGESTION PORTAL</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-white tracking-wide">
              Manage Treasury, Cashflow, Budget &amp; Audit Plans
            </h3>
          </div>

          <button 
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/50 hover:text-white transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1.5 px-5 py-2.5 bg-black/30 border-b border-white/10 overflow-x-auto text-xs">
          <button
            type="button"
            onClick={() => setActiveTab('CASHFLOW')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'CASHFLOW' ? 'bg-emerald-500 text-black shadow-md' : 'text-white/60 hover:text-white'
            }`}
          >
            <DollarSign className="w-3.5 h-3.5" />
            <span>Inflow / Outflow / Buffer</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('BUDGET_PLANS')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'BUDGET_PLANS' ? 'bg-emerald-500 text-black shadow-md' : 'text-white/60 hover:text-white'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Budget Plans</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('AUDIT_PLANS')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'AUDIT_PLANS' ? 'bg-emerald-500 text-black shadow-md' : 'text-white/60 hover:text-white'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Audit &amp; Compliance</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('INVENTORY')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'INVENTORY' ? 'bg-emerald-500 text-black shadow-md' : 'text-white/60 hover:text-white'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            <span>Inventory Assets</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('OFFICERS')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'OFFICERS' ? 'bg-emerald-500 text-black shadow-md' : 'text-white/60 hover:text-white'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Finance Officers</span>
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
          
          {toastMessage && (
            <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>{toastMessage}</span>
            </div>
          )}

          {/* TAB 1: CASHFLOW */}
          {activeTab === 'CASHFLOW' && (
            <div className="space-y-4 animate-fade-in text-xs">
              <div className="text-white/60 font-sans">
                Enter total cash inflow receipts, verified disbursement outflows, and liquid buffer reserve.
              </div>

              {/* Inflow Section */}
              <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-3">
                <div className="flex items-center justify-between font-bold">
                  <span className="text-emerald-400 uppercase tracking-wider text-[11px]">1. Cash Inflow Receipts</span>
                  <span className="text-white text-sm font-mono">Total: ₹{calculatedInflow.toLocaleString('en-IN')}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-white/50 text-[10px] mb-1">College Management Grant (₹)</label>
                    <input 
                      type="number"
                      min="0"
                      step="1000"
                      value={collegeGrant}
                      onChange={(e) => setCollegeGrant(parseInt(e.target.value) || 0)}
                      className="w-full px-2.5 py-1.5 bg-black/50 border border-white/15 rounded-lg text-white font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-white/50 text-[10px] mb-1">Corporate Sponsorships (₹)</label>
                    <input 
                      type="number"
                      min="0"
                      step="1000"
                      value={sponsorships}
                      onChange={(e) => setSponsorships(parseInt(e.target.value) || 0)}
                      className="w-full px-2.5 py-1.5 bg-black/50 border border-white/15 rounded-lg text-white font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-white/50 text-[10px] mb-1">Alumni Endowments (₹)</label>
                    <input 
                      type="number"
                      min="0"
                      step="1000"
                      value={alumniEndowments}
                      onChange={(e) => setAlumniEndowments(parseInt(e.target.value) || 0)}
                      className="w-full px-2.5 py-1.5 bg-black/50 border border-white/15 rounded-lg text-white font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Outflow Section */}
              <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-3">
                <div className="flex items-center justify-between font-bold">
                  <span className="text-orange-400 uppercase tracking-wider text-[11px]">2. Cash Outflow Disbursements</span>
                  <span className="text-white text-sm font-mono">Total: ₹{calculatedOutflow.toLocaleString('en-IN')}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-white/50 text-[10px] mb-1">Raw Materials (₹)</label>
                    <input 
                      type="number"
                      min="0"
                      step="1000"
                      value={rawMaterials}
                      onChange={(e) => setRawMaterials(parseInt(e.target.value) || 0)}
                      className="w-full px-2.5 py-1.5 bg-black/50 border border-white/15 rounded-lg text-white font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-white/50 text-[10px] mb-1">CNC Tooling &amp; Machining (₹)</label>
                    <input 
                      type="number"
                      min="0"
                      step="1000"
                      value={cncTooling}
                      onChange={(e) => setCncTooling(parseInt(e.target.value) || 0)}
                      className="w-full px-2.5 py-1.5 bg-black/50 border border-white/15 rounded-lg text-white font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-white/50 text-[10px] mb-1">Registration Fees (₹)</label>
                    <input 
                      type="number"
                      min="0"
                      step="1000"
                      value={compReg}
                      onChange={(e) => setCompReg(parseInt(e.target.value) || 0)}
                      className="w-full px-2.5 py-1.5 bg-black/50 border border-white/15 rounded-lg text-white font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-white/50 text-[10px] mb-1">Avionics &amp; Electronics (₹)</label>
                    <input 
                      type="number"
                      min="0"
                      step="1000"
                      value={electronics}
                      onChange={(e) => setElectronics(parseInt(e.target.value) || 0)}
                      className="w-full px-2.5 py-1.5 bg-black/50 border border-white/15 rounded-lg text-white font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Buffer Section */}
              <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-3">
                <span className="text-cyan-400 font-bold uppercase tracking-wider text-[11px] block">
                  3. Available Buffer &amp; Liquid Reserve
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-white/50 text-[10px] mb-1">Current Liquid Buffer Balance (₹ INR)</label>
                    <input 
                      type="number"
                      min="0"
                      step="1000"
                      value={liquidBuffer}
                      onChange={(e) => setLiquidBuffer(parseInt(e.target.value) || 0)}
                      className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-lg text-emerald-400 font-mono font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-white/50 text-[10px] mb-1">Emergency Minimum Reserve Threshold (₹ INR)</label>
                    <input 
                      type="number"
                      min="0"
                      step="1000"
                      value={minThreshold}
                      onChange={(e) => setMinThreshold(parseInt(e.target.value) || 0)}
                      className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-lg text-white font-mono"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: BUDGET PLANS */}
          {activeTab === 'BUDGET_PLANS' && (
            <div className="space-y-4 animate-fade-in text-xs">
              <div className="text-white/60 font-sans">
                Set divisional budget allocations and track expenditure burn rates.
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Aeris */}
                <div className="p-4 rounded-xl bg-black/40 border border-cyan-500/30 space-y-2">
                  <div className="font-bold text-cyan-400">Phoenix Aeris (UAV)</div>
                  <div>
                    <label className="block text-[10px] text-white/50 mb-0.5">Allocated (₹)</label>
                    <input 
                      type="number"
                      value={aerisAlloc}
                      onChange={(e) => setAerisAlloc(parseInt(e.target.value) || 0)}
                      className="w-full px-2 py-1 bg-black/50 border border-white/10 rounded text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-white/50 mb-0.5">Spent (₹)</label>
                    <input 
                      type="number"
                      value={aerisSpent}
                      onChange={(e) => setAerisSpent(parseInt(e.target.value) || 0)}
                      className="w-full px-2 py-1 bg-black/50 border border-white/10 rounded text-white font-mono"
                    />
                  </div>
                </div>

                {/* Velocis */}
                <div className="p-4 rounded-xl bg-black/40 border border-orange-500/30 space-y-2">
                  <div className="font-bold text-orange-400">Phoenix Velocis (BAJA)</div>
                  <div>
                    <label className="block text-[10px] text-white/50 mb-0.5">Allocated (₹)</label>
                    <input 
                      type="number"
                      value={velocisAlloc}
                      onChange={(e) => setVelocisAlloc(parseInt(e.target.value) || 0)}
                      className="w-full px-2 py-1 bg-black/50 border border-white/10 rounded text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-white/50 mb-0.5">Spent (₹)</label>
                    <input 
                      type="number"
                      value={velocisSpent}
                      onChange={(e) => setVelocisSpent(parseInt(e.target.value) || 0)}
                      className="w-full px-2 py-1 bg-black/50 border border-white/10 rounded text-white font-mono"
                    />
                  </div>
                </div>

                {/* Ignis */}
                <div className="p-4 rounded-xl bg-black/40 border border-amber-500/30 space-y-2">
                  <div className="font-bold text-amber-400">Phoenix Ignis (Robotics)</div>
                  <div>
                    <label className="block text-[10px] text-white/50 mb-0.5">Allocated (₹)</label>
                    <input 
                      type="number"
                      value={ignisAlloc}
                      onChange={(e) => setIgnisAlloc(parseInt(e.target.value) || 0)}
                      className="w-full px-2 py-1 bg-black/50 border border-white/10 rounded text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-white/50 mb-0.5">Spent (₹)</label>
                    <input 
                      type="number"
                      value={ignisSpent}
                      onChange={(e) => setIgnisSpent(parseInt(e.target.value) || 0)}
                      className="w-full px-2 py-1 bg-black/50 border border-white/10 rounded text-white font-mono"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-white/70 font-bold mb-1">General Contingency Reserve (₹)</label>
                <input 
                  type="number"
                  value={contingency}
                  onChange={(e) => setContingency(parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white font-mono"
                />
              </div>
            </div>
          )}

          {/* TAB 3: AUDIT PLANS */}
          {activeTab === 'AUDIT_PLANS' && (
            <div className="space-y-4 animate-fade-in text-xs">
              <div className="text-white/60 font-sans">
                Schedule internal audits, reconcile vouchers, and log institutional compliance.
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white/70 font-bold mb-1">Next Internal Audit Date</label>
                  <input 
                    type="date"
                    value={nextAuditDate}
                    onChange={(e) => setNextAuditDate(e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-white/70 font-bold mb-1">Internal Auditor Officer</label>
                  <input 
                    type="text"
                    value={internalAuditor}
                    onChange={(e) => setInternalAuditor(e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white font-sans"
                  />
                </div>

                <div>
                  <label className="block text-white/70 font-bold mb-1">Reconciled Vouchers Count</label>
                  <input 
                    type="number"
                    value={reconciledVouchers}
                    onChange={(e) => setReconciledVouchers(parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-white/70 font-bold mb-1">Compliance Status</label>
                  <select
                    value={complianceStatus}
                    onChange={(e) => setComplianceStatus(e.target.value as any)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white"
                  >
                    <option value="100% RECONCILED">100% RECONCILED (All Vouchers Clear)</option>
                    <option value="UNDER_REVIEW">UNDER REVIEW (Audits in-progress)</option>
                    <option value="ACTION_REQUIRED">ACTION REQUIRED (Discrepancy Flagged)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: INVENTORY */}
          {activeTab === 'INVENTORY' && (
            <div className="space-y-4 animate-fade-in text-xs">
              <div className="text-white/60 font-sans">
                Update shop floor equipment cells, tracked machinery valuation, and in-stock raw materials.
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-white/50 text-[10px] mb-1">Total Asset Valuation (₹ INR)</label>
                  <input 
                    type="number"
                    value={assetValuation}
                    onChange={(e) => setAssetValuation(parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-white/50 text-[10px] mb-1">Active Machine Cells</label>
                  <input 
                    type="number"
                    value={activeBays}
                    onChange={(e) => setActiveBays(parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-white/50 text-[10px] mb-1">Critical Assets Tracked</label>
                  <input 
                    type="number"
                    value={trackedAssets}
                    onChange={(e) => setTrackedAssets(parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-white/70 font-bold mb-1">Raw Materials In Stock (One per line)</label>
                <textarea 
                  rows={4}
                  value={rawStockStr}
                  onChange={(e) => setRawStockStr(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white font-sans outline-none resize-none"
                />
              </div>
            </div>
          )}

          {/* TAB 5: OFFICERS */}
          {activeTab === 'OFFICERS' && (
            <div className="space-y-4 animate-fade-in text-xs">
              <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-3">
                <span className="font-bold text-emerald-400 block uppercase tracking-wider text-[11px]">
                  Treasurer • Chief Financial Officer
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] text-white/50 mb-0.5">Full Name</label>
                    <input 
                      type="text"
                      value={treasurerName}
                      onChange={(e) => setTreasurerName(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-black/50 border border-white/10 rounded-lg text-white font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-white/50 mb-0.5">Direct Phone</label>
                    <input 
                      type="text"
                      value={treasurerPhone}
                      onChange={(e) => setTreasurerPhone(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-black/50 border border-white/10 rounded-lg text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-white/50 mb-0.5">Collegiate Email</label>
                    <input 
                      type="email"
                      value={treasurerEmail}
                      onChange={(e) => setTreasurerEmail(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-black/50 border border-white/10 rounded-lg text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-white/50 mb-0.5">Roll No</label>
                    <input 
                      type="text"
                      value={treasurerRoll}
                      onChange={(e) => setTreasurerRoll(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-black/50 border border-white/10 rounded-lg text-white font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-3">
                <span className="font-bold text-cyan-400 block uppercase tracking-wider text-[11px]">
                  Head of Finance • Internal Auditor
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] text-white/50 mb-0.5">Full Name</label>
                    <input 
                      type="text"
                      value={headFinanceName}
                      onChange={(e) => setHeadFinanceName(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-black/50 border border-white/10 rounded-lg text-white font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-white/50 mb-0.5">Direct Phone</label>
                    <input 
                      type="text"
                      value={headFinancePhone}
                      onChange={(e) => setHeadFinancePhone(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-black/50 border border-white/10 rounded-lg text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-white/50 mb-0.5">Collegiate Email</label>
                    <input 
                      type="email"
                      value={headFinanceEmail}
                      onChange={(e) => setHeadFinanceEmail(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-black/50 border border-white/10 rounded-lg text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-white/50 mb-0.5">Roll No</label>
                    <input 
                      type="text"
                      value={headFinanceRoll}
                      onChange={(e) => setHeadFinanceRoll(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-black/50 border border-white/10 rounded-lg text-white font-mono"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Footer Save */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 text-xs font-bold font-mono uppercase"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold font-mono uppercase tracking-wider shadow-lg flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Save &amp; Broadcast Financial State</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
