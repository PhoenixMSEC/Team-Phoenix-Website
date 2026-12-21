import React, { useState } from 'react';
import { 
  X, 
  Save, 
  Sparkles, 
  User, 
  TrendingUp, 
  DollarSign, 
  Calendar, 
  Wrench, 
  CheckCircle2, 
  Plus, 
  Trash2,
  Cpu,
  Plane,
  Car,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { 
  DivisionId, 
  DivisionTeamData, 
  updateDivisionTeamData 
} from '../../server/divisionIntelligenceStore';
import { soundEngine } from '../../utils/soundEngine';

interface CaptainDataEntryModalProps {
  division: DivisionTeamData;
  isOpen: boolean;
  onClose: () => void;
  onSaved: (updated: DivisionTeamData) => void;
}

type ModalTab = 'CAPTAIN' | 'SPRINTS' | 'SUBSYSTEMS' | 'BUDGET' | 'MILESTONES';

export const CaptainDataEntryModal: React.FC<CaptainDataEntryModalProps> = ({
  division,
  isOpen,
  onClose,
  onSaved
}) => {
  const [activeTab, setActiveTab] = useState<ModalTab>('CAPTAIN');

  // Form State initialized with current division data
  const [captainName, setCaptainName] = useState(division.captain.name);
  const [captainRole, setCaptainRole] = useState(division.captain.role);
  const [captainRollNo, setCaptainRollNo] = useState(division.captain.rollNo);
  const [captainDept, setCaptainDept] = useState(division.captain.department);
  const [captainEmail, setCaptainEmail] = useState(division.captain.email);
  const [captainPhone, setCaptainPhone] = useState(division.captain.phone);
  const [captainLabBase, setCaptainLabBase] = useState(division.captain.labBase);
  const [captainStatus, setCaptainStatus] = useState(division.captain.status);

  // Overall & Sprints
  const [overallPct, setOverallPct] = useState(division.overallPct);
  const [sprintPoints, setSprintPoints] = useState([...division.sprintPoints]);

  // Subsystems
  const [subsystems, setSubsystems] = useState([...division.subsystems]);

  // Budget
  const [allocatedBudget, setAllocatedBudget] = useState(division.budget.allocated);
  const [spentBudget, setSpentBudget] = useState(division.budget.spent);
  const [vendorsStr, setVendorsStr] = useState(division.budget.primaryVendors.join(', '));

  // Milestones
  const [milestones, setMilestones] = useState([...division.milestones]);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  // Handle Save
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playSuccess();

    const updatedData: Partial<DivisionTeamData> = {
      overallPct,
      captain: {
        ...division.captain,
        name: captainName.trim(),
        role: captainRole.trim(),
        rollNo: captainRollNo.trim(),
        department: captainDept.trim(),
        email: captainEmail.trim(),
        phone: captainPhone.trim(),
        labBase: captainLabBase.trim(),
        status: captainStatus.trim()
      },
      sprintPoints,
      subsystems,
      budget: {
        allocated: allocatedBudget,
        spent: spentBudget,
        liquidRemaining: Math.max(0, allocatedBudget - spentBudget),
        primaryVendors: vendorsStr.split(',').map(s => s.trim()).filter(Boolean)
      },
      milestones
    };

    const newAll = updateDivisionTeamData(division.id, updatedData);
    onSaved(newAll[division.id]);
    setToastMessage(`✓ ${division.name} operational intelligence successfully updated and broadcasted!`);
    setTimeout(() => {
      setToastMessage(null);
      onClose();
    }, 1200);
  };

  // Subsystem handlers
  const handleUpdateSubsystem = (index: number, field: string, value: any) => {
    setSubsystems(prev => {
      const copy = [...prev];
      copy[index] = { ...copy[index], [field]: value };
      return copy;
    });
  };

  const handleAddSubsystem = () => {
    setSubsystems(prev => [
      ...prev,
      {
        name: 'New Subsystem Module',
        pct: 50,
        status: 'In Development',
        leadComponent: 'Hardware Prototype'
      }
    ]);
  };

  const handleRemoveSubsystem = (index: number) => {
    if (subsystems.length <= 1) return;
    setSubsystems(prev => prev.filter((_, i) => i !== index));
  };

  // Sprint handlers
  const handleUpdateSprint = (index: number, field: string, value: any) => {
    setSprintPoints(prev => {
      const copy = [...prev];
      copy[index] = { ...copy[index], [field]: value };
      return copy;
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 font-mono">
      <div className="w-full max-w-3xl bg-[#0F131F] border border-white/20 rounded-3xl shadow-2xl overflow-hidden flex flex-col text-left max-h-[90vh] animate-fade-in">
        
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-white/10 flex items-center justify-between bg-black/40">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold mb-1" style={{ color: division.accentColor }}>
              <Sparkles className="w-4 h-4" />
              <span>CAPTAIN • DIVISION DATA INGESTION SUITE</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-white tracking-wide">
              Update {division.name} Intelligence &amp; Progress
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
            onClick={() => setActiveTab('CAPTAIN')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'CAPTAIN' ? 'bg-amber-500 text-black shadow-md' : 'text-white/60 hover:text-white'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Captain Contacts</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('SPRINTS')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'SPRINTS' ? 'bg-amber-500 text-black shadow-md' : 'text-white/60 hover:text-white'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Sprint Velocity Curve</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('SUBSYSTEMS')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'SUBSYSTEMS' ? 'bg-amber-500 text-black shadow-md' : 'text-white/60 hover:text-white'
            }`}
          >
            <Wrench className="w-3.5 h-3.5" />
            <span>Subsystems ({subsystems.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('BUDGET')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'BUDGET' ? 'bg-amber-500 text-black shadow-md' : 'text-white/60 hover:text-white'
            }`}
          >
            <DollarSign className="w-3.5 h-3.5" />
            <span>Division Budget</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('MILESTONES')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'MILESTONES' ? 'bg-amber-500 text-black shadow-md' : 'text-white/60 hover:text-white'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Deadlines</span>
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

          {/* TAB 1: CAPTAIN CONTACTS */}
          {activeTab === 'CAPTAIN' && (
            <div className="space-y-4 animate-fade-in text-xs">
              <div className="text-white/60 font-sans">
                Update the official Captain / Lead contact credentials for <strong className="text-white">{division.name}</strong>. These details will be public on the leadership desk.
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white/70 font-bold mb-1">Captain Full Name</label>
                  <input 
                    type="text"
                    value={captainName}
                    onChange={(e) => setCaptainName(e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white outline-none focus:border-amber-400 font-sans"
                    required
                  />
                </div>

                <div>
                  <label className="block text-white/70 font-bold mb-1">Official Designation</label>
                  <input 
                    type="text"
                    value={captainRole}
                    onChange={(e) => setCaptainRole(e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white outline-none focus:border-amber-400 font-sans"
                    required
                  />
                </div>

                <div>
                  <label className="block text-white/70 font-bold mb-1">Direct Phone / Mobile</label>
                  <input 
                    type="text"
                    value={captainPhone}
                    onChange={(e) => setCaptainPhone(e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white outline-none focus:border-amber-400"
                    placeholder="+91 94432 56789"
                    required
                  />
                </div>

                <div>
                  <label className="block text-white/70 font-bold mb-1">Collegiate Email</label>
                  <input 
                    type="email"
                    value={captainEmail}
                    onChange={(e) => setCaptainEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white outline-none focus:border-amber-400"
                    placeholder="captain@mepcoeng.ac.in"
                    required
                  />
                </div>

                <div>
                  <label className="block text-white/70 font-bold mb-1">College Roll Number</label>
                  <input 
                    type="text"
                    value={captainRollNo}
                    onChange={(e) => setCaptainRollNo(e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white outline-none focus:border-amber-400"
                    required
                  />
                </div>

                <div>
                  <label className="block text-white/70 font-bold mb-1">Department</label>
                  <input 
                    type="text"
                    value={captainDept}
                    onChange={(e) => setCaptainDept(e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white outline-none focus:border-amber-400 font-sans"
                    required
                  />
                </div>

                <div>
                  <label className="block text-white/70 font-bold mb-1">Workshop Station / Lab Base</label>
                  <input 
                    type="text"
                    value={captainLabBase}
                    onChange={(e) => setCaptainLabBase(e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white outline-none focus:border-amber-400 font-sans"
                    required
                  />
                </div>

                <div>
                  <label className="block text-white/70 font-bold mb-1">Active Duty Status</label>
                  <select
                    value={captainStatus}
                    onChange={(e) => setCaptainStatus(e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white outline-none focus:border-amber-400"
                  >
                    <option value="ACTIVE ON SHOP FLOOR">ACTIVE ON SHOP FLOOR</option>
                    <option value="ACTIVE IN FLIGHT BAY">ACTIVE IN FLIGHT BAY</option>
                    <option value="ACTIVE IN EMBEDDED LAB">ACTIVE IN EMBEDDED LAB</option>
                    <option value="IN CAD/FEA DESIGN REVIEW">IN CAD/FEA DESIGN REVIEW</option>
                    <option value="ON TRACK TESTING RUNS">ON TRACK TESTING RUNS</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: SPRINTS & OVERALL PROGRESS */}
          {activeTab === 'SPRINTS' && (
            <div className="space-y-5 animate-fade-in text-xs">
              <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="font-bold text-white text-sm">Overall Platform Completion</label>
                  <span className="text-xl font-black font-mono" style={{ color: division.accentColor }}>
                    {overallPct}%
                  </span>
                </div>
                <input 
                  type="range"
                  min="0"
                  max="100"
                  step="0.5"
                  value={overallPct}
                  onChange={(e) => setOverallPct(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div className="space-y-3">
                <div className="font-bold text-white uppercase tracking-wider text-[11px]">
                  Sprint Velocity Progression (S1 - S6)
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {sprintPoints.map((sp, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.08] space-y-2">
                      <div className="flex items-center justify-between font-bold text-white">
                        <span>{sp.sprint}</span>
                        <span className="font-mono" style={{ color: division.accentColor }}>{sp.actual}% Actual</span>
                      </div>

                      <input 
                        type="text"
                        value={sp.focus}
                        onChange={(e) => handleUpdateSprint(idx, 'focus', e.target.value)}
                        placeholder="Sprint focus objective"
                        className="w-full px-2.5 py-1 bg-black/50 border border-white/10 rounded-lg text-[11px] text-white outline-none font-sans"
                      />

                      <div className="flex items-center gap-2">
                        <label className="text-white/50 text-[10px]">Actual %:</label>
                        <input 
                          type="number"
                          min="0"
                          max="100"
                          value={sp.actual}
                          onChange={(e) => handleUpdateSprint(idx, 'actual', parseInt(e.target.value) || 0)}
                          className="w-20 px-2 py-0.5 bg-black/50 border border-white/10 rounded-lg text-white font-mono text-xs"
                        />

                        <label className="flex items-center gap-1.5 ml-auto text-white/70 text-[11px] cursor-pointer">
                          <input 
                            type="checkbox"
                            checked={!!sp.completed}
                            onChange={(e) => handleUpdateSprint(idx, 'completed', e.target.checked)}
                            className="accent-emerald-500"
                          />
                          <span>Done</span>
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SUBSYSTEMS */}
          {activeTab === 'SUBSYSTEMS' && (
            <div className="space-y-4 animate-fade-in text-xs">
              <div className="flex items-center justify-between">
                <span className="text-white/60 font-sans">
                  Define technical subsystems, progress metrics, and verified engineering statuses.
                </span>
                <button
                  type="button"
                  onClick={handleAddSubsystem}
                  className="px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Subsystem</span>
                </button>
              </div>

              <div className="space-y-3">
                {subsystems.map((sub, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <input 
                        type="text"
                        value={sub.name}
                        onChange={(e) => handleUpdateSubsystem(idx, 'name', e.target.value)}
                        placeholder="Subsystem name"
                        className="flex-1 px-3 py-1.5 bg-black/60 border border-white/15 rounded-lg text-white font-bold font-sans text-xs outline-none"
                      />

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-bold text-sm font-mono" style={{ color: division.accentColor }}>
                          {sub.pct}%
                        </span>
                        {subsystems.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveSubsystem(idx)}
                            className="text-white/30 hover:text-red-400 p-1 rounded"
                            title="Remove Subsystem"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <div>
                        <label className="block text-[10px] text-white/50 mb-0.5">Completion %</label>
                        <input 
                          type="number"
                          min="0"
                          max="100"
                          value={sub.pct}
                          onChange={(e) => handleUpdateSubsystem(idx, 'pct', parseInt(e.target.value) || 0)}
                          className="w-full px-2.5 py-1 bg-black/50 border border-white/10 rounded-lg text-white font-mono text-xs"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] text-white/50 mb-0.5">Status Label</label>
                        <input 
                          type="text"
                          value={sub.status}
                          onChange={(e) => handleUpdateSubsystem(idx, 'status', e.target.value)}
                          placeholder="e.g. TIG Weld Verified"
                          className="w-full px-2.5 py-1 bg-black/50 border border-white/10 rounded-lg text-white text-xs font-sans"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] text-white/50 mb-0.5">Lead Component Spec</label>
                        <input 
                          type="text"
                          value={sub.leadComponent}
                          onChange={(e) => handleUpdateSubsystem(idx, 'leadComponent', e.target.value)}
                          placeholder="e.g. 4130 Tubes 1.25 OD"
                          className="w-full px-2.5 py-1 bg-black/50 border border-white/10 rounded-lg text-white text-xs font-sans"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: BUDGET */}
          {activeTab === 'BUDGET' && (
            <div className="space-y-4 animate-fade-in text-xs">
              <div className="text-white/60 font-sans">
                Update divisional treasury allocation and authorized expenditure logs.
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white/70 font-bold mb-1">Total Divisional Budget Allocation (₹ INR)</label>
                  <input 
                    type="number"
                    min="1000"
                    step="1000"
                    value={allocatedBudget}
                    onChange={(e) => setAllocatedBudget(parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white font-mono outline-none focus:border-amber-400"
                    required
                  />
                </div>

                <div>
                  <label className="block text-white/70 font-bold mb-1">Total Verified Expenditure (₹ INR)</label>
                  <input 
                    type="number"
                    min="0"
                    step="1000"
                    value={spentBudget}
                    onChange={(e) => setSpentBudget(parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white font-mono outline-none focus:border-amber-400"
                    required
                  />
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between">
                <span className="text-white/60">Estimated Liquid Balance:</span>
                <span className="text-emerald-400 font-bold text-base font-mono">
                  ₹{Math.max(0, allocatedBudget - spentBudget).toLocaleString('en-IN')}
                </span>
              </div>

              <div>
                <label className="block text-white/70 font-bold mb-1">Primary Partner Vendors (Comma-separated)</label>
                <input 
                  type="text"
                  value={vendorsStr}
                  onChange={(e) => setVendorsStr(e.target.value)}
                  placeholder="e.g. Tube Investments of India, Phillips Machine Tools, Wilwood"
                  className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white font-sans outline-none focus:border-amber-400"
                />
              </div>
            </div>
          )}

          {/* TAB 5: MILESTONES */}
          {activeTab === 'MILESTONES' && (
            <div className="space-y-4 animate-fade-in text-xs">
              <div className="text-white/60 font-sans">
                Manage upcoming checkpoints, inspection dates, and competition countdowns.
              </div>

              <div className="space-y-3">
                {milestones.map((m, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-black/40 border border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2 space-y-1">
                      <label className="block text-[10px] text-white/50">Checkpoint Title</label>
                      <input 
                        type="text"
                        value={m.title}
                        onChange={(e) => {
                          const copy = [...milestones];
                          copy[idx].title = e.target.value;
                          setMilestones(copy);
                        }}
                        className="w-full px-2.5 py-1 bg-black/60 border border-white/15 rounded-lg text-white font-sans text-xs outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[10px] text-white/50">Due Date</label>
                      <input 
                        type="date"
                        value={m.date}
                        onChange={(e) => {
                          const copy = [...milestones];
                          copy[idx].date = e.target.value;
                          setMilestones(copy);
                        }}
                        className="w-full px-2.5 py-1 bg-black/60 border border-white/15 rounded-lg text-white font-mono text-xs outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Footer Submit Buttons */}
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
              className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold font-mono uppercase tracking-wider shadow-lg flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Save &amp; Broadcast Intelligence</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
