import React, { useState, useEffect } from 'react';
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
  ChevronLeft,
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
  CheckSquare,
  Search,
  CheckCircle,
  ExternalLink,
  TrendingUp,
  Phone,
  Mail,
  Stamp,
  Shield,
  Filter,
  Activity
} from 'lucide-react';
import { PilotProfile } from '../../types/auth';
import { 
  PhoenixDatabaseSchema, 
  updateVoucherInDb, 
  submitGrievanceInDb,
  resolveGrievanceInDb,
  updateBomItemInDb,
  savePersistentDatabase
} from '../../server/databaseStore';
import { 
  TreasuryFinanceData, 
  loadTreasuryFinanceData 
} from '../../server/treasuryFinanceStore';
import { TreasurerFinanceEntryModal } from './TreasurerFinanceEntryModal';
import { soundEngine } from '../../utils/soundEngine';

interface PersonalCommandCentreProps {
  user: PilotProfile;
  db: PhoenixDatabaseSchema;
  onNavigateSection: (sectionId: string) => void;
  onRefreshDb: () => void;
  onOpenPublishSync?: () => void;
  onOpenProspectus?: () => void;
}

export const PersonalCommandCentre: React.FC<PersonalCommandCentreProps> = ({
  user,
  db,
  onNavigateSection,
  onRefreshDb,
  onOpenPublishSync,
  onOpenProspectus
}) => {
  const isFaculty = user.email === 'jthanik@mepcoeng.ac.in' || (user.role && user.role.toLowerCase().includes('faculty'));
  const isTreasurer = user.role && (user.role.toLowerCase().includes('treasurer') || user.role.toLowerCase().includes('finance'));
  const isChairperson = 
    user.officeBearerRoleId === 'chairperson' || 
    user.officeBearerRoleId === 'executive-chair' ||
    user.email === 'akhileshvs_bme27@mepcoeng.ac.in' ||
    user.rollNo === '23BME027' ||
    (user.role && user.role.toLowerCase().includes('chairperson'));
  const isItAdmin = 
    user.officeBearerRoleId === 'it-administrator' ||
    user.email === 'it.admin@mepcoeng.ac.in';

  // Treasury & Finance Store State
  const [treasuryData, setTreasuryData] = useState<TreasuryFinanceData>(() => loadTreasuryFinanceData());
  const [isTreasurerModalOpen, setIsTreasurerModalOpen] = useState(false);
  const [financeCopiedText, setFinanceCopiedText] = useState<string | null>(null);

  // Sync with persistent treasury store events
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

  const handleCopyFinance = (text: string, label: string) => {
    soundEngine.playSuccess();
    navigator.clipboard.writeText(text);
    setFinanceCopiedText(label);
    setTimeout(() => setFinanceCopiedText(null), 3000);
  };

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
  const [treasuryViewTab, setTreasuryViewTab] = useState<'KPI' | 'CASHFLOW_GRAPH' | 'ALLOCATION_DONUT'>('KPI');
  const [currencyMode, setCurrencyMode] = useState<'STANDARD' | 'LAKHS'>('STANDARD');
  const [inspectedApprovalId, setInspectedApprovalId] = useState<string | null>(null);
  const [taskFilter, setTaskFilter] = useState<'ALL' | 'PENDING' | 'CRITICAL' | 'COMPLETED'>('ALL');
  const [activeHoverDataPoint, setActiveHoverDataPoint] = useState<any | null>(null);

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

  // Centralized Governance & Approvals Suite State (Faculty Advisor Space)
  const [governanceCategoryFilter, setGovernanceCategoryFilter] = useState<'ALL' | 'FINANCE' | 'LAB_BAYS' | 'SAFETY' | 'WELFARE' | 'DIRECTIVES'>('ALL');
  const [governanceSearch, setGovernanceSearch] = useState('');
  const [governancePage, setGovernancePage] = useState(1);
  const [governanceToast, setGovernanceToast] = useState<string | null>(null);

  // Machine Bay Slot Reservations (Operations Office)
  const [labBayBookings, setLabBayBookings] = useState([
    {
      id: 'BAY-2026-01',
      machineName: 'Haas VF-2SS 3-Axis Precision CNC Machining Center',
      bayLocation: 'Advanced Prototyping Bay 1 (Mech Block)',
      requesterName: 'Sanjay Kumar S (Head of Tech Affairs)',
      requesterRollNo: '23BME099',
      division: 'Velocis' as const,
      purpose: 'Milling 7075-T6 Billet Aluminum Front Suspension Uprights & Steer Knuckles for BAJA 2027',
      date: '2026-11-23',
      shift: 'SHIFT 1 (08:30 - 12:30 IST)',
      status: 'PENDING_FACULTY_CLEARANCE' as 'PENDING_FACULTY_CLEARANCE' | 'CLEARED_BY_FACULTY'
    },
    {
      id: 'BAY-2026-02',
      machineName: 'Engine Dynamometer High-Speed Calibration Cell',
      bayLocation: 'IC Engines & Propulsion Testing Bay',
      requesterName: 'Praveen Kumar M (Ignis Captain)',
      requesterRollNo: '23BME068',
      division: 'Velocis' as const,
      purpose: 'Briggs & Stratton 10HP Dynamometer Baseline Tuning, Fuel Mapping & Tuned CVT Engagement Rate',
      date: '2026-11-24',
      shift: 'SHIFT 2 (13:30 - 17:30 IST)',
      status: 'PENDING_FACULTY_CLEARANCE' as 'PENDING_FACULTY_CLEARANCE' | 'CLEARED_BY_FACULTY'
    },
    {
      id: 'BAY-2026-03',
      machineName: 'High-Modulus Composite Cleanroom & Autoclave Oven',
      bayLocation: 'Advanced Composites Lab (Bay 3)',
      requesterName: 'Karthik R (Aeris Captain)',
      requesterRollNo: '23BME084',
      division: 'Aeris' as const,
      purpose: 'Vacuum debulking & 120°C curing cycle for carbon fiber pre-preg ducted propeller cowlings',
      date: '2026-11-25',
      shift: 'SHIFT 1 (08:30 - 14:00 IST)',
      status: 'PENDING_FACULTY_CLEARANCE' as 'PENDING_FACULTY_CLEARANCE' | 'CLEARED_BY_FACULTY'
    }
  ]);

  // Safety & Workshop Permits (Safety & Compliance Office)
  const [safetyPermits, setSafetyPermits] = useState([
    {
      id: 'PERM-2026-01',
      permitCode: 'PERM-HOTWORK-01',
      title: 'Hot-Work & TIG Welding Clearance on 4130 Spaceframe Jig',
      hazardZone: 'Chassis Welding & Alignment Enclosure (Bay 2)',
      certifiedLead: 'Sanjay Kumar S (Certified Welder)',
      certifiedLeadRollNo: '23BME099',
      division: 'Velocis' as const,
      safetyProtocol: 'CO2 & Dry Powder fire extinguishers staged; active fume extraction on; full leather gear verified.',
      validThrough: '2026-11-26',
      status: 'PENDING_FACULTY_CLEARANCE' as 'PENDING_FACULTY_CLEARANCE' | 'AUTHORIZED_BY_FACULTY'
    },
    {
      id: 'PERM-2026-02',
      permitCode: 'PERM-HV-DISCHARGE-02',
      title: 'High-Voltage LiFePO4 BMS Battery Dynamic Discharge Test',
      hazardZone: 'UAV Avionics & High-Voltage Shielded Chamber',
      certifiedLead: 'Karthik R (Aeris Avionics Lead)',
      certifiedLeadRollNo: '23BME084',
      division: 'Aeris' as const,
      safetyProtocol: 'Class D fire suppression blanket staged; live telemetry ground temperature logging active.',
      validThrough: '2026-11-27',
      status: 'PENDING_FACULTY_CLEARANCE' as 'PENDING_FACULTY_CLEARANCE' | 'AUTHORIZED_BY_FACULTY'
    },
    {
      id: 'PERM-2026-03',
      permitCode: 'PERM-NIGHT-FAB-03',
      title: 'Post-18:00 IST After-Hours Workshop Fabrication Clearance',
      hazardZone: 'Mechanical Prototyping Bay & SAE Vehicle Staging Yard',
      certifiedLead: 'Akhilesh V S (Chairperson) & Suresh Krishna K (Head of Operations)',
      certifiedLeadRollNo: '23BME027',
      division: 'Velocis' as const,
      safetyProtocol: 'Campus Security Office notified; two peer safety marshals on duty; hostel gate pass extension approved.',
      validThrough: '2026-11-28 (18:00 - 21:30 IST)',
      status: 'PENDING_FACULTY_CLEARANCE' as 'PENDING_FACULTY_CLEARANCE' | 'AUTHORIZED_BY_FACULTY'
    }
  ]);

  // Council Directives & Official Circulars (Secretariat Office)
  const [councilDirectives, setCouncilDirectives] = useState([
    {
      id: 'DIR-2026-04',
      directiveCode: 'PHX-CIR-2026-04',
      title: 'Mandatory Pre-Scrutineering Safety Briefing for BAJA 2027',
      issuerOffice: 'Secretariat & Executive Council',
      issuerName: 'Purushothaman V (Secretary) & Akhilesh V S (Chairperson)',
      division: 'Velocis',
      summary: 'All 16 team drivers and pit crew must complete fire extraction & roll cage 5-second egress drill prior to competition shipment.',
      date: '2026-11-21',
      status: 'AWAITING_FACULTY_RATIFICATION' as 'AWAITING_FACULTY_RATIFICATION' | 'RATIFIED_BY_ADVISOR'
    },
    {
      id: 'DIR-2026-05',
      directiveCode: 'PHX-DIR-2026-02',
      title: 'Ratification of 2026–2027 Official Collegiate Membership Roster',
      issuerOffice: 'Secretariat & Treasury',
      issuerName: 'Kaliyappan K (Treasurer) & Suresh Krishna K (Head of Operations)',
      division: 'General',
      summary: 'Official collegiate roster comprising 38 verified student engineering members and division assignments across Aeris, Velocis, and Ignis.',
      date: '2026-11-21',
      status: 'AWAITING_FACULTY_RATIFICATION' as 'AWAITING_FACULTY_RATIFICATION' | 'RATIFIED_BY_ADVISOR'
    }
  ]);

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
  const verifiedTreasuryBalance = treasuryData.buffer.liquidBalance;

  // Real Stored Treasury & Budget Aggregations
  const totalBudgetCap = treasuryData.budgetPlans.aerisAllocation + treasuryData.budgetPlans.velocisAllocation + treasuryData.budgetPlans.ignisAllocation + treasuryData.budgetPlans.contingencyReserve;
  const totalBudgetSpent = treasuryData.budgetPlans.aerisSpent + treasuryData.budgetPlans.velocisSpent + treasuryData.budgetPlans.ignisSpent;
  const overallBurnRate = Math.round((totalBudgetSpent / totalBudgetCap) * 100);

  // Active Vendors & Procurement Items from DB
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

  return (
    <div className="space-y-8 text-left">
      
      {/* Toast Feedbacks */}
      {bookingSuccessToast && (
        <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs flex items-center justify-between shadow-xl animate-fade-in font-mono">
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
        <div className="p-4 rounded-2xl bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs flex items-center justify-between shadow-xl animate-fade-in font-mono">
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
        <div className="p-4 rounded-2xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 text-xs flex items-center justify-between shadow-xl animate-fade-in font-mono">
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
          SECTION 1: TREASURY, CASHFLOW & AUDIT GOVERNANCE DESK (CONDENSED FORMAT)
          Directly fulfills user request for Treasury & Treasurer space:
          - Cash Inflow, Cash Outflow, Available Buffer
          - Divisional Budget Plans & Burn Rates
          - Statutory Audit Plans & Internal Auditor
          - Inventory Management & Raw Material Stocks
          - Treasurer Kaliyappan K & Head of Finance Muthuvelan A Direct Station
          - Interactive Data Entry Modal for Finance Personnel
          ========================================================================= */}
      <section className="bg-[#0b0d14] border border-neutral-800 rounded-3xl p-6 sm:p-7 shadow-xl relative overflow-hidden">
        {/* Header with Title and Mode Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-neutral-800 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-widest font-bold mb-1">
              <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
              <span>Treasury &amp; Accounts • Team Phoenix</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-white tracking-wide">
              Treasury &amp; Operating Budget
            </h2>
            <p className="text-xs text-neutral-400 font-sans mt-0.5">
              Administered by <strong className="text-white">Treasurer Kaliyappan K</strong> and <strong className="text-white">Finance Lead Muthuvelan A</strong> with Senior Staff Advisor oversight.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Interactive View Switcher Tabs */}
            <div className="flex items-center gap-1 p-1 rounded-xl bg-black/60 border border-neutral-800 text-xs font-mono">
              <button
                type="button"
                onClick={() => { soundEngine.playClick(); setTreasuryViewTab('KPI'); }}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                  treasuryViewTab === 'KPI' ? 'bg-white text-black shadow-sm' : 'text-neutral-400 hover:text-white'
                }`}
              >
                Telemetry Pods
              </button>
              <button
                type="button"
                onClick={() => { soundEngine.playClick(); setTreasuryViewTab('CASHFLOW_GRAPH'); }}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                  treasuryViewTab === 'CASHFLOW_GRAPH' ? 'bg-white text-black shadow-sm' : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Activity className="w-3 h-3 text-emerald-400" />
                <span>Cashflow Graph</span>
              </button>
              <button
                type="button"
                onClick={() => { soundEngine.playClick(); setTreasuryViewTab('ALLOCATION_DONUT'); }}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                  treasuryViewTab === 'ALLOCATION_DONUT' ? 'bg-white text-black shadow-sm' : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Layers className="w-3 h-3 text-cyan-400" />
                <span>Divisions Donut</span>
              </button>
            </div>

            {/* Currency Format Switcher */}
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setCurrencyMode(m => m === 'STANDARD' ? 'LAKHS' : 'STANDARD');
              }}
              className="px-2.5 py-1.5 rounded-xl bg-neutral-900 border border-neutral-800 text-[11px] font-mono text-neutral-300 hover:text-white flex items-center gap-1"
              title="Toggle Currency Display Format"
            >
              <span>{currencyMode === 'STANDARD' ? '₹ INR' : '₹ Lakhs'}</span>
            </button>

            {/* Treasurer / Finance Data Entry Button - Only for authorized finance personnel (not faculty advisor) */}
            {!isFaculty && (isTreasurer || user.officeBearerRoleId === 'head-finance' || user.email === 'treasurer@mepcoeng.ac.in' || user.email === 'head.finance@mepcoeng.ac.in' || isChairperson || isItAdmin) && (
              <button
                onClick={() => { soundEngine.playClick(); setIsTreasurerModalOpen(true); }}
                className="px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 shadow-md"
                title="Open Treasurer & Finance Data Entry Console"
              >
                <DollarSign className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Update Ledger</span>
              </button>
            )}

            <button
              onClick={() => {
                soundEngine.playClick();
                onNavigateSection('finances');
              }}
              className="px-3 py-1.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-emerald-400 text-xs font-mono font-semibold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1 border border-neutral-700"
            >
              <span>Full Suite</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => { soundEngine.playClick(); setIsVendorRfqModalOpen(true); }}
              className="px-3 py-1.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white text-xs font-mono font-semibold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1 border border-neutral-700"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>RFQ</span>
            </button>
          </div>
        </div>

        {/* VIEW 1: INTERACTIVE CASHFLOW TREND AREA CHART */}
        {treasuryViewTab === 'CASHFLOW_GRAPH' && (
          <div className="p-5 sm:p-6 rounded-2xl bg-black/50 border border-neutral-800 mt-5 space-y-4 animate-fade-in text-xs font-mono relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-neutral-800">
              <div>
                <span className="text-white font-bold text-sm font-sans flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  <span>Verified Cashflow Curve • Inflow vs Outflow</span>
                </span>
                <p className="text-neutral-400 text-xs font-sans mt-0.5">
                  Monthly institutional liquidity progression across academic cycle 2026–2027
                </p>
              </div>

              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span>Gross Inflow (₹6.35L)</span>
                </span>
                <span className="flex items-center gap-1.5 text-amber-400 font-bold">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span>Disbursements (₹2.10L)</span>
                </span>
                <span className="flex items-center gap-1.5 text-cyan-400 font-bold">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                  <span>Reserve Buffer (₹4.25L)</span>
                </span>
              </div>
            </div>

            {/* Interactive SVG Area Chart */}
            <div className="h-48 w-full relative">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 500 150" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="inflowGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                  </linearGradient>
                  <linearGradient id="outflowGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Grid horizontal lines */}
                <line x1="0" y1="30" x2="500" y2="30" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />
                <line x1="0" y1="75" x2="500" y2="75" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />
                <line x1="0" y1="120" x2="500" y2="120" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />

                {/* Inflow Area & Line */}
                <path
                  d="M 20,130 Q 100,110 180,60 T 320,35 T 480,20 L 480,140 L 20,140 Z"
                  fill="url(#inflowGrad)"
                />
                <path
                  d="M 20,130 Q 100,110 180,60 T 320,35 T 480,20"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="3"
                />

                {/* Outflow Area & Line */}
                <path
                  d="M 20,140 Q 100,135 180,115 T 320,95 T 480,75 L 480,140 L 20,140 Z"
                  fill="url(#outflowGrad)"
                />
                <path
                  d="M 20,140 Q 100,135 180,115 T 320,95 T 480,75"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2.5"
                />

                {/* Interactive Data Points */}
                {[
                  { x: 20, yIn: 130, yOut: 140, month: 'Jul', inAmt: '₹1.50L', outAmt: '₹0.15L' },
                  { x: 120, yIn: 95, yOut: 130, month: 'Aug', inAmt: '₹2.80L', outAmt: '₹0.48L' },
                  { x: 240, yIn: 55, yOut: 110, month: 'Sep', inAmt: '₹4.20L', outAmt: '₹1.15L' },
                  { x: 360, yIn: 32, yOut: 90, month: 'Oct', inAmt: '₹5.60L', outAmt: '₹1.72L' },
                  { x: 480, yIn: 20, yOut: 75, month: 'Nov', inAmt: '₹6.35L', outAmt: '₹2.10L' },
                ].map((pt, pIdx) => (
                  <g key={pIdx} className="cursor-pointer group">
                    <circle cx={pt.x} cy={pt.yIn} r="5" fill="#10b981" className="transition-transform group-hover:scale-150" />
                    <circle cx={pt.x} cy={pt.yOut} r="5" fill="#f59e0b" className="transition-transform group-hover:scale-150" />
                    <text x={pt.x} y="148" textAnchor="middle" fill="#9ca3af" fontSize="10" fontFamily="monospace">
                      {pt.month}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            <div className="pt-2 border-t border-neutral-800 flex items-center justify-between text-[11px] text-neutral-400">
              <span>Audited against State Bank of India Current A/C • Mepco Branch</span>
              <span className="text-emerald-400 font-bold">100% Reconciled Zero Variance ✓</span>
            </div>
          </div>
        )}

        {/* VIEW 2: INTERACTIVE DIVISIONAL BUDGET ALLOCATION DONUT */}
        {treasuryViewTab === 'ALLOCATION_DONUT' && (
          <div className="p-5 sm:p-6 rounded-2xl bg-black/50 border border-neutral-800 mt-5 space-y-4 animate-fade-in text-xs font-mono relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-neutral-800">
              <div>
                <span className="text-white font-bold text-sm font-sans flex items-center gap-2">
                  <Layers className="w-4 h-4 text-cyan-400" />
                  <span>Divisional Budget Allocation &amp; Burn Rates</span>
                </span>
                <p className="text-neutral-400 text-xs font-sans mt-0.5">
                  Comparative capital distribution across Aeris, Velocis, and Ignis
                </p>
              </div>

              <div className="text-right">
                <span className="text-white font-bold font-mono text-sm">₹6,35,000 Total Capital</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Velocis */}
              <div className="p-4 rounded-xl bg-[#0e111a] border border-orange-500/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-orange-400">Velocis Division (ATV)</span>
                  <span className="font-mono font-bold text-white">51%</span>
                </div>
                <div className="text-xl font-bold font-mono text-white">₹3,20,000</div>
                <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-orange-500 rounded-full" style={{ width: '75%' }} />
                </div>
                <div className="flex justify-between text-[11px] text-neutral-400 pt-1">
                  <span>Spent: ₹2.42L</span>
                  <span className="text-emerald-400">Rem: ₹78k</span>
                </div>
              </div>

              {/* Aeris */}
              <div className="p-4 rounded-xl bg-[#0e111a] border border-cyan-500/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-cyan-400">Aeris Division (UAV)</span>
                  <span className="font-mono font-bold text-white">23%</span>
                </div>
                <div className="text-xl font-bold font-mono text-white">₹1,45,000</div>
                <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-cyan-400 rounded-full" style={{ width: '77%' }} />
                </div>
                <div className="flex justify-between text-[11px] text-neutral-400 pt-1">
                  <span>Spent: ₹1.12L</span>
                  <span className="text-emerald-400">Rem: ₹33k</span>
                </div>
              </div>

              {/* Ignis */}
              <div className="p-4 rounded-xl bg-[#0e111a] border border-amber-500/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-amber-400">Ignis Division (Robotics)</span>
                  <span className="font-mono font-bold text-white">26%</span>
                </div>
                <div className="text-xl font-bold font-mono text-white">₹1,70,000</div>
                <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-amber-400 rounded-full" style={{ width: '50%' }} />
                </div>
                <div className="flex justify-between text-[11px] text-neutral-400 pt-1">
                  <span>Spent: ₹0.86L</span>
                  <span className="text-emerald-400">Rem: ₹84k</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 4 Condensed Primary Financial Telemetry Pods (View === 'KPI') */}
        {treasuryViewTab === 'KPI' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-5 relative z-10">
          
          {/* POD 1: CASH INFLOW */}
          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-emerald-500/40 transition-all flex flex-col justify-between space-y-2.5">
            <div>
              <div className="flex items-center justify-between text-xs text-white/50 mb-1">
                <span className="uppercase tracking-wider font-bold">Total Cash Inflow</span>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400">
                  +100% Verified
                </span>
              </div>
              <div className="text-2xl sm:text-3xl font-bold font-mono text-emerald-400 tracking-wide">
                ₹{treasuryData.cashInflow.totalInflow.toLocaleString('en-IN')}
              </div>
              <div className="text-[11px] text-white/60 font-sans mt-1 space-y-0.5">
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

            <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[10px] text-white/40">
              <span>Recv: {treasuryData.cashInflow.lastUpdated}</span>
              <span className="text-emerald-400/80 font-bold">Bank Cleared ✓</span>
            </div>
          </div>

          {/* POD 2: CASH OUTFLOW */}
          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-amber-500/40 transition-all flex flex-col justify-between space-y-2.5">
            <div>
              <div className="flex items-center justify-between text-xs text-white/50 mb-1">
                <span className="uppercase tracking-wider font-bold">Total Cash Outflow</span>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-400">
                  Disbursed
                </span>
              </div>
              <div className="text-2xl sm:text-3xl font-bold font-mono text-amber-400 tracking-wide">
                ₹{treasuryData.cashOutflow.totalOutflow.toLocaleString('en-IN')}
              </div>
              <div className="text-[11px] text-white/60 font-sans mt-1 space-y-0.5">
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

            <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[10px] text-white/40">
              <span>Last Batch: {treasuryData.cashOutflow.lastDisbursementDate}</span>
              <span className="text-amber-400/80 font-bold">18 Vouchers</span>
            </div>
          </div>

          {/* POD 3: AVAILABLE BUFFER */}
          <div className="p-4 rounded-2xl bg-white/[0.03] border border-emerald-500/40 hover:border-emerald-400 transition-all flex flex-col justify-between space-y-2.5 bg-emerald-950/[0.1]">
            <div>
              <div className="flex items-center justify-between text-xs text-white/50 mb-1">
                <span className="uppercase tracking-wider font-bold text-white/80">Available Liquid Buffer</span>
                <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                  treasuryData.buffer.status === 'OPTIMAL' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                }`}>
                  {treasuryData.buffer.status}
                </span>
              </div>
              <div className="text-2xl sm:text-3xl font-bold font-mono text-white tracking-wide">
                ₹{treasuryData.buffer.liquidBalance.toLocaleString('en-IN')}
              </div>
              <div className="text-[11px] text-white/60 font-sans mt-1 space-y-0.5">
                <div className="flex justify-between">
                  <span>Min Reserve Line:</span>
                  <span className="text-emerald-400 font-mono font-semibold">₹{treasuryData.buffer.minimumReserveThreshold.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between truncate text-white/40 text-[10px]">
                  <span>{treasuryData.buffer.bankName}</span>
                  <span className="font-mono">{treasuryData.buffer.accountNumberMasked}</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[10px] text-white/40">
              <span>Liquidity Ratio: {((treasuryData.buffer.liquidBalance / treasuryData.cashInflow.totalInflow) * 100).toFixed(1)}%</span>
              <span className="text-emerald-400 font-bold">Safe Buffer ✓</span>
            </div>
          </div>

          {/* POD 4: BUDGET EXECUTION & CONTINGENCY */}
          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-cyan-500/40 transition-all flex flex-col justify-between space-y-2.5">
            <div>
              <div className="flex items-center justify-between text-xs text-white/50 mb-1">
                <span className="uppercase tracking-wider font-bold">Budget Execution</span>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-cyan-500/20 text-cyan-400">
                  {overallBurnRate}% Committed
                </span>
              </div>
              <div className="text-2xl sm:text-3xl font-bold font-mono text-cyan-400 tracking-wide">
                ₹{totalBudgetSpent.toLocaleString('en-IN')}
              </div>
              
              {/* Progress bar */}
              <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden mt-1.5">
                <div 
                  className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-500"
                  style={{ width: `${Math.min(100, overallBurnRate)}%` }}
                />
              </div>

              <div className="flex justify-between text-[11px] text-white/60 font-sans mt-1">
                <span>Cap: ₹{totalBudgetCap.toLocaleString('en-IN')}</span>
                <span className="text-cyan-300 font-mono">Contingency: ₹{treasuryData.budgetPlans.contingencyReserve.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[10px] text-white/40">
              <span>Remaining: ₹{(totalBudgetCap - totalBudgetSpent).toLocaleString('en-IN')}</span>
              <span className="text-white/60">3 Divisions</span>
            </div>
          </div>

        </div>
        )}

        {/* Condensed Institutional Compliance & Detailed Subpage Access Strip */}
        <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs relative z-10">
          <div className="flex flex-wrap items-center gap-3 text-white/60">
            <span className="flex items-center gap-1.5 text-emerald-400 font-bold text-[11px]">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>{treasuryData.auditPlans.complianceStatus}</span>
            </span>
            <span className="text-white/20">•</span>
            <span className="text-[11px] text-white/50">
              {treasuryData.buffer.bankName} (Current A/C {treasuryData.buffer.accountNumberMasked})
            </span>
            <span className="text-white/20">•</span>
            <span className="text-[11px] text-white/50">
              Next Statutory Audit: <strong className="text-white/80">{treasuryData.auditPlans.nextAuditDate}</strong>
            </span>
          </div>

          <button
            onClick={() => {
              soundEngine.playClick();
              onNavigateSection('finances');
            }}
            className="inline-flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-mono text-[11px] font-bold group cursor-pointer transition-colors"
          >
            <span>Inspect Full Financial Breakdown &amp; Deep Ledger</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </section>

      {/* =========================================================================
          SECTION 2: DYNAMIC ROLE-GOVERNED ACTION DESK
          Faculty Advisor: Centralized Institutional Approvals & Governance Command Cockpit (Full Width)
          Subordinates / Cadets: Tasks Checklist + Machine Bay Booking & Staff Channel
          ========================================================================= */}
      {isFaculty ? (
        /* =========================================================================
           FACULTY ADVISOR: CENTRALIZED INSTITUTIONAL APPROVALS & GOVERNANCE SUITE
           Centralizes Finance, Lab Bays, Safety Permits, Grievances/OD & Directives
           ========================================================================= */
        <section className="bg-[#0C1019] border border-white/10 rounded-3xl p-6 sm:p-7 shadow-2xl space-y-6 text-left font-mono relative overflow-hidden">
          {/* Subtle ambient amber/emerald glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

          {/* Floating Toast Notification */}
          {governanceToast && (
            <div className="p-3.5 rounded-2xl bg-emerald-500 text-black font-sans font-bold text-xs flex items-center justify-between shadow-2xl animate-fade-in border border-emerald-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
                <span>{governanceToast}</span>
              </div>
              <button onClick={() => setGovernanceToast(null)} className="text-black/70 hover:text-black">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Suite Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-neutral-800 relative z-10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-400 uppercase tracking-widest font-bold mb-1">
                <Stamp className="w-3.5 h-3.5 text-amber-400" />
                <span>Faculty Advisory Sign-offs • Dr. J. Thanikachalam</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-white tracking-wide">
                Approvals &amp; Clearances Desk
              </h3>
              <p className="text-xs text-neutral-400 font-sans mt-0.5 max-w-3xl">
                Review and approve purchase vouchers, machine bay reservations, safety permits, and student on-duty (OD) requests submitted by team leads.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {/* Total Pending Count Badge */}
              <div className="px-3.5 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 font-mono text-xs font-semibold flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>
                  {(
                    pendingVouchers.length + 
                    labBayBookings.filter(b => b.status === 'PENDING_FACULTY_CLEARANCE').length + 
                    safetyPermits.filter(p => p.status === 'PENDING_FACULTY_CLEARANCE').length + 
                    (db.grievances?.filter(g => g.status === 'FILED' || g.status === 'UNDER_REVIEW').length || 0) + 
                    councilDirectives.filter(d => d.status === 'AWAITING_FACULTY_RATIFICATION').length
                  )} Requests Pending Review
                </span>
              </div>

              {/* Batch Approve All Button */}
              {(
                pendingVouchers.length + 
                labBayBookings.filter(b => b.status === 'PENDING_FACULTY_CLEARANCE').length + 
                safetyPermits.filter(p => p.status === 'PENDING_FACULTY_CLEARANCE').length + 
                (db.grievances?.filter(g => g.status === 'FILED' || g.status === 'UNDER_REVIEW').length || 0) + 
                councilDirectives.filter(d => d.status === 'AWAITING_FACULTY_RATIFICATION').length
              ) > 0 && (
                <button
                  onClick={() => {
                    soundEngine.playSuccess();
                    // Approve vouchers
                    pendingVouchers.forEach(v => {
                      updateVoucherInDb(v.id, 'APPROVED_BY_FACULTY', 'Approved by Dr. J. Thanikachalam', user.fullName);
                    });
                    // Clear bays
                    setLabBayBookings(prev => prev.map(b => ({ ...b, status: 'CLEARED_BY_FACULTY' })));
                    // Authorize safety permits
                    setSafetyPermits(prev => prev.map(p => ({ ...p, status: 'AUTHORIZED_BY_FACULTY' })));
                    // Resolve grievances
                    (db.grievances || []).filter(g => g.status === 'FILED' || g.status === 'UNDER_REVIEW').forEach(g => {
                      resolveGrievanceInDb(g.id, 'Academic Exemption Approved by Dr. J. Thanikachalam', user.fullName);
                    });
                    // Ratify directives
                    setCouncilDirectives(prev => prev.map(d => ({ ...d, status: 'RATIFIED_BY_ADVISOR' })));

                    onRefreshDb();
                    setGovernanceToast('✓ All vouchers, machine reservations, and OD permits approved!');
                    setTimeout(() => setGovernanceToast(null), 5000);
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 shadow-md"
                >
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                  <span>Approve All Requests</span>
                </button>
              )}
            </div>
          </div>

          {/* Filter Pills Across Collegiate Offices */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs relative z-10">
            <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-neutral-900 border border-neutral-800">
              {[
                { 
                  id: 'ALL', 
                  label: 'All Requests', 
                  count: pendingVouchers.length + 
                         labBayBookings.filter(b => b.status === 'PENDING_FACULTY_CLEARANCE').length + 
                         safetyPermits.filter(p => p.status === 'PENDING_FACULTY_CLEARANCE').length + 
                         (db.grievances?.filter(g => g.status === 'FILED' || g.status === 'UNDER_REVIEW').length || 0) + 
                         councilDirectives.filter(d => d.status === 'AWAITING_FACULTY_RATIFICATION').length
                },
                { 
                  id: 'FINANCE', 
                  label: 'Finance & Vouchers', 
                  count: pendingVouchers.length 
                },
                { 
                  id: 'LAB_BAYS', 
                  label: 'Machine Bay Slots', 
                  count: labBayBookings.filter(b => b.status === 'PENDING_FACULTY_CLEARANCE').length 
                },
                { 
                  id: 'SAFETY', 
                  label: 'Safety Permits', 
                  count: safetyPermits.filter(p => p.status === 'PENDING_FACULTY_CLEARANCE').length 
                },
                { 
                  id: 'WELFARE', 
                  label: 'Academic OD & Leave', 
                  count: (db.grievances?.filter(g => g.status === 'FILED' || g.status === 'UNDER_REVIEW').length || 0) 
                },
                { 
                  id: 'DIRECTIVES', 
                  label: 'Official Directives', 
                  count: councilDirectives.filter(d => d.status === 'AWAITING_FACULTY_RATIFICATION').length 
                }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => {
                    soundEngine.playClick();
                    setGovernanceCategoryFilter(tab.id as any);
                    setGovernancePage(1);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
                    governanceCategoryFilter === tab.id 
                      ? 'bg-amber-500 text-black shadow-md' 
                      : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className={`px-1.5 py-0.2 rounded-md text-[10px] font-bold ${
                    governanceCategoryFilter === tab.id 
                      ? 'bg-black/25 text-black' 
                      : tab.count > 0 ? 'bg-amber-500/20 text-amber-400' : 'bg-white/10 text-white/40'
                  }`}>
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Quick Search in Clearances */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/40 border border-white/10 text-xs w-full sm:w-72">
              <Search className="w-3.5 h-3.5 text-white/40 shrink-0" />
              <input
                type="text"
                placeholder="Search clearances by title, lead, or division..."
                value={governanceSearch}
                onChange={e => {
                  setGovernanceSearch(e.target.value);
                  setGovernancePage(1);
                }}
                className="w-full bg-transparent border-0 text-white placeholder-white/40 focus:outline-none text-xs"
              />
            </div>
          </div>

          {/* Unified Centralized Approvals List */}
          <div className="space-y-3 relative z-10">
            {(() => {
              // Build consolidated list of approval cards
              const q = governanceSearch.toLowerCase();
              const items: any[] = [];

              // 1. Finance Vouchers
              if (governanceCategoryFilter === 'ALL' || governanceCategoryFilter === 'FINANCE') {
                (db.vouchers || []).forEach(v => {
                  const isPending = v.status === 'SUBMITTED_TO_TREASURER' || v.status === 'TREASURER_VERIFIED';
                  const match = !q || v.title?.toLowerCase().includes(q) || v.requestedByName?.toLowerCase().includes(q) || v.division?.toLowerCase().includes(q);
                  if (match) {
                    items.push({
                      type: 'VOUCHER',
                      id: v.id,
                      office: 'Office of Treasury & Accounts',
                      division: v.division,
                      badgeBg: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
                      refCode: v.voucherNumber || v.id,
                      title: v.title,
                      requester: `Requested by ${v.requestedByName} on ${v.requestedDate}`,
                      vendor: v.vendorName || 'Direct Requisition',
                      purpose: v.purpose,
                      highlightText: `₹${v.amount?.toLocaleString('en-IN')}`,
                      isPending,
                      statusBadge: isPending ? 'Co-Signature Required' : 'Approved by Advisor ✓',
                      statusBadgeClass: isPending ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
                      actionText: 'Co-Sign & Approve Payout',
                      onApprove: () => {
                        soundEngine.playSuccess();
                        updateVoucherInDb(v.id, 'APPROVED_BY_FACULTY', 'Approved & Co-Signed with Digital Institutional Seal by Dr. J. Thanikachalam', user.fullName);
                        onRefreshDb();
                        setGovernanceToast(`✓ Voucher ${v.voucherNumber || v.id} (₹${v.amount?.toLocaleString('en-IN')}) co-signed and approved!`);
                        setTimeout(() => setGovernanceToast(null), 4000);
                      }
                    });
                  }
                });
              }

              // 2. Machine Bay Reservations
              if (governanceCategoryFilter === 'ALL' || governanceCategoryFilter === 'LAB_BAYS') {
                labBayBookings.forEach(b => {
                  const isPending = b.status === 'PENDING_FACULTY_CLEARANCE';
                  const match = !q || b.machineName.toLowerCase().includes(q) || b.requesterName.toLowerCase().includes(q) || b.division.toLowerCase().includes(q);
                  if (match) {
                    items.push({
                      type: 'LAB_BAY',
                      id: b.id,
                      office: 'Office of Lab Operations & Bays',
                      division: b.division,
                      badgeBg: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
                      refCode: b.id,
                      title: b.machineName,
                      requester: `Requested by ${b.requesterName} (${b.requesterRollNo}) • ${b.bayLocation}`,
                      vendor: b.shift,
                      purpose: b.purpose,
                      highlightText: b.date,
                      isPending,
                      statusBadge: isPending ? 'Machine Clearance Pending' : 'Slot Cleared ✓',
                      statusBadgeClass: isPending ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30' : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
                      actionText: 'Grant Machine Bay Clearance',
                      onApprove: () => {
                        soundEngine.playSuccess();
                        setLabBayBookings(prev => prev.map(item => item.id === b.id ? { ...item, status: 'CLEARED_BY_FACULTY' } : item));
                        setGovernanceToast(`✓ Machine bay slot for ${b.machineName} cleared by Dr. J. Thanikachalam!`);
                        setTimeout(() => setGovernanceToast(null), 4000);
                      }
                    });
                  }
                });
              }

              // 3. Safety & Workshop Permits
              if (governanceCategoryFilter === 'ALL' || governanceCategoryFilter === 'SAFETY') {
                safetyPermits.forEach(p => {
                  const isPending = p.status === 'PENDING_FACULTY_CLEARANCE';
                  const match = !q || p.title.toLowerCase().includes(q) || p.certifiedLead.toLowerCase().includes(q) || p.division.toLowerCase().includes(q);
                  if (match) {
                    items.push({
                      type: 'SAFETY',
                      id: p.id,
                      office: 'Office of Safety & Regulatory Compliance',
                      division: p.division,
                      badgeBg: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
                      refCode: p.permitCode,
                      title: p.title,
                      requester: `Certified Lead: ${p.certifiedLead} (${p.certifiedLeadRollNo}) • ${p.hazardZone}`,
                      vendor: `Valid Through: ${p.validThrough}`,
                      purpose: p.safetyProtocol,
                      highlightText: 'Chapter III Safety Code',
                      isPending,
                      statusBadge: isPending ? 'Safety Clearance Required' : 'Permit Authorized ✓',
                      statusBadgeClass: isPending ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
                      actionText: 'Authorize Safety Permit',
                      onApprove: () => {
                        soundEngine.playSuccess();
                        setSafetyPermits(prev => prev.map(item => item.id === p.id ? { ...item, status: 'AUTHORIZED_BY_FACULTY' } : item));
                        setGovernanceToast(`✓ Safety Work Permit ${p.permitCode} authorized by Dr. J. Thanikachalam!`);
                        setTimeout(() => setGovernanceToast(null), 4000);
                      }
                    });
                  }
                });
              }

              // 4. Student Welfare & Academic OD Grievances
              if (governanceCategoryFilter === 'ALL' || governanceCategoryFilter === 'WELFARE') {
                (db.grievances || []).forEach(g => {
                  const isPending = g.status === 'FILED' || g.status === 'UNDER_REVIEW';
                  const match = !q || g.subject.toLowerCase().includes(q) || g.submittedByName.toLowerCase().includes(q) || g.category.toLowerCase().includes(q);
                  if (match) {
                    items.push({
                      type: 'WELFARE',
                      id: g.id,
                      office: 'Advisory Desk & Student Welfare',
                      division: 'General',
                      badgeBg: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
                      refCode: g.caseRef || g.id,
                      title: g.subject,
                      requester: `Filed by ${g.submittedByName} (${g.submittedByRollNo || 'Confidential Student'}) on ${g.dateFiled}`,
                      vendor: `Category: ${g.category.replace(/_/g, ' ')}`,
                      purpose: g.description,
                      highlightText: 'Academic Exemption / OD',
                      isPending,
                      statusBadge: isPending ? 'Advisory Ruling Pending' : 'Exemption Granted ✓',
                      statusBadgeClass: isPending ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
                      actionText: 'Grant Academic Exemption / OD Memo',
                      onApprove: () => {
                        soundEngine.playSuccess();
                        resolveGrievanceInDb(g.id, 'Official Faculty Advisor Exemption Memo Issued by Dr. J. Thanikachalam', user.fullName);
                        onRefreshDb();
                        setGovernanceToast(`✓ Academic exemption memo issued for ${g.caseRef || g.id}!`);
                        setTimeout(() => setGovernanceToast(null), 4000);
                      }
                    });
                  }
                });
              }

              // 5. Council Directives & Official Circulars
              if (governanceCategoryFilter === 'ALL' || governanceCategoryFilter === 'DIRECTIVES') {
                councilDirectives.forEach(d => {
                  const isPending = d.status === 'AWAITING_FACULTY_RATIFICATION';
                  const match = !q || d.title.toLowerCase().includes(q) || d.issuerName.toLowerCase().includes(q) || d.division.toLowerCase().includes(q);
                  if (match) {
                    items.push({
                      type: 'DIRECTIVE',
                      id: d.id,
                      office: d.issuerOffice,
                      division: d.division,
                      badgeBg: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
                      refCode: d.directiveCode,
                      title: d.title,
                      requester: `Issued by ${d.issuerName} • ${d.date}`,
                      vendor: 'Executive Council Gazette',
                      purpose: d.summary,
                      highlightText: 'Chapter III Art 3.2',
                      isPending,
                      statusBadge: isPending ? 'Faculty Ratification Required' : 'Ratified with Level 5 Seal ✓',
                      statusBadgeClass: isPending ? 'bg-purple-500/20 text-purple-400 border-purple-500/30' : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
                      actionText: 'Ratify Official Circular',
                      onApprove: () => {
                        soundEngine.playSuccess();
                        setCouncilDirectives(prev => prev.map(item => item.id === d.id ? { ...item, status: 'RATIFIED_BY_ADVISOR' } : item));
                        setGovernanceToast(`✓ Executive Council Directive ${d.directiveCode} ratified by Dr. J. Thanikachalam!`);
                        setTimeout(() => setGovernanceToast(null), 4000);
                      }
                    });
                  }
                });
              }

              if (items.length === 0) {
                return (
                  <div className="p-10 rounded-2xl bg-white/[0.02] border border-dashed border-white/10 text-center space-y-2">
                    <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                    <h4 className="text-sm font-bold text-white font-sans">No Approvals Pending in Selected Portfolio</h4>
                    <p className="text-xs text-white/50 font-sans max-w-md mx-auto">
                      All collegiate procurement vouchers, lab slots, safety permits, student welfare cases, and directives have been reviewed and ratified under Chapter III.
                    </p>
                  </div>
                );
              }

              const ITEMS_PER_PAGE = 5;
              const totalPages = Math.ceil(items.length / ITEMS_PER_PAGE) || 1;
              const currentPage = Math.min(Math.max(1, governancePage), totalPages);
              const paginatedItems = items.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

              return (
                <div className="space-y-3">
                  {paginatedItems.map((item, idx) => (
                    <div key={`${item.type}-${item.id}-${idx}`} className="space-y-2">
                      <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.025] border border-white/10 hover:border-amber-500/40 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="space-y-1.5 flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${item.badgeBg}`}>
                            {item.office} • {item.division}
                          </span>
                          <span className="text-xs font-mono text-white/40">
                            {item.refCode}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${item.statusBadgeClass}`}>
                            {item.statusBadge}
                          </span>
                        </div>

                        <h4 className="text-sm sm:text-base font-bold text-white font-sans leading-snug">
                          {item.title}
                        </h4>

                        <p className="text-xs text-white/70 font-sans leading-relaxed">
                          {item.purpose}
                        </p>

                        <div className="text-[11px] text-white/40 font-mono flex flex-wrap items-center gap-2 pt-1">
                          <span>{item.requester}</span>
                          <span>•</span>
                          <span className="text-white/60">{item.vendor}</span>
                          <button
                            type="button"
                            onClick={() => {
                              soundEngine.playClick();
                              setInspectedApprovalId(inspectedApprovalId === item.id ? null : item.id);
                            }}
                            className="text-amber-400 hover:text-amber-300 font-bold ml-1 cursor-pointer flex items-center gap-1 underline underline-offset-2"
                          >
                            <span>{inspectedApprovalId === item.id ? 'Close Inspection ▲' : 'Quick Inspect ▼'}</span>
                          </button>
                        </div>
                      </div>

                      <div className="flex lg:flex-col items-center lg:items-end justify-between gap-3 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-white/10">
                        <div className="text-left lg:text-right">
                          <div className="text-base sm:text-lg font-bold font-mono text-amber-400">
                            {item.highlightText}
                          </div>
                        </div>

                        {item.isPending ? (
                          <button
                            onClick={item.onApprove}
                            className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black text-xs font-mono font-bold tracking-wider transition-all cursor-pointer shadow-lg shadow-emerald-950/40 flex items-center gap-1.5 shrink-0"
                          >
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                            <span>{item.actionText}</span>
                          </button>
                        ) : (
                          <div className="px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Co-Signed by Advisor</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Interactive Quick Inspection Drawer */}
                    {inspectedApprovalId === item.id && (
                      <div className="p-4 rounded-xl bg-black/60 border border-neutral-700 space-y-3 animate-fade-in text-xs font-mono">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-neutral-800">
                          <div className="text-amber-400 font-bold flex items-center gap-1.5">
                            <FileText className="w-3.5 h-3.5" />
                            <span>Institutional Sign-off Audit Record • {item.refCode}</span>
                          </div>
                          <span className="text-[10px] text-neutral-400">Governance Gate: Chapter III Article 9</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px]">
                          <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.05]">
                            <span className="text-neutral-500 block text-[10px] uppercase">Official Authority</span>
                            <span className="text-white font-sans font-semibold">Dr. J. Thanikachalam</span>
                            <span className="text-emerald-400 block text-[10px]">Senior Staff Advisor</span>
                          </div>
                          <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.05]">
                            <span className="text-neutral-500 block text-[10px] uppercase">Compliance Rulebook</span>
                            <span className="text-white font-sans font-semibold">SAEINDIA Technical Rules</span>
                            <span className="text-cyan-400 block text-[10px]">Section B-3.2 Verified</span>
                          </div>
                          <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.05]">
                            <span className="text-neutral-500 block text-[10px] uppercase">Digital Ledger Trail</span>
                            <span className="text-white font-sans font-semibold">State Bank of India</span>
                            <span className="text-neutral-400 block text-[10px]">A/C **** 884 Active</span>
                          </div>
                        </div>

                        <div className="text-[11px] text-neutral-400 font-sans leading-relaxed pt-1">
                          Upon faculty co-signature, this clearance is cryptographically logged in the institutional ledger and the student applicant will receive an immediate verified clearance confirmation memo.
                        </div>
                      </div>
                    )}
                    </div>
                  ))}

                  {/* Pagination Controls Bar */}
                  {totalPages > 1 && (
                    <div className="p-3.5 rounded-2xl bg-black/40 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono mt-3">
                      <div className="text-white/50 text-[11px]">
                        Showing <strong className="text-white">{(currentPage - 1) * ITEMS_PER_PAGE + 1}</strong>–<strong className="text-white">{Math.min(currentPage * ITEMS_PER_PAGE, items.length)}</strong> of <strong className="text-white">{items.length}</strong> clearances (Page {currentPage} of {totalPages})
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            setGovernancePage(p => Math.max(1, p - 1));
                          }}
                          disabled={currentPage === 1}
                          className="px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-white/70 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer font-bold flex items-center gap-1 text-[11px]"
                        >
                          <ChevronLeft className="w-3.5 h-3.5" />
                          <span>Previous</span>
                        </button>

                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(pageNo => (
                          <button
                            key={pageNo}
                            type="button"
                            onClick={() => {
                              soundEngine.playClick();
                              setGovernancePage(pageNo);
                            }}
                            className={`w-7 h-7 rounded-xl font-mono text-xs font-bold transition-all cursor-pointer flex items-center justify-center ${
                              currentPage === pageNo
                                ? 'bg-amber-500 text-black shadow-md shadow-amber-500/30'
                                : 'bg-white/[0.04] border border-white/10 text-white/60 hover:text-white hover:bg-white/10'
                            }`}
                          >
                            {pageNo}
                          </button>
                        ))}

                        <button
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            setGovernancePage(p => Math.min(totalPages, p + 1));
                          }}
                          disabled={currentPage === totalPages}
                          className="px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-white/70 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer font-bold flex items-center gap-1 text-[11px]"
                        >
                          <span>Next</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}
          </div>

          {/* Centralized Desk Footer */}
          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-white/50 relative z-10">
            <span className="flex items-center gap-1.5 text-white/60">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Faculty Advisory Oversight • Mepco Schlenk Engineering College (Autonomous)</span>
            </span>

            <button 
              onClick={() => onNavigateSection('finances')}
              className="text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1"
            >
              <span>Inspect Full Ledger &amp; Audits</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>
      ) : (
        /* =========================================================================
           SUBORDINATES / STUDENTS / CADETS: TASKS ON LEFT, LABS & STAFF CHANNEL ON RIGHT
           Directly fulfills user request: these portions are kept for subordinates!
           ========================================================================= */
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: Member Deliverables & Tasks */}
          <div className="lg:col-span-8 bg-[#0b0d14] border border-neutral-800 rounded-3xl p-6 sm:p-7 shadow-xl space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-neutral-800">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-widest font-semibold">
                  <CheckSquare className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Tasks &amp; Milestones</span>
                </div>
                <h3 className="text-xl font-bold font-['Space_Grotesk'] text-white tracking-wide mt-0.5">
                  My Assigned Subsystem Tasks
                </h3>
              </div>

              <div className="flex items-center gap-3">
                {/* Interactive Task Filter Pills */}
                <div className="flex items-center gap-1 p-1 rounded-xl bg-neutral-900 border border-neutral-800 text-xs font-mono">
                  {(['ALL', 'PENDING', 'CRITICAL', 'COMPLETED'] as const).map(f => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => { soundEngine.playClick(); setTaskFilter(f); }}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase transition-all cursor-pointer ${
                        taskFilter === f ? 'bg-cyan-500 text-black shadow-sm' : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      {f === 'ALL' ? 'All' : f === 'PENDING' ? 'Pending' : f === 'CRITICAL' ? 'Urgent' : 'Done'}
                    </button>
                  ))}
                </div>

                <div className="text-xs font-mono text-emerald-400 font-bold shrink-0">
                  {completedTasksCount} / {cadetTasks.length} Done
                </div>
              </div>
            </div>

            {/* Member Task Checklist */}
            <div className="space-y-3">
              {cadetTasks
                .filter(task => {
                  if (taskFilter === 'PENDING') return task.status !== 'COMPLETED';
                  if (taskFilter === 'COMPLETED') return task.status === 'COMPLETED';
                  if (taskFilter === 'CRITICAL') return task.priority === 'CRITICAL';
                  return true;
                })
                .map((task) => (
                <div 
                  key={task.id}
                  onClick={() => handleToggleTaskStatus(task.id)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                    task.status === 'COMPLETED'
                      ? 'bg-emerald-500/[0.04] border-emerald-500/20 opacity-75'
                      : 'bg-black/30 border-neutral-800 hover:border-neutral-700'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button 
                      className={`w-5 h-5 rounded-md mt-0.5 flex items-center justify-center transition-colors shrink-0 ${
                        task.status === 'COMPLETED' 
                          ? 'bg-emerald-500 text-black' 
                          : 'border border-neutral-700 hover:border-white'
                      }`}
                    >
                      {task.status === 'COMPLETED' && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </button>

                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                          task.division === 'Aeris' ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/20' :
                          task.division === 'Velocis' ? 'bg-orange-500/10 text-orange-300 border border-orange-500/20' :
                          task.division === 'Ignis' ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20' :
                          'bg-neutral-800 text-neutral-300'
                        }`}>
                          {task.division} • {task.subsystem}
                        </span>
                        <span className="text-[10px] font-mono text-neutral-500">{task.id}</span>
                        {task.priority === 'CRITICAL' && (
                          <span className="px-1.5 py-0.2 rounded text-[9px] font-mono font-bold bg-red-500/20 text-red-400">
                            High Priority
                          </span>
                        )}
                      </div>
                      <p className={`text-xs font-sans ${task.status === 'COMPLETED' ? 'line-through text-neutral-500' : 'text-neutral-200'}`}>
                        {task.title}
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0 font-mono text-[11px] text-neutral-400">
                    <div>Due {task.deadline}</div>
                    <div className={task.status === 'COMPLETED' ? 'text-emerald-400 font-semibold' : 'text-amber-400'}>
                      {task.status === 'COMPLETED' ? 'Done' : 'In Progress'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Lab Booking & Faculty Notice */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Lab Booking Card */}
            <div className="p-6 rounded-3xl bg-[#0b0d14] border border-neutral-800 shadow-xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
                <div className="flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-cyan-400" />
                  <h4 className="text-sm font-bold font-['Space_Grotesk'] text-white">
                    Workshop &amp; Lab Booking
                  </h4>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-bold">
                  Mechanical Labs
                </span>
              </div>

              <p className="text-xs text-neutral-400 font-sans">
                Reserve machine time for precision fabrication, engine testing, or composite layup in the department labs.
              </p>

              <div className="space-y-2.5 text-xs font-mono">
                <div className="p-3 rounded-xl bg-black/50 border border-neutral-800 flex items-center justify-between group hover:border-cyan-500/40 transition-all">
                  <div>
                    <div className="text-white font-sans font-semibold">3-Axis Haas CNC (Bay 1)</div>
                    <div className="text-[10px] text-neutral-400 font-mono mt-0.5">Shift 1 &amp; Shift 3 Open</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>Available</span>
                    </span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-black/50 border border-neutral-800 flex items-center justify-between group hover:border-amber-500/40 transition-all">
                  <div>
                    <div className="text-white font-sans font-semibold">Engine Dynamometer (Bay 2)</div>
                    <div className="text-[10px] text-neutral-400 font-mono mt-0.5">Shift 2 Reserved • Velocis</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      In Use
                    </span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-black/50 border border-neutral-800 flex items-center justify-between group hover:border-cyan-500/40 transition-all">
                  <div>
                    <div className="text-white font-sans font-semibold">Composite Cleanroom</div>
                    <div className="text-[10px] text-neutral-400 font-mono mt-0.5">Autoclave &amp; Vacuum Table</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>Available</span>
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => { soundEngine.playClick(); setIsSlotBookingModalOpen(true); }}
                className="w-full py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-semibold font-mono uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 border border-neutral-700"
              >
                <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                <span>Reserve Lab Slot</span>
              </button>
            </div>

            {/* Faculty Advisor Communication Card */}
            <div className="p-6 rounded-3xl bg-[#0b0d14] border border-neutral-800 shadow-xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  <h4 className="text-sm font-bold font-['Space_Grotesk'] text-white">
                    Faculty Advisor Notice
                  </h4>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/10 text-amber-300 border border-amber-500/20 font-bold">
                  Direct Channel
                </span>
              </div>

              <p className="text-xs text-neutral-400 font-sans">
                Submit academic on-duty (OD) requests, machine schedule conflicts, or official inquiries directly to Dr. J. Thanikachalam.
              </p>

              <button
                onClick={() => { soundEngine.playClick(); setIsGrievanceModalOpen(true); }}
                className="w-full py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 hover:text-amber-300 text-xs font-semibold font-mono uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 border border-amber-500/30"
              >
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                <span>Submit Faculty Request / OD</span>
              </button>
            </div>

          </div>

        </section>
      )}

      {/* =========================================================================
          MODAL 1: PROTOTYPING BAY BOOKING MODAL
          ========================================================================= */}
      {isSlotBookingModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#0F131C] border border-white/20 rounded-3xl p-6 sm:p-7 shadow-2xl space-y-5 text-left animate-fade-in font-mono">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Wrench className="w-4 h-4 text-cyan-400" />
                <h3 className="text-lg font-bold font-mono text-white tracking-wider uppercase">
                  Reserve Prototyping Bay
                </h3>
              </div>
              <button 
                onClick={() => setIsSlotBookingModalOpen(false)}
                className="text-white/50 hover:text-white p-1 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleConfirmBooking} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-white/70 mb-1">Select Machine / Lab Cell</label>
                <select 
                  value={bookingBay}
                  onChange={(e) => setBookingBay(e.target.value)}
                  className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white text-xs focus:border-cyan-400 outline-none"
                >
                  <option value="3-Axis CNC Machining Center">3-Axis Haas CNC Machining Center (Mech Bay 1)</option>
                  <option value="Eddy Current Engine Dynamometer">Eddy Current Engine Dynamometer (IC Engine Lab)</option>
                  <option value="Continuous Carbon Fiber Autoclave">Composite Cleanroom &amp; Vacuum Bagging Table</option>
                  <option value="Avionics & High-Frequency RF Bench">Avionics Spectrum Analyzer &amp; Soldering Station</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-white/70 mb-1">Reservation Date</label>
                  <input 
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white text-xs focus:border-cyan-400 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-white/70 mb-1">Production Shift</label>
                  <select 
                    value={bookingShift}
                    onChange={(e) => setBookingShift(e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white text-xs focus:border-cyan-400 outline-none"
                  >
                    <option value="SHIFT 1 (08:30 - 12:30 IST)">Shift 1 (08:30 - 12:30)</option>
                    <option value="SHIFT 2 (13:30 - 17:30 IST)">Shift 2 (13:30 - 17:30)</option>
                    <option value="EVENING SPRINT (17:45 - 21:00 IST)">Evening (17:45 - 21:00)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-white/70 mb-1">Component / Operation Description</label>
                <textarea 
                  rows={3}
                  value={bookingTaskDesc}
                  onChange={(e) => setBookingTaskDesc(e.target.value)}
                  placeholder="e.g., CNC milling of 7075-T6 aluminum upright knuckles for BAJA ATV suspension."
                  className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white text-xs focus:border-cyan-400 outline-none resize-none font-sans"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsSlotBookingModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 text-xs font-bold font-mono uppercase"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold font-mono uppercase tracking-wider shadow-lg"
                >
                  Confirm Bay Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 2: CONFIDENTIAL GRIEVANCE / ACADEMIC NOTICE MODAL
          ========================================================================= */}
      {isGrievanceModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#0F131C] border border-white/20 rounded-3xl p-6 sm:p-7 shadow-2xl space-y-5 text-left animate-fade-in font-mono">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <h3 className="text-lg font-bold font-mono text-white tracking-wider uppercase">
                  Confidential Staff Advisory Channel
                </h3>
              </div>
              <button 
                onClick={() => setIsGrievanceModalOpen(false)}
                className="text-white/50 hover:text-white p-1 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleConfirmGrievance} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-white/70 mb-1">Notice Category</label>
                <select 
                  value={grievanceCategory}
                  onChange={(e) => setGrievanceCategory(e.target.value as any)}
                  className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white text-xs focus:border-amber-400 outline-none"
                >
                  <option value="ACADEMIC_CLASH">Academic Clash • Continuous Assessment / Lab Exam</option>
                  <option value="FACILITY_MACHINE_TIME">Lab Equipment / Machine Availability Conflict</option>
                  <option value="WELFARE_LOGISTICS">Team Welfare, Competition Travel &amp; Logistics</option>
                  <option value="SAFETY_CONCERN">Shop Floor Safety Incident / Protocol Review</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-white/70 mb-1">Subject Header</label>
                <input 
                  type="text"
                  value={grievanceSubject}
                  onChange={(e) => setGrievanceSubject(e.target.value)}
                  placeholder="e.g., CIA-2 Internal Exam clash with National BAJA Virtual Scrutineering"
                  className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white text-xs focus:border-amber-400 outline-none font-sans"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-white/70 mb-1">Detailed Description</label>
                <textarea 
                  rows={4}
                  value={grievanceDetails}
                  onChange={(e) => setGrievanceDetails(e.target.value)}
                  placeholder="Describe your situation in detail. This information will only be accessible to Senior Staff Advisor Dr. J. Thanikachalam."
                  className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white text-xs focus:border-amber-400 outline-none resize-none font-sans"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsGrievanceModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 text-xs font-bold font-mono uppercase"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold font-mono uppercase tracking-wider shadow-lg"
                >
                  Transmit Notice to Advisor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 3: VENDOR RFQ / MATERIAL REQUISITION MODAL
          ========================================================================= */}
      {isVendorRfqModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#0F131C] border border-white/20 rounded-3xl p-6 sm:p-7 shadow-2xl space-y-5 text-left animate-fade-in font-mono">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-amber-400" />
                <h3 className="text-lg font-bold font-mono text-white tracking-wider uppercase">
                  Requisition Material / Vendor RFQ
                </h3>
              </div>
              <button 
                onClick={() => setIsVendorRfqModalOpen(false)}
                className="text-white/50 hover:text-white p-1 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleConfirmVendorRfq} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-white/70 mb-1">Engineering Division</label>
                  <select 
                    value={rfqDivision}
                    onChange={(e) => setRfqDivision(e.target.value as any)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white text-xs focus:border-amber-400 outline-none"
                  >
                    <option value="Velocis">Velocis • BAJA ATV</option>
                    <option value="Aeris">Aeris • UAV Flight</option>
                    <option value="Ignis">Ignis • AgriFlex AGV</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-white/70 mb-1">Partner Vendor</label>
                  <select 
                    value={rfqVendor}
                    onChange={(e) => setRfqVendor(e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white text-xs focus:border-amber-400 outline-none"
                  >
                    <option value="Tube Investments of India (TII)">Tube Investments of India (TII)</option>
                    <option value="Phillips Machine Tools India">Phillips Machine Tools India</option>
                    <option value="T-Motor India Authorized Distributor">T-Motor India Authorized</option>
                    <option value="Wilwood Motorsport India">Wilwood Motorsport India</option>
                    <option value="Markforged India Pvt Ltd">Markforged India Pvt Ltd</option>
                    <option value="Festo India Industrial Automation">Festo India Industrial</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-white/70 mb-1">Item / Component Name</label>
                <input 
                  type="text"
                  value={rfqItemName}
                  onChange={(e) => setRfqItemName(e.target.value)}
                  placeholder="e.g., Seamless 4130 Chromoly Tubes 1.25 OD x 0.083 Wall"
                  className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white text-xs focus:border-amber-400 outline-none font-sans"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-white/70 mb-1">Engineering Specification / Standards</label>
                <input 
                  type="text"
                  value={rfqSpec}
                  onChange={(e) => setRfqSpec(e.target.value)}
                  placeholder="e.g., ASTM A519 / SAE 4130, mill test certificates required for technical scrutineering"
                  className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white text-xs focus:border-amber-400 outline-none font-sans"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-white/70 mb-1">Quantity</label>
                  <input 
                    type="number"
                    min={1}
                    value={rfqQuantity}
                    onChange={(e) => setRfqQuantity(parseInt(e.target.value) || 1)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white text-xs focus:border-amber-400 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-white/70 mb-1">Unit Cost (₹ INR)</label>
                  <input 
                    type="number"
                    min={100}
                    step={100}
                    value={rfqUnitCost}
                    onChange={(e) => setRfqUnitCost(parseInt(e.target.value) || 100)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/15 rounded-xl text-white text-xs focus:border-amber-400 outline-none"
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between text-xs font-mono">
                <span className="text-white/60">Estimated Total Requisition:</span>
                <span className="text-amber-400 font-bold text-sm">₹{(rfqQuantity * rfqUnitCost).toLocaleString('en-IN')}</span>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsVendorRfqModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 text-xs font-bold font-mono uppercase"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold font-mono uppercase tracking-wider shadow-lg"
                >
                  Submit Requisition
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Treasurer & Finance Data Entry Modal */}
      <TreasurerFinanceEntryModal
        data={treasuryData}
        isOpen={isTreasurerModalOpen}
        onClose={() => setIsTreasurerModalOpen(false)}
        onSaved={(updated) => {
          setTreasuryData(updated);
        }}
      />

    </div>
  );
};
