import React, { useState } from 'react';
import { 
  FileText, 
  Send, 
  Calendar, 
  Clock, 
  Users, 
  CheckCircle2, 
  Download, 
  Plus, 
  BookOpen, 
  ShieldCheck,
  Search,
  CheckSquare
} from 'lucide-react';
import { PilotProfile } from '../../types/auth';
import { 
  PhoenixDatabaseSchema,
  postSecretariatMinuteInDb,
  postSecretariatCircularInDb
} from '../../server/databaseStore';
import { soundEngine } from '../../utils/soundEngine';

interface SecretariatConsoleProps {
  user: PilotProfile;
  db: PhoenixDatabaseSchema;
  onRefreshDb?: () => void;
}

export const SecretariatConsole: React.FC<SecretariatConsoleProps> = ({ user, db, onRefreshDb }) => {
  const isJoint = user.officeBearerRoleId === 'joint-secretary';
  const [activeTab, setActiveTab] = useState<'minutes' | 'circulars' | 'attendance' | 'permissions'>('minutes');

  // Minutes from DB
  const minutesList = db.secretariatMinutes || [];

  // Circulars from DB
  const circularsList = db.secretariatCirculars || [];

  // New minute form
  const [newMomTitle, setNewMomTitle] = useState('');
  const [newMomRef, setNewMomRef] = useState('');
  const [newMomDecisions, setNewMomDecisions] = useState('');

  // New circular form
  const [newCircTitle, setNewCircTitle] = useState('');
  const [newCircTarget, setNewCircTarget] = useState('All Team Phoenix Members');
  const [newCircContent, setNewCircContent] = useState('');

  // Daily attendance state
  const [attendanceDate, setAttendanceDate] = useState('2026-11-20');
  const [attendanceRecords, setAttendanceRecords] = useState([
    { name: 'Akhilesh V S', roll: '23BME057', division: 'Aeris', shift: 'Shift 2 (17:00-21:00)', status: 'PRESENT' },
    { name: 'Purushothaman V', roll: '23BME089', division: 'Ignis', shift: 'Shift 2 (17:00-21:00)', status: 'PRESENT' },
    { name: 'Kaliyappan K', roll: '23BME061', division: 'Aeris', shift: 'Shift 1 (08:00-12:00)', status: 'PRESENT' },
    { name: 'Sanjay Kumar S', roll: '23BME100', division: 'Velocis', shift: 'Shift 3 (Night 21:00-02:00)', status: 'PRESENT' },
    { name: 'Arangamal Sriram V', roll: '23BME014', division: 'Ignis', shift: 'Shift 2 (17:00-21:00)', status: 'PRESENT' },
    { name: 'Jeyaveeran M', roll: '23BME042', division: 'Velocis', shift: 'Shift 2 (17:00-21:00)', status: 'PRESENT' }
  ]);

  const handlePublishMinutes = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMomTitle.trim()) return;
    soundEngine.playClick();

    postSecretariatMinuteInDb({
      meetingRef: newMomRef.trim() || `REV-2026-${minutesList.length + 1}`,
      title: newMomTitle.trim(),
      date: new Date().toISOString().split('T')[0],
      chairedBy: 'Executive Council / Chairperson',
      recordedBy: `${user.fullName} (${user.role})`,
      decisions: newMomDecisions.split('\n').filter(d => d.trim().length > 0),
      attendeesCount: 24
    });

    setNewMomTitle('');
    setNewMomRef('');
    setNewMomDecisions('');
    if (onRefreshDb) onRefreshDb();
  };

  const handlePublishCircular = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCircTitle.trim() || !newCircContent.trim()) return;
    soundEngine.playClick();

    postSecretariatCircularInDb({
      title: newCircTitle.trim(),
      targetAudience: newCircTarget.trim(),
      content: newCircContent.trim(),
      signedBy: `${user.fullName} (${user.role})`
    });

    setNewCircTitle('');
    setNewCircContent('');
    if (onRefreshDb) onRefreshDb();
  };

  return (
    <div className="rounded-2xl border-2 border-cyan-500/40 bg-neutral-950/90 p-6 md:p-8 text-left space-y-6 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-neutral-800 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-widest font-bold mb-1">
            <FileText className="w-4 h-4" />
            <span>SECRETARIAT DIRECTORATE // OFFICIAL DOCUMENTATION DESK</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white font-['Space_Grotesk']">
            {isJoint ? 'JOINT SECRETARY COORDINATION DESK' : 'SECRETARY DOCUMENTATION & MINUTES HUB'}
          </h2>
          <p className="text-xs text-neutral-400 mt-1">
            Official custodian of Minutes of Meetings (MoM), collegiate circulars, institutional permission letters, and daily workshop attendance registers.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-3 py-1.5 rounded-full border border-cyan-500/40 bg-cyan-500/10 text-cyan-300 font-bold flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            OFFICIAL SECRETARIAT SEAL
          </span>
        </div>
      </div>

      {/* Nav Subtabs */}
      <div className="flex flex-wrap gap-2 border-b border-neutral-800 pb-3">
        {[
          { id: 'minutes', label: 'Minutes of Meeting (MoM)', icon: FileText },
          { id: 'circulars', label: 'Official Circulars & Notices', icon: Send },
          { id: 'attendance', label: 'Daily Workshop Attendance', icon: Users },
          { id: 'permissions', label: 'Permission Letters & OD', icon: CheckSquare },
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

      {/* SUBTAB 1: MINUTES OF MEETING (MoM) */}
      {activeTab === 'minutes' && (
        <div className="space-y-6">
          <div className="bg-neutral-900/80 rounded-xl p-5 border border-cyan-500/30">
            <h3 className="text-sm font-bold text-cyan-400 font-mono uppercase tracking-wider mb-2 flex items-center gap-2">
              <Plus className="w-4 h-4" />
              <span>Record &amp; Publish Official Minutes of Meeting</span>
            </h3>
            <p className="text-xs text-neutral-300 leading-relaxed mb-4">
              Published minutes are permanently archived in the Team Phoenix decision registry under Chapter III, Section 4.4.
            </p>

            <form onSubmit={handlePublishMinutes} className="space-y-3 text-xs font-mono">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-neutral-400 uppercase block mb-1">Meeting Title</label>
                  <input
                    type="text"
                    value={newMomTitle}
                    onChange={(e) => setNewMomTitle(e.target.value)}
                    placeholder="e.g. Council Pre-Scrutineering Review"
                    required
                    className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="text-neutral-400 uppercase block mb-1">Meeting Reference Code</label>
                  <input
                    type="text"
                    value={newMomRef}
                    onChange={(e) => setNewMomRef(e.target.value)}
                    placeholder="e.g. COUNCIL-2026-05"
                    className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:border-cyan-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-neutral-400 uppercase block mb-1">Key Decisions &amp; Action Items (One per line)</label>
                <textarea
                  value={newMomDecisions}
                  onChange={(e) => setNewMomDecisions(e.target.value)}
                  placeholder="Decision 1: Ratified ducted fan cowl manufacturing schedule...&#10;Decision 2: Approved dynamometer cell fuel procurement..."
                  rows={3}
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:border-cyan-500"
                />
              </div>

              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Ratify &amp; Publish Minutes to Archive
              </button>
            </form>
          </div>

          <div className="space-y-4">
            <div className="text-xs font-mono uppercase text-neutral-400 tracking-wider">
              Archived Minutes of Meeting ({minutesList.length}):
            </div>
            {minutesList.map(mom => (
              <div key={mom.id} className="p-5 rounded-xl bg-neutral-950 border border-neutral-800 space-y-3 font-mono">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-800 pb-2">
                  <div>
                    <span className="text-[10px] text-cyan-400 font-bold">{mom.meetingRef} &bull; {mom.date}</span>
                    <h4 className="text-sm font-bold text-white font-['Space_Grotesk']">{mom.title}</h4>
                  </div>
                  <div className="text-[11px] text-neutral-400">
                    Recorded by: <span className="text-neutral-200">{mom.recordedBy}</span>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-neutral-300">
                  <div className="text-[10px] text-neutral-500 uppercase font-bold">Ratified Resolutions:</div>
                  {mom.decisions.map((dec, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-cyan-400 font-bold">✓</span>
                      <span>{dec}</span>
                    </div>
                  ))}
                </div>

                <div className="text-[10px] text-neutral-500 pt-2 border-t border-neutral-900 flex items-center justify-between">
                  <span>Attendees Quorum: {mom.attendeesCount} Voting Members</span>
                  <span className="text-emerald-400 font-bold">DOCUMENT RATIFIED &bull; ARCHIVED</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 2: CIRCULARS & NOTICES */}
      {activeTab === 'circulars' && (
        <div className="space-y-6">
          <div className="bg-neutral-900/80 rounded-xl p-5 border border-cyan-500/30">
            <h3 className="text-sm font-bold text-cyan-400 font-mono uppercase tracking-wider mb-2 flex items-center gap-2">
              <Send className="w-4 h-4" />
              <span>Draft &amp; Issue Official Collegiate Circular</span>
            </h3>

            <form onSubmit={handlePublishCircular} className="space-y-3 text-xs font-mono">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-neutral-400 uppercase block mb-1">Circular Title</label>
                  <input
                    type="text"
                    value={newCircTitle}
                    onChange={(e) => setNewCircTitle(e.target.value)}
                    placeholder="e.g. Late-Night Prototyping Lab Shift Protocol"
                    required
                    className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="text-neutral-400 uppercase block mb-1">Target Audience</label>
                  <input
                    type="text"
                    value={newCircTarget}
                    onChange={(e) => setNewCircTarget(e.target.value)}
                    placeholder="e.g. Velocis Division &amp; Fabricators"
                    className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:border-cyan-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-neutral-400 uppercase block mb-1">Circular Notice Body</label>
                <textarea
                  value={newCircContent}
                  onChange={(e) => setNewCircContent(e.target.value)}
                  placeholder="Enter notice text in accordance with institutional guidelines..."
                  rows={3}
                  required
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-2 text-white focus:border-cyan-500 font-sans text-xs"
                />
              </div>

              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Dispatch Circular Notice
              </button>
            </form>
          </div>

          <div className="space-y-4">
            <div className="text-xs font-mono uppercase text-neutral-400 tracking-wider">
              Issued Circulars in Circulation ({circularsList.length}):
            </div>
            {circularsList.map(c => (
              <div key={c.id} className="p-5 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2 font-mono">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-cyan-400">{c.circularNo} &bull; {c.date}</span>
                  <span className="text-[10px] text-neutral-400">Target: <strong className="text-white">{c.targetAudience}</strong></span>
                </div>
                <h4 className="text-sm font-bold text-white font-['Space_Grotesk']">{c.title}</h4>
                <p className="text-xs text-neutral-300 font-sans leading-relaxed">{c.content}</p>
                <div className="text-[10px] text-neutral-500 pt-2 border-t border-neutral-900">
                  Signed: <strong className="text-neutral-300">{c.signedBy}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 3: ATTENDANCE REGISTERS */}
      {activeTab === 'attendance' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-neutral-900/60 p-4 rounded-xl border border-neutral-800">
            <div>
              <h4 className="text-xs uppercase tracking-widest text-cyan-400 font-bold">
                Workshop &amp; Lab Sign-In Register
              </h4>
              <p className="text-[11px] text-neutral-400">Maintained daily by Secretariat under Chapter III, Section 4.5.</p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-neutral-400 text-xs">Date:</span>
              <input
                type="date"
                value={attendanceDate}
                onChange={(e) => setAttendanceDate(e.target.value)}
                className="bg-neutral-950 border border-neutral-700 rounded-lg px-3 py-1.5 text-white"
              />
            </div>
          </div>

          <div className="bg-neutral-950 border border-neutral-800 rounded-xl overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-neutral-800 text-neutral-500 text-[10px] uppercase bg-neutral-900/40">
                  <th className="p-3">Cadet Name</th>
                  <th className="p-3">Roll No</th>
                  <th className="p-3">Division</th>
                  <th className="p-3">Prototyping Shift</th>
                  <th className="p-3 text-right">Attendance Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800/60">
                {attendanceRecords.map((r, i) => (
                  <tr key={i} className="hover:bg-neutral-900/30">
                    <td className="p-3 font-bold text-white">{r.name}</td>
                    <td className="p-3 text-neutral-400">{r.roll}</td>
                    <td className="p-3 text-amber-400">{r.division}</td>
                    <td className="p-3 text-neutral-300">{r.shift}</td>
                    <td className="p-3 text-right">
                      <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                        {r.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUBTAB 4: PERMISSIONS & OD */}
      {activeTab === 'permissions' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="p-5 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-cyan-400 font-bold">
              Institutional Permission Letters &amp; OD Exemptions
            </h4>
            <p className="text-xs text-neutral-300">
              Templates sanctioned by Dr. J. Thanikachalam for Continuous Internal Assessments (CIA), hostel night pass, and outstation national trial exemptions.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
                <div className="text-[10px] text-amber-400 font-bold">FORM-PERM-01</div>
                <h5 className="text-sm font-bold text-white font-['Space_Grotesk']">CIA Lab Exam Re-Test OD Letter</h5>
                <p className="text-[11px] text-neutral-400">Exemption requisition for students participating in national virtual design presentations.</p>
                <button
                  type="button"
                  onClick={() => soundEngine.playClick()}
                  className="w-full py-1.5 rounded bg-neutral-800 hover:bg-neutral-700 text-white text-[10px] font-bold"
                >
                  Download Sanctioned Template
                </button>
              </div>

              <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
                <div className="text-[10px] text-cyan-400 font-bold">FORM-PERM-02</div>
                <h5 className="text-sm font-bold text-white font-['Space_Grotesk']">Late Night Workshop Bus Transport</h5>
                <p className="text-[11px] text-neutral-400">Security gate transit pass for student fabricators working past 21:00 hrs during sprint.</p>
                <button
                  type="button"
                  onClick={() => soundEngine.playClick()}
                  className="w-full py-1.5 rounded bg-neutral-800 hover:bg-neutral-700 text-white text-[10px] font-bold"
                >
                  Download Sanctioned Template
                </button>
              </div>

              <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
                <div className="text-[10px] text-emerald-400 font-bold">FORM-PERM-03</div>
                <h5 className="text-sm font-bold text-white font-['Space_Grotesk']">Airfield Testing Clearance Requisition</h5>
                <p className="text-[11px] text-neutral-400">Permission to conduct autonomous flight trials on college sports grounds with spotters.</p>
                <button
                  type="button"
                  onClick={() => soundEngine.playClick()}
                  className="w-full py-1.5 rounded bg-neutral-800 hover:bg-neutral-700 text-white text-[10px] font-bold"
                >
                  Download Sanctioned Template
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
