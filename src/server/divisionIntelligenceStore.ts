/**
 * Division Intelligence & Performance Persistent Store
 * Manages live operational data, sprint velocity curves, subsystem benchmarks,
 * and captain contacts for Phoenix Aeris, Phoenix Velocis, and Phoenix Ignis.
 */

export type DivisionId = 'aeris' | 'velocis' | 'ignis';

export interface DivisionCaptainInfo {
  name: string;
  role: string;
  rollNo: string;
  department: string;
  academicYear: string;
  email: string;
  phone: string;
  labBase: string;
  status: string;
  powers: string[];
  avatarUrl: string;
}

export interface SubsystemProgressItem {
  name: string;
  pct: number;
  status: string;
  leadComponent: string;
}

export interface SprintPoint {
  sprint: string;
  focus: string;
  target: number;
  actual: number;
  completed?: boolean;
  current?: boolean;
}

export interface DivisionMilestoneItem {
  title: string;
  date: string;
  daysRemaining: string;
  subsystem: string;
}

export interface DivisionTeamData {
  id: DivisionId;
  name: string;
  codename: string;
  tagline: string;
  accentColor: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  heroImage: string;
  headcount: number;
  overallPct: number;
  flagship: string;
  flagshipCode: string;
  targetCompetition: string;
  targetDaysRemaining: number;
  captain: DivisionCaptainInfo;
  sprintPoints: SprintPoint[];
  subsystems: SubsystemProgressItem[];
  budget: {
    allocated: number;
    spent: number;
    liquidRemaining: number;
    primaryVendors: string[];
  };
  milestones: DivisionMilestoneItem[];
  specs: { label: string; value: string }[];
}

const STORAGE_KEY = 'PHOENIX_DIVISION_INTELLIGENCE_V2';

export const INITIAL_DIVISIONS_DATA: Record<DivisionId, DivisionTeamData> = {
  aeris: {
    id: 'aeris',
    name: 'PHOENIX AERIS',
    codename: 'AERIS // 01',
    tagline: 'Aerial Systems, Autonomous Drone Avionics & Aerospace Engineering',
    accentColor: '#06B6D4',
    accentBg: 'bg-cyan-500/10',
    accentBorder: 'border-cyan-500/50',
    accentText: 'text-cyan-400',
    heroImage: '/assets/images/divisions-aeris.png',
    headcount: 14,
    overallPct: 81.2,
    flagship: 'Autonomous Bio-Inspired Perching UAV',
    flagshipCode: 'AER-UAV-2027',
    targetCompetition: 'National Autonomous UAV Benchmark 2027',
    targetDaysRemaining: 85,
    captain: {
      name: 'Karthik R',
      role: 'Aeris Division Captain & Flight Systems Lead',
      rollNo: '23BME084',
      department: 'Department of Mechanical Engineering (Aero Track)',
      academicYear: 'Final Year B.E. (2023–2027 Batch)',
      email: 'captain.aeris@mepcoeng.ac.in',
      phone: '+91 94432 78901',
      labBase: 'UAV Flight Lab & Composite Cleanroom (Mech Block)',
      status: 'ACTIVE IN FLIGHT BAY',
      powers: [
        'Pre-Flight Range Safety Clearance & Failsafe Sign-off',
        'PX4 Autopilot & MAVLink Telemetry Protocol Approval',
        'ANSYS Fluent CFD Mesh Verification & Wing Loading Audits',
        'Carbon Composite Vacuum Bagging Curing Sign-off'
      ],
      avatarUrl: '/assets/images/team-lead.jpg'
    },
    sprintPoints: [
      { sprint: 'Sprint 1', focus: 'Airfoil Selection & Aerodynamic CFD', target: 20, actual: 20, completed: true },
      { sprint: 'Sprint 2', focus: 'Composite Mold Tooling & Layup', target: 40, actual: 40, completed: true },
      { sprint: 'Sprint 3', focus: 'PX4 Avionics & Motor Bench Test', target: 60, actual: 62, completed: true },
      { sprint: 'Sprint 4', focus: 'Biomimetic Perching Mechanism', target: 75, actual: 78, completed: true },
      { sprint: 'Sprint 5', focus: 'GPS-Denied Autonomous Flight', target: 90, actual: 81, current: true },
      { sprint: 'Sprint 6', focus: 'National Flight Trials', target: 100, actual: 0 }
    ],
    subsystems: [
      { name: 'Ducted Propeller Cowl Aerodynamics', pct: 88, status: 'Mesh Convergence Validated', leadComponent: 'Polyhedral Mesh (12.4M cells)' },
      { name: 'PX4 Autonomous Avionics & Bus', pct: 76, status: 'Bench Calibrated', leadComponent: 'PX4 FMUv6X • 915MHz MAVLink' },
      { name: 'Vacuum Cured Carbon Airframe', pct: 92, status: 'Fabrication Verified', leadComponent: 'Toray 3K Prepreg Carbon Shell' },
      { name: 'Underactuated Perching Claw', pct: 70, status: 'Actuator Tuning', leadComponent: 'Nylon SLS Bistable Gripper' }
    ],
    budget: {
      allocated: 145000,
      spent: 112000,
      liquidRemaining: 33000,
      primaryVendors: ['T-Motor India Authorized', 'Markforged India (Onyx Pro)', 'Phillips Machine Tools']
    },
    milestones: [
      { title: 'Ducted Cowl CFD Convergence Trial', date: '2026-11-24', daysRemaining: 'In 3 Days', subsystem: 'Aerodynamics' },
      { title: 'Critical Design Review (CDR) Presentation', date: '2026-12-02', daysRemaining: 'In 11 Days', subsystem: 'Council Oversight' },
      { title: 'National Autonomous UAV Benchmark', date: '2027-02-14', daysRemaining: 'In 85 Days', subsystem: 'Flight Benchmark' }
    ],
    specs: [
      { label: 'Airframe Wingspan', value: '3,200 mm (Carbon Composite)' },
      { label: 'Max Takeoff Weight', value: '7.8 kg MTOW' },
      { label: 'Cruising Airspeed', value: '65 km/h' },
      { label: 'Autonomous Bus', value: 'PX4 • 915 MHz MAVLink' }
    ]
  },
  velocis: {
    id: 'velocis',
    name: 'PHOENIX VELOCIS',
    codename: 'VELOCIS // 02',
    tagline: 'High-Performance Ground Mobility, BAJA SAEINDIA ATV & Vehicle Engineering',
    accentColor: '#F97316',
    accentBg: 'bg-orange-500/10',
    accentBorder: 'border-orange-500/50',
    accentText: 'text-orange-400',
    heroImage: '/assets/images/divisions-velocis.jpg',
    headcount: 16,
    overallPct: 85.0,
    flagship: 'BAJA SAEINDIA 2027 All-Terrain ATV',
    flagshipCode: 'VEL-BAJA-2027',
    targetCompetition: 'BAJA SAEINDIA 2027 National Scrutineering (NATRAX)',
    targetDaysRemaining: 58,
    captain: {
      name: 'Sanjay Kumar S',
      role: 'Team Captain & Chief Technical Officer (CTO)',
      rollNo: '23BME099',
      department: 'Department of Mechanical Engineering',
      academicYear: 'Final Year B.E. (2023–2027 Batch)',
      email: 'captain.technical@mepcoeng.ac.in',
      phone: '+91 94432 56789',
      labBase: 'Advanced Machining Bay 1 & Chassis Rig (Mech Block)',
      status: 'ACTIVE ON SHOP FLOOR',
      powers: [
        'Preliminary & Critical Design Review (PDR/CDR) Sign-off Authority',
        'Track Testing & Dynamic Run Safety Clearance',
        'National SAEINDIA & Formula Bharat Rulebook Compliance Oversight',
        'Master CAD/CAM Architecture & FEA Factor of Safety Approval'
      ],
      avatarUrl: '/assets/images/team-lead.jpg'
    },
    sprintPoints: [
      { sprint: 'Sprint 1', focus: 'Chassis Ergonomics & CAD Master Model', target: 20, actual: 20, completed: true },
      { sprint: 'Sprint 2', focus: 'FEA Crash Impact & Suspension Kinematics', target: 40, actual: 42, completed: true },
      { sprint: 'Sprint 3', focus: '4130 Spaceframe TIG Welding & NDT', target: 60, actual: 65, completed: true },
      { sprint: 'Sprint 4', focus: 'CNC Knuckles, Uprights & Brakes', target: 75, actual: 83, completed: true },
      { sprint: 'Sprint 5', focus: 'Engine Dyno Tuning & Rolling Chassis', target: 90, actual: 85, current: true },
      { sprint: 'Sprint 6', focus: 'National Scrutineering & Endurance', target: 100, actual: 0 }
    ],
    subsystems: [
      { name: 'Seamless 4130 Spaceframe Chassis', pct: 90, status: 'TIG Weld Verified', leadComponent: 'ASTM A519 4130 Tubes (1.25" x 0.083")' },
      { name: 'Double Wishbone & CNC 7075 Knuckles', pct: 84, status: 'Machining Active', leadComponent: 'Haas 3-Axis Billet 7075-T6' },
      { name: 'Briggs & Stratton Powertrain & CVT', pct: 78, status: 'Dyno Tuning', leadComponent: 'Intek 10HP 305cc • Gaged CVT' },
      { name: 'Wilwood GP200 Hydraulic Braking', pct: 88, status: 'Pressure Tested', leadComponent: 'Dual Master Cylinders with Bias Bar' }
    ],
    budget: {
      allocated: 320000,
      spent: 242000,
      liquidRemaining: 78000,
      primaryVendors: ['Tube Investments of India (TII)', 'Phillips Machine Tools (Haas)', 'Wilwood Motorsport India']
    },
    milestones: [
      { title: 'Haas VF-2SS 3-Axis CNC Machining Shift 1', date: '2026-11-23', daysRemaining: 'In 2 Days', subsystem: 'Suspension Tooling' },
      { title: '4130 Spaceframe TIG Weld Root Pass Inspection', date: '2026-11-27', daysRemaining: 'In 6 Days', subsystem: 'Spaceframe Chassis' },
      { title: 'BAJA SAEINDIA Scrutineering & Dynamic Trials', date: '2027-01-18', daysRemaining: 'In 58 Days', subsystem: 'National Competition' }
    ],
    specs: [
      { label: 'Chassis Material', value: 'Seamless 4130 Chromoly Spaceframe' },
      { label: 'Powertrain Engine', value: 'Briggs & Stratton 10HP • Tuned CVT' },
      { label: 'Suspension Setup', value: 'Double Wishbone • Fox Racing Shocks' },
      { label: 'Braking Circuit', value: 'Wilwood GP200 Dual Hydraulic Circuit' }
    ]
  },
  ignis: {
    id: 'ignis',
    name: 'PHOENIX IGNIS',
    codename: 'IGNIS // 03',
    tagline: 'Embedded Intelligence, Autonomous AGV, Exosuit & Foundational Prototyping',
    accentColor: '#EAB308',
    accentBg: 'bg-amber-500/10',
    accentBorder: 'border-amber-500/50',
    accentText: 'text-amber-400',
    heroImage: '/assets/images/embedded-ignis-core.png',
    headcount: 8,
    overallPct: 78.5,
    flagship: 'AgriFlex Bio-Inspired Soft Exosuit & AGV',
    flagshipCode: 'IGN-AGV-2027',
    targetCompetition: 'All-India Robotics & Automation Challenge 2027',
    targetDaysRemaining: 104,
    captain: {
      name: 'Praveen Kumar M',
      role: 'Ignis Division Captain & Embedded Robotics Lead',
      rollNo: '23BME068',
      department: 'Department of Mechanical Engineering (Robotics Cell)',
      academicYear: 'Final Year B.E. (2023–2027 Batch)',
      email: 'captain.ignis@mepcoeng.ac.in',
      phone: '+91 94883 45678',
      labBase: 'Embedded Robotics Lab & RF Bench (Mech 2nd Floor)',
      status: 'ACTIVE IN EMBEDDED LAB',
      powers: [
        'Embedded Firmware Safety Audits & CAN-bus Protocol Sign-off',
        'ROS2 DDS Network Architecture & Latency Verification',
        'High-Current 24V LiFePO4 Power Bus Protection Clearance',
        'Edge AI YOLOv8 Perception Model Benchmarking'
      ],
      avatarUrl: '/assets/images/team-lead.jpg'
    },
    sprintPoints: [
      { sprint: 'Sprint 1', focus: 'Micro-ROS Architecture & Motor Drivers', target: 20, actual: 20, completed: true },
      { sprint: 'Sprint 2', focus: 'Kinematic 6-DOF Manipulator Modeling', target: 40, actual: 38, completed: true },
      { sprint: 'Sprint 3', focus: 'NVIDIA Jetson Edge Vision Deployment', target: 60, actual: 58, completed: true },
      { sprint: 'Sprint 4', focus: '24V High-Current Battery BMS Assembly', target: 75, actual: 74, completed: true },
      { sprint: 'Sprint 5', focus: 'Field AGV Obstacle Avoidance Trials', target: 90, actual: 78, current: true },
      { sprint: 'Sprint 6', focus: 'National Robotics Finals', target: 100, actual: 0 }
    ],
    subsystems: [
      { name: 'ROS2 Humble Autonomous Nav Stack', pct: 82, status: 'DDS Benchmarked', leadComponent: 'Nav2 Pipeline on Ubuntu 22.04' },
      { name: '6-DOF Precision Kinematic Arm', pct: 72, status: 'Servo Calibrated', leadComponent: 'Dynamixel XM430 Smart Servos' },
      { name: 'NVIDIA Jetson Orin NX Edge AI Vision', pct: 76, status: 'YOLOv8 Deployed', leadComponent: '30 FPS TensorRT Edge Inference' },
      { name: '24V High-Current Power Bus & BMS', pct: 85, status: 'Protection Verified', leadComponent: '24V 40Ah LiFePO4 Pack • CAN BMS' }
    ],
    budget: {
      allocated: 170000,
      spent: 86000,
      liquidRemaining: 84000,
      primaryVendors: ['Festo India Industrial Automation', 'Waveshare Electronics', 'Phillips Machine Tools']
    },
    milestones: [
      { title: 'ROS2 Packet Latency & Camera Sync Benchmarking', date: '2026-11-29', daysRemaining: 'In 8 Days', subsystem: 'Embedded Controls' },
      { title: 'AgriFlex Autonomous Navigation Field Test', date: '2026-12-20', daysRemaining: 'In 29 Days', subsystem: 'Field Navigation' },
      { title: 'All-India Robotics & Automation Challenge', date: '2027-03-05', daysRemaining: 'In 104 Days', subsystem: 'National Robotics' }
    ],
    specs: [
      { label: 'Compute Core', value: 'NVIDIA Jetson Orin NX (20W Edge AI)' },
      { label: 'Robotics Framework', value: 'ROS2 Humble • Micro-ROS STM32' },
      { label: 'Kinematic Arm', value: '6-DOF Manipulator • Dynamixel Servos' },
      { label: 'Energy Source', value: '24V 40Ah LiFePO4 • Custom CAN BMS' }
    ]
  }
};

/**
 * Loads current division intelligence from localStorage with fallback to default
 */
export const loadDivisionIntelligence = (): Record<DivisionId, DivisionTeamData> => {
  if (typeof window === 'undefined') return INITIAL_DIVISIONS_DATA;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      // Ensure all 3 divisions exist
      return {
        aeris: parsed.aeris || INITIAL_DIVISIONS_DATA.aeris,
        velocis: parsed.velocis || INITIAL_DIVISIONS_DATA.velocis,
        ignis: parsed.ignis || INITIAL_DIVISIONS_DATA.ignis
      };
    }
  } catch (err) {
    console.warn('Failed to parse division intelligence from storage, using initial defaults:', err);
  }
  return INITIAL_DIVISIONS_DATA;
};

/**
 * Saves division intelligence to localStorage and dispatches a window event
 */
export const saveDivisionIntelligence = (data: Record<DivisionId, DivisionTeamData>): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    window.dispatchEvent(new CustomEvent('phoenix-division-update', { detail: data }));
  } catch (err) {
    console.error('Failed to save division intelligence:', err);
  }
};

/**
 * Updates a single division's team data
 */
export const updateDivisionTeamData = (
  divisionId: DivisionId,
  updatedData: Partial<DivisionTeamData>
): Record<DivisionId, DivisionTeamData> => {
  const current = loadDivisionIntelligence();
  const existing = current[divisionId] || INITIAL_DIVISIONS_DATA[divisionId];
  current[divisionId] = {
    ...existing,
    ...updatedData
  };
  saveDivisionIntelligence(current);
  return current;
};
