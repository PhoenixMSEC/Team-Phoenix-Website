import { CareerRole } from '../types';

export const CAREER_ROLES_DATA: CareerRole[] = [
  {
    id: "aerodynamics-team",
    title: "Aerodynamics & Flight Dynamics Engineer",
    divisionId: "aeris",
    divisionName: "PHOENIX AERIS",
    employmentType: "Student Engineering Team",
    location: "Mepco Schlenk Engineering College // UAV Lab",
    status: "Open for Recruitment",
    summary: "Lead the computational fluid dynamics (CFD) modeling, airfoil selection, and flight stability optimization for both fixed-wing UAVs and multi-rotor aerial platforms.",
    responsibilities: [
      "Conduct 2D and 3D aerodynamic simulations on airfoils and full airframe models using ANSYS Fluent / OpenFOAM.",
      "Design and optimize carbon-composite wing spars, fuselage contours, and control surfaces for minimal drag.",
      "Calculate flight envelopes, wing loading parameters, stall margins, and stability derivatives.",
      "Collaborate with avionics engineers to tune PID controller gains based on aerodynamic responsiveness.",
      "Participate in physical wind tunnel test sessions and real-world flight test data validation."
    ],
    requirements: [
      "Strong foundation in fluid mechanics, boundary layer physics, and aerodynamic forces.",
      "Proficiency with 3D CAD modeling (SolidWorks / Fusion 360) and surface meshing.",
      "Familiarity with CFD post-processing and pressure coefficient interpretation.",
      "High attention to structural weight budgets and precision composite fabrication."
    ],
    eligibility: "Undergraduate students in Mechanical, Aeronautical, or related engineering branches (Years 1 to 3)."
  },
  {
    id: "vehicle-design-team",
    title: "Chassis & Vehicle Dynamics Engineer",
    divisionId: "velocis",
    divisionName: "PHOENIX VELOCIS",
    employmentType: "Student Engineering Team",
    location: "Mepco Schlenk Engineering College // Mechanical Workshop",
    status: "Open for Recruitment",
    summary: "Engineer safety-critical tubular chassis structures, suspension kinematics, and drivetrain assemblies for national student motorsport platforms.",
    responsibilities: [
      "Model tubular space-frame chassis and simulate torsional rigidity and impact crashworthiness in ANSYS Mechanical.",
      "Design double-wishbone suspension geometry optimizing roll center, camber gain, and bump steer.",
      "Perform topological optimization on CNC-machined wheel hubs, uprights, and steering bell-cranks.",
      "Develop brake hydraulic calculations, master cylinder bore sizing, and thermal dissipation models.",
      "Support on-track vehicle telemetry logging and damper shock curve tuning."
    ],
    requirements: [
      "Rigorous understanding of statics, mechanics of materials, and machine design principles.",
      "Proficiency in parametric 3D CAD modeling and finite element stress analysis (FEA).",
      "Hands-on enthusiasm for automotive systems, kinematics, and motorsport regulations.",
      "Ability to interpret technical drawings and geometric dimensioning & tolerancing (GD&T)."
    ],
    eligibility: "Undergraduate students in Mechanical, Mechatronics, or Automobile Engineering (Years 1 to 3)."
  },
  {
    id: "manufacturing-fabrication-team",
    title: "Manufacturing & Precision Fabrication Specialist",
    divisionId: "ecosystem",
    divisionName: "TEAM PHOENIX CENTRAL WORKSHOP",
    employmentType: "Student Engineering Team",
    location: "Mepco Schlenk Engineering College // Machine & Welding Shop",
    status: "Open for Recruitment",
    summary: "Transform CAD models into physical reality through precision TIG welding, lathe turning, CNC milling, sheet metal bending, and composite wet layup.",
    responsibilities: [
      "Execute precision notched tube fitting and TIG welding of vehicle space-frames.",
      "Operate manual and CNC machine tools to produce high-tolerance aluminum and steel hardware.",
      "Prepare silicone, epoxy, and carbon fiber vacuum-bagged composite layups for aerodynamic shells.",
      "Design custom welding jigs, assembly fixtures, and quality inspection templates.",
      "Enforce strict workshop safety protocols, machine maintenance, and material inventory management."
    ],
    requirements: [
      "Direct passion for hands-on fabrication, shop tools, and precision measurement instruments.",
      "Familiarity with metal joining techniques, heat-affected zones, and distortion management.",
      "Disciplined adherence to personal protective equipment (PPE) and workshop safety norms.",
      "Willingness to spend intensive build hours turning virtual blueprints into functional machines."
    ],
    eligibility: "Open to motivated students across all engineering branches with verified workshop enthusiasm."
  },
  {
    id: "embedded-systems-team",
    title: "Embedded Systems & Firmware Engineer",
    divisionId: "ignis",
    divisionName: "PHOENIX IGNIS",
    employmentType: "Student Engineering Team",
    location: "Mepco Schlenk Engineering College // Electronics & Robotics Lab",
    status: "Open for Recruitment",
    summary: "Architect the electronic brain of TEAM PHOENIX: custom PCB layouts, sensor integration, real-time control firmware, and CAN-bus telemetry networks.",
    responsibilities: [
      "Develop embedded C/C++ firmware on STM32 (ARM Cortex-M), ESP32, and PIC microcontrollers.",
      "Design multi-layer printed circuit boards (PCBs) in KiCad adhering to EMC/EMI best practices.",
      "Implement sensor fusion algorithms (Kalman filter) for IMUs, GPS, encoders, and LiDAR units.",
      "Build CAN-bus and telemetry broadcasting networks for real-time live telemetry display.",
      "Diagnose hardware anomalies with oscilloscopes, logic analyzers, and digital multimeters."
    ],
    requirements: [
      "Solid understanding of electronic circuits, microcontrollers, and communication buses (SPI, I2C, UART, CAN).",
      "Proficiency in embedded C/C++ programming and interrupt-driven firmware architecture.",
      "Hands-on experience with soldering, wire harnessing, and electronic bench instrumentation.",
      "Familiarity with battery safety and power electronics switching circuitry."
    ],
    eligibility: "Undergraduate students in EEE, ECE, Mechatronics, CSE, or Mechanical Engineering."
  },
  {
    id: "software-autonomous-team",
    title: "Autonomous Navigation & Robotics Software Engineer",
    divisionId: "ignis",
    divisionName: "PHOENIX IGNIS // INTERDISCIPLINARY",
    employmentType: "Student Engineering Team",
    location: "Mepco Schlenk Engineering College // AI & Compute Lab",
    status: "Rolling Applications",
    summary: "Develop perception, simultaneous localization and mapping (SLAM), and path-planning algorithms for autonomous ground and aerial systems.",
    responsibilities: [
      "Implement ROS 2 navigation stacks for autonomous obstacle avoidance and trajectory generation.",
      "Optimize deep-learning computer vision models (YOLO / MobileNet) for real-time edge TPU deployment.",
      "Develop simulation models in Gazebo and Isaac Sim to validate control logic before hardware deployment.",
      "Build ground control station graphical user interfaces (GUIs) for mission tracking and logging."
    ],
    requirements: [
      "Proficiency in Python and C++ in a Linux (Ubuntu) environment.",
      "Familiarity with ROS / ROS 2 fundamentals and computer vision libraries (OpenCV).",
      "Understanding of coordinate transforms, kinematics, and state estimation algorithms."
    ],
    eligibility: "Undergraduate students in CSE, IT, AI&DS, ECE, or Mechatronics."
  }
];
