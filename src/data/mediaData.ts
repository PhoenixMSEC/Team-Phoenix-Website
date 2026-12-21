export interface MediaArticle {
  id: string;
  slug: string;
  title: string;
  kicker: string;
  category: 'Build Logs & Engineering' | 'Track & Competition' | 'Workshop Stories' | 'Press Releases';
  date: string;
  readTime: string;
  author: {
    name: string;
    role: string;
    division?: string;
  };
  heroImage: string;
  summary: string;
  content: string[];
  telemetryHighlights?: { label: string; value: string }[];
  tags: string[];
}

export const MEDIA_ARTICLES: MediaArticle[] = [
  {
    id: "baja-dynamic-endurance-2026",
    slug: "velocis-baja-atv-endurance-braking-benchmark",
    title: "TRACK REPORT: Velocis BAJA ATV Completes 4-Hour Dynamic Endurance & Braking Validation",
    kicker: "TRACK TELEMETRY DISPATCH",
    category: "Track & Competition",
    date: "November 14, 2026",
    readTime: "5 min read",
    author: {
      name: "Velocis Vehicle Dynamics Cluster",
      role: "Lead Dynamics & Powertrain Team",
      division: "Velocis Ground Mobility"
    },
    heroImage: "/assets/images/events-pitlane-bg.png",
    summary: "At the dedicated test circuit, the 2026 Velocis BAJA ATV logged 140 continuous laps over a rigorous 4-hour test window, validating suspension kinematics, brake rotor heat dissipation, and drivetrain reliability under intense dynamic load.",
    content: [
      "Early Saturday morning, the Velocis division mobilized to our designated off-road test circuit for the critical Phase-3 Endurance & Thermal Validation run. The objective was clear: subject the newly fabricated double-wishbone suspension and 4-wheel hydraulic disc brake assembly to prolonged cyclical stress without pit intervention.",
      "Throughout the 240-minute trial, live telemetry was captured using our custom onboard ESP32-CAN logger. Suspension potentiometer sensors recorded front damper excursions peaking at 182mm during washboard obstacle runs, with zero bottom-out cavitation across the 14-stage Fox Float coilovers.",
      "Braking performance under competition conditions was benchmarked through ten consecutive 60 km/h to dead-stop tests. Infrared pyrometer readings recorded front rotor temperatures stabilizing at 265°C with no perceptible pedal fade or fluid vaporization. Driver input feedback confirmed balanced 62/38 front-to-rear hydraulic bias.",
      "The drivetrain assembly, incorporating our custom CNC-machined reduction gearbox paired with a Briggs & Stratton M-20 competition power plant, exhibited continuous oil bath temperatures below 88°C, validating our revised lubrication recirculation baffle design.",
      "With endurance validation successfully signed off by our faculty mentors, the Velocis team transitions immediately to weight-optimization and driver cockpit ergonomics in preparation for BAJA SAEINDIA 2027 technical inspection."
    ],
    telemetryHighlights: [
      { label: "Laps Logged", value: "140 Laps" },
      { label: "Max Damper Travel", value: "182 mm" },
      { label: "Peak Brake Temp", value: "265 °C" },
      { label: "Drivetrain Oil Temp", value: "88 °C" }
    ],
    tags: ["BAJA SAEINDIA", "Velocis", "Vehicle Dynamics", "Telemetry", "Endurance Testing"]
  },
  {
    id: "aeris-composite-uav-nidar",
    slug: "aeris-designing-3-2m-span-carbon-composite-uav",
    title: "Aeris Division: Designing a 3.2m Span Long-Endurance Carbon-Composite UAV for NIDAR 2027",
    kicker: "// AERONAUTICAL R&D WHITE PAPER",
    category: "Build Logs & Engineering",
    date: "November 08, 2026",
    readTime: "7 min read",
    author: {
      name: "Aeris Aerodynamics & Avionics Guild",
      role: "Aeronautical Design Cluster",
      division: "Aeris Aerospace"
    },
    heroImage: "/assets/images/clean-mepco-building.jpg",
    summary: "How the Aeris division leveraged Ansys Fluent CFD and vacuum-assisted resin transfer molding (VARTM) to engineer a high-lift, long-endurance autonomous UAV with an operational radius exceeding 45 kilometers.",
    content: [
      "Designing for the national benchmark autonomous defense challenge (NIDAR) demands unprecedented aerodynamic efficiency, payload stability, and structural rigidity. The Aeris team commenced development with over 40 parametric airfoil iterations simulated within Ansys Fluent.",
      "The selected high-lift low-Reynolds profile achieves a maximum lift-to-drag ratio (L/D) of 19.4 at a cruising velocity of 22 m/s. Computational fluid dynamics verified attached laminar boundary layer flow across 68% of the upper wing surface prior to transition.",
      "To satisfy the stringent 14.5 kg MTOW constraint while carrying a 3.5 kg multi-spectral gimbal sensor payload, our structures team fabricated a full carbon-fiber sandwich wing featuring a high-density Rohacell foam core. The wing spars utilize high-modulus unidirectional carbon roving, autoclave-cured under 4 bar pressure in our collegiate composite lab.",
      "Static wing-tip load testing validated structural survival at +4.5g and -2.2g limits with maximum wingtip deflection remaining within 85mm. Avionics integration incorporates redundant PX4 Cube Orange autopilots with dual GPS RTK modules yielding centimeter-level navigational precision.",
      "Ground taxi and autonomous catapult launch trials commence next week on the college airstrip test corridor."
    ],
    telemetryHighlights: [
      { label: "Wingspan", value: "3.2 m" },
      { label: "Max L/D Ratio", value: "19.4" },
      { label: "G-Load Limit", value: "+4.5g / -2.2g" },
      { label: "Telemetry Range", value: "45 km" }
    ],
    tags: ["Aeris", "UAV", "Ansys Fluent", "CFD", "Composites", "Autonomous Avionics"]
  },
  {
    id: "phoenix-rebirth-heritage",
    slug: "the-rebirth-how-50-engineers-revived-team-phoenix",
    title: "The Rebirth: How 50+ Engineers Revived Team Phoenix at Mepco Schlenk Engineering College",
    kicker: "// CHAPTER HERITAGE & INSTITUTIONAL MILESTONE",
    category: "Workshop Stories",
    date: "October 29, 2026",
    readTime: "6 min read",
    author: {
      name: "Team Directorate & Faculty Mentors",
      role: "SAEINDIA Collegiate Chapter Leads",
      division: "Team Phoenix Guild"
    },
    heroImage: "/assets/images/about-mepco-ref.jpg",
    summary: "From the pioneering founding of the SAEINDIA Collegiate Club in 2005 to our comprehensive revival in 2026: uniting mechanical, electronics, and autonomous engineering under one banner.",
    content: [
      "In 2005, student engineers at Mepco Schlenk Engineering College (Autonomous), Sivakasi founded what would become one of the most decorated collegiate engineering chapters in southern India. Over fifteen consecutive years, our alumni secured 60+ national awards across BAJA, student design symposiums, and innovation conclaves.",
      "Following the institutional hiatus of the early 2020s, a unified cohort of multidisciplinary students gathered in 2026 with a bold shared mission: not simply to restore previous capabilities, but to radically transform the club into a modern autonomous engineering guild.",
      "The revived entity was christened TEAM PHOENIX. Three specialized divisions were established: Aeris for aerial systems and UAV autonomy; Velocis for competition vehicle dynamics and ground mobility; and Ignis for robotics, perception, and cyber-physical systems.",
      "Backed by decisive backing from college management, dedicated workshop square footage in the mechanical engineering block was renovated, precision CNC equipment was commissioned, and licenses for simulation tools including SOLIDWORKS and Ansys were secured.",
      "Today, more than 50 active student members collaborate across departmental boundaries every evening, turning technical concepts into competition-winning hardware. The flame has been reignited."
    ],
    telemetryHighlights: [
      { label: "Founding Era", value: "2005" },
      { label: "Chapter Revival", value: "2026" },
      { label: "Active Members", value: "50+ Engineers" },
      { label: "Collegiate Divisions", value: "3 Guilds" }
    ],
    tags: ["Heritage", "Mepco Schlenk", "SAEINDIA", "Team Phoenix", "Student Chapter"]
  },
  {
    id: "ignis-slam-rover-autonomy",
    slug: "ignis-robotics-vision-slam-multi-terrain-path-planning",
    title: "Ignis Robotics: Vision-Based SLAM and Multi-Terrain Path Planning for Autonomous Rovers",
    kicker: "// ROBOTICS & CYBER-PHYSICAL SYSTEMS",
    category: "Build Logs & Engineering",
    date: "October 22, 2026",
    readTime: "6 min read",
    author: {
      name: "Ignis Autonomous Systems Lead",
      role: "Computer Vision & Controls Guild",
      division: "Ignis Robotics"
    },
    heroImage: "/assets/images/clean-mepco-building.jpg",
    summary: "A deep dive into our ROS2 Humble perception stack, stereo depth filtering, and TEB local planner implementation running onboard an NVIDIA Jetson Orin compute unit.",
    content: [
      "Operating an autonomous ground robot over unmapped outdoor gravel, loose sand, and obstacle-dense terrain presents formidable localization and control challenges. The Ignis division has spent the last eight weeks developing a real-time perception pipeline designed to function in GPS-denied environments.",
      "The sensor payload comprises an Intel RealSense D435i stereo depth camera, an Ouster 32-beam 3D LiDAR, and high-frequency IMU fusion via an extended Kalman filter (EKF). Compute is handled by an onboard NVIDIA Jetson Orin Nano running Ubuntu 22.04 LTS and ROS2 Humble.",
      "For simultaneous localization and mapping (SLAM), we implemented RTAB-Map alongside Cartographer 3D. Loop closure detection consistently achieves sub-3cm drift over 500-meter traverse loops across the campus sports complex.",
      "Path planning utilizes the Timed Elastic Band (TEB) local planner optimized for non-holonomic skid-steer kinematics. Planetary DC hub motors delivering 18 Nm peak torque per wheel allow the rover to climb 35° inclines with zero wheel slip detected.",
      "The rover platform serves as the autonomous testbed for future exploration and inspection undertakings across our college campus."
    ],
    telemetryHighlights: [
      { label: "Compute Unit", value: "Jetson Orin" },
      { label: "SLAM Drift", value: "< 3 cm / 500m" },
      { label: "Max Incline", value: "35 Degrees" },
      { label: "Peak Torque", value: "18 Nm / wheel" }
    ],
    tags: ["Ignis", "Robotics", "ROS2", "SLAM", "NVIDIA Jetson", "LiDAR"]
  },
  {
    id: "baja-saeindia-2027-entry",
    slug: "press-release-team-phoenix-confirms-entry-baja-saeindia-2027",
    title: "Press Release: Team Phoenix Confirms Official Entry for BAJA SAEINDIA 2027",
    kicker: "// OFFICIAL PRESS RELEASE & ANNOUNCEMENT",
    category: "Press Releases",
    date: "October 15, 2026",
    readTime: "3 min read",
    author: {
      name: "Office of the Collegiate Chapter Secretary",
      role: "SAEINDIA Chapter Operations",
      division: "Institutional Relations"
    },
    heroImage: "/assets/images/events-pitlane-bg.png",
    summary: "TEAM PHOENIX has officially registered its multi-division roster for the BAJA SAEINDIA 2027 student engineering challenge, marking our formal return to the national competitive circuit.",
    content: [
      "SIVAKASI, INDIA — TEAM PHOENIX, the official collegiate engineering club of Mepco Schlenk Engineering College (Autonomous), today formally announced its confirmed entry in the premier BAJA SAEINDIA 2027 national collegiate challenge.",
      "The team’s registration was finalized with the SAEINDIA Western Section organizing committee, enrolling a 30-member engineering contingent spanning vehicle design, chassis fabrication, transmission tuning, brake systems, electrical harnesses, and safety telemetry.",
      "Dr. S. Aravind, Faculty Advisor of the chapter, commented: 'The students of Team Phoenix have demonstrated rigorous adherence to automotive engineering principles. Their simulations in SOLIDWORKS and structural validation in Ansys reflect industrial-grade precision. We are confident in a commanding showing at the 2027 event.'",
      "The team now moves into the Phase-1 Preliminary Virtual Design Review (PVDR), where judges from leading automotive OEMs will scrutinize CAD models, failure mode effects analysis (FMEA), and cost reports.",
      "Corporate partners and alumni wishing to track the team’s progress or contribute tooling and sponsorship can connect via our newly launched partnerships portal."
    ],
    telemetryHighlights: [
      { label: "Competition", value: "BAJA SAEINDIA" },
      { label: "Registered Engineers", value: "30 Roster" },
      { label: "Next Milestone", value: "PVDR Review" },
      { label: "Host College", value: "Mepco Schlenk" }
    ],
    tags: ["Press Release", "BAJA SAEINDIA", "SAEINDIA", "Mepco Schlenk", "National Benchmark"]
  },
  {
    id: "roll-cage-fea-solidworks-ansys",
    slug: "finite-element-analysis-2027-tubular-roll-cage",
    title: "CAD to Steel: Finite Element Analysis of the 2027 Tubular Roll Cage in SOLIDWORKS & Ansys",
    kicker: "// STRUCTURAL CRASHWORTHINESS & FEA",
    category: "Build Logs & Engineering",
    date: "October 05, 2026",
    readTime: "8 min read",
    author: {
      name: "Chassis & Crashworthiness Guild",
      role: "Structural Analysis Division",
      division: "Velocis Ground Mobility"
    },
    heroImage: "/assets/images/clean-mepco-building.jpg",
    summary: "An engineering breakdown of front impact, side impact, and rollover stress simulations conducted on our tubular steel spaceframe, ensuring complete compliance with SAE technical regulations.",
    content: [
      "The roll cage is the structural backbone of any competition vehicle and the primary safety envelope for the driver. For the 2027 chassis iteration, our structural team evaluated over fifteen chassis geometry iterations modeled in SOLIDWORKS.",
      "Material selection was standardized on cold-drawn seamless structural steel tubing with an outer diameter of 25.4mm and 1.65mm wall thickness for primary members, yielding a yield tensile strength of 460 MPa and ultimate tensile strength of 560 MPa.",
      "Finite Element Analysis (FEA) simulations were executed in Ansys Mechanical applying stringent SAE rulebook load cases:",
      "1. Frontal Impact: A 4.0g deceleration impact force of 12,000 N applied to the front bumper nodes resulted in maximum von Mises stress of 342 MPa, well below yield, with zero intrusion into the driver footbox.",
      "2. Roll Hoop Lateral Crush: A 15,000 N lateral load applied to the main roll hoop showed an elastic deflection of only 14.2mm with an overall safety factor of 1.48.",
      "3. Torsional Rigidity: Twist test simulations between front and rear suspension mounting hardpoints yielded a torsional stiffness of 1,840 Nm/degree, providing an ultra-stiff baseline for suspension tuning.",
      "Physical tube notching, TIG welding, and dimensional jig fixture assembly are currently in progress in workshop Bay 4."
    ],
    telemetryHighlights: [
      { label: "Material", value: "Seamless Steel" },
      { label: "Safety Factor", value: "1.48 Min" },
      { label: "Torsional Stiffness", value: "1,840 Nm/deg" },
      { label: "Front Impact Load", value: "12,000 N" }
    ],
    tags: ["FEA", "Ansys Mechanical", "SOLIDWORKS", "Chassis", "Roll Cage", "Crash Safety"]
  }
];
