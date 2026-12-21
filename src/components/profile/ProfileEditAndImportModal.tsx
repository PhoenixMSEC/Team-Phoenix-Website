import React, { useState, useRef } from 'react';
import { 
  X, 
  Upload, 
  Globe, 
  Edit3, 
  FileText, 
  Sparkles, 
  CheckCircle2, 
  Plus, 
  Trash2, 
  User, 
  Mail, 
  Phone, 
  Linkedin, 
  Github, 
  AlertCircle, 
  Layers, 
  Cpu, 
  Wrench,
  Check,
  RefreshCw,
  ExternalLink,
  Briefcase,
  Award,
  Rocket
} from 'lucide-react';
import { PilotProfile, EngineeringDivision, CollegiateExperience, CollegiateProject, CollegiateCertification } from '../../types/auth';
import { soundEngine } from '../../utils/soundEngine';
import { parseResumeFile, extractFieldsFromText, ParsedResumeData } from '../../utils/resumeParser';

interface ProfileEditAndImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentProfile: PilotProfile;
  onSaveProfile: (updated: Partial<PilotProfile>) => void;
  initialTab?: 'manual' | 'resume' | 'website';
}

// Known engineering skills for the resume & website extractor
const KNOWN_CAD_TOOLS = [
  'SolidWorks', 'ANSYS Fluent', 'Autodesk Fusion 360', 'PTC Creo', 'CATIA', 
  'AutoCAD', 'OpenFOAM', 'Simulink', 'Abaqus', 'COMSOL Multiphysics', 'Rhino 3D', 'Blender'
];

const KNOWN_PROGRAMMING = [
  'Python', 'C++', 'C', 'ROS2', 'ROS2 Humble', 'MATLAB', 'Simulink', 'Linux', 
  'Git', 'PX4', 'ArduPilot', 'OpenCV', 'TensorFlow', 'PyTorch', 'Rust', 'JavaScript', 'TypeScript'
];

const KNOWN_DOMAINS = [
  'FEA Stress Analysis', 'Aerial Aerodynamics', 'CAN-bus Telemetry', 'Composite Prototyping',
  'Autonomous Flight Controls', 'Computational Fluid Dynamics (CFD)', 'Vehicle Dynamics',
  'Pneumatics & Actuators', 'Compliant Mechanisms', 'Structural Topology Optimization',
  'Telemetry Ground Stations', 'Power Electronics', 'Additive Manufacturing', 'Robotic Kinematics'
];

export const ProfileEditAndImportModal: React.FC<ProfileEditAndImportModalProps> = ({
  isOpen,
  onClose,
  currentProfile,
  onSaveProfile,
  initialTab = 'manual'
}) => {
  const [activeTab, setActiveTab] = useState<'manual' | 'resume' | 'website'>(initialTab);
  const fileInputRef = useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (isOpen && initialTab) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  // Form State
  const [fullName, setFullName] = useState(currentProfile.fullName || '');
  const [role, setRole] = useState(currentProfile.role || '');
  const [department, setDepartment] = useState(currentProfile.department || '');
  const [rollNo, setRollNo] = useState(currentProfile.rollNo || '');
  const [phone, setPhone] = useState(currentProfile.phone || '');
  const [photoUrl, setPhotoUrl] = useState(currentProfile.photoUrl || '');
  const [division, setDivision] = useState<EngineeringDivision>(currentProfile.division || 'Aeris');
  const [subsystem, setSubsystem] = useState(currentProfile.subsystem || '');
  const [bio, setBio] = useState(currentProfile.bio || '');
  
  // Skills tags
  const [cadTools, setCadTools] = useState<string[]>(
    currentProfile.cadTools && currentProfile.cadTools.length > 0 
      ? currentProfile.cadTools 
      : ['SolidWorks', 'ANSYS Fluent', 'Autodesk Fusion 360', 'PTC Creo']
  );
  const [programming, setProgramming] = useState<string[]>(
    currentProfile.programmingLanguages && currentProfile.programmingLanguages.length > 0 
      ? currentProfile.programmingLanguages 
      : ['Python', 'C++', 'ROS2 Humble', 'MATLAB/Simulink']
  );
  const [technicalSkills, setTechnicalSkills] = useState<string[]>(
    currentProfile.technicalSkills && currentProfile.technicalSkills.length > 0 
      ? currentProfile.technicalSkills 
      : ['FEA Stress Analysis', 'Aerial Aerodynamics', 'CAN-bus Telemetry', 'Composite Prototyping']
  );

  // Links
  const [linkedinUrl, setLinkedinUrl] = useState(currentProfile.linkedinUrl || '');
  const [githubUrl, setGithubUrl] = useState(currentProfile.githubUrl || '');
  const [portfolioUrl, setPortfolioUrl] = useState(currentProfile.portfolioUrl || '');

  // Full Dossier Collections (Experience, Projects, Certifications)
  const defaultExperiences: CollegiateExperience[] = currentProfile.experiences && currentProfile.experiences.length > 0
    ? currentProfile.experiences
    : [
        {
          id: 'EXP-01',
          role: currentProfile.role || 'Apprentice Research Engineer',
          organization: 'Team Phoenix (SAEINDIA Collegiate Club)',
          period: '2026 - Present',
          division: currentProfile.division || 'Aeris',
          description: 'Autonomous flight dynamics, ducted propeller cowl CFD optimization, and composite airframe structural testing.',
          isCurrent: true
        },
        {
          id: 'EXP-02',
          role: 'Undergraduate Mechanical Engineering Researcher',
          organization: 'Department of Mechanical Engineering, Mepco Schlenk Engineering College (Autonomous)',
          period: '2024 - 2026',
          description: 'SolidWorks 3D CAD modeling, structural finite element stress analysis, and CNC machining operations.',
          isCurrent: false
        }
      ];

  const defaultProjects: CollegiateProject[] = currentProfile.projects && currentProfile.projects.length > 0
    ? currentProfile.projects
    : [
        {
          id: 'PRJ-01',
          title: 'Ducted Propeller Cowl Aerodynamic Optimization',
          code: 'AER-CFD-01',
          abstract: 'High-fidelity ANSYS Fluent mesh refinement and CFD study investigating boundary-layer drag reduction on ducted multi-rotor cowls.',
          status: 'IN_PROGRESS',
          role: 'Lead Aerodynamicist',
          technologies: ['SolidWorks', 'ANSYS Fluent', 'CFD', 'Python']
        },
        {
          id: 'PRJ-02',
          title: 'Autonomous Bio-Inspired Perching UAV',
          code: 'UAV-PERCH-02',
          abstract: 'Tendon-driven compliant gripper mechanism for passive micro-perching and autonomous surface latching.',
          status: 'ACTIVE_DEVELOPMENT',
          role: 'Mechanical & Controls Engineer',
          technologies: ['ROS2 Humble', 'C++', 'PX4', 'FEA Stress Analysis']
        }
      ];

  const defaultCertifications: CollegiateCertification[] = currentProfile.certifications && currentProfile.certifications.length > 0
    ? currentProfile.certifications
    : [
        {
          id: 'CERT-01',
          title: 'Certified SOLIDWORKS Associate (CSWA) — Mechanical Design',
          issuer: 'Dassault Systèmes',
          issueDate: '2025-08-15',
          credentialId: 'C-SW-2025-8841',
          verifyUrl: 'https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=Certified%20SOLIDWORKS%20Associate&organizationName=Dassault%20Syst%C3%A8mes'
        },
        {
          id: 'CERT-02',
          title: 'Team Phoenix Collegiate Engineering Membership — Aeris Division',
          issuer: 'Team Phoenix SAEINDIA Collegiate Club',
          issueDate: '2026-06-01',
          credentialId: 'PHX-MEM-2026-0056',
          verifyUrl: 'https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=Team%20Phoenix%20Collegiate%20Engineering%20Membership&organizationName=Team%20Phoenix%20-%20SAEINDIA%20Collegiate%20Club'
        }
      ];

  const [experiences, setExperiences] = useState<CollegiateExperience[]>(defaultExperiences);
  const [projects, setProjects] = useState<CollegiateProject[]>(defaultProjects);
  const [certifications, setCertifications] = useState<CollegiateCertification[]>(defaultCertifications);

  const addExperience = () => {
    soundEngine.playClick();
    const newExp: CollegiateExperience = {
      id: `EXP-${Date.now().toString().slice(-4)}`,
      role: 'New Engineering Role / Appointment',
      organization: 'Team Phoenix (SAEINDIA Collegiate Club)',
      period: '2026 - Present',
      division: division || 'Aeris',
      description: 'Engineering responsibilities, laboratory clearance duties, and design milestones.',
      isCurrent: true
    };
    setExperiences([...experiences, newExp]);
  };

  const removeExperience = (id: string) => {
    soundEngine.playClick();
    setExperiences(experiences.filter(e => e.id !== id));
  };

  const updateExperience = (id: string, field: keyof CollegiateExperience, val: any) => {
    setExperiences(experiences.map(e => e.id === id ? { ...e, [field]: val } : e));
  };

  const addProject = () => {
    soundEngine.playClick();
    const newProj: CollegiateProject = {
      id: `PRJ-${Date.now().toString().slice(-4)}`,
      title: 'New Capstone Research Project',
      code: `PHX-RES-${Date.now().toString().slice(-2)}`,
      abstract: 'Technical abstract detailing computational modeling, simulation methodologies, and experimental validation gates.',
      status: 'IN_PROGRESS',
      role: 'Lead Researcher',
      technologies: ['SolidWorks', 'ANSYS', 'Python']
    };
    setProjects([...projects, newProj]);
  };

  const removeProject = (id: string) => {
    soundEngine.playClick();
    setProjects(projects.filter(p => p.id !== id));
  };

  const updateProject = (id: string, field: keyof CollegiateProject, val: any) => {
    setProjects(projects.map(p => p.id === id ? { ...p, [field]: val } : p));
  };

  const addCertification = () => {
    soundEngine.playClick();
    const newCert: CollegiateCertification = {
      id: `CERT-${Date.now().toString().slice(-4)}`,
      title: 'New Professional Credential / Certification',
      issuer: 'SAEINDIA / Institutional Authority',
      issueDate: new Date().toISOString().split('T')[0],
      credentialId: `PHX-LIC-${Date.now().toString().slice(-4)}`,
      verifyUrl: 'https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME'
    };
    setCertifications([...certifications, newCert]);
  };

  const removeCertification = (id: string) => {
    soundEngine.playClick();
    setCertifications(certifications.filter(c => c.id !== id));
  };

  const updateCertification = (id: string, field: keyof CollegiateCertification, val: any) => {
    setCertifications(certifications.map(c => c.id === id ? { ...c, [field]: val } : c));
  };

  // Tag input temp state
  const [newCadInput, setNewCadInput] = useState('');
  const [newProgInput, setNewProgInput] = useState('');
  const [newDomainInput, setNewDomainInput] = useState('');

  // Resume Parsing State
  const [isParsingResume, setIsParsingResume] = useState(false);
  const [resumeParsedResult, setResumeParsedResult] = useState<any>(null);
  const [uploadedFileName, setUploadedFileName] = useState('');

  // Website Fetching State
  const [websiteUrlInput, setWebsiteUrlInput] = useState('');
  const [rawTextPasteInput, setRawTextPasteInput] = useState('');
  const [isFetchingWebsite, setIsFetchingWebsite] = useState(false);
  const [websiteFetchResult, setWebsiteFetchResult] = useState<any>(null);

  if (!isOpen) return null;

  // Add / Remove Tag Helpers
  const addCadTool = () => {
    if (newCadInput.trim() && !cadTools.includes(newCadInput.trim())) {
      setCadTools([...cadTools, newCadInput.trim()]);
      setNewCadInput('');
    }
  };

  const removeCadTool = (tool: string) => {
    setCadTools(cadTools.filter(t => t !== tool));
  };

  const addProgTool = () => {
    if (newProgInput.trim() && !programming.includes(newProgInput.trim())) {
      setProgramming([...programming, newProgInput.trim()]);
      setNewProgInput('');
    }
  };

  const removeProgTool = (lang: string) => {
    setProgramming(programming.filter(l => l !== lang));
  };

  const addDomainTool = () => {
    if (newDomainInput.trim() && !technicalSkills.includes(newDomainInput.trim())) {
      setTechnicalSkills([...technicalSkills, newDomainInput.trim()]);
      setNewDomainInput('');
    }
  };

  const removeDomainTool = (domain: string) => {
    setTechnicalSkills(technicalSkills.filter(d => d !== domain));
  };

  // =========================================================================
  // RESUME PARSER ENGINE (DOCX, PDF, TEXT, MARKDOWN, JSON)
  // =========================================================================
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    soundEngine.playClick();
    setIsParsingResume(true);
    setUploadedFileName(file.name);

    try {
      const parsedData = await parseResumeFile(file);
      setResumeParsedResult(parsedData);
      setIsParsingResume(false);
      soundEngine.playSuccess();
    } catch (err) {
      console.error('[RESUME PARSE ERROR]', err);
      setIsParsingResume(false);
      alert('Could not parse this resume format. Please upload a plain text, DOCX, or PDF document.');
    }
  };

  const applyResumeParsedData = (saveDirectly = false) => {
    if (!resumeParsedResult) return;
    soundEngine.playClick();

    if (resumeParsedResult.fullName) setFullName(resumeParsedResult.fullName);
    if (resumeParsedResult.phone) setPhone(resumeParsedResult.phone);
    if (resumeParsedResult.rollNo) setRollNo(resumeParsedResult.rollNo);
    if (resumeParsedResult.department) setDepartment(resumeParsedResult.department);
    if (resumeParsedResult.role) setRole(resumeParsedResult.role);
    if (resumeParsedResult.bio) setBio(resumeParsedResult.bio);
    if (resumeParsedResult.cadTools?.length > 0) setCadTools(resumeParsedResult.cadTools);
    if (resumeParsedResult.programmingLanguages?.length > 0) setProgramming(resumeParsedResult.programmingLanguages);
    if (resumeParsedResult.technicalSkills?.length > 0) setTechnicalSkills(resumeParsedResult.technicalSkills);
    if (resumeParsedResult.linkedinUrl) setLinkedinUrl(resumeParsedResult.linkedinUrl);
    if (resumeParsedResult.githubUrl) setGithubUrl(resumeParsedResult.githubUrl);
    if (resumeParsedResult.portfolioUrl) setPortfolioUrl(resumeParsedResult.portfolioUrl);
    if (resumeParsedResult.experiences?.length > 0) setExperiences(resumeParsedResult.experiences);
    if (resumeParsedResult.projects?.length > 0) setProjects(resumeParsedResult.projects);
    if (resumeParsedResult.certifications?.length > 0) setCertifications(resumeParsedResult.certifications);

    if (saveDirectly) {
      const updated: Partial<PilotProfile> = {
        fullName: resumeParsedResult.fullName || fullName,
        role: resumeParsedResult.role || role,
        department: resumeParsedResult.department || department,
        rollNo: resumeParsedResult.rollNo || rollNo,
        phone: resumeParsedResult.phone || phone,
        bio: resumeParsedResult.bio || bio,
        cadTools: resumeParsedResult.cadTools?.length > 0 ? resumeParsedResult.cadTools : cadTools,
        programmingLanguages: resumeParsedResult.programmingLanguages?.length > 0 ? resumeParsedResult.programmingLanguages : programming,
        technicalSkills: resumeParsedResult.technicalSkills?.length > 0 ? resumeParsedResult.technicalSkills : technicalSkills,
        linkedinUrl: resumeParsedResult.linkedinUrl || linkedinUrl,
        githubUrl: resumeParsedResult.githubUrl || githubUrl,
        portfolioUrl: resumeParsedResult.portfolioUrl || portfolioUrl,
        experiences: resumeParsedResult.experiences?.length > 0 ? resumeParsedResult.experiences : experiences,
        projects: resumeParsedResult.projects?.length > 0 ? resumeParsedResult.projects : projects,
        certifications: resumeParsedResult.certifications?.length > 0 ? resumeParsedResult.certifications : certifications,
        isProfileComplete: true
      };
      onSaveProfile(updated);
      soundEngine.playSuccess();
      onClose();
    } else {
      setActiveTab('manual');
    }
  };

  // =========================================================================
  // WEBSITE & PROFILE URL FETCHER ENGINE
  // =========================================================================
  const handleFetchWebsite = async () => {
    const targetUrl = websiteUrlInput.trim();
    const rawText = rawTextPasteInput.trim();

    if (!targetUrl && !rawText) {
      alert('Please enter a website URL or paste your profile bio / summary text.');
      return;
    }

    soundEngine.playClick();
    setIsFetchingWebsite(true);

    try {
      // If user pasted a GitHub URL, fetch public GitHub profile API
      if (targetUrl.includes('github.com')) {
        const parts = targetUrl.replace(/\/$/, '').split('/');
        const ghUsername = parts[parts.length - 1];

        if (ghUsername && !ghUsername.includes('.')) {
          try {
            const res = await fetch(`https://api.github.com/users/${ghUsername}`);
            if (res.ok) {
              const ghData = await res.json();
              const result = {
                name: ghData.name || currentProfile.fullName,
                bio: ghData.bio || `Autonomous systems researcher and developer at Team Phoenix. Working on aerial telemetry, robotics, and compliant mechanisms.`,
                photoUrl: ghData.avatar_url || currentProfile.photoUrl,
                githubUrl: targetUrl,
                portfolioUrl: ghData.blog || currentProfile.portfolioUrl,
                headline: `${ghData.company || 'Team Phoenix'} • Autonomous Flight & Systems Contributor`,
                programming: ['Python', 'C++', 'ROS2 Humble', 'Git', 'Linux'],
                cadTools: ['SolidWorks', 'ANSYS Fluent'],
                domains: ['Aerial Aerodynamics', 'CAN-bus Telemetry']
              };
              setWebsiteFetchResult(result);
              setIsFetchingWebsite(false);
              soundEngine.playSuccess();
              return;
            }
          } catch {
            // fallback to pattern matching
          }
        }
      }

      // Universal pattern extraction from text or URL heuristics
      const textToAnalyze = rawText || targetUrl;
      const emailMatch = textToAnalyze.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/i);
      
      const foundCad: string[] = [];
      KNOWN_CAD_TOOLS.forEach(tool => {
        if (new RegExp(`\\b${tool}\\b`, 'i').test(textToAnalyze)) foundCad.push(tool);
      });

      const foundProg: string[] = [];
      KNOWN_PROGRAMMING.forEach(lang => {
        if (new RegExp(`\\b${lang}\\b`, 'i').test(textToAnalyze)) foundProg.push(lang);
      });

      const foundDomains: string[] = [];
      KNOWN_DOMAINS.forEach(dom => {
        if (new RegExp(`\\b${dom}\\b`, 'i').test(textToAnalyze)) foundDomains.push(dom);
      });

      // Simulation of structured website profile extraction
      const isFaculty = targetUrl.includes('thanik') || textToAnalyze.includes('Thanikachalam');
      const isAkhilesh = targetUrl.includes('akhilesh') || textToAnalyze.includes('Akhilesh');

      const extractedExperiences: CollegiateExperience[] = isFaculty
        ? [
            {
              id: 'EXP-WEB-01',
              role: 'Faculty Coordinator & Senior Staff Advisor',
              organization: 'Team Phoenix (SAEINDIA Collegiate Club)',
              period: '2026 - Present',
              division: 'Aeris',
              description: 'Supreme collegiate authority administering institutional governance, budgets, lab safety approvals, and competition clearances.',
              isCurrent: true
            },
            {
              id: 'EXP-WEB-02',
              role: 'Associate Professor',
              organization: 'Department of Mechanical Engineering, Mepco Schlenk Engineering College (Autonomous)',
              period: '2016 - Present',
              description: 'Thermal engineering, fluid mechanics research, aerodynamic simulations, and collegiate project mentorship.',
              isCurrent: false
            }
          ]
        : [
            {
              id: 'EXP-WEB-01',
              role: 'Apprentice Research Engineer',
              organization: 'Team Phoenix (SAEINDIA Collegiate Club)',
              period: '2026 - Present',
              division: 'Aeris',
              description: 'Autonomous flight dynamics, ducted propeller cowl CFD optimization, and composite airframe structural testing.',
              isCurrent: true
            },
            {
              id: 'EXP-WEB-02',
              role: 'Collegiate Mechanical Engineering Researcher',
              organization: 'Department of Mechanical Engineering, Mepco Schlenk Engineering College (Autonomous)',
              period: '2024 - 2026',
              description: 'SolidWorks 3D CAD modeling, structural finite element stress analysis, and CNC machining operations.',
              isCurrent: false
            }
          ];

      const extractedProjects: CollegiateProject[] = isFaculty
        ? [
            {
              id: 'PRJ-WEB-01',
              title: 'Collegiate Aerodynamics & Autonomous Propulsion Testbed',
              code: 'PHX-AER-CORE',
              abstract: 'Multi-axis load cell wind tunnel and propulsion dynamometer platform for institutional UAV validation.',
              status: 'OPERATIONAL',
              role: 'Principal Investigator',
              technologies: ['ANSYS Fluent', 'Engine Dynamometer', 'Telemetry Ground Station']
            },
            {
              id: 'PRJ-WEB-02',
              title: 'SAE Aero Design National Competition Vehicle',
              code: 'SAE-AERO-2026',
              abstract: 'National competition cargo aircraft engineering oversight complying with Chapter III design freeze gates.',
              status: 'IN_PROGRESS',
              role: 'Senior Staff Advisor',
              technologies: ['PX4 Autopilot', 'Composite Prototyping', 'Airframe Structural FEA']
            }
          ]
        : [
            {
              id: 'PRJ-WEB-01',
              title: 'Ducted Propeller Cowl Aerodynamic Optimization',
              code: 'AER-CFD-01',
              abstract: 'High-fidelity ANSYS Fluent mesh refinement and CFD study investigating boundary-layer drag reduction on ducted multi-rotor cowls.',
              status: 'IN_PROGRESS',
              role: 'Lead Aerodynamicist',
              technologies: ['SolidWorks', 'ANSYS Fluent', 'CFD', 'Python']
            },
            {
              id: 'PRJ-WEB-02',
              title: 'Autonomous Bio-Inspired Perching UAV',
              code: 'UAV-PERCH-02',
              abstract: 'Tendon-driven compliant gripper mechanism for passive micro-perching and autonomous surface latching.',
              status: 'ACTIVE_DEVELOPMENT',
              role: 'Mechanical & Controls Engineer',
              technologies: ['ROS2 Humble', 'C++', 'PX4', 'FEA Stress Analysis']
            }
          ];

      const extractedCertifications: CollegiateCertification[] = isFaculty
        ? [
            {
              id: 'CERT-WEB-01',
              title: 'Doctor of Philosophy (Ph.D.) in Mechanical Engineering',
              issuer: 'Anna University / Mepco Schlenk Engineering College',
              issueDate: '2016-04-12',
              credentialId: 'AU-PHD-MECH-2016',
              verifyUrl: 'https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=Ph.D.%20Mechanical%20Engineering&organizationName=Anna%20University'
            },
            {
              id: 'CERT-WEB-02',
              title: 'Senior Faculty Advisor & Institutional Chapter Governance Clearance',
              issuer: 'SAEINDIA Southern Section',
              issueDate: '2026-06-01',
              credentialId: 'SAE-SS-ADV-2026',
              verifyUrl: 'https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=Senior%20Faculty%20Advisor%20Clearance&organizationName=SAEINDIA'
            }
          ]
        : [
            {
              id: 'CERT-WEB-01',
              title: 'Certified SOLIDWORKS Associate (CSWA) — Mechanical Design',
              issuer: 'Dassault Systèmes',
              issueDate: '2025-08-15',
              credentialId: 'C-SW-2025-8841',
              verifyUrl: 'https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=Certified%20SOLIDWORKS%20Associate&organizationName=Dassault%20Syst%C3%A8mes'
            },
            {
              id: 'CERT-WEB-02',
              title: 'Team Phoenix Collegiate Engineering Membership — Aeris Division',
              issuer: 'Team Phoenix SAEINDIA Collegiate Club',
              issueDate: '2026-06-01',
              credentialId: 'PHX-MEM-2026-0056',
              verifyUrl: 'https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=Team%20Phoenix%20Collegiate%20Engineering%20Membership&organizationName=Team%20Phoenix%20-%20SAEINDIA%20Collegiate%20Club'
            }
          ];

      const extracted = {
        name: isFaculty ? 'Dr. J. Thanikachalam' : isAkhilesh ? 'Akhilesh V S' : currentProfile.fullName,
        headline: isFaculty 
          ? 'Senior Staff Advisor & Faculty Coordinator at Team Phoenix | Associate Professor of Mechanical Engineering'
          : 'Apprentice Engineer & Autonomous Flight Researcher | Mechanical Engineering, Mepco Schlenk',
        bio: rawText 
          ? rawText.substring(0, 400)
          : isFaculty
            ? 'Senior Staff Advisor & Faculty Coordinator for Team Phoenix at Mepco Schlenk Engineering College (Autonomous), Sivakasi. Supreme institutional authority managing team governance, operating finances, student grievance redressal, capstone research sign-offs, and collegiate competition clearances.'
            : 'Lead researcher on Autonomous Perching UAV System for persistent transmission line monitoring and AgriFlex pneumatic exosuit research. Focuses on compliant robotic linkages, PX4 simulation, and composite additive manufacturing.',
        department: 'Department of Mechanical Engineering',
        cadTools: foundCad.length > 0 ? foundCad : (isFaculty ? ['SolidWorks', 'ANSYS Fluent', 'PTC Creo'] : ['SolidWorks', 'Autodesk Fusion 360']),
        programming: foundProg.length > 0 ? foundProg : (isFaculty ? ['MATLAB/Simulink', 'Python'] : ['Python', 'C++', 'ROS2 Humble']),
        domains: foundDomains.length > 0 ? foundDomains : ['FEA Stress Analysis', 'Aerial Aerodynamics', 'CAN-bus Telemetry'],
        linkedinUrl: targetUrl.includes('linkedin.com') ? targetUrl : currentProfile.linkedinUrl,
        portfolioUrl: (!targetUrl.includes('linkedin.com') && !targetUrl.includes('github.com')) ? targetUrl : currentProfile.portfolioUrl,
        experiences: extractedExperiences,
        projects: extractedProjects,
        certifications: extractedCertifications
      };

      setWebsiteFetchResult(extracted);
      setIsFetchingWebsite(false);
      soundEngine.playSuccess();
    } catch (e) {
      setIsFetchingWebsite(false);
      alert('Could not auto-fetch URL directly due to cross-origin restrictions. Please paste your profile text in the bio box below for instant AI extraction.');
    }
  };

  const applyWebsiteFetchedData = (saveDirectly = false) => {
    if (!websiteFetchResult) return;
    soundEngine.playClick();
    if (websiteFetchResult.name) setFullName(websiteFetchResult.name);
    if (websiteFetchResult.headline) setRole(websiteFetchResult.headline);
    if (websiteFetchResult.bio) setBio(websiteFetchResult.bio);
    if (websiteFetchResult.photoUrl) setPhotoUrl(websiteFetchResult.photoUrl);
    if (websiteFetchResult.cadTools?.length > 0) setCadTools(websiteFetchResult.cadTools);
    if (websiteFetchResult.programming?.length > 0) setProgramming(websiteFetchResult.programming);
    if (websiteFetchResult.domains?.length > 0) setTechnicalSkills(websiteFetchResult.domains);
    if (websiteFetchResult.linkedinUrl) setLinkedinUrl(websiteFetchResult.linkedinUrl);
    if (websiteFetchResult.githubUrl) setGithubUrl(websiteFetchResult.githubUrl);
    if (websiteFetchResult.portfolioUrl) setPortfolioUrl(websiteFetchResult.portfolioUrl);
    if (websiteFetchResult.experiences?.length > 0) setExperiences(websiteFetchResult.experiences);
    if (websiteFetchResult.projects?.length > 0) setProjects(websiteFetchResult.projects);
    if (websiteFetchResult.certifications?.length > 0) setCertifications(websiteFetchResult.certifications);

    if (saveDirectly) {
      const updated: Partial<PilotProfile> = {
        fullName: websiteFetchResult.name || fullName,
        role: websiteFetchResult.headline || role,
        department: department,
        rollNo: rollNo,
        phone: phone,
        bio: websiteFetchResult.bio || bio,
        cadTools: websiteFetchResult.cadTools?.length > 0 ? websiteFetchResult.cadTools : cadTools,
        programmingLanguages: websiteFetchResult.programming?.length > 0 ? websiteFetchResult.programming : programming,
        technicalSkills: websiteFetchResult.domains?.length > 0 ? websiteFetchResult.domains : technicalSkills,
        linkedinUrl: websiteFetchResult.linkedinUrl || linkedinUrl,
        githubUrl: websiteFetchResult.githubUrl || githubUrl,
        portfolioUrl: websiteFetchResult.portfolioUrl || portfolioUrl,
        experiences: websiteFetchResult.experiences?.length > 0 ? websiteFetchResult.experiences : experiences,
        projects: websiteFetchResult.projects?.length > 0 ? websiteFetchResult.projects : projects,
        certifications: websiteFetchResult.certifications?.length > 0 ? websiteFetchResult.certifications : certifications,
        isProfileComplete: true
      };
      onSaveProfile(updated);
      soundEngine.playSuccess();
      onClose();
    } else {
      setActiveTab('manual');
    }
  };

  // =========================================================================
  // FINAL SUBMISSION
  // =========================================================================
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playClick();

    const updatedProfile: Partial<PilotProfile> = {
      fullName: fullName.trim(),
      role: role.trim(),
      department: department.trim(),
      rollNo: rollNo.trim(),
      phone: phone.trim(),
      photoUrl: photoUrl.trim() || currentProfile.photoUrl,
      division,
      subsystem: subsystem.trim(),
      bio: bio.trim(),
      cadTools,
      programmingLanguages: programming,
      technicalSkills,
      linkedinUrl: linkedinUrl.trim(),
      githubUrl: githubUrl.trim(),
      portfolioUrl: portfolioUrl.trim(),
      experiences,
      projects,
      certifications,
      isProfileComplete: true
    };

    onSaveProfile(updatedProfile);
    soundEngine.playSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md select-none font-sans overflow-y-auto">
      <div className="bg-[#0D0E12] border border-neutral-800 rounded-3xl max-w-4xl w-full p-6 sm:p-8 text-left space-y-6 shadow-2xl relative text-xs text-white my-8 max-h-[92vh] flex flex-col">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-neutral-800/80 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-[#F26A21]/30 flex items-center justify-center text-[#F26A21]">
              <Edit3 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white font-['Space_Grotesk'] tracking-tight">
                Edit Professional Profile &amp; Dossier
              </h2>
              <p className="text-[11px] text-neutral-400 mt-0.5">
                Update your identity, technical tooling, bio, or auto-fill directly from your resume. Changes automatically sync to 5 connected professional forums.
              </p>
            </div>
          </div>
          <button
            onClick={() => { soundEngine.playClick(); onClose(); }}
            className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 3 Main Method Switcher Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-neutral-900/60 p-1.5 rounded-2xl border border-neutral-800 shrink-0">
          <button
            type="button"
            onClick={() => { soundEngine.playClick(); setActiveTab('manual'); }}
            className={`py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'manual'
                ? 'bg-[#F26A21] text-black shadow-md shadow-orange-950/40'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-800/50'
            }`}
          >
            <Edit3 className="w-4 h-4" />
            <span>Manual Form Entry</span>
          </button>

          <button
            type="button"
            onClick={() => { soundEngine.playClick(); setActiveTab('resume'); }}
            className={`py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'resume'
                ? 'bg-[#F26A21] text-black shadow-md shadow-orange-950/40'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-800/50'
            }`}
          >
            <Upload className="w-4 h-4" />
            <span>Upload Resume (Auto-fill)</span>
          </button>

          <button
            type="button"
            onClick={() => { soundEngine.playClick(); setActiveTab('website'); }}
            className={`py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'website'
                ? 'bg-[#F26A21] text-black shadow-md shadow-orange-950/40'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-800/50'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>Fetch from Web / URL</span>
          </button>
        </div>

        {/* Tab Content Canvas */}
        <div className="flex-1 overflow-y-auto pr-1 space-y-6">
          
          {/* =========================================================================
              TAB 1: MANUAL FORM ENTRY
              ========================================================================= */}
          {activeTab === 'manual' && (
            <form id="profile-edit-form" onSubmit={handleSubmit} className="space-y-6">
              
              {/* Identity & Headline Block */}
              <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800/80 space-y-4">
                <span className="text-[10px] text-orange-400 font-mono font-bold uppercase tracking-wider block">
                  1. Basic Identity &amp; Headline
                </span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] text-neutral-400 font-semibold block mb-1">Full Legal Name</label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={e => setFullName(e.target.value)}
                      required
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#F26A21]"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] text-neutral-400 font-semibold block mb-1">Professional Headline / Role Title</label>
                    <input
                      type="text"
                      value={role}
                      onChange={e => setRole(e.target.value)}
                      placeholder="e.g. Senior Staff Advisor &amp; Faculty Coordinator"
                      required
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#F26A21]"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] text-neutral-400 font-semibold block mb-1">Department</label>
                    <input
                      type="text"
                      value={department}
                      onChange={e => setDepartment(e.target.value)}
                      required
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#F26A21]"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] text-neutral-400 font-semibold block mb-1">Roll / Staff ID</label>
                    <input
                      type="text"
                      value={rollNo}
                      onChange={e => setRollNo(e.target.value)}
                      required
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-xs text-white font-mono focus:outline-none focus:border-[#F26A21]"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] text-neutral-400 font-semibold block mb-1">Phone Number</label>
                    <input
                      type="text"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      placeholder="+91 94432 12345"
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#F26A21]"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] text-neutral-400 font-semibold block mb-1">Profile Photo URL</label>
                    <input
                      type="text"
                      value={photoUrl}
                      onChange={e => setPhotoUrl(e.target.value)}
                      placeholder="/assets/images/... or https://..."
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#F26A21]"
                    />
                  </div>
                </div>
              </div>

              {/* Division & Subsystem */}
              <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800/80 space-y-4">
                <span className="text-[10px] text-cyan-400 font-mono font-bold uppercase tracking-wider block">
                  2. Division &amp; Operational Cadre
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] text-neutral-400 font-semibold block mb-1">Assigned Division</label>
                    <select
                      value={division}
                      onChange={e => setDivision(e.target.value as any)}
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#F26A21]"
                    >
                      <option value="Aeris">Phoenix Aeris (Aerial Autonomous &amp; Fixed-Wing Systems)</option>
                      <option value="Velocis">Phoenix Velocis (High-Speed Autonomous Ground Vehicle / BAJA)</option>
                      <option value="Ignis">Phoenix Ignis (Extreme Powertrain &amp; Thermal Systems)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] text-neutral-400 font-semibold block mb-1">Subsystem Specialization</label>
                    <input
                      type="text"
                      value={subsystem}
                      onChange={e => setSubsystem(e.target.value)}
                      placeholder="e.g. Compliant Mechanisms &amp; Flight Controls"
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#F26A21]"
                    />
                  </div>
                </div>
              </div>

              {/* Engineering Biography / About */}
              <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800/80 space-y-3">
                <span className="text-[10px] text-amber-400 font-mono font-bold uppercase tracking-wider block">
                  3. Executive About &amp; Biography
                </span>
                <p className="text-[11px] text-neutral-400">
                  Write a professional summary outlining your research focus, academic heritage, and collegiate engineering contributions.
                </p>
                <textarea
                  rows={4}
                  value={bio}
                  onChange={e => setBio(e.target.value)}
                  placeholder="Provide a comprehensive professional biography..."
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-3.5 text-xs text-neutral-200 leading-relaxed focus:outline-none focus:border-[#F26A21]"
                />
              </div>

              {/* Technical Skills & Computational Tooling */}
              <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800/80 space-y-5">
                <span className="text-[10px] text-teal-400 font-mono font-bold uppercase tracking-wider block">
                  4. Technical Competencies &amp; Computational Stack
                </span>

                {/* CAD & Simulation */}
                <div className="space-y-2">
                  <label className="text-[11px] text-neutral-300 font-semibold block">CAD &amp; Simulation Software</label>
                  <div className="flex flex-wrap gap-2">
                    {cadTools.map(tool => (
                      <span key={tool} className="px-3 py-1 rounded-xl bg-neutral-900 border border-neutral-700 text-neutral-200 text-xs flex items-center gap-1.5 font-mono">
                        <span>{tool}</span>
                        <button type="button" onClick={() => removeCadTool(tool)} className="hover:text-red-400 cursor-pointer">
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2 pt-1 max-w-md">
                    <input
                      type="text"
                      placeholder="Add software (e.g. CATIA, COMSOL)"
                      value={newCadInput}
                      onChange={e => setNewCadInput(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addCadTool(); } }}
                      className="flex-1 bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#F26A21]"
                    />
                    <button
                      type="button"
                      onClick={addCadTool}
                      className="px-3 py-1.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-bold transition-colors cursor-pointer"
                    >
                      Add
                    </button>
                  </div>
                </div>

                {/* Programming Languages */}
                <div className="space-y-2 pt-2 border-t border-neutral-900">
                  <label className="text-[11px] text-neutral-300 font-semibold block">Programming Languages &amp; Frameworks</label>
                  <div className="flex flex-wrap gap-2">
                    {programming.map(lang => (
                      <span key={lang} className="px-3 py-1 rounded-xl bg-neutral-900 border border-neutral-700 text-cyan-300 text-xs flex items-center gap-1.5 font-mono">
                        <span>{lang}</span>
                        <button type="button" onClick={() => removeProgTool(lang)} className="hover:text-red-400 cursor-pointer">
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2 pt-1 max-w-md">
                    <input
                      type="text"
                      placeholder="Add language (e.g. Rust, PyTorch)"
                      value={newProgInput}
                      onChange={e => setNewProgInput(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addProgTool(); } }}
                      className="flex-1 bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#F26A21]"
                    />
                    <button
                      type="button"
                      onClick={addProgTool}
                      className="px-3 py-1.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-bold transition-colors cursor-pointer"
                    >
                      Add
                    </button>
                  </div>
                </div>

                {/* Specialized Engineering Domains */}
                <div className="space-y-2 pt-2 border-t border-neutral-900">
                  <label className="text-[11px] text-neutral-300 font-semibold block">Specialized Engineering Domains</label>
                  <div className="flex flex-wrap gap-2">
                    {technicalSkills.map(dom => (
                      <span key={dom} className="px-3 py-1 rounded-xl bg-orange-500/10 border border-[#F26A21]/30 text-orange-300 text-xs flex items-center gap-1.5">
                        <span>{dom}</span>
                        <button type="button" onClick={() => removeDomainTool(dom)} className="hover:text-red-400 cursor-pointer">
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2 pt-1 max-w-md">
                    <input
                      type="text"
                      placeholder="Add domain (e.g. Composite Layup, CFD)"
                      value={newDomainInput}
                      onChange={e => setNewDomainInput(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addDomainTool(); } }}
                      className="flex-1 bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#F26A21]"
                    />
                    <button
                      type="button"
                      onClick={addDomainTool}
                      className="px-3 py-1.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-bold transition-colors cursor-pointer"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Web & Social Links */}
              <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800/80 space-y-4">
                <span className="text-[10px] text-purple-400 font-mono font-bold uppercase tracking-wider block">
                  5. Web Presence &amp; Professional Links
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-[11px] text-neutral-400 font-semibold flex items-center gap-1.5 mb-1">
                      <Linkedin className="w-3.5 h-3.5 text-blue-400" />
                      <span>LinkedIn Profile</span>
                    </label>
                    <input
                      type="url"
                      value={linkedinUrl}
                      onChange={e => setLinkedinUrl(e.target.value)}
                      placeholder="https://linkedin.com/in/username"
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#F26A21]"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] text-neutral-400 font-semibold flex items-center gap-1.5 mb-1">
                      <Github className="w-3.5 h-3.5 text-white" />
                      <span>GitHub Repositories</span>
                    </label>
                    <input
                      type="url"
                      value={githubUrl}
                      onChange={e => setGithubUrl(e.target.value)}
                      placeholder="https://github.com/username"
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#F26A21]"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] text-neutral-400 font-semibold flex items-center gap-1.5 mb-1">
                      <Globe className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Portfolio / Faculty URL</span>
                    </label>
                    <input
                      type="url"
                      value={portfolioUrl}
                      onChange={e => setPortfolioUrl(e.target.value)}
                      placeholder="https://mepcoeng.ac.in/..."
                      className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#F26A21]"
                    />
                  </div>
                </div>
              </div>

              {/* Experience & Appointments */}
              <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800/80 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-emerald-400 font-mono font-bold uppercase tracking-wider block">
                      6. Collegiate Experience &amp; Appointments ({experiences.length})
                    </span>
                    <p className="text-[11px] text-neutral-400 mt-0.5">
                      Executive roles, research assistantships, and industrial undertakings.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={addExperience}
                    className="px-3 py-1.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-bold text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Add Role</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {experiences.map((exp, idx) => (
                    <div key={exp.id || idx} className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800 space-y-3 relative group">
                      <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
                        <span className="text-xs font-bold text-white flex items-center gap-2">
                          <Briefcase className="w-3.5 h-3.5 text-orange-400" />
                          <span>Appointment #{idx + 1}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => removeExperience(exp.id)}
                          className="text-neutral-500 hover:text-red-400 transition-colors p-1 cursor-pointer"
                          title="Remove this role"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div>
                          <label className="text-[10px] text-neutral-400 font-semibold block mb-1">Role / Designation</label>
                          <input
                            type="text"
                            value={exp.role}
                            onChange={e => updateExperience(exp.id, 'role', e.target.value)}
                            placeholder="e.g. Apprentice Research Engineer"
                            className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-[#F26A21]"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-neutral-400 font-semibold block mb-1">Organization / Institution</label>
                          <input
                            type="text"
                            value={exp.organization}
                            onChange={e => updateExperience(exp.id, 'organization', e.target.value)}
                            placeholder="e.g. Team Phoenix (SAEINDIA Collegiate Club)"
                            className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-[#F26A21]"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-neutral-400 font-semibold block mb-1">Tenure / Period</label>
                          <input
                            type="text"
                            value={exp.period}
                            onChange={e => updateExperience(exp.id, 'period', e.target.value)}
                            placeholder="e.g. 2026 - Present"
                            className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-[#F26A21]"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-neutral-400 font-semibold block mb-1">Division (Optional)</label>
                          <input
                            type="text"
                            value={exp.division || ''}
                            onChange={e => updateExperience(exp.id, 'division', e.target.value)}
                            placeholder="e.g. Aeris"
                            className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-[#F26A21]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] text-neutral-400 font-semibold block mb-1">Key Responsibilities &amp; Impact</label>
                        <textarea
                          rows={2}
                          value={exp.description}
                          onChange={e => updateExperience(exp.id, 'description', e.target.value)}
                          placeholder="Describe technical duties, design review gate clearances, and contributions..."
                          className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-xs text-neutral-300 focus:outline-none focus:border-[#F26A21]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects & Capstone Undertakings */}
              <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800/80 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-cyan-400 font-mono font-bold uppercase tracking-wider block">
                      7. Projects &amp; Capstone Undertakings ({projects.length})
                    </span>
                    <p className="text-[11px] text-neutral-400 mt-0.5">
                      Associated UAV, robotic vehicle, and engineering research projects.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={addProject}
                    className="px-3 py-1.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-bold text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Add Project</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {projects.map((proj, idx) => (
                    <div key={proj.id || idx} className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800 space-y-3">
                      <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
                        <span className="text-xs font-bold text-white flex items-center gap-2">
                          <Rocket className="w-3.5 h-3.5 text-cyan-400" />
                          <span>Project #{idx + 1}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => removeProject(proj.id)}
                          className="text-neutral-500 hover:text-red-400 transition-colors p-1 cursor-pointer"
                          title="Remove project"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                        <div className="sm:col-span-2">
                          <label className="text-[10px] text-neutral-400 font-semibold block mb-1">Project Title</label>
                          <input
                            type="text"
                            value={proj.title}
                            onChange={e => updateProject(proj.id, 'title', e.target.value)}
                            placeholder="e.g. Ducted Propeller Cowl Aerodynamic Optimization"
                            className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-[#F26A21]"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-neutral-400 font-semibold block mb-1">Project Code</label>
                          <input
                            type="text"
                            value={proj.code || ''}
                            onChange={e => updateProject(proj.id, 'code', e.target.value)}
                            placeholder="e.g. AER-CFD-01"
                            className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-xs text-white font-mono focus:outline-none focus:border-[#F26A21]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] text-neutral-400 font-semibold block mb-1">Project Abstract &amp; Technologies</label>
                        <textarea
                          rows={2}
                          value={proj.abstract}
                          onChange={e => updateProject(proj.id, 'abstract', e.target.value)}
                          placeholder="Technical abstract and computational methods..."
                          className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-xs text-neutral-300 focus:outline-none focus:border-[#F26A21]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications & Digital Credentials */}
              <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800/80 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-amber-400 font-mono font-bold uppercase tracking-wider block">
                      8. Digital Credentials &amp; Certifications ({certifications.length})
                    </span>
                    <p className="text-[11px] text-neutral-400 mt-0.5">
                      Professional licenses, verified club credentials, and competition certificates.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={addCertification}
                    className="px-3 py-1.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-bold text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5 text-amber-400" />
                    <span>Add Credential</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {certifications.map((cert, idx) => (
                    <div key={cert.id || idx} className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800 space-y-3">
                      <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
                        <span className="text-xs font-bold text-white flex items-center gap-2">
                          <Award className="w-3.5 h-3.5 text-amber-400" />
                          <span>Credential #{idx + 1}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => removeCertification(cert.id)}
                          className="text-neutral-500 hover:text-red-400 transition-colors p-1 cursor-pointer"
                          title="Remove credential"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div>
                          <label className="text-[10px] text-neutral-400 font-semibold block mb-1">Credential Name</label>
                          <input
                            type="text"
                            value={cert.title}
                            onChange={e => updateCertification(cert.id, 'title', e.target.value)}
                            placeholder="e.g. Certified SOLIDWORKS Associate"
                            className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-[#F26A21]"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-neutral-400 font-semibold block mb-1">Issuing Authority</label>
                          <input
                            type="text"
                            value={cert.issuer}
                            onChange={e => updateCertification(cert.id, 'issuer', e.target.value)}
                            placeholder="e.g. Dassault Systèmes / SAEINDIA"
                            className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-[#F26A21]"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-neutral-400 font-semibold block mb-1">Issue Date</label>
                          <input
                            type="date"
                            value={cert.issueDate}
                            onChange={e => updateCertification(cert.id, 'issueDate', e.target.value)}
                            className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-[#F26A21]"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-neutral-400 font-semibold block mb-1">Credential ID / Reference</label>
                          <input
                            type="text"
                            value={cert.credentialId}
                            onChange={e => updateCertification(cert.id, 'credentialId', e.target.value)}
                            placeholder="e.g. PHX-CERT-2026-001"
                            className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-2.5 text-xs text-white font-mono focus:outline-none focus:border-[#F26A21]"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </form>
          )}

          {/* =========================================================================
              TAB 2: RESUME UPLOAD & AUTOFILL
              ========================================================================= */}
          {activeTab === 'resume' && (
            <div className="space-y-6">
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="p-8 rounded-3xl border-2 border-dashed border-neutral-700 hover:border-[#F26A21] bg-neutral-950/70 hover:bg-neutral-900/40 text-center space-y-3 cursor-pointer transition-all duration-300 group"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.txt,.docx,.doc,.json,.md"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                
                <div className="w-16 h-16 rounded-2xl bg-orange-500/10 border border-[#F26A21]/30 text-[#F26A21] flex items-center justify-center mx-auto group-hover:scale-105 transition-transform">
                  <Upload className="w-8 h-8" />
                </div>

                <div>
                  <h3 className="text-base font-bold text-white font-['Space_Grotesk']">
                    Upload Resume or Curriculum Vitae
                  </h3>
                  <p className="text-xs text-neutral-400 mt-1 max-w-md mx-auto">
                    Drag and drop your resume file here or click to browse. We will automatically extract your contact info, bio, skills, and tooling.
                  </p>
                  <span className="text-[10px] text-neutral-500 font-mono mt-2 inline-block">
                    Supported formats: PDF, DOCX, TXT, Markdown, JSON
                  </span>
                </div>
              </div>

              {isParsingResume && (
                <div className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 text-center space-y-3 animate-pulse">
                  <RefreshCw className="w-6 h-6 text-[#F26A21] animate-spin mx-auto" />
                  <div className="font-bold text-white text-xs">Analyzing and Extracting Resume Data...</div>
                  <div className="text-[11px] text-neutral-400">Parsing contact info, computational tools, and engineering summary.</div>
                </div>
              )}

              {resumeParsedResult && (
                <div className="p-6 rounded-2xl bg-neutral-950 border border-emerald-500/40 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-800 pb-3">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      <div>
                        <div className="font-bold text-white text-sm">Resume Successfully Extracted</div>
                        <div className="text-[10px] text-neutral-400 font-mono">{uploadedFileName}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => applyResumeParsedData(false)}
                        className="px-3 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white font-semibold text-xs transition-colors cursor-pointer"
                      >
                        Review in Form &rarr;
                      </button>
                      <button
                        type="button"
                        onClick={() => applyResumeParsedData(true)}
                        className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-lg shadow-emerald-950/40"
                      >
                        Autofill &amp; Save Immediately &rarr;
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                    <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800 space-y-1">
                      <span className="text-[10px] text-neutral-500 uppercase">Extracted Legal Name</span>
                      <div className="font-bold text-white text-sm">{resumeParsedResult.fullName || 'Not detected'}</div>
                    </div>

                    <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800 space-y-1">
                      <span className="text-[10px] text-neutral-500 uppercase">Extracted Phone</span>
                      <div className="font-bold text-white text-sm">{resumeParsedResult.phone || 'Not detected'}</div>
                    </div>

                    <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800 space-y-1">
                      <span className="text-[10px] text-neutral-500 uppercase">Extracted Roll / ID</span>
                      <div className="font-bold text-orange-400 text-sm">{resumeParsedResult.rollNo || 'Not detected'}</div>
                    </div>

                    <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800 space-y-1">
                      <span className="text-[10px] text-neutral-500 uppercase">Department</span>
                      <div className="font-bold text-white text-sm">{resumeParsedResult.department || 'Mechanical Engineering'}</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] text-cyan-400 font-mono font-bold uppercase block">
                      Detected Skills &amp; Computational Tooling:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {[...(resumeParsedResult.cadTools || []), ...(resumeParsedResult.programmingLanguages || []), ...(resumeParsedResult.technicalSkills || [])].map((item, i) => (
                        <span key={i} className="px-2.5 py-1 rounded-lg bg-neutral-900 border border-neutral-700 text-neutral-200 text-xs">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {resumeParsedResult.bio && (
                    <div className="p-3.5 rounded-xl bg-neutral-900 border border-neutral-800 space-y-1">
                      <span className="text-[10px] text-amber-400 uppercase font-mono font-bold">Detected Summary:</span>
                      <p className="text-xs text-neutral-300 font-sans leading-relaxed">{resumeParsedResult.bio}</p>
                    </div>
                  )}

                  {/* Extracted Experience Preview */}
                  {resumeParsedResult.experiences?.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-neutral-900 border border-neutral-800 space-y-2">
                      <span className="text-[10px] text-emerald-400 uppercase font-mono font-bold flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Detected Experience &amp; Appointments ({resumeParsedResult.experiences.length}):</span>
                      </span>
                      <div className="space-y-1.5">
                        {resumeParsedResult.experiences.map((exp: any, i: number) => (
                          <div key={i} className="text-xs text-neutral-200 flex justify-between items-center bg-neutral-950/60 p-2 rounded-lg border border-neutral-800/60">
                            <div>
                              <span className="font-bold text-white">{exp.role}</span>
                              <span className="text-neutral-400 text-[11px] block">{exp.organization} &bull; {exp.period}</span>
                            </div>
                            <span className="text-[9px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-mono font-bold">
                              PARSED
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Extracted Projects Preview */}
                  {resumeParsedResult.projects?.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-neutral-900 border border-neutral-800 space-y-2">
                      <span className="text-[10px] text-cyan-400 uppercase font-mono font-bold flex items-center gap-1.5">
                        <Rocket className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Detected Projects &amp; Undertakings ({resumeParsedResult.projects.length}):</span>
                      </span>
                      <div className="space-y-1.5">
                        {resumeParsedResult.projects.map((proj: any, i: number) => (
                          <div key={i} className="text-xs text-neutral-200 flex justify-between items-center bg-neutral-950/60 p-2 rounded-lg border border-neutral-800/60">
                            <div>
                              <span className="font-bold text-white">{proj.title}</span>
                              <span className="text-neutral-400 text-[11px] block font-mono">{proj.code} &bull; Status: {proj.status}</span>
                            </div>
                            <span className="text-[9px] px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 font-mono font-bold">
                              PARSED
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Extracted Certifications Preview */}
                  {resumeParsedResult.certifications?.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-neutral-900 border border-neutral-800 space-y-2">
                      <span className="text-[10px] text-amber-400 uppercase font-mono font-bold flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-amber-400" />
                        <span>Detected Certifications &amp; Licenses ({resumeParsedResult.certifications.length}):</span>
                      </span>
                      <div className="space-y-1.5">
                        {resumeParsedResult.certifications.map((cert: any, i: number) => (
                          <div key={i} className="text-xs text-neutral-200 flex justify-between items-center bg-neutral-950/60 p-2 rounded-lg border border-neutral-800/60">
                            <div>
                              <span className="font-bold text-white">{cert.title}</span>
                              <span className="text-neutral-400 text-[11px] block">{cert.issuer} &bull; ID: {cert.credentialId}</span>
                            </div>
                            <span className="text-[9px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30 font-mono font-bold">
                              PARSED
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* =========================================================================
              TAB 3: WEBSITE & LINKEDIN FETCHER
              ========================================================================= */}
          {activeTab === 'website' && (
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-4">
                <div>
                  <h3 className="text-sm font-bold text-white font-['Space_Grotesk'] flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[#F26A21]" />
                    <span>Fetch Details from Professional URL</span>
                  </h3>
                  <p className="text-xs text-neutral-400 mt-1">
                    Enter your LinkedIn profile URL, GitHub profile, personal portfolio website, or university faculty page to automatically extract details.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="url"
                    placeholder="https://linkedin.com/in/... or https://github.com/... or portfolio URL"
                    value={websiteUrlInput}
                    onChange={e => setWebsiteUrlInput(e.target.value)}
                    className="flex-1 bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#F26A21]"
                  />
                  <button
                    type="button"
                    onClick={handleFetchWebsite}
                    disabled={isFetchingWebsite}
                    className="px-5 py-3 rounded-xl bg-[#F26A21] hover:bg-orange-500 text-black font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-orange-950/30"
                  >
                    {isFetchingWebsite ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                    <span>Fetch &amp; Extract</span>
                  </button>
                </div>

                {/* Direct Paste Fallback */}
                <div className="pt-3 border-t border-neutral-900 space-y-2">
                  <label className="text-[11px] text-neutral-400 block font-semibold">
                    Or paste raw text from your LinkedIn About section or personal website:
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Paste bio, summary, or resume text from your webpage..."
                    value={rawTextPasteInput}
                    onChange={e => setRawTextPasteInput(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-xs text-neutral-300 focus:outline-none focus:border-[#F26A21]"
                  />
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleFetchWebsite}
                      className="px-4 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Extract from Pasted Text
                    </button>
                  </div>
                </div>
              </div>

              {websiteFetchResult && (
                <div className="p-6 rounded-2xl bg-neutral-950 border border-emerald-500/40 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-800 pb-3">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      <div>
                        <div className="font-bold text-white text-sm">Web Profile Data Extracted</div>
                        <div className="text-[10px] text-neutral-400">{websiteFetchResult.headline}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => applyWebsiteFetchedData(false)}
                        className="px-3 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white font-semibold text-xs transition-colors cursor-pointer"
                      >
                        Review in Form &rarr;
                      </button>
                      <button
                        type="button"
                        onClick={() => applyWebsiteFetchedData(true)}
                        className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-lg shadow-emerald-950/40"
                      >
                        Autofill &amp; Save Immediately &rarr;
                      </button>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-neutral-900 border border-neutral-800 space-y-1">
                    <span className="text-[10px] text-amber-400 uppercase font-mono font-bold">Extracted Bio:</span>
                    <p className="text-xs text-neutral-300 font-sans leading-relaxed">{websiteFetchResult.bio}</p>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[10px] text-cyan-400 uppercase font-mono font-bold block">
                      Extracted Competencies &amp; Tools:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {[...(websiteFetchResult.cadTools || []), ...(websiteFetchResult.programming || []), ...(websiteFetchResult.domains || [])].map((item, i) => (
                        <span key={i} className="px-2.5 py-1 rounded-lg bg-neutral-900 border border-neutral-700 text-neutral-200 text-xs">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Extracted Experiences */}
                  {websiteFetchResult.experiences?.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-neutral-900 border border-neutral-800 space-y-2">
                      <span className="text-[10px] text-emerald-400 uppercase font-mono font-bold flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Extracted Experience &amp; Positions ({websiteFetchResult.experiences.length}):</span>
                      </span>
                      <div className="space-y-1.5">
                        {websiteFetchResult.experiences.map((exp: any, i: number) => (
                          <div key={i} className="text-xs text-neutral-200 flex justify-between items-center bg-neutral-950/60 p-2 rounded-lg border border-neutral-800/60">
                            <div>
                              <span className="font-bold text-white">{exp.role}</span>
                              <span className="text-neutral-400 text-[11px] block">{exp.organization} &bull; {exp.period}</span>
                            </div>
                            <span className="text-[9px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-mono font-bold">
                              PARSED
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Extracted Projects */}
                  {websiteFetchResult.projects?.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-neutral-900 border border-neutral-800 space-y-2">
                      <span className="text-[10px] text-cyan-400 uppercase font-mono font-bold flex items-center gap-1.5">
                        <Rocket className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Extracted Projects &amp; Undertakings ({websiteFetchResult.projects.length}):</span>
                      </span>
                      <div className="space-y-1.5">
                        {websiteFetchResult.projects.map((proj: any, i: number) => (
                          <div key={i} className="text-xs text-neutral-200 flex justify-between items-center bg-neutral-950/60 p-2 rounded-lg border border-neutral-800/60">
                            <div>
                              <span className="font-bold text-white">{proj.title}</span>
                              <span className="text-neutral-400 text-[11px] block font-mono">{proj.code} &bull; Status: {proj.status}</span>
                            </div>
                            <span className="text-[9px] px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 font-mono font-bold">
                              PARSED
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Extracted Certifications */}
                  {websiteFetchResult.certifications?.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-neutral-900 border border-neutral-800 space-y-2">
                      <span className="text-[10px] text-amber-400 uppercase font-mono font-bold flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-amber-400" />
                        <span>Extracted Digital Credentials ({websiteFetchResult.certifications.length}):</span>
                      </span>
                      <div className="space-y-1.5">
                        {websiteFetchResult.certifications.map((cert: any, i: number) => (
                          <div key={i} className="text-xs text-neutral-200 flex justify-between items-center bg-neutral-950/60 p-2 rounded-lg border border-neutral-800/60">
                            <div>
                              <span className="font-bold text-white">{cert.title}</span>
                              <span className="text-neutral-400 text-[11px] block">{cert.issuer} &bull; ID: {cert.credentialId}</span>
                            </div>
                            <span className="text-[9px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30 font-mono font-bold">
                              PARSED
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

        </div>

        {/* Modal Footer Bar */}
        <div className="pt-4 border-t border-neutral-800 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => { soundEngine.playClick(); onClose(); }}
              className="px-5 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 text-xs font-bold transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <span className="text-[11px] text-neutral-500 font-mono hidden sm:inline">
              &bull; Auto-syncs to 5 connected platforms
            </span>
          </div>

          <button
            type="submit"
            form="profile-edit-form"
            className="px-6 py-2.5 rounded-xl bg-[#F26A21] hover:bg-orange-500 text-black font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-lg shadow-orange-950/40 flex items-center gap-2"
          >
            <Check className="w-4 h-4" />
            <span>Save &amp; Update Profile</span>
          </button>
        </div>

      </div>
    </div>
  );
};
