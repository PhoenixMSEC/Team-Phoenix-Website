import React, { useState } from 'react';
import { 
  Award, 
  ExternalLink, 
  Share2, 
  Plus, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Sparkles, 
  FileText, 
  User, 
  Download, 
  X,
  Copy,
  Check
} from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';
import { DigitalCredential, CredentialType } from '../../types/connect';
import { 
  submitCredentialInDb, 
  PhoenixDatabaseSchema 
} from '../../server/databaseStore';

interface MemberAchievementsSuiteProps {
  db: PhoenixDatabaseSchema;
  currentUser: {
    id: string;
    fullName: string;
    email: string;
    rollNo?: string;
    department?: string;
    division?: 'Aeris' | 'Velocis' | 'Ignis';
  };
  onRefreshDb: () => void;
  onNavigate: (path: string) => void;
}

export const MemberAchievementsSuite: React.FC<MemberAchievementsSuiteProps> = ({
  db,
  currentUser,
  onRefreshDb,
  onNavigate
}) => {
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [achievementTitle, setAchievementTitle] = useState('');
  const [category, setCategory] = useState<CredentialType>('PROJECT_CONTRIBUTION');
  const [division, setDivision] = useState<'Aeris' | 'Velocis' | 'Ignis'>((currentUser.division as any) || 'Aeris');
  const [projectName, setProjectName] = useState('Project Nexus // Transmission Line Monitoring');
  const [description, setDescription] = useState('');
  const [skillsInput, setSkillsInput] = useState('CAD Modelling; FEA Simulation; Python Telemetry');

  // Filter credentials for this user (or if admin, show relevant)
  const userCredentials = (db.credentials || []).filter(c => 
    c.recipientEmail?.toLowerCase() === currentUser.email?.toLowerCase() ||
    c.recipientUserId === currentUser.id
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!achievementTitle.trim() || !description.trim()) return;
    soundEngine.playClick();

    const skills = skillsInput.split(';').map(s => s.trim()).filter(Boolean);

    submitCredentialInDb({
      recipientUserId: currentUser.id,
      recipientName: currentUser.fullName,
      recipientRollNo: currentUser.rollNo || '23BME057',
      recipientEmail: currentUser.email,
      title: achievementTitle.trim(),
      category,
      division,
      projectName,
      issuingAuthorityName: 'Dr. J. Thanikachalam',
      issuingAuthorityRole: 'Faculty Coordinator & Staff Advisor',
      skillsAcquired: skills,
      description: description.trim()
    });

    onRefreshDb();
    setIsSubmitModalOpen(false);
    setAchievementTitle('');
    setDescription('');
  };

  return (
    <div className="space-y-6 text-left font-mono text-xs">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-neutral-900 via-neutral-950 to-neutral-900 border border-amber-500/30 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-bold uppercase tracking-wider">
            <Award className="w-4 h-4 text-amber-500" />
            <span>PROFESSIONAL RECOGNITION &bull; LINKEDIN CREDENTIALS</span>
          </div>
          <h3 className="text-xl md:text-2xl font-black text-white font-['Space_Grotesk'] tracking-tight">
            MY PHOENIX ACHIEVEMENTS
          </h3>
          <p className="text-xs text-neutral-400 max-w-2xl leading-relaxed">
            Convert your verified engineering project milestones, leadership tenures, and competition accolades into official digital credentials verifiable on LinkedIn.
          </p>
        </div>

        <button
          onClick={() => {
            soundEngine.playClick();
            setIsSubmitModalOpen(true);
          }}
          className="px-4 py-2 rounded-xl text-xs font-mono font-bold bg-amber-500 hover:bg-amber-400 text-black transition-all flex items-center gap-1.5 cursor-pointer shadow-lg shadow-amber-950/40 shrink-0 self-start sm:self-auto"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Apply for Technical Credential</span>
        </button>
      </div>

      {/* Credentials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {userCredentials.length === 0 ? (
          <div className="col-span-full py-12 text-center text-neutral-500 font-mono text-xs border border-dashed border-neutral-800 rounded-2xl">
            You currently have no issued or pending credentials. Click 'Apply for Technical Credential' above to submit your milestone contributions for division verification.
          </div>
        ) : (
          userCredentials.map(cred => {
            const issueDateObj = new Date(cred.issueDate);
            const issueYear = issueDateObj.getFullYear();
            const issueMonth = issueDateObj.getMonth() + 1;
            const linkedInAddUrl = `https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=${encodeURIComponent(cred.title)}&organizationName=${encodeURIComponent('TEAM PHOENIX — SAEINDIA')}&issueYear=${issueYear}&issueMonth=${issueMonth}&certUrl=${encodeURIComponent(cred.verificationUrl)}&certId=${encodeURIComponent(cred.id)}`;

            return (
              <div 
                key={cred.id}
                className="p-5 rounded-2xl bg-neutral-900/80 border border-neutral-800 hover:border-amber-500/40 transition-all flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-neutral-800 text-amber-400 border border-amber-500/20">
                      {cred.id}
                    </span>

                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold flex items-center gap-1 ${
                      cred.status === 'ISSUED' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' :
                      cred.status === 'REVOKED' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' :
                      'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    }`}>
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{cred.status.replace(/_/g, ' ')}</span>
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors font-['Space_Grotesk'] leading-snug">
                    {cred.title}
                  </h4>

                  <div className="flex items-center gap-2 text-[10.5px] text-neutral-400">
                    <span className="text-neutral-500 uppercase">{cred.category.replace(/_/g, ' ')}</span>
                    <span>&bull;</span>
                    <span className="text-amber-400">{cred.division || 'General'} Division</span>
                  </div>

                  <p className="text-xs text-neutral-300 leading-relaxed line-clamp-3">
                    {cred.description}
                  </p>

                  {cred.skillsAcquired && cred.skillsAcquired.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {cred.skillsAcquired.map((skill, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded bg-black/60 text-[10px] text-neutral-400 border border-neutral-800">
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Actions & LinkedIn Button */}
                <div className="pt-3 border-t border-neutral-800/80 flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[10px] text-neutral-500">
                    Issued: <strong className="text-neutral-300">{cred.issueDate}</strong>
                  </div>

                  <div className="flex items-center gap-2">
                    {cred.status === 'ISSUED' && (
                      <a
                        href={linkedInAddUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => soundEngine.playClick()}
                        className="px-3 py-1.5 rounded-lg bg-[#0A66C2] hover:bg-[#004182] text-white text-[11px] font-bold flex items-center gap-1.5 transition-all shadow-sm"
                      >
                        <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28" />
                        </svg>
                        <span>Add to LinkedIn</span>
                      </a>
                    )}

                    <button
                      onClick={() => {
                        soundEngine.playClick();
                        onNavigate(`/verify/${cred.id}`);
                      }}
                      className="px-3 py-1.5 rounded-lg border border-neutral-700 bg-neutral-800/80 hover:text-white text-neutral-300 text-[11px] font-bold flex items-center gap-1"
                    >
                      <span>Public Certificate</span>
                      <ExternalLink className="w-3 h-3 text-amber-400" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Apply for Credential Modal */}
      {isSubmitModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="bg-neutral-950 border border-amber-500/40 rounded-2xl max-w-lg w-full p-6 text-left space-y-4 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-500" />
                <h3 className="text-base font-bold text-white font-['Space_Grotesk']">
                  Apply for Verified Engineering Credential
                </h3>
              </div>
              <button onClick={() => setIsSubmitModalOpen(false)} className="text-neutral-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="text-neutral-400 block mb-1">Credential Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ducted Rotor Aerodynamic Simulation & Flight Validation"
                  value={achievementTitle}
                  onChange={e => setAchievementTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-neutral-400 block mb-1">Category</label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500 text-xs"
                  >
                    <option value="PROJECT_CONTRIBUTION">Project Contribution</option>
                    <option value="PROJECT_LEADERSHIP">Project Leadership</option>
                    <option value="TECHNICAL_COMPLETION">Technical Milestone</option>
                    <option value="COMPETITION_PARTICIPATION">Competition Participation</option>
                    <option value="COMPETITION_ACHIEVEMENT">Competition Accolade</option>
                    <option value="RESEARCH_PUBLICATION">Research Publication</option>
                  </select>
                </div>

                <div>
                  <label className="text-neutral-400 block mb-1">Division</label>
                  <select
                    value={division}
                    onChange={e => setDivision(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500 text-xs"
                  >
                    <option value="Aeris">Aeris (Aerospace)</option>
                    <option value="Velocis">Velocis (BAJA Mobility)</option>
                    <option value="Ignis">Ignis (Robotics)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-neutral-400 block mb-1">Target Project / Competition</label>
                <input
                  type="text"
                  value={projectName}
                  onChange={e => setProjectName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500 text-xs"
                />
              </div>

              <div>
                <label className="text-neutral-400 block mb-1">Technical Summary &amp; Contribution *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Detail your engineering deliverables, software models validated, or physical hardware fabricated..."
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500 text-xs leading-relaxed font-sans"
                />
              </div>

              <div>
                <label className="text-neutral-400 block mb-1">Verified Competencies (semicolon separated)</label>
                <input
                  type="text"
                  value={skillsInput}
                  onChange={e => setSkillsInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500 text-xs"
                />
              </div>

              <div className="pt-3 border-t border-neutral-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsSubmitModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-neutral-700 text-neutral-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-amber-500 text-black font-bold hover:bg-amber-400"
                >
                  Submit for Verification
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
