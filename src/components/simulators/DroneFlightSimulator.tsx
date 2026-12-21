import React, { useRef, useEffect, useState, useCallback } from 'react';
import * as THREE from 'three';
import { 
  CheckCircle2, 
  AlertCircle, 
  Crosshair, 
  Radio, 
  Eye, 
  Camera, 
  Zap, 
  Power, 
  ShieldCheck, 
  Layers, 
  Compass, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  MapPin, 
  Flame, 
  Sliders,
  Play,
  Pause,
  ArrowRight,
  ShieldAlert,
  Skull,
  RefreshCw,
  Navigation,
  Move,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

// =========================================================================
// DATA STRUCTURES: SURVIVOR, COLLIDER, WALL SEGMENT, AND LAYOUT TOPOLOGY
// =========================================================================

interface SurvivorLocation {
  id: number;
  name: string;
  gridBox: string; // e.g. "A2", "B5"
  roomName: string;
  worldX: number;
  worldZ: number;
  tagged: boolean;
  heatSignature: number;
}

interface ColliderBox {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  minY: number;
  maxY: number;
  name: string;
  grid: string;
}

interface RoomPartition {
  id: string;
  roomName: string;
  theme: 'reception' | 'aerodynamics' | 'avionics' | 'propulsion' | 'telemetry' | 'bunker';
  x1: number;
  z1: number;
  x2: number;
  z2: number;
  thickness: number;
  height: number;
  doorway?: {
    centerPos: number; // 0 to 1 parametric along the wall length
    width: number;     // e.g. 1.4m
    height: number;    // e.g. 2.15m
    label: string;
  };
}

interface WorkspaceLayout {
  id: number;
  title: string;
  subtitle: string;
  bannerText: string;
  partitions: RoomPartition[];
  survivors: { id: number; name: string; grid: string; room: string; x: number; z: number }[];
  waypoints: THREE.Vector3[];
}

// Convert World Coordinate (X, Z) to Grid Box (A1 to F6)
const computeGridBox = (x: number, z: number): string => {
  const colIdx = Math.max(0, Math.min(5, Math.floor((x + 7.5) / 2.5)));
  if (z <= -5.2) return 'D1';
  const rowIdx = Math.max(0, Math.min(5, Math.floor((z + 5.2) / 2.12) + 1));
  const cols = ['A', 'B', 'C', 'D', 'E', 'F'];
  return `${cols[colIdx]}${Math.min(6, rowIdx + 1)}`;
};

// =========================================================================
// REALISTIC WORKSPACE LAYOUTS: DRONE STARTS OUTSIDE, BANNER ON EXTERIOR FACADE
// =========================================================================

const WORKSPACE_LAYOUTS: WorkspaceLayout[] = [
  // -----------------------------------------------------------------------
  // LAYOUT 0: PHOENIX AERIS MAIN ENGINEERING WORKSPACE & R&D COMPLEX
  // -----------------------------------------------------------------------
  {
    id: 0,
    title: 'Phoenix Aeris Main Engineering Complex',
    subtitle: 'Composites fabrication, aerodynamics wind tunnel and autonomous avionics suites.',
    bannerText: 'Welcome to Phoenix Aeris Workspace',
    partitions: [
      {
        id: 'exterior_south_facade',
        roomName: 'Welcome to Phoenix Aeris Workspace',
        theme: 'reception',
        x1: -7.5, z1: -5.6, x2: 7.5, z2: -5.6,
        thickness: 0.35, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.8, height: 2.2, label: 'MAIN ENTRANCE' }
      },
      {
        id: 'foyer_west_wall',
        roomName: 'Aerodynamics Lab Corridor',
        theme: 'aerodynamics',
        x1: -2.5, z1: -5.6, x2: -2.5, z2: -2.0,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.2, height: 2.15, label: 'AERODYNAMICS' }
      },
      {
        id: 'foyer_east_wall',
        roomName: 'Additive Lab Corridor',
        theme: 'telemetry',
        x1: 2.5, z1: -5.6, x2: 2.5, z2: -2.0,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.2, height: 2.15, label: '3D ADDITIVE' }
      },
      {
        id: 'foyer_north_wall',
        roomName: 'Atrium Entrance Wall',
        theme: 'reception',
        x1: -2.5, z1: -2.0, x2: 2.5, z2: -2.0,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.75, width: 2.2, height: 2.15, label: 'ATRIUM ↗' }
      },
      {
        id: 'west_lab_divider',
        roomName: 'Avionics Calibration Suite',
        theme: 'avionics',
        x1: -7.5, z1: 1.2, x2: -2.5, z2: 1.2,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.3, width: 2.2, height: 2.15, label: 'AVIONICS SUITE' }
      },
      {
        id: 'northwest_divider',
        roomName: 'Wind Tunnel Testing Bay',
        theme: 'propulsion',
        x1: -7.5, z1: 4.4, x2: -2.5, z2: 4.4,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.7, width: 2.2, height: 2.15, label: 'WIND TUNNEL' }
      },
      {
        id: 'east_lab_divider',
        roomName: 'Propulsion & ESC Dyno Bay',
        theme: 'propulsion',
        x1: 2.5, z1: 1.2, x2: 7.5, z2: 1.2,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.7, width: 2.2, height: 2.15, label: 'PROPULSION DYNO' }
      },
      {
        id: 'northeast_divider',
        roomName: 'Mission Telemetry Command',
        theme: 'telemetry',
        x1: 2.5, z1: 4.4, x2: 7.5, z2: 4.4,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.3, width: 2.2, height: 2.15, label: 'TELEMETRY HQ' }
      },
      {
        id: 'north_exit_wall',
        roomName: 'NIDAR Benchmark Testing Chamber',
        theme: 'aerodynamics',
        x1: -2.5, z1: 5.6, x2: 2.5, z2: 5.6,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.2, height: 2.15, label: 'BENCHMARK ZONE' }
      }
    ],
    survivors: [
      { id: 1, name: 'SURVIVOR 01', grid: 'A2', room: 'Aerodynamics Lab', x: -5.0, z: -3.8 },
      { id: 2, name: 'SURVIVOR 02', grid: 'B4', room: 'Avionics Suite', x: -4.8, z: 2.2 },
      { id: 3, name: 'SURVIVOR 03', grid: 'A6', room: 'Wind Tunnel Chamber', x: -5.2, z: 5.6 },
      { id: 4, name: 'SURVIVOR 04', grid: 'F2', room: 'Additive Prototyping', x: 5.0, z: -3.8 },
      { id: 5, name: 'SURVIVOR 05', grid: 'E4', room: 'Propulsion Dyno Bay', x: 4.8, z: 2.2 },
      { id: 6, name: 'SURVIVOR 06', grid: 'F6', room: 'Telemetry Command', x: 5.2, z: 5.6 }
    ],
    waypoints: [
      new THREE.Vector3(0, 1.5, -8.8),
      new THREE.Vector3(0, 1.5, -4.5),
      new THREE.Vector3(-3.8, 1.5, -4.0),
      new THREE.Vector3(-5.0, 1.5, -3.8),
      new THREE.Vector3(-5.5, 1.5, 2.2),
      new THREE.Vector3(-5.2, 1.5, 5.6),
      new THREE.Vector3(0.0, 1.5, 4.2),
      new THREE.Vector3(5.2, 1.5, 5.6),
      new THREE.Vector3(4.8, 1.5, 2.2),
      new THREE.Vector3(5.0, 1.5, -3.8),
      new THREE.Vector3(0, 1.5, -4.5),
      new THREE.Vector3(0, 1.5, -8.8)
    ]
  },

  // -----------------------------------------------------------------------
  // LAYOUT 1: PROPULSION DYNO & HIGH-ALTITUDE SIMULATION FACILITY
  // -----------------------------------------------------------------------
  {
    id: 1,
    title: 'Propulsion & High-Altitude Flight Testing Facility',
    subtitle: 'High-RPM brushless dynamometer cells, acoustic isolation and thermal testing bays.',
    bannerText: 'Welcome to Phoenix Aeris Workspace',
    partitions: [
      {
        id: 'p1_exterior_facade',
        roomName: 'Welcome to Phoenix Aeris Workspace',
        theme: 'reception',
        x1: -7.5, z1: -5.6, x2: 7.5, z2: -5.6,
        thickness: 0.35, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.8, height: 2.2, label: 'MAIN ENTRANCE' }
      },
      {
        id: 'p1_west_wall',
        roomName: 'Motor Stress Testing Bay',
        theme: 'propulsion',
        x1: -2.5, z1: -5.6, x2: -2.5, z2: -1.5,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.2, height: 2.15, label: 'STRESS LAB' }
      },
      {
        id: 'p1_east_wall',
        roomName: 'Aero-Acoustics Chamber',
        theme: 'aerodynamics',
        x1: 2.5, z1: -5.6, x2: 2.5, z2: -1.5,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.2, height: 2.15, label: 'ACOUSTICS' }
      },
      {
        id: 'p1_mid_west',
        roomName: 'Vacuum Altitude Chamber',
        theme: 'avionics',
        x1: -7.5, z1: 1.5, x2: -1.5, z2: 1.5,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.7, width: 2.2, height: 2.15, label: 'VACUUM BAY' }
      },
      {
        id: 'p1_mid_east',
        roomName: 'Thermal Dynamics Enclosure',
        theme: 'propulsion',
        x1: 1.5, z1: 1.5, x2: 7.5, z2: 1.5,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.3, width: 2.2, height: 2.15, label: 'THERMAL LAB' }
      },
      {
        id: 'p1_north_west',
        roomName: 'Airflow Optimization Tunnel',
        theme: 'aerodynamics',
        x1: -7.5, z1: 4.5, x2: -1.5, z2: 4.5,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.35, width: 2.2, height: 2.15, label: 'TUNNEL' }
      },
      {
        id: 'p1_north_east',
        roomName: 'LiPo Battery Safety Vault',
        theme: 'telemetry',
        x1: 1.5, z1: 4.5, x2: 7.5, z2: 4.5,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.7, width: 2.2, height: 2.15, label: 'BATTERY VAULT' }
      }
    ],
    survivors: [
      { id: 1, name: 'SURVIVOR 01', grid: 'A2', room: 'Stress Testing Bay', x: -5.2, z: -3.8 },
      { id: 2, name: 'SURVIVOR 02', grid: 'B4', room: 'Vacuum Chamber', x: -3.8, z: 2.8 },
      { id: 3, name: 'SURVIVOR 03', grid: 'A6', room: 'Airflow Tunnel', x: -5.5, z: 5.8 },
      { id: 4, name: 'SURVIVOR 04', grid: 'F2', room: 'Acoustics Chamber', x: 5.2, z: -3.8 },
      { id: 5, name: 'SURVIVOR 05', grid: 'E4', room: 'Thermal Enclosure', x: 4.8, z: 2.8 },
      { id: 6, name: 'SURVIVOR 06', grid: 'F6', room: 'Battery Vault', x: 5.5, z: 5.8 }
    ],
    waypoints: [
      new THREE.Vector3(0, 1.5, -8.8),
      new THREE.Vector3(0, 1.5, -4.5),
      new THREE.Vector3(-5.2, 1.5, -3.8),
      new THREE.Vector3(-3.8, 1.5, 2.8),
      new THREE.Vector3(-5.5, 1.5, 5.8),
      new THREE.Vector3(0.0, 1.5, 3.0),
      new THREE.Vector3(5.5, 1.5, 5.8),
      new THREE.Vector3(4.8, 1.5, 2.8),
      new THREE.Vector3(5.2, 1.5, -3.8),
      new THREE.Vector3(0, 1.5, -8.8)
    ]
  },

  // -----------------------------------------------------------------------
  // LAYOUT 2: AUTONOMOUS AVIONICS & SWARM FLIGHT ARENA
  // -----------------------------------------------------------------------
  {
    id: 2,
    title: 'Autonomous Avionics & Swarm Flight Arena',
    subtitle: 'Multi-agent V2X telemetry nodes, optical flow flight grids and obstacle navigation.',
    bannerText: 'Welcome to Phoenix Aeris Workspace',
    partitions: [
      {
        id: 'p2_exterior_facade',
        roomName: 'Welcome to Phoenix Aeris Workspace',
        theme: 'reception',
        x1: -7.5, z1: -5.6, x2: 7.5, z2: -5.6,
        thickness: 0.35, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.8, height: 2.2, label: 'MAIN ENTRANCE' }
      },
      {
        id: 'p2_central_corridor_w',
        roomName: 'Fast-LIO Optical Navigation Grid',
        theme: 'avionics',
        x1: -3.0, z1: -5.6, x2: -3.0, z2: 0.0,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.3, height: 2.15, label: 'OPTICAL SLAM' }
      },
      {
        id: 'p2_central_corridor_e',
        roomName: 'Swarm Communication Mesh Hub',
        theme: 'telemetry',
        x1: 3.0, z1: -5.6, x2: 3.0, z2: 0.0,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.3, height: 2.15, label: 'SWARM MESH' }
      },
      {
        id: 'p2_north_divider',
        roomName: 'V2X Ground Control Command',
        theme: 'telemetry',
        x1: -7.5, z1: 2.5, x2: 0.0, z2: 2.5,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.3, height: 2.15, label: 'V2X STATION' }
      },
      {
        id: 'p2_east_flight_divider',
        roomName: 'Obstacle Evasion Flight Arena',
        theme: 'aerodynamics',
        x1: 0.0, z1: 2.5, x2: 7.5, z2: 2.5,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.3, height: 2.15, label: 'EVASION ARENA' }
      }
    ],
    survivors: [
      { id: 1, name: 'SURVIVOR 01', grid: 'A2', room: 'Optical SLAM Grid', x: -5.2, z: -3.5 },
      { id: 2, name: 'SURVIVOR 02', grid: 'B5', room: 'V2X Command', x: -4.5, z: 4.8 },
      { id: 3, name: 'SURVIVOR 03', grid: 'C3', room: 'Central Atrium', x: -0.5, z: 0.8 },
      { id: 4, name: 'SURVIVOR 04', grid: 'F2', room: 'Swarm Mesh Hub', x: 5.2, z: -3.5 },
      { id: 5, name: 'SURVIVOR 05', grid: 'E4', room: 'Evasion Arena S', x: 4.5, z: 1.0 },
      { id: 6, name: 'SURVIVOR 06', grid: 'F6', room: 'Evasion Arena N', x: 5.2, z: 5.2 }
    ],
    waypoints: [
      new THREE.Vector3(0, 1.5, -8.8),
      new THREE.Vector3(0, 1.5, -4.5),
      new THREE.Vector3(-4.8, 1.5, -3.5),
      new THREE.Vector3(-4.5, 1.5, 4.8),
      new THREE.Vector3(-0.5, 1.5, 0.8),
      new THREE.Vector3(5.2, 1.5, -3.5),
      new THREE.Vector3(4.5, 1.5, 1.0),
      new THREE.Vector3(5.2, 1.5, 5.2),
      new THREE.Vector3(0, 1.5, -4.5),
      new THREE.Vector3(0, 1.5, -8.8)
    ]
  },

  // -----------------------------------------------------------------------
  // LAYOUT 3: AERODYNAMICS WIND TUNNEL & COMPOSITE FABRICATION CENTER
  // -----------------------------------------------------------------------
  {
    id: 3,
    title: 'Aerodynamics Wind Tunnel & Composite Fabrication Center',
    subtitle: 'Subsonic flow visualization channels, autoclave composite cleanrooms and airframe stress rigs.',
    bannerText: 'Welcome to Phoenix Aeris Workspace',
    partitions: [
      {
        id: 'p3_exterior_facade',
        roomName: 'Welcome to Phoenix Aeris Workspace',
        theme: 'reception',
        x1: -7.5, z1: -5.6, x2: 7.5, z2: -5.6,
        thickness: 0.35, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.8, height: 2.2, label: 'MAIN ENTRANCE' }
      },
      {
        id: 'p3_tunnel_west_wall',
        roomName: 'Carbon Pre-Preg Cleanroom',
        theme: 'aerodynamics',
        x1: -2.8, z1: -5.6, x2: -2.8, z2: -0.5,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.2, height: 2.15, label: 'CLEANROOM' }
      },
      {
        id: 'p3_tunnel_east_wall',
        roomName: 'Subsonic Wind Tunnel Chamber',
        theme: 'propulsion',
        x1: 2.8, z1: -5.6, x2: 2.8, z2: -0.5,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.2, height: 2.15, label: 'WIND TUNNEL' }
      },
      {
        id: 'p3_autoclave_divider',
        roomName: 'Autoclave Curing Vault',
        theme: 'propulsion',
        x1: -7.5, z1: 2.2, x2: -1.0, z2: 2.2,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.6, width: 2.2, height: 2.15, label: 'AUTOCLAVE' }
      },
      {
        id: 'p3_airframe_divider',
        roomName: 'Aero-Structural Test Bay',
        theme: 'aerodynamics',
        x1: 1.0, z1: 2.2, x2: 7.5, z2: 2.2,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.4, width: 2.2, height: 2.15, label: 'STRESS BAY' }
      }
    ],
    survivors: [
      { id: 1, name: 'SURVIVOR 01', grid: 'A2', room: 'Carbon Cleanroom', x: -5.2, z: -3.5 },
      { id: 2, name: 'SURVIVOR 02', grid: 'A5', room: 'Autoclave Vault', x: -5.0, z: 4.5 },
      { id: 3, name: 'SURVIVOR 03', grid: 'C3', room: 'Airframe Bay Central', x: 0.0, z: 1.0 },
      { id: 4, name: 'SURVIVOR 04', grid: 'F2', room: 'Wind Tunnel Chamber', x: 5.2, z: -3.5 },
      { id: 5, name: 'SURVIVOR 05', grid: 'E4', room: 'Aero-Structural Test S', x: 4.5, z: 0.5 },
      { id: 6, name: 'SURVIVOR 06', grid: 'F6', room: 'Aero-Structural Test N', x: 5.2, z: 4.8 }
    ],
    waypoints: [
      new THREE.Vector3(0, 1.5, -8.8),
      new THREE.Vector3(0, 1.5, -4.5),
      new THREE.Vector3(-5.2, 1.5, -3.5),
      new THREE.Vector3(-5.0, 1.5, 4.5),
      new THREE.Vector3(0.0, 1.5, 1.0),
      new THREE.Vector3(5.2, 1.5, -3.5),
      new THREE.Vector3(4.5, 1.5, 0.5),
      new THREE.Vector3(5.2, 1.5, 4.8),
      new THREE.Vector3(0, 1.5, -4.5),
      new THREE.Vector3(0, 1.5, -8.8)
    ]
  },

  // -----------------------------------------------------------------------
  // LAYOUT 4: ADVANCED CARBON-FIBER CLEANROOM BAY
  // -----------------------------------------------------------------------
  {
    id: 4,
    title: 'Advanced Carbon-Fiber Cleanroom Bay',
    subtitle: 'Dust-controlled composite layup stations, pre-preg freezers and ultrasonic inspection suites.',
    bannerText: 'Welcome to Phoenix Aeris Workspace',
    partitions: [
      {
        id: 'p4_exterior_facade',
        roomName: 'Welcome to Phoenix Aeris Workspace',
        theme: 'reception',
        x1: -7.5, z1: -5.6, x2: 7.5, z2: -5.6,
        thickness: 0.35, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.8, height: 2.2, label: 'MAIN ENTRANCE' }
      },
      {
        id: 'p4_airlock_wall',
        roomName: 'Airlock Decontamination Chamber',
        theme: 'avionics',
        x1: -3.0, z1: -2.5, x2: 3.0, z2: -2.5,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.4, height: 2.15, label: 'AIRLOCK ACCESS' }
      },
      {
        id: 'p4_west_wing',
        roomName: 'Automated Fiber Placement Bay',
        theme: 'propulsion',
        x1: -3.0, z1: -2.5, x2: -3.0, z2: 4.5,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.2, height: 2.15, label: 'AFP ROBOTICS' }
      },
      {
        id: 'p4_east_wing',
        roomName: 'Ultrasonic NDT Scanning Lab',
        theme: 'telemetry',
        x1: 3.0, z1: -2.5, x2: 3.0, z2: 4.5,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.2, height: 2.15, label: 'NDT SCANNING' }
      },
      {
        id: 'p4_north_wall',
        roomName: 'Final Wing Assembly Area',
        theme: 'aerodynamics',
        x1: -3.0, z1: 4.5, x2: 3.0, z2: 4.5,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.4, height: 2.15, label: 'WING ASSEMBLY' }
      }
    ],
    survivors: [
      { id: 1, name: 'SURVIVOR 01', grid: 'A2', room: 'Airlock Ante-Room', x: -5.0, z: -4.0 },
      { id: 2, name: 'SURVIVOR 02', grid: 'A4', room: 'Fiber Placement Bay', x: -5.2, z: 1.0 },
      { id: 3, name: 'SURVIVOR 03', grid: 'D4', room: 'Core Bonding Bay', x: 0.0, z: 1.0 },
      { id: 4, name: 'SURVIVOR 04', grid: 'F2', room: 'Inspection Lab', x: 5.0, z: -4.0 },
      { id: 5, name: 'SURVIVOR 05', grid: 'F4', room: 'NDT Scanning Suite', x: 5.2, z: 1.0 },
      { id: 6, name: 'SURVIVOR 06', grid: 'D6', room: 'Wing Assembly Hangar', x: 0.0, z: 5.5 }
    ],
    waypoints: [
      new THREE.Vector3(0, 1.5, -8.8),
      new THREE.Vector3(0, 1.5, -4.5),
      new THREE.Vector3(-4.8, 1.5, -4.0),
      new THREE.Vector3(-5.2, 1.5, 1.0),
      new THREE.Vector3(0.0, 1.5, 1.0),
      new THREE.Vector3(5.2, 1.5, 1.0),
      new THREE.Vector3(5.0, 1.5, -4.0),
      new THREE.Vector3(0.0, 1.5, 5.5),
      new THREE.Vector3(0, 1.5, -4.5),
      new THREE.Vector3(0, 1.5, -8.8)
    ]
  },

  // -----------------------------------------------------------------------
  // LAYOUT 5: TACTICAL VTOL ACOUSTICS & DYNAMIC FLIGHT ARENA
  // -----------------------------------------------------------------------
  {
    id: 5,
    title: 'Tactical VTOL Acoustics & Dynamic Flight Arena',
    subtitle: 'Anechoic sound absorption wedges, 6-axis vibration shakers and rotor flutter sensors.',
    bannerText: 'Welcome to Phoenix Aeris Workspace',
    partitions: [
      {
        id: 'p5_exterior_facade',
        roomName: 'Welcome to Phoenix Aeris Workspace',
        theme: 'reception',
        x1: -7.5, z1: -5.6, x2: 7.5, z2: -5.6,
        thickness: 0.35, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.8, height: 2.2, label: 'MAIN ENTRANCE' }
      },
      {
        id: 'p5_mid_barrier',
        roomName: 'Acoustic Sound Barrier Partition',
        theme: 'propulsion',
        x1: -7.5, z1: -0.5, x2: 0.0, z2: -0.5,
        thickness: 0.3, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.3, height: 2.15, label: 'ACOUSTIC BAFFLE' }
      },
      {
        id: 'p5_mid_barrier_e',
        roomName: 'Vibration Shaker Containment',
        theme: 'avionics',
        x1: 0.0, z1: -0.5, x2: 7.5, z2: -0.5,
        thickness: 0.3, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.3, height: 2.15, label: 'SHAKER VAULT' }
      },
      {
        id: 'p5_north_divider',
        roomName: 'Rotor Flutter Diagnostics Center',
        theme: 'aerodynamics',
        x1: -4.0, z1: 3.5, x2: 4.0, z2: 3.5,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.4, height: 2.15, label: 'FLUTTER ARENA' }
      }
    ],
    survivors: [
      { id: 1, name: 'SURVIVOR 01', grid: 'B2', room: 'Sound Absorption Foyer', x: -3.5, z: -3.5 },
      { id: 2, name: 'SURVIVOR 02', grid: 'E2', room: 'Vibration Intake', x: 3.5, z: -3.5 },
      { id: 3, name: 'SURVIVOR 03', grid: 'A4', room: 'Anechoic Chamber West', x: -5.2, z: 1.5 },
      { id: 4, name: 'SURVIVOR 04', grid: 'F4', room: '6-Axis Shaker Bed', x: 5.2, z: 1.5 },
      { id: 5, name: 'SURVIVOR 05', grid: 'C6', room: 'Rotor Flutter Rig', x: -1.5, z: 5.2 },
      { id: 6, name: 'SURVIVOR 06', grid: 'E6', room: 'Telemetry Microphone Hub', x: 3.5, z: 5.2 }
    ],
    waypoints: [
      new THREE.Vector3(0, 1.5, -8.8),
      new THREE.Vector3(0, 1.5, -4.5),
      new THREE.Vector3(-3.5, 1.5, -3.5),
      new THREE.Vector3(-5.2, 1.5, 1.5),
      new THREE.Vector3(-1.5, 1.5, 5.2),
      new THREE.Vector3(3.5, 1.5, 5.2),
      new THREE.Vector3(5.2, 1.5, 1.5),
      new THREE.Vector3(3.5, 1.5, -3.5),
      new THREE.Vector3(0, 1.5, -4.5),
      new THREE.Vector3(0, 1.5, -8.8)
    ]
  },

  // -----------------------------------------------------------------------
  // LAYOUT 6: GPS-DENIED SLAM & LIDAR NAVIGATION LABYRINTH
  // -----------------------------------------------------------------------
  {
    id: 6,
    title: 'GPS-Denied SLAM & LiDAR Navigation Labyrinth',
    subtitle: 'Feature-dense architectural corridors designed to validate real-time point-cloud registration.',
    bannerText: 'Welcome to Phoenix Aeris Workspace',
    partitions: [
      {
        id: 'p6_exterior_facade',
        roomName: 'Welcome to Phoenix Aeris Workspace',
        theme: 'reception',
        x1: -7.5, z1: -5.6, x2: 7.5, z2: -5.6,
        thickness: 0.35, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.8, height: 2.2, label: 'MAIN ENTRANCE' }
      },
      {
        id: 'p6_zig1',
        roomName: 'Point-Cloud Ingestion Chamber',
        theme: 'avionics',
        x1: -7.5, z1: -2.0, x2: 2.5, z2: -2.0,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.7, width: 2.3, height: 2.15, label: 'POINT CLOUD' }
      },
      {
        id: 'p6_zig2',
        roomName: 'Loop Closure Validation Corridor',
        theme: 'telemetry',
        x1: -2.5, z1: 1.5, x2: 7.5, z2: 1.5,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.3, width: 2.3, height: 2.15, label: 'LOOP CLOSURE' }
      },
      {
        id: 'p6_zig3',
        roomName: 'Optical Feature Extraction Hall',
        theme: 'aerodynamics',
        x1: -7.5, z1: 4.8, x2: 2.5, z2: 4.8,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.7, width: 2.3, height: 2.15, label: 'FEATURE EXTRACT' }
      }
    ],
    survivors: [
      { id: 1, name: 'SURVIVOR 01', grid: 'A2', room: 'LiDAR Ingestion Corner', x: -5.5, z: -3.8 },
      { id: 2, name: 'SURVIVOR 02', grid: 'D2', room: 'Fast-LIO Keyframe Hub', x: 0.0, z: -3.8 },
      { id: 3, name: 'SURVIVOR 03', grid: 'F4', room: 'Loop Closure Terminal', x: 5.5, z: -0.2 },
      { id: 4, name: 'SURVIVOR 04', grid: 'B4', room: 'Symmetry Breaker', x: -3.5, z: 3.2 },
      { id: 5, name: 'SURVIVOR 05', grid: 'E5', room: 'ICP Alignment Rig', x: 4.0, z: 3.2 },
      { id: 6, name: 'SURVIVOR 06', grid: 'A6', room: 'Odometry Culminator', x: -5.0, z: 6.0 }
    ],
    waypoints: [
      new THREE.Vector3(0, 1.5, -8.8),
      new THREE.Vector3(0, 1.5, -4.5),
      new THREE.Vector3(-5.5, 1.5, -3.8),
      new THREE.Vector3(1.0, 1.5, -0.2),
      new THREE.Vector3(5.5, 1.5, -0.2),
      new THREE.Vector3(0.0, 1.5, 3.2),
      new THREE.Vector3(-3.5, 1.5, 3.2),
      new THREE.Vector3(-5.0, 1.5, 6.0),
      new THREE.Vector3(0, 1.5, -4.5),
      new THREE.Vector3(0, 1.5, -8.8)
    ]
  },

  // -----------------------------------------------------------------------
  // LAYOUT 7: MICRO-TURBINE & ESC THERMAL DYNAMICS TEST CELL
  // -----------------------------------------------------------------------
  {
    id: 7,
    title: 'Thermal Dynamics & ESC Stress Cell',
    subtitle: 'High-current power distribution rigs, regenerative braking heat sinks and cryogenic chilling.',
    bannerText: 'Welcome to Phoenix Aeris Workspace',
    partitions: [
      {
        id: 'p7_exterior_facade',
        roomName: 'Welcome to Phoenix Aeris Workspace',
        theme: 'reception',
        x1: -7.5, z1: -5.6, x2: 7.5, z2: -5.6,
        thickness: 0.35, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.8, height: 2.2, label: 'MAIN ENTRANCE' }
      },
      {
        id: 'p7_spine_wall',
        roomName: 'Cryogenic Chilling Spine Wall',
        theme: 'propulsion',
        x1: 0.0, z1: -5.6, x2: 0.0, z2: 5.5,
        thickness: 0.3, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.4, height: 2.15, label: 'THERMAL INTERFACE' }
      },
      {
        id: 'p7_west_split',
        roomName: 'High-Current Busbar Lab',
        theme: 'propulsion',
        x1: -7.5, z1: 0.0, x2: 0.0, z2: 0.0,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.2, height: 2.15, label: 'BUSBAR LAB' }
      },
      {
        id: 'p7_east_split',
        roomName: 'Regenerative ESC Test Cell',
        theme: 'telemetry',
        x1: 0.0, z1: 0.0, x2: 7.5, z2: 0.0,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.2, height: 2.15, label: 'ESC CELL' }
      }
    ],
    survivors: [
      { id: 1, name: 'SURVIVOR 01', grid: 'B2', room: 'Intake Isolation', x: -3.8, z: -3.5 },
      { id: 2, name: 'SURVIVOR 02', grid: 'E2', room: 'Current Shunt Bay', x: 3.8, z: -3.5 },
      { id: 3, name: 'SURVIVOR 03', grid: 'A4', room: 'Busbar Stress Rig', x: -5.2, z: 2.5 },
      { id: 4, name: 'SURVIVOR 04', grid: 'F4', room: 'Regenerative Dynamometer', x: 5.2, z: 2.5 },
      { id: 5, name: 'SURVIVOR 05', grid: 'B6', room: 'Thermal Dissipation Chamber', x: -3.5, z: 5.8 },
      { id: 6, name: 'SURVIVOR 06', grid: 'E6', room: 'Cryogenic Exhaust Bay', x: 3.5, z: 5.8 }
    ],
    waypoints: [
      new THREE.Vector3(0, 1.5, -8.8),
      new THREE.Vector3(0, 1.5, -4.5),
      new THREE.Vector3(-3.8, 1.5, -3.5),
      new THREE.Vector3(-5.2, 1.5, 2.5),
      new THREE.Vector3(-3.5, 1.5, 5.8),
      new THREE.Vector3(3.5, 1.5, 5.8),
      new THREE.Vector3(5.2, 1.5, 2.5),
      new THREE.Vector3(3.8, 1.5, -3.5),
      new THREE.Vector3(0, 1.5, -4.5),
      new THREE.Vector3(0, 1.5, -8.8)
    ]
  },

  // -----------------------------------------------------------------------
  // LAYOUT 8: RAPID ADDITIVE PROTOTYPING & AVIONICS CLEANROOM
  // -----------------------------------------------------------------------
  {
    id: 8,
    title: 'Rapid Additive & Avionics Cleanroom',
    subtitle: 'Selective laser sintering, multi-layer PCB pick-and-place, and optical solder inspection.',
    bannerText: 'Welcome to Phoenix Aeris Workspace',
    partitions: [
      {
        id: 'p8_exterior_facade',
        roomName: 'Welcome to Phoenix Aeris Workspace',
        theme: 'reception',
        x1: -7.5, z1: -5.6, x2: 7.5, z2: -5.6,
        thickness: 0.35, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.8, height: 2.2, label: 'MAIN ENTRANCE' }
      },
      {
        id: 'p8_ring_w',
        roomName: 'SLS Powder Processing Suite',
        theme: 'propulsion',
        x1: -2.5, z1: -5.6, x2: -2.5, z2: 2.0,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.2, height: 2.15, label: 'SLS POWDER' }
      },
      {
        id: 'p8_ring_e',
        roomName: 'SMT Pick & Place Cleanroom',
        theme: 'avionics',
        x1: 2.5, z1: -5.6, x2: 2.5, z2: 2.0,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.2, height: 2.15, label: 'SMT ROOM' }
      },
      {
        id: 'p8_transverse',
        roomName: 'Optical Inspection & X-Ray Lab',
        theme: 'telemetry',
        x1: -7.5, z1: 2.0, x2: 7.5, z2: 2.0,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.4, height: 2.15, label: 'X-RAY LAB' }
      }
    ],
    survivors: [
      { id: 1, name: 'SURVIVOR 01', grid: 'A2', room: 'SLS Printing Cell', x: -5.0, z: -3.8 },
      { id: 2, name: 'SURVIVOR 02', grid: 'F2', room: 'SMT PCB Staging', x: 5.0, z: -3.8 },
      { id: 3, name: 'SURVIVOR 03', grid: 'D2', room: 'Component Airlock', x: 0.0, z: -2.0 },
      { id: 4, name: 'SURVIVOR 04', grid: 'B4', room: 'X-Ray Micro-Inspection', x: -4.0, z: 4.5 },
      { id: 5, name: 'SURVIVOR 05', grid: 'E4', room: 'Conformal Coating Chamber', x: 4.0, z: 4.5 },
      { id: 6, name: 'SURVIVOR 06', grid: 'D6', room: 'Avionics QA Validation Bay', x: 0.0, z: 6.0 }
    ],
    waypoints: [
      new THREE.Vector3(0, 1.5, -8.8),
      new THREE.Vector3(0, 1.5, -4.5),
      new THREE.Vector3(-5.0, 1.5, -3.8),
      new THREE.Vector3(0.0, 1.5, -2.0),
      new THREE.Vector3(5.0, 1.5, -3.8),
      new THREE.Vector3(0.0, 1.5, 4.0),
      new THREE.Vector3(-4.0, 1.5, 4.5),
      new THREE.Vector3(0.0, 1.5, 6.0),
      new THREE.Vector3(4.0, 1.5, 4.5),
      new THREE.Vector3(0, 1.5, -4.5),
      new THREE.Vector3(0, 1.5, -8.8)
    ]
  },

  // -----------------------------------------------------------------------
  // LAYOUT 9: URBAN SEARCH & RESCUE TACTICAL SIMULATION HANGAR
  // -----------------------------------------------------------------------
  {
    id: 9,
    title: 'Search & Rescue Tactical Hangar',
    subtitle: 'Simulated collapsed structural elements, thermal survivor signatures and confined crawlways.',
    bannerText: 'Welcome to Phoenix Aeris Workspace',
    partitions: [
      {
        id: 'p9_exterior_facade',
        roomName: 'Welcome to Phoenix Aeris Workspace',
        theme: 'reception',
        x1: -7.5, z1: -5.6, x2: 7.5, z2: -5.6,
        thickness: 0.35, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.8, height: 2.2, label: 'MAIN ENTRANCE' }
      },
      {
        id: 'p9_rubble_west',
        roomName: 'Confined Space Crawlway West',
        theme: 'propulsion',
        x1: -7.5, z1: -1.0, x2: -1.0, z2: -1.0,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.3, height: 2.15, label: 'CRAWLWAY W' }
      },
      {
        id: 'p9_rubble_east',
        roomName: 'Debris Navigation Arena East',
        theme: 'telemetry',
        x1: 1.0, z1: -1.0, x2: 7.5, z2: -1.0,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.3, height: 2.15, label: 'DEBRIS FIELD' }
      },
      {
        id: 'p9_upper_chamber',
        roomName: 'Thermal Marker Triage Center',
        theme: 'aerodynamics',
        x1: -4.5, z1: 3.5, x2: 4.5, z2: 3.5,
        thickness: 0.28, height: 2.5,
        doorway: { centerPos: 0.5, width: 2.4, height: 2.15, label: 'TRIAGE CENTER' }
      }
    ],
    survivors: [
      { id: 1, name: 'SURVIVOR 01', grid: 'A2', room: 'Confined Tunnel Apex', x: -5.5, z: -3.5 },
      { id: 2, name: 'SURVIVOR 02', grid: 'D2', room: 'Staging Ante-Room', x: 0.0, z: -3.5 },
      { id: 3, name: 'SURVIVOR 03', grid: 'F2', room: 'Debris Breach Alpha', x: 5.5, z: -3.5 },
      { id: 4, name: 'SURVIVOR 04', grid: 'B4', room: 'Void Space Bravo', x: -3.5, z: 1.5 },
      { id: 5, name: 'SURVIVOR 05', grid: 'E4', room: 'Collapse Zone Charlie', x: 3.5, z: 1.5 },
      { id: 6, name: 'SURVIVOR 06', grid: 'D6', room: 'Triage Extraction Chamber', x: 0.0, z: 5.5 }
    ],
    waypoints: [
      new THREE.Vector3(0, 1.5, -8.8),
      new THREE.Vector3(0, 1.5, -4.5),
      new THREE.Vector3(-5.5, 1.5, -3.5),
      new THREE.Vector3(-3.5, 1.5, 1.5),
      new THREE.Vector3(0.0, 1.5, 5.5),
      new THREE.Vector3(3.5, 1.5, 1.5),
      new THREE.Vector3(5.5, 1.5, -3.5),
      new THREE.Vector3(0.0, 1.5, -3.5),
      new THREE.Vector3(0, 1.5, -4.5),
      new THREE.Vector3(0, 1.5, -8.8)
    ]
  }
];

// =========================================================================
// REALISTIC PROCEDURAL CANVAS TEXTURE BUILDERS
// =========================================================================

// 1. Ultra-Crisp High-DPI Entrance Wall Banner Plaque (2048x512, 4:1 Ratio)
function createEntranceBannerTexture(bannerText: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // 1. Brushed Titanium & Deep Carbon Background Plate
  const grad = ctx.createLinearGradient(0, 0, 2048, 512);
  grad.addColorStop(0, '#070b14');
  grad.addColorStop(0.3, '#101726');
  grad.addColorStop(0.5, '#16233b');
  grad.addColorStop(0.7, '#101726');
  grad.addColorStop(1, '#070b14');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 2048, 512);

  // 2. Heavy Architectural Gold Framing
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 14;
  ctx.strokeRect(18, 18, 2012, 476);

  ctx.strokeStyle = 'rgba(245, 158, 11, 0.5)';
  ctx.lineWidth = 3;
  ctx.strokeRect(34, 34, 1980, 444);

  // Corner decorative golden brackets
  const cornerSize = 48;
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(18, 18, cornerSize, 10);
  ctx.fillRect(18, 18, 10, cornerSize);
  ctx.fillRect(2030 - cornerSize, 18, cornerSize, 10);
  ctx.fillRect(2020, 18, 10, cornerSize);
  ctx.fillRect(18, 484, cornerSize, 10);
  ctx.fillRect(18, 494 - cornerSize, 10, cornerSize);
  ctx.fillRect(2030 - cornerSize, 484, cornerSize, 10);
  ctx.fillRect(2020, 494 - cornerSize, 10, cornerSize);

  // 3. Central Team Phoenix Eagle Emblem
  const centerX = 1024;
  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.arc(centerX, 90, 42, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#0a101d';
  ctx.beginPath();
  ctx.arc(centerX, 90, 36, 0, Math.PI * 2);
  ctx.fill();

  // Eagle stylized silhouette inside
  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.moveTo(centerX, 68);
  ctx.lineTo(centerX + 16, 98);
  ctx.lineTo(centerX, 108);
  ctx.lineTo(centerX - 16, 98);
  ctx.closePath();
  ctx.fill();

  // Wings Left & Right (vector paths)
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(centerX - 50, 90);
  ctx.lineTo(centerX - 180, 75);
  ctx.lineTo(centerX - 240, 100);
  ctx.moveTo(centerX + 50, 90);
  ctx.lineTo(centerX + 180, 75);
  ctx.lineTo(centerX + 240, 100);
  ctx.stroke();

  // 4. Header Badge - Clean solid sans-serif typography
  ctx.fillStyle = '#38bdf8';
  ctx.font = '900 36px "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('TEAM PHOENIX - AEROSPACE ENGINEERING DIVISION', centerX, 175);

  // 5. MAIN HEADLINE: "Welcome to Phoenix Aeris Workspace"
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 68px "Arial Black", "Montserrat", Impact, sans-serif';
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = 6;
  ctx.strokeText(bannerText.toUpperCase(), centerX, 265);
  ctx.fillText(bannerText.toUpperCase(), centerX, 265);

  // 6. Subtitle - Bold high-DPI sans-serif
  ctx.fillStyle = '#f59e0b';
  ctx.font = '900 32px "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillText('MEPCO SCHLENK ENGINEERING COLLEGE (AUTONOMOUS), SIVAKASI', centerX, 345);

  // 7. Department & Flight Arena - Bold solid typography
  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.font = 'bold 24px "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillText('DEPARTMENT OF MECHANICAL ENGINEERING • SAEINDIA COLLEGIATE CLUB', centerX, 395);
  ctx.fillText('NIDAR 2027 BENCHMARK - AUTONOMOUS AVIONICS RESEARCH COMPLEX', centerX, 430);

  // 8. 4 Corner Heavy Mounting Bolts
  const bolts = [[44, 44], [2004, 44], [44, 468], [2004, 468]];
  bolts.forEach(([bx, by]) => {
    ctx.fillStyle = '#64748b';
    ctx.beginPath();
    ctx.arc(bx, by, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(bx - 6, by);
    ctx.lineTo(bx + 6, by);
    ctx.stroke();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 16;
  tex.needsUpdate = true;
  return tex;
}

// 2. Realistic Building Wall Texture with Baseboards and Accent Colors
function createBuildingWallTexture(
  theme: 'reception' | 'aerodynamics' | 'avionics' | 'propulsion' | 'telemetry' | 'bunker',
  roomTitle: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  let wallColor = '#f1ece1'; // Warm cream drywall
  let accentColor = '#1e3a8a';
  let accentBand = true;

  if (theme === 'aerodynamics') {
    wallColor = '#1a365d'; // Deep Phoenix Navy Blue
    accentColor = '#f59e0b'; // Gold trim
  } else if (theme === 'avionics') {
    wallColor = '#0369a1'; // Aerospace Tech Cyan
    accentColor = '#38bdf8';
  } else if (theme === 'propulsion') {
    wallColor = '#991b1b'; // Engineering Crimson
    accentColor = '#facc15';
  } else if (theme === 'telemetry') {
    wallColor = '#1f2937'; // Modern Slate Grey
    accentColor = '#f59e0b';
  } else if (theme === 'reception') {
    wallColor = '#242b38'; // Modern Architectural Dark Facade
    accentColor = '#f59e0b';
  }

  // Wall Base Paint
  ctx.fillStyle = wallColor;
  ctx.fillRect(0, 0, 1024, 512);

  // Plaster grain
  ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
  for (let i = 0; i < 2000; i++) {
    const rx = Math.random() * 1024;
    const ry = Math.random() * 512;
    ctx.fillRect(rx, ry, 2, 2);
  }

  // Top Architectural Crown Molding
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 1024, 22);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
  ctx.fillRect(0, 22, 1024, 4);

  // Bottom Skirting Board / Baseboard
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 452, 1024, 60);
  ctx.fillStyle = '#334155';
  ctx.fillRect(0, 452, 1024, 5);

  // Mid-wall Feature Accent Band
  if (accentBand) {
    ctx.fillStyle = accentColor;
    ctx.fillRect(0, 180, 1024, 8);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.fillRect(0, 192, 1024, 2);
  }

  // Room Title & Department Signage
  const isDarkWall = ['aerodynamics', 'avionics', 'propulsion', 'telemetry', 'reception'].includes(theme);
  ctx.fillStyle = isDarkWall ? '#ffffff' : '#0f172a';
  ctx.font = 'bold 28px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(roomTitle.toUpperCase(), 512, 140);

  ctx.fillStyle = accentColor;
  ctx.font = 'bold 14px "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillText('Mepco Schlenk Engineering College (Autonomous), Sivakasi', 512, 165);

  // Whiteboard / Technical Spec Card
  if (theme === 'aerodynamics' || theme === 'avionics') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(680, 230, 280, 160);
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 4;
    ctx.strokeRect(680, 230, 280, 160);

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'left';
    ctx.fillText('FLIGHT DYNAMICS EQUATIONS:', 692, 255);
    ctx.fillStyle = '#2563eb';
    ctx.fillText('T = Ct * ρ * A * (ΩR)²', 692, 280);
    ctx.fillText('L/D Ratio Max = 14.8', 692, 305);
    ctx.fillText('Ducted Shroud Gain = +18%', 692, 330);
    ctx.fillStyle = '#059669';
    ctx.fillText('SLAM Fast-LIO Status: 60Hz OK', 692, 355);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

// 3. Polished Epoxy Lab Floor with Outside Apron Markings
function createPolishedLabFloorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  // High-gloss Light Grey Epoxy Flooring
  ctx.fillStyle = '#222834';
  ctx.fillRect(0, 0, 1024, 1024);

  // Outdoor Tarmac Section at South (bottom 15% of floor, Z < -5.6)
  ctx.fillStyle = '#181e28';
  ctx.fillRect(0, 870, 1024, 154);

  // Terrazzo flecks
  for (let i = 0; i < 4000; i++) {
    const x = Math.random() * 1024;
    const y = Math.random() * 1024;
    const s = Math.random() * 2 + 1;
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.2)';
    ctx.fillRect(x, y, s, s);
  }

  // 6x6 Tile Expansion Joints
  const step = 1024 / 6;
  ctx.strokeStyle = '#151922';
  ctx.lineWidth = 3;
  for (let i = 0; i <= 6; i++) {
    ctx.beginPath();
    ctx.moveTo(i * step, 0);
    ctx.lineTo(i * step, 1024);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i * step);
    ctx.lineTo(1024, i * step);
    ctx.stroke();
  }

  // Exterior Building Threshold Line (Z = -5.6)
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(0, 870);
  ctx.lineTo(1024, 870);
  ctx.stroke();

  // Safety Walkway
  ctx.strokeStyle = 'rgba(245, 158, 11, 0.45)';
  ctx.lineWidth = 4;
  ctx.strokeRect(step * 2.2, 0, step * 1.6, 870);

  // Outside Launch Pad D1 Target at Bottom Apron (Row 1, D)
  const padX = step * 3;
  const padY = 945;
  ctx.fillStyle = 'rgba(245, 158, 11, 0.25)';
  ctx.fillRect(padX - 55, padY - 55, 110, 110);
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 6;
  ctx.strokeRect(padX - 55, padY - 55, 110, 110);

  // Crosshairs & Launch Target
  ctx.beginPath();
  ctx.arc(padX, padY, 40, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 32px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('H', padX, padY);

  ctx.fillStyle = '#f59e0b';
  ctx.font = 'bold 11px monospace';
  ctx.fillText('OUTDOOR STAGING PAD [D1]', padX, padY + 38);

  // Grid Stencils
  const cols = ['A', 'B', 'C', 'D', 'E', 'F'];
  ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
  ctx.font = 'bold 20px monospace';
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 6; c++) {
      ctx.fillText(`${cols[c]}${6 - r}`, c * step + 35, r * step + 40);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}

// =========================================================================
// REALISTIC PHOENIX AERIS UAV 3D MODEL BUILDER
// =========================================================================

function buildPhoenixAerisUav(): {
  droneGroup: THREE.Group;
  chassis: THREE.Group;
  rotors: THREE.Mesh[];
  lidarPuck: THREE.Mesh;
  headlights: THREE.SpotLight[];
} {
  const droneGroup = new THREE.Group();
  const chassis = new THREE.Group();
  droneGroup.add(chassis);

  const carbonMat = new THREE.MeshStandardMaterial({
    color: 0x111622,
    roughness: 0.25,
    metalness: 0.9
  });

  const aluminumMat = new THREE.MeshStandardMaterial({
    color: 0xd1d5db,
    roughness: 0.2,
    metalness: 0.95
  });

  const ductMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    roughness: 0.35,
    metalness: 0.4
  });

  const amberTrimMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    roughness: 0.3,
    metalness: 0.6
  });

  const motorBellMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.2,
    metalness: 0.95
  });

  const propMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.3,
    metalness: 0.7
  });

  // 1. Aerodynamic Monocoque Center Fuselage Canopy
  const canopyGeom = new THREE.ConeGeometry(0.35, 0.22, 6);
  canopyGeom.rotateX(Math.PI / 2);
  const canopy = new THREE.Mesh(canopyGeom, carbonMat);
  canopy.position.set(0, 0.08, 0.04);
  canopy.scale.set(1.1, 0.7, 1.4);
  chassis.add(canopy);

  // Central Hub Plates
  const topPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.04, 8), carbonMat);
  topPlate.position.y = 0.04;
  chassis.add(topPlate);

  const bottomPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.04, 8), carbonMat);
  bottomPlate.position.y = -0.08;
  chassis.add(bottomPlate);

  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.03, 0.55), amberTrimMat);
  spine.position.set(0, 0.16, 0.02);
  chassis.add(spine);

  // 2. High-Performance 4-Arm Carbon Tubes
  const armCoords = [
    [-0.42, -0.42], [0.42, -0.42],
    [-0.42, 0.42], [0.42, 0.42]
  ];

  const rotorMeshes: THREE.Mesh[] = [];

  armCoords.forEach(([mx, mz], idx) => {
    const armLen = Math.hypot(mx, mz);
    const armAngle = Math.atan2(mx, mz);
    const armGeom = new THREE.CylinderGeometry(0.025, 0.025, armLen, 12);
    armGeom.rotateX(Math.PI / 2);
    const arm = new THREE.Mesh(armGeom, carbonMat);
    arm.position.set(mx * 0.5, -0.02, mz * 0.5);
    arm.rotation.y = armAngle;
    chassis.add(arm);

    const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.08), aluminumMat);
    clamp.position.set(mx, 0.0, mz);
    chassis.add(clamp);

    // Aerodynamic Airfoil Ducted Fan Shroud (360° Guard)
    const ductGroup = new THREE.Group();
    ductGroup.position.set(mx, 0.05, mz);
    chassis.add(ductGroup);

    const shroudGeom = new THREE.CylinderGeometry(0.26, 0.25, 0.14, 24, 1, true);
    const outerShroud = new THREE.Mesh(shroudGeom, ductMat);
    ductGroup.add(outerShroud);

    const lipGeom = new THREE.TorusGeometry(0.258, 0.02, 10, 24);
    lipGeom.rotateX(Math.PI / 2);
    const lipRing = new THREE.Mesh(lipGeom, amberTrimMat);
    lipRing.position.y = 0.07;
    ductGroup.add(lipRing);

    const diffRing = new THREE.Mesh(lipGeom, carbonMat);
    diffRing.position.y = -0.07;
    ductGroup.add(diffRing);

    // 3 Stator Guide Vanes
    for (let v = 0; v < 3; v++) {
      const vAngle = (v * Math.PI * 2) / 3;
      const vaneGeom = new THREE.BoxGeometry(0.015, 0.03, 0.22);
      const vane = new THREE.Mesh(vaneGeom, carbonMat);
      vane.position.set(Math.sin(vAngle) * 0.12, -0.02, Math.cos(vAngle) * 0.12);
      vane.rotation.y = vAngle;
      ductGroup.add(vane);
    }

    // Brushless Motor Bell
    const motorBell = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.08, 16), motorBellMat);
    motorBell.position.y = 0.02;
    ductGroup.add(motorBell);

    const motorCap = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.02, 16), aluminumMat);
    motorCap.position.y = 0.06;
    ductGroup.add(motorCap);

    // 3-Blade Twisted Bullnose Propeller
    const propHub = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.03, 12), aluminumMat);
    propHub.position.y = 0.08;
    ductGroup.add(propHub);

    const propAssembly = new THREE.Mesh();
    for (let b = 0; b < 3; b++) {
      const bAngle = (b * Math.PI * 2) / 3;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.012, 0.22), propMat);
      blade.position.set(Math.sin(bAngle) * 0.11, 0.08, Math.cos(bAngle) * 0.11);
      blade.rotation.y = bAngle;
      blade.rotation.x = 0.18;
      propAssembly.add(blade);
    }
    ductGroup.add(propAssembly);
    rotorMeshes.push(propAssembly);

    // Navigation LEDs
    const isFront = mz > 0;
    const isLeft = mx < 0;
    const ledColor = isFront ? (isLeft ? 0xef4444 : 0x10b981) : 0xffffff;
    const navLed = new THREE.Mesh(
      new THREE.SphereGeometry(0.025, 8, 8),
      new THREE.MeshBasicMaterial({ color: ledColor })
    );
    navLed.position.set(mx * 1.45, 0.05, mz * 1.45);
    chassis.add(navLed);
  });

  // 4. LiDAR Puck
  const lidarPuck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.14, 0.12, 20),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, emissive: 0x0284c7, emissiveIntensity: 0.9 })
  );
  lidarPuck.position.y = 0.24;
  chassis.add(lidarPuck);

  // RTK GPS Mast
  const gpsMast = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.24, 8), carbonMat);
  gpsMast.position.set(0, 0.2, -0.28);
  chassis.add(gpsMast);

  const gpsDome = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.03, 16), aluminumMat);
  gpsDome.position.set(0, 0.32, -0.28);
  chassis.add(gpsDome);

  // 5. 4K FLIR Camera Gimbal
  const cameraBall = new THREE.Mesh(new THREE.SphereGeometry(0.065, 16, 16), carbonMat);
  cameraBall.position.set(0, -0.16, 0.28);
  chassis.add(cameraBall);

  const lens = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.035, 0.02, 16),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.9, roughness: 0.1 })
  );
  lens.rotation.x = Math.PI / 2;
  lens.position.set(0, -0.16, 0.34);
  chassis.add(lens);

  // 6. LiPo Battery with XT60
  const lipo = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.09, 0.32), carbonMat);
  lipo.position.set(0, -0.16, -0.05);
  chassis.add(lipo);

  const xt60 = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, 0.03, 0.05),
    new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.3 })
  );
  xt60.position.set(0.08, -0.14, -0.18);
  chassis.add(xt60);

  // 7. Twin Headlights
  const headlights: THREE.SpotLight[] = [];
  [-0.12, 0.12].forEach((hx) => {
    const hl = new THREE.SpotLight(0xffffff, 4.5, 14, Math.PI / 5, 0.35);
    hl.position.set(hx, -0.05, 0.28);
    hl.target.position.set(hx, -1.0, 8.0);
    chassis.add(hl);
    chassis.add(hl.target);
    headlights.push(hl);
  });

  return { droneGroup, chassis, rotors: rotorMeshes, lidarPuck, headlights };
}

// =========================================================================
// MAIN SIMULATOR COMPONENT
// =========================================================================

export const DroneFlightSimulator: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  // Active Workspace Layout
  const [layoutIndex, setLayoutIndex] = useState<number>(0);
  const currentLayout = WORKSPACE_LAYOUTS[layoutIndex];

  // Pre-Arm Checklist State (Requires manual selection or clicking "Pass all checks")
  const [preArmChecks, setPreArmChecks] = useState({
    imu: false,
    opticalFlow: false,
    slam: false,
    propGuards: false,
    battery: false,
    radioLink: false,
    failsafe: false
  });

  // Simulator Lifecycle Stages:
  // Step 1: "Launch Flight Simulation" (Initializes simulation systems & unlocks pre-flight checks)
  // Step 2: Pre-flight checks manually checked (or pass all)
  // Step 3: Arming stuff (Arm motors at ground idle on Pad D1)
  // Step 4: Flight (Takeoff on manual input & explore workspace)
  const [hasLaunchedSim, setHasLaunchedSim] = useState<boolean>(false);
  const [isArmed, setIsArmed] = useState<boolean>(false);
  const [isFlying, setIsFlying] = useState<boolean>(false);
  const [flightMode, setFlightMode] = useState<'MANUAL_GCS' | 'AUTONOMOUS_SLAM'>('MANUAL_GCS');
  const [cameraMode, setCameraMode] = useState<'CHASE' | 'FPV_GCS' | 'TOP_DOWN'>('CHASE');
  const [isMuted, setIsMuted] = useState<boolean>(false);

  // Obstacle Collision Abort State
  const [isCollisionAborted, setIsCollisionAborted] = useState<boolean>(false);
  const [collisionDetails, setCollisionDetails] = useState<{
    obstacle: string;
    grid: string;
    impactSpeed: string;
  } | null>(null);

  // Telemetry
  const [altitude, setAltitude] = useState<number>(0.0);
  const [speedMps, setSpeedMps] = useState<number>(0.0);
  const [currentGrid, setCurrentGrid] = useState<string>('D1');
  const [coveragePercent, setCoveragePercent] = useState<number>(10);
  const [missionComplete, setMissionComplete] = useState<boolean>(false);

  // Live 2D Flight Trail across the 15m grid
  const [flightTrail, setFlightTrail] = useState<{ x: number; y: number }[]>([
    { x: 50.0, y: 95.3 }
  ]);
  const trailPointsRef = useRef<{ x: number; y: number }[]>([
    { x: 50.0, y: 95.3 }
  ]);
  const lastTrailTimeRef = useRef<number>(0);

  // Survivors State
  const [survivors, setSurvivors] = useState<SurvivorLocation[]>(() => {
    return currentLayout.survivors.map((s) => ({
      id: s.id,
      name: s.name,
      gridBox: s.grid,
      roomName: s.room,
      worldX: s.x,
      worldZ: s.z,
      tagged: false,
      heatSignature: +(36.8 + Math.random() * 0.8).toFixed(1)
    }));
  });

  const [exploredCells, setExploredCells] = useState<Set<string>>(new Set(['D1']));

  // Keys Tracking Ref
  const keysRef = useRef<{ [key: string]: boolean }>({});

  // 3D Engine References
  const simRef = useRef({
    isArmed: false,
    isFlying: false,
    flightMode: 'MANUAL_GCS' as 'MANUAL_GCS' | 'AUTONOMOUS_SLAM',
    cameraMode: 'CHASE' as 'CHASE' | 'FPV_GCS' | 'TOP_DOWN',
    isAborted: false,
    pos: new THREE.Vector3(0, 0.2, -8.8), // Starts outside on Launch Pad D1, far from entrance
    vel: new THREE.Vector3(0, 0, 0),
    yaw: 0,
    camYaw: 0, // Smooth orbit angle tracking
    pitch: 0,
    roll: 0,
    rotorAngle: 0,
    lidarSpinAngle: 0,
    autoWaypointIdx: 0,
    cameraPos: new THREE.Vector3(0, 1.15, -11.0),
    cameraLook: new THREE.Vector3(0, 0.5, -8.8),
    colliders: [] as ColliderBox[],
    sparks: [] as { mesh: THREE.Mesh; vel: THREE.Vector3; life: number }[],
    scene: null as THREE.Scene | null,
    camera: null as THREE.PerspectiveCamera | null,
    renderer: null as THREE.WebGLRenderer | null,
    drone: null as THREE.Group | null,
    chassis: null as THREE.Group | null,
    rotors: [] as THREE.Mesh[],
    lidarPuck: null as THREE.Mesh | null,
    survivorMeshes: [] as { id: number; mesh: THREE.Group; light: THREE.PointLight }[]
  });

  const allChecksPassed = Object.values(preArmChecks).every(Boolean);

  // Sync survivors on layout change
  useEffect(() => {
    setSurvivors(
      currentLayout.survivors.map((s) => ({
        id: s.id,
        name: s.name,
        gridBox: s.grid,
        roomName: s.room,
        worldX: s.x,
        worldZ: s.z,
        tagged: false,
        heatSignature: +(36.8 + Math.random() * 0.8).toFixed(1)
      }))
    );
    setExploredCells(new Set(['D1']));
    setCoveragePercent(10);
    setMissionComplete(false);
  }, [layoutIndex]);

  // Restart / Reset Sortie Handler
  const handleRestartSortie = useCallback(() => {
    soundEngine.initContext();
    soundEngine.playClick();
    soundEngine.stopDrone();

    setLayoutIndex((prev) => (prev + 1) % WORKSPACE_LAYOUTS.length);

    setIsCollisionAborted(false);
    setCollisionDetails(null);
    setHasLaunchedSim(false);
    setIsArmed(false);
    setIsFlying(false);
    setPreArmChecks({
      imu: false,
      opticalFlow: false,
      slam: false,
      propGuards: false,
      battery: false,
      radioLink: false,
      failsafe: false
    });

    const s = simRef.current;
    s.isAborted = false;
    s.isArmed = false;
    s.isFlying = false;
    s.pos.set(0, 0.2, -8.8);
    s.vel.set(0, 0, 0);
    s.yaw = 0;
    s.camYaw = 0;
    s.pitch = 0;
    s.roll = 0;
    s.autoWaypointIdx = 0;
    s.cameraPos.set(0, 1.15, -11.0);

    if (s.drone) {
      s.drone.position.set(0, 0.2, -8.8);
      s.drone.rotation.set(0, 0, 0);
    }
    if (s.chassis) {
      s.chassis.rotation.set(0, 0, 0);
    }

    setAltitude(0.0);
    setSpeedMps(0.0);
    setCurrentGrid('D1');
    trailPointsRef.current = [{ x: 50.0, y: 95.3 }];
    setFlightTrail([{ x: 50.0, y: 95.3 }]);
  }, []);

  // Step 1: Launch Flight Simulation -> Initializes GCS & unlocks pre-flight checks
  const handleLaunchSimulation = () => {
    soundEngine.initContext();
    soundEngine.playSuccess();
    setHasLaunchedSim(true);
    setIsCollisionAborted(false);
    setCollisionDetails(null);
  };

  // Step 3: Arming Motors -> Spools up motors at ground idle on Pad D1 awaiting flight
  const handleArmMotors = () => {
    if (!allChecksPassed) return;
    soundEngine.initContext();
    soundEngine.playSuccess();
    soundEngine.setDroneAudio(0.35, false);

    setIsArmed(true);
    setIsFlying(false); // Idle on pad D1!
    setIsCollisionAborted(false);
    setCollisionDetails(null);

    const s = simRef.current;
    s.isArmed = true;
    s.isFlying = false;
    s.isAborted = false;
    s.pos.set(0, 0.2, -8.8);
    s.vel.set(0, 0, 0);
    s.yaw = 0;
    s.camYaw = 0;
    s.cameraPos.set(0, 1.15, -11.0);
    setAltitude(0.0);
    setSpeedMps(0.0);
  };

  // Disarm Motors / Abort Sortie
  const handleDisarmMotors = () => {
    soundEngine.stopDrone();
    soundEngine.playClick();
    setIsArmed(false);
    setIsFlying(false);
    setHasLaunchedSim(false);

    const s = simRef.current;
    s.isArmed = false;
    s.isFlying = false;
    s.pos.set(0, 0.2, -8.8);
    s.vel.set(0, 0, 0);
    if (s.drone) {
      s.drone.position.set(0, 0.2, -8.8);
      s.drone.rotation.set(0, 0, 0);
    }
    setAltitude(0.0);
    setSpeedMps(0.0);
  };

  const handleRunAllChecks = () => {
    soundEngine.initContext();
    soundEngine.playClick();
    const keys = Object.keys(preArmChecks) as (keyof typeof preArmChecks)[];
    keys.forEach((key, idx) => {
      setTimeout(() => {
        setPreArmChecks((prev) => ({ ...prev, [key]: true }));
        soundEngine.playClick();
      }, (idx + 1) * 120);
    });
  };

  const toggleCheck = (key: keyof typeof preArmChecks) => {
    soundEngine.initContext();
    soundEngine.playClick();
    setPreArmChecks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }
      keysRef.current[e.key.toLowerCase()] = true;
      keysRef.current[e.code] = true;

      if (e.key === ' ' && isCollisionAborted) {
        handleRestartSortie();
        return;
      }

      if (e.key === 'c' || e.key === 'C') {
        const nextCam = cameraMode === 'CHASE' ? 'FPV_GCS' : cameraMode === 'FPV_GCS' ? 'TOP_DOWN' : 'CHASE';
        setCameraMode(nextCam);
        simRef.current.cameraMode = nextCam;
        soundEngine.playClick();
      }

      if (e.key === 'r' || e.key === 'R') {
        handleRestartSortie();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = false;
      keysRef.current[e.code] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      soundEngine.stopDrone();
    };
  }, [cameraMode, isCollisionAborted, handleRestartSortie]);

  // =========================================================================
  // THREE.JS 3D WORKSPACE SETUP & RUNTIME ENGINE
  // =========================================================================
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 700;
    const height = 490;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0f1d);
    scene.fog = new THREE.FogExp2(0x0d1424, 0.022);
    simRef.current.scene = scene;

    const camera = new THREE.PerspectiveCamera(65, width / height, 0.1, 300);
    camera.position.set(0, 0.58, -8.35);
    simRef.current.camera = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.7;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    simRef.current.renderer = renderer;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xfff7ed, 0x1e293b, 0.65);
    scene.add(hemiLight);

    // Indoor Room Lights
    const ceilingLights = [
      { x: 0, z: -3.8, col: 0xfffbeb, intensity: 3.2 },
      { x: -5.0, z: -3.8, col: 0xe0f2fe, intensity: 2.8 },
      { x: -5.0, z: 2.2, col: 0xbae6fd, intensity: 2.8 },
      { x: -5.0, z: 5.6, col: 0xfef08a, intensity: 2.8 },
      { x: 5.0, z: -3.8, col: 0xfef3c7, intensity: 2.8 },
      { x: 5.0, z: 2.2, col: 0xfecaca, intensity: 2.8 },
      { x: 5.0, z: 5.6, col: 0xe0f2fe, intensity: 2.8 }
    ];

    ceilingLights.forEach((cl) => {
      const pl = new THREE.PointLight(cl.col, cl.intensity, 11);
      pl.position.set(cl.x, 2.4, cl.z);
      scene.add(pl);

      const troffer = new THREE.Mesh(
        new THREE.BoxGeometry(1.2, 0.05, 0.6),
        new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.7 })
      );
      troffer.position.set(cl.x, 2.48, cl.z);
      scene.add(troffer);
    });

    // Floor (Polished Epoxy Interior + Expanded Outdoor Apron)
    const floorTexture = createPolishedLabFloorTexture();
    const floorMat = new THREE.MeshStandardMaterial({ 
      map: floorTexture, 
      roughness: 0.45, 
      metalness: 0.35 
    });
    // Expanded floor spanning from Z = -12.2 to +7.5 (length = 19.7m, width = 15m)
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(15, 19.7), floorMat);
    floor.position.set(0, 0, -2.35);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // Indoor Ceiling (Covering only the interior workspace from Z = -5.6 to +7.5)
    // Outdoor apron at Z < -5.6 remains open to the sky!
    const ceilingMat = new THREE.MeshStandardMaterial({ color: 0x1e2433, roughness: 0.85 });
    const indoorCeiling = new THREE.Mesh(new THREE.PlaneGeometry(15, 13.1), ceilingMat);
    indoorCeiling.position.set(0, 2.5, 0.95);
    indoorCeiling.rotation.x = Math.PI / 2;
    scene.add(indoorCeiling);

    // Colliders List
    const collidersList: ColliderBox[] = [];
    const wallGroup = new THREE.Group();
    const outerWallTex = createBuildingWallTexture('reception', 'AERIS FACILITY PERIMETER');
    const outerWallMat = new THREE.MeshStandardMaterial({ map: outerWallTex, roughness: 0.6 });

    // West Perimeter (Interior Wall)
    const wWall = new THREE.Mesh(new THREE.BoxGeometry(0.35, 2.5, 13.1), outerWallMat);
    wWall.position.set(-7.5, 1.25, 0.95);
    wallGroup.add(wWall);
    collidersList.push({ minX: -7.7, maxX: -7.3, minZ: -5.6, maxZ: 7.5, minY: 0, maxY: 2.5, name: 'West Exterior Wall', grid: 'A3' });

    // East Perimeter (Interior Wall)
    const eWall = new THREE.Mesh(new THREE.BoxGeometry(0.35, 2.5, 13.1), outerWallMat);
    eWall.position.set(7.5, 1.25, 0.95);
    wallGroup.add(eWall);
    collidersList.push({ minX: 7.3, maxX: 7.7, minZ: -5.6, maxZ: 7.5, minY: 0, maxY: 2.5, name: 'East Exterior Wall', grid: 'F3' });

    // North Perimeter
    const nWall = new THREE.Mesh(new THREE.BoxGeometry(15, 2.5, 0.35), outerWallMat);
    nWall.position.set(0, 1.25, 7.5);
    wallGroup.add(nWall);
    collidersList.push({ minX: -7.5, maxX: 7.5, minZ: 7.3, maxZ: 7.7, minY: 0, maxY: 2.5, name: 'North Exterior Wall', grid: 'C6' });

    // Outdoor Apron South Boundary Railing (Z = -12.2)
    const sRail = new THREE.Mesh(new THREE.BoxGeometry(15, 0.8, 0.2), outerWallMat);
    sRail.position.set(0, 0.4, -12.2);
    wallGroup.add(sRail);
    collidersList.push({ minX: -7.5, maxX: 7.5, minZ: -12.4, maxZ: -12.0, minY: 0, maxY: 0.8, name: 'Apron Perimeter Railing', grid: 'D1' });

    // Outdoor Apron West Railing (Z = -5.6 to -12.2)
    const wRail = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.8, 6.6), outerWallMat);
    wRail.position.set(-7.5, 0.4, -8.9);
    wallGroup.add(wRail);
    collidersList.push({ minX: -7.7, maxX: -7.3, minZ: -12.2, maxZ: -5.6, minY: 0, maxY: 0.8, name: 'West Apron Railing', grid: 'A1' });

    // Outdoor Apron East Railing (Z = -5.6 to -12.2)
    const eRail = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.8, 6.6), outerWallMat);
    eRail.position.set(7.5, 0.4, -8.9);
    wallGroup.add(eRail);
    collidersList.push({ minX: 7.3, maxX: 7.7, minZ: -12.2, maxZ: -5.6, minY: 0, maxY: 0.8, name: 'East Apron Railing', grid: 'F1' });

    // Dedicated Helipad / Staging Pad D1 Marker on the Tarmac
    const helipadGroup = new THREE.Group();
    helipadGroup.position.set(0, 0.015, -8.8);

    const padBase = new THREE.Mesh(
      new THREE.CircleGeometry(1.6, 32),
      new THREE.MeshBasicMaterial({ color: 0x0f172a })
    );
    padBase.rotation.x = -Math.PI / 2;
    helipadGroup.add(padBase);

    const padRing = new THREE.Mesh(
      new THREE.RingGeometry(1.35, 1.5, 32),
      new THREE.MeshBasicMaterial({ color: 0xf59e0b, side: THREE.DoubleSide })
    );
    padRing.rotation.x = -Math.PI / 2;
    helipadGroup.add(padRing);

    const padInnerRing = new THREE.Mesh(
      new THREE.RingGeometry(0.95, 1.05, 32),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide })
    );
    padInnerRing.rotation.x = -Math.PI / 2;
    helipadGroup.add(padInnerRing);

    // 4 Corner Green Approach Beacons
    const padBeaconCoords = [[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5], [1.5, 1.5]];
    padBeaconCoords.forEach(([bx, bz]) => {
      const pl = new THREE.PointLight(0x10b981, 1.8, 3.5);
      pl.position.set(bx, 0.25, bz);
      helipadGroup.add(pl);
      const post = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.06, 0.15, 8),
        new THREE.MeshBasicMaterial({ color: 0x10b981 })
      );
      post.position.set(bx, 0.075, bz);
      helipadGroup.add(post);
    });

    scene.add(helipadGroup);

    // =========================================================================
    // PARTITION WALLS & SIDE DOORWAYS
    // =========================================================================
    currentLayout.partitions.forEach((part) => {
      const pLen = Math.hypot(part.x2 - part.x1, part.z2 - part.z1);
      const angle = Math.atan2(part.x2 - part.x1, part.z2 - part.z1);
      const midX = (part.x1 + part.x2) / 2;
      const midZ = (part.z1 + part.z2) / 2;

      const wallTex = createBuildingWallTexture(part.theme, part.roomName);
      const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.55 });

      if (!part.doorway) {
        const solidMesh = new THREE.Mesh(new THREE.BoxGeometry(part.thickness, part.height, pLen), wallMat);
        solidMesh.position.set(midX, part.height / 2, midZ);
        solidMesh.rotation.y = angle;
        solidMesh.castShadow = true;
        solidMesh.receiveShadow = true;
        wallGroup.add(solidMesh);

        const hW = (Math.abs(Math.sin(angle)) * pLen + part.thickness) / 2;
        const hD = (Math.abs(Math.cos(angle)) * pLen + part.thickness) / 2;
        collidersList.push({
          minX: midX - hW,
          maxX: midX + hW,
          minZ: midZ - hD,
          maxZ: midZ + hD,
          minY: 0,
          maxY: part.height,
          name: part.roomName,
          grid: computeGridBox(midX, midZ)
        });
      } else {
        const dw = part.doorway;
        const doorCenter = dw.centerPos * pLen - pLen / 2;
        const doorHalfW = dw.width / 2;

        const leftSegmentLen = Math.max(0.1, (doorCenter - doorHalfW) - (-pLen / 2));
        const rightSegmentLen = Math.max(0.1, (pLen / 2) - (doorCenter + doorHalfW));

        const subGroup = new THREE.Group();
        subGroup.position.set(midX, 0, midZ);
        subGroup.rotation.y = angle;

        if (leftSegmentLen > 0.1) {
          const leftMesh = new THREE.Mesh(new THREE.BoxGeometry(part.thickness, part.height, leftSegmentLen), wallMat);
          const leftZ = -pLen / 2 + leftSegmentLen / 2;
          leftMesh.position.set(0, part.height / 2, leftZ);
          subGroup.add(leftMesh);

          const worldLeftZ = midZ + Math.cos(angle) * leftZ;
          const worldLeftX = midX + Math.sin(angle) * leftZ;
          collidersList.push({
            minX: worldLeftX - (Math.abs(Math.sin(angle)) * leftSegmentLen + part.thickness) / 2,
            maxX: worldLeftX + (Math.abs(Math.sin(angle)) * leftSegmentLen + part.thickness) / 2,
            minZ: worldLeftZ - (Math.abs(Math.cos(angle)) * leftSegmentLen + part.thickness) / 2,
            maxZ: worldLeftZ + (Math.abs(Math.cos(angle)) * leftSegmentLen + part.thickness) / 2,
            minY: 0,
            maxY: part.height,
            name: `${part.roomName} (Left Doorpost)`,
            grid: computeGridBox(worldLeftX, worldLeftZ)
          });
        }

        if (rightSegmentLen > 0.1) {
          const rightMesh = new THREE.Mesh(new THREE.BoxGeometry(part.thickness, part.height, rightSegmentLen), wallMat);
          const rightZ = pLen / 2 - rightSegmentLen / 2;
          rightMesh.position.set(0, part.height / 2, rightZ);
          subGroup.add(rightMesh);

          const worldRightZ = midZ + Math.cos(angle) * rightZ;
          const worldRightX = midX + Math.sin(angle) * rightZ;
          collidersList.push({
            minX: worldRightX - (Math.abs(Math.sin(angle)) * rightSegmentLen + part.thickness) / 2,
            maxX: worldRightX + (Math.abs(Math.sin(angle)) * rightSegmentLen + part.thickness) / 2,
            minZ: worldRightZ - (Math.abs(Math.cos(angle)) * rightSegmentLen + part.thickness) / 2,
            maxZ: worldRightZ + (Math.abs(Math.cos(angle)) * rightSegmentLen + part.thickness) / 2,
            minY: 0,
            maxY: part.height,
            name: `${part.roomName} (Right Doorpost)`,
            grid: computeGridBox(worldRightX, worldRightZ)
          });
        }

        const lintelH = part.height - dw.height;
        if (lintelH > 0.05) {
          const lintelMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.8, roughness: 0.4 });
          const lintelMesh = new THREE.Mesh(new THREE.BoxGeometry(part.thickness, lintelH, dw.width), lintelMat);
          lintelMesh.position.set(0, dw.height + lintelH / 2, doorCenter);
          subGroup.add(lintelMesh);

          const worldDoorZ = midZ + Math.cos(angle) * doorCenter;
          const worldDoorX = midX + Math.sin(angle) * doorCenter;
          collidersList.push({
            minX: worldDoorX - dw.width / 2,
            maxX: worldDoorX + dw.width / 2,
            minZ: worldDoorZ - dw.width / 2,
            maxZ: worldDoorZ + dw.width / 2,
            minY: dw.height,
            maxY: part.height,
            name: `${part.roomName} (Door Header Lintel)`,
            grid: computeGridBox(worldDoorX, worldDoorZ)
          });
        }

        const frameMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.85 });
        const lj = new THREE.Mesh(new THREE.BoxGeometry(part.thickness + 0.04, dw.height, 0.08), frameMat);
        lj.position.set(0, dw.height / 2, doorCenter - doorHalfW);
        subGroup.add(lj);

        const rj = new THREE.Mesh(new THREE.BoxGeometry(part.thickness + 0.04, dw.height, 0.08), frameMat);
        rj.position.set(0, dw.height / 2, doorCenter + doorHalfW);
        subGroup.add(rj);

        const signMat = new THREE.MeshBasicMaterial({ color: 0x10b981 });
        const sign = new THREE.Mesh(new THREE.BoxGeometry(part.thickness + 0.06, 0.16, 0.45), signMat);
        sign.position.set(0, dw.height - 0.1, doorCenter);
        subGroup.add(sign);

        wallGroup.add(subGroup);
      }
    });

    scene.add(wallGroup);

    // =========================================================================
    // ENTRANCE WALL SIGNBOARD: "Welcome to Phoenix Aeris Workspace"
    // MOUNTED DIRECTLY ABOVE THE MAIN ENTRANCE DOUBLE DOORS (Z = -5.64)
    // FACING SOUTH (-Z) TOWARDS THE DRONE AT PAD D1 (Z = -8.8)
    // =========================================================================
    const bannerTex = createEntranceBannerTexture(currentLayout.bannerText);
    const bannerMat = new THREE.MeshStandardMaterial({
      map: bannerTex,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: bannerTex,
      emissiveIntensity: 0.45,
      roughness: 0.75,
      metalness: 0.05
    });

    // 4.8m wide x 1.2m high architectural sign geometry (exact 4:1 aspect ratio)
    // Custom BufferGeometry with normal explicitly facing South (-Z) towards pad D1
    // Left-to-right text orientation without any mirror inversion!
    // In camera view looking towards +Z:
    // Screen-left is world +X, Screen-right is world -X.
    const bW = 4.8;
    const bH = 1.2;
    const bannerGeo = new THREE.BufferGeometry();
    const positions = new Float32Array([
       bW / 2,  bH / 2, 0, // 0: Top-Left on screen (world +X)
      -bW / 2,  bH / 2, 0, // 1: Top-Right on screen (world -X)
       bW / 2, -bH / 2, 0, // 2: Bottom-Left on screen (world +X)
      -bW / 2, -bH / 2, 0  // 3: Bottom-Right on screen (world -X)
    ]);
    const uvs = new Float32Array([
      0, 1, // 0: Top-Left of texture
      1, 1, // 1: Top-Right of texture
      0, 0, // 2: Bottom-Left of texture
      1, 0  // 3: Bottom-Right of texture
    ]);
    const indices = [0, 2, 1, 2, 3, 1];
    bannerGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    bannerGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    bannerGeo.setIndex(indices);
    bannerGeo.computeVertexNormals();

    // Placed at Y = 2.45, Z = -5.66 (directly above double doors from Y=0 to Y=2.05)
    const bannerMesh = new THREE.Mesh(bannerGeo, bannerMat);
    bannerMesh.position.set(0, 2.45, -5.66);
    bannerMesh.castShadow = true;
    scene.add(bannerMesh);

    // Architectural Sign Backing Frame
    const frameBack = new THREE.Mesh(
      new THREE.BoxGeometry(4.9, 1.28, 0.04),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.9 })
    );
    frameBack.position.set(0, 2.45, -5.63);
    scene.add(frameBack);

    // Entrance Canopy Over Double Doors (sheltering entrance)
    const canopyMesh = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 0.1, 0.9),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.85, roughness: 0.3 })
    );
    canopyMesh.position.set(0, 2.05, -6.05);
    scene.add(canopyMesh);

    // Architectural Spotlights illuminating the Welcome Banner and Entrance from above
    const bannerSpotL = new THREE.SpotLight(0xffffff, 2.0, 12, Math.PI / 4, 0.4);
    bannerSpotL.position.set(-2.0, 3.2, -7.8);
    bannerSpotL.target.position.set(-0.8, 2.4, -5.64);
    scene.add(bannerSpotL);
    scene.add(bannerSpotL.target);

    const bannerSpotR = new THREE.SpotLight(0xffffff, 2.0, 12, Math.PI / 4, 0.4);
    bannerSpotR.position.set(2.0, 3.2, -7.8);
    bannerSpotR.target.position.set(0.8, 2.4, -5.64);
    scene.add(bannerSpotR);
    scene.add(bannerSpotR.target);

    simRef.current.colliders = collidersList;

    // Trapped Survivors in 3D
    const survMeshes: { id: number; mesh: THREE.Group; light: THREE.PointLight }[] = [];
    currentLayout.survivors.forEach((s) => {
      const g = new THREE.Group();
      
      const torso = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.18, 0.75, 8),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.6 })
      );
      torso.position.y = 0.38;
      g.add(torso);

      const head = new THREE.Mesh(
        new THREE.SphereGeometry(0.15, 8, 8),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.6 })
      );
      head.position.y = 0.85;
      g.add(head);

      const heatLight = new THREE.PointLight(0xef4444, 2.5, 5);
      heatLight.position.set(0, 1.1, 0);
      g.add(heatLight);

      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.3, 0.45, 16),
        new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.05;
      g.add(ring);

      g.position.set(s.x, 0, s.z);
      scene.add(g);
      survMeshes.push({ id: s.id, mesh: g, light: heatLight });
    });
    simRef.current.survivorMeshes = survMeshes;

    // High-Detail Phoenix Aeris Tactical Ducted UAV Model
    const droneModel = buildPhoenixAerisUav();
    simRef.current.drone = droneModel.droneGroup;
    simRef.current.chassis = droneModel.chassis;
    simRef.current.rotors = droneModel.rotors;
    simRef.current.lidarPuck = droneModel.lidarPuck;

    droneModel.droneGroup.position.set(0, 0.2, -8.8);
    scene.add(droneModel.droneGroup);

    // Animation & Responsive Physics Loop
    let animId: number;
    let lastTime = performance.now();

    const animate = (time: number) => {
      const dt = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;

      const s = simRef.current;
      const keys = keysRef.current;

      // Update particle sparks from collisions
      if (s.sparks.length > 0) {
        for (let i = s.sparks.length - 1; i >= 0; i--) {
          const sp = s.sparks[i];
          sp.life -= dt * 2.2;
          sp.mesh.position.addScaledVector(sp.vel, dt);
          sp.vel.y -= 9.8 * dt;
          if (sp.life <= 0) {
            scene.remove(sp.mesh);
            s.sparks.splice(i, 1);
          }
        }
      }

      // 360° LiDAR Scanner Rapid Spin
      if (s.lidarPuck) {
        s.lidarSpinAngle += 26.0 * dt;
        s.lidarPuck.rotation.y = s.lidarSpinAngle;
      }

      if (s.isArmed && !s.isAborted) {
        // Rotors spin: idle RPM when on pad, high RPM when flying
        const rotorSpd = s.isFlying ? 55.0 : 20.0;
        s.rotorAngle += rotorSpd * dt;
        s.rotors.forEach((r, idx) => {
          r.rotation.y = s.rotorAngle * (idx % 2 === 0 ? 1 : -1);
        });

        // Takeoff detection when armed on pad: lifts off on user keyboard input!
        if (!s.isFlying) {
          const wantsTakeoff = Boolean(
            keys['w'] || keys['arrowup'] || keys['shift'] || keys[' '] || keys['a'] || keys['d'] || keys['s']
          );
          if (wantsTakeoff) {
            s.isFlying = true;
            setIsFlying(true);
            s.pos.y = 0.45;
            s.vel.y = 1.0;
            if (!isMuted) soundEngine.setDroneAudio(0.7, true);
          } else {
            // Firmly parked on ground pad D1
            s.pos.set(0, 0.2, -8.8);
            s.vel.set(0, 0, 0);
            if (droneModel.droneGroup) {
              droneModel.droneGroup.position.set(0, 0.2, -8.8);
              droneModel.droneGroup.rotation.set(0, 0, 0);
            }
            setAltitude(0.0);
            setSpeedMps(0.0);
          }
        }

        if (s.isFlying) {
          // =========================================================
          // MANUAL GCS FLIGHT VS AUTONOMOUS SORTIE
          // =========================================================
          if (s.flightMode === 'MANUAL_GCS') {
            const fwd = Boolean(keys['w'] || keys['arrowup']);
            const back = Boolean(keys['s'] || keys['arrowdown']);
            const left = Boolean(keys['a']);
            const right = Boolean(keys['d']);
            const yawL = Boolean(keys['arrowleft'] || keys['q']);
            const yawR = Boolean(keys['arrowright'] || keys['e']);
            const climb = Boolean(keys['shift'] || keys[' ']);
            const descend = Boolean(keys['control'] || keys['x'] || keys['c']);

            // Yaw rotation
            if (yawL) s.yaw += 2.4 * dt;
            if (yawR) s.yaw -= 2.4 * dt;

            const fwdX = Math.sin(s.yaw);
            const fwdZ = Math.cos(s.yaw);
            const rX = Math.cos(s.yaw);
            const rZ = -Math.sin(s.yaw);

            const accel = 8.5; // m/s²
            if (fwd) { s.vel.x += fwdX * accel * dt; s.vel.z += fwdZ * accel * dt; }
            if (back) { s.vel.x -= fwdX * accel * dt; s.vel.z -= fwdZ * accel * dt; }
            if (left) { s.vel.x -= rX * accel * dt; s.vel.z -= rZ * accel * dt; }
            if (right) { s.vel.x += rX * accel * dt; s.vel.z += rZ * accel * dt; }

            s.vel.x *= 0.94;
            s.vel.z *= 0.94;

            // Lift assistance up to hover height (1.25m) right after takeoff
            if (s.pos.y < 1.25 && !descend) {
              s.pos.y = Math.min(1.25, s.pos.y + 1.8 * dt);
            }

            if (climb) s.pos.y = Math.min(2.35, s.pos.y + 1.8 * dt);
            if (descend) s.pos.y = Math.max(0.35, s.pos.y - 1.8 * dt);

            // Tilt Dynamics
            const localFwdVel = s.vel.x * fwdX + s.vel.z * fwdZ;
            const localStrafeVel = s.vel.x * rX + s.vel.z * rZ;
            s.pitch = THREE.MathUtils.lerp(s.pitch, -localFwdVel * 0.08, 0.16);
            s.roll = THREE.MathUtils.lerp(s.roll, -localStrafeVel * 0.08, 0.16);

            if (s.chassis) {
              s.chassis.rotation.x = s.pitch;
              s.chassis.rotation.z = s.roll;
            }
          } else {
            // Autonomous Waypoint Navigation
            const waypoints = currentLayout.waypoints;
            const targetWp = waypoints[s.autoWaypointIdx];
            const distToWp = Math.hypot(targetWp.x - s.pos.x, targetWp.z - s.pos.z);

            const moveSpeed = 1.9;
            const dx = targetWp.x - s.pos.x;
            const dz = targetWp.z - s.pos.z;
            const targetYaw = Math.atan2(dx, dz);

            s.yaw += (targetYaw - s.yaw) * 4.0 * dt;
            s.vel.x = Math.sin(s.yaw) * moveSpeed;
            s.vel.z = Math.cos(s.yaw) * moveSpeed;
            s.pos.y += (targetWp.y - s.pos.y) * 2.5 * dt;

            if (distToWp < 0.6) {
              s.autoWaypointIdx = (s.autoWaypointIdx + 1) % waypoints.length;
            }
          }

          const nextX = s.pos.x + s.vel.x * dt;
          const nextZ = s.pos.z + s.vel.z * dt;
          const nextY = s.pos.y;

          // =========================================================
          // REAL-TIME COLLISION DETECTION
          // =========================================================
          const droneRadius = 0.48;
          let collisionOccurred = false;
          let hitCollider: ColliderBox | null = null;

          if (Math.abs(nextX) > 7.15) {
            collisionOccurred = true;
            hitCollider = { minX: 0, maxX: 0, minZ: 0, maxZ: 0, minY: 0, maxY: 2.5, name: 'Exterior Perimeter Wall', grid: computeGridBox(nextX, nextZ) };
          } else if (nextZ > 7.15) {
            collisionOccurred = true;
            hitCollider = { minX: 0, maxX: 0, minZ: 0, maxZ: 0, minY: 0, maxY: 2.5, name: 'North Facility Wall', grid: computeGridBox(nextX, nextZ) };
          } else if (nextZ < -11.9) {
            collisionOccurred = true;
            hitCollider = { minX: 0, maxX: 0, minZ: 0, maxZ: 0, minY: 0, maxY: 2.5, name: 'Outdoor Apron Boundary', grid: computeGridBox(nextX, nextZ) };
          }

          if (nextY >= 2.42 && nextZ > -5.6) {
            collisionOccurred = true;
            hitCollider = { minX: 0, maxX: 0, minZ: 0, maxZ: 0, minY: 0, maxY: 2.5, name: 'Indoor Acoustic Ceiling', grid: computeGridBox(nextX, nextZ) };
          }

          if (!collisionOccurred) {
            for (const col of s.colliders) {
              const closestX = Math.max(col.minX, Math.min(nextX, col.maxX));
              const closestZ = Math.max(col.minZ, Math.min(nextZ, col.maxZ));
              const dx = nextX - closestX;
              const dz = nextZ - closestZ;
              const distSq = dx * dx + dz * dz;

              if (distSq < droneRadius * droneRadius) {
                if (nextY >= col.minY && nextY <= col.maxY) {
                  collisionOccurred = true;
                  hitCollider = col;
                  break;
                }
              }
            }
          }

          if (collisionOccurred && hitCollider) {
            const currentSpd = Math.hypot(s.vel.x, s.vel.z);
            s.isAborted = true;
            s.isArmed = false;
            s.isFlying = false;
            s.vel.set(0, 0, 0);

            soundEngine.playCollision();
            soundEngine.stopDrone();

            for (let p = 0; p < 24; p++) {
              const sparkMat = new THREE.MeshBasicMaterial({ color: Math.random() > 0.5 ? 0xf59e0b : 0xef4444 });
              const sparkMesh = new THREE.Mesh(new THREE.SphereGeometry(0.035, 4, 4), sparkMat);
              sparkMesh.position.set(s.pos.x, s.pos.y, s.pos.z);
              scene.add(sparkMesh);
              s.sparks.push({
                mesh: sparkMesh,
                vel: new THREE.Vector3(
                  (Math.random() - 0.5) * 5.0,
                  Math.random() * 4.0 + 1.0,
                  (Math.random() - 0.5) * 5.0
                ),
                life: 1.0
              });
            }

            setIsCollisionAborted(true);
            setCollisionDetails({
              obstacle: hitCollider.name,
              grid: hitCollider.grid || computeGridBox(s.pos.x, s.pos.z),
              impactSpeed: Math.max(0.5, currentSpd).toFixed(1)
            });
            setIsArmed(false);
            setIsFlying(false);

            return;
          }

          s.pos.x = nextX;
          s.pos.z = nextZ;

          droneModel.droneGroup.position.copy(s.pos);
          droneModel.droneGroup.rotation.y = s.yaw;

          const spd = Math.hypot(s.vel.x, s.vel.z);
          setSpeedMps(Math.round(spd * 10) / 10);
          setAltitude(Math.round(s.pos.y * 10) / 10);
          const grid = computeGridBox(s.pos.x, s.pos.z);
          setCurrentGrid(grid);

          // Update Live 2D Flight Trail across the 15m arena
          const nowMs = performance.now();
          if (nowMs - lastTrailTimeRef.current > 70) {
            lastTrailTimeRef.current = nowMs;
            const normX = Math.max(0, Math.min(100, ((s.pos.x + 7.5) / 15) * 100));
            const normY = Math.max(0, Math.min(100, ((7.5 - s.pos.z) / 15) * 100));
            const lastP = trailPointsRef.current[trailPointsRef.current.length - 1];
            if (!lastP || Math.hypot(normX - lastP.x, normY - lastP.y) > 0.6) {
              trailPointsRef.current.push({ x: normX, y: normY });
              if (trailPointsRef.current.length > 350) trailPointsRef.current.shift();
              setFlightTrail([...trailPointsRef.current]);
            }
          }

          // Update 2D Explored SLAM coverage
          setExploredCells((prev) => {
            if (!prev.has(grid)) {
              const next = new Set(prev);
              next.add(grid);
              setCoveragePercent(Math.min(100, Math.round((next.size / 36) * 100)));
              return next;
            }
            return prev;
          });

          // Survivor Proximity Tagging (within 2.2m)
          setSurvivors((prev) => {
            let updated = false;
            const nextSurvivors = prev.map((surv) => {
              const dist = Math.hypot(surv.worldX - s.pos.x, surv.worldZ - s.pos.z);
              if (dist < 2.2 && !surv.tagged) {
                soundEngine.playSuccess();
                updated = true;
                const meshObj = s.survivorMeshes.find((m) => m.id === surv.id);
                if (meshObj) {
                  meshObj.light.color.setHex(0x10b981);
                }
                return { ...surv, tagged: true };
              }
              return surv;
            });

            if (updated && nextSurvivors.every((s) => s.tagged)) {
              setMissionComplete(true);
            }
            return nextSurvivors;
          });

          if (!isMuted) {
            const isThrusting = Boolean(keys['w'] || keys['shift'] || keys['a'] || keys['d']);
            soundEngine.setDroneAudio(0.55 + spd * 0.15, isThrusting);
          }
        }

      } else {
        s.rotors.forEach((r) => { r.rotation.y = 0; });
        if (!s.isAborted) {
          droneModel.droneGroup.position.set(0, 0.2, -8.8);
          droneModel.droneGroup.rotation.set(0, 0, 0);
        }
      }

      // =========================================================
      // CAMERA SYSTEM: FIXED INDOOR CHASE & COCKPIT MODES
      // =========================================================
      if (s.cameraMode === 'CHASE') {
        // Shortest-path angular interpolation for smooth yaw orbit when drone turns around
        let deltaYaw = s.yaw - s.camYaw;
        while (deltaYaw < -Math.PI) deltaYaw += Math.PI * 2;
        while (deltaYaw > Math.PI) deltaYaw -= Math.PI * 2;
        s.camYaw += deltaYaw * Math.min(1.0, 8.0 * dt);

        const isOutside = s.pos.z < -5.6;
        const chaseDist = isOutside ? 2.2 : 1.75;
        const chaseHeight = isOutside ? 0.75 : 0.45;

        // Strictly stay inside the room height below 2.45m ceiling when indoors
        const targetY = isOutside
          ? Math.max(0.65, s.pos.y + chaseHeight)
          : Math.min(2.15, Math.max(0.45, s.pos.y + chaseHeight));
        const targetX = s.pos.x - Math.sin(s.camYaw) * chaseDist;
        const targetZ = s.pos.z - Math.cos(s.camYaw) * chaseDist;

        s.cameraPos.x += (targetX - s.cameraPos.x) * Math.min(1.0, 12.0 * dt);
        s.cameraPos.y += (targetY - s.cameraPos.y) * Math.min(1.0, 12.0 * dt);
        s.cameraPos.z += (targetZ - s.cameraPos.z) * Math.min(1.0, 12.0 * dt);

        camera.position.copy(s.cameraPos);

        // Keep gaze locked onto the drone with forward look-ahead along camYaw (NOT s.yaw)
        const lookTarget = new THREE.Vector3(
          s.pos.x + Math.sin(s.camYaw) * 0.4,
          s.pos.y + 0.16,
          s.pos.z + Math.cos(s.camYaw) * 0.4
        );
        camera.lookAt(lookTarget);
      } else if (s.cameraMode === 'FPV_GCS') {
        camera.position.set(s.pos.x, s.pos.y + 0.08, s.pos.z + 0.1);
        camera.lookAt(new THREE.Vector3(
          s.pos.x + Math.sin(s.yaw) * 5,
          s.pos.y + s.pitch * 1.5,
          s.pos.z + Math.cos(s.yaw) * 5
        ));
      } else {
        // Top-Down Orthogonal View
        camera.position.set(0, 16.5, 0);
        camera.lookAt(new THREE.Vector3(0, 0, 0));
      }

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    const handleResize = () => {
      if (container && renderer && camera) {
        const nw = container.clientWidth || 700;
        camera.aspect = nw / height;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, height);
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      soundEngine.stopDrone();
      renderer.dispose();
      container.innerHTML = '';
    };
  }, [layoutIndex, isArmed, isFlying, flightMode, isMuted]);

  const taggedCount = survivors.filter((s) => s.tagged).length;

  return (
    <div className="w-full bg-[#080b12] rounded-2xl overflow-hidden border border-sky-500/30 font-mono select-none shadow-2xl relative">
      
      {/* =========================================================================
          MISSION HEADER: PHOENIX AERIS WORKSPACE & NIDAR AIRMOUSE
          ========================================================================= */}
      <div className="px-5 py-3 bg-[#0d121d] border-b border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-md bg-amber-500/20 text-amber-400 border border-amber-500/40">
            <Radio className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-anton text-base text-white uppercase tracking-wider">
                PHOENIX AERIS - NIDAR SIMULATOR
              </span>
            </div>
            <span className="text-[10px] text-white/60 font-sans block">
              15m×15m Architectural Workspace • <span className="text-amber-400 font-bold">{currentLayout.title}</span>
            </span>
          </div>
        </div>

        {/* Flight Mode, Arm Status & Sound */}
        <div className="flex items-center gap-2">
          {/* Dynamic Layout Switcher Pill - Hidden bracket count */}
          <button
            type="button"
            onClick={handleRestartSortie}
            title="Switch Workspace Facility & Vary Paths"
            className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-white/80 border border-white/15 text-[10px] font-bold uppercase transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <RefreshCw className="w-3 h-3 text-amber-400" />
            <span>Switch Facility</span>
          </button>

          {/* Manual vs Autonomous Toggle */}
          <button
            type="button"
            onClick={() => {
              const nextMode = flightMode === 'MANUAL_GCS' ? 'AUTONOMOUS_SLAM' : 'MANUAL_GCS';
              setFlightMode(nextMode);
              simRef.current.flightMode = nextMode;
              soundEngine.playClick();
            }}
            className="px-2.5 py-1 rounded bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border border-sky-500/30 text-[10px] font-bold uppercase transition-colors cursor-pointer"
          >
            {flightMode === 'MANUAL_GCS' ? 'PILOT: MANUAL KEYBOARD' : 'PILOT: AUTONOMOUS SLAM'}
          </button>

          {/* Sound Toggle */}
          <button
            type="button"
            onClick={() => {
              setIsMuted(!isMuted);
              if (!isMuted) soundEngine.stopDrone();
            }}
            className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 transition-colors"
            title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5 text-amber-400" />}
          </button>
        </div>
      </div>

      {/* =========================================================================
          MAIN INTERFACE: 3D SIMULATOR VIEW (LEFT) + 2D SLAM MAP & CHECKS (RIGHT)
          ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border-b border-white/10">
        
        {/* LEFT 8 COLS: 3D LIVE FLIGHT SIMULATOR */}
        <div className="lg:col-span-8 relative border-r border-white/10 bg-black h-[490px] overflow-hidden">
          <div ref={mountRef} className="w-full h-full block cursor-crosshair" />

          {/* Step 1: Prominent Center Launch Button (Before Simulation Launch) */}
          {!hasLaunchedSim && !isCollisionAborted && (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-auto flex flex-col items-center gap-2.5">
              <button
                type="button"
                onClick={handleLaunchSimulation}
                className="px-8 py-4 rounded-full bg-amber-500 hover:bg-white text-black font-anton text-sm tracking-wider uppercase transition-all shadow-[0_0_35px_rgba(245,158,11,0.7)] cursor-pointer flex items-center gap-2.5 active:scale-95 animate-pulse"
              >
                <Power className="w-4 h-4 text-black" />
                <span>LAUNCH FLIGHT SIMULATION</span>
              </button>
              <span className="text-[10px] text-white/80 font-mono tracking-widest uppercase bg-black/75 px-3 py-1 rounded-full border border-white/15 backdrop-blur-sm">
                Click to initialize systems & begin pre-flight checks
              </span>
            </div>
          )}

          {/* Critical: Obstacle Collision Detected & Abort Overlay */}
          {isCollisionAborted && collisionDetails && (
            <div className="absolute inset-0 z-40 bg-red-950/85 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center animate-fade-in border-4 border-red-500 shadow-[inset_0_0_80px_rgba(239,68,68,0.7)]">
              <div className="w-16 h-16 rounded-full bg-red-500/20 border-2 border-red-500 text-red-400 flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(239,68,68,0.8)] animate-pulse">
                <ShieldAlert className="w-8 h-8 text-red-500" />
              </div>

              <div className="space-y-2 max-w-lg">
                <span className="px-3 py-1 rounded bg-red-500 text-black font-anton text-xs tracking-widest uppercase">
                  CRITICAL FAILSAFE TRIP
                </span>
                <h3 className="font-anton text-3xl sm:text-4xl text-white uppercase tracking-wider drop-shadow-[0_0_20px_rgba(239,68,68,0.8)]">
                  OBSTACLE COLLISION DETECTED!
                </h3>
                <p className="text-xs sm:text-sm text-red-200 font-sans leading-relaxed">
                  Tactical ducted drone impacted <strong className="text-white underline">{collisionDetails.obstacle}</strong> at Grid Sector <strong className="text-amber-400">[{collisionDetails.grid}]</strong> with impact velocity of <strong className="text-white">{collisionDetails.impactSpeed} m/s</strong>.
                </p>
                <p className="text-[11px] text-white/60">
                  Per NIDAR AirMouse challenge rules, sortie is aborted. Ducted motors disarmed.
                </p>
              </div>

              <div className="pt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleRestartSortie}
                  className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-white text-black font-anton text-sm uppercase tracking-wider transition-all shadow-[0_0_30px_rgba(245,158,11,0.6)] cursor-pointer flex items-center gap-2 active:scale-95"
                >
                  <RefreshCw className="w-4 h-4 text-black" />
                  <span>RESTART SORTIE FROM FIRST (SPACE)</span>
                </button>
              </div>
            </div>
          )}

          {/* Top Left OSD Telemetry HUD */}
          <div className="absolute top-3 left-3 p-3 rounded-lg bg-black/85 backdrop-blur-md border border-white/15 text-left text-xs space-y-1 font-mono pointer-events-none">
            <div className="flex items-center gap-3">
              <span className="text-[10px] text-amber-400 font-bold uppercase">AERIS GCS TELEMETRY</span>
              <span className="text-emerald-400 text-[10px] font-bold">● 915 MHz LINK OK</span>
            </div>
            <div className="grid grid-cols-3 gap-3 pt-1">
              <div>
                <span className="text-[9px] text-white/50 block">ALTITUDE</span>
                <span className="text-white font-bold">{altitude}m</span>
              </div>
              <div>
                <span className="text-[9px] text-white/50 block">SPEED</span>
                <span className="text-white font-bold">{speedMps} m/s</span>
              </div>
              <div>
                <span className="text-[9px] text-white/50 block">GRID</span>
                <span className="text-amber-400 font-bold">{currentGrid}</span>
              </div>
            </div>
            {/* Real-time Sortie & Motor Flight Status based on 4-step lifecycle */}
            {(!isArmed || !isFlying) && (
              <div className="pt-1.5 border-t border-white/10 text-[9px]">
                {!hasLaunchedSim ? (
                  <span className="text-white/50 font-bold">STATUS: STANDBY - LAUNCH SIMULATION TO BEGIN</span>
                ) : !isArmed ? (
                  <span className="text-sky-400 font-bold">STATUS: PRE-FLIGHT - COMPLETE ALL CHECKS TO ARM</span>
                ) : (
                  <span className="text-amber-400 font-bold animate-pulse">ARMED ON PAD - PRESS [W] OR [SHIFT] TO TAKE OFF</span>
                )}
              </div>
            )}
          </div>

          {/* Camera View Switcher */}
          <div className="absolute top-3 right-3 flex items-center gap-1.5 p-1 bg-black/80 rounded-md border border-white/15 text-[10px]">
            {(['CHASE', 'FPV_GCS', 'TOP_DOWN'] as const).map((cam) => (
              <button
                key={cam}
                type="button"
                onClick={() => {
                  setCameraMode(cam);
                  simRef.current.cameraMode = cam;
                  soundEngine.playClick();
                }}
                className={`px-2 py-1 rounded font-bold uppercase transition-colors cursor-pointer ${
                  cameraMode === cam ? 'bg-amber-500 text-black' : 'text-white/60 hover:text-white'
                }`}
              >
                {cam === 'CHASE' ? 'Chase' : cam === 'FPV_GCS' ? 'FPV Cockpit' : 'Top Down'}
              </button>
            ))}
          </div>

          {/* Flight Controls HUD Guide Overlay */}
          <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-lg bg-black/85 backdrop-blur-md border border-white/10 flex flex-wrap items-center justify-between text-[10px] text-white/80 gap-2">
            <div className="flex items-center gap-2">
              <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30 font-bold">W / S</span>
              <span className="text-white/60">Pitch Fwd/Back</span>
              <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30 font-bold">A / D</span>
              <span className="text-white/60">Roll Strafe</span>
              <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30 font-bold">Q / E</span>
              <span className="text-white/60">Yaw 360°</span>
              <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30 font-bold">Shift / Ctrl</span>
              <span className="text-white/60">Altitude</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-amber-400 font-bold">C: Cam</span>
              <span className="text-white/40">|</span>
              <span className="text-amber-400 font-bold">R: Reboot</span>
            </div>
          </div>
        </div>

        {/* RIGHT 4 COLS: 2D SLAM INDOOR MAP & PRE-ARM CONSOLE */}
        <div className="lg:col-span-4 bg-[#0a0d16] flex flex-col justify-between h-[490px] p-3 overflow-hidden space-y-2">
          
          {/* SECTION 1: LIVE 2D INDOOR SLAM MAP */}
          <div className="space-y-1 text-left">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-sky-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <MapPin className="w-3 h-3" />
                <span>2D SLAM MAP (15m × 15m)</span>
              </span>
              <span className="text-[10px] text-emerald-400 font-bold">
                {coveragePercent}% Mapped
              </span>
            </div>

            {/* 6x6 SVG SLAM Grid (A1 through F6) */}
            <div className="relative aspect-square w-full max-w-[130px] mx-auto bg-[#07090e] border border-amber-500/40 rounded-lg p-1 shadow-inner overflow-hidden">
              
              {/* Grid Column Labels (A-F) */}
              <div className="grid grid-cols-6 text-center text-[8.5px] text-white/40 pb-0.5">
                {['A', 'B', 'C', 'D', 'E', 'F'].map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>

              {/* Live Traversed Flight Path in Electric Cyan */}
              <svg className="absolute inset-x-1 top-4 bottom-1 w-[calc(100%-8px)] h-[calc(100%-20px)] pointer-events-none z-20" viewBox="0 0 100 100" preserveAspectRatio="none">
                {flightTrail.length > 1 && (
                  <polyline
                    points={flightTrail.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
                    fill="none"
                    stroke="#00f0ff"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeOpacity="0.9"
                    style={{ filter: 'drop-shadow(0 0 5px #00f0ff)' }}
                  />
                )}
              </svg>

              {/* 6x6 Grid Cells (South row 1 at bottom, North row 6 at top) */}
              <div className="grid grid-cols-6 grid-rows-6 gap-0.5 h-[calc(100%-14px)] relative z-10">
                {Array.from({ length: 36 }).map((_, idx) => {
                  const colLetter = ['A', 'B', 'C', 'D', 'E', 'F'][idx % 6];
                  const rowNum = 6 - Math.floor(idx / 6);
                  const cellKey = `${colLetter}${rowNum}`;
                  const isExplored = exploredCells.has(cellKey);
                  const isDroneHere = currentGrid === cellKey;
                  const survInCell = survivors.find((s) => s.gridBox === cellKey);

                  return (
                    <div
                      key={cellKey}
                      className={`relative rounded-[2px] transition-colors flex items-center justify-center text-[7.5px] font-bold ${
                        isDroneHere
                          ? 'bg-amber-500 text-black shadow-[0_0_8px_rgba(245,158,11,0.8)] z-30'
                          : survInCell?.tagged
                          ? 'bg-emerald-500/35 border border-emerald-400 text-emerald-300 shadow-[0_0_8px_rgba(16,185,129,0.5)] z-20'
                          : isExplored
                          ? 'bg-sky-500/15 border border-sky-500/25 text-white/50'
                          : 'bg-white/5 text-transparent'
                      }`}
                      title={`Grid ${cellKey}`}
                    >
                      {isDroneHere ? (
                        '▲'
                      ) : survInCell?.tagged ? (
                        <div className="flex flex-col items-center justify-center leading-none">
                          <span className="text-emerald-300 font-black text-[8px]">✓</span>
                          <span className="text-[6px] text-amber-300 font-bold leading-none">S{survInCell.id}</span>
                        </div>
                      ) : (
                        ''
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Entry/Exit marker */}
              <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 px-1 py-0.2 rounded bg-amber-500 text-black text-[7.5px] font-bold z-30">
                ENTRY [D1]
              </div>
            </div>

            {/* Survivors Status Tagging Matrix - Clean 1-Line Tag Strip */}
            <div className="pt-1 space-y-1">
              <div className="flex items-center justify-between text-[9.5px]">
                <span className="text-white/60 font-medium">WORKSPACE SEARCH:</span>
                <span className="text-amber-400 font-bold">{taggedCount} / 6 LOCATED</span>
              </div>
              <div className="grid grid-cols-6 gap-1 text-[8px]">
                {survivors.map((s) => (
                  <div
                    key={s.id}
                    className={`py-0.5 rounded border text-center transition-all ${
                      s.tagged
                        ? 'border-emerald-500 bg-emerald-500/25 text-emerald-300 font-bold shadow-[0_0_6px_rgba(16,185,129,0.35)]'
                        : 'border-white/10 bg-white/5 text-white/40'
                    }`}
                  >
                    {s.tagged ? `✓ S${s.id}` : `S${s.id}`}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SECTION 2: PRE-ARM CHECKS CONSOLE */}
          <div className="p-2.5 rounded-lg bg-black/60 border border-white/10 space-y-1.5 text-left">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-amber-400 font-bold uppercase flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>PRE-ARM CHECKS</span>
              </span>
              {hasLaunchedSim && !isArmed && (
                <button
                  type="button"
                  onClick={handleRunAllChecks}
                  className="text-[9px] text-sky-400 hover:text-white uppercase font-bold underline cursor-pointer"
                >
                  Pass All Checks
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-1 text-[8px]">
              {[
                { k: 'imu', label: 'IMU / Gyro Calibrated' },
                { k: 'opticalFlow', label: 'Optical Flow & LiDAR' },
                { k: 'slam', label: '2D SLAM Fast-LIO' },
                { k: 'propGuards', label: 'Propeller Ducts OK' },
                { k: 'battery', label: 'Battery 4S 16.8V' },
                { k: 'radioLink', label: '915MHz GCS Link' },
                { k: 'failsafe', label: 'Obstacle Failsafe OK' }
              ].map(({ k, label }) => {
                const passed = preArmChecks[k as keyof typeof preArmChecks];
                return (
                  <button
                    key={k}
                    type="button"
                    disabled={!hasLaunchedSim || isArmed}
                    onClick={() => hasLaunchedSim && !isArmed && toggleCheck(k as keyof typeof preArmChecks)}
                    className={`px-1.5 py-0.5 rounded border text-left flex items-center justify-between transition-colors ${
                      !hasLaunchedSim
                        ? 'border-white/5 bg-white/5 text-white/30 cursor-not-allowed opacity-60'
                        : passed
                        ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-400 font-medium cursor-pointer'
                        : 'border-white/10 bg-white/5 text-white/60 hover:text-white cursor-pointer'
                    }`}
                  >
                    <span className="truncate">{label}</span>
                    <span className="font-bold ml-1">{passed ? '✓' : '×'}</span>
                  </button>
                );
              })}
            </div>

            {/* Lifecycle Sequence Button: Step 1 (Launch) -> Step 2 (Checks) -> Step 3 (Arm) -> Step 4 (Flight/Disarm) */}
            {!hasLaunchedSim ? (
              <button
                type="button"
                onClick={handleLaunchSimulation}
                className="w-full py-2.5 rounded font-anton text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-95 bg-amber-500 hover:bg-white text-black shadow-[0_0_20px_rgba(245,158,11,0.6)] animate-pulse"
              >
                <Power className="w-3.5 h-3.5" />
                <span>LAUNCH FLIGHT SIMULATION</span>
              </button>
            ) : !isArmed ? (
              <button
                type="button"
                disabled={!allChecksPassed}
                onClick={handleArmMotors}
                className={`w-full py-2.5 rounded font-anton text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-95 ${
                  allChecksPassed
                    ? 'bg-amber-500 hover:bg-white text-black shadow-[0_0_20px_rgba(245,158,11,0.6)] animate-pulse'
                    : 'bg-white/10 text-white/40 border border-white/10 cursor-not-allowed'
                }`}
              >
                <Power className="w-3.5 h-3.5" />
                <span>
                  {allChecksPassed
                    ? '⚡ ARM MOTORS - READY FOR SORTIE'
                    : `COMPLETE PRE-FLIGHT CHECKS (${Object.values(preArmChecks).filter(Boolean).length}/7)`}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleDisarmMotors}
                className="w-full py-2.5 rounded font-anton text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-95 bg-red-500 hover:bg-red-600 text-white shadow-[0_0_20px_rgba(239,68,68,0.5)]"
              >
                <Power className="w-3.5 h-3.5" />
                <span>DISARM MOTORS - TERMINATE SORTIE</span>
              </button>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
