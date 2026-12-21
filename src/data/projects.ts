import { Project } from '../types';

export const PROJECTS_DATA: Project[] = [
  {
    id: "autonomous-ground-vehicle",
    title: "VISTAAR & SYNTRA Autonomous Ground Vehicle (AGV)",
    divisionId: "velocis",
    divisionName: "PHOENIX VELOCIS",
    domain: "Autonomous Mobility, Spaceframe & Fleet Control",
    category: "mobility",
    shortSummary: "Modular terrain-adaptive AGV combining a welded mild-steel square spaceframe, EN8 steel driveshafts, 12T sprockets, ATmega 2560 controller, and 24V 20Ah LiFePO4 battery with decentralized SYNTRA navigation.",
    objective: "To engineer a physically grounded, modular autonomous mobility platform achieving verified dynamic traction (69.62 N) and responsive closed-loop obstacle avoidance across structured and outdoor terrain.",
    technicalApproach: [
      "Custom mild-steel square spaceframe chassis supporting 6201-2RS deep-groove ball bearings and 12T sprocket chain drive.",
      "ATmega 2560 embedded controller managing drive actuation and obstacle-sensing pipelines.",
      "24V 20Ah LiFePO4 high-discharge battery architecture engineered for stable continuous operation.",
      "Decentralized SYNTRA coordination and path-planning logic for modular vehicle navigation.",
      "Braking and dynamic tractive performance verified across static and loaded test trials (0.56 m rated stopping distance)."
    ],
    keyComponents: [
      "Welded Mild-Steel Square Spaceframe",
      "EN8 Steel Drive Shaft & 12T Sprocket",
      "ATmega 2560 Embedded Control Board",
      "24V 20Ah LiFePO4 Battery System",
      "6201-2RS Deep-Groove Bearing Assemblies"
    ],
    status: "Testing & Validation",
    statusColor: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    indicativeValuation: "Capstone Prototype",
    isEstimate: true,
    image: "/assets/images/projects/vistaar-agv-showcase.png",
    cadRenderAvailable: true,
    sponsorshipAvailable: true
  },
  {
    id: "fpv-perching-mechanism",
    title: "Autonomous Perching UAV System",
    divisionId: "aeris",
    divisionName: "PHOENIX AERIS",
    domain: "Aerial Robotics, Compliant Gripping & Line Inspection",
    category: "aerial",
    shortSummary: "An autonomous quadcopter integrating a GEPRC MARK5 / PETG frame, SpeedyBee F405 V4 + 55A ESC stack, and an MG996R servo-driven compliant gripper to latch onto overhead conductors and harvest inductive power.",
    objective: "To eliminate continuous hovering power consumption during overhead transmission line monitoring through mechanical perching and opportunistic magnetic induction recharging.",
    technicalApproach: [
      "Compliant gripper linkage designed in SOLIDWORKS and driven by high-torque MG996R servo actuation.",
      "GEPRC MARK5 compatible airframe paired with PETG additively printed protective and payload mounts.",
      "SpeedyBee F405 V4 flight controller with 55A 4-in-1 ESC stack for agile approach maneuvers.",
      "ROS 2, Gazebo 3D, and QGroundControl simulation pipeline validating conductor alignment and docking kinematics.",
      "Opportunistic inductive coil charging concept evaluated for extending mission observation windows."
    ],
    keyComponents: [
      "GEPRC MARK5 / PETG Additive Airframe",
      "SpeedyBee F405 V4 + 55A ESC Flight Stack",
      "MG996R High-Torque Servo Gripper",
      "ROS 2 & Gazebo 3D Simulation Environment",
      "Magnetic Induction Recharge Interface"
    ],
    status: "Prototyping",
    statusColor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    indicativeValuation: "Capstone Prototype",
    isEstimate: true,
    image: "/assets/images/projects/perching_1.png",
    cadRenderAvailable: true,
    sponsorshipAvailable: true
  },
  {
    id: "nidar-autonomous-system",
    title: "Project NIDAR Autonomous UAV Mission Platform",
    divisionId: "aeris",
    divisionName: "PHOENIX AERIS · IGNIS",
    domain: "National Drone Innovation · Vision & Waypoint Autonomy",
    category: "robotics_embedded",
    shortSummary: "Team Phoenix’s aerial robotics entry for the National Innovation Challenge for Drone Application and Research (NIDAR), combining carbon-fiber multi-rotor frames with PX4 autonomy and visual target identification.",
    objective: "To design, integrate, and validate an autonomous UAV platform fulfilling mission profiles defined by the National Innovation Challenge for Drone Application and Research (NIDAR).",
    technicalApproach: [
      "Lightweight woven carbon-fiber multi-rotor airframe engineered for endurance and stable optical payload mounting.",
      "PX4 flight stack configured for automated mission waypointing and obstacle-aware flight execution.",
      "Real-time onboard computer vision pipeline identifying mission markers across outdoor arenas.",
      "Bidirectional ground control telemetry link with automated return-to-launch safety failsafes.",
      "Weather-resistant avionics layout decoupling sensitive IMUs and companion compute from rotor vibrations."
    ],
    keyComponents: [
      "Carbon-Fiber Multi-Rotor Airframe",
      "PX4 Flight Controller & GNSS Unit",
      "Onboard Vision Companion Module",
      "Stabilized Optical Imaging Payload",
      "Bidirectional Telemetry Radio Link"
    ],
    status: "Active Development",
    statusColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    indicativeValuation: "Competition Entry",
    isEstimate: true,
    image: "/assets/images/projects/nidar-showcase.jpg",
    cadRenderAvailable: true,
    sponsorshipAvailable: true
  },
  {
    id: "formula-bharat-prototype",
    title: "Formula Student Combustion & EV Design Initiative",
    divisionId: "velocis",
    divisionName: "PHOENIX VELOCIS",
    domain: "Motorsport Engineering, Aerodynamics & Vehicle Dynamics",
    category: "mobility",
    shortSummary: "Comprehensive design and virtual validation of a single-seat open-wheel race car engineered for the Formula Bharat national collegiate competition.",
    objective: "To benchmark Formula Student regulatory compliance, optimize unsprung mass through FEA topology optimization, and achieve balanced cornering downforce through aerodynamic packaging.",
    technicalApproach: [
      "Torsional rigidity optimization of tubular space-frame chassis achieving >1800 Nm/deg stiffness.",
      "Front and rear double wishbone suspension with pushrod-actuated adjustable coilover dampers.",
      "Full CFD aerodynamic package modeling front wing cascade, sidepod diffusers, and multi-element rear wing.",
      "Custom machined aluminum 7075-T6 uprights and wheel hubs optimized for minimal weight.",
      "Bespoke pedal box assembly with dual master cylinders and adjustable brake balance bias bar."
    ],
    keyComponents: [
      "High-Strength Precision Spaceframe",
      "Custom Carbon Fiber Aero Package",
      "Adjustable Monotube Racing Dampers",
      "Four-Piston Hydraulic Brake Calipers",
      "Telemetry Logger with 32-Channel Sensor Interface"
    ],
    status: "Concept Study",
    statusColor: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    indicativeValuation: "Concept Track",
    isEstimate: true,
    image: "/assets/images/vehicle-velocis-chassis.jpeg",
    cadRenderAvailable: true,
    sponsorshipAvailable: true
  },
  {
    id: "aeris-uav-surveillance",
    title: "AERIS Modular Multi-Mission UAV Architecture",
    divisionId: "aeris",
    divisionName: "PHOENIX AERIS",
    domain: "Aerospace, Autonomous Navigation & Remote Sensing",
    category: "aerial",
    shortSummary: "A long-endurance multi-rotor and hybrid VTOL aerial architecture designed for automated aerial surveys, environmental telemetry, and real-time payload delivery.",
    objective: "To establish a verified aerodynamic flight envelope yielding >35 minutes endurance with automated waypoint execution and dynamic telemetry streaming.",
    technicalApproach: [
      "Aerodynamic carbon-composite airframe balancing structural rigidity and gross takeoff weight (GTOW).",
      "Precision propulsion matching: high-pole-count brushless motors paired with high-aspect-ratio composite propellers.",
      "Redundant IMU and compass arrays integrated with real-time PX4 flight telemetry.",
      "Quick-release universal payload gimbal accommodating multispectral and thermal imaging cameras.",
      "Ground Control Station (GCS) telemetry link with real-time geo-referenced waypoint streaming."
    ],
    keyComponents: [
      "High-Modulus Carbon Fiber Quad-Arm Tubes",
      "Low-KV Brushless Aerial Motors",
      "6S High-Energy-Density LiPo Pack",
      "Dual-GNSS RTK Differential Positioning Unit",
      "Full-HD Low-Latency Digital Video Transmission System"
    ],
    status: "Active Development",
    statusColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    indicativeValuation: "₹1,80,000",
    isEstimate: true,
    image: "/assets/images/uav-flight-system.png",
    cadRenderAvailable: true,
    sponsorshipAvailable: true
  },
  {
    id: "ignis-power-platform",
    title: "Intelligent Power Distribution & Battery Safety Module",
    divisionId: "ignis",
    divisionName: "PHOENIX IGNIS",
    domain: "Power Electronics, Battery Management & Telemetry",
    category: "robotics_embedded",
    shortSummary: "Modular smart power architecture monitoring individual cell voltages, temperature gradients, and high-current transient discharge across high-performance vehicle batteries.",
    objective: "To design a fail-safe, optically isolated battery management and power distribution board preventing thermal runaway while streaming millisecond diagnostic telemetry.",
    technicalApproach: [
      "Active cell balancing circuitry utilizing isolated SPI bus communication.",
      "High-side solid-state MOSFET switching replacing mechanical relays for arc-free pre-charging.",
      "Integrated thermistor matrix for sub-millisecond temperature anomaly detection.",
      "Onboard micro-SD black-box logging combined with wireless telemetry packet broadcasting.",
      "Rigorous environmental testing under thermal cycling and high-G vibration profiles."
    ],
    keyComponents: [
      "Dedicated BMS IC with 16-Bit ADC Resolution",
      "Automotive Solid-State Power Disconnects",
      "Isolated CAN Transceiver Interface",
      "Precision Shunt Resistor with Kelvin Connections",
      "OLED Diagnostics Screen & Buzzer Alarm"
    ],
    status: "Testing & Validation",
    statusColor: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    indicativeValuation: "₹75,000",
    isEstimate: true,
    image: "/assets/images/project-ignis-platform.png",
    cadRenderAvailable: true,
    sponsorshipAvailable: true
  },
  {
    id: "bio-pneumatic-actuator",
    title: "Bio-Inspired Soft Pneumatic Actuator System",
    divisionId: "ignis",
    divisionName: "PHOENIX RESEARCH & DEVELOPMENT",
    domain: "Soft Robotics, Pneumatic Continuum & Biomimetics",
    category: "bio_research",
    shortSummary: "Research study on multi-chambered elastomeric soft actuators mimicking cephalopod tentacle kinematics for adaptive, damage-free object handling.",
    objective: "To model, mold, and experimentally validate non-linear strain behaviors in multi-chambered silicone pneumatic structures under low-pressure inflation.",
    technicalApproach: [
      "Finite Element Analysis of hyperelastic materials (Yeoh and Ogden strain energy models) in ANSYS.",
      "Precision 3D printed sacrificial cores used for multi-stage silicone elastomer casting.",
      "PWM miniature solenoid valve manifold controlling pressure gradients with sub-millibar precision.",
      "Embedded flexible liquid-metal resistive strain sensors measuring instantaneous bending curvature.",
      "Empirical force-to-displacement validation using digital load cell test benches."
    ],
    keyComponents: [
      "High-Elongation RTV Silicone Formulations",
      "Proportional Miniature Pneumatic Solenoids",
      "Piezoelectric Pressure Transducers",
      "Flexible Conductive Elastomer Sensors",
      "STM32 Closed-Loop Pressure Controller"
    ],
    status: "Concept Study",
    statusColor: "bg-teal-500/10 text-teal-400 border-teal-500/20",
    indicativeValuation: "₹35,000",
    isEstimate: true,
    image: "/assets/images/robotics-arm.jpg",
    cadRenderAvailable: false,
    sponsorshipAvailable: true
  },
  {
    id: "bio-wearable-exosuit",
    title: "AgriFlex: Bio-Inspired Soft Pneumatic Exosuit",
    divisionId: "ignis",
    divisionName: "PHOENIX IGNIS · R&D",
    domain: "Biomechatronics, Soft PAMs & Agricultural Assist",
    category: "bio_research",
    shortSummary: "Upper-body soft robotic pneumatic exosuit using McKibben pneumatic artificial muscles (PAMs), Raspberry Pi 4 IMU fusion, and Random Forest classification to achieve >35% muscular load relief in MuJoCo simulations.",
    objective: "To mitigate chronic shoulder, elbow, and lumbar musculoskeletal fatigue during repetitive agricultural operations using compliant pneumatic artificial muscles and wearable harness ergonomics.",
    technicalApproach: [
      "Biomechanical motion and joint-torque modeling in MuJoCo validating >35% musculoskeletal load reduction.",
      "Compliant McKibben pneumatic artificial muscles (PAMs) routed along upper-body wearable webbing.",
      "Raspberry Pi 4 and inertial measurement unit (IMU) pipeline classifying posture and load states.",
      "Random Forest machine-learning classifier distinguishing harvesting, lifting, and resting phases.",
      "Lightweight breathable textile harness engineered for sustained field wearability."
    ],
    keyComponents: [
      "McKibben Pneumatic Artificial Muscles",
      "Raspberry Pi 4 Compute Node",
      "Wearable IMU Sensor Array",
      "Proportional Pneumatic Control Valves",
      "Ergonomic Breathable Webbing Harness"
    ],
    status: "Testing & Validation",
    statusColor: "bg-teal-500/10 text-teal-400 border-teal-500/20",
    indicativeValuation: "Capstone Research",
    isEstimate: true,
    image: "/assets/images/projects/agriflex-showcase.png",
    cadRenderAvailable: false,
    sponsorshipAvailable: true
  }
];
