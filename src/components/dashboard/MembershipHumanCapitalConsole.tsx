import React, { useState } from 'react';
import { 
  Users, 
  Award, 
  UserCheck, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  Search, 
  ShieldCheck, 
  Layers, 
  BookOpen,
  Filter
} from 'lucide-react';
import { PilotProfile } from '../../types/auth';
import { PhoenixDatabaseSchema } from '../../server/databaseStore';
import { soundEngine } from '../../utils/soundEngine';

interface MembershipHumanCapitalConsoleProps {
  user: PilotProfile;
  db: PhoenixDatabaseSchema;
}

export const MembershipHumanCapitalConsole: React.FC<MembershipHumanCapitalConsoleProps> = ({ user, db }) => {
  const isHumanCapital = user.officeBearerRoleId === 'head-human-capital';
  const [activeTab, setActiveTab] = useState<'members' | 'recruitment' | 'skills' | 'training'>(
    isHumanCapital ? 'skills' : 'members'
  );

  const [memberSearch, setMemberSearch] = useState('');

  // Recruitment Applications
  const [applications, setApplications] = useState([
    { id: 'APP-01', name: 'Vigneshwaran K', roll: '25BME024', dept: 'Mechanical', targetDiv: 'Velocis', gpa: 8.75, saeId: 'SAE-2026-90412', status: 'INTERVIEW_PASSED', testScore: '46/50' },
    { id: 'APP-02', name: 'Deepika S', roll: '25BEE018', dept: 'ECE', targetDiv: 'Aeris', gpa: 9.10, saeId: 'SAE-2026-90488', status: 'SHORTLISTED', testScore: '48/50' },
    { id: 'APP-03', name: 'Gowtham R', roll: '25BCS045', dept: 'CSE', targetDiv: 'Ignis', gpa: 8.40, saeId: 'SAE-2026-90510', status: 'TECHNICAL_ROUND', testScore: '44/50' }
  ]);

  // Skills Matrix
  const [skillsMatrix] = useState([
    { domain: 'SolidWorks CAD & Surface Modeling', advanced: 18, intermediate: 24, beginner: 10, targetTraining: 'Advanced generative surface lofting' },
    { domain: 'ANSYS Fluent Aerodynamic CFD', advanced: 8, intermediate: 14, beginner: 30, targetTraining: 'Y+ boundary layer mesh convergence' },
    { domain: 'ANSYS Mechanical FEA Stress Analysis', advanced: 12, intermediate: 18, beginner: 22, targetTraining: 'Dynamic impact crashworthiness simulations' },
    { domain: 'Embedded C++ & PX4 MAVLink Architecture', advanced: 6, intermediate: 11, beginner: 35, targetTraining: 'Custom EKF3 sensor fusion & ROS2 bridge' },
    { domain: 'Carbon Fiber Prepreg Layup & Vacuum Bagging', advanced: 9, intermediate: 15, beginner: 28, targetTraining: 'Autoclave thermal ramp cycle control' },
    { domain: 'TIG Welding Chromoly 4130 Tubing', advanced: 7, intermediate: 12, beginner: 33, targetTraining: 'ER70S-2 filler rod weld inspection standards' }
  ]);

  const handleDecision = (appId: string, newStatus: string) => {
    soundEngine.playClick();
    setApplications(applications.map(a => a.id === appId ? { ...a, status: newStatus } : a));
  };

  return (
    <div className="rounded-2xl border-2 border-indigo-500/40 bg-neutral-950/90 p-6 md:p-8 text-left space-y-6 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-neutral-800 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono text-indigo-400 uppercase tracking-widest font-bold mb-1">
            <Users className="w-4 h-4" />
            <span>MEMBERSHIP &amp; HUMAN CAPITAL DIRECTORATE // CHAPTER IX</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white font-['Space_Grotesk']">
            {isHumanCapital ? 'HEAD OF HUMAN CAPITAL SKILLS & DEVELOPMENT' : 'MEMBERSHIP CHAIR CADET ROSTER & RECRUITMENT'}
          </h2>
          <p className="text-xs text-neutral-400 mt-1">
            {isHumanCapital 
              ? 'Engineering skills matrix, technical competency training, talent pairing, and confidential member welfare development.'
              : 'SAEINDIA collegiate membership database, annual recruitment reviews, onboarding pipelines, and roster renewals.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-3 py-1.5 rounded-full border border-indigo-500/40 bg-indigo-500/10 text-indigo-300 font-bold flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            HUMAN CAPITAL SUITE
          </span>
        </div>
      </div>

      {/* Nav Subtabs */}
      <div className="flex flex-wrap gap-2 border-b border-neutral-800 pb-3">
        {[
          { id: 'members', label: 'Collegiate Membership Roster', icon: Users },
          { id: 'recruitment', label: 'Recruitment Review Queue', icon: UserCheck },
          { id: 'skills', label: 'Technical Skills Matrix', icon: Award },
          { id: 'training', label: 'Bootcamp & Training Modules', icon: BookOpen },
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
                  ? 'bg-indigo-500 text-black shadow-lg shadow-indigo-950/40' 
                  : 'bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* SUBTAB 1: MEMBERSHIP ROSTER */}
      {activeTab === 'members' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-neutral-900/60 p-4 rounded-xl border border-neutral-800">
            <div>
              <h4 className="text-xs uppercase tracking-widest text-indigo-400 font-bold">
                Registered Collegiate Members (52 Active Cadets)
              </h4>
              <p className="text-[11px] text-neutral-400">Audited SAEINDIA national collegiate membership status.</p>
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={memberSearch}
                onChange={(e) => setMemberSearch(e.target.value)}
                placeholder="Search member..."
                className="bg-neutral-950 border border-neutral-700 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-neutral-500"
              />
            </div>
          </div>

          <div className="bg-neutral-950 border border-neutral-800 rounded-xl overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-neutral-800 text-neutral-500 text-[10px] uppercase bg-neutral-900/40">
                  <th className="p-3">Cadet Name</th>
                  <th className="p-3">Roll &amp; Dept</th>
                  <th className="p-3">Division</th>
                  <th className="p-3">Subsystem Focus</th>
                  <th className="p-3 text-right">SAEINDIA ID &bull; Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800/60">
                {db.users.filter(u => u.fullName.toLowerCase().includes(memberSearch.toLowerCase())).slice(0, 8).map(u => (
                  <tr key={u.id} className="hover:bg-neutral-900/30">
                    <td className="p-3 font-bold text-white">{u.fullName}</td>
                    <td className="p-3 text-neutral-400">{u.rollNo || '23BME000'} &bull; {u.department}</td>
                    <td className="p-3 text-amber-400 font-bold">{u.division || 'Aeris'}</td>
                    <td className="p-3 text-neutral-300">{u.subsystem || 'Chassis & Aerodynamics'}</td>
                    <td className="p-3 text-right">
                      <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded">
                        VERIFIED ACTIVE
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUBTAB 2: RECRUITMENT REVIEW QUEUE */}
      {activeTab === 'recruitment' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-xs uppercase tracking-widest text-indigo-400 font-bold">
                Annual Student Recruitment &amp; Vetting Queue
              </h4>
              <p className="text-[11px] text-neutral-400">Scored on engineering aptitude test, CGPA threshold, and hands-on tool evaluation.</p>
            </div>
          </div>

          <div className="space-y-3">
            {applications.map(app => (
              <div key={app.id} className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-bold">
                      {app.id} &bull; {app.targetDiv.toUpperCase()}
                    </span>
                    <span className="text-white font-bold text-sm font-['Space_Grotesk']">{app.name}</span>
                    <span className="text-neutral-500">({app.roll} &bull; {app.dept})</span>
                  </div>
                  <div className="text-[11px] text-neutral-400">
                    Test Score: <strong className="text-emerald-400">{app.testScore}</strong> &bull; CGPA: <strong className="text-white">{app.gpa}</strong> &bull; {app.saeId}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleDecision(app.id, 'RATIFIED_CADET')}
                    className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Induct Cadet
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDecision(app.id, 'REJECTED')}
                    className="px-2.5 py-1.5 rounded-lg bg-neutral-800 hover:bg-red-500 hover:text-white text-neutral-400 text-[10px] uppercase transition-colors cursor-pointer"
                  >
                    Decline
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 3: SKILLS MATRIX */}
      {activeTab === 'skills' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-xs uppercase tracking-widest text-indigo-400 font-bold">
                Engineering Competency &amp; Capabilities Matrix (Head of Human Capital)
              </h4>
              <p className="text-[11px] text-neutral-400">Audited distribution of technical proficiencies across 52 active members.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {skillsMatrix.map((s, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
                <h5 className="text-sm font-bold text-white font-['Space_Grotesk']">{s.domain}</h5>
                <div className="flex items-center justify-between text-[11px] text-neutral-400">
                  <span className="text-emerald-400 font-bold">Advanced: {s.advanced}</span>
                  <span className="text-amber-400 font-bold">Intermediate: {s.intermediate}</span>
                  <span className="text-neutral-500 font-bold">Beginner: {s.beginner}</span>
                </div>
                <div className="w-full bg-neutral-800 h-2 rounded-full overflow-hidden flex">
                  <div className="bg-emerald-500 h-full" style={{ width: `${(s.advanced / 52) * 100}%` }} />
                  <div className="bg-amber-500 h-full" style={{ width: `${(s.intermediate / 52) * 100}%` }} />
                  <div className="bg-neutral-600 h-full" style={{ width: `${(s.beginner / 52) * 100}%` }} />
                </div>
                <p className="text-[10px] text-neutral-400 pt-1 border-t border-neutral-900">
                  Target Next Step: <strong className="text-indigo-300">{s.targetTraining}</strong>
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 4: BOOTCAMPS */}
      {activeTab === 'training' && (
        <div className="p-5 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-3 font-mono text-xs">
          <h4 className="text-xs uppercase tracking-widest text-indigo-400 font-bold">
            Cadet Onboarding &amp; Technical Bootcamps
          </h4>
          <p className="text-xs text-neutral-300">
            Mandatory training modules for all newly ratified team members prior to autonomous machine operation.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
            <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-1">
              <span className="text-[10px] text-indigo-400 font-bold">MODULE 01 &bull; SAFETY</span>
              <h5 className="text-sm font-bold text-white font-['Space_Grotesk']">Shop Floor PPE &amp; Fire Interlocks</h5>
              <p className="text-[11px] text-neutral-400">100% completion mandatory before issuing 3-Axis CNC and Dyno lab badges.</p>
            </div>

            <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-1">
              <span className="text-[10px] text-amber-400 font-bold">MODULE 02 &bull; CAD/CAM</span>
              <h5 className="text-sm font-bold text-white font-['Space_Grotesk']">SolidWorks Parametric Surfacing</h5>
              <p className="text-[11px] text-neutral-400">Mastering rulebook-compliant roll-cage sketches and ducted airfoils.</p>
            </div>

            <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-1">
              <span className="text-[10px] text-emerald-400 font-bold">MODULE 03 &bull; COMPOSITES</span>
              <h5 className="text-sm font-bold text-white font-['Space_Grotesk']">Vacuum Debulking &amp; Autoclave Curing</h5>
              <p className="text-[11px] text-neutral-400">Hands-on vacuum sealant taping and thermocouple placement.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
