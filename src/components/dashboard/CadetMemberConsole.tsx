import React, { useState } from 'react';
import { 
  User, 
  Wrench, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  FileText, 
  ShieldAlert, 
  Send, 
  BookOpen, 
  Activity,
  Layers,
  ArrowUpRight
} from 'lucide-react';
import { PilotProfile } from '../../types/auth';
import { PhoenixDatabaseSchema, submitGrievanceInDb } from '../../server/databaseStore';
import { soundEngine } from '../../utils/soundEngine';
import { MemberAchievementsSuite } from '../connect/MemberAchievementsSuite';
import { MemberPaymentHistory } from '../connect/MemberPaymentHistory';
import { PaymentCollectionModal } from '../connect/PaymentCollectionModal';
import { Award, CreditCard } from 'lucide-react';

interface CadetMemberConsoleProps {
  user: PilotProfile;
  db: PhoenixDatabaseSchema;
  onRefreshDb: () => void;
  onNavigate: (path: string) => void;
}

export const CadetMemberConsole: React.FC<CadetMemberConsoleProps> = ({
  user,
  db,
  onRefreshDb,
  onNavigate
}) => {
  const [activeTab, setActiveTab] = useState<'tasks' | 'achievements' | 'finances' | 'booking' | 'grievance' | 'docs'>('tasks');
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  // Grievance submission form
  const [grievanceSubject, setGrievanceSubject] = useState('');
  const [grievanceCategory, setGrievanceCategory] = useState<'ACADEMIC_CLASH' | 'FACILITY_MACHINE_TIME' | 'WELFARE_LOGISTICS' | 'INTERPERSONAL_MEDIATION' | 'SAFETY_CONCERN'>('ACADEMIC_CLASH');
  const [grievanceDesc, setGrievanceDesc] = useState('');
  const [grievanceSuccess, setGrievanceSuccess] = useState<string | null>(null);

  // Machine slot booking state
  const [selectedMachine, setSelectedMachine] = useState('3-Axis CNC Machining Center');
  const [selectedDate, setSelectedDate] = useState('2026-11-22');
  const [bookingPurpose, setBookingPurpose] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState<string | null>(null);

  const [cadetTasks, setCadetTasks] = useState([
    { id: 'TSK-01', title: 'Complete mesh refinement study on ducted propeller cowl', deadline: '2026-11-24', status: 'IN_PROGRESS', priority: 'HIGH' },
    { id: 'TSK-02', title: 'Submit continuous internal assessment (CIA) timetable to Secretary', deadline: '2026-11-25', status: 'COMPLETED', priority: 'MEDIUM' },
    { id: 'TSK-03', title: 'Inspect TIG weld root pass on 4130 chassis bottom rail', deadline: '2026-11-27', status: 'PENDING', priority: 'CRITICAL' }
  ]);

  const handleToggleTask = (id: string) => {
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

  const completedCount = cadetTasks.filter(t => t.status === 'COMPLETED').length;
  const progressPct = Math.round((completedCount / cadetTasks.length) * 100);

  const handleSubmitGrievance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!grievanceSubject.trim() || !grievanceDesc.trim()) return;
    soundEngine.playClick();

    submitGrievanceInDb({
      submittedByUserId: user.id,
      submittedByName: user.fullName,
      submittedByRollNo: user.rollNo,
      category: grievanceCategory,
      subject: grievanceSubject.trim(),
      description: grievanceDesc.trim(),
      dateFiled: new Date().toISOString().split('T')[0],
      isConfidential: true,
      assignedReviewerRole: 'FACULTY_COORDINATOR',
      status: 'FILED'
    });

    onRefreshDb();
    setGrievanceSuccess('Your confidential grievance has been routed directly to Faculty Coordinator Dr. J. Thanikachalam.');
    setGrievanceSubject('');
    setGrievanceDesc('');

    setTimeout(() => setGrievanceSuccess(null), 6000);
  };

  const handleBookSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingPurpose.trim()) return;
    soundEngine.playClick();
    setBookingSuccess(`Slot booked for ${selectedMachine} on ${selectedDate}! Notification sent to Head of Operations.`);
    setBookingPurpose('');
    setTimeout(() => setBookingSuccess(null), 6000);
  };

  return (
    <div className="rounded-3xl border border-neutral-800/80 bg-[#0B0D13]/90 backdrop-blur-xl p-6 md:p-8 text-left space-y-6 shadow-2xl relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute -top-24 -right-24 w-80 h-80 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-neutral-800 gap-4 relative z-10">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#F26A21] uppercase tracking-widest font-bold mb-1">
            <User className="w-4 h-4" />
            <span>COLLEGIATE CADET ENGINEERING WORKSTATION // MEPCO SCHLENK</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white font-['Space_Grotesk']">
            CADET PILOT WORKSTATION &bull; {user.fullName.toUpperCase()}
          </h2>
          <p className="text-xs text-neutral-400 mt-1">
            Assigned Division: <strong className="text-[#F26A21]">{user.division || 'Aeris'} Division</strong> &bull; Subsystem: {user.subsystem || 'Apprentice Engineering'} &bull; Roll: {user.rollNo || '23BME056'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 font-bold flex items-center gap-1.5 shadow-sm">
            <CheckCircle2 className="w-3.5 h-3.5" />
            VERIFIED CADET ACCESS
          </span>
        </div>
      </div>

      {/* Live Engineering Telemetry Mini-Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 relative z-10 font-mono text-xs">
        <div className="p-3.5 rounded-2xl bg-neutral-900/80 border border-neutral-800">
          <div className="text-[10px] text-neutral-400 uppercase tracking-wider">Assigned Division</div>
          <div className="text-sm font-bold text-white mt-0.5 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>Phoenix {user.division || 'Aeris'}</span>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-neutral-900/80 border border-neutral-800">
          <div className="text-[10px] text-neutral-400 uppercase tracking-wider">Clearance Level</div>
          <div className="text-sm font-bold text-emerald-400 mt-0.5">
            Level 2 // Workshop
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-neutral-900/80 border border-neutral-800">
          <div className="text-[10px] text-neutral-400 uppercase tracking-wider">Workshop Shift</div>
          <div className="text-sm font-bold text-amber-300 mt-0.5">
            Shift 1 (08:30 IST)
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-neutral-900/80 border border-neutral-800">
          <div className="text-[10px] text-neutral-400 uppercase tracking-wider flex items-center justify-between">
            <span>Sprint Progress</span>
            <span className="text-orange-400 font-bold">{progressPct}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-neutral-800 overflow-hidden mt-2">
            <div 
              className="h-full bg-gradient-to-r from-orange-500 to-[#F26A21] rounded-full transition-all duration-500" 
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Nav Subtabs */}
      <div className="flex flex-wrap gap-2 border-b border-neutral-800 pb-3 relative z-10">
        {[
          { id: 'tasks', label: 'My Capstone Tasks & Deadlines', icon: CheckCircle2 },
          { id: 'achievements', label: 'My Achievements & LinkedIn', icon: Award },
          { id: 'finances', label: 'My Payment Ledger & Receipts', icon: CreditCard },
          { id: 'booking', label: 'Workshop Machine Slot Booking', icon: Wrench },
          { id: 'grievance', label: 'Confidential Grievance Portal', icon: ShieldAlert },
          { id: 'docs', label: 'Technical Knowledge Repository', icon: BookOpen },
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
                  ? 'bg-[#F26A21] text-black shadow-lg shadow-orange-950/40' 
                  : 'bg-neutral-900/80 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* SUBTAB 1: TASKS & DEADLINES */}
      {activeTab === 'tasks' && (
        <div className="space-y-4 font-mono text-xs relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-xs uppercase tracking-widest text-[#F26A21] font-bold">
                Assigned Subsystem Deliverables
              </h4>
              <p className="text-[11px] text-neutral-400">Click any milestone checkbox to update state in real-time.</p>
            </div>
            <span className="text-[10px] text-emerald-400 font-bold">{completedCount}/{cadetTasks.length} COMPLETED</span>
          </div>

          <div className="space-y-3">
            {cadetTasks.map(t => (
              <div 
                key={t.id} 
                onClick={() => handleToggleTask(t.id)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  t.status === 'COMPLETED'
                    ? 'bg-neutral-950/60 border-neutral-800 opacity-80 hover:opacity-100'
                    : 'bg-neutral-900/90 border-neutral-800 hover:border-orange-500/40 shadow-sm'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-5 h-5 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                    t.status === 'COMPLETED'
                      ? 'bg-emerald-500 border-emerald-500 text-black'
                      : 'border-neutral-700 hover:border-orange-400 bg-neutral-950'
                  }`}>
                    {t.status === 'COMPLETED' && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] px-2 py-0.5 rounded bg-neutral-800 text-orange-400 font-bold">{t.id}</span>
                      <span className={`font-bold text-sm ${t.status === 'COMPLETED' ? 'text-neutral-400 line-through' : 'text-white'}`}>
                        {t.title}
                      </span>
                    </div>
                    <div className="text-[11px] text-neutral-400">
                      Target Deadline: <strong className="text-neutral-200">{t.deadline}</strong> &bull; Priority: {t.priority}
                    </div>
                  </div>
                </div>

                <span className={`px-2.5 py-1 rounded text-[10px] font-bold border shrink-0 ${
                  t.status === 'COMPLETED' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' :
                  t.status === 'IN_PROGRESS' ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' :
                  'bg-red-500/10 border-red-500/30 text-red-400'
                }`}>
                  {t.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 2: MACHINE SLOT BOOKING */}
      {activeTab === 'booking' && (
        <div className="bg-neutral-900/80 rounded-xl p-5 border border-amber-500/30 space-y-4 font-mono text-xs">
          <div className="border-b border-neutral-800 pb-3">
            <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
              <Wrench className="w-4 h-4" />
              <span>Book Prototyping Machine Time</span>
            </h4>
            <p className="text-xs text-neutral-400 mt-1">
              Reservations are routed to Head of Operations for conflict resolution and shift allocation.
            </p>
          </div>

          {bookingSuccess && (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
              {bookingSuccess}
            </div>
          )}

          <form onSubmit={handleBookSlot} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-neutral-400 uppercase block mb-1">Select Machine / Lab Cell</label>
                <select
                  value={selectedMachine}
                  onChange={(e) => setSelectedMachine(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:border-amber-500"
                >
                  <option value="3-Axis CNC Machining Center">3-Axis CNC Machining Center</option>
                  <option value="Engine Dynamometer Testing Cell">Engine Dynamometer Testing Cell</option>
                  <option value="Advanced Composites Autoclave Bay">Advanced Composites Autoclave Bay</option>
                  <option value="Avionics & HIL Simulation Bench">Avionics &amp; HIL Simulation Bench</option>
                </select>
              </div>

              <div>
                <label className="text-neutral-400 uppercase block mb-1">Desired Prototyping Date</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:border-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="text-neutral-400 uppercase block mb-1">Subsystem Prototyping Task</label>
              <input
                type="text"
                value={bookingPurpose}
                onChange={(e) => setBookingPurpose(e.target.value)}
                placeholder="e.g. Milling titanium motor hub for VISTAAR AGV chassis"
                required
                className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:border-amber-500"
              />
            </div>

            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Request Prototyping Slot
            </button>
          </form>
        </div>
      )}

      {/* SUBTAB 3: CONFIDENTIAL GRIEVANCE PORTAL */}
      {activeTab === 'grievance' && (
        <div className="bg-neutral-900/80 rounded-xl p-5 border border-amber-500/30 space-y-4 font-mono text-xs">
          <div className="border-b border-neutral-800 pb-3">
            <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
              <ShieldAlert className="w-4 h-4" />
              <span>Confidential Student Grievance &amp; Welfare Desk</span>
            </h4>
            <p className="text-xs text-neutral-400 mt-1">
              Direct and confidential communication channel to Senior Staff Advisor Dr. J. Thanikachalam. Student officers cannot intercept these cases.
            </p>
          </div>

          {grievanceSuccess && (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
              {grievanceSuccess}
            </div>
          )}

          <form onSubmit={handleSubmitGrievance} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-neutral-400 uppercase block mb-1">Subject / Requisition</label>
                <input
                  type="text"
                  value={grievanceSubject}
                  onChange={(e) => setGrievanceSubject(e.target.value)}
                  placeholder="e.g. CIA-II Internal Exam Conflict with Trial"
                  required
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-neutral-400 uppercase block mb-1">Grievance Category</label>
                <select
                  value={grievanceCategory}
                  onChange={(e) => setGrievanceCategory(e.target.value as any)}
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:border-amber-500"
                >
                  <option value="ACADEMIC_CLASH">Academic Clash &amp; Exam Exemption</option>
                  <option value="FACILITY_MACHINE_TIME">Machine / Lab Slot Allocation Conflict</option>
                  <option value="WELFARE_LOGISTICS">Hostel Pass &amp; Late Night Transport</option>
                  <option value="INTERPERSONAL_MEDIATION">Interpersonal / Team Welfare</option>
                  <option value="SAFETY_CONCERN">Shop Floor Safety Protocol Concern</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-neutral-400 uppercase block mb-1">Detailed Description</label>
              <textarea
                value={grievanceDesc}
                onChange={(e) => setGrievanceDesc(e.target.value)}
                placeholder="State details clearly. Dr. J. Thanikachalam reviews every submission and issues formal advisor directives."
                rows={3}
                required
                className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:border-amber-500 font-sans"
              />
            </div>

            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Submit Confidential Dossier to Dr. Thanikachalam
            </button>
          </form>
        </div>
      )}

      {/* SUBTAB 4: TECHNICAL KNOWLEDGE REPOSITORY */}
      {activeTab === 'docs' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="p-5 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-amber-400 font-bold">
              Restricted Technical Knowledge Repository &bull; Internal Cadets Only
            </h4>
            <p className="text-xs text-neutral-300">
              Verified access to CAD dossiers, PX4 SITL simulator models, and rulebook compliance handbooks.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
                <span className="text-[10px] text-sky-400 font-bold">AERIS DOSSIER</span>
                <h5 className="text-sm font-bold text-white font-['Space_Grotesk']">Ducted Rotor Aerodynamic Model</h5>
                <p className="text-[11px] text-neutral-400">Mesh convergence and Y+ boundary layer log for CFD validation.</p>
                <button
                  type="button"
                  onClick={() => soundEngine.playClick()}
                  className="w-full py-1.5 rounded bg-neutral-800 hover:bg-neutral-700 text-white text-[10px] font-bold"
                >
                  Access Simulation Repository
                </button>
              </div>

              <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
                <span className="text-[10px] text-red-400 font-bold">VELOCIS DOSSIER</span>
                <h5 className="text-sm font-bold text-white font-['Space_Grotesk']">SAE BAJA 2027 Rulebook Compliance</h5>
                <p className="text-[11px] text-neutral-400">Chassis weld inspection criteria and firewall clearance specifications.</p>
                <button
                  type="button"
                  onClick={() => soundEngine.playClick()}
                  className="w-full py-1.5 rounded bg-neutral-800 hover:bg-neutral-700 text-white text-[10px] font-bold"
                >
                  Access Rulebook Checklist
                </button>
              </div>

              <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
                <span className="text-[10px] text-emerald-400 font-bold">IGNIS DOSSIER</span>
                <h5 className="text-sm font-bold text-white font-['Space_Grotesk']">AgriFlex Biomechanical Mujoco Sim</h5>
                <p className="text-[11px] text-neutral-400">Joint torque curves and pneumatics pressure decay tables.</p>
                <button
                  type="button"
                  onClick={() => soundEngine.playClick()}
                  className="w-full py-1.5 rounded bg-neutral-800 hover:bg-neutral-700 text-white text-[10px] font-bold"
                >
                  Access Biomechanics Repo
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB: MY PHOENIX ACHIEVEMENTS & LINKEDIN */}
      {activeTab === 'achievements' && (
        <MemberAchievementsSuite
          db={db}
          currentUser={{
            id: user.id,
            fullName: user.fullName,
            email: user.email,
            rollNo: user.rollNo,
            department: user.department,
            division: user.division
          }}
          onRefreshDb={onRefreshDb}
          onNavigate={onNavigate}
        />
      )}

      {/* TAB: MY PAYMENT LEDGER & RECEIPTS */}
      {activeTab === 'finances' && (
        <MemberPaymentHistory
          db={db}
          currentUser={{
            id: user.id,
            fullName: user.fullName,
            email: user.email,
            rollNo: user.rollNo
          }}
          onOpenPaymentModal={() => setIsPaymentModalOpen(true)}
        />
      )}

      {/* Payment Modal */}
      <PaymentCollectionModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        currentUser={{
          id: user.id,
          fullName: user.fullName,
          email: user.email,
          phone: user.phone
        }}
        onPaymentCompleted={() => onRefreshDb()}
      />
    </div>
  );
};
