import React, { useState } from 'react';
import { 
  Package, 
  Wrench, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Plus, 
  Search, 
  Filter, 
  Calendar, 
  User, 
  ArrowRight, 
  ShieldCheck, 
  Tag, 
  X,
  FileText
} from 'lucide-react';
import { PhoenixDatabaseSchema, checkoutAssetInDb, returnAssetInDb } from '../../../server/databaseStore';
import { PilotProfile } from '../../../types/auth';
import { soundEngine } from '../../../utils/soundEngine';
import { InventoryAsset, AssetCheckoutLog, AssetCategory } from '../../../types/erp';

interface ErpInventoryModuleProps {
  user: PilotProfile;
  db: PhoenixDatabaseSchema;
  onRefreshDb: () => void;
}

export const ErpInventoryModule: React.FC<ErpInventoryModuleProps> = ({
  user,
  db,
  onRefreshDb
}) => {
  const [activeTab, setActiveTab] = useState<'register' | 'checkouts' | 'maintenance'>('register');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  // Checkout modal state
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [selectedAssetId, setSelectedAssetId] = useState<string>('');
  const [borrowerName, setBorrowerName] = useState(user.fullName);
  const [borrowerRoll, setBorrowerRoll] = useState(user.rollNo);
  const [purpose, setPurpose] = useState('');
  const [expectedReturn, setExpectedReturn] = useState('2026-11-28');
  const [conditionNotes, setConditionNotes] = useState('');

  // Return modal state
  const [isReturnModalOpen, setIsReturnModalOpen] = useState(false);
  const [activeReturnCheckout, setActiveReturnCheckout] = useState<AssetCheckoutLog | null>(null);
  const [returnNotes, setReturnNotes] = useState('Equipment returned in verified functional working order.');

  const assets = db.assets || [];
  const checkouts = db.checkouts || [];

  const filteredAssets = assets.filter(asset => {
    const matchesSearch = asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          asset.assetCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          asset.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'ALL' || asset.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleOpenCheckout = (assetId?: string) => {
    soundEngine.playClick();
    if (assetId) setSelectedAssetId(assetId);
    else if (assets.length > 0) setSelectedAssetId(assets.find(a => a.status === 'AVAILABLE')?.id || assets[0].id);
    setIsCheckoutModalOpen(true);
  };

  const handleSubmitCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAssetId || !borrowerName || !purpose) return;
    soundEngine.playClick();
    checkoutAssetInDb({
      assetId: selectedAssetId,
      borrowerUserId: user.id,
      borrowerName,
      borrowerRollNo: borrowerRoll,
      borrowerDivision: user.division,
      purpose,
      expectedReturnDate: expectedReturn,
      approvedBy: user.email === 'jthanik@mepcoeng.ac.in' ? 'Dr. J. Thanikachalam (Faculty Coordinator)' : 'Head of Resource Management',
      conditionNotes
    });
    setIsCheckoutModalOpen(false);
    setPurpose('');
    onRefreshDb();
  };

  const handleOpenReturn = (checkout: AssetCheckoutLog) => {
    soundEngine.playClick();
    setActiveReturnCheckout(checkout);
    setIsReturnModalOpen(true);
  };

  const handleConfirmReturn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeReturnCheckout) return;
    soundEngine.playClick();
    returnAssetInDb({
      checkoutId: activeReturnCheckout.id,
      conditionNotes: returnNotes,
      inspectorName: user.fullName
    });
    setIsReturnModalOpen(false);
    setActiveReturnCheckout(null);
    onRefreshDb();
  };

  return (
    <div className="space-y-6 text-left font-mono">
      {/* Module Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-neutral-800 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono text-purple-400 uppercase tracking-widest font-bold mb-1">
            <Package className="w-4 h-4" />
            <span>MODULE E // ASSETS, EQUIPMENT &amp; RESOURCE MANAGEMENT</span>
          </div>
          <h2 className="text-2xl font-black text-white font-['Space_Grotesk']">
            Institutional Laboratory &amp; Tool Register
          </h2>
          <p className="text-xs text-neutral-400 mt-1 font-sans">
            Tracking machine tools, test equipment, rapid prototyping systems, and component stock across mechanical and avionics workshops.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => handleOpenCheckout()}
            className="px-4 py-2 rounded-xl bg-purple-500 hover:bg-purple-400 text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors cursor-pointer shadow-lg shadow-purple-950/40"
          >
            <Plus className="w-4 h-4" />
            <span>Issue / Check Out Tool</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-neutral-800 pb-3">
        {[
          { id: 'register', label: `Asset Register (${assets.length})`, icon: Package },
          { id: 'checkouts', label: `Checkouts & Logs (${checkouts.length})`, icon: Wrench },
          { id: 'maintenance', label: 'Machine-Time & Calibration', icon: Clock }
        ].map(tab => {
          const Icon = tab.icon;
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => { soundEngine.playClick(); setActiveTab(tab.id as any); }}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
                isSelected 
                  ? 'bg-purple-500 text-black shadow-lg shadow-purple-950/40' 
                  : 'bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: ASSET REGISTER */}
      {activeTab === 'register' && (
        <div className="space-y-4">
          {/* Filter Bar */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-3" />
              <input 
                type="text"
                placeholder="Search by equipment name, code, or bay location..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-neutral-900/80 border border-neutral-800 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-neutral-500 shrink-0" />
              <select
                value={selectedCategory}
                onChange={e => setSelectedCategory(e.target.value)}
                className="bg-neutral-900/80 border border-neutral-800 rounded-xl px-3 py-2.5 text-xs text-neutral-200 focus:outline-none focus:border-purple-500"
              >
                <option value="ALL">All Categories</option>
                <option value="HEAVY_MACHINERY">Heavy Machinery &amp; CNC</option>
                <option value="RAPID_PROTOTYPING">Rapid Prototyping &amp; 3D Printers</option>
                <option value="TEST_MEASUREMENT">Test &amp; Measurement</option>
                <option value="POWERTRAIN_MOTORS">Powertrain &amp; Engines</option>
                <option value="RAW_MATERIALS_STOCK">Raw Materials Stock</option>
                <option value="AVIONICS_SENSORS">Avionics &amp; Flight Computers</option>
              </select>
            </div>
          </div>

          {/* Asset Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredAssets.map(asset => {
              const isAvailable = asset.status === 'AVAILABLE';
              return (
                <div 
                  key={asset.id}
                  className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 hover:border-purple-500/40 space-y-3 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="font-mono text-neutral-500 uppercase">{asset.assetCode}</span>
                      <span className={`px-2 py-0.5 rounded font-bold ${
                        isAvailable 
                          ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30' 
                          : 'bg-amber-500/10 text-amber-300 border border-amber-500/30'
                      }`}>
                        {asset.status}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-white font-['Space_Grotesk'] leading-snug">
                      {asset.name}
                    </h4>

                    <div className="text-[11px] text-neutral-400 font-sans space-y-1">
                      <div><strong className="text-neutral-500">Model:</strong> {asset.model}</div>
                      <div><strong className="text-neutral-500">Location:</strong> {asset.location}</div>
                      <div><strong className="text-neutral-500">Value:</strong> ₹{asset.acquisitionCost.toLocaleString('en-IN')}</div>
                      {asset.notes && (
                        <div className="text-[10px] text-neutral-500 italic mt-1">{asset.notes}</div>
                      )}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between">
                    {asset.assignedUserName ? (
                      <span className="text-[10px] text-amber-400 font-mono">
                        Issued to: {asset.assignedUserName}
                      </span>
                    ) : (
                      <span className="text-[10px] text-emerald-400 font-mono">
                        Ready in Bay
                      </span>
                    )}

                    {isAvailable && (
                      <button
                        onClick={() => handleOpenCheckout(asset.id)}
                        className="px-2.5 py-1 rounded bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border border-purple-500/30 text-[10px] font-bold transition-colors cursor-pointer"
                      >
                        Check Out
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: CHECKOUTS & LOGS */}
      {activeTab === 'checkouts' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-neutral-800 bg-neutral-950 overflow-hidden">
            <div className="p-4 border-b border-neutral-800 flex items-center justify-between">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                Active Equipment Loans &amp; Return Logs
              </h3>
              <span className="text-[10px] text-neutral-400">Total Records: {checkouts.length}</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-neutral-900 text-neutral-400 text-[10px] uppercase font-mono">
                  <tr>
                    <th className="p-3">Ref ID</th>
                    <th className="p-3">Equipment</th>
                    <th className="p-3">Borrower</th>
                    <th className="p-3">Issued</th>
                    <th className="p-3">Due Date</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800 text-neutral-200">
                  {checkouts.map(chk => {
                    const isActive = chk.status === 'ACTIVE_BORROWED';
                    return (
                      <tr key={chk.id} className="hover:bg-neutral-900/40">
                        <td className="p-3 font-mono text-purple-400 font-bold">{chk.id}</td>
                        <td className="p-3">
                          <div className="font-bold text-white">{chk.assetName}</div>
                          <div className="text-[10px] text-neutral-400 font-sans">{chk.purpose}</div>
                        </td>
                        <td className="p-3">
                          <div>{chk.borrowerName} ({chk.borrowerRollNo})</div>
                          <div className="text-[10px] text-neutral-500">{chk.borrowerDivision}</div>
                        </td>
                        <td className="p-3 text-neutral-400">{chk.issuedDate}</td>
                        <td className="p-3 text-neutral-300 font-bold">{chk.expectedReturnDate}</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            isActive 
                              ? 'bg-amber-500/10 text-amber-300 border border-amber-500/30' 
                              : 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                          }`}>
                            {isActive ? 'BORROWED' : 'RETURNED'}
                          </span>
                        </td>
                        <td className="p-3 text-right">
                          {isActive ? (
                            <button
                              onClick={() => handleOpenReturn(chk)}
                              className="px-2.5 py-1 rounded bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold cursor-pointer"
                            >
                              Inspect &amp; Return
                            </button>
                          ) : (
                            <span className="text-[10px] text-neutral-500">Archived</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: MACHINE-TIME & CALIBRATION */}
      {activeTab === 'maintenance' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-neutral-950 border border-neutral-800 space-y-3">
              <h4 className="text-xs font-bold text-amber-400 uppercase tracking-widest flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>3-Axis CNC &amp; Machine-Time Calendar</span>
              </h4>
              <p className="text-xs text-neutral-300 font-sans leading-relaxed">
                Haas VF-2SS CNC slot bookings are scheduled in 4-hour shifts under supervisor clearance.
              </p>
              <div className="p-3 rounded-lg bg-neutral-900 text-xs space-y-2">
                <div className="flex justify-between text-neutral-400">
                  <span>Shift 1 (09:00 - 13:00):</span>
                  <span className="text-emerald-400 font-bold">RESERVED (VISTAAR Titanium Hubs)</span>
                </div>
                <div className="flex justify-between text-neutral-400">
                  <span>Shift 2 (14:00 - 18:00):</span>
                  <span className="text-cyan-400 font-bold">AVAILABLE (Booking Open)</span>
                </div>
                <div className="flex justify-between text-neutral-400">
                  <span>Shift 3 (18:00 - 22:00):</span>
                  <span className="text-amber-400 font-bold">AERIS (Propeller Ducts)</span>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-neutral-950 border border-neutral-800 space-y-3">
              <h4 className="text-xs font-bold text-purple-400 uppercase tracking-widest flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" />
                <span>Calibration &amp; Compliance Register</span>
              </h4>
              <p className="text-xs text-neutral-300 font-sans leading-relaxed">
                NABL certified calibrations for test &amp; measurement equipment.
              </p>
              <div className="space-y-2 text-xs">
                <div className="p-2.5 rounded-lg bg-neutral-900 flex justify-between items-center">
                  <div>
                    <div className="text-white font-bold">Fluke 190-504 ScopeMeter</div>
                    <div className="text-[10px] text-neutral-500">Serial: FLK-504-2025-99</div>
                  </div>
                  <span className="text-emerald-400 text-[10px] font-bold">VALID UNTIL DEC 2026</span>
                </div>

                <div className="p-2.5 rounded-lg bg-neutral-900 flex justify-between items-center">
                  <div>
                    <div className="text-white font-bold">Mitutoyo 0-300mm Digital Vernier</div>
                    <div className="text-[10px] text-neutral-500">Certified by Standards Lab</div>
                  </div>
                  <span className="text-emerald-400 text-[10px] font-bold">VALID UNTIL MAR 2027</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: ISSUE / CHECK OUT TOOL */}
      {isCheckoutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm select-none">
          <div className="bg-neutral-950 border border-purple-500/40 rounded-2xl max-w-lg w-full p-6 text-left space-y-4 shadow-2xl relative text-xs text-white">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center">
                  <Wrench className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white font-['Space_Grotesk']">
                    Equipment Check-Out Docket
                  </h3>
                  <span className="text-[10px] text-neutral-400">Official Laboratory Equipment Loan</span>
                </div>
              </div>
              <button onClick={() => setIsCheckoutModalOpen(false)} className="text-neutral-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitCheckout} className="space-y-3.5">
              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">
                  Select Equipment
                </label>
                <select
                  value={selectedAssetId}
                  onChange={e => setSelectedAssetId(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
                >
                  {assets.filter(a => a.status === 'AVAILABLE').map(a => (
                    <option key={a.id} value={a.id}>
                      {a.assetCode} — {a.name} ({a.location})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">Borrower Name</label>
                  <input
                    type="text"
                    value={borrowerName}
                    onChange={e => setBorrowerName(e.target.value)}
                    required
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2.5 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">Roll Number</label>
                  <input
                    type="text"
                    value={borrowerRoll}
                    onChange={e => setBorrowerRoll(e.target.value)}
                    required
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2.5 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">Specific Engineering Purpose</label>
                <input
                  type="text"
                  placeholder="e.g. Avionics bench telemetry test for Perching UAV"
                  value={purpose}
                  onChange={e => setPurpose(e.target.value)}
                  required
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2.5 text-xs text-white"
                />
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">Expected Return Date</label>
                <input
                  type="date"
                  value={expectedReturn}
                  onChange={e => setExpectedReturn(e.target.value)}
                  required
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2.5 text-xs text-white"
                />
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">Condition at Checkout</label>
                <input
                  type="text"
                  placeholder="Verified intact, calibrated, no cosmetic cracks"
                  value={conditionNotes}
                  onChange={e => setConditionNotes(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2.5 text-xs text-white"
                />
              </div>

              <div className="pt-3 border-t border-neutral-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCheckoutModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-purple-500 hover:bg-purple-400 text-black font-bold text-xs uppercase tracking-wider"
                >
                  Issue Equipment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: INSPECT & RETURN */}
      {isReturnModalOpen && activeReturnCheckout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm select-none">
          <div className="bg-neutral-950 border border-emerald-500/40 rounded-2xl max-w-md w-full p-6 text-left space-y-4 shadow-2xl relative text-xs text-white">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <h3 className="text-base font-bold text-white font-['Space_Grotesk']">
                Inspect &amp; Return Equipment
              </h3>
              <button onClick={() => setIsReturnModalOpen(false)} className="text-neutral-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleConfirmReturn} className="space-y-3.5">
              <div className="p-3 rounded-lg bg-neutral-900 space-y-1">
                <div className="font-bold text-white">{activeReturnCheckout.assetName}</div>
                <div className="text-neutral-400 text-[11px]">
                  Borrowed by: {activeReturnCheckout.borrowerName} ({activeReturnCheckout.borrowerRollNo})
                </div>
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">
                  Inspector Quality &amp; Cleanliness Notes
                </label>
                <textarea
                  rows={3}
                  value={returnNotes}
                  onChange={e => setReturnNotes(e.target.value)}
                  required
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2.5 text-xs text-white"
                />
              </div>

              <div className="pt-3 border-t border-neutral-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsReturnModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs uppercase tracking-wider"
                >
                  Confirm Return to Stock
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
