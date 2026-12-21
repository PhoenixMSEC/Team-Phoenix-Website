import { Competition } from '../types';

export const COMPETITIONS_DATA: Competition[] = [
  {
    id: "nidar",
    name: "NIDAR — National Defense Autonomous Robotics",
    organizingBody: "Defense & Strategic Innovation Ecosystems",
    divisionId: "ignis",
    divisionName: "PHOENIX IGNIS & MULTIDISCIPLINARY CLUSTER",
    category: "robotics",
    overview: "NIDAR challenges university engineering teams to engineer rugged, intelligent robotic systems capable of navigating GPS-denied tactical terrains, identifying operational targets, and completing autonomous obstacle navigation missions.",
    engineeringActivities: [
      "Rugged all-weather mechanical chassis design and vibration damping",
      "Low-latency real-time Edge-AI computer vision for obstacle and target identification",
      "Sensor fusion incorporating LiDAR, stereo vision, and high-precision IMUs",
      "Fail-safe wireless telemetry links with automated autonomous return protocols"
    ],
    learningOutcomes: [
      "Mastery of ROS 2 multi-node architectural design",
      "Field validation under adverse environmental lighting and surface dust",
      "Embedded PCB development for high-power robotic motor drivers",
      "Interdisciplinary systems engineering bridging electronics and mechanical design"
    ],
    participationStatus: "Active Design Phase & Subsystem Benchmarking",
    image: "/assets/images/project-nidar.png",
    verifiedNotes: "Subsystem design benchmarks validated; participation schedule subject to published national defense event calendar."
  },
  {
    id: "formula-bharat",
    name: "Formula Bharat — Formula Student India",
    organizingBody: "Curiosum Tech & Formula Student India Advisory Board",
    divisionId: "velocis",
    divisionName: "PHOENIX VELOCIS",
    category: "mobility",
    overview: "Formula Bharat is an engineering design competition that challenges collegiate engineering teams to conceive, design, simulate, and fabricate a single-seat formula-style race vehicle, evaluated across engineering design, cost efficiency, business presentation, and dynamic track tests.",
    engineeringActivities: [
      "Torsional stiffness modeling of tubular space-frame chassis",
      "Double wishbone suspension kinematics and damper curve matching",
      "Aerodynamic package CFD optimization for balanced downforce-to-drag ratio",
      "Structural FEA validation of safety-critical uprights, hubs, and pedal assemblies"
    ],
    learningOutcomes: [
      "Rigorous adherence to international Formula Student technical rulebooks",
      "Advanced vehicle dynamics simulation using OptimumLap and MATLAB",
      "Design for Manufacturability (DFM) using precision CNC and TIG welding",
      "Comprehensive engineering documentation and design defense preparation"
    ],
    participationStatus: "Engineering Design Review & Virtual Simulation Stage",
    image: "/assets/images/project-formula-bharat.png",
    verifiedNotes: "Design submission preparation active; physical prototype roll-out planned contingent upon corporate sponsorship milestones."
  },
  {
    id: "sae-baja",
    name: "BAJA SAEINDIA — All-Terrain Vehicle Challenge",
    organizingBody: "SAEINDIA National BAJA Organizing Committee",
    divisionId: "velocis",
    divisionName: "PHOENIX VELOCIS // SAEINDIA CHAPTER",
    category: "mobility",
    overview: "BAJA SAEINDIA pits student engineering teams against severe off-road environments. Teams must design and fabricate an all-terrain vehicle (ATV) capable of enduring deep mud, rock crawls, suspension torture tracks, and grueling multi-hour endurance races.",
    engineeringActivities: [
      "Roll cage structural analysis complying with strict SAE crashworthiness regulations",
      "Long-travel independent front suspension (IFS) geometry and multi-link rear setups",
      "Custom Continuously Variable Transmission (CVT) tuning and custom reduction gearbox design",
      "Mud-ingress sealed braking calipers and dual-circuit hydraulic safety lines"
    ],
    learningOutcomes: [
      "Deep understanding of dynamic impact loads and fatigue life estimation",
      "Mastery of off-road vehicle telemetry and temperature monitoring",
      "Workshop team leadership, machining discipline, and rapid trackside repair",
      "Comprehensive vehicle testing on simulated rugged terrain courses"
    ],
    participationStatus: "Historical Chapter Legacy & Ongoing Design Refresh",
    image: "/assets/images/vehicle-velocis-chassis.jpeg",
    verifiedNotes: "Rooted in Mepco SAE Collegiate Chapter legacy since 2005; ongoing platform iterations for upcoming competitive cycles."
  },
  {
    id: "rc-car-national",
    name: "National RC Car Engineering Championship",
    organizingBody: "Federation of Model Auto Racing / National RC Committees",
    divisionId: "ignis",
    divisionName: "PHOENIX IGNIS",
    category: "robotics",
    overview: "Competitive engineering series challenging collegiate innovators to build high-performance 1:10 and 1:8 scaled racing platforms, exploring extreme power-to-weight ratios, scaled aerodynamics, and telemetry-guided chassis tuning.",
    engineeringActivities: [
      "Chassis flex tuning using carbon fiber weave orientations and aluminum stiffeners",
      "High-power brushless motor electronic speed controller (ESC) timing curves",
      "Telemetry streaming of brushless RPM, battery pack current draw, and tire temps",
      "Micro differential gear setup with varying silicone oil viscosities for grip optimization"
    ],
    learningOutcomes: [
      "Rapid iterative prototyping with low capital turnaround time",
      "Hands-on intuition for suspension damping, toe, camber, and caster angles",
      "High-discharge LiPo battery safety protocols and preventative maintenance",
      "Foundational hardware pipeline preparing junior engineers for full-scale vehicle teams"
    ],
    participationStatus: "Active Testing & Driver Tuning",
    image: "/assets/images/embedded-ignis-core.png",
    verifiedNotes: "Serving as the premier foundational vehicle dynamics training ground within Phoenix Ignis."
  },
  {
    id: "aerothon",
    name: "Aerothon — Unmanned Aerial Systems Challenge",
    organizingBody: "SAEINDIA Aerospace Forum",
    divisionId: "aeris",
    divisionName: "PHOENIX AERIS",
    category: "aerial",
    overview: "Aerothon is an aerospace design and flight challenge evaluating collegiate teams on mission-oriented UAV missions: payload drop accuracy, aerodynamic payload-to-weight fraction, and autonomous fail-safe trajectory execution.",
    engineeringActivities: [
      "Airfoil selection and computational 3D wing polar curve analysis",
      "Lightweight composite sandwich construction utilizing balsa core and glass fiber",
      "Autonomous payload drop mechanism with gyro-compensated release timing",
      "Avionics programming with automated return-to-launch (RTL) trigger logic"
    ],
    learningOutcomes: [
      "Deep integration of aerodynamics, structural flight loads, and electronic control",
      "Regulatory compliance under Directorate General of Civil Aviation (DGCA) collegiate flight limits",
      "Real-world flight test methodology and post-flight telemetry analytics",
      "Rapid repair and structural composite field patching under competition pressure"
    ],
    participationStatus: "Aerodynamic Simulation & Flight Mechanics Benchmarking",
    image: "/assets/images/uav-flight-system.png",
    verifiedNotes: "Simulation benchmarks active; flight qualification scheduled per SAEINDIA Aerospace announcements."
  }
];
