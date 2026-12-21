import React, { useState } from 'react';
import { 
  Rocket, 
  Cpu, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  Layers, 
  Compass, 
  FileText, 
  DollarSign, 
  ChevronRight, 
  Plus, 
  Clock, 
  ExternalLink,
  X
} from 'lucide-react';
import { PhoenixDatabaseSchema, updateProjectGatewayInDb, updateBomItemInDb } from '../../../server/databaseStore';
import { PilotProfile } from '../../../types/auth';
import { soundEngine } from '../../../utils/soundEngine';
import { ProjectBomItem } from '../../../types/erp';

interface ErpProjectsModuleProps {
  user: PilotProfile;
  db: PhoenixDatabaseSchema;
  onRefreshDb: () => void;
}

export const ErpProjectsModule: React.FC<ErpProjectsModuleProps> = ({
  user,
  db,
  onRefreshDb
}) => {
  const [activeTab, setActiveTab] = useState<'portfolio' | 'gateways' | 'bom'>('portfolio');
  const [selectedProjectId, setSelectedProjectId] = useState<string>('PROJ-AERIS-01');

  // BOM Form modal
  const [isBomModalOpen, setIsBomModalOpen] = useState(false);
  const [bomPartName, setBomPartName] = useState('');
  const [bomSpec, setBomSpec] = useState('');
  const [bomQty, setBomQty] = useState(1);
  const [bomCost, setBomCost] = useState(1000);
  const [bomVendor, setBomVendor] = useState('');
  const [bomSubsystem, setBomSubsystem] = useState('Avionics');

  const projects = db.projects || [];
  const bomItems = db.bomItems || [];

  const isTechnicalAuthority = user.officeBearerRoleId === 'head-technical-affairs' || 
                               user.role.toLowerCase().includes('captain') || 
                               user.email === 'jthanik@mepcoeng.ac.in';

  const handleToggleGate = (projectId: string, gate: 'pdr' | 'cdr', currentStatus: string) => {
    soundEngine.playClick();
    const nextStatus = currentStatus === 'APPROVED' ? 'REVISIONS_REQUESTED' : 'APPROVED';
    updateProjectGatewayInDb(projectId, gate, nextStatus as any, `${user.fullName} (${user.role})`);
    onRefreshDb();
  };

  const handleAddBomItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bomPartName || !bomVendor) return;
    soundEngine.playClick();

    const currentProject = projects.find(p => p.id === selectedProjectId) || projects[0];

    const newBom: ProjectBomItem = {
      id: `BOM-${Date.now().toString().slice(-4)}`,
      projectId: currentProject.id,
      projectTitle: currentProject.title,
      division: currentProject.division,
      subsystem: bomSubsystem,
      componentName: bomPartName,
      specification: bomSpec,
      quantity: bomQty,
      unitCost: bomCost,
      totalCost: bomQty * bomCost,
      vendor: bomVendor,
      leadTimeWeeks: 2,
      status: 'QUOTATION_VERIFIED'
    };

    updateBomItemInDb(newBom);
    setIsBomModalOpen(false);
    setBomPartName('');
    setBomSpec('');
    onRefreshDb();
  };

  return (
    <div className="space-y-6 text-left font-mono">
      {/* Module Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-neutral-800 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-widest font-bold mb-1">
            <Cpu className="w-4 h-4" />
            <span>MODULE C // ENGINEERING, PROJECTS &amp; R&amp;D GOVERNANCE</span>
          </div>
          <h2 className="text-2xl font-black text-white font-['Space_Grotesk']">
            Capstone Engineering Projects &amp; PDR/CDR Gateways
          </h2>
          <p className="text-xs text-neutral-400 mt-1 font-sans">
            Managing technical Preliminary &amp; Critical Design Reviews, FEA stress safety factors, and Bill of Materials across divisions.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {isTechnicalAuthority && (
            <span className="text-xs px-3 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              SCRUTINEERING AUTHORITY ACTIVE
            </span>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-neutral-800 pb-3">
        {[
          { id: 'portfolio', label: `Project Undertakings (${projects.length})`, icon: Rocket },
          { id: 'gateways', label: 'PDR & CDR Review Gateways', icon: ShieldCheck },
          { id: 'bom', label: `Bill of Materials (BOM) (${bomItems.length})`, icon: Layers }
        ].map(tab => {
          const Icon = tab.icon;
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => { soundEngine.playClick(); setActiveTab(tab.id as any); }}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
                isSelected 
                  ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-950/40' 
                  : 'bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: PORTFOLIO */}
      {activeTab === 'portfolio' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {projects.map(proj => (
              <div 
                key={proj.id}
                className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-cyan-500/40 space-y-4 transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="px-2 py-0.5 rounded font-bold bg-neutral-900 text-cyan-400 border border-cyan-500/30">
                      {proj.code}
                    </span>
                    <span className="text-emerald-400 font-bold font-mono">
                      {proj.status}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white font-['Space_Grotesk'] leading-snug">
                    {proj.title}
                  </h3>

                  <p className="text-xs text-neutral-400 font-sans leading-relaxed">
                    {proj.abstract}
                  </p>

                  <div className="space-y-1.5 text-xs text-neutral-300 pt-2 border-t border-neutral-800 font-sans">
                    <div className="flex justify-between">
                      <span className="text-neutral-500">Lead Researcher:</span>
                      <span className="text-white font-medium">{proj.leadResearcher}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-500">Safety Factor (FoS):</span>
                      <span className="text-amber-400 font-bold">{proj.safetyFactor}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-500">Allocated Budget:</span>
                      <span className="text-emerald-400 font-bold">₹{proj.allocatedBudget.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-neutral-800 flex items-center justify-between text-[10px]">
                  <span className="text-neutral-400">PDR: <strong className={proj.pdrStatus === 'APPROVED' ? 'text-emerald-400' : 'text-amber-400'}>{proj.pdrStatus}</strong></span>
                  <span className="text-neutral-400">CDR: <strong className={proj.cdrStatus === 'APPROVED' ? 'text-emerald-400' : 'text-amber-400'}>{proj.cdrStatus}</strong></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: PDR / CDR REVIEW DESK */}
      {activeTab === 'gateways' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800 text-xs text-neutral-300">
            Design Review Gates are formal engineering milestones required before physical machining or track clearances.
          </div>

          <div className="space-y-3">
            {projects.map(proj => (
              <div key={proj.id} className="p-5 rounded-xl bg-neutral-950 border border-neutral-800 space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] text-cyan-400 uppercase font-mono font-bold block">{proj.code} &bull; {proj.division}</span>
                    <h3 className="text-sm font-bold text-white font-['Space_Grotesk']">{proj.title}</h3>
                  </div>
                  <div className="text-xs text-neutral-400">
                    Lead: {proj.leadResearcher} &bull; FoS: <strong className="text-amber-300">{proj.safetyFactor}</strong>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-neutral-800">
                  <div className="p-3.5 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] text-neutral-400 uppercase font-bold">Preliminary Design Review (PDR)</div>
                      <div className={`text-xs font-bold mt-1 ${proj.pdrStatus === 'APPROVED' ? 'text-emerald-400' : 'text-amber-400'}`}>
                        {proj.pdrStatus}
                      </div>
                    </div>
                    {isTechnicalAuthority && (
                      <button
                        onClick={() => handleToggleGate(proj.id, 'pdr', proj.pdrStatus)}
                        className="px-3 py-1.5 rounded bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[10px] font-bold cursor-pointer"
                      >
                        Toggle Approval
                      </button>
                    )}
                  </div>

                  <div className="p-3.5 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] text-neutral-400 uppercase font-bold">Critical Design Review (CDR)</div>
                      <div className={`text-xs font-bold mt-1 ${proj.cdrStatus === 'APPROVED' ? 'text-emerald-400' : 'text-amber-400'}`}>
                        {proj.cdrStatus}
                      </div>
                    </div>
                    {isTechnicalAuthority && (
                      <button
                        onClick={() => handleToggleGate(proj.id, 'cdr', proj.cdrStatus)}
                        className="px-3 py-1.5 rounded bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[10px] font-bold cursor-pointer"
                      >
                        Toggle Approval
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: BILL OF MATERIALS (BOM) */}
      {activeTab === 'bom' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Authoritative Bill of Materials (BOM) &amp; Component Line Items
            </h3>
            <button
              onClick={() => { soundEngine.playClick(); setIsBomModalOpen(true); }}
              className="px-3 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs uppercase flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add BOM Item</span>
            </button>
          </div>

          <div className="rounded-xl border border-neutral-800 bg-neutral-950 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-neutral-900 text-neutral-400 text-[10px] uppercase font-mono">
                  <tr>
                    <th className="p-3">Ref ID</th>
                    <th className="p-3">Component / Spec</th>
                    <th className="p-3">Project</th>
                    <th className="p-3">Qty</th>
                    <th className="p-3">Unit Cost</th>
                    <th className="p-3">Total Cost</th>
                    <th className="p-3">Vendor</th>
                    <th className="p-3">Procurement Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800 text-neutral-200">
                  {bomItems.map(bom => (
                    <tr key={bom.id} className="hover:bg-neutral-900/40">
                      <td className="p-3 font-mono text-cyan-400 font-bold">{bom.id}</td>
                      <td className="p-3">
                        <div className="font-bold text-white">{bom.componentName}</div>
                        <div className="text-[10px] text-neutral-400 font-sans">{bom.specification}</div>
                      </td>
                      <td className="p-3 text-neutral-300">{bom.division}</td>
                      <td className="p-3">{bom.quantity}</td>
                      <td className="p-3">₹{bom.unitCost.toLocaleString('en-IN')}</td>
                      <td className="p-3 font-bold text-emerald-400">₹{bom.totalCost.toLocaleString('en-IN')}</td>
                      <td className="p-3 text-neutral-400">{bom.vendor}</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-neutral-900 text-amber-300 border border-amber-500/30">
                          {bom.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: ADD BOM ITEM */}
      {isBomModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm select-none">
          <div className="bg-neutral-950 border border-cyan-500/40 rounded-2xl max-w-md w-full p-6 text-left space-y-4 shadow-2xl relative text-xs text-white">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <h3 className="text-base font-bold text-white font-['Space_Grotesk']">
                Add Component to Project BOM
              </h3>
              <button onClick={() => setIsBomModalOpen(false)} className="text-neutral-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddBomItem} className="space-y-3.5">
              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">Target Project</label>
                <select
                  value={selectedProjectId}
                  onChange={e => setSelectedProjectId(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2.5 text-xs text-white"
                >
                  {projects.map(p => (
                    <option key={p.id} value={p.id}>{p.code}: {p.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">Component Name</label>
                <input
                  type="text"
                  placeholder="e.g. Toroidal Carbon Ducted Propellers"
                  value={bomPartName}
                  onChange={e => setBomPartName(e.target.value)}
                  required
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2.5 text-xs text-white"
                />
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">Technical Specification</label>
                <input
                  type="text"
                  placeholder="e.g. 14x4.8 pitch, 12S LiPo rated"
                  value={bomSpec}
                  onChange={e => setBomSpec(e.target.value)}
                  required
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2.5 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">Quantity</label>
                  <input
                    type="number"
                    min="1"
                    value={bomQty}
                    onChange={e => setBomQty(Number(e.target.value))}
                    required
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2.5 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">Unit Cost (₹)</label>
                  <input
                    type="number"
                    min="1"
                    value={bomCost}
                    onChange={e => setBomCost(Number(e.target.value))}
                    required
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2.5 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">Vendor / Supplier</label>
                <input
                  type="text"
                  placeholder="e.g. T-Motor Authorized Distributor"
                  value={bomVendor}
                  onChange={e => setBomVendor(e.target.value)}
                  required
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2.5 text-xs text-white"
                />
              </div>

              <div className="pt-3 border-t border-neutral-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsBomModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs uppercase tracking-wider"
                >
                  Save to BOM
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
