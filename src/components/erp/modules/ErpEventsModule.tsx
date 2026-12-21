import React, { useState } from 'react';
import { 
  Calendar, 
  Users, 
  MapPin, 
  DollarSign, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Plus, 
  Search, 
  Filter, 
  ShieldCheck, 
  Trophy, 
  FileText,
  X,
  CreditCard
} from 'lucide-react';
import { PhoenixDatabaseSchema, registerForEventInDb } from '../../../server/databaseStore';
import { PilotProfile } from '../../../types/auth';
import { soundEngine } from '../../../utils/soundEngine';
import { ErpEvent, EventRegistration } from '../../../types/erp';

interface ErpEventsModuleProps {
  user: PilotProfile;
  db: PhoenixDatabaseSchema;
  onRefreshDb: () => void;
}

export const ErpEventsModule: React.FC<ErpEventsModuleProps> = ({
  user,
  db,
  onRefreshDb
}) => {
  const [activeTab, setActiveTab] = useState<'calendar' | 'registrations' | 'attendance'>('calendar');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  // Register modal
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<ErpEvent | null>(null);
  const [partName, setPartName] = useState(user.fullName);
  const [partEmail, setPartEmail] = useState(user.email);
  const [partRoll, setPartRoll] = useState(user.rollNo);
  const [partDept, setPartDept] = useState(user.department);

  const events = db.events || [];
  const registrations = db.eventRegistrations || [];

  const handleOpenRegister = (evt: ErpEvent) => {
    soundEngine.playClick();
    setSelectedEvent(evt);
    setIsRegisterModalOpen(true);
  };

  const handleConfirmRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEvent) return;
    soundEngine.playClick();
    
    // If bootcamp has fee, simulate payment
    const fee = selectedEvent.category === 'ROBOTICS_BOOTCAMP' ? 500 : 0;
    const payRef = fee > 0 ? `pay_sim_${Date.now()}` : undefined;

    registerForEventInDb({
      eventId: selectedEvent.id,
      participantName: partName,
      participantEmail: partEmail,
      participantRollNo: partRoll,
      department: partDept,
      feePaid: fee,
      paymentRefId: payRef
    });

    setIsRegisterModalOpen(false);
    setSelectedEvent(null);
    onRefreshDb();
  };

  return (
    <div className="space-y-6 text-left font-mono">
      {/* Module Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-neutral-800 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono text-rose-400 uppercase tracking-widest font-bold mb-1">
            <Calendar className="w-4 h-4" />
            <span>MODULE F // COMPETITIONS, WORKSHOPS &amp; EVENTS MANAGEMENT</span>
          </div>
          <h2 className="text-2xl font-black text-white font-['Space_Grotesk']">
            Annual Competition &amp; Technical Calendar
          </h2>
          <p className="text-xs text-neutral-400 mt-1 font-sans">
            Overseeing national SAEINDIA collegiate championships, robotics bootcamps, and technical symposium preparations.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs px-3 py-1.5 rounded-full border border-rose-500/30 bg-rose-500/10 text-rose-300 font-bold">
            3 SCHEDULED CALENDAR ARENAS
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-neutral-800 pb-3">
        {[
          { id: 'calendar', label: `Annual Calendar (${events.length})`, icon: Calendar },
          { id: 'registrations', label: `Participant Roster (${registrations.length})`, icon: Users },
          { id: 'attendance', label: 'Attendance & Gate Check-in', icon: CheckCircle2 }
        ].map(tab => {
          const Icon = tab.icon;
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => { soundEngine.playClick(); setActiveTab(tab.id as any); }}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
                isSelected 
                  ? 'bg-rose-500 text-black shadow-lg shadow-rose-950/40' 
                  : 'bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: CALENDAR OF EVENTS */}
      {activeTab === 'calendar' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {events.map(evt => {
              const isCompetition = evt.category === 'NATIONAL_COMPETITION';
              return (
                <div 
                  key={evt.id}
                  className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-rose-500/40 space-y-4 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="px-2 py-0.5 rounded font-bold bg-neutral-900 text-rose-400 border border-rose-500/30">
                        {evt.eventCode}
                      </span>
                      <span className="text-emerald-400 font-bold font-mono">
                        {evt.status}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white font-['Space_Grotesk'] leading-snug">
                      {evt.title}
                    </h3>

                    <p className="text-xs text-neutral-400 font-sans leading-relaxed">
                      {evt.description}
                    </p>

                    <div className="space-y-1.5 text-xs text-neutral-300 pt-2 border-t border-neutral-800 font-sans">
                      <div className="flex items-center gap-2 text-[11px]">
                        <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{evt.startDate} to {evt.endDate}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px]">
                        <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                        <span>{evt.venue}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px]">
                        <DollarSign className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>Allocated Budget: ₹{evt.budgetAllocated.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between">
                    <div className="text-[10px] text-neutral-400 font-mono">
                      {evt.registeredCount} / {evt.capacity} Registered
                    </div>
                    <button
                      onClick={() => handleOpenRegister(evt)}
                      className="px-3 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500 text-rose-300 hover:text-black border border-rose-500/40 text-[11px] font-bold transition-all cursor-pointer"
                    >
                      Register Now
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: PARTICIPANTS ROSTER */}
      {activeTab === 'registrations' && (
        <div className="rounded-xl border border-neutral-800 bg-neutral-950 overflow-hidden">
          <div className="p-4 border-b border-neutral-800 flex items-center justify-between">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Official Registered Participants
            </h3>
            <span className="text-[10px] text-neutral-400">Total: {registrations.length}</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-neutral-900 text-neutral-400 text-[10px] uppercase font-mono">
                <tr>
                  <th className="p-3">Reg ID</th>
                  <th className="p-3">Participant</th>
                  <th className="p-3">Event</th>
                  <th className="p-3">Department</th>
                  <th className="p-3">Fee Status</th>
                  <th className="p-3">Attendance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800 text-neutral-200">
                {registrations.map(reg => (
                  <tr key={reg.id} className="hover:bg-neutral-900/40">
                    <td className="p-3 font-mono text-rose-400 font-bold">{reg.id}</td>
                    <td className="p-3 font-bold text-white">
                      <div>{reg.participantName}</div>
                      <div className="text-[10px] text-neutral-500 font-mono">{reg.participantRollNo}</div>
                    </td>
                    <td className="p-3 text-neutral-300">{reg.eventTitle}</td>
                    <td className="p-3 text-neutral-400">{reg.department}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        reg.feeStatus === 'PAID' ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30' : 'bg-neutral-800 text-neutral-400'
                      }`}>
                        {reg.feeStatus === 'PAID' ? `PAID (₹${reg.feeAmount})` : 'EXEMPTED'}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className="text-[10px] text-amber-400 font-bold">
                        {reg.attendanceStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: ATTENDANCE & GATE CHECK-IN */}
      {activeTab === 'attendance' && (
        <div className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Gate Clearance &amp; Barcode Check-In Desk</span>
          </h3>
          <p className="text-xs text-neutral-300 font-sans leading-relaxed">
            Fast attendance check-in for registered symposium and workshop attendees using institutional college roll numbers.
          </p>
          <div className="flex gap-3 max-w-md">
            <input 
              type="text" 
              placeholder="Scan Barcode or Enter Roll No (e.g. 23BME057)..."
              className="flex-1 bg-neutral-900 border border-neutral-700 rounded-lg p-2.5 text-xs text-white"
            />
            <button className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs uppercase cursor-pointer">
              Mark Present
            </button>
          </div>
        </div>
      )}

      {/* MODAL: EVENT REGISTRATION */}
      {isRegisterModalOpen && selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm select-none">
          <div className="bg-neutral-950 border border-rose-500/40 rounded-2xl max-w-md w-full p-6 text-left space-y-4 shadow-2xl relative text-xs text-white">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-white font-['Space_Grotesk']">
                  Confirm Event Registration
                </h3>
                <span className="text-[10px] text-neutral-400">{selectedEvent.eventCode}</span>
              </div>
              <button onClick={() => setIsRegisterModalOpen(false)} className="text-neutral-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleConfirmRegistration} className="space-y-3.5">
              <div className="p-3 rounded-lg bg-neutral-900 space-y-1">
                <div className="font-bold text-white">{selectedEvent.title}</div>
                <div className="text-neutral-400 text-[11px] font-sans">
                  {selectedEvent.startDate} &bull; {selectedEvent.venue}
                </div>
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">Participant Name</label>
                <input
                  type="text"
                  value={partName}
                  onChange={e => setPartName(e.target.value)}
                  required
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2.5 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">Roll Number</label>
                  <input
                    type="text"
                    value={partRoll}
                    onChange={e => setPartRoll(e.target.value)}
                    required
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2.5 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">Department</label>
                  <input
                    type="text"
                    value={partDept}
                    onChange={e => setPartDept(e.target.value)}
                    required
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2.5 text-xs text-white"
                  />
                </div>
              </div>

              {selectedEvent.category === 'ROBOTICS_BOOTCAMP' && (
                <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-amber-400" />
                    <span className="text-amber-300 font-bold">Bootcamp Kit &amp; Materials Fee</span>
                  </div>
                  <span className="font-black text-white text-sm">₹500</span>
                </div>
              )}

              <div className="pt-3 border-t border-neutral-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsRegisterModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-rose-500 hover:bg-rose-400 text-black font-bold text-xs uppercase tracking-wider"
                >
                  Confirm &amp; Register
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
