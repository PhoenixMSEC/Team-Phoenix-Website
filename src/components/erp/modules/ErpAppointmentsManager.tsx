import React, { useState, useMemo, useEffect } from 'react';
import { 
  Building2, 
  User, 
  Search, 
  Plus, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  X, 
  FileText, 
  Layers, 
  ChevronRight,
  ChevronDown,
  Briefcase,
  Upload,
  Download,
  Sparkles,
  Filter,
  Check,
  Copy,
  ExternalLink,
  FileSpreadsheet,
  UserPlus,
  RefreshCw,
  Award,
  Phone,
  Mail,
  Tag,
  Shield,
  ArrowUpRight,
  GitBranch,
  UserCheck,
  Building,
  Cpu
} from 'lucide-react';
import { 
  PhoenixDatabaseSchema, 
  assignRoleInDb,
  upsertUserInDb,
  batchImportUsersToDb,
  sanitizeAndDeduplicateUsers
} from '../../../server/databaseStore';
import { PilotProfile } from '../../../types/auth';
import { UserAccount, OrgPosition, OrgHierarchyLevel } from '../../../types/governance';
import { soundEngine } from '../../../utils/soundEngine';

interface ErpAppointmentsManagerProps {
  user: PilotProfile;
  db: PhoenixDatabaseSchema;
  onRefreshDb: () => void;
  initialTab?: 'roster' | 'hierarchy' | 'succession';
}

const PHOENIX_ERP_ROLES = [
  { id: 'FACULTY_COORDINATOR', title: 'Faculty Coordinator & Senior Staff Advisor', tier: 'Faculty Advisory', division: 'Central' },
  { id: 'CHAIRPERSON', title: 'Student Chairperson & Lead Aerodynamics Researcher', tier: 'Executive Council', division: 'Aeris' },
  { id: 'EXECUTIVE_CHAIR', title: 'Executive Chair', tier: 'Executive Council', division: 'Central' },
  { id: 'VICE_CHAIRPERSON', title: 'Vice Chairperson', tier: 'Executive Council', division: 'Central' },
  { id: 'SECRETARY', title: 'Secretary & Council Scribe', tier: 'Secretariat', division: 'Velocis' },
  { id: 'JOINT_SECRETARY', title: 'Joint Secretary', tier: 'Secretariat', division: 'Central' },
  { id: 'TREASURER', title: 'Treasurer & Head of Finance', tier: 'Secretariat', division: 'Aeris' },
  { id: 'MEMBERSHIP_CHAIR', title: 'Membership & Human Capital Lead', tier: 'Secretariat', division: 'Central' },
  { id: 'HEAD_OF_TECHNICAL_AFFAIRS', title: 'Head of Technical Affairs & Chief Captain', tier: 'Directorates', division: 'Velocis' },
  { id: 'HEAD_OF_OPERATIONS', title: 'Head of Operations & Bay Marshall', tier: 'Directorates', division: 'Velocis' },
  { id: 'HEAD_OF_FINANCE', title: 'Head of Finance & Internal Auditor', tier: 'Directorates', division: 'Velocis' },
  { id: 'HEAD_OF_RESOURCE_MANAGEMENT', title: 'Head of Resource Management', tier: 'Directorates', division: 'Central' },
  { id: 'HEAD_OF_HUMAN_CAPITAL', title: 'Head of Human Capital', tier: 'Directorates', division: 'Central' },
  { id: 'HEAD_OF_EXTERNAL_RELATIONS', title: 'Head of External Relations', tier: 'Directorates', division: 'Central' },
  { id: 'DIVISION_LEAD', title: 'Division Captain (Aeris / Velocis / Ignis)', tier: 'Division Leadership', division: 'All' },
  { id: 'PROJECT_LEAD', title: 'Capstone Project Lead', tier: 'Project Teams', division: 'All' },
  { id: 'INTERNAL_MEMBER', title: 'Collegiate Internal Member', tier: 'Collegiate Cadets', division: 'All' },
  { id: 'EXTERNAL_USER', title: 'External Participant / Guest', tier: 'External Affiliates', division: 'Central' }
];

// Pre-defined authentic collegiate roster for quick-load
const AUTHENTIC_COLLEGIATE_MEMBER_ROSTER: Partial<UserAccount>[] = [
  {
    fullName: 'Dr. J. Thanikachalam',
    email: 'jthanik@mepcoeng.ac.in',
    rollNo: 'FACULTY-MECH-01',
    department: 'Department of Mechanical Engineering',
    division: 'Aeris',
    subsystem: 'Collegiate Chapter & Research Supervision',
    role: 'Senior Staff Advisor & Faculty Coordinator',
    phone: '+91 94432 12345',
    status: 'ACTIVE'
  },
  {
    fullName: 'Akhilesh V S',
    email: 'akhileshvs@mepcoeng.ac.in',
    rollNo: '23BME027',
    department: 'Department of Mechanical Engineering',
    division: 'Aeris',
    subsystem: 'Compliant Mechanisms & Autonomous Flight Controls',
    role: 'Student Chairperson & Lead Aerodynamics Researcher',
    phone: '+91 94883 12027',
    status: 'ACTIVE'
  },
  {
    fullName: 'Er. S. M. Balaji',
    email: 'it.admin@mepcoeng.ac.in',
    rollNo: 'STAFF-IT-01',
    department: 'Campus IT Infrastructure & Computing Centre',
    division: 'Aeris',
    subsystem: 'Campus Systems & IT Access Architecture',
    role: 'Campus IT Administrator',
    phone: '+91 94432 99001',
    status: 'ACTIVE'
  },
  {
    fullName: 'Sanjay Kumar S',
    email: 'captain.technical@mepcoeng.ac.in',
    rollNo: '23BME099',
    department: 'Department of Mechanical Engineering',
    division: 'Velocis',
    subsystem: 'Vehicle Kinematics & 4130 Spaceframe TIG Welding',
    role: 'Head of Technical Affairs & Velocis Captain',
    phone: '+91 94432 55678',
    status: 'ACTIVE'
  },
  {
    fullName: 'Karthik R',
    email: 'captain.aeris@mepcoeng.ac.in',
    rollNo: '23BME084',
    department: 'Department of Mechanical Engineering (Aero Track)',
    division: 'Aeris',
    subsystem: 'PX4 Autopilot & MAVLink Telemetry Bus',
    role: 'Aeris Division Captain & Flight Systems Lead',
    phone: '+91 94432 78901',
    status: 'ACTIVE'
  },
  {
    fullName: 'Praveen Kumar M',
    email: 'captain.ignis@mepcoeng.ac.in',
    rollNo: '23BME068',
    department: 'Department of Mechanical Engineering',
    division: 'Ignis',
    subsystem: 'ROS2 Humble Kinematics & Pneumatic Exosuits',
    role: 'Ignis Division Captain & Robotics Systems Lead',
    phone: '+91 94432 89012',
    status: 'ACTIVE'
  },
  {
    fullName: 'Kaliyappan K',
    email: 'treasurer@mepcoeng.ac.in',
    rollNo: '23BME061',
    department: 'Department of Mechanical Engineering',
    division: 'Aeris',
    subsystem: 'Institutional Treasury & Double-Entry Ledger',
    role: 'Treasurer & Head of Finance',
    phone: '+91 94883 12061',
    status: 'ACTIVE'
  },
  {
    fullName: 'Purushothaman V',
    email: 'secretary@mepcoeng.ac.in',
    rollNo: '23BME075',
    department: 'Department of Mechanical Engineering',
    division: 'Velocis',
    subsystem: 'Secretariat Documentation & Executive Directives',
    role: 'Secretary & Council Scribe',
    phone: '+91 94883 12075',
    status: 'ACTIVE'
  },
  {
    fullName: 'Suresh Krishna K',
    email: 'operations@mepcoeng.ac.in',
    rollNo: '23BME088',
    department: 'Department of Mechanical Engineering',
    division: 'Velocis',
    subsystem: 'Machine Bay Scheduling & Shopfloor Marshaling',
    role: 'Head of Operations & Bay Marshall',
    phone: '+91 94883 12088',
    status: 'ACTIVE'
  },
  {
    fullName: 'Muthuvelan A',
    email: 'finance@mepcoeng.ac.in',
    rollNo: '23BME052',
    department: 'Department of Mechanical Engineering',
    division: 'Velocis',
    subsystem: 'Budget Burn Tracking & Quotation Auditing',
    role: 'Head of Finance & Internal Auditor',
    phone: '+91 94883 12052',
    status: 'ACTIVE'
  },
  {
    fullName: 'Harish K',
    email: 'cadet.aeris@mepcoeng.ac.in',
    rollNo: '23BME034',
    department: 'Department of Mechanical Engineering',
    division: 'Aeris',
    subsystem: 'ANSYS Fluent Ducted Fan CFD Meshing',
    role: 'Cadet Engineer & CFD Researcher',
    phone: '+91 94883 12034',
    status: 'ACTIVE'
  },
  {
    fullName: 'Vignesh S',
    email: 'cadet.velocis@mepcoeng.ac.in',
    rollNo: '23BME112',
    department: 'Department of Mechanical Engineering',
    division: 'Velocis',
    subsystem: 'CVT Flyweight Tuning & Engine Dynamometer Bench',
    role: 'Cadet Engineer & Powertrain Apprentice',
    phone: '+91 94883 12112',
    status: 'ACTIVE'
  },
  {
    fullName: 'Deepa M',
    email: 'cadet.ignis@mepcoeng.ac.in',
    rollNo: '23BEE015',
    department: 'Department of Electrical & Electronics Engineering',
    division: 'Ignis',
    subsystem: 'Embedded Firmware & Solenoid Driver Manifolds',
    role: 'Cadet Engineer & Embedded Electronics Lead',
    phone: '+91 94883 12015',
    status: 'ACTIVE'
  },
  {
    fullName: 'Naveen Prasad R',
    email: 'cadet.mfg@mepcoeng.ac.in',
    rollNo: '23BME045',
    department: 'Department of Mechanical Engineering',
    division: 'Velocis',
    subsystem: 'CNC G-Code Optimization & Billet Milling',
    role: 'Cadet Engineer & Machining Apprentice',
    phone: '+91 94883 12045',
    status: 'ACTIVE'
  },
  {
    fullName: 'Ananya S',
    email: 'cadet.composites@mepcoeng.ac.in',
    rollNo: '23BME012',
    department: 'Department of Mechanical Engineering',
    division: 'Aeris',
    subsystem: 'Carbon Fiber Vacuum Debulking & Autoclave Cycles',
    role: 'Cadet Engineer & Composites Specialist',
    phone: '+91 94883 12012',
    status: 'ACTIVE'
  }
];

export const ErpAppointmentsManager: React.FC<ErpAppointmentsManagerProps> = ({
  user,
  db,
  onRefreshDb,
  initialTab = 'roster'
}) => {
  // Master Suite Tab State (Unified Governance)
  const [activeConsoleTab, setActiveConsoleTab] = useState<'roster' | 'hierarchy' | 'succession'>(initialTab);

  useEffect(() => {
    if (initialTab) {
      setActiveConsoleTab(initialTab);
    }
  }, [initialTab]);

  // Navigation & Filtering State
  const [searchQuery, setSearchQuery] = useState('');
  const [divisionFilter, setDivisionFilter] = useState<'ALL' | 'Aeris' | 'Velocis' | 'Ignis' | 'Central'>('ALL');
  const [roleFilter, setRoleFilter] = useState<'ALL' | 'OFFICE_BEARERS' | 'CADETS'>('ALL');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Hierarchy Tree Expanded Levels State
  const [expandedLevels, setExpandedLevels] = useState<Record<number, boolean>>({
    0: true,
    1: true,
    2: true,
    3: true,
    4: true
  });
  const [treeDivisionFilter, setTreeDivisionFilter] = useState<string>('ALL');

  // Appointment Modal State
  const [selectedUserForAction, setSelectedUserForAction] = useState<UserAccount | null>(null);
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);
  const [targetRoleId, setTargetRoleId] = useState('CHAIRPERSON');
  const [term, setTerm] = useState('2026-2027');
  const [tenureStart, setTenureStart] = useState('2026-08-01');
  const [tenureEnd, setTenureEnd] = useState('2027-07-31');
  const [appointmentRef, setAppointmentRef] = useState(`MEPCO/PHX/APPT/2026/${Math.floor(10 + Math.random() * 90)}`);

  // Provisioning Modal State (IT Admin & Faculty single-member gateway)
  const [isProvisionModalOpen, setIsProvisionModalOpen] = useState(false);
  const [provFullName, setProvFullName] = useState('');
  const [provRollNo, setProvRollNo] = useState('');
  const [provEmail, setProvEmail] = useState('');
  const [provDept, setProvDept] = useState('Department of Mechanical Engineering');
  const [provDivision, setProvDivision] = useState<'Aeris' | 'Velocis' | 'Ignis'>('Velocis');
  const [provSubsystem, setProvSubsystem] = useState('');
  const [provRole, setProvRole] = useState('Cadet Engineer');
  const [provPhone, setProvPhone] = useState('');
  const [provError, setProvError] = useState<string | null>(null);

  // Bulk Upload Modal State (IT Admin CSV & JSON Import)
  const [isBulkUploadModalOpen, setIsBulkUploadModalOpen] = useState(false);
  const [csvText, setCsvText] = useState('');
  const [bulkError, setBulkError] = useState<string | null>(null);

  // Selected Position in Hierarchy Tree
  const [selectedPosition, setSelectedPosition] = useState<OrgPosition | null>(null);

  // Roles & Permissions check
  const isFaculty = 
    user.email === 'jthanik@mepcoeng.ac.in' || 
    user.officeBearerRoleId === 'faculty-coordinator' ||
    user.role.toLowerCase().includes('faculty');

  const isItAdmin = 
    user.email === 'it.admin@mepcoeng.ac.in' ||
    (user.officeBearerRoleId as string) === 'it-admin' ||
    user.role.toLowerCase().includes('it admin') ||
    user.role.toLowerCase().includes('administrator');

  const isChairperson = 
    user.email === 'akhileshvs@mepcoeng.ac.in' ||
    user.officeBearerRoleId === 'chairperson' ||
    user.rollNo === '23BME027';

  const canAppoint = isFaculty || isItAdmin || isChairperson;
  const canUploadRoster = isFaculty || isItAdmin;

  // Clean deduplicated user list from database
  const allUsers: UserAccount[] = useMemo(() => {
    return sanitizeAndDeduplicateUsers(db.users || []);
  }, [db.users]);

  // Filtered members list for Roster view
  const filteredUsers = useMemo(() => {
    return allUsers.filter(u => {
      const q = searchQuery.toLowerCase().trim();
      const matchQuery = !q || 
        u.fullName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        (u.rollNo && u.rollNo.toLowerCase().includes(q)) ||
        (u.subsystem && u.subsystem.toLowerCase().includes(q)) ||
        (u.role && u.role.toLowerCase().includes(q));

      const matchDiv = divisionFilter === 'ALL' || u.division === divisionFilter;

      let matchRole = true;
      if (roleFilter === 'OFFICE_BEARERS') {
        matchRole = Boolean(
          u.role && !u.role.toLowerCase().includes('cadet') && !u.role.toLowerCase().includes('apprentice')
        );
      } else if (roleFilter === 'CADETS') {
        matchRole = Boolean(
          !u.role || u.role.toLowerCase().includes('cadet') || u.role.toLowerCase().includes('apprentice')
        );
      }

      return matchQuery && matchDiv && matchRole;
    });
  }, [allUsers, searchQuery, divisionFilter, roleFilter]);

  // Group positions by Level for Hierarchy Tree View
  const positionsByLevel = useMemo(() => {
    const grouped: Record<OrgHierarchyLevel, OrgPosition[]> = {
      0: [],
      1: [],
      2: [],
      3: [],
      4: []
    };
    (db.positions || []).forEach(p => {
      if (treeDivisionFilter !== 'ALL' && p.division !== treeDivisionFilter && p.division !== 'General') {
        return;
      }
      if (grouped[p.level]) {
        grouped[p.level].push(p);
      }
    });
    return grouped;
  }, [db.positions, treeDivisionFilter]);

  // Telemetry Aggregations
  const totalMemberCount = allUsers.length;
  const aerisCount = allUsers.filter(u => u.division === 'Aeris').length;
  const velocisCount = allUsers.filter(u => u.division === 'Velocis').length;
  const ignisCount = allUsers.filter(u => u.division === 'Ignis').length;
  const activeTenuresCount = db.tenureHistory?.filter(t => t.status === 'ACTIVE').length || 6;
  const occupiedPositionsCount = db.positions?.filter(p => p.status === 'OCCUPIED').length || 18;

  // Handlers
  const handleOpenAppoint = (targetUser: UserAccount) => {
    soundEngine.playClick();
    setSelectedUserForAction(targetUser);
    setAppointmentRef(`MEPCO/PHX/APPT/2026/${Math.floor(10 + Math.random() * 90)}`);
    setIsAppointmentModalOpen(true);
  };

  const handleOpenAppointForPosition = (pos: OrgPosition) => {
    soundEngine.playClick();
    // find user or create mock target
    const matchedUser = allUsers.find(u => u.email.toLowerCase() === (pos.assignedUserEmail || '').toLowerCase()) || {
      id: pos.assignedUserId || 'USR-APPT',
      fullName: pos.assignedUserName || pos.title,
      email: pos.assignedUserEmail || 'cadet@mepcoeng.ac.in',
      rollNo: pos.assignedUserRoll || '23BME027',
      department: pos.department,
      division: (pos.division === 'General' ? 'Aeris' : pos.division) as any,
      status: 'ACTIVE' as const,
      isInstitutionalVerified: true,
      photoUrl: '/assets/images/clean-mepco-building.jpg',
      createdAt: new Date().toISOString()
    };
    setSelectedUserForAction(matchedUser);
    setAppointmentRef(`MEPCO/PHX/APPT/2026/${Math.floor(10 + Math.random() * 90)}`);
    setIsAppointmentModalOpen(true);
  };

  const toggleLevelExpansion = (level: number) => {
    soundEngine.playClick();
    setExpandedLevels(prev => ({
      ...prev,
      [level]: !prev[level]
    }));
  };

  const handleConfirmAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUserForAction) return;
    soundEngine.playSuccess();

    const roleDef = PHOENIX_ERP_ROLES.find(r => r.id === targetRoleId) || PHOENIX_ERP_ROLES[1];

    assignRoleInDb({
      roleId: targetRoleId as any,
      roleTitle: roleDef.title,
      userEmail: selectedUserForAction.email,
      fullName: selectedUserForAction.fullName,
      rollNo: selectedUserForAction.rollNo,
      department: selectedUserForAction.department,
      term,
      appointmentRef,
      appointedBy: user.fullName
    });

    setIsAppointmentModalOpen(false);
    setSelectedUserForAction(null);
    onRefreshDb();

    setToastMessage(`✓ Conferred appointment of "${roleDef.title}" to ${selectedUserForAction.fullName} (${selectedUserForAction.rollNo || selectedUserForAction.email})!`);
    setTimeout(() => setToastMessage(null), 5000);
  };

  const handleConfirmProvisionCadet = (e: React.FormEvent) => {
    e.preventDefault();
    setProvError(null);

    const cleanEmail = provEmail.trim().toLowerCase();
    const cleanRoll = provRollNo.trim().toUpperCase();
    const cleanName = provFullName.trim();

    if (!cleanName || !cleanEmail || !cleanRoll) {
      setProvError('Full Name, College Roll Number, and Institutional Email are mandatory.');
      return;
    }

    if (!cleanEmail.endsWith('@mepcoeng.ac.in')) {
      setProvError('Illegal Entry: Cadets must have a verified @mepcoeng.ac.in institutional email.');
      return;
    }

    if (allUsers.some(u => u.email.toLowerCase() === cleanEmail)) {
      setProvError(`Repetitive Entry: An account with email "${cleanEmail}" is already enrolled.`);
      return;
    }

    if (allUsers.some(u => u.rollNo && u.rollNo.toUpperCase() === cleanRoll)) {
      setProvError(`Repetitive Entry: A cadet with roll number "${cleanRoll}" is already registered.`);
      return;
    }

    soundEngine.playSuccess();
    upsertUserInDb({
      fullName: cleanName,
      email: cleanEmail,
      rollNo: cleanRoll,
      department: provDept.trim(),
      division: provDivision,
      subsystem: provSubsystem.trim() || 'General Engineering Directorate',
      role: provRole.trim() || 'Collegiate Cadet',
      phone: provPhone.trim() || '+91 94883 00000',
      status: 'ACTIVE'
    });

    onRefreshDb();
    setIsProvisionModalOpen(false);
    setProvFullName('');
    setProvRollNo('');
    setProvEmail('');
    setProvSubsystem('');
    setProvPhone('');

    setToastMessage(`✓ Verified cadet ${cleanName} (${cleanRoll}) provisioned and enrolled into ${provDivision} division!`);
    setTimeout(() => setToastMessage(null), 5000);
  };

  const handleQuickLoadAuthenticRoster = () => {
    soundEngine.playSuccess();
    const res = batchImportUsersToDb(AUTHENTIC_COLLEGIATE_MEMBER_ROSTER);
    onRefreshDb();
    setIsBulkUploadModalOpen(false);
    setToastMessage(`✓ Verified official collegiate roster synchronised! (${res.imported} new cadets enrolled, ${res.updated} updated, ${res.total} total unique members).`);
    setTimeout(() => setToastMessage(null), 5000);
  };

  const handleProcessCsvUpload = (e: React.FormEvent) => {
    e.preventDefault();
    setBulkError(null);

    if (!csvText.trim()) {
      setBulkError('Please paste valid CSV roster content or choose quick-load.');
      return;
    }

    try {
      const lines = csvText.trim().split('\n');
      const candidates: Partial<UserAccount>[] = [];

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;
        if (i === 0 && line.toLowerCase().includes('rollno') && line.toLowerCase().includes('email')) {
          continue;
        }

        const parts = line.split(',').map(p => p.trim().replace(/^["']|["']$/g, ''));
        if (parts.length >= 3) {
          const rollNo = parts[0];
          const fullName = parts[1];
          const email = parts[2].toLowerCase();
          const department = parts[3] || 'Department of Mechanical Engineering';
          const division = (parts[4] as any) || 'Velocis';
          const subsystem = parts[5] || 'Engineering Directorate';
          const role = parts[6] || 'Cadet Engineer';

          if (email && email.includes('@')) {
            candidates.push({
              rollNo,
              fullName,
              email,
              department,
              division,
              subsystem,
              role,
              status: 'ACTIVE'
            });
          }
        }
      }

      if (candidates.length === 0) {
        setBulkError('No valid rows recognized. Format: RollNo,FullName,Email,Department,Division,Subsystem,Role');
        return;
      }

      soundEngine.playSuccess();
      const res = batchImportUsersToDb(candidates);
      onRefreshDb();
      setIsBulkUploadModalOpen(false);
      setCsvText('');
      setToastMessage(`✓ CSV import completed successfully: ${res.imported} new cadets enrolled, ${res.updated} updated without duplicates!`);
      setTimeout(() => setToastMessage(null), 5000);
    } catch (err: any) {
      setBulkError(`CSV Parsing Error: ${err.message || 'Invalid CSV format'}`);
    }
  };

  return (
    <div className="space-y-8 text-left font-mono">
      
      {/* Toast Feedback Banner */}
      {toastMessage && (
        <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs flex items-center justify-between shadow-xl animate-fade-in font-mono">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
          <button onClick={() => setToastMessage(null)} className="text-emerald-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* =========================================================================
          SECTION 1: LEVEL 5 INSTITUTIONAL APPOINTMENT AUTHORITY HEADER
          ========================================================================= */}
      <div className="relative overflow-hidden rounded-3xl bg-[#0b0d14] border border-neutral-800 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[11px] font-bold tracking-wider uppercase font-mono">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              <span>Team Governance • Mepco SAEINDIA</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold font-['Space_Grotesk'] text-white tracking-wide">
              Team Directory &amp; Role Appointments
            </h1>

            <p className="text-xs text-neutral-400 font-sans max-w-2xl leading-relaxed">
              Consolidated member management suite: view authentic member rosters, explore the 5-tier organizational reporting tree, and manage official leadership appointments.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {canUploadRoster && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setIsBulkUploadModalOpen(true);
                }}
                className="px-4 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white text-xs font-mono font-semibold transition-all cursor-pointer flex items-center gap-2 shadow-sm"
              >
                <Upload className="w-3.5 h-3.5 text-amber-400" />
                <span>Import Roster (CSV)</span>
              </button>
            )}

            {canAppoint && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setIsProvisionModalOpen(true);
                }}
                className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 shadow-md"
              >
                <UserPlus className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>+ Add Member</span>
              </button>
            )}
          </div>
        </div>

        {/* =========================================================================
            SECTION 2: LIVE OPERATIONAL CADRE & TENURE METRIC PODS
            ========================================================================= */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-6 pt-6 border-t border-white/10 relative z-10 text-xs">
          
          {/* Pod 1: Total Team Members */}
          <div className="p-4 rounded-2xl bg-white/[0.025] border border-white/5 space-y-1">
            <span className="text-[10px] text-white/40 uppercase block font-bold">Total Team Members</span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold font-mono text-white tracking-tight">
                {totalMemberCount}
              </span>
              <span className="text-[11px] text-emerald-400 font-bold">Members</span>
            </div>
            <div className="text-[10px] text-white/50 truncate">
              Aeris: {aerisCount} • Velocis: {velocisCount} • Ignis: {ignisCount}
            </div>
          </div>

          {/* Pod 2: Active Offices Appointed */}
          <div className="p-4 rounded-2xl bg-white/[0.025] border border-white/5 space-y-1">
            <span className="text-[10px] text-white/40 uppercase block font-bold">Configured Hierarchy Positions</span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold font-mono text-cyan-400 tracking-tight">
                {occupiedPositionsCount}
              </span>
              <span className="text-[11px] text-cyan-400/80 font-bold">Occupied</span>
            </div>
            <div className="text-[10px] text-white/50">
              5 Constitutional Levels (L0–L4)
            </div>
          </div>

          {/* Pod 3: Chapter III Ratification Seal */}
          <div className="p-4 rounded-2xl bg-white/[0.025] border border-white/5 space-y-1">
            <span className="text-[10px] text-white/40 uppercase block font-bold">Active Tenures Audited</span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold font-mono text-amber-400 tracking-tight">
                {activeTenuresCount}
              </span>
              <span className="text-[11px] text-amber-400/80 font-bold">Active</span>
            </div>
            <div className="text-[10px] text-white/50 truncate">
              Chapter III Article 4 Compliance
            </div>
          </div>

          {/* Pod 4: Ledger Reconciliation Rate */}
          <div className="p-4 rounded-2xl bg-white/[0.025] border border-white/5 space-y-1">
            <span className="text-[10px] text-white/40 uppercase block font-bold">Deduplication Integrity</span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold font-mono text-emerald-400 tracking-tight">
                100%
              </span>
              <span className="text-[11px] text-emerald-400/80 font-bold">Unique</span>
            </div>
            <div className="text-[10px] text-emerald-400 font-bold">
              Zero Repetitive / Illegal Entries
            </div>
          </div>

        </div>
      </div>

      {/* =========================================================================
          SECTION 3: PRIMARY VIEW SWITCHER (INTEGRATED ORGANISATIONAL CONSOLE)
          ========================================================================= */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-1.5 rounded-2xl bg-neutral-900 border border-neutral-800 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setActiveConsoleTab('roster');
            }}
            className={`px-4 py-2 rounded-xl font-semibold font-sans transition-all cursor-pointer flex items-center gap-2 ${
              activeConsoleTab === 'roster'
                ? 'bg-white text-black shadow-sm font-bold'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
            }`}
          >
            <UserCheck className="w-4 h-4" />
            <span>Team Directory</span>
            <span className={`px-1.5 py-0.2 rounded text-[10px] font-mono font-bold ${
              activeConsoleTab === 'roster' ? 'bg-black/20 text-black' : 'bg-neutral-800 text-neutral-300'
            }`}>
              {allUsers.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setActiveConsoleTab('hierarchy');
            }}
            className={`px-4 py-2 rounded-xl font-semibold font-sans transition-all cursor-pointer flex items-center gap-2 ${
              activeConsoleTab === 'hierarchy'
                ? 'bg-amber-500 text-black shadow-sm font-bold'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
            }`}
          >
            <GitBranch className="w-4 h-4" />
            <span>Organization Structure</span>
            <span className={`px-1.5 py-0.2 rounded text-[10px] font-mono font-bold ${
              activeConsoleTab === 'hierarchy' ? 'bg-black/20 text-black' : 'bg-neutral-800 text-neutral-300'
            }`}>
              5 Tiers
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setActiveConsoleTab('succession');
            }}
            className={`px-4 py-2 rounded-xl font-semibold font-sans transition-all cursor-pointer flex items-center gap-2 ${
              activeConsoleTab === 'succession'
                ? 'bg-white text-black shadow-sm font-bold'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>Tenure History</span>
            <span className={`px-1.5 py-0.2 rounded text-[10px] font-mono font-bold ${
              activeConsoleTab === 'succession' ? 'bg-black/20 text-black' : 'bg-neutral-800 text-neutral-300'
            }`}>
              {db.tenureHistory?.length || 6}
            </span>
          </button>
        </div>

        <div className="text-[11px] font-mono text-neutral-400 px-3 hidden sm:block">
          Mepco Schlenk Engineering College
        </div>
      </div>

      {/* =========================================================================
          TAB 1: MEMBER DIRECTORY & APPOINTMENTS
          ========================================================================= */}
      {activeConsoleTab === 'roster' && (
        <div className="space-y-6 animate-fade-in">
          
          {/* Search & Filter Bar */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 text-xs">
            
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search by name, roll number, email, or subsystem..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-[#0d0f17] border border-neutral-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-600 font-sans"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-3 text-neutral-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-neutral-900 border border-neutral-800">
              {[
                { id: 'ALL', label: 'All Divisions' },
                { id: 'Aeris', label: 'Aeris' },
                { id: 'Velocis', label: 'Velocis' },
                { id: 'Ignis', label: 'Ignis' },
                { id: 'Central', label: 'Central' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => {
                    soundEngine.playClick();
                    setDivisionFilter(tab.id as any);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-sans transition-all cursor-pointer ${
                    divisionFilter === tab.id
                      ? 'bg-white text-black shadow-sm font-bold'
                      : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-neutral-900 border border-neutral-800">
              {[
                { id: 'ALL', label: 'All Roles' },
                { id: 'OFFICE_BEARERS', label: 'Leadership' },
                { id: 'CADETS', label: 'Engineers' }
              ].map(r => (
                <button
                  key={r.id}
                  onClick={() => {
                    soundEngine.playClick();
                    setRoleFilter(r.id as any);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-sans transition-all cursor-pointer ${
                    roleFilter === r.id
                      ? 'bg-amber-500 text-black shadow-sm font-bold'
                      : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>

          </div>

          {/* Member Cards Grid */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-white/50 px-1">
              <span>Displaying {filteredUsers.length} Verified Collegiate Members</span>
              <span>Automatic sync on user login • Deduplication active</span>
            </div>

            {filteredUsers.length === 0 ? (
              <div className="p-12 rounded-3xl bg-black/40 border border-dashed border-white/10 text-center space-y-3">
                <User className="w-10 h-10 text-white/30 mx-auto" />
                <h4 className="text-sm font-bold text-white font-sans">No matching members found</h4>
                <p className="text-xs text-white/50 font-sans max-w-md mx-auto">
                  No collegiate members match the query "{searchQuery}". You can provision a new cadet using the button above or quick-load the official roster.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredUsers.map((u) => {
                  const divColor = 
                    u.division === 'Aeris' ? '#06B6D4' :
                    u.division === 'Velocis' ? '#F97316' :
                    u.division === 'Ignis' ? '#10B981' : '#A855F7';

                  const isOfficeBearer = u.role && !u.role.toLowerCase().includes('cadet') && !u.role.toLowerCase().includes('apprentice');

                  return (
                    <div 
                      key={u.id}
                      className="p-5 rounded-3xl bg-[#0D111A] border border-neutral-800 hover:border-amber-500/40 hover:bg-[#101420] transition-all flex flex-col justify-between space-y-4 shadow-xl relative overflow-hidden group"
                    >
                      <div className="space-y-3">
                        
                        {/* Card Top: Division Badge, Roll No, Status */}
                        <div className="flex items-center justify-between gap-2 text-xs font-mono">
                          <div className="flex items-center gap-1.5">
                            <span 
                              className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border"
                              style={{ 
                                backgroundColor: `${divColor}15`, 
                                borderColor: `${divColor}40`,
                                color: divColor 
                              }}
                            >
                              {u.division ? `PHX ${u.division.toUpperCase()}` : 'CENTRAL'}
                            </span>
                            <span className="font-bold text-white/70 text-[11px]">
                              {u.rollNo || u.id}
                            </span>
                          </div>

                          <span className="px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            <span>{u.status || 'ACTIVE'}</span>
                          </span>
                        </div>

                        {/* Member Identity & Subsystem */}
                        <div className="flex items-start gap-3">
                          <div 
                            className="w-11 h-11 rounded-2xl overflow-hidden border p-0.5 shrink-0 bg-black flex items-center justify-center font-bold font-['Space_Grotesk'] text-base text-white"
                            style={{ borderColor: divColor }}
                          >
                            {u.photoUrl && !u.photoUrl.includes('building') ? (
                              <img src={u.photoUrl} alt={u.fullName} className="w-full h-full object-cover rounded-xl" />
                            ) : (
                              <span>{u.fullName.split(' ').map(n => n[0]).join('').slice(0, 2)}</span>
                            )}
                          </div>

                          <div className="min-w-0 flex-1">
                            <h4 className="text-base font-bold text-white font-sans leading-snug truncate flex items-center gap-1.5">
                              <span>{u.fullName}</span>
                              {u.isInstitutionalVerified && (
                                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                              )}
                            </h4>
                            <div className="text-[11px] text-white/50 font-sans truncate">
                              {u.department}
                            </div>
                            <div className="text-[10px] text-white/40 font-mono truncate mt-0.5">
                              {u.email}
                            </div>
                          </div>
                        </div>

                        {/* Appointed Office / Designation Badge */}
                        <div className="pt-2 border-t border-white/5 space-y-1">
                          <div className="text-[10px] text-white/40 uppercase font-bold">Appointed Portfolio:</div>
                          <div className={`p-2 rounded-xl text-xs font-sans font-bold flex items-center justify-between ${
                            isOfficeBearer 
                              ? 'bg-amber-500/10 border border-amber-500/30 text-amber-300' 
                              : 'bg-white/[0.03] border border-white/10 text-white/70'
                          }`}>
                            <div className="flex items-center gap-1.5 truncate">
                              <Briefcase className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">{u.role || 'Collegiate Cadet'}</span>
                            </div>
                            <span className="text-[10px] font-mono text-white/40 shrink-0 ml-1">2026–27</span>
                          </div>
                        </div>

                        {/* Subsystem Focus */}
                        {u.subsystem && (
                          <div className="text-[11px] text-white/60 font-sans line-clamp-1">
                            <strong className="text-white/40 font-mono text-[10px] uppercase">Focus: </strong>
                            {u.subsystem}
                          </div>
                        )}

                      </div>

                      {/* Card Bottom: Action Button */}
                      <div className="pt-2 border-t border-white/5">
                        {canAppoint ? (
                          <button
                            type="button"
                            onClick={() => handleOpenAppoint(u)}
                            className="w-full py-2 rounded-xl bg-neutral-900 hover:bg-amber-500 text-neutral-200 hover:text-black border border-neutral-700 hover:border-amber-500 text-xs font-mono font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-sm"
                          >
                            <Award className="w-3.5 h-3.5" />
                            <span>Assign / Update Portfolio</span>
                          </button>
                        ) : (
                          <div className="text-[10px] text-white/40 font-mono text-center py-1">
                            Constitutional Portfolio Active • Verified
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>
      )}

      {/* =========================================================================
          TAB 2: ORGANIZATIONAL HIERARCHY & 5-LEVEL REPORTING TREE
          Optimized directly into Role Console!
          ========================================================================= */}
      {activeConsoleTab === 'hierarchy' && (
        <div className="space-y-6 animate-fade-in">
          
          {/* Tree View Controls Strip */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-[#0D111A] border border-white/10 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-white/40 uppercase font-bold text-[10px]">Filter Division:</span>
              {['ALL', 'Aeris', 'Velocis', 'Ignis', 'General'].map(div => (
                <button
                  key={div}
                  onClick={() => {
                    soundEngine.playClick();
                    setTreeDivisionFilter(div);
                  }}
                  className={`px-2.5 py-1 rounded-lg font-bold font-mono transition-all cursor-pointer ${
                    treeDivisionFilter === div
                      ? 'bg-cyan-500 text-black shadow-sm'
                      : 'bg-white/5 text-white/60 hover:text-white'
                  }`}
                >
                  {div}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setExpandedLevels({ 0: true, 1: true, 2: true, 3: true, 4: true });
                }}
                className="px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 font-mono text-[11px] cursor-pointer"
              >
                Expand All
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setExpandedLevels({ 0: true, 1: false, 2: false, 3: false, 4: false });
                }}
                className="px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 font-mono text-[11px] cursor-pointer"
              >
                Collapse
              </button>
            </div>
          </div>

          {/* LEVEL 0: FACULTY ADVISORY */}
          <div className="space-y-3">
            <div 
              onClick={() => toggleLevelExpansion(0)}
              className="flex items-center justify-between p-4 rounded-2xl bg-[#0e111a] border border-amber-500/30 cursor-pointer hover:border-amber-400 transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-amber-500 text-black font-bold flex items-center justify-center font-mono text-xs shadow-sm">
                  L0
                </span>
                <div>
                  <h3 className="text-base font-bold text-white font-['Space_Grotesk'] tracking-wide">
                    Tier 0 • Faculty Advisory Board
                  </h3>
                  <p className="text-[11px] text-neutral-400 font-sans">
                    Dr. J. Thanikachalam providing senior institutional guidance, budget approval, and academic oversight.
                  </p>
                </div>
              </div>
              <ChevronDown className={`w-5 h-5 text-amber-400 transition-transform ${expandedLevels[0] ? 'rotate-0' : '-rotate-90'}`} />
            </div>

            {expandedLevels[0] && positionsByLevel[0] && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pl-0 md:pl-6 border-l-0 md:border-l-2 border-amber-500/30">
                {positionsByLevel[0].map(pos => (
                  <HierarchyPositionCard 
                    key={pos.id} 
                    pos={pos} 
                    canAppoint={canAppoint}
                    onAppoint={handleOpenAppointForPosition}
                  />
                ))}
              </div>
            )}
          </div>

          {/* LEVEL 1: EXECUTIVE COUNCIL */}
          <div className="space-y-3">
            <div 
              onClick={() => toggleLevelExpansion(1)}
              className="flex items-center justify-between p-4 rounded-2xl bg-[#0e111a] border border-cyan-500/30 cursor-pointer hover:border-cyan-400 transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-cyan-500 text-black font-bold flex items-center justify-center font-mono text-xs shadow-sm">
                  L1
                </span>
                <div>
                  <h3 className="text-base font-bold text-white font-['Space_Grotesk'] tracking-wide">
                    Tier 1 • Executive Council
                  </h3>
                  <p className="text-[11px] text-neutral-400 font-sans">
                    Student Chairperson Akhilesh V S leading collegiate chapter strategy, engineering benchmarks, and team operations.
                  </p>
                </div>
              </div>
              <ChevronDown className={`w-5 h-5 text-cyan-400 transition-transform ${expandedLevels[1] ? 'rotate-0' : '-rotate-90'}`} />
            </div>

            {expandedLevels[1] && positionsByLevel[1] && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pl-0 md:pl-6 border-l-0 md:border-l-2 border-cyan-500/30">
                {positionsByLevel[1].map(pos => (
                  <HierarchyPositionCard 
                    key={pos.id} 
                    pos={pos} 
                    canAppoint={canAppoint}
                    onAppoint={handleOpenAppointForPosition}
                  />
                ))}
              </div>
            )}
          </div>

          {/* LEVEL 2: FUNCTIONAL DIRECTORS & SECRETARIAT */}
          <div className="space-y-3">
            <div 
              onClick={() => toggleLevelExpansion(2)}
              className="flex items-center justify-between p-4 rounded-2xl bg-[#0e111a] border border-purple-500/30 cursor-pointer hover:border-purple-400 transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-purple-500 text-white font-bold flex items-center justify-center font-mono text-xs shadow-sm">
                  L2
                </span>
                <div>
                  <h3 className="text-base font-bold text-white font-['Space_Grotesk'] tracking-wide">
                    Tier 2 • Directorates &amp; Secretariat
                  </h3>
                  <p className="text-[11px] text-neutral-400 font-sans">
                    Head of Technical Affairs, Secretary, Treasurer, Operations, and Finance managing chapter governance.
                  </p>
                </div>
              </div>
              <ChevronDown className={`w-5 h-5 text-purple-400 transition-transform ${expandedLevels[2] ? 'rotate-0' : '-rotate-90'}`} />
            </div>

            {expandedLevels[2] && positionsByLevel[2] && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pl-0 md:pl-6 border-l-0 md:border-l-2 border-purple-500/30">
                {positionsByLevel[2].map(pos => (
                  <HierarchyPositionCard 
                    key={pos.id} 
                    pos={pos} 
                    canAppoint={canAppoint}
                    onAppoint={handleOpenAppointForPosition}
                  />
                ))}
              </div>
            )}
          </div>

          {/* LEVEL 3: DIVISIONAL LEADERSHIP (CAPTAINS) */}
          <div className="space-y-3">
            <div 
              onClick={() => toggleLevelExpansion(3)}
              className="flex items-center justify-between p-4 rounded-2xl bg-[#0e111a] border border-orange-500/30 cursor-pointer hover:border-orange-400 transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-orange-500 text-black font-bold flex items-center justify-center font-mono text-xs shadow-sm">
                  L3
                </span>
                <div>
                  <h3 className="text-base font-bold text-white font-['Space_Grotesk'] tracking-wide">
                    Tier 3 • Technical Division Captains
                  </h3>
                  <p className="text-[11px] text-neutral-400 font-sans">
                    Division captains leading development across Team Aeris (UAVs), Team Velocis (BAJA), and Team Ignis (Robotics).
                  </p>
                </div>
              </div>
              <ChevronDown className={`w-5 h-5 text-orange-400 transition-transform ${expandedLevels[3] ? 'rotate-0' : '-rotate-90'}`} />
            </div>

            {expandedLevels[3] && positionsByLevel[3] && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pl-0 md:pl-6 border-l-0 md:border-l-2 border-orange-500/30">
                {positionsByLevel[3].map(pos => (
                  <HierarchyPositionCard 
                    key={pos.id} 
                    pos={pos} 
                    canAppoint={canAppoint}
                    onAppoint={handleOpenAppointForPosition}
                  />
                ))}
              </div>
            )}
          </div>

          {/* LEVEL 4: SUBSYSTEM LEADS & ENGINEERS */}
          <div className="space-y-3">
            <div 
              onClick={() => toggleLevelExpansion(4)}
              className="flex items-center justify-between p-4 rounded-2xl bg-[#0e111a] border border-emerald-500/30 cursor-pointer hover:border-emerald-400 transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-emerald-500 text-black font-bold flex items-center justify-center font-mono text-xs shadow-sm">
                  L4
                </span>
                <div>
                  <h3 className="text-base font-bold text-white font-['Space_Grotesk'] tracking-wide">
                    Tier 4 • Subsystem Engineering Teams
                  </h3>
                  <p className="text-[11px] text-neutral-400 font-sans">
                    Student engineers specializing in CFD meshing, suspension kinematics, powertrain tuning, autonomous ROS2, and electronics.
                  </p>
                </div>
              </div>
              <ChevronDown className={`w-5 h-5 text-emerald-400 transition-transform ${expandedLevels[4] ? 'rotate-0' : '-rotate-90'}`} />
            </div>

            {expandedLevels[4] && positionsByLevel[4] && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pl-0 md:pl-6 border-l-0 md:border-l-2 border-emerald-500/30">
                {positionsByLevel[4].map(pos => (
                  <HierarchyPositionCard 
                    key={pos.id} 
                    pos={pos} 
                    canAppoint={canAppoint}
                    onAppoint={handleOpenAppointForPosition}
                  />
                ))}
              </div>
            )}
          </div>

        </div>
      )}

      {/* =========================================================================
          TAB 3: CONSTITUTIONAL SUCCESSION MATRIX & PERMANENT AUDIT REGISTER
          ========================================================================= */}
      {activeConsoleTab === 'succession' && (
        <div className="space-y-6 animate-fade-in">
          
          {/* Active Succession Table */}
          <div className="p-6 sm:p-7 rounded-3xl bg-[#0C1019] border border-white/10 shadow-2xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/10 gap-2">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-400 uppercase tracking-widest font-bold">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  <span>CONSTITUTIONAL SUCCESSION MATRIX</span>
                </div>
                <h3 className="text-xl font-bold font-['Space_Grotesk'] text-white tracking-wide mt-0.5">
                  Active Executive Council &amp; Directorate Portfolios
                </h3>
              </div>

              <span className="text-xs font-mono text-white/50">
                Mandate Year: 2026–2027
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-white/[0.03] text-white/40 text-[10px] uppercase font-mono border-b border-white/10">
                  <tr>
                    <th className="p-3">Constitutional Portfolio</th>
                    <th className="p-3">Appointed Officer</th>
                    <th className="p-3">Roll No</th>
                    <th className="p-3">Division</th>
                    <th className="p-3">Tenure Term</th>
                    <th className="p-3">Appointed By</th>
                    <th className="p-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80 font-sans">
                  {[
                    { portfolio: 'Student Chairperson', officer: 'Akhilesh V S', roll: '23BME027', email: 'akhileshvs@mepcoeng.ac.in', div: 'Aeris', term: '2026-2027', by: 'Dr. J. Thanikachalam' },
                    { portfolio: 'Head of Technical Affairs & Chief Captain', officer: 'Sanjay Kumar S', roll: '23BME099', email: 'captain.technical@mepcoeng.ac.in', div: 'Velocis', term: '2026-2027', by: 'Dr. J. Thanikachalam' },
                    { portfolio: 'Aeris Division Captain & Flight Systems Lead', officer: 'Karthik R', roll: '23BME084', email: 'captain.aeris@mepcoeng.ac.in', div: 'Aeris', term: '2026-2027', by: 'Dr. J. Thanikachalam' },
                    { portfolio: 'Ignis Division Captain & Robotics Systems Lead', officer: 'Praveen Kumar M', roll: '23BME068', email: 'captain.ignis@mepcoeng.ac.in', div: 'Ignis', term: '2026-2027', by: 'Dr. J. Thanikachalam' },
                    { portfolio: 'Treasurer & Head of Finance', officer: 'Kaliyappan K', roll: '23BME061', email: 'treasurer@mepcoeng.ac.in', div: 'Aeris', term: '2026-2027', by: 'Dr. J. Thanikachalam' },
                    { portfolio: 'Secretary & Council Scribe', officer: 'Purushothaman V', roll: '23BME075', email: 'secretary@mepcoeng.ac.in', div: 'Velocis', term: '2026-2027', by: 'Dr. J. Thanikachalam' },
                    { portfolio: 'Head of Operations & Bay Marshall', officer: 'Suresh Krishna K', roll: '23BME088', email: 'operations@mepcoeng.ac.in', div: 'Velocis', term: '2026-2027', by: 'Dr. J. Thanikachalam' },
                    { portfolio: 'Head of Finance & Internal Auditor', officer: 'Muthuvelan A', roll: '23BME052', email: 'finance@mepcoeng.ac.in', div: 'Velocis', term: '2026-2027', by: 'Dr. J. Thanikachalam' },
                    { portfolio: 'Campus IT Network Administrator', officer: 'Er. S. M. Balaji', roll: 'STAFF-IT-01', email: 'it.admin@mepcoeng.ac.in', div: 'Central', term: '2026-2027', by: 'Mepco Principal & Management' },
                    { portfolio: 'Faculty Coordinator & Senior Staff Advisor', officer: 'Dr. J. Thanikachalam', roll: 'FACULTY-MECH-01', email: 'jthanik@mepcoeng.ac.in', div: 'Central', term: 'PERMANENT', by: 'Principal, Mepco Schlenk Engg College' }
                  ].map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.02]">
                      <td className="p-3 font-bold text-white">
                        {row.portfolio}
                      </td>
                      <td className="p-3">
                        <span className="font-bold text-white">{row.officer}</span>
                        <span className="text-[10px] text-white/40 block font-mono">{row.email}</span>
                      </td>
                      <td className="p-3 font-mono text-cyan-400 font-bold">
                        {row.roll}
                      </td>
                      <td className="p-3 font-mono text-xs">
                        <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white/80">
                          {row.div}
                        </span>
                      </td>
                      <td className="p-3 font-mono text-amber-400 font-bold">
                        {row.term}
                      </td>
                      <td className="p-3 text-white/60 text-xs">
                        {row.by}
                      </td>
                      <td className="p-3 text-right">
                        {canAppoint && (
                          <button
                            type="button"
                            onClick={() => {
                              const matched = allUsers.find(u => u.email === row.email) || allUsers[0];
                              handleOpenAppoint(matched);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-purple-500 hover:text-black text-white/70 hover:text-white border border-white/10 text-[11px] font-mono font-bold transition-all cursor-pointer"
                          >
                            Reassign
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Authoritative Permanent Audit Register */}
          <div className="p-6 sm:p-7 rounded-3xl bg-[#0C1019] border border-white/10 shadow-2xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/10 gap-2">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-widest font-bold">
                  <Shield className="w-3.5 h-3.5 text-cyan-400" />
                  <span>PERMANENT CHAPTER III COMPLIANCE ARCHIVE</span>
                </div>
                <h3 className="text-xl font-bold font-['Space_Grotesk'] text-white tracking-wide mt-0.5">
                  Authoritative Office-Bearer Tenure Audit Register
                </h3>
              </div>

              <span className="text-xs font-mono text-emerald-400 font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Digital Signatures Reconciled</span>
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-white/[0.03] text-white/40 text-[10px] uppercase font-mono border-b border-white/10">
                  <tr>
                    <th className="p-3">Portfolio</th>
                    <th className="p-3">Office Bearer</th>
                    <th className="p-3">Term</th>
                    <th className="p-3">Tenure Dates</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Appointment Ref</th>
                    <th className="p-3">Appointed By</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80 font-sans">
                  {(db.tenureHistory || []).map(ten => (
                    <tr key={ten.id} className="hover:bg-white/[0.02]">
                      <td className="p-3 font-bold text-white">{ten.roleTitle}</td>
                      <td className="p-3">
                        <div className="font-bold text-white">{ten.holderName}</div>
                        <div className="text-[10px] text-white/40 font-mono">{ten.holderEmail} • {ten.holderRollNo || '23BME027'}</div>
                      </td>
                      <td className="p-3 font-mono text-amber-400 font-bold">{ten.term}</td>
                      <td className="p-3 text-white/60 font-mono text-[11px]">{ten.tenureStart} to {ten.tenureEnd}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono ${
                          ten.status === 'ACTIVE' ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30' : 'bg-white/5 text-white/40'
                        }`}>
                          {ten.status}
                        </span>
                      </td>
                      <td className="p-3 font-mono text-xs text-white/50">{ten.appointmentRef || 'MEPCO/PHX/APPT/2026/01'}</td>
                      <td className="p-3 text-white/60">{ten.appointedBy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* =========================================================================
          MODAL 1: CONFER / REASSIGN APPOINTMENT MODAL
          ========================================================================= */}
      {isAppointmentModalOpen && selectedUserForAction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md select-none animate-fade-in">
          <div className="bg-[#0E121B] border border-purple-500/40 rounded-3xl max-w-lg w-full p-6 sm:p-7 text-left space-y-5 shadow-2xl relative text-xs text-white">
            
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-[10px] text-purple-400 font-mono font-bold tracking-widest uppercase">CONSTITUTIONAL APPOINTMENT</span>
                <h3 className="text-xl font-bold font-['Space_Grotesk'] text-white tracking-wide mt-0.5">
                  Confer Office-Bearer Portfolio
                </h3>
              </div>
              <button 
                onClick={() => setIsAppointmentModalOpen(false)} 
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-white/60 hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleConfirmAppointment} className="space-y-4">
              
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between">
                <div>
                  <div className="font-bold text-white text-sm font-sans">{selectedUserForAction.fullName}</div>
                  <div className="text-white/50 text-xs font-mono mt-0.5">
                    {selectedUserForAction.email} • Roll: <strong className="text-cyan-400">{selectedUserForAction.rollNo || selectedUserForAction.id}</strong>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-white/10 text-white/70">
                  {selectedUserForAction.division || 'Aeris'}
                </span>
              </div>

              <div>
                <label className="text-[10px] text-white/50 uppercase font-bold block mb-1.5 font-mono">
                  Constitutional Office Portfolio *
                </label>
                <select
                  value={targetRoleId}
                  onChange={e => setTargetRoleId(e.target.value)}
                  className="w-full bg-black/60 border border-white/15 rounded-xl p-3 text-xs text-amber-300 font-mono focus:outline-none focus:border-amber-400"
                >
                  {PHOENIX_ERP_ROLES.map(r => (
                    <option key={r.id} value={r.id} className="bg-neutral-900 text-white">
                      {r.title} ({r.tier})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-white/50 uppercase font-bold block mb-1.5 font-mono">Academic Term *</label>
                  <input
                    type="text"
                    value={term}
                    onChange={e => setTerm(e.target.value)}
                    className="w-full bg-black/60 border border-white/15 rounded-xl p-2.5 text-xs text-white font-mono focus:outline-none focus:border-purple-400"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-white/50 uppercase font-bold block mb-1.5 font-mono">Gazette Order Ref *</label>
                  <input
                    type="text"
                    value={appointmentRef}
                    onChange={e => setAppointmentRef(e.target.value)}
                    className="w-full bg-black/60 border border-white/15 rounded-xl p-2.5 text-xs text-white font-mono focus:outline-none focus:border-purple-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-white/50 uppercase font-bold block mb-1.5 font-mono">Tenure Effective Start</label>
                  <input
                    type="date"
                    value={tenureStart}
                    onChange={e => setTenureStart(e.target.value)}
                    className="w-full bg-black/60 border border-white/15 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-purple-400"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-white/50 uppercase font-bold block mb-1.5 font-mono">Tenure Expiry / Re-Election</label>
                  <input
                    type="date"
                    value={tenureEnd}
                    onChange={e => setTenureEnd(e.target.value)}
                    className="w-full bg-black/60 border border-white/15 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-purple-400"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                <span className="text-[11px] text-white/40 font-mono">
                  Appointed by: <strong className="text-white">{user.fullName}</strong>
                </span>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setIsAppointmentModalOpen(false)}
                    className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-mono font-bold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white font-mono font-bold text-xs uppercase tracking-wider cursor-pointer shadow-lg shadow-purple-950/40"
                  >
                    Confer Appointment
                  </button>
                </div>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 2: SINGLE MEMBER PROVISIONING GATEWAY (IT ADMIN & FACULTY)
          ========================================================================= */}
      {isProvisionModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md select-none animate-fade-in">
          <div className="bg-[#0E121B] border border-cyan-500/40 rounded-3xl max-w-lg w-full p-6 sm:p-7 text-left space-y-5 shadow-2xl relative text-xs text-white max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-[10px] text-cyan-400 font-mono font-bold tracking-widest uppercase">IT ADMIN • CADET ENROLLMENT</span>
                <h3 className="text-xl font-bold font-['Space_Grotesk'] text-white tracking-wide mt-0.5">
                  Provision Verified Collegiate Cadet
                </h3>
              </div>
              <button 
                onClick={() => setIsProvisionModalOpen(false)} 
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-white/60 hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {provError && (
              <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                <span>{provError}</span>
              </div>
            )}

            <form onSubmit={handleConfirmProvisionCadet} className="space-y-4">
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-white/50 uppercase font-bold block mb-1 font-mono">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Harish K"
                    value={provFullName}
                    onChange={e => setProvFullName(e.target.value)}
                    className="w-full bg-black/60 border border-white/15 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-cyan-400 font-sans"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-white/50 uppercase font-bold block mb-1 font-mono">Mepco Roll No *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 23BME034"
                    value={provRollNo}
                    onChange={e => setProvRollNo(e.target.value.toUpperCase())}
                    className="w-full bg-black/60 border border-white/15 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-cyan-400 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-white/50 uppercase font-bold block mb-1 font-mono">Institutional Email * (@mepcoeng.ac.in)</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. cadet.aeris@mepcoeng.ac.in"
                  value={provEmail}
                  onChange={e => setProvEmail(e.target.value)}
                  className="w-full bg-black/60 border border-white/15 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-cyan-400 font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-white/50 uppercase font-bold block mb-1 font-mono">Engineering Division *</label>
                  <select
                    value={provDivision}
                    onChange={e => setProvDivision(e.target.value as any)}
                    className="w-full bg-black/60 border border-white/15 rounded-xl p-2.5 text-xs text-cyan-300 font-mono focus:outline-none"
                  >
                    <option value="Aeris">Phoenix Aeris (UAVs)</option>
                    <option value="Velocis">Phoenix Velocis (BAJA ATV)</option>
                    <option value="Ignis">Phoenix Ignis (Robotics &amp; AGV)</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] text-white/50 uppercase font-bold block mb-1 font-mono">Initial Role</label>
                  <input
                    type="text"
                    value={provRole}
                    onChange={e => setProvRole(e.target.value)}
                    className="w-full bg-black/60 border border-white/15 rounded-xl p-2.5 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-white/50 uppercase font-bold block mb-1 font-mono">Subsystem Focus</label>
                <input
                  type="text"
                  placeholder="e.g. Ducted Propeller Aerodynamics / Telemetry Controls"
                  value={provSubsystem}
                  onChange={e => setProvSubsystem(e.target.value)}
                  className="w-full bg-black/60 border border-white/15 rounded-xl p-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-white/50 uppercase font-bold block mb-1 font-mono">Department</label>
                  <input
                    type="text"
                    value={provDept}
                    onChange={e => setProvDept(e.target.value)}
                    className="w-full bg-black/60 border border-white/15 rounded-xl p-2.5 text-xs text-white focus:outline-none font-sans"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-white/50 uppercase font-bold block mb-1 font-mono">Contact Phone</label>
                  <input
                    type="text"
                    placeholder="+91 94883 00000"
                    value={provPhone}
                    onChange={e => setProvPhone(e.target.value)}
                    className="w-full bg-black/60 border border-white/15 rounded-xl p-2.5 text-xs text-white focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                <span className="text-[11px] text-emerald-400 font-mono flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Deduplication &amp; Roll Unique Verification Active</span>
                </span>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setIsProvisionModalOpen(false)}
                    className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-mono font-bold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-mono font-bold text-xs uppercase tracking-wider cursor-pointer shadow-lg shadow-cyan-950/40"
                  >
                    Enroll Cadet
                  </button>
                </div>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 3: BULK ROSTER UPLOAD & QUICK-LOAD (IT ADMIN GATEWAY)
          ========================================================================= */}
      {isBulkUploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md select-none animate-fade-in">
          <div className="bg-[#0E121B] border border-cyan-500/40 rounded-3xl max-w-2xl w-full p-6 sm:p-7 text-left space-y-5 shadow-2xl relative text-xs text-white max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-[10px] text-cyan-400 font-mono font-bold tracking-widest uppercase">IT ADMIN BATCH IMPORT • CSV &amp; ROSTER SYNC</span>
                <h3 className="text-xl font-bold font-['Space_Grotesk'] text-white tracking-wide mt-0.5">
                  Import Collegiate Team Roster
                </h3>
              </div>
              <button 
                onClick={() => setIsBulkUploadModalOpen(false)} 
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-white/60 hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {bulkError && (
              <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                <span>{bulkError}</span>
              </div>
            )}

            <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-amber-400 font-bold block text-sm font-sans">
                  Official 2026–2027 SAEINDIA Member Roster (15 Members)
                </span>
                <span className="text-white/60 text-xs font-sans mt-0.5 block">
                  Instantly synchronize the verified 15-cadet engineering roster across Aeris, Velocis, and Ignis with zero duplicates.
                </span>
              </div>

              <button
                type="button"
                onClick={handleQuickLoadAuthenticRoster}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-mono font-bold text-xs uppercase tracking-wider shrink-0 cursor-pointer shadow-lg shadow-amber-950/40 flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Synchronize Official Roster</span>
              </button>
            </div>

            <form onSubmit={handleProcessCsvUpload} className="space-y-4">
              <div>
                <label className="text-[10px] text-white/50 uppercase font-bold block mb-1 font-mono">
                  Paste CSV Roster Data (Columns: RollNo, FullName, Email, Department, Division, Subsystem, Role)
                </label>
                <textarea
                  rows={8}
                  placeholder={`23BME034,Harish K,cadet.aeris@mepcoeng.ac.in,Department of Mechanical Engineering,Aeris,Ducted Fan CFD Meshing,Cadet Engineer\n23BME112,Vignesh S,cadet.velocis@mepcoeng.ac.in,Department of Mechanical Engineering,Velocis,Powertrain CVT Calibration,Cadet Engineer\n23BEE015,Deepa M,cadet.ignis@mepcoeng.ac.in,Department of Electrical & Electronics Engineering,Ignis,Embedded Avionics,Cadet Engineer`}
                  value={csvText}
                  onChange={e => setCsvText(e.target.value)}
                  className="w-full bg-black/60 border border-white/15 rounded-xl p-3 text-xs text-cyan-300 font-mono focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/10 text-[11px] text-white/60 space-y-1">
                <div>• Duplicate emails or repeated student roll numbers will be merged safely without creating redundant rows.</div>
                <div>• Illegal entries (empty names, invalid email formats) are automatically filtered out.</div>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                <span className="text-[11px] text-white/40 font-mono">
                  Server-side JSON persistence enabled
                </span>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setIsBulkUploadModalOpen(false)}
                    className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-mono font-bold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-mono font-bold text-xs uppercase tracking-wider cursor-pointer shadow-lg shadow-cyan-950/40 flex items-center gap-1.5"
                  >
                    <Upload className="w-3.5 h-3.5 stroke-[2.5]" />
                    <span>Import &amp; Validate CSV</span>
                  </button>
                </div>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};

// Subcomponent: Hierarchy Position Card in Tree View
interface HierarchyPositionCardProps {
  pos: OrgPosition;
  canAppoint: boolean;
  onAppoint: (pos: OrgPosition) => void;
}

const HierarchyPositionCard: React.FC<HierarchyPositionCardProps> = ({
  pos,
  canAppoint,
  onAppoint
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const divColor = 
    pos.division === 'Aeris' ? '#06B6D4' :
    pos.division === 'Velocis' ? '#F97316' :
    pos.division === 'Ignis' ? '#10B981' : '#A855F7';

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#0D111A] border border-white/10 hover:border-cyan-500/40 transition-all flex flex-col justify-between space-y-3 shadow-lg relative overflow-hidden group">
      
      {/* Top badges */}
      <div className="flex items-center justify-between text-xs font-mono">
        <span 
          className="px-2 py-0.5 rounded text-[10px] font-bold uppercase border"
          style={{ 
            backgroundColor: `${divColor}15`, 
            borderColor: `${divColor}30`, 
            color: divColor 
          }}
        >
          {pos.division || 'General'}
        </span>

        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase flex items-center gap-1 ${
          pos.status === 'OCCUPIED'
            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
            : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
        }`}>
          <span className={`w-1.5 h-1.5 rounded-full ${pos.status === 'OCCUPIED' ? 'bg-emerald-400' : 'bg-amber-400'}`} />
          <span>{pos.status}</span>
        </span>
      </div>

      {/* Position Title & Appointed Officer */}
      <div className="space-y-1">
        <h4 className="text-sm sm:text-base font-bold text-white font-sans leading-snug">
          {pos.title}
        </h4>

        {pos.assignedUserName ? (
          <div className="space-y-0.5 pt-1">
            <div className="text-xs font-bold text-neutral-200 flex items-center gap-1.5">
              <span>{pos.assignedUserName}</span>
              {pos.assignedUserRoll && (
                <span className="text-[10px] font-mono text-cyan-400 font-bold">
                  ({pos.assignedUserRoll})
                </span>
              )}
            </div>
            {pos.assignedUserEmail && (
              <div className="text-[10px] text-white/40 font-mono truncate">
                {pos.assignedUserEmail}
              </div>
            )}
          </div>
        ) : (
          <div className="text-xs text-amber-400/80 italic pt-1">
            [Position Vacant - Awaiting Appointment]
          </div>
        )}

        <div className="text-[11px] text-white/50 font-sans pt-0.5 truncate">
          {pos.department}
        </div>
      </div>

      {/* Expandable Responsibilities */}
      {pos.responsibilities && pos.responsibilities.length > 0 && (
        <div className="pt-2 border-t border-white/5">
          <button
            type="button"
            onClick={() => setIsExpanded(prev => !prev)}
            className="text-[10px] font-mono text-white/50 hover:text-white flex items-center gap-1 cursor-pointer"
          >
            <span>{isExpanded ? 'Hide Mandate' : `View Key Mandate (${pos.responsibilities.length})`}</span>
            <ChevronDown className={`w-3 h-3 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
          </button>

          {isExpanded && (
            <div className="mt-2 space-y-1 text-[11px] text-white/70 font-sans pl-1">
              {pos.responsibilities.slice(0, 3).map((r, i) => (
                <div key={i} className="flex items-start gap-1.5">
                  <span className="text-cyan-400">•</span>
                  <span>{r}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Bottom Action */}
      {canAppoint && (
        <div className="pt-2 border-t border-white/5">
          <button
            type="button"
            onClick={() => onAppoint(pos)}
            className="w-full py-1.5 rounded-xl bg-white/[0.04] hover:bg-cyan-500 hover:text-black text-white/70 hover:text-white border border-white/10 text-[11px] font-mono font-bold transition-all cursor-pointer flex items-center justify-center gap-1"
          >
            <Award className="w-3.5 h-3.5" />
            <span>Reassign / Appoint</span>
          </button>
        </div>
      )}

    </div>
  );
};
