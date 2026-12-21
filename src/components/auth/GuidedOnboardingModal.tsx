import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  Lock, 
  GraduationCap, 
  Building2, 
  Compass, 
  Cpu, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft, 
  X, 
  Sparkles, 
  ShieldCheck, 
  FileText, 
  Layers, 
  Github, 
  Linkedin, 
  Globe, 
  AlertCircle 
} from 'lucide-react';
import { EngineeringDivision, PilotProfile } from '../../types/auth';
import { soundEngine } from '../../utils/soundEngine';
import { loadPersistentDatabase, savePersistentDatabase } from '../../server/databaseStore';

interface GuidedOnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (profile: PilotProfile) => void;
}

export const GuidedOnboardingModal: React.FC<GuidedOnboardingModalProps> = ({
  isOpen,
  onClose,
  onSuccess
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);

  // STEP 1: Account Details
  const [fullName, setFullName] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [photoUrl, setPhotoUrl] = useState('/assets/images/team-lead.jpg');

  // STEP 2: User Classification
  const [classification, setClassification] = useState<'STUDENT' | 'FACULTY_STAFF' | 'EXTERNAL_PARTICIPANT' | 'ALUMNI' | 'INVITED_COLLABORATOR'>('STUDENT');

  // STEP 3: Institutional Information
  const [institution, setInstitution] = useState('Mepco Schlenk Engineering College (Autonomous), Sivakasi');
  const [department, setDepartment] = useState('Mechanical Engineering');
  const [degree, setDegree] = useState('B.E. Mechanical Engineering');
  const [rollNo, setRollNo] = useState('');
  const [yearOfStudy, setYearOfStudy] = useState('II Year');
  const [graduationYear, setGraduationYear] = useState('2027');
  const [designation, setDesignation] = useState('Student Engineer');

  // STEP 4: Phoenix Membership Information
  const [division, setDivision] = useState<EngineeringDivision>('Aeris');
  const [functionalInterests, setFunctionalInterests] = useState<string[]>(['Technical R&D', 'Project Management']);
  const [agreedCodeOfConduct, setAgreedCodeOfConduct] = useState(false);

  // STEP 5: Technical and Professional Profile
  const [technicalSkills, setTechnicalSkills] = useState('FEA Stress Analysis, Computational Fluid Dynamics (CFD), Aerial Aerodynamics');
  const [cadTools, setCadTools] = useState('SolidWorks, ANSYS Fluent, Autodesk Fusion 360');
  const [programmingLanguages, setProgrammingLanguages] = useState('Python, C++, ROS2 Humble, MATLAB/Simulink');
  const [githubUrl, setGithubUrl] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [bio, setBio] = useState('Aspiring aerospace and autonomous systems engineer passionate about flight control algorithms and composite structures.');

  // Generated Member ID state
  const [generatedMemberId, setGeneratedMemberId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const toggleInterest = (interest: string) => {
    soundEngine.playClick();
    if (functionalInterests.includes(interest)) {
      setFunctionalInterests(functionalInterests.filter(i => i !== interest));
    } else {
      setFunctionalInterests([...functionalInterests, interest]);
    }
  };

  const handleNext = () => {
    soundEngine.playClick();
    if (currentStep === 1 && (!fullName || !email)) return;
    if (currentStep === 3 && classification === 'STUDENT' && !rollNo) return;
    if (currentStep === 4 && !agreedCodeOfConduct) return;

    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    } else if (currentStep === 5) {
      // Generate ID and submit
      handleFinalSubmission();
    }
  };

  const handlePrev = () => {
    soundEngine.playClick();
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleFinalSubmission = () => {
    setIsSubmitting(true);
    soundEngine.playClick();

    const db = loadPersistentDatabase();
    const count = (db.users?.length || 52) + 1;
    const memberId = `PHX-MEM-2026-${String(count).padStart(3, '0')}`;
    setGeneratedMemberId(memberId);

    setTimeout(() => {
      // Create new permanent profile
      const newProfile: PilotProfile = {
        id: memberId,
        memberId,
        fullName: fullName.trim(),
        displayName: displayName.trim() || fullName.trim().split(' ')[0],
        rollNo: rollNo.trim().toUpperCase() || `26${department.slice(0,3).toUpperCase()}999`,
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        department,
        degree,
        yearOfStudy,
        graduationYear,
        classification,
        division,
        membershipType: 'REGULAR_STUDENT',
        membershipStatus: 'PENDING_APPROVAL',
        subsystem: `${division} Engineering Team`,
        role: 'Engineering Cadet (Pending Induction)',
        clearanceLevel: 'LEVEL 1 STUDENT CADET',
        photoUrl: photoUrl || '/assets/images/team-lead.jpg',
        bio: bio.trim(),
        joinedDate: new Date().toISOString().split('T')[0],
        isFirstTime: true,
        projectsAssigned: [],
        labClearances: [
          { code: 'CLR-SAFE-01', name: 'General Lab & PPE Safety', status: 'AUTHORIZED', badge: 'LEVEL 1' },
          { code: 'CLR-CNC-02', name: '3-Axis CNC Mill Operator Permit', status: 'PENDING', badge: 'LEVEL 2' }
        ],
        functionalInterests,
        technicalSkills: technicalSkills.split(',').map(s => s.trim()).filter(Boolean),
        cadTools: cadTools.split(',').map(s => s.trim()).filter(Boolean),
        programmingLanguages: programmingLanguages.split(',').map(s => s.trim()).filter(Boolean),
        githubUrl: githubUrl.trim(),
        linkedinUrl: linkedinUrl.trim(),
        portfolioUrl: portfolioUrl.trim(),
        supervisorName: 'Dr. J. Thanikachalam',
        supervisorTitle: 'Senior Staff Advisor & Faculty Coordinator',
        onboardingCompleted: false,
        userTier: 'member'
      };

      // Persist into DB
      const updatedDb = { ...db };
      if (!updatedDb.users) updatedDb.users = [];
      updatedDb.users.push({
        id: memberId,
        email: newProfile.email,
        fullName: newProfile.fullName,
        rollNo: newProfile.rollNo,
        department: newProfile.department,
        phone: newProfile.phone,
        photoUrl: newProfile.photoUrl,
        status: 'ACTIVE',
        createdAt: newProfile.joinedDate,
        division: newProfile.division,
        subsystem: newProfile.subsystem,
        bio: newProfile.bio,
        isInstitutionalVerified: true
      });

      // Audit log
      if (!updatedDb.auditLogs) updatedDb.auditLogs = [];
      updatedDb.auditLogs.unshift({
        id: `LOG-REG-${Date.now()}`,
        timestamp: new Date().toISOString(),
        actorUserId: memberId,
        actorName: newProfile.fullName,
        actorRole: 'INTERNAL_MEMBER',
        actionType: 'MEMBER_REGISTERED',
        resourceDomain: 'MEMBERS',
        targetRef: memberId,
        description: `New member registered: ${newProfile.fullName} (${newProfile.rollNo}) allocated to Phoenix ${newProfile.division}. Assigned Member ID: ${memberId}.`
      });

      savePersistentDatabase(updatedDb);

      setIsSubmitting(false);
      setIsSuccess(true);
      setCurrentStep(6);
      onSuccess(newProfile);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md select-none font-mono">
      <div className="bg-neutral-950 border border-amber-500/40 rounded-2xl max-w-2xl w-full p-5 sm:p-6 text-left space-y-4 shadow-2xl relative max-h-[92vh] overflow-y-auto text-xs text-white">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#F26A21] flex items-center justify-center text-black font-black font-['Space_Grotesk'] text-base">
              P
            </div>
            <div>
              <div className="text-[10px] text-amber-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <span>TEAM PHOENIX // GUIDED REGISTRATION &amp; ONBOARDING</span>
                <span className="px-1.5 py-0.2 rounded bg-neutral-800 text-neutral-300 text-[9px] border border-neutral-700">
                  STEP {currentStep} OF 6
                </span>
              </div>
              <h3 className="text-base font-bold text-white font-['Space_Grotesk']">
                {currentStep === 1 && 'Step 1: Permanent Account Credentials'}
                {currentStep === 2 && 'Step 2: Institutional Classification'}
                {currentStep === 3 && 'Step 3: Academic & Affiliation Details'}
                {currentStep === 4 && 'Step 4: Phoenix Membership & Division Allocation'}
                {currentStep === 5 && 'Step 5: Technical Competency & Professional Links'}
                {currentStep === 6 && 'Step 6: Registration Verified & Docket Issued'}
              </h3>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="p-1 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-neutral-900 h-1.5 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-amber-500 to-[#F26A21] transition-all duration-300"
            style={{ width: `${(currentStep / 6) * 100}%` }}
          />
        </div>

        {/* STEP 1: ACCOUNT DETAILS */}
        {currentStep === 1 && (
          <div className="space-y-3.5">
            <p className="text-xs text-neutral-400 font-sans leading-relaxed">
              Every person holds exactly one permanent identity in Team Phoenix. Your institutional email serves as your authoritative authentication key.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">
                  Full Legal Name *
                </label>
                <div className="relative">
                  <User className="w-3.5 h-3.5 text-neutral-500 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Akhilesh V S"
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-neutral-500 focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">
                  Preferred Display Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Akhilesh"
                  value={displayName}
                  onChange={e => setDisplayName(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-3 py-2 text-xs text-white placeholder-neutral-500 focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">
                  Institutional Email Address *
                </label>
                <div className="relative">
                  <Mail className="w-3.5 h-3.5 text-neutral-500 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    placeholder="e.g. akhilesh@mepcoeng.ac.in"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-neutral-500 focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">
                  Mobile Number (WhatsApp) *
                </label>
                <div className="relative">
                  <Phone className="w-3.5 h-3.5 text-neutral-500 absolute left-3 top-3" />
                  <input
                    type="tel"
                    required
                    placeholder="+91 94883 00057"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-neutral-500 focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">
                Account Access Password *
              </label>
              <div className="relative">
                <Lock className="w-3.5 h-3.5 text-neutral-500 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  placeholder="Min 8 characters with numbers & symbols"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-neutral-500 focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: USER CLASSIFICATION */}
        {currentStep === 2 && (
          <div className="space-y-3.5">
            <p className="text-xs text-neutral-400 font-sans leading-relaxed">
              Select your primary institutional classification. This configures the specific institutional records required without prematurely granting administrative privileges.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { id: 'STUDENT', title: 'Mepco Undergraduate Student', desc: 'Full-time engineering student eligible for collegiate R&D divisions and national championships.' },
                { id: 'FACULTY_STAFF', title: 'Faculty / Staff Advisor', desc: 'Academic mentor or lab staff providing technical and administrative institutional oversight.' },
                { id: 'ALUMNI', title: 'Phoenix Alumni Member', desc: 'Graduated team engineer offering advisory mentorship and guest lectures.' },
                { id: 'EXTERNAL_PARTICIPANT', title: 'External Participant / Guest', desc: 'Student or industry attendee registered for open bootcamps, workshops, or symposiums.' }
              ].map(opt => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => { soundEngine.playClick(); setClassification(opt.id as any); }}
                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                    classification === opt.id 
                      ? 'bg-amber-500/10 border-amber-500/60 shadow-lg shadow-orange-950/20' 
                      : 'bg-neutral-900/60 border-neutral-800 hover:border-neutral-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-white text-xs">{opt.title}</span>
                    <input 
                      type="radio" 
                      name="classification" 
                      checked={classification === opt.id} 
                      onChange={() => {}} 
                      className="accent-[#F26A21]" 
                    />
                  </div>
                  <p className="text-[11px] text-neutral-400 font-sans leading-tight">{opt.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 3: INSTITUTIONAL INFORMATION */}
        {currentStep === 3 && (
          <div className="space-y-3.5">
            <p className="text-xs text-neutral-400 font-sans leading-relaxed">
              Enter your verified college academic data. Roll numbers are cross-referenced with college records for workshop gate clearances.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">Department *</label>
                <select
                  value={department}
                  onChange={e => setDepartment(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2 text-xs text-white focus:border-amber-500 focus:outline-none"
                >
                  <option value="Mechanical Engineering">Department of Mechanical Engineering</option>
                  <option value="Electrical & Electronics Engineering">Department of EEE</option>
                  <option value="Electronics & Communication Engineering">Department of ECE</option>
                  <option value="Computer Science & Engineering">Department of CSE</option>
                  <option value="Information Technology">Department of IT</option>
                  <option value="Biomedical Engineering">Department of Biomedical Engg</option>
                  <option value="Civil Engineering">Department of Civil Engineering</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">Roll Number / Student ID *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 23BME057"
                  value={rollNo}
                  onChange={e => setRollNo(e.target.value.toUpperCase())}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2 text-xs text-white placeholder-neutral-500 focus:border-amber-500 focus:outline-none font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">Degree / Programme</label>
                <input
                  type="text"
                  value={degree}
                  onChange={e => setDegree(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">Current Year</label>
                <select
                  value={yearOfStudy}
                  onChange={e => setYearOfStudy(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2 text-xs text-white"
                >
                  <option value="I Year">I Year</option>
                  <option value="II Year">II Year</option>
                  <option value="III Year">III Year</option>
                  <option value="IV Year">IV Year</option>
                  <option value="Postgraduate / PhD">Postgraduate / PhD</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">Graduation Year</label>
                <input
                  type="text"
                  value={graduationYear}
                  onChange={e => setGraduationYear(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2 text-xs text-white font-mono"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: PHOENIX MEMBERSHIP & DIVISION */}
        {currentStep === 4 && (
          <div className="space-y-3.5">
            <p className="text-xs text-neutral-400 font-sans leading-relaxed">
              Choose your primary technical division and functional portfolios of interest under Chapter II of the Team Phoenix Charter.
            </p>

            <div className="space-y-2">
              <label className="text-[10px] text-neutral-400 uppercase font-bold block">
                Primary Engineering Division *
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'Aeris', title: 'PHOENIX AERIS', sub: 'Aerial Robotics & UAVs', color: 'border-sky-500/40 text-sky-400' },
                  { id: 'Velocis', title: 'PHOENIX VELOCIS', sub: 'Ground Mobility & BAJA', color: 'border-red-500/40 text-red-400' },
                  { id: 'Ignis', title: 'PHOENIX IGNIS', sub: 'Autonomous AGV & Exosuits', color: 'border-emerald-500/40 text-emerald-400' }
                ].map(div => (
                  <button
                    key={div.id}
                    type="button"
                    onClick={() => { soundEngine.playClick(); setDivision(div.id as any); }}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      division === div.id 
                        ? 'bg-neutral-900 border-[#F26A21] shadow-lg' 
                        : 'bg-neutral-950 border-neutral-800'
                    }`}
                  >
                    <div className="font-bold text-xs text-white">{div.title}</div>
                    <div className="text-[10px] text-neutral-400 font-sans">{div.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-neutral-800">
              <label className="text-[10px] text-neutral-400 uppercase font-bold block">
                Functional Directorate Interests (Select all that apply)
              </label>

              <div className="flex flex-wrap gap-2">
                {[
                  'Technical R&D',
                  'Project Management',
                  'Finance & Accounting',
                  'Operations & Logistics',
                  'Publicity & Media',
                  'Human Capital & Training',
                  'External Relations & Sponsors',
                  'Events & Symposiums'
                ].map(interest => {
                  const isChecked = functionalInterests.includes(interest);
                  return (
                    <button
                      key={interest}
                      type="button"
                      onClick={() => toggleInterest(interest)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                        isChecked 
                          ? 'bg-[#F26A21]/20 border border-[#F26A21] text-amber-300 font-bold' 
                          : 'bg-neutral-900 border border-neutral-800 text-neutral-400'
                      }`}
                    >
                      {isChecked ? '✓ ' : '+ '}{interest}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2">
              <label className="flex items-start gap-2.5 p-3 rounded-xl bg-neutral-900/80 border border-neutral-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreedCodeOfConduct}
                  onChange={e => setAgreedCodeOfConduct(e.target.checked)}
                  className="mt-0.5 accent-[#F26A21]"
                />
                <span className="text-[11px] text-neutral-300 font-sans leading-tight">
                  I solemnly pledge adherence to the Team Phoenix Charter, 24/7 laboratory safety protocols, and academic ethical standards of Mepco Schlenk Engineering College.
                </span>
              </label>
            </div>
          </div>
        )}

        {/* STEP 5: TECHNICAL PROFILE & SKILLS */}
        {currentStep === 5 && (
          <div className="space-y-3.5">
            <p className="text-xs text-neutral-400 font-sans leading-relaxed">
              Showcase your technical capabilities for capstone project allocations, CNC machine clearance gates, and digital credentials.
            </p>

            <div>
              <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">
                CAD &amp; Simulation Software (Comma-separated)
              </label>
              <input
                type="text"
                value={cadTools}
                onChange={e => setCadTools(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">
                Programming &amp; Embedded Stack (Comma-separated)
              </label>
              <input
                type="text"
                value={programmingLanguages}
                onChange={e => setProgrammingLanguages(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2 text-xs text-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">
                  GitHub Profile URL
                </label>
                <div className="relative">
                  <Github className="w-3.5 h-3.5 text-neutral-500 absolute left-3 top-3" />
                  <input
                    type="url"
                    placeholder="https://github.com/username"
                    value={githubUrl}
                    onChange={e => setGithubUrl(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-neutral-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">
                  LinkedIn Profile URL
                </label>
                <div className="relative">
                  <Linkedin className="w-3.5 h-3.5 text-neutral-500 absolute left-3 top-3" />
                  <input
                    type="url"
                    placeholder="https://linkedin.com/in/username"
                    value={linkedinUrl}
                    onChange={e => setLinkedinUrl(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-neutral-500"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="text-[10px] text-neutral-400 uppercase font-bold block mb-1">
                Engineering Biography &amp; Prior Accolades
              </label>
              <textarea
                rows={2}
                value={bio}
                onChange={e => setBio(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2 text-xs text-white font-sans"
              />
            </div>
          </div>
        )}

        {/* STEP 6: VERIFICATION & DOCKET ISSUED */}
        {currentStep === 6 && (
          <div className="py-6 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <div className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">
                OFFICIAL RECORD CREATED &bull; PHOENIX MEMBER ID ISSUED
              </div>
              <h3 className="text-xl font-black text-white font-['Space_Grotesk']">
                Welcome to Team Phoenix, {fullName}!
              </h3>
              <p className="text-xs text-neutral-400 max-w-md mx-auto font-sans">
                Your permanent institutional identity has been established under Directorate of Human Capital &amp; Staff Advisory.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800 max-w-sm mx-auto text-left space-y-2 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-neutral-500">Member ID:</span>
                <span className="text-amber-400 font-bold">{generatedMemberId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Division:</span>
                <span className="text-white font-bold">Phoenix {division}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">College Roll No:</span>
                <span className="text-white">{rollNo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Status:</span>
                <span className="text-emerald-400 font-bold">ACTIVE &bull; PENDING INDUCTION</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Faculty Supervisor:</span>
                <span className="text-cyan-400">Dr. J. Thanikachalam</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-[#F26A21] hover:bg-[#d85816] text-black font-bold text-xs uppercase font-mono tracking-wider transition-colors cursor-pointer shadow-lg shadow-orange-950/40"
            >
              Enter Member Workspace Dashboard
            </button>
          </div>
        )}

        {/* Footer Navigation Buttons */}
        {currentStep < 6 && (
          <div className="pt-3 border-t border-neutral-800 flex items-center justify-between">
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentStep === 1}
              className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors ${
                currentStep === 1 
                  ? 'opacity-30 cursor-not-allowed text-neutral-600' 
                  : 'bg-neutral-900 hover:bg-neutral-800 text-neutral-300 cursor-pointer'
              }`}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={isSubmitting || (currentStep === 4 && !agreedCodeOfConduct)}
              className="px-5 py-2 rounded-lg bg-[#F26A21] hover:bg-[#d85816] text-black font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer shadow-md"
            >
              <span>{currentStep === 5 ? (isSubmitting ? 'Generating Member ID...' : 'Complete Registration') : 'Next Step'}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
