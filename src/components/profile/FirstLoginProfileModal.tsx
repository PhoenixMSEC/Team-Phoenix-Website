import React, { useState } from 'react';
import { 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Upload, 
  Sparkles, 
  ShieldCheck, 
  Cpu, 
  Compass, 
  Layers, 
  Wrench,
  Check,
  Award,
  Zap,
  X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { soundEngine } from '../../utils/soundEngine';
import { EngineeringDivision } from '../../types/auth';

interface FirstLoginProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete?: () => void;
}

const PRESET_AVATARS = [
  { label: 'Cadet Engineer', src: '/assets/images/team-lead.jpg' },
  { label: 'Aeris Wing', src: '/assets/images/logos/phoenix-official-logo.png' },
  { label: 'Velocis Chassis', src: '/assets/images/clean-mepco-building.jpg' },
];

const AVAILABLE_DIVISIONS: { id: EngineeringDivision; title: string; desc: string; badge: string; color: string }[] = [
  {
    id: 'Aeris',
    title: 'DIVISION AERIS',
    desc: 'Autonomous Unmanned Aerial Systems, Compliant Perching Mechanisms & Avionics',
    badge: 'SAE AERO DESIGN / UAV LAB',
    color: 'border-sky-500/50 hover:border-sky-400 bg-sky-950/20'
  },
  {
    id: 'Velocis',
    title: 'DIVISION VELOCIS',
    desc: 'High-Performance Ground Mobility, Space-Frame Chassis & Electric/IC Powertrain',
    badge: 'SAE BAJA / FORMULA BHARAT',
    color: 'border-emerald-500/50 hover:border-emerald-400 bg-emerald-950/20'
  },
  {
    id: 'Ignis',
    title: 'DIVISION IGNIS',
    desc: 'Pneumatic Robotic Exosuits, Compliant Biomechanical Mechanisms & Mechatronics',
    badge: 'ADVANCED ROBOTICS & EXOSUITS',
    color: 'border-amber-500/50 hover:border-amber-400 bg-amber-950/20'
  }
];

const TECHNICAL_INTEREST_TAGS = [
  'Aerodynamics & CFD',
  'Finite Element Analysis (FEA)',
  'Compliant Mechanisms',
  'Autonomous Flight Controls (PX4)',
  'Chassis Dynamics & Suspension',
  'Battery Management & Powertrain',
  'Embedded C / RTOS',
  'Computer Vision & ROS 2',
  'Composite Vacuum Infusion',
  'Telemetry & CAN Bus'
];

const TOOL_OPTIONS = [
  'SolidWorks',
  'ANSYS Workbench',
  'Fusion 360',
  'CATIA V5',
  'MATLAB / Simulink',
  'ROS / ROS 2',
  'Altium Designer',
  'PX4 / ArduPilot',
  'Git / GitHub',
  'Arduino / ESP32'
];

const COMPETITION_OPTIONS = [
  'SAEINDIA BAJA (eBAJA / mBAJA)',
  'Formula Bharat',
  'SAE Aero Design (East / West)',
  'AUVSI SUAS Autonomous Challenge',
  'National Design & Research Forum (NDRF)',
  'Smart India Hackathon (Hardware)'
];

export const FirstLoginProfileModal: React.FC<FirstLoginProfileModalProps> = ({
  isOpen,
  onClose,
  onComplete
}) => {
  const { user, completeUserProfile } = useAuth();

  const [currentStage, setCurrentStage] = useState<1 | 2 | 3>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Stage 1 State
  const [photoUrl, setPhotoUrl] = useState(user?.photoUrl || '/assets/images/team-lead.jpg');
  const [customPhotoInput, setCustomPhotoInput] = useState('');
  const [bio, setBio] = useState(
    user?.bio || 'Collegiate apprentice engineer contributing to rapid prototyping, design optimization, and competitive engineering at Team Phoenix.'
  );

  // Stage 2 State
  const [division, setDivision] = useState<EngineeringDivision>((user?.division as EngineeringDivision) || 'Aeris');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    'Compliant Mechanisms',
    'Aerodynamics & CFD'
  ]);

  // Stage 3 State
  const [selectedTools, setSelectedTools] = useState<string[]>([
    'SolidWorks',
    'ANSYS Workbench'
  ]);
  const [selectedCompetitions, setSelectedCompetitions] = useState<string[]>([
    'SAEINDIA BAJA (eBAJA / mBAJA)'
  ]);
  const [previousExperience, setPreviousExperience] = useState('');

  if (!isOpen || !user) return null;

  const toggleInterest = (tag: string) => {
    setSelectedInterests(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const toggleTool = (tool: string) => {
    setSelectedTools(prev => 
      prev.includes(tool) ? prev.filter(t => t !== tool) : [...prev, tool]
    );
  };

  const toggleCompetition = (comp: string) => {
    setSelectedCompetitions(prev => 
      prev.includes(comp) ? prev.filter(c => c !== comp) : [...comp, comp]
    );
  };

  const handleNextStage = () => {
    setErrorMessage(null);
    if (currentStage === 1) {
      if (!bio.trim() || bio.trim().length < 15) {
        setErrorMessage('Please provide a short biography (at least 15 characters) describing your engineering background.');
        return;
      }
      soundEngine.playClick();
      setCurrentStage(2);
    } else if (currentStage === 2) {
      if (selectedInterests.length === 0) {
        setErrorMessage('Please select at least one technical interest.');
        return;
      }
      soundEngine.playClick();
      setCurrentStage(3);
    }
  };

  const handlePreviousStage = () => {
    setErrorMessage(null);
    soundEngine.playClick();
    if (currentStage === 3) setCurrentStage(2);
    else if (currentStage === 2) setCurrentStage(1);
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const res = await completeUserProfile({
        photoUrl: customPhotoInput.trim() || photoUrl,
        bio: bio.trim(),
        division,
        technicalInterests: selectedInterests,
        toolsKnown: selectedTools,
        competitionInterests: selectedCompetitions,
        previousExperience: previousExperience.trim()
      });

      if (!res.success) {
        setErrorMessage(res.message);
        setIsSubmitting(false);
        return;
      }

      soundEngine.playSuccess();
      if (onComplete) onComplete();
      onClose();
    } catch (err: any) {
      setErrorMessage(err.message || 'An unexpected error occurred while saving your profile.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const progressPercentage = currentStage === 1 ? 33 : currentStage === 2 ? 66 : 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in select-none">
      <div className="relative w-full max-w-2xl bg-[#0c0d12] border border-neutral-800 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Top Header */}
        <div className="px-6 py-5 border-b border-neutral-800/80 bg-neutral-900/40 flex items-start justify-between">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 font-mono text-[10px] uppercase font-bold tracking-widest mb-1.5">
              <Sparkles className="w-3 h-3" />
              <span>FIRST-LOGIN MEMBER ONBOARDING</span>
            </div>
            <h2 className="text-xl font-bold text-white font-['Space_Grotesk'] tracking-wide">
              Complete Your Institutional Member Profile
            </h2>
            <p className="text-xs text-neutral-400 mt-0.5">
              Permanent Identifier: <span className="font-mono text-amber-300 font-bold">{user.memberId || user.id}</span> • {user.fullName} ({user.rollNo})
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-800/60 transition-colors"
            title="Skip for now"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar & Stage Indicator */}
        <div className="px-6 py-3 bg-black/40 border-b border-neutral-800/60">
          <div className="flex items-center justify-between text-xs font-mono mb-2">
            <span className="text-neutral-400">
              STAGE {currentStage} OF 3: {
                currentStage === 1 ? 'IDENTITY & BIOGRAPHY' :
                currentStage === 2 ? 'DIVISION & INTERESTS' :
                'ENGINEERING TOOLS & SKILLS'
              }
            </span>
            <span className="text-amber-400 font-bold">{progressPercentage}% COMPLETED</span>
          </div>
          <div className="w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-amber-500 to-[#F26A21] transition-all duration-300 rounded-full"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className="mx-6 mt-4 p-3 rounded-lg bg-red-950/40 border border-red-700/60 text-red-300 text-xs flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-400 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Body Form */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6 text-left">
          {/* STAGE 1: Photo & Bio */}
          {currentStage === 1 && (
            <div className="space-y-5 animate-fade-in">
              <div>
                <label className="block text-xs font-mono text-neutral-300 uppercase tracking-wider mb-2 font-semibold">
                  Member Photo / Avatar <span className="text-amber-400">*</span>
                </label>
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <div className="w-20 h-20 rounded-xl overflow-hidden border-2 border-amber-500/60 bg-neutral-900 shadow-md shrink-0">
                    <img 
                      src={customPhotoInput.trim() || photoUrl} 
                      alt="Avatar Preview" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/assets/images/team-lead.jpg';
                      }}
                    />
                  </div>
                  <div className="flex-1 w-full space-y-2">
                    <div className="flex gap-2">
                      {PRESET_AVATARS.map((av, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setPhotoUrl(av.src);
                            setCustomPhotoInput('');
                          }}
                          className={`text-[10px] font-mono px-2.5 py-1 rounded border transition-all ${
                            photoUrl === av.src && !customPhotoInput
                              ? 'border-amber-500 bg-amber-500/20 text-white font-bold'
                              : 'border-neutral-800 bg-neutral-900/60 text-neutral-400 hover:text-white hover:border-neutral-700'
                          }`}
                        >
                          {av.label}
                        </button>
                      ))}
                    </div>
                    <input
                      type="url"
                      placeholder="Or enter custom image URL (https://...)"
                      value={customPhotoInput}
                      onChange={(e) => setCustomPhotoInput(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-1.5 text-xs text-neutral-200 placeholder-neutral-600 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-mono text-neutral-300 uppercase tracking-wider font-semibold">
                    Member Biography <span className="text-amber-400">* (Mandatory)</span>
                  </label>
                  <span className="text-[10px] font-mono text-neutral-500">{bio.length} characters</span>
                </div>
                <textarea
                  rows={4}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Detail your engineering interest, collegiate aspirations, lab contributions, or capstone focus within Team Phoenix..."
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 text-xs text-neutral-200 placeholder-neutral-600 focus:outline-none focus:border-amber-500 font-sans leading-relaxed"
                />
                <p className="text-[11px] text-neutral-500 mt-1">
                  This summary will be permanently attached to your Member ID and displayed in institutional team rosters.
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-neutral-900/50 border border-neutral-800 text-xs text-neutral-300 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white">Permanent Account Binding</div>
                  <div className="text-[11px] text-neutral-400 mt-0.5">
                    Your institutional records are securely validated under Mepco Schlenk Engineering College student roll <span className="font-mono text-amber-300">{user.rollNo}</span>.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STAGE 2: Division Preference & Technical Interests */}
          {currentStage === 2 && (
            <div className="space-y-5 animate-fade-in">
              <div>
                <label className="block text-xs font-mono text-neutral-300 uppercase tracking-wider mb-2.5 font-semibold">
                  Engineering Division Preference <span className="text-amber-400">*</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {AVAILABLE_DIVISIONS.map((div) => {
                    const isSelected = division === div.id;
                    return (
                      <button
                        key={div.id}
                        type="button"
                        onClick={() => setDivision(div.id)}
                        className={`p-3.5 rounded-xl border text-left transition-all relative ${
                          isSelected
                            ? 'border-amber-500 bg-amber-500/10 shadow-[0_0_15px_rgba(245,158,11,0.15)] ring-1 ring-amber-500'
                            : 'border-neutral-800 bg-neutral-900/40 hover:border-neutral-700'
                        }`}
                      >
                        {isSelected && (
                          <div className="absolute top-2.5 right-2.5 w-4 h-4 rounded-full bg-amber-500 text-black flex items-center justify-center text-[10px]">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </div>
                        )}
                        <div className="font-bold text-sm text-white font-['Space_Grotesk'] mb-1">
                          {div.title}
                        </div>
                        <div className="text-[11px] text-neutral-400 line-clamp-2 leading-relaxed">
                          {div.desc}
                        </div>
                        <div className="mt-2 text-[9px] font-mono text-amber-400 uppercase tracking-wider font-semibold">
                          {div.badge}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-neutral-300 uppercase tracking-wider mb-2 font-semibold">
                  Primary Technical Interests <span className="text-amber-400">* (Select at least 1)</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {TECHNICAL_INTEREST_TAGS.map((tag) => {
                    const isSelected = selectedInterests.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => toggleInterest(tag)}
                        className={`text-xs px-3 py-1.5 rounded-lg border font-mono transition-all flex items-center gap-1.5 ${
                          isSelected
                            ? 'border-amber-500/80 bg-amber-500/20 text-amber-300 font-semibold'
                            : 'border-neutral-800 bg-neutral-900/60 text-neutral-400 hover:text-white hover:border-neutral-700'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 text-amber-400" />}
                        <span>{tag}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STAGE 3: Tools, Competitions & Experience */}
          {currentStage === 3 && (
            <div className="space-y-5 animate-fade-in">
              <div>
                <label className="block text-xs font-mono text-neutral-300 uppercase tracking-wider mb-2 font-semibold">
                  CAD / CAE &amp; Software Tools Known
                </label>
                <div className="flex flex-wrap gap-2">
                  {TOOL_OPTIONS.map((tool) => {
                    const isSelected = selectedTools.includes(tool);
                    return (
                      <button
                        key={tool}
                        type="button"
                        onClick={() => toggleTool(tool)}
                        className={`text-xs px-2.5 py-1.5 rounded-lg border font-mono transition-all flex items-center gap-1.5 ${
                          isSelected
                            ? 'border-emerald-500/80 bg-emerald-500/20 text-emerald-300 font-semibold'
                            : 'border-neutral-800 bg-neutral-900/60 text-neutral-400 hover:text-white hover:border-neutral-700'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 text-emerald-400" />}
                        <span>{tool}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-neutral-300 uppercase tracking-wider mb-2 font-semibold">
                  Collegiate Competition Interests
                </label>
                <div className="flex flex-wrap gap-2">
                  {COMPETITION_OPTIONS.map((comp) => {
                    const isSelected = selectedCompetitions.includes(comp);
                    return (
                      <button
                        key={comp}
                        type="button"
                        onClick={() => toggleCompetition(comp)}
                        className={`text-xs px-2.5 py-1.5 rounded-lg border font-mono transition-all flex items-center gap-1.5 ${
                          isSelected
                            ? 'border-sky-500/80 bg-sky-500/20 text-sky-300 font-semibold'
                            : 'border-neutral-800 bg-neutral-900/60 text-neutral-400 hover:text-white hover:border-neutral-700'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 text-sky-400" />}
                        <span>{comp}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-neutral-300 uppercase tracking-wider mb-1.5 font-semibold">
                  Previous Technical Projects or GitHub / Portfolio <span className="text-neutral-500">(Optional)</span>
                </label>
                <textarea
                  rows={2}
                  value={previousExperience}
                  onChange={(e) => setPreviousExperience(e.target.value)}
                  placeholder="e.g. Built an obstacle-avoiding AGV, worked on Formula student chassis fabrication, or link to GitHub..."
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 text-xs text-neutral-200 placeholder-neutral-600 focus:outline-none focus:border-amber-500 font-sans"
                />
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Controls */}
        <div className="px-6 py-4 border-t border-neutral-800/80 bg-neutral-900/40 flex items-center justify-between">
          {currentStage > 1 ? (
            <button
              type="button"
              onClick={handlePreviousStage}
              className="px-4 py-2 rounded-lg border border-neutral-800 bg-neutral-900 text-xs font-mono text-neutral-300 hover:text-white hover:border-neutral-700 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>PREVIOUS</span>
            </button>
          ) : (
            <div />
          )}

          {currentStage < 3 ? (
            <button
              type="button"
              onClick={handleNextStage}
              className="px-5 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-[#F26A21] text-black font-mono text-xs font-bold tracking-wider hover:brightness-110 active:scale-95 transition-all flex items-center gap-2 cursor-pointer shadow-md"
            >
              <span>SAVE &amp; CONTINUE</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinalSubmit}
              disabled={isSubmitting}
              className="px-6 py-2 rounded-lg bg-emerald-500 text-black font-mono text-xs font-bold tracking-wider hover:bg-emerald-400 active:scale-95 transition-all flex items-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(16,185,129,0.3)] disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>SAVING PROFILE...</span>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>COMPLETE &amp; ACTIVATE PROFILE</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
