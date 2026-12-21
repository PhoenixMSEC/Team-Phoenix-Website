import React, { useState } from 'react';
import { 
  Wrench, 
  Layers, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Activity, 
  Calendar, 
  ShieldCheck, 
  Plus, 
  Package,
  RotateCcw
} from 'lucide-react';
import { PilotProfile } from '../../types/auth';
import { PhoenixDatabaseSchema } from '../../server/databaseStore';
import { soundEngine } from '../../utils/soundEngine';

interface OperationsResourcesConsoleProps {
  user: PilotProfile;
  db: PhoenixDatabaseSchema;
}

export const OperationsResourcesConsole: React.FC<OperationsResourcesConsoleProps> = ({ user, db }) => {
  const isResources = user.officeBearerRoleId === 'head-resource-mgmt';
  const [activeTab, setActiveTab] = useState<'shifts' | 'inventory' | 'toolcrib' | 'rawmaterials'>(
    isResources ? 'inventory' : 'shifts'
  );

  // Machine shift bookings
  const [shifts, setShifts] = useState([
    { id: 'SHF-01', machine: '3-Axis CNC Machining Center', division: 'Velocis', operator: 'Suresh Krishna K', slot: 'Shift 1 (08:00 - 15:00)', task: 'Machining 6061-T6 wheel uprights', status: 'ACTIVE' },
    { id: 'SHF-02', machine: '3-Axis CNC Machining Center', division: 'Aeris', operator: 'Akhilesh V S', slot: 'Shift 2 (15:00 - 22:00)', task: 'Ducted propeller high-density foam mold', status: 'SCHEDULED' },
    { id: 'SHF-03', machine: 'Engine Dynamometer Testing Cell', division: 'Velocis', operator: 'Sanjay Kumar S', slot: 'Shift 2 (17:00 - 21:00)', task: 'Briggs & Stratton baseline torque run', status: 'CONFIRMED' },
    { id: 'SHF-04', machine: 'Composites Autoclave Bay', division: 'Aeris', operator: 'Kaliyappan K', slot: 'Night Shift (22:00 - 04:00)', task: 'Autoclave cure cycle 120°C perching arm', status: 'FACULTY_CLEARED' }
  ]);

  // Inventory items
  const [inventory, setInventory] = useState([
    { code: 'EQ-CNC-01', name: 'Haas 3-Axis CNC Vertical Machining Center', location: 'CAM Laboratory', condition: 'OPERATIONAL', maintenanceDate: '2026-11-01' },
    { code: 'EQ-DYNO-01', name: 'Schenck Eddy-Current Engine Dynamometer', location: 'Thermal Testing Cell', condition: 'CALIBRATED', maintenanceDate: '2026-10-25' },
    { code: 'EQ-AUTO-01', name: 'High-Pressure Composite Autoclave Chamber', location: 'Materials Bay', condition: 'OPERATIONAL', maintenanceDate: '2026-11-12' },
    { code: 'EQ-HIL-01', name: 'PX4 Flight Control HIL Benchtop Rig', location: 'Avionics Hangar', condition: 'OPERATIONAL', maintenanceDate: '2026-11-15' }
  ]);

  // Tool crib issue/return
  const [toolLogs, setToolLogs] = useState([
    { id: 'TOOL-101', tool: 'Mitutoyo Digital Vernier Caliper 0-300mm', issuedTo: 'Suresh Krishna K', issuedAt: '2026-11-20 09:30', status: 'ISSUED' },
    { id: 'TOOL-102', tool: 'Stahlwille Precision Clicker Torque Wrench 20-100Nm', issuedTo: 'Jeyaveeran M', issuedAt: '2026-11-20 10:15', status: 'RETURNED' },
    { id: 'TOOL-103', tool: 'Fluke 87V True-RMS Digital Multimeter', issuedTo: 'Purushothaman V', issuedAt: '2026-11-20 14:00', status: 'ISSUED' }
  ]);

  // Raw materials
  const [rawStock, setRawStock] = useState([
    { material: 'Chromoly 4130 Seamless Tube (1.25" OD x 0.095" Wall)', qty: '18 meters', minThreshold: '10 meters', status: 'ADEQUATE' },
    { material: '6061-T6 Billet Aluminum Blocks (200x200x50mm)', qty: '6 blocks', minThreshold: '4 blocks', status: 'ADEQUATE' },
    { material: 'Toray 3K 200gsm Prepreg Carbon Fiber Fabric', qty: '12 sq.m', minThreshold: '5 sq.m', status: 'ADEQUATE' },
    { material: 'EN8 High-Tensile Steel Rods (Dia 32mm)', qty: '4 meters', minThreshold: '3 meters', status: 'REORDER_SOON' }
  ]);

  return (
    <div className="rounded-2xl border-2 border-orange-500/40 bg-neutral-950/90 p-6 md:p-8 text-left space-y-6 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-neutral-800 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono text-orange-400 uppercase tracking-widest font-bold mb-1">
            <Wrench className="w-4 h-4" />
            <span>OPERATIONS &amp; RESOURCE MANAGEMENT DIRECTORATE // CHAPTER VII</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white font-['Space_Grotesk']">
            {isResources ? 'HEAD OF RESOURCE MANAGEMENT DASHBOARD' : 'HEAD OF OPERATIONS COMMAND SUITE'}
          </h2>
          <p className="text-xs text-neutral-400 mt-1">
            {isResources 
              ? 'Equipment inventory, raw material stock, consumable stores, supplier relations, and tool crib registers.'
              : 'Shop floor scheduling, multi-shift machine allocations, operational task dependencies, and shop safety protocols.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-3 py-1.5 rounded-full border border-orange-500/40 bg-orange-500/10 text-orange-300 font-bold flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            SHOP FLOOR AUTHORITY
          </span>
        </div>
      </div>

      {/* Nav Subtabs */}
      <div className="flex flex-wrap gap-2 border-b border-neutral-800 pb-3">
        {[
          { id: 'shifts', label: 'Shop Floor & Machine Shifts', icon: Clock },
          { id: 'inventory', label: 'Machinery & Equipment Inventory', icon: Layers },
          { id: 'toolcrib', label: 'Tool Crib Issue & Return', icon: Wrench },
          { id: 'rawmaterials', label: 'Raw Materials & Stock', icon: Package },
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
                  ? 'bg-orange-500 text-black shadow-lg shadow-orange-950/40' 
                  : 'bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* SUBTAB 1: SHOP FLOOR SHIFTS */}
      {activeTab === 'shifts' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-xs uppercase tracking-widest text-orange-400 font-bold">
                Workshop Machine Allocation Timetable
              </h4>
              <p className="text-[11px] text-neutral-400">Pre-booked prototyping shifts governed by Head of Operations.</p>
            </div>
            <span className="text-[10px] text-emerald-400 font-bold">ALL PROTOCOLS ACTIVE</span>
          </div>

          <div className="space-y-3">
            {shifts.map(s => (
              <div key={s.id} className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] px-2 py-0.5 rounded bg-orange-500/10 text-orange-400 border border-orange-500/20 font-bold">
                      {s.id} &bull; {s.division}
                    </span>
                    <span className="text-white font-bold">{s.machine}</span>
                  </div>
                  <div className="text-xs text-neutral-300">{s.task}</div>
                  <div className="text-[11px] text-neutral-500">
                    Lead Operator: <strong className="text-neutral-200">{s.operator}</strong> &bull; {s.slot}
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded text-[10px] font-bold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shrink-0">
                  {s.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 2: MACHINERY INVENTORY */}
      {activeTab === 'inventory' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-xs uppercase tracking-widest text-orange-400 font-bold">
                Machinery &amp; Capital Equipment Asset Register
              </h4>
              <p className="text-[11px] text-neutral-400">Institutional equipment housed in Mepco CAD/CAM, Thermal, and Composites bays.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {inventory.map(eq => (
              <div key={eq.code} className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-orange-400 font-bold">{eq.code}</span>
                  <span className="text-emerald-400 text-[10px] font-bold bg-emerald-500/10 px-2 py-0.5 rounded">
                    {eq.condition}
                  </span>
                </div>
                <h5 className="text-sm font-bold text-white font-['Space_Grotesk']">{eq.name}</h5>
                <div className="text-[11px] text-neutral-400">
                  Location: <strong className="text-neutral-200">{eq.location}</strong>
                </div>
                <div className="text-[10px] text-neutral-500 pt-1 border-t border-neutral-900">
                  Last Preventive Maintenance: {eq.maintenanceDate}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 3: TOOL CRIB */}
      {activeTab === 'toolcrib' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-xs uppercase tracking-widest text-orange-400 font-bold">
                Precision Tool Crib Issue &amp; Return Register
              </h4>
              <p className="text-[11px] text-neutral-400">Calibrated metrology and tightening tools tracked by Head of Resources.</p>
            </div>
          </div>

          <div className="bg-neutral-950 border border-neutral-800 rounded-xl overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-neutral-800 text-neutral-500 text-[10px] uppercase bg-neutral-900/40">
                  <th className="p-3">Tool Code</th>
                  <th className="p-3">Description</th>
                  <th className="p-3">Issued To</th>
                  <th className="p-3">Timestamp</th>
                  <th className="p-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800/60">
                {toolLogs.map(t => (
                  <tr key={t.id} className="hover:bg-neutral-900/30">
                    <td className="p-3 font-bold text-orange-400">{t.id}</td>
                    <td className="p-3 text-white font-bold">{t.tool}</td>
                    <td className="p-3 text-neutral-300">{t.issuedTo}</td>
                    <td className="p-3 text-neutral-500 text-[11px]">{t.issuedAt}</td>
                    <td className="p-3 text-right">
                      <span className={`px-2 py-0.5 rounded text-[9.5px] font-bold border ${
                        t.status === 'RETURNED' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                      }`}>
                        {t.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUBTAB 4: RAW MATERIALS STOCK */}
      {activeTab === 'rawmaterials' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-xs uppercase tracking-widest text-orange-400 font-bold">
                Raw Materials Inventory &amp; Re-Order Levels
              </h4>
              <p className="text-[11px] text-neutral-400">Critical fabrication stock stored in the Phoenix Materials Hangar.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {rawStock.map((m, i) => (
              <div key={i} className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-white font-bold">{m.material}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    m.status === 'ADEQUATE' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                  }`}>
                    {m.status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-neutral-400 text-[11px]">
                  <span>On Hand: <strong className="text-emerald-400">{m.qty}</strong></span>
                  <span>Min Threshold: {m.minThreshold}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
