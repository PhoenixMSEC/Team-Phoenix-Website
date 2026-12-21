import { Division } from '../types';

/**
 * PHOENIX IGNIS CHARTER CONFIGURATION:
 * Toggle between 'rc_foundational' (Home page version: RC, robotics, embedded, foundational prototyping)
 * and 'propulsion_energy' (Divisions page version: combustion, thermal systems, power conversion).
 * By default, set to 'rc_foundational' as highlighted in the latest collegiate charter,
 * with propulsion & energy preserved as an active research sub-track.
 */
export const ACTIVE_IGNIS_CHARTER_MODE: 'rc_foundational' | 'propulsion_energy' = 'rc_foundational';

export const DIVISIONS_DATA: Division[] = [
  {
    id: "aeris",
    name: "PHOENIX AERIS",
    codename: "AERIS // 01",
    tagline: "Aerial Systems & Aerospace Engineering",
    leadDomain: "Aerospace, UAV Architecture & Autonomous Flight",
    shortDescription: "Advancing unmanned aerial platforms, autonomous drone flight dynamics, avionics telemetry, and aerospace research through simulation and real-world flight test regimes.",
    detailedDescription: "PHOENIX AERIS is the dedicated aerospace and aerial systems cluster of TEAM PHOENIX. Focused on UAV development, aerodynamic profile optimization, embedded flight control systems, and mission-critical aerial robotics, AERIS bridges computational fluid dynamics with field-validated flight execution.",
    technicalRemit: [
      "Unmanned Aerial Vehicle (UAV) Airframe Design & Fabrication",
      "Aerodynamics & Computational Fluid Dynamics (CFD)",
      "Avionics, Flight Controllers & Real-Time Telemetry Systems",
      "Autonomous Navigation, GPS-Denied Waypointing & Perching Mechanisms",
      "Electric Propulsion, Motor Dynamics & Power Envelope Testing",
      "Sensor Fusion (LiDAR, Optical Flow, IMU) for Precision Guidance"
    ],
    keyTechnologies: [
      "PX4 / ArduPilot Autopilots",
      "Carbon Fiber Composite Fabrication",
      "MATLAB Simulink Flight Mechanics",
      "Brushless Outrunner Optimization",
      "Custom PCB Avionics Power Distribution"
    ],
    image: "/assets/images/uav-flight-system.png",
    accentColor: "#F26A21"
  },
  {
    id: "velocis",
    name: "PHOENIX VELOCIS",
    codename: "VELOCIS // 02",
    tagline: "Vehicle Engineering & Intelligent Mobility",
    leadDomain: "Ground Mobility, Chassis Dynamics & Powertrain Architecture",
    shortDescription: "Engineering high-performance ground mobility systems, space-frame chassis structures, suspension kinematics, and electric vehicle powertrain integration.",
    detailedDescription: "PHOENIX VELOCIS spearheads the automotive, motorsport, and intelligent ground vehicle engineering within TEAM PHOENIX. Leveraging rigorous finite element analysis (FEA), vehicle dynamics simulation, and precision workshop fabrication, VELOCIS competes in national engineering design challenges including SAE BAJA and Formula Bharat.",
    technicalRemit: [
      "Chassis Space-Frame Design, Ergonomics & Impact Attenuation",
      "Suspension Kinematics, Double-Wishbone Geometry & Damper Tuning",
      "Drivetrain Engineering, Differential Tuning & Custom Hub Assemblies",
      "Electric Vehicle (EV) Battery Packaging & Thermal Management",
      "Braking Systems Calculation, Bias Distribution & Hydraulic Circuitry",
      "Autonomous Ground Vehicle (AGV) Steering & Path-Planning Actuation"
    ],
    keyTechnologies: [
      "SolidWorks / ANSYS Mechanical FEA",
      "High-Strength Tubular Spaceframe Welding",
      "CAN-bus Vehicle Telemetry Network",
      "Regenerative Braking Integration",
      "Brake Dynamometer Validation"
    ],
    image: "/assets/images/vehicle-velocis-chassis.jpeg",
    accentColor: "#FF8C38"
  },
  {
    id: "ignis",
    name: "PHOENIX IGNIS",
    codename: "IGNIS // 03",
    tagline: ACTIVE_IGNIS_CHARTER_MODE === 'rc_foundational' 
      ? "Robotics, RC Platforms & Foundational Prototyping"
      : "Propulsion, Thermal Systems & Advanced Power Platforms",
    leadDomain: ACTIVE_IGNIS_CHARTER_MODE === 'rc_foundational'
      ? "Embedded Intelligence, RC Engineering & Rapid Prototyping"
      : "Advanced Propulsion, Thermal Dynamics & Energy Systems",
    shortDescription: ACTIVE_IGNIS_CHARTER_MODE === 'rc_foundational'
      ? "Fostering multidisciplinary embedded control, RC scaling platforms, micro-avionics, sensor networks, and foundational engineering prototyping across the ecosystem."
      : "Researching propulsion systems, thermal management, energy conversion, and hybrid-battery architectures for next-generation mobility and aerial platforms.",
    detailedDescription: ACTIVE_IGNIS_CHARTER_MODE === 'rc_foundational'
      ? "PHOENIX IGNIS serves as the core technical engine and rapid-prototyping launchpad of TEAM PHOENIX. Focusing on RC engineering platforms, robotics actuation, embedded microcontroller firmware, sensor integration, and foundational workshop experimentation, IGNIS equips multidisciplinary student members with hands-on technical skills before deploying them onto national competition vehicle and aerospace platforms."
      : "PHOENIX IGNIS is the advanced propulsion, energy, and power systems division of TEAM PHOENIX. The division focuses on combustion dynamics, thermal optimization, battery cell management systems, and sustainable energy approaches to power high-efficiency ground and aerial prototypes.",
    technicalRemit: ACTIVE_IGNIS_CHARTER_MODE === 'rc_foundational' ? [
      "Remote Controlled (RC) High-Precision Ground & Aerial Chassis Scaling",
      "Embedded Microcontroller Firmware (ARM Cortex-M, STM32, ESP32)",
      "Rapid Prototyping (FDM / SLA 3D Printing, CNC Milling, Laser Profiling)",
      "Sensor Integration & Signal Conditioning (IMU, Hall Effect, Encoders)",
      "Custom Motor Driver Circuits, ESC Configuration & Power Telemetry",
      "Robotic Manipulation & Bio-Inspired Actuator Test Benches"
    ] : [
      "Advanced Propulsion Concepts & Engine System Optimization",
      "Thermal Management & Heat Dissipation Modeling",
      "Hybrid-Electric & Battery Management System (BMS) Architecture",
      "Alternative Fuel Experimentation & Energy Conversion Efficiency",
      "Power Electronics, Inverter Design & High-Current Distribution",
      "Dyno Benchmarking & Energy Flow Simulation"
    ],
    keyTechnologies: ACTIVE_IGNIS_CHARTER_MODE === 'rc_foundational' ? [
      "STM32 / FreeRTOS Real-Time Firmware",
      "KiCad PCB Design & SMT Assembly",
      "High-Torque Digital Servo Actuation",
      "Additive Prototyping with Engineering Polymers",
      "Telemetry Link Frequency Hopping Protocols"
    ] : [
      "Ansys Fluent Thermal Simulation",
      "High-C Discharge Lithium Battery Enclosures",
      "Custom Dynamometer Test Rigs",
      "Regenerative Electronic Load Controllers"
    ],
    image: "/assets/images/embedded-ignis-core.png",
    accentColor: "#E05316",
    charterMode: ACTIVE_IGNIS_CHARTER_MODE
  }
];
