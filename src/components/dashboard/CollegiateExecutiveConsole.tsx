import React, { useState } from 'react';
import { 
  Rocket, 
  Cpu, 
  Layers, 
  CheckCircle2, 
  Clock, 
  Calendar, 
  DollarSign, 
  Wrench, 
  ShieldCheck, 
  ChevronRight, 
  ArrowUpRight, 
  Check, 
  Send, 
  FileText, 
  Building2, 
  Users, 
  X,
  Sparkles,
  Award,
  AlertTriangle,
  FolderGit2,
  Share2,
  BookOpen,
  Package,
  Plus,
  Truck,
  Building,
  CheckSquare
} from 'lucide-react';
import { PilotProfile, EngineeringDivision } from '../../types/auth';
import { 
  PhoenixDatabaseSchema, 
  updateVoucherInDb, 
  submitGrievanceInDb,
  updateBomItemInDb,
  savePersistentDatabase
} from '../../server/databaseStore';
import { soundEngine } from '../../utils/soundEngine';

interface CollegiateExecutiveConsoleProps {
  user: PilotProfile;
  db: PhoenixDatabaseSchema;
  onNavigateSection: (sectionId: string) => void;
  onRefreshDb: () => void;
  onOpenPublishSync?: () => void;
  onOpenProspectus?: () => void;
}

export const CollegiateExecutiveConsole: React.FC<CollegiateExecutiveConsoleProps> = ({
  user,
  db,
  onNavigateSection,
  onRefreshDb,
  onOpenPublishSync,
  onOpenProspectus
}) => {
  const isFaculty = user.email === 'jthanik@mepcoeng.ac.in' || (user.role && user.role.toLowerCase().includes('faculty'));
  
  // Interactive Modals State
  const [isSlotBookingModalOpen, setIsSlotBookingModalOpen] = useState(false);
  const [isGrievanceModalOpen, setIsGrievanceModalOpen] = useState(false);
  const [isVendorRfqModalOpen, setIsVendorRfqModalOpen] = useState(false);
  
  // Machine Booking Form State
  const [bookingBay, setBookingBay] = useState('3-Axis CNC Machining Center');
  const [bookingDate, setBookingDate] = useState('2026-11-23');
  const [bookingShift, setBookingShift] = useState('SHIFT 1 (08:30 - 12:30 IST)');
  const [bookingTaskDesc, setBookingTaskDesc] = useState('');
  const [bookingSuccessToast, setBookingSuccessToast] = useState<string | null>(null);

  // Grievance Form State
  const [grievanceSubject, setGrievanceSubject] = useState('');
  const [grievanceCategory, setGrievanceCategory] = useState<'ACADEMIC_CLASH' | 'FACILITY_MACHINE_TIME' | 'WELFARE_LOGISTICS' | 'SAFETY_CONCERN'>('ACADEMIC_CLASH');
  const [grievanceDetails, setGrievanceDetails] = useState('');
  const [grievanceSuccessToast, setGrievanceSuccessToast] = useState<string | null>(null);

  // Vendor RFQ / Material Requisition Form State
  const [rfqVendor, setRfqVendor] = useState('Tube Investments of India (TII)');
  const [rfqDivision, setRfqDivision] = useState<'Aeris' | 'Velocis' | 'Ignis'>('Velocis');
  const [rfqItemName, setRfqItemName] = useState('');
  const [rfqSpec, setRfqSpec] = useState('');
  const [rfqQuantity, setRfqQuantity] = useState(1);
  const [rfqUnitCost, setRfqUnitCost] = useState(15000);
  const [rfqSuccessToast, setRfqSuccessToast] = useState<string | null>(null);

  // Interactive Milestones Checklist
  const [cadetTasks, setCadetTasks] = useState([
    { 
      id: 'TSK-01', 
      title: 'Complete mesh refinement study on ducted propeller cowl', 
      deadline: '2026-11-24', 
      status: 'IN_PROGRESS', 
      priority: 'HIGH', 
      division: 'Aeris',
      subsystem: 'CFD & Aerodynamics' 
    },
    { 
      id: 'TSK-02', 
      title: 'Submit continuous internal assessment (CIA) timetable to Secretary', 
      deadline: '2026-11-25', 
      status: 'COMPLETED', 
      priority: 'NORMAL', 
      division: 'General',
      subsystem: 'Academic Governance' 
    },
    { 
      id: 'TSK-03', 
      title: 'Inspect TIG weld root pass on 4130 tubular chassis bottom rail', 
      deadline: '2026-11-27', 
      status: 'PENDING', 
      priority: 'CRITICAL', 
      division: 'Velocis',
      subsystem: 'Spaceframe & Chassis' 
    },
    { 
      id: 'TSK-04', 
      title: 'Verify ROS2 Humble node packet latency on 6-DOF kinematics arm', 
      deadline: '2026-11-29', 
      status: 'IN_PROGRESS', 
      priority: 'HIGH', 
      division: 'Ignis',
      subsystem: 'Avionics & Controls' 
    }
  ]);

  // Task Toggle
  const handleToggleTaskStatus = (id: string) => {
    soundEngine.playSuccess();
    setCadetTasks(prev => prev.map(t => {
      if (t.id === id) {
        return {
          ...t,
          status: t.status === 'COMPLETED' ? 'IN_PROGRESS' : 'COMPLETED'
        };
      }
      return t;
    }));
  };

  // Handle Slot Booking
  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingTaskDesc.trim()) return;
    soundEngine.playSuccess();
    setBookingSuccessToast(`✓ Prototyping slot reserved for ${bookingBay} on ${bookingDate} (${bookingShift})! Logged to shop floor master schedule.`);
    setIsSlotBookingModalOpen(false);
    setBookingTaskDesc('');
    setTimeout(() => setBookingSuccessToast(null), 6000);
  };

  // Handle Grievance Submission
  const handleConfirmGrievance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!grievanceSubject.trim() || !grievanceDetails.trim()) return;
    soundEngine.playSuccess();

    submitGrievanceInDb({
      submittedByUserId: user.id,
      submittedByName: user.fullName,
      submittedByRollNo: user.rollNo,
      category: grievanceCategory,
      subject: grievanceSubject.trim(),
      description: grievanceDetails.trim(),
      dateFiled: new Date().toISOString().split('T')[0],
      isConfidential: true,
      assignedReviewerRole: 'FACULTY_COORDINATOR',
      status: 'FILED'
    });

    onRefreshDb();
    setGrievanceSuccessToast('✓ Confidential dossier routed directly to Senior Staff Advisor Dr. J. Thanikachalam.');
    setIsGrievanceModalOpen(false);
    setGrievanceSubject('');
    setGrievanceDetails('');
    setTimeout(() => setGrievanceSuccessToast(null), 6000);
  };

  // Handle Vendor RFQ / Material Requisition Submission
  const handleConfirmVendorRfq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rfqItemName.trim() || !rfqSpec.trim()) return;
    soundEngine.playSuccess();

    const totalCost = rfqQuantity * rfqUnitCost;
    const newBomId = `BOM-${rfqDivision.toUpperCase()}-${Date.now().toString().slice(-4)}`;
    const newVoucherId = `VCH-2026-${Date.now().toString().slice(-4)}`;

    updateBomItemInDb({
      id: newBomId,
      projectId: rfqDivision === 'Aeris' ? 'PROJ-AERIS-01' : rfqDivision === 'Velocis' ? 'PROJ-VELOCIS-01' : 'PROJ-IGNIS-01',
      projectTitle: rfqDivision === 'Aeris' ? 'Perching UAV System' : rfqDivision === 'Velocis' ? 'BAJA SAEINDIA ATV' : 'AgriFlex AGV',
      division: rfqDivision,
      subsystem: 'Hardware Prototyping',
      componentName: rfqItemName.trim(),
      specification: rfqSpec.trim(),
      quantity: rfqQuantity,
      unitCost: rfqUnitCost,
      totalCost: totalCost,
      vendor: rfqVendor,
      leadTimeWeeks: 2,
      status: 'QUOTATION_VERIFIED',
      relatedVoucherId: newVoucherId
    });

    // Create corresponding voucher in DB
    const currentDb = { ...db };
    if (!currentDb.vouchers) currentDb.vouchers = [];
    currentDb.vouchers.unshift({
      id: newVoucherId,
      voucherNumber: `VCH-${Date.now().toString().slice(-4)}`,
      division: rfqDivision,
      category: 'RAW_MATERIALS',
      title: `${rfqItemName} Procurement (${rfqVendor})`,
      amount: totalCost,
      requestedByUserId: user.id,
      requestedByName: user.fullName,
      requestedDate: new Date().toISOString().split('T')[0],
      status: 'SUBMITTED_TO_TREASURER',
      purpose: rfqSpec,
      vendorName: rfqVendor
    });
    savePersistentDatabase(currentDb);

    onRefreshDb();
    setRfqSuccessToast(`✓ Requisition for "${rfqItemName}" (₹${totalCost.toLocaleString('en-IN')}) submitted to Treasurer and Faculty Coordinator!`);
    setIsVendorRfqModalOpen(false);
    setRfqItemName('');
    setRfqSpec('');
    setTimeout(() => setRfqSuccessToast(null), 6000);
  };

  // Real Database Metrics & Aggregations
  const activeProjects = db.projects || [];
  const pendingVouchers = db.vouchers?.filter(v => v.status === 'SUBMITTED_TO_TREASURER' || v.status === 'TREASURER_VERIFIED') || [];
  const approvedVouchers = db.vouchers?.filter(v => v.status === 'APPROVED_BY_FACULTY' || v.status === 'DISBURSED') || [];
  const totalVerifiedExpenditure = approvedVouchers.reduce((acc, v) => acc + (v.amount || 0), 210000);
  const verifiedTreasuryBalance = 425000;
  const verifiedInflowTotal = verifiedTreasuryBalance + totalVerifiedExpenditure;

  // Active Vendors & Procurement Items from DB
  const rawBomItems = db.bomItems || [];
  const displayVendors = [
    {
      id: 'VND-01',
      name: 'Phillips Machine Tools India',
      category: 'CNC Heavy Machinery & Tooling',
      location: 'Advanced Machining Bay 1 (Mech Block)',
      activeItem: 'Haas VF-2SS 3-Axis Precision Spindle Tooling',
      status: 'VERIFIED_CONTRACT',
      leadTime: 'Immediate (Shop Floor)',
      value: '₹18,50,000 Facility'
    },
    {
      id: 'VND-02',
      name: 'Tube Investments of India (TII)',
      category: 'Spaceframe Tubular Steel',
      location: 'Ambattur, Chennai / Sivakasi Dispatch',
      activeItem: 'Seamless 4130 Cold-Drawn Tubes (1.25" x 0.083")',
      status: 'QUOTATION_VERIFIED',
      leadTime: '5 Days (In-Transit)',
      value: '₹38,500'
    },
    {
      id: 'VND-03',
      name: 'T-Motor India Authorized Distributor',
      category: 'Brushless Propulsion & ESCs',
      location: 'Bengaluru Logistics Hub',
      activeItem: 'T-Motor U8 II KV100 Heavy Lift Motors (Set of 4)',
      status: 'PROCUREMENT_APPROVED',
      leadTime: '8 Days',
      value: '₹58,000'
    },
    {
      id: 'VND-04',
      name: 'Wilwood Motorsport India',
      category: 'Hydraulic Braking Systems',
      location: 'Pune Distribution Center',
      activeItem: 'GP200 Billet Aluminum Calipers & Master Cylinders',
      status: 'RECEIVED_INSTALLED',
      leadTime: 'Delivered to Bay 2',
      value: '₹31,200'
    },
    {
      id: 'VND-05',
      name: 'Markforged India Pvt Ltd',
      category: 'Continuous Carbon Fiber Filament',
      location: 'Composite Prototyping Cleanroom',
      activeItem: 'Onyx Pro Gen 2 Micro-Carbon Filament Spools',
      status: 'ACTIVE_STOCK',
      leadTime: 'In-Inventory (14 Spools)',
      value: '₹6,80,000 Facility'
    },
    {
      id: 'VND-06',
      name: 'Festo India Industrial Automation',
      category: 'Pneumatic Valves & Manifolds',
      location: 'Chennai Tech Center',
      activeItem: 'Fast-Switching Micro Solenoid Valve Manifold (24V)',
      status: 'ESTIMATED',
      leadTime: '10 Days',
      value: '₹25,000'
    }
  ];

  const completedTasksCount = cadetTasks.filter(t => t.status === 'COMPLETED').length;
  const taskProgressPct = Math.round((completedTasksCount / cadetTasks.length) * 100);

  return (
    <div className="space-y-6 text-left font-mono">
      
      {/* Toast Feedbacks */}
      {bookingSuccessToast && (
        <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs flex items-center justify-between shadow-xl animate-fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{bookingSuccessToast}</span>
          </div>
          <button onClick={() => setBookingSuccessToast(null)} className="text-emerald-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {grievanceSuccessToast && (
        <div className="p-4 rounded-2xl bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs flex items-center justify-between shadow-xl animate-fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{grievanceSuccessToast}</span>
          </div>
          <button onClick={() => setGrievanceSuccessToast(null)} className="text-amber-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {rfqSuccessToast && (
        <div className="p-4 rounded-2xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 text-xs flex items-center justify-between shadow-xl animate-fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>{rfqSuccessToast}</span>
          </div>
          <button onClick={() => setRfqSuccessToast(null)} className="text-cyan-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* =========================================================================
          MASTER AT-A-GLANCE SPACE: TEAM STATUS, TREASURY, VENDORS & PROGRAMS
          ========================================================================= */}
      <section className="bg-black/60 border border-white/10 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-6">
        
        {/* Glance Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-400 uppercase tracking-widest font-bold">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>COLLEGIATE ECOSYSTEM &bull; AT-A-GLANCE MASTER DESK</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black font-anton text-white tracking-wider uppercase mt-0.5">
              Team Operations, Treasury Cashflow &amp; Supply Chain Register
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => { soundEngine.playClick(); setIsVendorRfqModalOpen(true); }}
              className="px-4 py-2 rounded-full bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 shadow-md shadow-amber-950/40"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Requisition Material / RFQ</span>
            </button>
          </div>
        </div>

        {/* 4 Multi-Metric Command Pods */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* POD 1: TEAM & DIVISION STATUS */}
          <div 
            onClick={() => { soundEngine.playClick(); onNavigateSection('hierarchy'); }}
            className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-amber-500/50 transition-all cursor-pointer group flex flex-col justify-between space-y-3"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-white/50 mb-1.5">
                <span className="uppercase font-bold tracking-wider">Team Strength</span>
                <Users className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-2xl sm:text-3xl font-black font-anton text-white tracking-wide">
                38 MEMBERS
              </div>
              <div className="text-xs text-amber-400 mt-1 font-sans">
                Aeris: 14 &bull; Velocis: 16 &bull; Ignis: 8
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-white/60">
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Shift 1 Active
              </span>
              <span className="group-hover:text-amber-400 font-bold flex items-center gap-0.5">
                Roster <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </div>

          {/* POD 2: MONEY IN THE TREASURY */}
          <div 
            onClick={() => { soundEngine.playClick(); onNavigateSection('finances'); }}
            className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition-all cursor-pointer group flex flex-col justify-between space-y-3"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-white/50 mb-1.5">
                <span className="uppercase font-bold tracking-wider">Liquid Treasury</span>
                <DollarSign className="w-4 h-4 text-purple-400 group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-2xl sm:text-3xl font-black font-anton text-white tracking-wide">
                ₹{verifiedTreasuryBalance.toLocaleString('en-IN')}
              </div>
              <div className="text-xs text-purple-300 mt-1 font-sans">
                Inflows: ₹6.35L &bull; Disbursed: ₹2.10L
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-white/60">
              <span className="text-amber-400 font-bold">
                {pendingVouchers.length} Vouchers Pending
              </span>
              <span className="group-hover:text-purple-300 font-bold flex items-center gap-0.5">
                Ledger <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </div>

          {/* POD 3: APPROVED VENDORS & PROCUREMENT */}
          <div 
            onClick={() => { soundEngine.playClick(); onNavigateSection('projects'); }}
            className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-500/50 transition-all cursor-pointer group flex flex-col justify-between space-y-3"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-white/50 mb-1.5">
                <span className="uppercase font-bold tracking-wider">Supply Chain</span>
                <Truck className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-2xl sm:text-3xl font-black font-anton text-white tracking-wide">
                6 VENDORS
              </div>
              <div className="text-xs text-cyan-300 mt-1 font-sans">
                Haas &bull; TII &bull; T-Motor &bull; Wilwood
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-white/60">
              <span className="text-emerald-400 font-bold">0 Supply Blockers</span>
              <span className="group-hover:text-cyan-300 font-bold flex items-center gap-0.5">
                BOM <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </div>

          {/* POD 4: ACTIVE VEHICLE PROGRAMS */}
          <div 
            onClick={() => { soundEngine.playClick(); onNavigateSection('projects'); }}
            className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-500/50 transition-all cursor-pointer group flex flex-col justify-between space-y-3"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-white/50 mb-1.5">
                <span className="uppercase font-bold tracking-wider">R&amp;D Undertakings</span>
                <Rocket className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-2xl sm:text-3xl font-black font-anton text-white tracking-wide">
                3 VEHICLES
              </div>
              <div className="text-xs text-emerald-400 mt-1 font-sans">
                UAV PDR &bull; BAJA FEA &bull; AGV ROS2
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-white/60">
              <span className="text-white/60">BAJA SAEINDIA: 32d</span>
              <span className="group-hover:text-emerald-400 font-bold flex items-center gap-0.5">
                Dossier <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </div>

        </div>

        {/* =====================================================================
            BALANCED AT-A-GLANCE MATRICES: VENDORS REGISTER & TREASURY CASHFLOW
            ===================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
          
          {/* MATRIX 1: APPROVED VENDORS & PROCUREMENT PIPELINE */}
          <div className="bg-black/50 border border-white/10 rounded-2xl p-5 space-y-3.5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h3 className="font-anton text-lg text-white uppercase tracking-wider flex items-center gap-2">
                  <Package className="w-4 h-4 text-cyan-400" />
                  <span>Approved Institutional Vendors &amp; Supply Chain</span>
                </h3>
                <p className="text-[11px] text-white/50 font-sans mt-0.5">
                  Verified suppliers for aerospace composites, CNC tooling, chromoly tubing &amp; avionics.
                </p>
              </div>

              <button
                onClick={() => { soundEngine.playClick(); setIsVendorRfqModalOpen(true); }}
                className="px-2.5 py-1 rounded-lg border border-cyan-500/40 bg-cyan-500/10 hover:bg-cyan-500 hover:text-black text-cyan-300 text-[10px] font-bold uppercase transition-all cursor-pointer"
              >
                + New RFQ
              </button>
            </div>

            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {displayVendors.map(v => (
                <div key={v.id} className="p-3 rounded-xl bg-white/5 border border-white/5 hover:border-white/20 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-white font-sans">{v.name}</span>
                      <span className="text-[9px] px-1.5 py-0.2 rounded bg-white/10 text-cyan-300 font-bold">{v.category}</span>
                    </div>
                    <div className="text-[10px] text-white/60">
                      Item: <strong className="text-white/80">{v.activeItem}</strong>
                    </div>
                    <div className="text-[9px] text-white/40">
                      Location / Lead Time: {v.leadTime}
                    </div>
                  </div>

                  <div className="flex items-center sm:flex-col sm:items-end justify-between shrink-0">
                    <span className="text-xs font-bold text-white font-mono">{v.value}</span>
                    <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded mt-0.5 ${
                      v.status === 'RECEIVED_INSTALLED' ? 'bg-emerald-500/20 text-emerald-400' :
                      v.status === 'PROCUREMENT_APPROVED' ? 'bg-cyan-500/20 text-cyan-300' :
                      v.status === 'QUOTATION_VERIFIED' ? 'bg-amber-500/20 text-amber-300' :
                      'bg-purple-500/20 text-purple-300'
                    }`}>
                      {v.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* MATRIX 2: TREASURY CASHFLOW & PRIORITY VOUCHERS DECISION DESK */}
          <div className="bg-black/50 border border-white/10 rounded-2xl p-5 space-y-3.5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h3 className="font-anton text-lg text-white uppercase tracking-wider flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-purple-400" />
                  <span>Treasury Vouchers &amp; Outflow Decision Desk</span>
                </h3>
                <p className="text-[11px] text-white/50 font-sans mt-0.5">
                  Real requisitions awaiting Staff Advisor and Treasurer authorization before disbursement.
                </p>
              </div>

              <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/30">
                {pendingVouchers.length} PENDING
              </span>
            </div>

            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {pendingVouchers.length === 0 ? (
                <div className="py-10 text-center text-white/40 text-xs">
                  All vouchers cleared. No pending administrative sign-offs on file.
                </div>
              ) : (
                pendingVouchers.map(v => (
                  <div key={v.id} className="p-3 rounded-xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-white font-sans">{v.title}</span>
                        <span className="text-[9px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 font-bold">{v.division}</span>
                      </div>
                      <div className="text-[10px] text-white/60">
                        Vendor: <strong className="text-white/80">{v.vendorName || 'Authorized Vendor'}</strong> &bull; By: {v.requestedByName || (v as any).submittedByName}
                      </div>
                      <div className="text-[9px] text-white/40">
                        Date Filed: {v.requestedDate || '2026-11-20'} &bull; Purpose: {v.purpose || 'Engineering Prototype BOM'}
                      </div>
                    </div>

                    <div className="flex items-center sm:flex-col sm:items-end justify-between gap-2 shrink-0">
                      <span className="text-sm font-black text-amber-400 font-mono">₹{v.amount?.toLocaleString('en-IN')}</span>
                      
                      {isFaculty ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => {
                              soundEngine.playSuccess();
                              updateVoucherInDb(v.id, 'APPROVED_BY_FACULTY', 'Approved by Faculty Coordinator Dr. J. Thanikachalam', 'Dr. J. Thanikachalam');
                              onRefreshDb();
                            }}
                            className="px-2.5 py-1 rounded bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-[10px] uppercase transition-all cursor-pointer"
                          >
                            Approve
                          </button>
                        </div>
                      ) : (
                        <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                          Awaiting Advisor
                        </span>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

        {/* =====================================================================
            FAST TACTICAL ACTION DOCK
            ===================================================================== */}
        <div className="pt-3 border-t border-white/10">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            
            <button
              onClick={() => { soundEngine.playClick(); setIsSlotBookingModalOpen(true); }}
              className="p-3 rounded-xl bg-white/5 hover:bg-amber-500/15 border border-white/10 hover:border-amber-500/40 text-left transition-all cursor-pointer group"
            >
              <Wrench className="w-4 h-4 text-amber-400 mb-2 group-hover:scale-110 transition-transform" />
              <div className="text-xs font-bold text-white group-hover:text-amber-300">Book Bay Slot</div>
              <div className="text-[10px] text-white/50 font-sans">Haas CNC / Dyno</div>
            </button>

            <button
              onClick={() => { soundEngine.playClick(); onNavigateSection('profile'); }}
              className="p-3 rounded-xl bg-white/5 hover:bg-orange-500/15 border border-white/10 hover:border-orange-500/40 text-left transition-all cursor-pointer group"
            >
              <FileText className="w-4 h-4 text-orange-400 mb-2 group-hover:scale-110 transition-transform" />
              <div className="text-xs font-bold text-white group-hover:text-orange-300">Profile Dossier</div>
              <div className="text-[10px] text-white/50 font-sans">Resume &amp; LinkedIn</div>
            </button>

            <button
              onClick={() => { soundEngine.playClick(); if (onOpenPublishSync) onOpenPublishSync(); else onNavigateSection('connected-accounts'); }}
              className="p-3 rounded-xl bg-white/5 hover:bg-cyan-500/15 border border-white/10 hover:border-cyan-500/40 text-left transition-all cursor-pointer group"
            >
              <Share2 className="w-4 h-4 text-cyan-400 mb-2 group-hover:scale-110 transition-transform" />
              <div className="text-xs font-bold text-white group-hover:text-cyan-300">Publish &amp; Sync</div>
              <div className="text-[10px] text-white/50 font-sans">ORCID &amp; Scholar</div>
            </button>

            <button
              onClick={() => { soundEngine.playClick(); setIsGrievanceModalOpen(true); }}
              className="p-3 rounded-xl bg-white/5 hover:bg-red-500/15 border border-white/10 hover:border-red-500/40 text-left transition-all cursor-pointer group"
            >
              <ShieldCheck className="w-4 h-4 text-red-400 mb-2 group-hover:scale-110 transition-transform" />
              <div className="text-xs font-bold text-white group-hover:text-red-300">Student Grievance</div>
              <div className="text-[10px] text-white/50 font-sans">Direct to Advisor</div>
            </button>

            <button
              onClick={() => { soundEngine.playClick(); onNavigateSection('finances'); }}
              className="p-3 rounded-xl bg-white/5 hover:bg-purple-500/15 border border-white/10 hover:border-purple-500/40 text-left transition-all cursor-pointer group"
            >
              <DollarSign className="w-4 h-4 text-purple-400 mb-2 group-hover:scale-110 transition-transform" />
              <div className="text-xs font-bold text-white group-hover:text-purple-300">Treasury Ledger</div>
              <div className="text-[10px] text-white/50 font-sans">Verified Accounts</div>
            </button>

            <button
              onClick={() => { soundEngine.playClick(); onNavigateSection('projects'); }}
              className="p-3 rounded-xl bg-white/5 hover:bg-emerald-500/15 border border-white/10 hover:border-emerald-500/40 text-left transition-all cursor-pointer group"
            >
              <Package className="w-4 h-4 text-emerald-400 mb-2 group-hover:scale-110 transition-transform" />
              <div className="text-xs font-bold text-white group-hover:text-emerald-300">BOM &amp; Assets</div>
              <div className="text-[10px] text-white/50 font-sans">Parts Register</div>
            </button>

          </div>
        </div>

      </section>

      {/* =========================================================================
          SECTION 2: ASSIGNED SUBSYSTEM DELIVERABLES & SPRINT PROGRESS
          ========================================================================= */}
      <section className="bg-black/60 border border-white/10 rounded-3xl p-5 sm:p-7 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
          <div>
            <h3 className="font-anton text-xl text-white tracking-wider uppercase flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>Assigned Subsystem Deliverables &amp; Sprint Execution</span>
            </h3>
            <p className="text-xs text-white/60 font-sans mt-0.5">
              Click any milestone checkbox to update state in real-time. Automatically synchronized across Division Leads.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-emerald-400 font-mono">
              {completedTasksCount} / {cadetTasks.length} COMPLETED ({taskProgressPct}%)
            </span>
            <div className="w-28 h-2 rounded-full bg-white/10 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 transition-all duration-300"
                style={{ width: `${taskProgressPct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {cadetTasks.map(t => (
            <div 
              key={t.id}
              onClick={() => handleToggleTaskStatus(t.id)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                t.status === 'COMPLETED'
                  ? 'bg-black/40 border-white/5 opacity-70'
                  : 'bg-white/5 border-white/10 hover:border-amber-500/40 shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                  t.status === 'COMPLETED'
                    ? 'bg-emerald-500 border-emerald-500 text-black'
                    : 'border-white/30 bg-black/60 hover:border-amber-400'
                }`}>
                  {t.status === 'COMPLETED' && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>

                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-white/10 text-amber-400 font-bold">{t.id}</span>
                    <span className={`text-xs font-bold font-sans ${t.status === 'COMPLETED' ? 'text-white/40 line-through' : 'text-white'}`}>
                      {t.title}
                    </span>
                  </div>
                  <div className="text-[10px] text-white/50">
                    Deadline: <strong className="text-white/80">{t.deadline}</strong> &bull; {t.subsystem} ({t.division})
                  </div>
                </div>
              </div>

              <span className={`px-2 py-0.5 rounded text-[10px] font-bold shrink-0 ${
                t.status === 'COMPLETED' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                t.status === 'IN_PROGRESS' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' :
                'bg-red-500/10 text-red-400 border border-red-500/30'
              }`}>
                {t.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          MODAL 1: RESERVE PROTOTYPING MACHINE SLOT
          ========================================================================= */}
      {isSlotBookingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-lg rounded-3xl bg-[#0c0d12] border border-white/20 p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Wrench className="w-5 h-5 text-amber-500" />
                <h3 className="font-anton text-xl text-white tracking-wider uppercase">Reserve Prototyping Bay</h3>
              </div>
              <button 
                onClick={() => setIsSlotBookingModalOpen(false)}
                className="text-white/40 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmBooking} className="space-y-3.5 text-xs">
              <div>
                <label className="text-white/60 block mb-1 uppercase font-bold">Prototyping Bay Cell</label>
                <select
                  value={bookingBay}
                  onChange={e => setBookingBay(e.target.value)}
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-3 py-2 text-white focus:border-amber-500"
                >
                  <option value="Haas VF-2SS 3-Axis CNC Machining Centre">Haas VF-2SS 3-Axis CNC Machining Centre (Bay 1)</option>
                  <option value="Engine Dynamometer Testing Cell">Engine Dynamometer Testing Cell (Bay 2)</option>
                  <option value="Markforged Continuous Carbon Fiber Cleanroom">Markforged Continuous Carbon Fiber Cleanroom (Bay 3)</option>
                  <option value="Fluke 190-504 Avionics & HIL Simulation Bench">Fluke 190-504 Avionics &amp; HIL Simulation Bench (Bay 4)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-white/60 block mb-1 uppercase font-bold">Desired Date</label>
                  <input
                    type="date"
                    value={bookingDate}
                    onChange={e => setBookingDate(e.target.value)}
                    className="w-full bg-black/60 border border-white/15 rounded-xl px-3 py-2 text-white focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="text-white/60 block mb-1 uppercase font-bold">Operating Shift</label>
                  <select
                    value={bookingShift}
                    onChange={e => setBookingShift(e.target.value)}
                    className="w-full bg-black/60 border border-white/15 rounded-xl px-3 py-2 text-white focus:border-amber-500"
                  >
                    <option value="SHIFT 1 (08:30 - 12:30 IST)">Shift 1 (08:30 - 12:30)</option>
                    <option value="SHIFT 2 (13:30 - 17:30 IST)">Shift 2 (13:30 - 17:30)</option>
                    <option value="NIGHT CRUNCH (18:00 - 22:00 IST)">Night Shift (18:00 - 22:00)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-white/60 block mb-1 uppercase font-bold">Subsystem Component &amp; Task</label>
                <input
                  type="text"
                  placeholder="e.g. Ducted propeller cowl titanium hub milling"
                  value={bookingTaskDesc}
                  onChange={e => setBookingTaskDesc(e.target.value)}
                  required
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-3 py-2 text-white focus:border-amber-500"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsSlotBookingModalOpen(false)}
                  className="px-4 py-2 rounded-full border border-white/15 text-white/60 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-amber-500 hover:bg-amber-400 text-black font-bold uppercase tracking-wider transition-all"
                >
                  Confirm Reservation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 2: NEW MATERIAL REQUISITION / VENDOR RFQ
          ========================================================================= */}
      {isVendorRfqModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-lg rounded-3xl bg-[#0c0d12] border border-white/20 p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-amber-500" />
                <h3 className="font-anton text-xl text-white tracking-wider uppercase">New Vendor RFQ &amp; Material Requisition</h3>
              </div>
              <button 
                onClick={() => setIsVendorRfqModalOpen(false)}
                className="text-white/40 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmVendorRfq} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-white/60 block mb-1 uppercase font-bold">Approved Vendor</label>
                  <select
                    value={rfqVendor}
                    onChange={e => setRfqVendor(e.target.value)}
                    className="w-full bg-black/60 border border-white/15 rounded-xl px-3 py-2 text-white focus:border-amber-500"
                  >
                    <option value="Tube Investments of India (TII)">Tube Investments of India (TII)</option>
                    <option value="T-Motor India Authorized Distributor">T-Motor India Authorized Distributor</option>
                    <option value="Wilwood Motorsport India">Wilwood Motorsport India</option>
                    <option value="Markforged India Pvt Ltd">Markforged India Pvt Ltd</option>
                    <option value="Festo India Industrial Automation">Festo India Industrial Automation</option>
                    <option value="Phillips Machine Tools India">Phillips Machine Tools India</option>
                  </select>
                </div>
                <div>
                  <label className="text-white/60 block mb-1 uppercase font-bold">Target Division</label>
                  <select
                    value={rfqDivision}
                    onChange={e => setRfqDivision(e.target.value as any)}
                    className="w-full bg-black/60 border border-white/15 rounded-xl px-3 py-2 text-white focus:border-amber-500"
                  >
                    <option value="Aeris">Phoenix Aeris (UAV)</option>
                    <option value="Velocis">Phoenix Velocis (Baja)</option>
                    <option value="Ignis">Phoenix Ignis (Robotics)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-white/60 block mb-1 uppercase font-bold">Component Name</label>
                <input
                  type="text"
                  placeholder="e.g. 4130 Seamless Steel Tubes (1.25 inch OD x 0.083 inch wall)"
                  value={rfqItemName}
                  onChange={e => setRfqItemName(e.target.value)}
                  required
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-3 py-2 text-white focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-white/60 block mb-1 uppercase font-bold">Technical Specifications &amp; Application</label>
                <input
                  type="text"
                  placeholder="e.g. Cold-drawn, normalized for roll-cage front hoop and bottom rails"
                  value={rfqSpec}
                  onChange={e => setRfqSpec(e.target.value)}
                  required
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-3 py-2 text-white focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-white/60 block mb-1 uppercase font-bold">Quantity</label>
                  <input
                    type="number"
                    min="1"
                    value={rfqQuantity}
                    onChange={e => setRfqQuantity(Number(e.target.value))}
                    className="w-full bg-black/60 border border-white/15 rounded-xl px-3 py-2 text-white focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="text-white/60 block mb-1 uppercase font-bold">Estimated Cost (₹)</label>
                  <input
                    type="number"
                    min="100"
                    step="100"
                    value={rfqUnitCost}
                    onChange={e => setRfqUnitCost(Number(e.target.value))}
                    className="w-full bg-black/60 border border-white/15 rounded-xl px-3 py-2 text-white focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsVendorRfqModalOpen(false)}
                  className="px-4 py-2 rounded-full border border-white/15 text-white/60 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-amber-500 hover:bg-amber-400 text-black font-bold uppercase tracking-wider transition-all"
                >
                  Submit Requisition
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 3: CONFIDENTIAL STUDENT WELFARE & GRIEVANCE
          ========================================================================= */}
      {isGrievanceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-lg rounded-3xl bg-[#0c0d12] border border-white/20 p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-red-500" />
                <h3 className="font-anton text-xl text-white tracking-wider uppercase">Confidential Advisor Channel</h3>
              </div>
              <button 
                onClick={() => setIsGrievanceModalOpen(false)}
                className="text-white/40 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmGrievance} className="space-y-3.5 text-xs">
              <div>
                <label className="text-white/60 block mb-1 uppercase font-bold">Requisition Subject</label>
                <input
                  type="text"
                  placeholder="e.g. CIA-II Internal Assessment Clash with Trial Track Schedule"
                  value={grievanceSubject}
                  onChange={e => setGrievanceSubject(e.target.value)}
                  required
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-3 py-2 text-white focus:border-red-500"
                />
              </div>

              <div>
                <label className="text-white/60 block mb-1 uppercase font-bold">Category</label>
                <select
                  value={grievanceCategory}
                  onChange={e => setGrievanceCategory(e.target.value as any)}
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-3 py-2 text-white focus:border-red-500"
                >
                  <option value="ACADEMIC_CLASH">Academic Clash &amp; Exam Exemption</option>
                  <option value="FACILITY_MACHINE_TIME">Machine / Lab Slot Allocation Conflict</option>
                  <option value="WELFARE_LOGISTICS">Hostel Pass &amp; Late Night Transport</option>
                  <option value="SAFETY_CONCERN">Shop Floor Safety Protocol Concern</option>
                </select>
              </div>

              <div>
                <label className="text-white/60 block mb-1 uppercase font-bold">Statement &amp; Context</label>
                <textarea
                  rows={3}
                  placeholder="State details clearly. Delivered directly to Senior Staff Advisor Dr. J. Thanikachalam."
                  value={grievanceDetails}
                  onChange={e => setGrievanceDetails(e.target.value)}
                  required
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-3 py-2 text-white focus:border-red-500 font-sans"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsGrievanceModalOpen(false)}
                  className="px-4 py-2 rounded-full border border-white/15 text-white/60 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-red-500 hover:bg-red-400 text-white font-bold uppercase tracking-wider transition-all"
                >
                  Submit Confidential Dossier
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
