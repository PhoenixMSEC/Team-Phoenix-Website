import { SponsorshipLevel, CollaborationPathway, ProjectSponsorshipOpportunity } from '../types';

export const PARTNERSHIP_PATHWAYS: CollaborationPathway[] = [
  {
    id: "financial",
    title: "Financial Sponsorship",
    description: "Direct capital funding supporting vehicle chassis fabrication, advanced composite procurement, competition registration fees, and testing logistics.",
    iconName: "Coins",
    deliverableScope: "Tiered brand visibility, corporate recruitment days, technical milestone reports, and prominent vehicle surface branding."
  },
  {
    id: "equipment",
    title: "Equipment & Component Partnerships",
    description: "In-kind supply of precision engineering components, electric motors, high-discharge battery cells, sensors, workshop tooling, or raw composite materials.",
    iconName: "Cpu",
    deliverableScope: "Technology demonstration, product benchmark case studies, engineer feedback reports, and component sponsor recognition."
  },
  {
    id: "mentorship",
    title: "Technical Mentorship & Advisory",
    description: "Industry engineering leaders and domain specialists providing design reviews, telemetry review sessions, and manufacturing guidance.",
    iconName: "GraduationCap",
    deliverableScope: "Named technical advisory board recognition, direct student interaction, and collaborative problem-solving workshops."
  },
  {
    id: "research",
    title: "Research & Industry Collaboration",
    description: "Co-development of applied engineering solutions, joint experimental investigations in aerodynamics, autonomous systems, or soft robotics.",
    iconName: "Atom",
    deliverableScope: "Joint technical publications, student researcher dedication, laboratory benchmarking, and corporate intellectual property pathways."
  },
  {
    id: "infrastructure",
    title: "Infrastructure & Capability Development",
    description: "Capital or equipment grants to advance team workshop capabilities, 3D printing, TIG welding stations, instrumentation rigs, or electronics test benches.",
    iconName: "Wrench",
    deliverableScope: "Named facility or laboratory plaque, perpetual recognition across future generations of student members, and institutional goodwill."
  }
];

export const SPONSORSHIP_LEVELS: SponsorshipLevel[] = [
  {
    tier: "founding",
    title: "Founding Partner",
    subtitle: "Strategic Enterprise Engineering Association",
    investmentScale: "Comprehensive Strategic Commitment",
    badgeColor: "border-phoenix-orange text-phoenix-orange bg-phoenix-orange/10",
    keyBenefits: [
      "Prime Title Placement across all competition vehicle body panels, UAV wings, and primary team apparel",
      "Priority Access to top graduating engineering talent with dedicated campus recruitment sessions",
      "Opportunity for Named Laboratory / Workspace Association (subject to institutional approval)",
      "Dedicated joint R&D projects with student members addressing specific company engineering challenges",
      "Executive invitation to all vehicle unveilings, live test track demonstrations, and national events",
      "Quarterly comprehensive technical progress and financial stewardship reports"
    ],
    reportingCadence: "Quarterly Comprehensive Engineering Briefings",
    deliverables: [
      "Vehicle Body Shell: 1st Tier Prominent Center Hood & Side Pod Placement",
      "UAV Airframe: Center Wing Span Primary Identity",
      "Paddock & Pit Display: Dual Branded Overhead Banners",
      "Team Technical Uniform: Primary Upper Chest & Back Emblem",
      "Digital Platforms: Premium Header Feature & Custom Corporate Case Study"
    ]
  },
  {
    tier: "principal",
    title: "Principal Partner",
    subtitle: "Major Competition & Technology Sponsor",
    investmentScale: "Major Platform Co-Sponsorship",
    badgeColor: "border-amber-400 text-amber-400 bg-amber-400/10",
    keyBenefits: [
      "Major Brand Visibility across vehicle lateral sidepods, front nose cone, and team paddock wear",
      "Targeted student talent networking and early resume book access across AERIS, VELOCIS, and IGNIS",
      "Product integration and real-world durability testing reports for sponsor components",
      "Invitations to private rollout events and technical competition exhibitions",
      "Semi-annual engineering progress and telemetry analytics reports"
    ],
    reportingCadence: "Semi-Annual Technical Milestone Reports",
    deliverables: [
      "Vehicle Body Shell: 2nd Tier Sidepod & Nose Wing Placement",
      "UAV Airframe: Wing Tip & Fuselage Placement",
      "Paddock Display: Prominent Secondary Logo Placement",
      "Team Technical Uniform: Left Chest & Sleeve Emblem",
      "Digital Platforms: Dedicated Partner Profile & Linkage"
    ]
  },
  {
    tier: "associate",
    title: "Associate Partner",
    subtitle: "Core Technical & Subsystem Supporter",
    investmentScale: "Targeted Subsystem or Division Support",
    badgeColor: "border-blue-400 text-blue-400 bg-blue-400/10",
    keyBenefits: [
      "Core Brand Recognition on vehicle rear wings, wheel fairings, and digital platforms",
      "Direct engagement with division leads during technical workshops and symposiums",
      "Acknowledgement in published engineering competition reports and press releases",
      "Annual recap report summarizing vehicle performance and student skill acquisition"
    ],
    reportingCadence: "Annual Technical Performance Summary",
    deliverables: [
      "Vehicle Body Shell: Rear Wing Endplate & Lower Skirt Placement",
      "UAV Airframe: Tail Stabilizer & Boom Placement",
      "Paddock Display: Standard Banner Co-Branding",
      "Team Technical Uniform: Lower Sleeve Placement",
      "Digital Platforms: Official Associate Partner Directory"
    ]
  },
  {
    tier: "supporting",
    title: "Supporting Partner",
    subtitle: "Component, Tooling & Workshop Contributor",
    investmentScale: "Modular Component or Educational Contribution",
    badgeColor: "border-slate-400 text-slate-300 bg-slate-400/10",
    keyBenefits: [
      "Supporting Partner designation on the official digital flagship website",
      "Branding placement on workshop team apparel and presentation backdrops",
      "Certificate of Engineering Education Contribution issued by the SAE Collegiate Club",
      "Annual team summary newsletter detailing season milestones"
    ],
    reportingCadence: "End-of-Season Annual Summary",
    deliverables: [
      "Vehicle Body Shell: Supporting Partner Lower Fender Placement",
      "Team Apparel: Cap / Lower Sleeve Monogram",
      "Paddock Display: Supporting Contributors Roll",
      "Digital Platforms: Supporting Partner Listing"
    ]
  }
];

export const PROJECT_SPONSORSHIP_OPPORTUNITIES: ProjectSponsorshipOpportunity[] = [
  {
    id: "opp-agv",
    title: "Autonomous Ground Vehicle (AGV) Development",
    division: "PHOENIX VELOCIS",
    estimatedValue: "₹5,00,000 (Indicative Estimate)",
    fundingRequirement: "Capital for drive-by-wire steering, high-grade LiDAR, and safety cage",
    inKindOptions: ["Solid-State LiDAR Unit", "Industrial Edge Computer", "High-Strength Steel Tubing", "Brushless Hub Motors"],
    recognitionLevel: "AGV Exclusive Title or Major Subsystem Partner",
    status: "Open for Corporate Sponsorship"
  },
  {
    id: "opp-perching",
    title: "FPV Drone Mechanical Perching Mechanism",
    division: "PHOENIX AERIS",
    estimatedValue: "₹50,000 (Indicative Estimate)",
    fundingRequirement: "SLA / SLS carbon additive manufacturing and micro-solenoid actuators",
    inKindOptions: ["Carbon-Infused Sintered Nylon Parts", "Micro Planetary Servos", "High-C 6S LiPo Cells"],
    recognitionLevel: "AERIS Flight Robotics Research Partner",
    status: "Open for Technology & In-Kind Support"
  },
  {
    id: "opp-nidar",
    title: "NIDAR Defense Autonomous Robotics Entry",
    division: "PHOENIX IGNIS / MULTIDISCIPLINARY",
    estimatedValue: "₹1,20,000 (Indicative Estimate)",
    fundingRequirement: "Rugged locomotion tracks, thermal cameras, and Edge AI compute modules",
    inKindOptions: ["Edge Tensor Compute Board", "Industrial Sealed DC Gearmotors", "Dual-Band RF Transceivers"],
    recognitionLevel: "NIDAR Primary Technology Sponsor",
    status: "Open for Corporate Sponsorship"
  },
  {
    id: "opp-formula",
    title: "Formula Bharat Design & Simulation Package",
    division: "PHOENIX VELOCIS",
    estimatedValue: "₹6,50,000 (Indicative Estimate)",
    fundingRequirement: "Racing safety apparel, telemetry data-loggers, and custom upright machining",
    inKindOptions: ["Racing Safety Harness & Helmet (FIA spec)", "CNC Machined 7075 Uprights", "Tire Sets & Racing Dampers"],
    recognitionLevel: "Formula Student Car Title or Principal Sponsor",
    status: "Seeking Founding & Principal Partners"
  },
  {
    id: "opp-rc",
    title: "RC Car National Championship Chassis Fleet",
    division: "PHOENIX IGNIS",
    estimatedValue: "₹40,000 (Indicative Estimate)",
    fundingRequirement: "Carbon fiber race decks, competition brushless ESCs, and high-frequency radios",
    inKindOptions: ["Sensored Brushless ESC & Motors", "Fast-Charge Smart Balance Chargers", "Competition Rubber Tires"],
    recognitionLevel: "IGNIS RC Division Platform Sponsor",
    status: "Open for Technical Partner Support"
  },
  {
    id: "opp-bio",
    title: "Bio-Inspired Soft Robotics & Exosuit R&D",
    division: "RESEARCH & DEVELOPMENT",
    estimatedValue: "₹1,15,000 (Indicative Estimate)",
    fundingRequirement: "RTV silicone casting chemicals, miniature pressure regulators, and strain sensors",
    inKindOptions: ["Medical/Industrial Elastomers", "Miniature Pneumatic Solenoids", "Biomechanical Load Cells"],
    recognitionLevel: "Innovation & Applied Research Partner",
    status: "Open for Academic & Corporate Research Grants"
  }
];

export const BRANDING_PLACEMENT_REGIONS = [
  {
    platform: "SAE BAJA / Formula Vehicle",
    surface: "Front Nose Cone & Impact Attenuator",
    visibility: "Highest front-facing photo and video angle during dynamic competition runs",
    tierEligibility: "Founding & Principal Partners"
  },
  {
    platform: "SAE BAJA / Formula Vehicle",
    surface: "Lateral Sidepod Body Panels (Left & Right)",
    visibility: "Maximum spectator and trackside camera exposure along the entire wheelbase",
    tierEligibility: "Founding, Principal & Major Associate Partners"
  },
  {
    platform: "SAE BAJA / Formula Vehicle",
    surface: "Rear Wing Endplates & Engine Cowl",
    visibility: "Prominent follow-vehicle camera coverage and paddock inspection views",
    tierEligibility: "Principal & Associate Partners"
  },
  {
    platform: "AERIS UAV Airframe",
    surface: "Main Wing Surface (Upper & Lower Span)",
    visibility: "High-contrast aerial flyover and ground launch camera angle",
    tierEligibility: "Founding & Principal Partners"
  },
  {
    platform: "RC Championship Cars",
    surface: "Polycarbonate Body Shell & Downforce Rear Wing",
    visibility: "Extreme high-speed panning camera exposure and podium presentation displays",
    tierEligibility: "Division & Platform Sponsors"
  },
  {
    platform: "Team Apparel & Gear",
    surface: "Team Race Suits, Technical Polos & Pit Jackets",
    visibility: "Worn by 75+ team members during all competition events, workshops, and exhibitions",
    tierEligibility: "All Partner Tiers (Scaled by Level)"
  },
  {
    platform: "Digital & Printed Publications",
    surface: "Website Flagship, Engineering Design Reports & Posters",
    visibility: "Global reach across collegiate, corporate, and alumni engineering networks",
    tierEligibility: "All Active Partners"
  }
];

export interface OfficialPartner {
  id: string;
  name: string;
  category: string;
  roleBadge: string;
  logo: string;
  description: string;
  website: string;
  highlights: string[];
}

export const OFFICIAL_PARTNERS: OfficialPartner[] = [
  {
    id: "mepco",
    name: "Mepco Schlenk Engineering College (Autonomous)",
    category: "Institution Behind Us",
    roleBadge: "Academic Patron & Foundation",
    logo: "/assets/images/patrons/mepco-clean.png",
    description: "The premier autonomous institution supporting Team Phoenix through advanced workshop infrastructure, research facilities, precision fabrication laboratories, and collegiate sponsorship.",
    website: "https://www.mepcoeng.ac.in/",
    highlights: ["Autonomous Institution", "Sivakasi, Tamil Nadu", "Advanced R&D Laboratories", "Faculty Mentorship"]
  },
  {
    id: "saeindia",
    name: "SAEINDIA Collegiate Club",
    category: "The Affiliation of the Team",
    roleBadge: "Governing Collegiate Chapter",
    logo: "/assets/images/patrons/saeindia-clean.png",
    description: "Team Phoenix operates as an official collegiate team under the SAEINDIA Collegiate Club at Mepco Schlenk Engineering College, connecting student innovators with the national mobility engineering community.",
    website: "https://saeindia.org/",
    highlights: ["Established 2005", "BAJA SAEINDIA Roster", "60+ National Recognitions", "Mobility Engineering"]
  },
  {
    id: "ansys",
    name: "ANSYS / Synopsys",
    category: "Sponsor",
    roleBadge: "Engineering Simulation Partner",
    logo: "/assets/images/patrons/ansys-clean.png",
    description: "Industry-standard engineering simulation software providing finite element analysis (FEA), computational fluid dynamics (CFD), and multi-physics verification for our UAV wings and race vehicle chassis.",
    website: "https://www.ansys.com/",
    highlights: ["Ansys Fluent CFD", "Structural FEA", "Thermal Dissipation Modeling", "Aerodynamic Validation"]
  },
  {
    id: "solidworks",
    name: "SOLIDWORKS (Dassault Systèmes)",
    category: "Sponsor",
    roleBadge: "3D CAD & Prototyping Partner",
    logo: "/assets/images/patrons/solidworks-clean.png",
    description: "Parametric 3D CAD and mechanical design tools empowering Phoenix engineering teams to transform conceptual architectures into detailed, manufacturable, and stress-tested physical assemblies.",
    website: "https://www.solidworks.com/",
    highlights: ["Parametric 3D CAD", "Chassis Weldments", "Generative Design", "Dynamic Kinematics Simulation"]
  },
  {
    id: "ecosystem",
    name: "Team Phoenix Engineering Ecosystem",
    category: "Team Engineering Ecosystem",
    roleBadge: "Student Multidisciplinary Guild",
    logo: "/assets/images/patrons/phoenix-crest-clean.png",
    description: "A student-led multidisciplinary engineering ecosystem bringing together 50+ engineers across Aeris (aerospace & UAVs), Velocis (mobility & BAJA), and Ignis (robotics & autonomous systems).",
    website: "https://www.mepcoeng.ac.in/",
    highlights: ["50+ Student Engineers", "Aeris · Velocis · Ignis", "Autonomous Platforms", "Hands-on Prototyping"]
  }
];
