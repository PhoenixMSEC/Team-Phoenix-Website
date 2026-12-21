import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import {
  Volume2,
  VolumeX,
  RefreshCw,
  Trophy,
  Flag,
  AlertTriangle,
  Compass,
  Flame,
  Sliders,
  Zap,
  Camera,
  Play,
  Pause,
  Shuffle,
  Award,
  CheckCircle,
  Settings2,
  ChevronsRight,
  Medal,
  Clock,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

// =============================================================================
// 1. DIVERSE REALISTIC BAJA RACING CIRCUITS (RANDOMLY SELECTED ON LOAD)
// =============================================================================
const TOTAL_LAPS = 2;

interface TrackMudSector {
  startDist: number;
  endDist: number;
  name: string;
}

interface TrackObstacleSpec {
  dist: number;
  laneOffset: number;
  type: 'ROCK' | 'TIRES';
  radius: number;
}

interface BajaTrackConfig {
  id: string;
  name: string;
  location: string;
  surfaceType: string;
  skyColors: [string, string, string, string, string];
  fogColor: number;
  fogDensity: number;
  groundBaseColor: string;
  groundSpeckColor: string;
  mountainColor: number;
  roadAsphaltColor: string;
  kerbColor1: string;
  kerbColor2: string;
  barrierColor: number;
  waypoints: [number, number, number][];
  bumpiness: number;
  rockColor: number;
  description: string;
  mudSectors: TrackMudSector[];
  obstacles: TrackObstacleSpec[];
}

// Every track features a laser-straight Start/Finish straightaway from z = -90m to z = +90m along x = 0
const BAJA_TRACKS: BajaTrackConfig[] = [
  {
    id: 'thar-desert',
    name: 'THAR DESERT DUNES',
    location: 'Rajasthan Desert Circuit',
    surfaceType: 'COMPACTED SAND & DIRT',
    skyColors: ['#030712', '#0f172a', '#1e293b', '#ea580c', '#f59e0b'],
    fogColor: 0x1e1b18,
    fogDensity: 0.0016,
    groundBaseColor: '#2b2118',
    groundSpeckColor: '#1a140f',
    mountainColor: 0x3d2b1f,
    roadAsphaltColor: '#3d2e21',
    kerbColor1: '#f59e0b',
    kerbColor2: '#ffffff',
    barrierColor: 0x64748b,
    waypoints: [
      [0, 0, -90],
      [0, 0, 0],
      [0, 0, 90],
      [55, 1.2, 150],
      [110, 2.5, 160],
      [160, 3.2, 110],
      [150, 2.0, 30],
      [90, 0.8, -40],
      [20, 0.4, -90],
      [-50, 1.5, -110],
      [-110, 2.8, -70],
      [-120, 1.6, 0],
      [-70, 0.6, -70]
    ],
    bumpiness: 0.65,
    rockColor: 0x785a3a,
    description: 'Punishing open desert sand dunes with high-speed flowing crests, tight chicane apexes, and blinding golden dust.',
    mudSectors: [
      { startDist: 170, endDist: 235, name: 'Dune Sand-Trap Slough' },
      { startDist: 410, endDist: 475, name: 'Wadi Mud Wash' },
      { startDist: 640, endDist: 705, name: 'Quicksand Chicane' }
    ],
    obstacles: [
      { dist: 130, laneOffset: 3.2, type: 'ROCK', radius: 1.4 },
      { dist: 270, laneOffset: -3.0, type: 'TIRES', radius: 1.5 },
      { dist: 380, laneOffset: 3.5, type: 'ROCK', radius: 1.6 },
      { dist: 520, laneOffset: -2.8, type: 'TIRES', radius: 1.5 },
      { dist: 620, laneOffset: 2.6, type: 'ROCK', radius: 1.4 },
      { dist: 730, laneOffset: -3.2, type: 'TIRES', radius: 1.5 }
    ]
  },
  {
    id: 'deccan-canyon',
    name: 'DECCAN RED ROCK CANYON',
    location: 'Hampi Gorge Rally Circuit',
    surfaceType: 'RED CLAY & CRUSHED GRAVEL',
    skyColors: ['#090514', '#1a0a2a', '#3b1235', '#991b1b', '#f97316'],
    fogColor: 0x2a0e14,
    fogDensity: 0.0018,
    groundBaseColor: '#381610',
    groundSpeckColor: '#220b07',
    mountainColor: 0x4a1812,
    roadAsphaltColor: '#4a1e16',
    kerbColor1: '#ef4444',
    kerbColor2: '#fde047',
    barrierColor: 0x94a3b8,
    waypoints: [
      [0, 0, -90],
      [0, 0, 0],
      [0, 0, 90],
      [65, 2.0, 145],
      [130, 3.8, 130],
      [150, 2.5, 50],
      [110, 1.2, -20],
      [40, 0.5, -70],
      [-40, 1.8, -100],
      [-110, 3.0, -70],
      [-120, 1.8, 0],
      [-70, 0.6, -65]
    ],
    bumpiness: 0.8,
    rockColor: 0x882b1b,
    description: 'Dramatic terracotta cliffs, narrow technical canyons, and sharp gravel hairpins.',
    mudSectors: [
      { startDist: 160, endDist: 225, name: 'Red Clay Bog' },
      { startDist: 390, endDist: 455, name: 'Gorge Riverbed Slush' },
      { startDist: 620, endDist: 685, name: 'Canyon Mud Wash' }
    ],
    obstacles: [
      { dist: 140, laneOffset: -3.2, type: 'ROCK', radius: 1.5 },
      { dist: 280, laneOffset: 2.8, type: 'TIRES', radius: 1.5 },
      { dist: 370, laneOffset: -3.4, type: 'ROCK', radius: 1.6 },
      { dist: 500, laneOffset: 3.0, type: 'TIRES', radius: 1.5 },
      { dist: 610, laneOffset: -2.6, type: 'ROCK', radius: 1.4 }
    ]
  },
  {
    id: 'himalayan-pass',
    name: 'HIMALAYAN PINE PASS',
    location: 'Manali Alpine Rally Track',
    surfaceType: 'SLATE GRAVEL & ALPINE ROCK',
    skyColors: ['#020617', '#0f172a', '#1e293b', '#38bdf8', '#94a3b8'],
    fogColor: 0x0f172a,
    fogDensity: 0.0020,
    groundBaseColor: '#17202e',
    groundSpeckColor: '#0a1017',
    mountainColor: 0x1e293b,
    roadAsphaltColor: '#253245',
    kerbColor1: '#38bdf8',
    kerbColor2: '#ffffff',
    barrierColor: 0x475569,
    waypoints: [
      [0, 0, -90],
      [0, 0, 0],
      [0, 0, 90],
      [50, 1.5, 140],
      [105, 3.5, 120],
      [135, 4.5, 40],
      [80, 2.2, -30],
      [10, 0.8, -80],
      [-60, 2.0, -95],
      [-125, 3.8, -40],
      [-110, 2.0, 20],
      [-60, 0.8, -65]
    ],
    bumpiness: 0.7,
    rockColor: 0x475569,
    description: 'Steep alpine mountain switchbacks with fast elevation drops and crisp high-altitude mist.',
    mudSectors: [
      { startDist: 180, endDist: 245, name: 'Alpine Glacial Melt' },
      { startDist: 430, endDist: 495, name: 'Pine Forest Sludge' },
      { startDist: 670, endDist: 735, name: 'Gravel Mud Slide' }
    ],
    obstacles: [
      { dist: 130, laneOffset: 3.0, type: 'ROCK', radius: 1.5 },
      { dist: 260, laneOffset: -3.2, type: 'TIRES', radius: 1.5 },
      { dist: 390, laneOffset: 3.2, type: 'ROCK', radius: 1.6 },
      { dist: 530, laneOffset: -2.8, type: 'TIRES', radius: 1.5 },
      { dist: 640, laneOffset: 2.5, type: 'ROCK', radius: 1.4 }
    ]
  },
  {
    id: 'rann-salt-flats',
    name: 'RANN OF KUTCH SALT SPRINT',
    location: 'White Desert Super-Speedway',
    surfaceType: 'CRYSTALLINE WHITE SALT CRUST',
    skyColors: ['#0a0e17', '#1e1b4b', '#3730a3', '#ec4899', '#fde047'],
    fogColor: 0x1e1b2e,
    fogDensity: 0.0014,
    groundBaseColor: '#b8c0d4',
    groundSpeckColor: '#8a94ad',
    mountainColor: 0x2e2942,
    roadAsphaltColor: '#8892a8',
    kerbColor1: '#a855f7',
    kerbColor2: '#facc15',
    barrierColor: 0x64748b,
    waypoints: [
      [0, 0, -90],
      [0, 0, 0],
      [0, 0, 110],
      [70, 0.2, 170],
      [150, 0.2, 130],
      [160, 0.2, 20],
      [90, 0.2, -60],
      [10, 0.2, -100],
      [-80, 0.2, -90],
      [-140, 0.2, -10],
      [-85, 0.2, -65]
    ],
    bumpiness: 0.15,
    rockColor: 0x64748b,
    description: 'Blinding white salt flats designed for maximum top speed, sweeping chicanes, and mirage heatwaves.',
    mudSectors: [
      { startDist: 200, endDist: 265, name: 'Brine Slush Sinkhole' },
      { startDist: 450, endDist: 515, name: 'Wet Salt Slurry' },
      { startDist: 700, endDist: 765, name: 'Salt Marsh Splash' }
    ],
    obstacles: [
      { dist: 150, laneOffset: -3.0, type: 'TIRES', radius: 1.5 },
      { dist: 310, laneOffset: 3.2, type: 'ROCK', radius: 1.4 },
      { dist: 420, laneOffset: -3.2, type: 'TIRES', radius: 1.5 },
      { dist: 570, laneOffset: 2.8, type: 'ROCK', radius: 1.5 }
    ]
  },
  {
    id: 'western-ghats-mud',
    name: 'WESTERN GHATS MONSOON QUARRY',
    location: 'Rainforest Technical Circuit',
    surfaceType: 'WET HEAVY MUD & RIVERBED',
    skyColors: ['#030712', '#0f172a', '#1c1917', '#44403c', '#78716c'],
    fogColor: 0x111827,
    fogDensity: 0.0022,
    groundBaseColor: '#1c1713',
    groundSpeckColor: '#0d0b09',
    mountainColor: 0x1f2937,
    roadAsphaltColor: '#2a221b',
    kerbColor1: '#84cc16',
    kerbColor2: '#ffffff',
    barrierColor: 0x334155,
    waypoints: [
      [0, 0, -90],
      [0, 0, 0],
      [0, 0, 90],
      [60, 1.8, 130],
      [115, 3.2, 110],
      [130, 2.0, 30],
      [75, 1.0, -35],
      [15, 0.5, -80],
      [-55, 1.8, -90],
      [-115, 3.0, -45],
      [-100, 1.5, 15],
      [-60, 0.5, -65]
    ],
    bumpiness: 0.85,
    rockColor: 0x27272a,
    description: 'Muddy technical quarry with rutted trails, steep banking curves, and slippery low-traction hairpins.',
    mudSectors: [
      { startDist: 140, endDist: 225, name: 'Monsoon Torrent Slough' },
      { startDist: 360, endDist: 455, name: 'Deep Clay Quagmire' },
      { startDist: 580, endDist: 685, name: 'Rainforest Riverbed Trench' }
    ],
    obstacles: [
      { dist: 120, laneOffset: 3.2, type: 'ROCK', radius: 1.6 },
      { dist: 250, laneOffset: -3.0, type: 'TIRES', radius: 1.5 },
      { dist: 350, laneOffset: 3.4, type: 'ROCK', radius: 1.7 },
      { dist: 480, laneOffset: -2.8, type: 'TIRES', radius: 1.5 },
      { dist: 590, laneOffset: 2.8, type: 'ROCK', radius: 1.5 }
    ]
  }
];

// =============================================================================
// 2. 6 COMPETITOR ROSTER DEFINITIONS (5 AI + 1 PLAYER)
// =============================================================================
interface TrackObstacleInstance {
  x: number;
  y: number;
  z: number;
  laneOffset: number;
  radius: number;
  type: 'ROCK' | 'TIRES';
  mesh: THREE.Object3D;
}

interface RaceParticipant {
  id: number;
  name: string;
  numberTag: string;
  isPlayer: boolean;
  colorHex: string;
  colorThree: number;
  cageColorThree: number;
  gridSlot: number;
  laneOffset: number;
  targetLane: number;
  gridDistance: number;
  topSpeedKmh: number;
  accelRating: number;
  currentDist: number;
  currentSpeed: number;
  lap: number;
  bestLap: number;
  totalTime: number;
  hasFinished: boolean;
  finishRank: number;
  pos: THREE.Vector3;
  yaw: number;
  meshGroup: THREE.Group | null;
  chassisGroup: THREE.Group | null;
  wheels: THREE.Mesh[];
  frontPivots: THREE.Group[];
  contactShadows: THREE.Mesh[];
  brakeLightMesh: THREE.Mesh | null;
  isBraking: boolean;
}

const INITIAL_ROSTER: Omit<
  RaceParticipant,
  'currentDist' | 'currentSpeed' | 'targetLane' | 'lap' | 'bestLap' | 'totalTime' | 'hasFinished' | 'finishRank' | 'pos' | 'yaw' | 'meshGroup' | 'chassisGroup' | 'wheels' | 'frontPivots' | 'contactShadows' | 'brakeLightMesh' | 'isBraking'
>[] = [
  { id: 1, name: 'SCORPION RACING', numberTag: '#14', isPlayer: false, colorHex: '#ef4444', colorThree: 0xef4444, cageColorThree: 0xdc2626, gridSlot: 1, laneOffset: -2.6, gridDistance: -10, topSpeedKmh: 108, accelRating: 1.12 },
  { id: 2, name: 'AEROX MOTORS', numberTag: '#07', isPlayer: false, colorHex: '#06b6d4', colorThree: 0x06b6d4, cageColorThree: 0x0891b2, gridSlot: 2, laneOffset: 2.6, gridDistance: -18, topSpeedKmh: 112, accelRating: 1.08 },
  { id: 3, name: 'TEAM PHOENIX (YOU)', numberTag: '#01', isPlayer: true, colorHex: '#f59e0b', colorThree: 0xf59e0b, cageColorThree: 0xf97316, gridSlot: 3, laneOffset: -2.6, gridDistance: -26, topSpeedKmh: 125, accelRating: 1.35 },
  { id: 4, name: 'TITAN OFF-ROAD', numberTag: '#21', isPlayer: false, colorHex: '#84cc16', colorThree: 0x84cc16, cageColorThree: 0x65a30d, gridSlot: 4, laneOffset: 2.6, gridDistance: -34, topSpeedKmh: 104, accelRating: 1.02 },
  { id: 5, name: 'VIPER DYNAMICS', numberTag: '#33', isPlayer: false, colorHex: '#a855f7', colorThree: 0xa855f7, cageColorThree: 0x9333ea, gridSlot: 5, laneOffset: -2.6, gridDistance: -42, topSpeedKmh: 110, accelRating: 1.10 },
  { id: 6, name: 'THUNDERBOLT BAJA', numberTag: '#88', isPlayer: false, colorHex: '#eab308', colorThree: 0xeab308, cageColorThree: 0xca8a04, gridSlot: 6, laneOffset: 2.6, gridDistance: -50, topSpeedKmh: 106, accelRating: 1.05 }
];

// =============================================================================
// 3. TEXTURE GENERATORS (CANVAS PROCEDURAL & HIGH-RES ASSETS)
// =============================================================================

function createBuggyBodyTexture(mainColorHex: string, numberTag: string, isPlayer: boolean): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = mainColorHex;
  ctx.fillRect(0, 0, 1024, 512);

  // Carbon weave texture
  ctx.fillStyle = '#0a0d14';
  ctx.fillRect(0, 256, 1024, 256);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
  for (let x = 0; x < 1024; x += 8) {
    for (let y = 256; y < 512; y += 8) {
      if ((x / 8 + y / 8) % 2 === 0) ctx.fillRect(x, y, 4, 4);
    }
  }

  // Racing stripes
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(120, 0);
  ctx.lineTo(260, 0);
  ctx.lineTo(190, 512);
  ctx.lineTo(50, 512);
  ctx.fill();

  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.moveTo(270, 0);
  ctx.lineTo(330, 0);
  ctx.lineTo(260, 512);
  ctx.lineTo(200, 512);
  ctx.fill();

  // Roundel
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(740, 200, 110, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#0f172a';
  ctx.stroke();

  // Number
  ctx.fillStyle = '#0f172a';
  ctx.font = '900 110px "Arial Black", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(numberTag, 740, 204);

  // Branding
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 36px "Inter", sans-serif';
  ctx.fillText(isPlayer ? 'PHOENIX RACING' : 'SAEINDIA BAJA 2027', 480, 80);

  ctx.fillStyle = '#f59e0b';
  ctx.font = 'bold 22px "Inter", monospace';
  ctx.fillText('FOX RACING • BRIGGS & STRATTON • MEPCO SCHLENK', 480, 120);

  const tex = new THREE.CanvasTexture(canvas);
  tex.generateMipmaps = true;
  return tex;
}

// Start / Finish Truss Arch Banner Texture
function createGantryBannerTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 384;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0a0d14';
  ctx.fillRect(0, 0, 2048, 384);

  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(0, 0, 2048, 16);
  ctx.fillRect(0, 368, 2048, 16);

  // Checkered flags
  const checkSize = 24;
  for (let x = 0; x < 260; x += checkSize) {
    for (let y = 16; y < 368; y += checkSize) {
      if ((Math.floor(x / checkSize) + Math.floor(y / checkSize)) % 2 === 0) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x, y, checkSize, checkSize);
        ctx.fillRect(2048 - 260 + x, y, checkSize, checkSize);
      }
    }
  }

  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 32px "Inter", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('MEPCO SCHLENK ENGINEERING COLLEGE (AUTONOMOUS), SIVAKASI', 1024, 75);

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 82px "Arial Black", sans-serif';
  ctx.fillText('WELCOME TO PHOENIX VELOCIS RACING CIRCUIT', 1024, 180);

  ctx.fillStyle = '#f59e0b';
  ctx.font = '900 42px "Inter", monospace';
  ctx.fillText('🏁 BAJA SAEINDIA 2027 RACING CIRCUIT 🏁', 1024, 260);

  ctx.fillStyle = '#94a3b8';
  ctx.font = 'bold 22px "Inter", sans-serif';
  ctx.fillText('TEAM PHOENIX VEHICLE DYNAMICS VERTICAL • HARDWARE ACCELERATED SIMULATION', 1024, 320);

  const tex = new THREE.CanvasTexture(canvas);
  tex.generateMipmaps = true;
  return tex;
}

// Entrance Welcome Wall
function createEntranceWallTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 1024, 512);

  ctx.fillStyle = '#1e293b';
  ctx.fillRect(20, 20, 984, 472);

  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(20, 20, 984, 12);
  ctx.fillRect(20, 480, 984, 12);

  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 28px "Inter", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Mepco Schlenk Engineering College (Autonomous), Sivakasi', 512, 110);

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 52px "Arial Black", sans-serif';
  ctx.fillText('WELCOME TO PHOENIX', 512, 190);
  ctx.fillStyle = '#f59e0b';
  ctx.fillText('VELOCIS RACING CIRCUIT', 512, 260);

  ctx.fillStyle = '#94a3b8';
  ctx.font = 'bold 24px "Inter", monospace';
  ctx.fillText('OFFICIAL BAJA ALL-TERRAIN RACING CIRCUIT', 512, 330);

  ctx.fillStyle = '#22c55e';
  ctx.font = 'bold 20px "Inter", monospace';
  ctx.fillText('● CIRCUIT TELEMETRY: ACTIVE (6 VEHICLES ON GRID)', 512, 400);

  const tex = new THREE.CanvasTexture(canvas);
  tex.generateMipmaps = true;
  return tex;
}

// Sponsor Billboard
function createSponsorBannerTexture(sponsorName: string, sub: string, bgColor: string, fgColor: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, 512, 128);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
  ctx.lineWidth = 4;
  ctx.strokeRect(6, 6, 500, 116);

  ctx.fillStyle = fgColor;
  ctx.font = '900 38px "Arial Black", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(sponsorName, 256, 60);

  ctx.font = 'bold 18px "Inter", sans-serif';
  ctx.fillText(sub, 256, 96);

  return new THREE.CanvasTexture(canvas);
}

// Red & White Diagonal Chevron Texture for High-Speed Curve Apex Barriers
function createChevronTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#dc2626';
  ctx.fillRect(0, 0, 256, 64);

  ctx.fillStyle = '#ffffff';
  for (let x = -64; x < 256; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 24, 0);
    ctx.lineTo(x + 56, 64);
    ctx.lineTo(x + 32, 64);
    ctx.closePath();
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}

// Procedural Mud Puddle Texture with High Specular Gloss & Water Ripples
function createMudPuddleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#1c130c';
  ctx.fillRect(0, 0, 512, 512);

  // Organic muddy slurry and water ripple gradients
  for (let i = 0; i < 28; i++) {
    const rx = Math.random() * 512;
    const ry = Math.random() * 512;
    const rad = 25 + Math.random() * 95;
    const grad = ctx.createRadialGradient(rx, ry, 6, rx, ry, rad);
    grad.addColorStop(0, 'rgba(8, 5, 2, 0.96)');
    grad.addColorStop(0.55, 'rgba(26, 17, 10, 0.72)');
    grad.addColorStop(1, 'rgba(38, 25, 15, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(rx, ry, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  // Washboard tire churning tracks
  ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
  for (let y = 0; y < 512; y += 18) {
    ctx.fillRect(0, y, 512, 9);
  }

  // Wet specular water highlights
  ctx.fillStyle = 'rgba(255, 255, 255, 0.09)';
  for (let i = 0; i < 18; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.fillRect(x, y, 40 + Math.random() * 70, 4);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 6);
  return tex;
}

// High-DPI Realistic Baja Dirt/Gravel Road with Dual Deep Mud Ruts & Skid Marks
function createRoadCanvasTexture(baseColor: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 512, 1024);

  // Gravel, rocks & clay speckles
  for (let i = 0; i < 5500; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(0,0,0,0.35)' : 'rgba(255,255,255,0.09)';
    ctx.fillRect(Math.random() * 512, Math.random() * 1024, 2, 2);
  }

  // Dual Deep Mud/Tire Rut Channels (Racing Line)
  ctx.fillStyle = 'rgba(12, 8, 4, 0.55)';
  ctx.fillRect(80, 0, 85, 1024);
  ctx.fillRect(345, 0, 85, 1024);

  // Washboard ripples across road
  ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
  for (let y = 0; y < 1024; y += 16) {
    ctx.fillRect(0, y, 512, 5);
  }

  // High-Visibility Outer Boundary Margin Stripes
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(14, 0, 16, 1024);
  ctx.fillRect(482, 0, 16, 1024);

  // Yellow Dashed Center Line
  ctx.fillStyle = '#facc15';
  for (let y = 0; y < 1024; y += 96) {
    ctx.fillRect(250, y, 12, 48);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 40);
  return tex;
}

// Kerbs
function createKerbCanvasTexture(c1: string, c2: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = c1;
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = c2;
  ctx.fillRect(0, 128, 128, 128);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 60);
  return tex;
}

// Contact Shadow Texture
function createTireShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.9)');
  grad.addColorStop(0.5, 'rgba(0, 0, 0, 0.45)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0.0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  return new THREE.CanvasTexture(canvas);
}

// =============================================================================
// MAIN COMPONENT: BAJA RACING SIMULATOR
// =============================================================================
export const BajaSimulator: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  // Random automatic track selection on load
  const [trackIndex, setTrackIndex] = useState<number>(() => Math.floor(Math.random() * BAJA_TRACKS.length));
  const currentTrack = BAJA_TRACKS[trackIndex];

  // Race Lifecycle State: 'SHOWCASE' | 'COUNTDOWN' | 'RACING' | 'FINISHING' | 'FINISHED'
  const [raceState, setRaceState] = useState<'SHOWCASE' | 'COUNTDOWN' | 'RACING' | 'FINISHING' | 'FINISHED'>('SHOWCASE');

  // F1 Countdown Stage: 0 (Off) -> 1 -> 2 -> 3 -> 4 -> 5 (All Red) -> 6 (GREEN / LIGHTS OUT)
  const [f1Lights, setF1Lights] = useState<number>(0);
  const [countdownText, setCountdownText] = useState<string>('');
  const [lapBanner, setLapBanner] = useState<string>('');

  // Transmission Mode: AUTO (Default) vs MANUAL
  const [gearMode, setGearMode] = useState<'AUTO' | 'MANUAL'>('AUTO');

  // HUD telemetry state
  const [speed, setSpeed] = useState<number>(0);
  const [rpm, setRpm] = useState<number>(1800);
  const [gear, setGear] = useState<string>('1');
  const [raceTime, setRaceTime] = useState<number>(0);
  const [lapCount, setLapCount] = useState<number>(1);
  const [playerRank, setPlayerRank] = useState<number>(3);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [cameraMode, setCameraMode] = useState<'CHASE_CLOSE' | 'CHASE_FAR' | 'HOOD' | 'CINEMATIC'>('CHASE_CLOSE');
  const [surfaceAlert, setSurfaceAlert] = useState<string>('');
  const [screenImpactFlash, setScreenImpactFlash] = useState<boolean>(false);

  // Final Classification Results
  const [finalResults, setFinalResults] = useState<
    { rank: number; name: string; numberTag: string; isPlayer: boolean; totalTime: number; bestLap: number; gap: string }[] | null
  >(null);

  // Live standings & mini-map coordinates
  const [participantsTelemetry, setParticipantsTelemetry] = useState<
    { id: number; name: string; numberTag: string; isPlayer: boolean; rank: number; dist: number; speedKmh: number; x: number; z: number; colorHex: string }[]
  >([]);

  // Input tracking
  const keysRef = useRef<{ [key: string]: boolean }>({});

  // Simulation State Ref
  const simRef = useRef({
    raceState: 'SHOWCASE' as 'SHOWCASE' | 'COUNTDOWN' | 'RACING' | 'FINISHING' | 'FINISHED',
    showcaseAngle: 0,
    f1Lights: 0,
    countdownTimer: 0,
    finishTimer: 0,
    raceStartTime: 0,
    raceTime: 0,
    gearMode: 'AUTO' as 'AUTO' | 'MANUAL',
    gearIndex: 2, // 0: R, 1: N, 2: 1st, 3: 2nd, 4: 3rd, 5: 4th
    gearNames: ['R', 'N', '1', '2', '3', '4'],
    gearMaxSpeeds: [8, 0, 12, 22, 32, 42], // m/s (1st: 43 km/h, 2nd: 79 km/h, 3rd: 115 km/h, 4th: 151 km/h)
    gearTorques: [0.9, 0, 2.5, 1.8, 1.3, 0.95],
    clutchDip: 0,
    exhaustFlameLife: 0,
    lastCollisionSound: 0,
    cameraMode: 'CHASE_CLOSE' as 'CHASE_FAR' | 'CHASE_CLOSE' | 'HOOD' | 'CINEMATIC',
    trackSpline: null as THREE.CatmullRomCurve3 | null,
    trackLength: 800,
    participants: [] as RaceParticipant[],
    f1LightMeshes: [] as { red: THREE.Mesh; green: THREE.Mesh }[],
    scene: null as THREE.Scene | null,
    camera: null as THREE.PerspectiveCamera | null,
    renderer: null as THREE.WebGLRenderer | null,
    exhaustFlameMesh: null as THREE.Mesh | null,
    dustParticles: null as THREE.Points | null,
    dustPositions: null as Float32Array | null,
    cameraShake: 0,
    lastMudSplashTime: 0,
    inMud: false,
    trackObstacles: [] as TrackObstacleInstance[],
    mudParticles: null as THREE.Points | null,
    mudPositions: null as Float32Array | null,
    mudVelocities: null as Float32Array | null,
    sparkParticles: null as THREE.Points | null,
    sparkPositions: null as Float32Array | null,
    sparkVelocities: null as Float32Array | null,
    chassisRoll: 0,
    chassisPitch: 0
  });

  // Gear Shift Actions
  const shiftUp = () => {
    const s = simRef.current;
    if (s.gearIndex < s.gearNames.length - 1) {
      s.gearIndex += 1;
      s.clutchDip = 0.12;
      s.exhaustFlameLife = 0.22;
      soundEngine.playGearShift(true);
      setGear(s.gearNames[s.gearIndex]);
    }
  };

  const shiftDown = () => {
    const s = simRef.current;
    if (s.gearIndex > 0) {
      s.gearIndex -= 1;
      s.clutchDip = 0.10;
      s.exhaustFlameLife = 0.15;
      soundEngine.playGearShift(false);
      setGear(s.gearNames[s.gearIndex]);
    }
  };

  const toggleGearMode = () => {
    const nextMode = gearMode === 'AUTO' ? 'MANUAL' : 'AUTO';
    setGearMode(nextMode);
    simRef.current.gearMode = nextMode;
    soundEngine.playClick();
  };

  // Switch Map
  const handleSwitchRandomMap = () => {
    soundEngine.playClick();
    let nextIdx = Math.floor(Math.random() * BAJA_TRACKS.length);
    if (nextIdx === trackIndex) {
      nextIdx = (trackIndex + 1) % BAJA_TRACKS.length;
    }
    setTrackIndex(nextIdx);
    resetToGrid();
  };

  // Start Race with F1 Lights Countdown
  const handleStartRace = () => {
    soundEngine.initContext();
    soundEngine.playSuccess();
    soundEngine.playEngineStart();

    const s = simRef.current;
    s.raceState = 'COUNTDOWN';
    s.countdownTimer = 3.0; // 3.0s total countdown
    s.f1Lights = 0;
    s.gearIndex = 2; // Auto set to 1st Gear
    setGear('1');
    setRaceState('COUNTDOWN');
    setFinalResults(null);
    setCountdownText('GRID PRE-STAGE • PREPARE FOR LAUNCH');

    // Make all vehicles visible on their starting grid boxes
    s.participants.forEach((p) => {
      if (p.meshGroup) p.meshGroup.visible = true;
    });
  };

  // Reset to Starting Grid
  const resetToGrid = () => {
    const s = simRef.current;
    s.raceState = 'SHOWCASE';
    s.f1Lights = 0;
    s.countdownTimer = 0;
    s.finishTimer = 0;
    s.raceTime = 0;
    s.gearIndex = 2;
    setGear('1');
    setSpeed(0);
    setRpm(1800);
    setRaceTime(0);
    setLapCount(1);
    setLapBanner('');
    setPlayerRank(3);
    setRaceState('SHOWCASE');
    setFinalResults(null);

    // Reset all participants to their designated grid slots
    s.participants.forEach((p) => {
      p.currentDist = p.gridDistance;
      p.currentSpeed = 0;
      p.targetLane = p.laneOffset;
      p.lap = 1;
      p.totalTime = 0;
      p.hasFinished = false;
      p.finishRank = 0;
      if (p.meshGroup) {
        p.meshGroup.visible = true;
      }
    });

    s.f1LightMeshes.forEach((pod) => {
      (pod.red.material as THREE.MeshStandardMaterial).emissive.setHex(0x000000);
      (pod.green.material as THREE.MeshStandardMaterial).emissive.setHex(0x000000);
    });

    soundEngine.playSuccess();
  };

  // Global & Container Keyboard Event Handlers
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const s = simRef.current;
      soundEngine.initContext();

      const k = e.key.toLowerCase();
      const code = e.code;

      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 's', 'a', 'd', ' '].includes(k)) {
        if (s.raceState === 'RACING' || s.raceState === 'COUNTDOWN') {
          e.preventDefault();
        }
      }

      keysRef.current[k] = true;
      keysRef.current[e.key] = true;
      keysRef.current[code] = true;

      if (e.key === 'e' || e.key === 'E' || e.key === 'Shift') {
        shiftUp();
      } else if (e.key === 'q' || e.key === 'Q' || e.key === 'Control') {
        shiftDown();
      } else if (e.key === 'r' || e.key === 'R') {
        resetToGrid();
      } else if (e.key === 'c' || e.key === 'C') {
        const modes: ('CHASE_CLOSE' | 'CHASE_FAR' | 'HOOD' | 'CINEMATIC')[] = ['CHASE_CLOSE', 'CHASE_FAR', 'HOOD', 'CINEMATIC'];
        const currentIdx = modes.indexOf(s.cameraMode);
        const nextCam = modes[(currentIdx + 1) % modes.length];
        s.cameraMode = nextCam;
        setCameraMode(nextCam);
        soundEngine.playClick();
      } else if (e.key === 'Escape') {
        resetToGrid();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      const code = e.code;
      keysRef.current[k] = false;
      keysRef.current[e.key] = false;
      keysRef.current[code] = false;
    };

    const handleBlur = () => {
      keysRef.current = {};
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
      soundEngine.stopBajaEngine();
    };
  }, []);

  // ===========================================================================
  // 4. INITIALIZE ULTRA-REALISTIC 3D GRAPHICS SCENE, TRACK & VEHICLES
  // ===========================================================================
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 800;
    const height = 520;

    // 1. SCENE WITH DYNAMIC ATMOSPHERE
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(currentTrack.fogColor);
    scene.fog = new THREE.FogExp2(currentTrack.fogColor, currentTrack.fogDensity);
    simRef.current.scene = scene;

    // 2. CAMERA
    const camera = new THREE.PerspectiveCamera(58, width / height, 0.4, 2500);
    camera.position.set(0, 5, -28);
    simRef.current.camera = camera;

    // 3. RENDERER WITH ACES FILMIC TONE MAPPING & SHADOWS
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.62;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    simRef.current.renderer = renderer;

    // 4. PHOTOREALISTIC 360° SKY DOME PANORAMA
    const skyGeom = new THREE.SphereGeometry(1200, 32, 24);
    const textureLoader = new THREE.TextureLoader();

    let skyTexture: THREE.Texture;
    try {
      skyTexture = textureLoader.load('/assets/images/simulators/baja_desert_panorama.jpg');
      skyTexture.wrapS = THREE.RepeatWrapping;
      skyTexture.repeat.set(2, 1);
    } catch {
      const sCanvas = document.createElement('canvas');
      sCanvas.width = 1024;
      sCanvas.height = 512;
      const sctx = sCanvas.getContext('2d')!;
      const skyGrad = sctx.createLinearGradient(0, 0, 0, 512);
      currentTrack.skyColors.forEach((col, idx) => {
        skyGrad.addColorStop(idx / (currentTrack.skyColors.length - 1), col);
      });
      sctx.fillStyle = skyGrad;
      sctx.fillRect(0, 0, 1024, 512);
      skyTexture = new THREE.CanvasTexture(sCanvas);
    }

    const skyDome = new THREE.Mesh(skyGeom, new THREE.MeshBasicMaterial({ map: skyTexture, side: THREE.BackSide }));
    scene.add(skyDome);

    // 5. CINEMATIC SUNLIGHT & LIGHTING
    const ambientLight = new THREE.AmbientLight(0xfef08a, 0.45);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0x38bdf8, 0x7c2d12, 1.15);
    scene.add(hemiLight);

    const sun = new THREE.DirectionalLight(0xffedd5, 4.2);
    sun.position.set(160, 220, -140);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    sun.shadow.camera.near = 0.5;
    sun.shadow.camera.far = 700;
    sun.shadow.camera.left = -220;
    sun.shadow.camera.right = 220;
    sun.shadow.camera.top = 220;
    sun.shadow.camera.bottom = -220;
    sun.shadow.bias = -0.0003;
    scene.add(sun);

    // Hero Spotlight on Starting Grid
    const heroSpot = new THREE.SpotLight(0xffedd5, 4.5, 65, Math.PI / 3, 0.3);
    heroSpot.position.set(0, 24, -26);
    heroSpot.target.position.set(0, 1.0, -26);
    scene.add(heroSpot);
    scene.add(heroSpot.target);

    // 6. TERRAIN HEIGHT GENERATOR & 3D GROUND MESH
    const getTerrainHeight = (x: number, z: number): number => {
      if (Math.abs(x) < 25 && z > -95 && z < 95) return 0; // Flat start/finish straightaway
      const h1 = Math.sin(x * 0.018) * Math.cos(z * 0.018) * (4.2 * currentTrack.bumpiness);
      const h2 = Math.sin(x * 0.038 + z * 0.024) * (1.8 * currentTrack.bumpiness);
      return h1 + h2;
    };

    const terrainGeom = new THREE.PlaneGeometry(950, 950, 96, 96);
    const posAttr = terrainGeom.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vy = posAttr.getY(i);
      posAttr.setZ(i, getTerrainHeight(vx, -vy));
    }
    terrainGeom.computeVertexNormals();

    const tCanvas = document.createElement('canvas');
    tCanvas.width = 1024;
    tCanvas.height = 1024;
    const tc = tCanvas.getContext('2d')!;
    tc.fillStyle = currentTrack.groundBaseColor;
    tc.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 10000; i++) {
      tc.fillStyle = Math.random() > 0.5 ? currentTrack.groundSpeckColor : currentTrack.groundBaseColor;
      tc.fillRect(Math.random() * 1024, Math.random() * 1024, 2, 2);
    }
    const groundTex = new THREE.CanvasTexture(tCanvas);
    groundTex.wrapS = THREE.RepeatWrapping;
    groundTex.wrapT = THREE.RepeatWrapping;
    groundTex.repeat.set(36, 36);

    const terrainMesh = new THREE.Mesh(
      terrainGeom,
      new THREE.MeshStandardMaterial({
        map: groundTex,
        roughness: 0.92,
        metalness: 0.08
      })
    );
    terrainMesh.rotation.x = -Math.PI / 2;
    terrainMesh.receiveShadow = true;
    scene.add(terrainMesh);

    // 7. REALISTIC DISTANT MOUNTAIN RANGE HORIZON RING (360° PANORAMA)
    const mountainGeom = new THREE.CylinderGeometry(580, 620, 90, 48, 1, true);
    const mPos = mountainGeom.attributes.position;
    for (let i = 0; i < mPos.count; i++) {
      const my = mPos.getY(i);
      if (my > 0) {
        const mx = mPos.getX(i);
        const mz = mPos.getZ(i);
        const peakNoise = Math.sin(mx * 0.05) * Math.cos(mz * 0.05) * 40;
        mPos.setY(i, my + peakNoise);
      }
    }
    mountainGeom.computeVertexNormals();
    const mountainMat = new THREE.MeshStandardMaterial({
      color: currentTrack.mountainColor,
      roughness: 0.95,
      metalness: 0.05,
      side: THREE.BackSide
    });
    const mountainMesh = new THREE.Mesh(mountainGeom, mountainMat);
    mountainMesh.position.y = 22;
    scene.add(mountainMesh);

    // 8. CATMULL-ROM TRACK SPLINE & 3D ROAD RIBBON
    const splinePoints = currentTrack.waypoints.map(
      ([wx, wy, wz]) => new THREE.Vector3(wx, getTerrainHeight(wx, wz) + 0.16, wz)
    );
    const trackSpline = new THREE.CatmullRomCurve3(splinePoints, true, 'centripetal', 0.5);
    simRef.current.trackSpline = trackSpline;
    const trackLength = trackSpline.getLength();
    simRef.current.trackLength = trackLength;

    // Road Ribbon Mesh
    const trackSamples = 200;
    const trackPts = trackSpline.getSpacedPoints(trackSamples);
    const trackWidth = 14;

    const roadGeom = new THREE.BufferGeometry();
    const roadVertices: number[] = [];
    const roadUVs: number[] = [];
    const roadIndices: number[] = [];

    for (let i = 0; i <= trackSamples; i++) {
      const idx = i % trackSamples;
      const pt = trackPts[idx];
      const tangent = trackSpline.getTangentAt(idx / trackSamples);
      const normal = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();

      const leftPt = pt.clone().add(normal.clone().multiplyScalar(trackWidth / 2));
      const rightPt = pt.clone().add(normal.clone().multiplyScalar(-trackWidth / 2));

      leftPt.y = getTerrainHeight(leftPt.x, leftPt.z) + 0.18;
      rightPt.y = getTerrainHeight(rightPt.x, rightPt.z) + 0.18;

      roadVertices.push(leftPt.x, leftPt.y, leftPt.z);
      roadVertices.push(rightPt.x, rightPt.y, rightPt.z);

      const uCoord = i / 10;
      roadUVs.push(0, uCoord);
      roadUVs.push(1, uCoord);

      if (i < trackSamples) {
        const base = i * 2;
        roadIndices.push(base, base + 1, base + 2);
        roadIndices.push(base + 1, base + 3, base + 2);
      }
    }

    roadGeom.setAttribute('position', new THREE.Float32BufferAttribute(roadVertices, 3));
    roadGeom.setAttribute('uv', new THREE.Float32BufferAttribute(roadUVs, 2));
    roadGeom.setIndex(roadIndices);
    roadGeom.computeVertexNormals();

    let roadTex: THREE.Texture;
    try {
      roadTex = textureLoader.load('/assets/images/simulators/baja_rally_dirt_road.jpg');
      roadTex.wrapS = THREE.RepeatWrapping;
      roadTex.wrapT = THREE.RepeatWrapping;
      roadTex.repeat.set(1, 40);
    } catch {
      roadTex = createRoadCanvasTexture(currentTrack.roadAsphaltColor);
    }

    const roadMat = new THREE.MeshStandardMaterial({
      map: roadTex,
      roughness: 0.85,
      metalness: 0.15
    });
    const roadMesh = new THREE.Mesh(roadGeom, roadMat);
    roadMesh.receiveShadow = true;
    scene.add(roadMesh);

    // 9. CONTINUOUS SOLID 3D VOLUMETRIC RALLY BARRIER WALL & CHEVRON WALLS
    // Bright, high-contrast, polished galvanized zinc silver steel that catches ambient & direct lighting
    const barrierMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0, // Clean reflective zinc silver (never black/shadowed)
      metalness: 0.85,
      roughness: 0.22,
      side: THREE.DoubleSide
    });
    const barrierBaseMat = new THREE.MeshStandardMaterial({
      color: 0x334155, // Slate structural concrete base
      metalness: 0.45,
      roughness: 0.65,
      side: THREE.DoubleSide
    });
    const postMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.90,
      roughness: 0.20
    });
    const chevronTex = createChevronTexture();
    chevronTex.wrapS = THREE.RepeatWrapping;
    chevronTex.wrapT = THREE.ClampToEdgeWrapping;
    chevronTex.repeat.set(4, 1);
    const chevronMat = new THREE.MeshStandardMaterial({
      map: chevronTex,
      roughness: 0.25,
      metalness: 0.35,
      side: THREE.DoubleSide
    });

    const createTrackBoundaries = (isLeft: boolean) => {
      const bGeom = new THREE.BufferGeometry();
      const bVerts: number[] = [];
      const bIndices: number[] = [];
      const sideMult = isLeft ? 1 : -1;
      const barrierOffset = trackWidth / 2 + 0.45; // 5.45m from centerline

      // 8 cross-section vertices forming a complete closed volumetric 3D barrier
      // (concrete base, lower chamfer, Armco corrugations, rolled top rail, outer wall)
      const profile = [
        { y: 0.00, lat: 0.22 }, // 0: Inner ground base
        { y: 0.35, lat: 0.16 }, // 1: Concrete chamfer transition
        { y: 0.60, lat: 0.12 }, // 2: Armco lower crease
        { y: 0.85, lat: 0.18 }, // 3: Armco upper crown
        { y: 1.15, lat: 0.10 }, // 4: Top rail inner lip
        { y: 1.15, lat: -0.15 }, // 5: Top rail outer lip
        { y: 0.50, lat: -0.20 }, // 6: Outer back wall
        { y: 0.00, lat: -0.22 }  // 7: Outer ground base
      ];

      for (let i = 0; i <= trackSamples; i++) {
        const idx = i % trackSamples;
        const pt = trackPts[idx];
        const tangent = trackSpline.getTangentAt(idx / trackSamples);
        const normal = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
        const inward = normal.clone().multiplyScalar(-sideMult); // Towards track centerline

        const bPt = pt.clone().add(normal.clone().multiplyScalar(barrierOffset * sideMult));
        const roadY = getTerrainHeight(pt.x, pt.z) + 0.18;

        for (let row = 0; row < 8; row++) {
          const p = profile[row];
          const vx = bPt.x + inward.x * p.lat;
          const vy = roadY + p.y;
          const vz = bPt.z + inward.z * p.lat;
          bVerts.push(vx, vy, vz);
        }

        if (i < trackSamples) {
          const curBase = i * 8;
          const nextBase = (i + 1) * 8;
          for (let row = 0; row < 7; row++) {
            const a0 = curBase + row;
            const a1 = curBase + row + 1;
            const b0 = nextBase + row;
            const b1 = nextBase + row + 1;

            // Correct CCW quad triangles for smooth continuous volumetric normals
            bIndices.push(a0, b0, a1);
            bIndices.push(a1, b0, b1);
          }
          // Close the bottom cap
          bIndices.push(curBase + 7, nextBase + 7, curBase + 0);
          bIndices.push(curBase + 0, nextBase + 7, nextBase + 0);
        }

        // Heavy I-Beam Vertical Steel Posts every 4 samples (~3.5m)
        if (i % 4 === 0) {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.26, 1.45, 0.26), postMat);
          post.position.set(bPt.x, roadY + 0.70, bPt.z);
          post.castShadow = true;
          scene.add(post);

          // Heavy Cast Steel Footplate Anchored to Terrain
          const plate = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.10, 0.52), postMat);
          plate.position.set(bPt.x, roadY + 0.05, bPt.z);
          scene.add(plate);
        }

        // 3D Curved Chevron Warning Walls on Outer Apexes
        // Check if track curvature is sharp at this sample
        const prevIdx = (idx - 1 + trackSamples) % trackSamples;
        const nextIdx = (idx + 1) % trackSamples;
        const vPrev = trackPts[idx].clone().sub(trackPts[prevIdx]).normalize();
        const vNext = trackPts[nextIdx].clone().sub(trackPts[idx]).normalize();
        const curvature = Math.abs(vPrev.cross(vNext).y);

        if (curvature > 0.015 && i % 3 === 0) {
          const isOuterWall = (isLeft && vPrev.cross(vNext).y < 0) || (!isLeft && vPrev.cross(vNext).y > 0);
          if (isOuterWall) {
            const chevronWall = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.75, 0.12), chevronMat);
            chevronWall.position.set(bPt.x + inward.x * 0.15, roadY + 1.45, bPt.z + inward.z * 0.15);
            chevronWall.rotation.y = Math.atan2(tangent.x, tangent.z) + (isLeft ? 0 : Math.PI);
            chevronWall.castShadow = true;
            scene.add(chevronWall);

            // Flashing Amber Warning Strobe on Top of Chevron Board
            const strobe = new THREE.Mesh(
              new THREE.CylinderGeometry(0.08, 0.08, 0.14, 12),
              new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 3.5 })
            );
            strobe.position.set(bPt.x + inward.x * 0.15, roadY + 1.88, bPt.z + inward.z * 0.15);
            scene.add(strobe);
          }
        }
      }

      bGeom.setAttribute('position', new THREE.Float32BufferAttribute(bVerts, 3));
      bGeom.setIndex(bIndices);
      bGeom.computeVertexNormals();

      const bMesh = new THREE.Mesh(bGeom, barrierMat);
      bMesh.castShadow = true;
      bMesh.receiveShadow = true;
      scene.add(bMesh);
    };

    createTrackBoundaries(true);
    createTrackBoundaries(false);

    // Rumble Kerbs
    const kerbTex = createKerbCanvasTexture(currentTrack.kerbColor1, currentTrack.kerbColor2);
    const kerbMat = new THREE.MeshStandardMaterial({ map: kerbTex, roughness: 0.7, metalness: 0.2 });

    const createKerbStrip = (isLeft: boolean) => {
      const kGeom = new THREE.BufferGeometry();
      const kVerts: number[] = [];
      const kUVs: number[] = [];
      const kIdx: number[] = [];
      const kerbW = 1.2;

      for (let i = 0; i <= trackSamples; i++) {
        const idx = i % trackSamples;
        const pt = trackPts[idx];
        const tangent = trackSpline.getTangentAt(idx / trackSamples);
        const normal = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
        const sideMult = isLeft ? 1 : -1;

        const innerPt = pt.clone().add(normal.clone().multiplyScalar((trackWidth / 2) * sideMult));
        const outerPt = pt.clone().add(normal.clone().multiplyScalar((trackWidth / 2 + kerbW) * sideMult));

        innerPt.y = getTerrainHeight(innerPt.x, innerPt.z) + 0.22;
        outerPt.y = getTerrainHeight(outerPt.x, outerPt.z) + 0.14;

        kVerts.push(innerPt.x, innerPt.y, innerPt.z);
        kVerts.push(outerPt.x, outerPt.y, outerPt.z);

        kUVs.push(0, i / 2);
        kUVs.push(1, i / 2);

        if (i < trackSamples) {
          const base = i * 2;
          kIdx.push(base, base + 1, base + 2);
          kIdx.push(base + 1, base + 3, base + 2);
        }
      }
      kGeom.setAttribute('position', new THREE.Float32BufferAttribute(kVerts, 3));
      kGeom.setAttribute('uv', new THREE.Float32BufferAttribute(kUVs, 2));
      kGeom.setIndex(kIdx);
      kGeom.computeVertexNormals();

      const kMesh = new THREE.Mesh(kGeom, kerbMat);
      kMesh.receiveShadow = true;
      scene.add(kMesh);
    };

    createKerbStrip(true);
    createKerbStrip(false);

    // 10. PROFESSIONAL START / FINISH STEEL TRUSS GANTRY WITH F1 LIGHTS
    const gantry = new THREE.Group();
    const gantryMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.9, roughness: 0.2 });

    [-11, 11].forEach((xPos) => {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(1.6, 14, 1.6), gantryMat);
      pillar.position.set(xPos, 7, 0);
      pillar.castShadow = true;
      gantry.add(pillar);

      const baseHaz = new THREE.Mesh(
        new THREE.BoxGeometry(2.0, 2.5, 2.0),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.4 })
      );
      baseHaz.position.set(xPos, 1.25, 0);
      gantry.add(baseHaz);
    });

    const gantryBannerTex = createGantryBannerTexture();
    const bannerMat = new THREE.MeshStandardMaterial({ map: gantryBannerTex, roughness: 0.3, metalness: 0.4 });
    const mainBanner = new THREE.Mesh(new THREE.BoxGeometry(24, 3.8, 0.4), bannerMat);
    mainBanner.position.set(0, 12.0, 0);
    mainBanner.castShadow = true;
    gantry.add(mainBanner);

    // 5 F1 STARTING LIGHT PODS
    const f1LightMeshes: { red: THREE.Mesh; green: THREE.Mesh }[] = [];
    const lightHousingGeom = new THREE.BoxGeometry(1.4, 2.4, 0.6);
    const housingMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8 });

    [-5.6, -2.8, 0, 2.8, 5.6].forEach((lx) => {
      const pod = new THREE.Mesh(lightHousingGeom, housingMat);
      pod.position.set(lx, 9.2, 0);

      const redLight = new THREE.Mesh(
        new THREE.CylinderGeometry(0.35, 0.35, 0.15, 16),
        new THREE.MeshStandardMaterial({
          color: 0x450a0a,
          emissive: 0x000000,
          roughness: 0.3
        })
      );
      redLight.rotation.x = Math.PI / 2;
      redLight.position.set(0, 0.5, 0.28);
      pod.add(redLight);

      const greenLight = new THREE.Mesh(
        new THREE.CylinderGeometry(0.35, 0.35, 0.15, 16),
        new THREE.MeshStandardMaterial({
          color: 0x052e16,
          emissive: 0x000000,
          roughness: 0.3
        })
      );
      greenLight.rotation.x = Math.PI / 2;
      greenLight.position.set(0, -0.5, 0.28);
      pod.add(greenLight);

      gantry.add(pod);
      f1LightMeshes.push({ red: redLight, green: greenLight });
    });
    simRef.current.f1LightMeshes = f1LightMeshes;

    [-7, 0, 7].forEach((lx) => {
      const spotLight = new THREE.SpotLight(0xffedd5, 3.5, 35, Math.PI / 4, 0.4);
      spotLight.position.set(lx, 11, 0);
      spotLight.target.position.set(lx, 0, -4);
      gantry.add(spotLight);
      gantry.add(spotLight.target);
    });

    gantry.position.set(0, 0, 0);
    scene.add(gantry);

    // 11. ENTRANCE WELCOME ARCHWALL
    const entranceWallTex = createEntranceWallTexture();
    const entranceWallMat = new THREE.MeshStandardMaterial({ map: entranceWallTex, roughness: 0.35 });
    const entranceWall = new THREE.Mesh(new THREE.BoxGeometry(16, 7.0, 0.8), entranceWallMat);
    entranceWall.position.set(-13, 3.5, -30);
    entranceWall.rotation.y = Math.PI / 16;
    entranceWall.castShadow = true;
    scene.add(entranceWall);

    // 12. TRACKSIDE SPONSORS & TIRE BARRIERS
    const sponsors = [
      { name: 'FOX RACING', sub: 'FACTORY FLOAT EVOL', bg: '#ea580c', fg: '#ffffff' },
      { name: 'BRIGGS & STRATTON', sub: '10HP RACING ENGINES', bg: '#dc2626', fg: '#ffffff' },
      { name: 'BILSTEIN', sub: 'GAS-PRESSURE SUSPENSION', bg: '#0284c7', fg: '#ffffff' },
      { name: 'BREMBO', sub: 'HIGH-PERFORMANCE BRAKES', bg: '#991b1b', fg: '#ffffff' },
      { name: 'MOTUL', sub: 'SYNTHETIC MOTOR OILS', bg: '#b91c1c', fg: '#ffffff' },
      { name: 'SAEINDIA BAJA', sub: 'OFFICIAL STUDENT RACING', bg: '#f59e0b', fg: '#000000' }
    ];

    sponsors.forEach((sp, idx) => {
      const spTex = createSponsorBannerTexture(sp.name, sp.sub, sp.bg, sp.fg);
      const spMat = new THREE.MeshStandardMaterial({ map: spTex, roughness: 0.35 });
      const board = new THREE.Mesh(new THREE.BoxGeometry(9.0, 2.2, 0.25), spMat);

      const sampleU = 0.12 + idx * 0.13;
      const pt = trackSpline.getPointAt(sampleU % 1);
      const tangent = trackSpline.getTangentAt(sampleU % 1);
      const normal = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
      const side = idx % 2 === 0 ? 1 : -1;

      const boardPos = pt.clone().add(normal.clone().multiplyScalar(9.8 * side));
      boardPos.y = getTerrainHeight(boardPos.x, boardPos.z) + 1.2;
      board.position.copy(boardPos);
      board.rotation.y = Math.atan2(tangent.x, tangent.z) + (side > 0 ? 0 : Math.PI);
      board.castShadow = true;
      scene.add(board);
    });

    // Tire Barriers
    const tireBarrierGeom = new THREE.CylinderGeometry(0.7, 0.7, 0.45, 12);
    const tireBarrierMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.9 });
    for (let i = 0; i < 24; i++) {
      const sampleU = 0.16 + i * 0.038;
      const pt = trackSpline.getPointAt(sampleU % 1);
      const tangent = trackSpline.getTangentAt(sampleU % 1);
      const normal = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();

      const bPos = pt.clone().add(normal.clone().multiplyScalar(8.6));
      bPos.y = getTerrainHeight(bPos.x, bPos.z) + 0.25;

      const tireStack = new THREE.Group();
      for (let ty = 0; ty < 3; ty++) {
        const t = new THREE.Mesh(tireBarrierGeom, tireBarrierMat);
        t.position.y = ty * 0.45;
        t.rotation.x = Math.PI / 2;
        tireStack.add(t);
      }
      tireStack.position.copy(bPos);
      scene.add(tireStack);
    }

    // Rocks (Surrounding Wilderness)
    const rockGeom = new THREE.DodecahedronGeometry(2.0, 1);
    const rockMat = new THREE.MeshStandardMaterial({ color: currentTrack.rockColor, roughness: 0.92 });
    for (let i = 0; i < 35; i++) {
      const rx = (Math.random() - 0.5) * 450;
      const rz = (Math.random() - 0.5) * 450;
      if (Math.hypot(rx, rz) < 32) continue;
      const rock = new THREE.Mesh(rockGeom, rockMat);
      rock.position.set(rx, getTerrainHeight(rx, rz) + 0.6, rz);
      const sc = 0.8 + Math.random() * 2.2;
      rock.scale.set(sc, sc * 0.7, sc);
      rock.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      rock.castShadow = true;
      scene.add(rock);
    }

    // 12B. PROCEDURAL 3D MUD SECTORS & WET REFLECTIVE PUDDLES
    const mudPuddleTex = createMudPuddleTexture();
    const mudMat = new THREE.MeshStandardMaterial({
      map: mudPuddleTex,
      roughness: 0.08, // High specular wet gloss
      metalness: 0.35,
      color: 0x3d2817,
      transparent: true,
      opacity: 0.92,
      depthWrite: true
    });

    currentTrack.mudSectors.forEach((sec) => {
      const step = 2.0;
      const numSteps = Math.max(4, Math.floor((sec.endDist - sec.startDist) / step));
      const mGeom = new THREE.BufferGeometry();
      const mVerts: number[] = [];
      const mUVs: number[] = [];
      const mIdx: number[] = [];

      for (let s = 0; s <= numSteps; s++) {
        const curDist = sec.startDist + s * step;
        const u = (((curDist % trackLength) + trackLength) % trackLength) / trackLength;
        const pt = trackSpline.getPointAt(u);
        const tangent = trackSpline.getTangentAt(u);
        const normal = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();

        const leftPt = pt.clone().add(normal.clone().multiplyScalar(trackWidth / 2 + 0.2));
        const rightPt = pt.clone().add(normal.clone().multiplyScalar(-trackWidth / 2 - 0.2));

        const groundYL = getTerrainHeight(leftPt.x, leftPt.z) + 0.22;
        const groundYR = getTerrainHeight(rightPt.x, rightPt.z) + 0.22;

        mVerts.push(leftPt.x, groundYL, leftPt.z);
        mVerts.push(rightPt.x, groundYR, rightPt.z);

        mUVs.push(0, s / 2);
        mUVs.push(1, s / 2);

        if (s < numSteps) {
          const base = s * 2;
          mIdx.push(base, base + 1, base + 2);
          mIdx.push(base + 1, base + 3, base + 2);
        }
      }

      mGeom.setAttribute('position', new THREE.Float32BufferAttribute(mVerts, 3));
      mGeom.setAttribute('uv', new THREE.Float32BufferAttribute(mUVs, 2));
      mGeom.setIndex(mIdx);
      mGeom.computeVertexNormals();

      const mudMesh = new THREE.Mesh(mGeom, mudMat);
      mudMesh.receiveShadow = true;
      scene.add(mudMesh);

      // Add 3D splash puddles and wet mud mounds along the mud sector
      for (let mp = 0; mp < 6; mp++) {
        const pDist = sec.startDist + Math.random() * (sec.endDist - sec.startDist);
        const pu = (((pDist % trackLength) + trackLength) % trackLength) / trackLength;
        const pPt = trackSpline.getPointAt(pu);
        const pTan = trackSpline.getTangentAt(pu);
        const pNorm = new THREE.Vector3(-pTan.z, 0, pTan.x).normalize();
        const pLane = (Math.random() - 0.5) * (trackWidth - 2.5);

        const pos = pPt.clone().add(pNorm.clone().multiplyScalar(pLane));
        const py = getTerrainHeight(pos.x, pos.z) + 0.23;

        const pDisc = new THREE.Mesh(
          new THREE.CylinderGeometry(1.2 + Math.random() * 1.5, 1.4 + Math.random() * 1.5, 0.04, 16),
          mudMat
        );
        pDisc.position.set(pos.x, py, pos.z);
        pDisc.scale.set(1.0, 1.0, 1.8);
        pDisc.rotation.y = Math.atan2(pTan.x, pTan.z);
        scene.add(pDisc);
      }
    });

    // 12C. PHOTOREALISTIC 3D TRACK OBSTACLES: FRACTURED GRANITE FORMATIONS & SAFETY PYRAMIDS
    const activeObstacles: TrackObstacleInstance[] = [];

    const rockObstacleMat = new THREE.MeshStandardMaterial({
      color: 0x3f3f46, // Dark geological slate granite
      roughness: 0.92,
      metalness: 0.15
    });

    const tireObstacleMat = new THREE.MeshStandardMaterial({
      color: 0x09090b,
      roughness: 0.95,
      metalness: 0.05
    });

    const tireBandMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15, // Bright safety hazard yellow
      roughness: 0.35
    });

    const flagPoleMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.9,
      roughness: 0.2
    });

    const hazardFlagMat = new THREE.MeshStandardMaterial({
      color: 0xf97316, // Fluorescent orange track surveyor flag
      emissive: 0xf97316,
      emissiveIntensity: 0.6,
      side: THREE.DoubleSide
    });

    currentTrack.obstacles.forEach((obs) => {
      const u = (((obs.dist % trackLength) + trackLength) % trackLength) / trackLength;
      const pt = trackSpline.getPointAt(u);
      const tangent = trackSpline.getTangentAt(u);
      const normal = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();

      const obsPos = pt.clone().add(normal.clone().multiplyScalar(obs.laneOffset));
      const roadY = getTerrainHeight(pt.x, pt.z) + 0.18;

      const obsGroup = new THREE.Group();

      if (obs.type === 'ROCK') {
        // Multi-faceted central granite monolith with sharp cleavage planes
        const baseGeom = new THREE.DodecahedronGeometry(obs.radius, 1);
        const posAttr = baseGeom.attributes.position;
        for (let v = 0; v < posAttr.count; v++) {
          const vx = posAttr.getX(v);
          const vy = posAttr.getY(v);
          const vz = posAttr.getZ(v);
          // Geological shear fractures & stepped rock ledges
          const shear = 1.0 + Math.sin(vx * 5 + vz * 4) * 0.35 + Math.cos(vy * 6) * 0.20;
          posAttr.setXYZ(v, vx * shear, vy * Math.max(0.55, shear * 0.75), vz * shear);
        }
        baseGeom.computeVertexNormals();

        const mainRock = new THREE.Mesh(baseGeom, rockObstacleMat);
        mainRock.position.y = obs.radius * 0.70;
        mainRock.scale.set(1.4, 0.95, 1.3);
        mainRock.rotation.set(0.3, Math.PI / 4, 0.15);
        mainRock.castShadow = true;
        mainRock.receiveShadow = true;
        obsGroup.add(mainRock);

        // 3 satellite rubble rocks surrounding base
        const angles = [0.4, 2.5, 4.6];
        angles.forEach((ang, idx) => {
          const subR = obs.radius * (0.35 + idx * 0.08);
          const subGeom = new THREE.DodecahedronGeometry(subR, 0);
          const subMesh = new THREE.Mesh(subGeom, rockObstacleMat);
          subMesh.position.set(Math.cos(ang) * obs.radius * 0.9, subR * 0.5, Math.sin(ang) * obs.radius * 0.9);
          subMesh.scale.set(1.2, 0.7, 1.1);
          subMesh.castShadow = true;
          obsGroup.add(subMesh);
        });

        // Official Baja Track Surveyor Hazard Pennant Flag on Top of Rock
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.8, 8), flagPoleMat);
        pole.position.set(0, obs.radius * 0.7 + 0.9, 0);
        obsGroup.add(pole);

        const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.35), hazardFlagMat);
        flag.position.set(0.28, obs.radius * 0.7 + 1.6, 0);
        flag.rotation.y = Math.PI / 6;
        obsGroup.add(flag);

      } else {
        // Heavy 6-Tire Pyramid Safety Bundle with High-Vis Hazard Straps
        const tireGeom = new THREE.CylinderGeometry(0.58, 0.58, 0.34, 18);
        const treadRingGeom = new THREE.TorusGeometry(0.58, 0.06, 8, 18);
        const strapGeom = new THREE.CylinderGeometry(0.59, 0.59, 0.08, 18);

        const addTireUnit = (tx: number, ty: number, tz: number) => {
          const tMesh = new THREE.Mesh(tireGeom, tireObstacleMat);
          tMesh.position.set(tx, ty, tz);
          tMesh.castShadow = true;
          obsGroup.add(tMesh);

          const rMesh = new THREE.Mesh(treadRingGeom, tireObstacleMat);
          rMesh.position.set(tx, ty, tz);
          rMesh.rotation.x = Math.PI / 2;
          obsGroup.add(rMesh);

          const sMesh = new THREE.Mesh(strapGeom, tireBandMat);
          sMesh.position.set(tx, ty, tz);
          obsGroup.add(sMesh);
        };

        // Tier 1 (Base): 3 tires
        addTireUnit(-0.58, 0.17, -0.34);
        addTireUnit(0.58, 0.17, -0.34);
        addTireUnit(0.00, 0.17, 0.55);

        // Tier 2 (Middle): 2 tires
        addTireUnit(-0.30, 0.51, 0.10);
        addTireUnit(0.30, 0.51, 0.10);

        // Tier 3 (Top Apex): 1 tire
        addTireUnit(0.00, 0.85, 0.10);

        // Warning Hazard Post on Top of Tire Stack
        const marker = new THREE.Mesh(
          new THREE.ConeGeometry(0.18, 0.45, 12),
          new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xf97316, emissiveIntensity: 0.8 })
        );
        marker.position.set(0, 1.25, 0.10);
        obsGroup.add(marker);
      }

      obsGroup.position.set(obsPos.x, roadY, obsPos.z);
      scene.add(obsGroup);

      activeObstacles.push({
        x: obsPos.x,
        y: roadY,
        z: obsPos.z,
        laneOffset: obs.laneOffset,
        radius: obs.radius,
        type: obs.type,
        mesh: obsGroup
      });
    });

    simRef.current.trackObstacles = activeObstacles;

    // =========================================================================
    // 13. TRUE PHOTOREALISTIC BAJA BUGGY BUILDER (ALIGNED TO GROUND ZERO)
    // =========================================================================
    let knobbyTireTex: THREE.Texture;
    let rearVehicleTex: THREE.Texture;
    try {
      knobbyTireTex = textureLoader.load('/assets/images/simulators/baja_knobby_tire.jpg');
      rearVehicleTex = textureLoader.load('/assets/images/simulators/baja_vehicle_rear.jpg');
    } catch {
      knobbyTireTex = createRoadCanvasTexture('#1c1917');
      rearVehicleTex = createRoadCanvasTexture('#27272a');
    }

    const shadowTex = createTireShadowTexture();

    const createBajaBuggyMesh = (cageColorHex: string, cageColorThree: number, numberTag: string, isPlayer: boolean = false) => {
      const buggyGroup = new THREE.Group();
      const chassisGroup = new THREE.Group();
      buggyGroup.add(chassisGroup);

      // A. Heavy Tubular Spaceframe Skid Pan (Grounded at ground clearance 0.35m)
      const skidPlateGeom = new THREE.BoxGeometry(1.45, 0.08, 3.25);
      const skidPlateMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.92, roughness: 0.25 });
      const skidPlate = new THREE.Mesh(skidPlateGeom, skidPlateMat);
      skidPlate.position.set(0, 0.38, 0.1);
      skidPlate.castShadow = true;
      chassisGroup.add(skidPlate);

      // B. Sculpted Aerodynamic Composite Body Panels
      const bodyTex = createBuggyBodyTexture(cageColorHex, numberTag, isPlayer);
      const bodyMat = new THREE.MeshStandardMaterial({
        map: bodyTex,
        metalness: 0.55,
        roughness: 0.18
      });

      // Front faceted aerodynamic nose cone
      const noseGeom = new THREE.BufferGeometry();
      const noseVerts = new Float32Array([
        -0.62, 1.12, 0.5,   0.62, 1.12, 0.5,   0.32, 0.62, 2.05,
        -0.62, 1.12, 0.5,   0.32, 0.62, 2.05, -0.32, 0.62, 2.05,
        -0.62, 1.12, 0.5,  -0.32, 0.62, 2.05, -0.42, 0.42, 1.95,
        -0.62, 1.12, 0.5,  -0.42, 0.42, 1.95, -0.72, 0.42, 0.5,
         0.62, 1.12, 0.5,   0.72, 0.42, 0.5,   0.42, 0.42, 1.95,
         0.62, 1.12, 0.5,   0.42, 0.42, 1.95,  0.32, 0.62, 2.05
      ]);
      const noseUVs = new Float32Array([
        0.3, 0.2,  0.7, 0.2,  0.6, 0.8,
        0.3, 0.2,  0.6, 0.8,  0.4, 0.8,
        0.0, 0.2,  0.2, 0.8,  0.2, 1.0,
        0.0, 0.2,  0.2, 1.0,  0.0, 1.0,
        1.0, 0.2,  1.0, 1.0,  0.8, 1.0,
        1.0, 0.2,  0.8, 1.0,  0.8, 0.8
      ]);
      noseGeom.setAttribute('position', new THREE.BufferAttribute(noseVerts, 3));
      noseGeom.setAttribute('uv', new THREE.BufferAttribute(noseUVs, 2));
      noseGeom.computeVertexNormals();

      const noseMesh = new THREE.Mesh(noseGeom, bodyMat);
      noseMesh.castShadow = true;
      chassisGroup.add(noseMesh);

      // Flared side pods with heat evacuation vents
      const sidePodGeom = new THREE.BoxGeometry(0.14, 0.62, 1.65);
      const podL = new THREE.Mesh(sidePodGeom, bodyMat);
      podL.position.set(-0.76, 0.82, -0.15);
      podL.castShadow = true;
      chassisGroup.add(podL);

      const podR = new THREE.Mesh(sidePodGeom, bodyMat);
      podR.position.set(0.76, 0.82, -0.15);
      podR.castShadow = true;
      chassisGroup.add(podR);

      // Rear wing with official team number plate
      const wingGroup = new THREE.Group();
      const wingBlade = new THREE.Mesh(
        new THREE.BoxGeometry(1.65, 0.06, 0.45),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3, metalness: 0.8 })
      );
      wingBlade.position.set(0, 1.85, -1.65);
      wingBlade.rotation.x = 0.14;
      wingGroup.add(wingBlade);

      // Number plate board mounted on rear wing
      const numPlate = new THREE.Mesh(
        new THREE.PlaneGeometry(0.75, 0.38),
        new THREE.MeshStandardMaterial({ map: bodyTex, side: THREE.DoubleSide })
      );
      numPlate.position.set(0, 1.62, -1.68);
      wingGroup.add(numPlate);
      chassisGroup.add(wingGroup);

      // C. CONTINUOUS TUBULAR ROLL CAGE (Thick 65mm Tubing with Bracing)
      const cageMat = new THREE.MeshStandardMaterial({
        color: cageColorThree,
        metalness: 0.94,
        roughness: 0.15
      });

      const addTube = (x1: number, y1: number, z1: number, x2: number, y2: number, z2: number, radius = 0.058) => {
        const v1 = new THREE.Vector3(x1, y1, z1);
        const v2 = new THREE.Vector3(x2, y2, z2);
        const dist = v1.distanceTo(v2);
        const tGeom = new THREE.CylinderGeometry(radius, radius, dist, 12);
        const tube = new THREE.Mesh(tGeom, cageMat);

        const mid = v1.clone().add(v2).multiplyScalar(0.5);
        tube.position.copy(mid);
        tube.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v2.clone().sub(v1).normalize());
        tube.castShadow = true;
        chassisGroup.add(tube);
        return tube;
      };

      // 1. Main Roll Hoop (MRH)
      addTube(-0.52, 0.45, -0.55, -0.52, 1.98, -0.55);
      addTube(0.52, 0.45, -0.55, 0.52, 1.98, -0.55);
      addTube(-0.52, 1.98, -0.55, 0.52, 1.98, -0.55);
      addTube(-0.52, 0.45, -0.55, 0.52, 1.98, -0.55, 0.045); // MRH Diagonal

      // 2. Front Roll Hoop (FRH)
      addTube(-0.46, 0.45, 0.45, -0.44, 1.78, 0.32);
      addTube(0.46, 0.45, 0.45, 0.44, 1.78, 0.32);
      addTube(-0.44, 1.78, 0.32, 0.44, 1.78, 0.32);

      // 3. Roof Longitudinal Connectors & Overhead Cross
      addTube(-0.44, 1.78, 0.32, -0.52, 1.98, -0.55);
      addTube(0.44, 1.78, 0.32, 0.52, 1.98, -0.55);
      addTube(-0.44, 1.78, 0.32, 0.52, 1.98, -0.55, 0.045);

      // 4. Front Bulkhead / Nose Taper Bracing
      addTube(-0.44, 1.78, 0.32, -0.32, 0.62, 1.95);
      addTube(0.44, 1.78, 0.32, 0.32, 0.62, 1.95);
      addTube(-0.32, 0.62, 1.95, 0.32, 0.62, 1.95);

      // 5. Rear Triangulated Roll Hoop Bracing to Engine Cradle
      addTube(-0.52, 1.98, -0.55, -0.42, 0.55, -1.85);
      addTube(0.52, 1.98, -0.55, 0.42, 0.55, -1.85);
      addTube(-0.42, 0.55, -1.85, 0.42, 0.55, -1.85);

      // 6. Side Nerf Intrusion Bars
      addTube(-0.76, 0.65, 0.35, -0.76, 0.65, -0.65, 0.052);
      addTube(0.76, 0.65, 0.35, 0.76, 0.65, -0.65, 0.052);

      // 7. Front Bash Bumper Guard & Skid Bar
      addTube(-0.68, 0.55, 2.1, 0.68, 0.55, 2.1, 0.068);
      addTube(-0.48, 0.85, 2.05, 0.48, 0.85, 2.05, 0.058);
      addTube(-0.48, 0.85, 2.05, -0.68, 0.55, 2.1, 0.052);
      addTube(0.48, 0.85, 2.05, 0.68, 0.55, 2.1, 0.052);

      // D. V-TWIN 10HP BRIGGS & STRATTON RACING ENGINE & TUNED MEGAPHONE EXHAUST
      const engineGroup = new THREE.Group();

      // Finned Engine Block with Silver Cylinder Jugs
      const engBlock = new THREE.Mesh(
        new THREE.BoxGeometry(0.62, 0.48, 0.68),
        new THREE.MeshStandardMaterial({ color: 0x18181b, metalness: 0.90, roughness: 0.20 })
      );
      engBlock.position.set(0, 0.68, -1.15);
      engineGroup.add(engBlock);

      // Finned Cylinder Heads angled in V
      [-0.18, 0.18].forEach((cx, idx) => {
        const cylHead = new THREE.Mesh(
          new THREE.CylinderGeometry(0.14, 0.15, 0.28, 14),
          new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.25 })
        );
        cylHead.position.set(cx, 0.94, -1.15);
        cylHead.rotation.z = idx === 0 ? 0.22 : -0.22;
        engineGroup.add(cylHead);

        // Chrome Rocker Cover
        const rockerCover = new THREE.Mesh(
          new THREE.BoxGeometry(0.24, 0.08, 0.28),
          new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.98, roughness: 0.10 })
        );
        rockerCover.position.set(cx, 1.08, -1.15);
        rockerCover.rotation.z = idx === 0 ? 0.22 : -0.22;
        engineGroup.add(rockerCover);
      });

      // High-flow blue conical air filter with intake elbow
      const intakeElbow = new THREE.Mesh(
        new THREE.TorusGeometry(0.12, 0.04, 8, 16, Math.PI / 2),
        new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.4 })
      );
      intakeElbow.position.set(0.26, 0.98, -0.92);
      intakeElbow.rotation.y = Math.PI / 2;
      engineGroup.add(intakeElbow);

      const airFilter = new THREE.Mesh(
        new THREE.ConeGeometry(0.14, 0.26, 14),
        new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.7, metalness: 0.2 })
      );
      airFilter.position.set(0.26, 1.14, -0.80);
      airFilter.rotation.x = -Math.PI / 3;
      engineGroup.add(airFilter);

      // Oversized Megaphone Tuned Exhaust with Blue Heat-Tint
      const exhaustMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.96, roughness: 0.12 });
      const exhaustPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.11, 1.05, 14), exhaustMat);
      exhaustPipe.position.set(0.35, 0.82, -1.82);
      exhaustPipe.rotation.x = Math.PI / 3.4;
      engineGroup.add(exhaustPipe);

      // Quad exhaust manifold header pipes
      [-0.14, -0.05, 0.05, 0.14].forEach((hx) => {
        const header = new THREE.Mesh(
          new THREE.CylinderGeometry(0.03, 0.03, 0.42, 8),
          new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.9, roughness: 0.25 })
        );
        header.position.set(hx + 0.15, 0.76, -1.45);
        header.rotation.x = Math.PI / 2.8;
        engineGroup.add(header);
      });

      // ACTIVE REAR LED BRAKE LIGHTBAR (Lights up bright red on braking!)
      const brakeLightMat = new THREE.MeshStandardMaterial({
        color: 0x660000,
        emissive: 0x660000,
        emissiveIntensity: 0.8,
        roughness: 0.2
      });
      const brakeLightMesh = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.08, 0.08), brakeLightMat);
      brakeLightMesh.position.set(0, 1.35, -1.48);
      engineGroup.add(brakeLightMesh);

      // Dual Flashing Amber Desert Dust Strobes (SCORE Baja 1000 Regulations)
      [-0.45, 0.45].forEach((ax) => {
        const strobe = new THREE.Mesh(
          new THREE.BoxGeometry(0.12, 0.08, 0.08),
          new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 3.5 })
        );
        strobe.position.set(ax, 1.88, -0.58);
        engineGroup.add(strobe);
      });

      chassisGroup.add(engineGroup);

      // E. DETAILED COCKPIT, DRIVER & SAFETY HARNESS
      const driverGroup = new THREE.Group();

      // High-back composite racing seat
      const seatBack = new THREE.Mesh(
        new THREE.BoxGeometry(0.55, 0.85, 0.12),
        new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.85 })
      );
      seatBack.position.set(0, 1.15, -0.32);
      seatBack.rotation.x = -0.15;
      driverGroup.add(seatBack);

      // Red 5-Point Simpson Racing Harness Straps
      [-0.12, 0.12].forEach((hx) => {
        const strap = new THREE.Mesh(
          new THREE.BoxGeometry(0.06, 0.65, 0.02),
          new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.4 })
        );
        strap.position.set(hx, 1.25, -0.22);
        strap.rotation.x = -0.15;
        driverGroup.add(strap);
      });

      // Driver Helmet with Metallic Iridium Visor
      const helmetGeom = new THREE.SphereGeometry(0.24, 18, 18);
      const helmetMat = new THREE.MeshStandardMaterial({
        color: isPlayer ? 0xf59e0b : 0x1e293b,
        metalness: 0.7,
        roughness: 0.2
      });
      const helmet = new THREE.Mesh(helmetGeom, helmetMat);
      helmet.position.set(0, 1.50, -0.20);
      driverGroup.add(helmet);

      const visor = new THREE.Mesh(
        new THREE.CylinderGeometry(0.23, 0.23, 0.12, 18, 1, false, 0, Math.PI),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.98, roughness: 0.08 })
      );
      visor.position.set(0, 1.50, -0.14);
      visor.rotation.y = Math.PI / 2;
      driverGroup.add(visor);

      // Racing Steering Wheel with Yellow Top Marker
      const wheelGeom = new THREE.TorusGeometry(0.18, 0.025, 8, 16);
      const steerWheel = new THREE.Mesh(wheelGeom, new THREE.MeshStandardMaterial({ color: 0x27272a, roughness: 0.5 }));
      steerWheel.position.set(0, 1.18, 0.22);
      steerWheel.rotation.x = Math.PI / 3.8;
      driverGroup.add(steerWheel);

      const topMarker = new THREE.Mesh(
        new THREE.CylinderGeometry(0.028, 0.028, 0.04, 8),
        new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.3 })
      );
      topMarker.position.set(0, 1.34, 0.16);
      driverGroup.add(topMarker);

      chassisGroup.add(driverGroup);

      // F. ROOF 4-POD ULTRA-BRIGHT OFF-ROAD LED LIGHTBAR
      [-0.36, -0.12, 0.12, 0.36].forEach((lx) => {
        const spotHousing = new THREE.Mesh(
          new THREE.CylinderGeometry(0.10, 0.10, 0.14, 12),
          new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.2, metalness: 0.8 })
        );
        spotHousing.position.set(lx, 1.90, 0.32);
        spotHousing.rotation.x = Math.PI / 2;

        const bulb = new THREE.Mesh(
          new THREE.CircleGeometry(0.09, 16),
          new THREE.MeshStandardMaterial({ color: 0xffedd5, emissive: 0xffedd5, emissiveIntensity: 3.5 })
        );
        bulb.position.z = 0.08;
        spotHousing.add(bulb);
        chassisGroup.add(spotHousing);
      });

      // G. 4 HEAVY-DUTY BAJA KNOBBY WHEELS & FOX FLOAT COILOVERS
      const wheels: THREE.Mesh[] = [];
      const frontPivots: THREE.Group[] = [];
      const contactShadows: THREE.Mesh[] = [];

      const tireRadius = 0.52;
      const tireWidth = 0.42;

      // Knobby Tire Beadlock Material with Team Color Ring
      const rimMat = new THREE.MeshStandardMaterial({
        map: knobbyTireTex,
        roughness: 0.45,
        metalness: 0.55
      });
      const treadMat = new THREE.MeshStandardMaterial({
        color: 0x111827,
        roughness: 0.95,
        metalness: 0.05
      });
      const wheelMaterials = [treadMat, rimMat, rimMat];
      const tGeom = new THREE.CylinderGeometry(tireRadius, tireRadius, tireWidth, 20);

      const shadowMat = new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        opacity: 0.75,
        depthWrite: false
      });
      const shadowGeom = new THREE.PlaneGeometry(1.4, 1.4);

      const addWheelAssembly = (x: number, y: number, z: number, isFront: boolean) => {
        const pivot = new THREE.Group();
        pivot.position.set(x, y, z);
        buggyGroup.add(pivot);

        // A-Arms (Upper & Lower Double Wishbones)
        const armMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.88, roughness: 0.22 });
        const aArmUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, Math.abs(x) - 0.7, 8), armMat);
        aArmUpper.position.set(x > 0 ? -0.42 : 0.42, 0.16, 0);
        aArmUpper.rotation.z = Math.PI / 2;
        pivot.add(aArmUpper);

        const aArmLower = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, Math.abs(x) - 0.7, 8), armMat);
        aArmLower.position.set(x > 0 ? -0.42 : 0.42, -0.16, 0);
        aArmLower.rotation.z = Math.PI / 2;
        pivot.add(aArmLower);

        // 3D FOX FLOAT REMOTE-RESERVOIR COILOVER SUSPENSION
        const coilGroup = new THREE.Group();
        const shockBody = new THREE.Mesh(
          new THREE.CylinderGeometry(0.05, 0.05, 0.72, 12),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.95, roughness: 0.15 })
        );
        coilGroup.add(shockBody);

        // Bright Orange/Gold Coiled Spring around Shock Damper
        const spring = new THREE.Mesh(
          new THREE.CylinderGeometry(0.075, 0.075, 0.52, 12, 8, true),
          new THREE.MeshStandardMaterial({ color: 0xf97316, metalness: 0.8, roughness: 0.3 })
        );
        coilGroup.add(spring);

        // External Piggyback Nitrogen Reservoir Canister
        const reservoir = new THREE.Mesh(
          new THREE.CylinderGeometry(0.035, 0.035, 0.32, 10),
          new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.9, roughness: 0.2 })
        );
        reservoir.position.set(0.08, 0.12, 0);
        coilGroup.add(reservoir);

        coilGroup.position.set(x > 0 ? -0.32 : 0.32, 0.30, 0);
        coilGroup.rotation.z = x > 0 ? 0.38 : -0.38;
        pivot.add(coilGroup);

        // Ventilated Drilled Brake Disc & Brembo Red Caliper
        const brakeDisc = new THREE.Mesh(
          new THREE.CylinderGeometry(0.32, 0.32, 0.03, 16),
          new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.95, roughness: 0.2 })
        );
        brakeDisc.rotation.z = Math.PI / 2;
        brakeDisc.position.set(x > 0 ? -0.14 : 0.14, 0, 0);
        pivot.add(brakeDisc);

        const brakeCaliper = new THREE.Mesh(
          new THREE.BoxGeometry(0.08, 0.16, 0.14),
          new THREE.MeshStandardMaterial({ color: 0xdc2626, metalness: 0.8, roughness: 0.3 })
        );
        brakeCaliper.position.set(x > 0 ? -0.14 : 0.14, 0.22, 0);
        pivot.add(brakeCaliper);

        // Main Wheel with Beadlock Ring
        const wheelMesh = new THREE.Mesh(tGeom, wheelMaterials);
        wheelMesh.rotation.z = x > 0 ? Math.PI / 2 : -Math.PI / 2;
        wheelMesh.castShadow = true;
        pivot.add(wheelMesh);

        // Beadlock Ring in Team Color
        const beadlock = new THREE.Mesh(
          new THREE.TorusGeometry(0.36, 0.035, 8, 18),
          new THREE.MeshStandardMaterial({ color: cageColorThree, metalness: 0.88, roughness: 0.25 })
        );
        beadlock.position.set(x > 0 ? 0.21 : -0.21, 0, 0);
        beadlock.rotation.y = Math.PI / 2;
        wheelMesh.add(beadlock);

        const cShadow = new THREE.Mesh(shadowGeom, shadowMat);
        cShadow.rotation.x = -Math.PI / 2;
        cShadow.position.set(x, 0.015, z);
        buggyGroup.add(cShadow);
        contactShadows.push(cShadow);

        wheels.push(wheelMesh);
        if (isFront) frontPivots.push(pivot);
      };

      addWheelAssembly(-1.22, tireRadius, 1.42, true);  // Front Left
      addWheelAssembly(1.22, tireRadius, 1.42, true);   // Front Right
      addWheelAssembly(-1.28, tireRadius, -1.35, false); // Rear Left
      addWheelAssembly(1.28, tireRadius, -1.35, false);  // Rear Right

      return { buggyGroup, chassisGroup, wheels, frontPivots, contactShadows, brakeLightMesh };
    };

    // 14. BUILD 6 COMPETITORS
    const roster: RaceParticipant[] = INITIAL_ROSTER.map((spec) => {
      const build = createBajaBuggyMesh(spec.colorHex, spec.cageColorThree, spec.numberTag, spec.isPlayer);
      const meshGroup = build.buggyGroup;

      scene.add(meshGroup);

      return {
        ...spec,
        currentDist: spec.gridDistance,
        currentSpeed: 0,
        targetLane: spec.laneOffset,
        lap: 1,
        bestLap: 0,
        totalTime: 0,
        hasFinished: false,
        finishRank: 0,
        pos: new THREE.Vector3(0, 0, 0),
        yaw: 0,
        meshGroup,
        chassisGroup: build.chassisGroup,
        wheels: build.wheels,
        frontPivots: build.frontPivots,
        contactShadows: build.contactShadows,
        brakeLightMesh: build.brakeLightMesh,
        isBraking: false
      };
    });

    simRef.current.participants = roster;

    // Exhaust Flame Mesh on Player Buggy
    const playerBuggy = roster.find((p) => p.isPlayer);
    if (playerBuggy && playerBuggy.meshGroup) {
      const flameMat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x38bdf8,
        emissiveIntensity: 4.5,
        transparent: true,
        opacity: 0.0
      });
      const flameMesh = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.85, 8), flameMat);
      flameMesh.position.set(0.35, 0.85, -2.35);
      flameMesh.rotation.x = -Math.PI / 3.4;
      playerBuggy.meshGroup.add(flameMesh);
      simRef.current.exhaustFlameMesh = flameMesh;
    }

    // 15. PAINTED STARTING GRID BOXES ON THE ROAD (P1 THROUGH P6)
    const gridBoxMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 });
    roster.forEach((p) => {
      const boxPos = new THREE.Vector3(p.laneOffset, 0.2, p.gridDistance);
      const boxOutline = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 4.8), gridBoxMat);
      boxOutline.rotation.x = -Math.PI / 2;
      boxOutline.position.copy(boxPos);
      scene.add(boxOutline);
    });

    // 16. DUST, MUD ROOSTER-TAIL & SPARK PARTICLE SYSTEMS
    const pCount = 240;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = 0;
      pPos[i * 3 + 1] = -50;
      pPos[i * 3 + 2] = 0;
    }
    const pGeom = new THREE.BufferGeometry();
    pGeom.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xd97706,
      size: 2.2,
      transparent: true,
      opacity: 0.55
    });
    const dustSystem = new THREE.Points(pGeom, pMat);
    scene.add(dustSystem);
    simRef.current.dustParticles = dustSystem;
    simRef.current.dustPositions = pPos;

    // Mud Rooster-Tail Spray System (300 particles)
    const mudCount = 300;
    const mudPos = new Float32Array(mudCount * 3);
    const mudVel = new Float32Array(mudCount * 3);
    for (let i = 0; i < mudCount; i++) {
      mudPos[i * 3] = 0;
      mudPos[i * 3 + 1] = -50;
      mudPos[i * 3 + 2] = 0;
      mudVel[i * 3] = 0;
      mudVel[i * 3 + 1] = 0;
      mudVel[i * 3 + 2] = 0;
    }
    const mudGeom = new THREE.BufferGeometry();
    mudGeom.setAttribute('position', new THREE.BufferAttribute(mudPos, 3));
    const mudParticleMat = new THREE.PointsMaterial({
      color: 0x3d2817,
      size: 2.8,
      transparent: true,
      opacity: 0.85
    });
    const mudSystem = new THREE.Points(mudGeom, mudParticleMat);
    scene.add(mudSystem);
    simRef.current.mudParticles = mudSystem;
    simRef.current.mudPositions = mudPos;
    simRef.current.mudVelocities = mudVel;

    // Collision Sparks System (150 particles)
    const sparkCount = 150;
    const sparkPos = new Float32Array(sparkCount * 3);
    const sparkVel = new Float32Array(sparkCount * 3);
    for (let i = 0; i < sparkCount; i++) {
      sparkPos[i * 3] = 0;
      sparkPos[i * 3 + 1] = -50;
      sparkPos[i * 3 + 2] = 0;
    }
    const sparkGeom = new THREE.BufferGeometry();
    sparkGeom.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
    const sparkMat = new THREE.PointsMaterial({
      color: 0xffaa22,
      size: 1.8,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.95
    });
    const sparkSystem = new THREE.Points(sparkGeom, sparkMat);
    scene.add(sparkSystem);
    simRef.current.sparkParticles = sparkSystem;
    simRef.current.sparkPositions = sparkPos;
    simRef.current.sparkVelocities = sparkVel;

    let mudIdx = 0;
    let sparkIdx = 0;

    const emitMudParticles = (cx: number, cy: number, cz: number, yaw: number, count = 6) => {
      if (!simRef.current.mudPositions || !simRef.current.mudVelocities) return;
      const mPos = simRef.current.mudPositions;
      const mVel = simRef.current.mudVelocities;
      for (let i = 0; i < count; i++) {
        const idx = (mudIdx % mudCount) * 3;
        mudIdx++;
        const offsetBack = 1.6 + Math.random() * 0.6;
        const offsetLat = (Math.random() - 0.5) * 1.4;
        mPos[idx] = cx - Math.sin(yaw) * offsetBack + Math.cos(yaw) * offsetLat;
        mPos[idx + 1] = cy + 0.25 + Math.random() * 0.3;
        mPos[idx + 2] = cz - Math.cos(yaw) * offsetBack - Math.sin(yaw) * offsetLat;

        mVel[idx] = -Math.sin(yaw) * (5 + Math.random() * 8) + (Math.random() - 0.5) * 4;
        mVel[idx + 1] = 4 + Math.random() * 7;
        mVel[idx + 2] = -Math.cos(yaw) * (5 + Math.random() * 8) + (Math.random() - 0.5) * 4;
      }
    };

    const emitSparks = (x: number, y: number, z: number, count = 25) => {
      if (!simRef.current.sparkPositions || !simRef.current.sparkVelocities) return;
      const sPos = simRef.current.sparkPositions;
      const sVel = simRef.current.sparkVelocities;
      for (let i = 0; i < count; i++) {
        const idx = (sparkIdx % sparkCount) * 3;
        sparkIdx++;
        sPos[idx] = x + (Math.random() - 0.5) * 0.3;
        sPos[idx + 1] = y + (Math.random() - 0.5) * 0.3;
        sPos[idx + 2] = z + (Math.random() - 0.5) * 0.3;

        sVel[idx] = (Math.random() - 0.5) * 16;
        sVel[idx + 1] = 3 + Math.random() * 12;
        sVel[idx + 2] = (Math.random() - 0.5) * 16;
      }
    };

    // =========================================================================
    // 17. MAIN ANIMATION & RACING SIMULATION LOOP
    // =========================================================================
    let animationFrameId: number;
    let lastTime = performance.now();
    let dustIdx = 0;

    const animate = (time: number) => {
      const dt = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;

      const s = simRef.current;
      const keys = keysRef.current;
      const player = s.participants.find((p) => p.isPlayer);

      // -----------------------------------------------------------------------
      // A. F1 COUNTDOWN LOGIC & LIGHT STATE MANAGEMENT
      // -----------------------------------------------------------------------
      if (s.raceState === 'COUNTDOWN') {
        s.countdownTimer -= dt;
        const remaining = s.countdownTimer;

        let currentStage = 0;
        if (remaining > 2.4) currentStage = 1;
        else if (remaining > 1.8) currentStage = 2;
        else if (remaining > 1.2) currentStage = 3;
        else if (remaining > 0.6) currentStage = 4;
        else if (remaining > 0.0) currentStage = 5;
        else currentStage = 6;

        if (currentStage !== s.f1Lights) {
          s.f1Lights = currentStage;
          setF1Lights(currentStage);

          if (currentStage >= 1 && currentStage <= 5) {
            soundEngine.playCountdownBeep(false);
            setCountdownText(`STAGE ${currentStage} / 5 • ENGINES REVVING`);
          } else if (currentStage === 6) {
            soundEngine.playCountdownBeep(true);
            soundEngine.playF1Launch();
            s.raceState = 'RACING';
            s.raceStartTime = performance.now();
            setRaceState('RACING');
            setCountdownText('LIGHTS OUT AND AWAY WE GO! 🏁');
            setTimeout(() => setCountdownText(''), 2400);

            // Initial Launch Roll so car begins moving smoothly
            if (player && player.currentSpeed < 3.0) {
              player.currentSpeed = 3.5;
            }
          }

          s.f1LightMeshes.forEach((pod, idx) => {
            const isRedActive = currentStage >= idx + 1 && currentStage <= 5;
            const isGreenActive = currentStage === 6;

            const redMat = pod.red.material as THREE.MeshStandardMaterial;
            redMat.emissive.setHex(isRedActive ? 0xef4444 : 0x000000);
            redMat.emissiveIntensity = isRedActive ? 3.5 : 0;

            const greenMat = pod.green.material as THREE.MeshStandardMaterial;
            greenMat.emissive.setHex(isGreenActive ? 0x22c55e : 0x000000);
            greenMat.emissiveIntensity = isGreenActive ? 4.0 : 0;
          });
        }
      }

      // -----------------------------------------------------------------------
      // B. VEHICLE TELEMETRY & RACING PHYSICS (ALL 6 CARS)
      // -----------------------------------------------------------------------
      if (s.clutchDip > 0) {
        s.clutchDip = Math.max(0, s.clutchDip - dt);
      }
      if (s.exhaustFlameLife > 0) {
        s.exhaustFlameLife = Math.max(0, s.exhaustFlameLife - dt);
        if (s.exhaustFlameMesh) {
          (s.exhaustFlameMesh.material as THREE.MeshStandardMaterial).opacity = Math.min(1.0, s.exhaustFlameLife * 5.0);
          s.exhaustFlameMesh.scale.setScalar(0.7 + Math.random() * 0.6);
        }
      } else if (s.exhaustFlameMesh) {
        (s.exhaustFlameMesh.material as THREE.MeshStandardMaterial).opacity = 0;
      }

      if (s.raceState === 'RACING') {
        s.raceTime = (performance.now() - s.raceStartTime) / 1000;
        setRaceTime(s.raceTime);

        // Player Driving Controls (Keys + On-screen Pedals)
        if (player && !player.hasFinished) {
          const isThrottling = Boolean(
            keys['w'] ||
            keys['arrowup'] ||
            keys['keyw'] ||
            keys['KeyW'] ||
            keys['ArrowUp'] ||
            keys['gas']
          );
          const isBraking = Boolean(
            keys['s'] ||
            keys['arrowdown'] ||
            keys['keys'] ||
            keys['KeyS'] ||
            keys['ArrowDown'] ||
            keys['brake']
          );
          const isSteerLeft = Boolean(
            keys['a'] ||
            keys['arrowleft'] ||
            keys['keya'] ||
            keys['KeyA'] ||
            keys['ArrowLeft'] ||
            keys['steerleft']
          );
          const isSteerRight = Boolean(
            keys['d'] ||
            keys['arrowright'] ||
            keys['keyd'] ||
            keys['KeyD'] ||
            keys['ArrowRight'] ||
            keys['steerright']
          );

          const speedKmh = player.currentSpeed * 3.6;

          // AUTOMATIC CVT GEARING: ALWAYS RESPONSIVE & PUNCHY
          if (s.gearMode === 'AUTO') {
            let targetGearIdx = 2; // Gear 1 (index 2)
            if (speedKmh >= 80) targetGearIdx = 5;      // Gear 4
            else if (speedKmh >= 48) targetGearIdx = 4; // Gear 3
            else if (speedKmh >= 20) targetGearIdx = 3; // Gear 2
            else targetGearIdx = 2;                     // Gear 1

            if (targetGearIdx !== s.gearIndex) {
              const isUp = targetGearIdx > s.gearIndex;
              s.gearIndex = targetGearIdx;
              s.exhaustFlameLife = 0.22;
              soundEngine.playGearShift(isUp);
              setGear(s.gearNames[targetGearIdx]);
            }
          }

          // Acceleration / Braking (NEVER blocked by clutch)
          const maxGearSpeed = s.gearMaxSpeeds[s.gearIndex];
          const gearTorque = s.gearTorques[s.gearIndex];
          const accelRate = 18.0 * gearTorque;

          if (isThrottling) {
            player.currentSpeed = Math.min(maxGearSpeed, player.currentSpeed + accelRate * dt);
          } else if (isBraking) {
            player.currentSpeed = Math.max(0, player.currentSpeed - 28 * dt);
          } else {
            // Gentle natural roll / drag
            player.currentSpeed = Math.max(0, player.currentSpeed - 2.8 * dt);
          }

          // Steering Lane offset
          if (isSteerLeft) player.laneOffset -= 8.5 * dt;
          if (isSteerRight) player.laneOffset += 8.5 * dt;

          // 1. BOUNDARY CRASH BARRIER COLLISION & PHYSICAL DECELERATION
          const barrierLimit = 4.65;
          if (Math.abs(player.laneOffset) >= barrierLimit) {
            const hitSide = Math.sign(player.laneOffset);
            player.laneOffset = hitSide * (barrierLimit - 0.28);
            // Sudden physical deceleration: 55% speed drop
            player.currentSpeed = Math.max(0, player.currentSpeed * 0.45);

            if (time - s.lastCollisionSound > 320) {
              soundEngine.playCollision();
              s.lastCollisionSound = time;
            }

            s.cameraShake = Math.max(s.cameraShake, 0.78);
            setScreenImpactFlash(true);
            setTimeout(() => setScreenImpactFlash(false), 140);
            emitSparks(player.pos.x, player.pos.y + 0.6, player.pos.z, 24);
          }

          // 2. IN-TRACK OBSTACLE COLLISION (GRANITE BOULDERS & TIRE STACKS)
          for (const obs of s.trackObstacles) {
            const dx = player.pos.x - obs.x;
            const dz = player.pos.z - obs.z;
            const dist2D = Math.hypot(dx, dz);
            const hitThreshold = obs.radius + 1.25;

            if (dist2D < hitThreshold && dist2D > 0.001) {
              // SEVERE DECELERATION OR COMPLETE STOP!
              player.currentSpeed = Math.min(1.2, player.currentSpeed * 0.08);

              const pushMag = hitThreshold - dist2D + 0.45;
              const pushX = (dx / dist2D) * pushMag;
              const pushZ = (dz / dist2D) * pushMag;
              player.pos.x += pushX;
              player.pos.z += pushZ;
              player.laneOffset += pushX * 0.8;
              player.currentDist -= 0.6;

              if (time - s.lastCollisionSound > 350) {
                soundEngine.playCollision();
                s.lastCollisionSound = time;
              }

              s.cameraShake = 0.95;
              setScreenImpactFlash(true);
              setTimeout(() => setScreenImpactFlash(false), 200);
              emitSparks(obs.x, obs.y + 0.7, obs.z, 36);
              break;
            }
          }

          // 3. MUD SECTOR CHECK & MUD ROLLING DRAG
          const normDist = (((player.currentDist % trackLength) + trackLength) % trackLength);
          let inMudSector = false;
          let mudSectorName = '';

          for (const mud of currentTrack.mudSectors) {
            if (normDist >= mud.startDist && normDist <= mud.endDist) {
              inMudSector = true;
              mudSectorName = mud.name;
              break;
            }
          }

          s.inMud = inMudSector;

          if (inMudSector) {
            // Rolling drag: mud cuts speed by -16 m/s^2
            player.currentSpeed = Math.max(0, player.currentSpeed - 16.0 * dt);

            if (player.currentSpeed > 2.0 && time - s.lastMudSplashTime > 190) {
              soundEngine.playMudSplash();
              s.lastMudSplashTime = time;
            }

            if (player.currentSpeed > 2.5) {
              emitMudParticles(player.pos.x, player.pos.y, player.pos.z, player.yaw, 6);
            }

            setSurfaceAlert(`⚠️ WET MUD PIT: ${mudSectorName.toUpperCase()} (HIGH SLIP & SLOSH)`);
          } else {
            setSurfaceAlert('');
          }

          const targetSteerAngle = isSteerLeft ? -0.48 : isSteerRight ? 0.48 : 0;
          player.frontPivots.forEach((p) => {
            p.rotation.y += (targetSteerAngle - p.rotation.y) * 14 * dt;
          });

          // Advance distance along circuit
          player.currentDist += player.currentSpeed * dt;

          // Track 2-Lap Progress for Player
          const playerCompletedLaps = Math.max(0, Math.floor(Math.max(0, player.currentDist) / trackLength));
          const currentLap = Math.min(TOTAL_LAPS, playerCompletedLaps + 1);
          if (currentLap !== player.lap) {
            player.lap = currentLap;
            setLapCount(currentLap);
            if (currentLap === 2) {
              setLapBanner('🔥 FINAL LAP • LAP 2 OF 2! 🔥');
              soundEngine.playSuccess();
              setTimeout(() => setLapBanner(''), 3000);
            }
          }

          // Check if Player completed 2 Full Laps
          if (player.currentDist >= trackLength * TOTAL_LAPS && !player.hasFinished) {
            player.hasFinished = true;
            player.totalTime = s.raceTime;
            player.bestLap = s.raceTime / TOTAL_LAPS;
          }

          // Active Player Brake Light (lights up bright red when braking or off throttle)
          if (player.brakeLightMesh) {
            const isPlayerBraking = isBraking || (player.currentSpeed > 4 && !isThrottling);
            const bMat = player.brakeLightMesh.material as THREE.MeshStandardMaterial;
            if (isPlayerBraking) {
              bMat.color.setHex(0xff1100);
              bMat.emissive.setHex(0xff1100);
              bMat.emissiveIntensity = 5.0;
            } else {
              bMat.color.setHex(0x660000);
              bMat.emissive.setHex(0x660000);
              bMat.emissiveIntensity = 0.8;
            }
          }

          setSpeed(Math.round(speedKmh));
          const targetRpm = Math.min(5200, 1800 + (speedKmh / 140) * 3400);
          setRpm(Math.round(targetRpm));
        }

        // ---------------------------------------------------------------------
        // AI COMPETITORS: DYNAMIC OVERTAKING & OBSTACLE AVOIDANCE
        // (NO PASSING THROUGH! AI CHOOSES ALTERNATIVE PATH AROUND CARS AHEAD)
        // ---------------------------------------------------------------------
        const lookAheadDist = 26; // Forward sensor range in meters

        s.participants.forEach((p) => {
          if (p.isPlayer) return;

          const targetSpeedMs = (p.topSpeedKmh / 3.6) * (0.92 + Math.sin(time * 0.001 + p.id) * 0.08);

          // Sensor check: is there another car directly ahead in our lane corridor?
          let carAheadBlocked = false;
          let desiredOvertakeLane = p.laneOffset;

          // Sensor check 1: Obstacles directly ahead in our lane corridor
          for (const obs of s.trackObstacles) {
            const dx = obs.x - p.pos.x;
            const dz = obs.z - p.pos.z;
            const dist = Math.hypot(dx, dz);
            if (dist > 1.0 && dist < 26.0) {
              if (Math.abs(p.laneOffset - obs.laneOffset) < 2.5) {
                carAheadBlocked = true;
                desiredOvertakeLane = obs.laneOffset >= 0 ? Math.max(-4.2, obs.laneOffset - 3.4) : Math.min(4.2, obs.laneOffset + 3.4);
                break;
              }
            }
          }

          // Sensor check 2: Competitors ahead in our lane corridor
          for (const other of s.participants) {
            if (other.id === p.id) continue;

            const distDiff = other.currentDist - p.currentDist;
            const lateralDiff = Math.abs(other.laneOffset - p.laneOffset);

            if (distDiff > 0.8 && distDiff < lookAheadDist && lateralDiff < 2.2) {
              carAheadBlocked = true;

              if (other.laneOffset <= 0) {
                desiredOvertakeLane = Math.min(4.4, other.laneOffset + 3.2);
              } else {
                desiredOvertakeLane = Math.max(-4.4, other.laneOffset - 3.2);
              }

              if (distDiff < 6.0 && lateralDiff < 1.6) {
                p.currentSpeed = Math.min(p.currentSpeed, Math.max(0, other.currentSpeed - 1.2));
              }
              break;
            }
          }

          if (carAheadBlocked) {
            // Steer into alternative path aggressively to execute clean pass
            p.laneOffset += (desiredOvertakeLane - p.laneOffset) * Math.min(1.0, 5.0 * dt);
          } else {
            // Normal acceleration and natural racing line
            if (p.currentSpeed < targetSpeedMs) {
              p.currentSpeed += 12.0 * p.accelRating * dt;
            }
            const baseLane = (p.id % 2 === 1 ? -2.4 : 2.4) + Math.sin(time * 0.0012 + p.id) * 0.5;
            p.laneOffset += (baseLane - p.laneOffset) * Math.min(1.0, 2.0 * dt);
          }

          // AI collision with obstacles
          for (const obs of s.trackObstacles) {
            const dist = Math.hypot(p.pos.x - obs.x, p.pos.z - obs.z);
            if (dist < obs.radius + 1.25) {
              p.currentSpeed = Math.min(2.0, p.currentSpeed * 0.2);
              p.laneOffset += (p.pos.x > obs.x ? 0.8 : -0.8);
              p.isBraking = true;
            }
          }
          if (Math.abs(p.laneOffset) >= 4.65) {
            p.laneOffset = Math.sign(p.laneOffset) * 4.4;
            p.currentSpeed *= 0.5;
            p.isBraking = true;
          }

          // Active AI Brake Lights (lights up red on braking)
          if (p.brakeLightMesh) {
            const bMat = p.brakeLightMesh.material as THREE.MeshStandardMaterial;
            if (p.isBraking) {
              bMat.color.setHex(0xff1100);
              bMat.emissive.setHex(0xff1100);
              bMat.emissiveIntensity = 4.5;
            } else {
              bMat.color.setHex(0x550000);
              bMat.emissive.setHex(0x550000);
              bMat.emissiveIntensity = 0.8;
            }
          }

          p.currentDist += p.currentSpeed * dt;

          // Track 2 Laps for AI Competitors
          const aiCompletedLaps = Math.max(0, Math.floor(Math.max(0, p.currentDist) / trackLength));
          p.lap = Math.min(TOTAL_LAPS, aiCompletedLaps + 1);

          if (p.currentDist >= trackLength * TOTAL_LAPS && !p.hasFinished) {
            p.hasFinished = true;
            p.totalTime = s.raceTime;
            p.bestLap = s.raceTime / TOTAL_LAPS;
          }
        });

        // ---------------------------------------------------------------------
        // SOLID CAR-TO-CAR BUMPER COLLISION PHYSICS (NO GHOSTING!)
        // ---------------------------------------------------------------------
        for (let i = 0; i < s.participants.length; i++) {
          for (let j = i + 1; j < s.participants.length; j++) {
            const a = s.participants[i];
            const b = s.participants[j];

            const dx = a.pos.x - b.pos.x;
            const dz = a.pos.z - b.pos.z;
            const dist3D = Math.hypot(dx, dz);
            const minSeparation = 2.4; // Solid collision hull radius

            if (dist3D < minSeparation && dist3D > 0.001) {
              const overlap = (minSeparation - dist3D) * 0.5;
              const nx = dx / dist3D;
              const nz = dz / dist3D;

              // Physically separate both vehicles apart
              a.laneOffset += nx * overlap * 0.8;
              b.laneOffset -= nx * overlap * 0.8;
              a.currentDist += nz * overlap * 0.8;
              b.currentDist -= nz * overlap * 0.8;

              // Elastic impulse & sound
              if (time - s.lastCollisionSound > 500) {
                soundEngine.playCollision();
                s.lastCollisionSound = time;
              }

              const avgSpeed = (a.currentSpeed + b.currentSpeed) * 0.5;
              a.currentSpeed = Math.max(0, avgSpeed - 1.2);
              b.currentSpeed = Math.max(0, avgSpeed + 1.2);
            }
          }
        }

        // ---------------------------------------------------------------------
        // C. FINISH LINE DECLARATION: FIRST PERSON CROSSES 2-LAP FINISH LINE!
        // ---------------------------------------------------------------------
        const someoneFinishedTwoLaps = s.participants.some((p) => p.hasFinished);
        if (someoneFinishedTwoLaps && s.raceState === 'RACING') {
          s.raceState = 'FINISHING';
          s.finishTimer = 3.5; // 3.5s finish indicator celebration
          setRaceState('FINISHING');
          soundEngine.playCheckeredFinish();
        }

        const liveRanked = [...s.participants].sort((a, b) => b.currentDist - a.currentDist);
        const pIndex = liveRanked.findIndex((p) => p.isPlayer);
        if (pIndex !== -1) setPlayerRank(pIndex + 1);
      }

      // -----------------------------------------------------------------------
      // D. FINISHING SEQUENCE: INDICATORS LIGHT UP AS THEY DO AT START OF RACE!
      // -----------------------------------------------------------------------
      if (s.raceState === 'FINISHING') {
        s.finishTimer -= dt;

        // User can no longer control the car; buggy safely coasts and auto-brakes
        if (player) {
          player.currentSpeed = Math.max(0, player.currentSpeed - 14.0 * dt);
          player.currentDist += player.currentSpeed * dt;
          setSpeed(Math.round(player.currentSpeed * 3.6));
        }

        // AI competitors also cruise to halt
        s.participants.forEach((p) => {
          if (!p.isPlayer) {
            p.currentSpeed = Math.max(0, p.currentSpeed - 10.0 * dt);
            p.currentDist += p.currentSpeed * dt;
          }
        });

        // INDICATORS LIGHT UP ON GANTRY AS THEY DO DURING START OF RACE!
        s.f1LightMeshes.forEach((pod, idx) => {
          const pulse = Math.sin(time * 0.015 + idx * 0.8) > 0;
          const redMat = pod.red.material as THREE.MeshStandardMaterial;
          redMat.emissive.setHex(pulse ? 0xef4444 : 0x22c55e);
          redMat.emissiveIntensity = 4.5;

          const greenMat = pod.green.material as THREE.MeshStandardMaterial;
          greenMat.emissive.setHex(pulse ? 0x22c55e : 0xef4444);
          greenMat.emissiveIntensity = 4.5;
        });

        if (s.finishTimer <= 0) {
          s.raceState = 'FINISHED';
          setRaceState('FINISHED');

          const sorted = [...s.participants].sort((a, b) => b.currentDist - a.currentDist);
          const leaderTime = sorted[0].totalTime || s.raceTime;

          const results = sorted.map((p, idx) => {
            const finishTime = p.totalTime > 0 ? p.totalTime : leaderTime + idx * 1.45;
            const gap = idx === 0 ? 'WINNER' : `+${(finishTime - leaderTime).toFixed(2)}s`;
            return {
              rank: idx + 1,
              name: p.name,
              numberTag: p.numberTag,
              isPlayer: p.isPlayer,
              totalTime: finishTime,
              bestLap: finishTime / TOTAL_LAPS,
              gap
            };
          });

          setFinalResults(results);
        }
      }

      const liveRanked = [...s.participants].sort((a, b) => b.currentDist - a.currentDist);
      const pIndex = liveRanked.findIndex((p) => p.isPlayer);
      if (pIndex !== -1) setPlayerRank(pIndex + 1);

      setParticipantsTelemetry(
        liveRanked.map((p, i) => ({
          id: p.id,
          name: p.name,
          numberTag: p.numberTag,
          isPlayer: p.isPlayer,
          rank: i + 1,
          dist: p.currentDist,
          speedKmh: Math.round(p.currentSpeed * 3.6),
          x: p.pos.x,
          z: p.pos.z,
          colorHex: p.colorHex
        }))
      );

      // -----------------------------------------------------------------------
      // D. 3D POSITIONING & STRICT GROUND ZERO ALIGNMENT (NO FLYING CARS!)
      // -----------------------------------------------------------------------
      s.participants.forEach((p) => {
        if (!p.meshGroup) return;

        p.meshGroup.visible = true;

        let carX = 0;
        let carZ = 0;
        let yawAngle = 0;

        if (p.currentDist < 0) {
          carX = p.laneOffset;
          carZ = p.currentDist;
          yawAngle = 0;
        } else {
          const u = (p.currentDist % trackLength) / trackLength;
          const pt = trackSpline.getPointAt(u);
          const tangent = trackSpline.getTangentAt(u);
          const normal = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();

          carX = pt.x + normal.x * p.laneOffset;
          carZ = pt.z + normal.z * p.laneOffset;
          yawAngle = Math.atan2(tangent.x, tangent.z);
        }

        const groundY = getTerrainHeight(carX, carZ) + 0.18;

        p.pos.set(carX, groundY, carZ);
        p.yaw = yawAngle;

        p.meshGroup.position.set(carX, groundY, carZ);
        p.meshGroup.rotation.set(0, yawAngle, 0);

        const wheelRotSpeed = p.currentSpeed * dt * 2.2;
        p.wheels.forEach((w) => {
          w.rotation.x += wheelRotSpeed;
        });

        if (p.currentSpeed > 3 && s.dustPositions) {
          const dBase = (dustIdx % pCount) * 3;
          s.dustPositions[dBase] = carX + (Math.random() - 0.5) * 1.4;
          s.dustPositions[dBase + 1] = groundY + 0.3 + Math.random() * 0.8;
          s.dustPositions[dBase + 2] = carZ - 2.2 + (Math.random() - 0.5) * 1.4;
          dustIdx++;
          if (s.dustParticles) {
            s.dustParticles.geometry.attributes.position.needsUpdate = true;
          }
        }
      });

      // -----------------------------------------------------------------------
      // E. CAMERA DIRECTOR & SHOWCASE TURNTABLE
      // -----------------------------------------------------------------------
      if (s.raceState === 'SHOWCASE') {
        s.showcaseAngle += 0.45 * dt;
        const camDist = 10.5;
        camera.fov = 50;
        camera.updateProjectionMatrix();

        const playerX = player ? player.laneOffset : -2.6;
        const playerZ = player ? player.gridDistance : -26;

        camera.position.set(
          playerX + Math.sin(s.showcaseAngle * 0.5) * camDist,
          3.2,
          playerZ + Math.cos(s.showcaseAngle * 0.5) * camDist
        );
        camera.lookAt(new THREE.Vector3(playerX, 1.2, playerZ));
      } else if (player) {
        // Fox Float Long-Travel Suspension Weight Transfer (Chassis Roll & Pitch)
        if (player.chassisGroup) {
          const isThrottling = Boolean(
            keys['w'] || keys['arrowup'] || keys['keyw'] || keys['KeyW'] || keys['ArrowUp'] || keys['gas']
          );
          const isBraking = Boolean(
            keys['s'] || keys['arrowdown'] || keys['keys'] || keys['KeyS'] || keys['ArrowDown'] || keys['brake']
          );
          const isSteerLeft = Boolean(
            keys['a'] || keys['arrowleft'] || keys['keya'] || keys['KeyA'] || keys['ArrowLeft'] || keys['steerleft']
          );
          const isSteerRight = Boolean(
            keys['d'] || keys['arrowright'] || keys['keyd'] || keys['KeyD'] || keys['ArrowRight'] || keys['steerright']
          );

          const steerInput = isSteerLeft ? -1 : isSteerRight ? 1 : 0;
          const targetRoll = -steerInput * Math.min(0.14, (player.currentSpeed / 30) * 0.12);
          s.chassisRoll += (targetRoll - s.chassisRoll) * Math.min(1.0, 10 * dt);

          const targetPitch = isBraking ? -0.10 : isThrottling ? 0.07 : 0.0;
          s.chassisPitch += (targetPitch - s.chassisPitch) * Math.min(1.0, 8 * dt);

          player.chassisGroup.rotation.z = s.chassisRoll;
          player.chassisGroup.rotation.x = s.chassisPitch;
        }

        // Camera Shake & Washboard Terrain Micro-Vibration
        if (s.cameraShake > 0) {
          s.cameraShake = Math.max(0, s.cameraShake - 2.8 * dt);
        }

        const pt = player.pos;
        const yaw = player.yaw;

        // Dynamic Speed FOV Expansion (Asphalt / GTA rush: 58 deg -> 76 deg)
        const targetFov = 58 + Math.min(18, (player.currentSpeed / 36) * 16);
        camera.fov += (targetFov - camera.fov) * Math.min(1.0, 6 * dt);
        camera.updateProjectionMatrix();

        const camOffsetDist = s.cameraMode === 'CHASE_FAR' ? 12 : 7.5;
        const camHeight = s.cameraMode === 'CHASE_FAR' ? 4.8 : 3.0;

        const targetCamX = pt.x - Math.sin(yaw) * camOffsetDist;
        const targetCamZ = pt.z - Math.cos(yaw) * camOffsetDist;
        const targetCamY = pt.y + camHeight;

        const washboardShake = (player.currentSpeed / 35) * (s.inMud ? 0.09 : 0.038);
        const currentShake = s.cameraShake * 0.72 + washboardShake;
        const shakeX = (Math.random() - 0.5) * currentShake;
        const shakeY = (Math.random() - 0.5) * currentShake;
        const shakeZ = (Math.random() - 0.5) * currentShake;

        camera.position.x += (targetCamX + shakeX - camera.position.x) * 11 * dt;
        camera.position.y += (targetCamY + shakeY - camera.position.y) * 11 * dt;
        camera.position.z += (targetCamZ + shakeZ - camera.position.z) * 11 * dt;

        camera.lookAt(new THREE.Vector3(pt.x + shakeX * 0.4, pt.y + 1.2 + shakeY * 0.4, pt.z + shakeZ * 0.4));
      }

      // Update Mud Particles Physics
      if (s.mudPositions && s.mudVelocities && s.mudParticles) {
        let mudNeedsUpdate = false;
        for (let i = 0; i < 300; i++) {
          const idx = i * 3;
          if (s.mudPositions[idx + 1] > -40) {
            s.mudPositions[idx] += s.mudVelocities[idx] * dt;
            s.mudPositions[idx + 1] += s.mudVelocities[idx + 1] * dt;
            s.mudPositions[idx + 2] += s.mudVelocities[idx + 2] * dt;
            s.mudVelocities[idx + 1] -= 22 * dt;
            if (s.mudPositions[idx + 1] < 0) {
              s.mudPositions[idx + 1] = -50;
            }
            mudNeedsUpdate = true;
          }
        }
        if (mudNeedsUpdate) {
          s.mudParticles.geometry.attributes.position.needsUpdate = true;
        }
      }

      // Update Spark Particles Physics
      if (s.sparkPositions && s.sparkVelocities && s.sparkParticles) {
        let sparkNeedsUpdate = false;
        for (let i = 0; i < 150; i++) {
          const idx = i * 3;
          if (s.sparkPositions[idx + 1] > -40) {
            s.sparkPositions[idx] += s.sparkVelocities[idx] * dt;
            s.sparkPositions[idx + 1] += s.sparkVelocities[idx + 1] * dt;
            s.sparkPositions[idx + 2] += s.sparkVelocities[idx + 2] * dt;
            s.sparkVelocities[idx + 1] -= 28 * dt;
            if (s.sparkPositions[idx + 1] < 0) {
              s.sparkPositions[idx + 1] = -50;
            }
            sparkNeedsUpdate = true;
          }
        }
        if (sparkNeedsUpdate) {
          s.sparkParticles.geometry.attributes.position.needsUpdate = true;
        }
      }

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      scene.clear();
    };
  }, [trackIndex]);

  return (
    <div
      tabIndex={0}
      className="relative w-full h-full flex flex-col bg-[#0c0d12] rounded-xl overflow-hidden font-mono select-none text-white outline-none focus:ring-1 focus:ring-amber-500/40"
    >
      {/* 1. TOP HEADER STRIP */}
      <div className="flex items-center justify-between px-5 py-3 bg-[#11131b] border-b border-amber-500/30">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/40">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-anton text-base sm:text-lg text-white tracking-wider">
                PHOENIX VELOCIS - BAJA SAEINDIA 2027 SIMULATOR
              </span>
            </div>
            <p className="text-[11px] text-white/60 font-sans">
              Mepco Schlenk Engineering College (Autonomous), Sivakasi • 6-Car Competition Grid
            </p>
          </div>
        </div>

        {/* Right Tools: Switch Map & Sound */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSwitchRandomMap}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10 text-xs font-bold transition-all cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5 text-amber-400" />
            <span>SWITCH TRACK</span>
          </button>

          <button
            type="button"
            onClick={() => {
              const nextMuted = soundEngine.toggleMute();
              setIsMuted(nextMuted);
            }}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10 text-xs transition-colors cursor-pointer"
            aria-label="Toggle audio"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
          </button>
        </div>
      </div>

      {/* 2. 3D VIEWPORT CONTAINER */}
      <div className="relative flex-1 w-full min-h-[480px] bg-black overflow-hidden">
        {/* 3D WebGL Canvas */}
        <div ref={mountRef} className="absolute inset-0 w-full h-full" />

        {/* IMPACT SCREEN FLASH */}
        {screenImpactFlash && (
          <div className="absolute inset-0 bg-red-600/25 z-40 pointer-events-none transition-opacity duration-150" />
        )}

        {/* WET MUD PIT ALERT BANNER */}
        {surfaceAlert && (
          <div className="absolute top-20 left-1/2 -translate-x-1/2 z-30 px-5 py-2 rounded-full bg-amber-950/90 border border-amber-500/80 backdrop-blur-md flex items-center gap-2.5 shadow-[0_0_25px_rgba(245,158,11,0.5)] animate-pulse text-amber-300 font-bold text-xs uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4 text-amber-400 animate-bounce" />
            <span>{surfaceAlert}</span>
          </div>
        )}

        {/* =================================================================== */}
        {/* F1 STARTING & FINISH INDICATORS HUD CLUSTER */}
        {/* =================================================================== */}
        {(raceState === 'COUNTDOWN' || raceState === 'FINISHING') && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 p-3 rounded-2xl bg-black/90 border-2 border-amber-500 shadow-[0_0_50px_rgba(245,158,11,0.6)] backdrop-blur-md animate-bounce-short">
            <span className="text-[11px] font-bold text-amber-400 tracking-widest uppercase">
              {raceState === 'FINISHING' ? '🏁 2 LAPS FINISH • RACE CLASSIFICATION 🏁' : 'FIA / SAE F1 STARTING LIGHTS'}
            </span>
            <div className="flex items-center gap-3 bg-black/90 px-4 py-2 rounded-xl border border-white/20">
              {[1, 2, 3, 4, 5].map((idx) => {
                const isFinishing = raceState === 'FINISHING';
                const isRed = isFinishing || (f1Lights >= idx && f1Lights <= 5);
                const isGreen = isFinishing || f1Lights === 6;
                return (
                  <div
                    key={idx}
                    className={`w-6 h-6 rounded-full border-2 transition-all duration-150 ${
                      isFinishing
                        ? 'bg-amber-400 border-amber-200 shadow-[0_0_20px_#f59e0b] animate-pulse'
                        : isGreen
                        ? 'bg-emerald-500 border-emerald-300 shadow-[0_0_20px_#10b981]'
                        : isRed
                        ? 'bg-red-600 border-red-300 shadow-[0_0_20px_#ef4444]'
                        : 'bg-zinc-900 border-zinc-700'
                    }`}
                  />
                );
              })}
            </div>
            {raceState === 'FINISHING' ? (
              <span className="text-xs font-black tracking-widest text-emerald-400 uppercase animate-pulse">
                WINNER CROSSED THE LINE • 2 LAPS COMPLETED
              </span>
            ) : countdownText ? (
              <span className="text-xs font-black tracking-widest text-amber-400 uppercase animate-pulse">
                {countdownText}
              </span>
            ) : null}
          </div>
        )}

        {/* =================================================================== */}
        {/* FINAL LAP NOTIFICATION BANNER */}
        {/* =================================================================== */}
        {lapBanner && (
          <div className="absolute top-24 left-1/2 -translate-x-1/2 z-30 px-6 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-black font-anton text-lg tracking-wider border-2 border-white shadow-[0_0_40px_rgba(245,158,11,0.8)] animate-bounce-short">
            {lapBanner}
          </div>
        )}

        {/* =================================================================== */}
        {/* TOP-LEFT TELEMETRY CLUSTER & SPEEDOMETER */}
        {/* =================================================================== */}
        <div className="absolute top-4 left-4 z-20 flex flex-col gap-2 p-3.5 rounded-xl bg-black/80 border border-amber-500/30 backdrop-blur-md shadow-xl text-xs w-64">
          <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
            <span className="font-bold text-[10px] text-amber-400 uppercase tracking-widest">
              {currentTrack.name}
            </span>
            <span className="text-[10px] text-emerald-400 font-bold">● LIVE 915 MHz</span>
          </div>

          <div className="flex items-baseline justify-between pt-1">
            <div className="flex items-baseline gap-1">
              <span className="font-anton text-4xl text-white tracking-wider">{speed}</span>
              <span className="text-[11px] text-white/50 font-bold">KM/H</span>
            </div>

            <div className="flex flex-col items-end">
              <button
                type="button"
                onClick={toggleGearMode}
                className={`text-[9px] px-1.5 py-0.5 rounded border font-bold cursor-pointer transition-colors ${
                  gearMode === 'AUTO'
                    ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                    : 'bg-sky-500/20 border-sky-500/50 text-sky-300'
                }`}
              >
                {gearMode === 'AUTO' ? 'AUTO SHIFT' : 'MANUAL SHIFT'}
              </button>
              <span className="font-anton text-xl text-amber-400">GEAR {gear}</span>
            </div>
          </div>

          {/* RPM Bar */}
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] text-white/60">
              <span>RPM TACHOMETER</span>
              <span className="font-mono text-amber-400">{rpm} RPM</span>
            </div>
            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden flex">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 via-amber-500 to-red-500 transition-all duration-75"
                style={{ width: `${Math.min(100, (rpm / 5500) * 100)}%` }}
              />
            </div>
          </div>

          <div className="text-[10px] text-white/50 pt-1 border-t border-white/10 flex justify-between">
            <span className={surfaceAlert ? 'text-amber-400 font-bold animate-pulse' : ''}>
              {surfaceAlert ? surfaceAlert : `SURFACE: ${currentTrack.surfaceType}`}
            </span>
            <span>10HP BRIGGS</span>
          </div>
        </div>

        {/* =================================================================== */}
        {/* TOP-RIGHT CORNER RADAR MINI-MAP & RACE POSITION */}
        {/* =================================================================== */}
        <div className="absolute top-4 right-4 z-20 flex flex-col items-end gap-2">
          {/* Position Tag & Lap */}
          <div className="flex items-center gap-2 p-2 rounded-xl bg-black/85 border border-white/20 backdrop-blur-md">
            <div className="flex items-baseline gap-1 px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-300">
              <span className="text-[10px] text-amber-400/80 font-bold">POS</span>
              <span className="font-anton text-xl font-bold">P{playerRank}</span>
              <span className="text-[10px] text-white/60">/ 6</span>
            </div>
            <div className="flex items-baseline gap-1 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white">
              <span className="text-[10px] text-white/50">LAP</span>
              <span className="font-anton text-lg font-bold">{lapCount}</span>
              <span className="text-[10px] text-white/40">/ 2</span>
            </div>
            {raceState === 'RACING' && (
              <div className="px-2 py-1 text-xs font-mono text-sky-400 bg-sky-500/10 border border-sky-500/30 rounded-lg">
                ⏱️ {raceTime.toFixed(1)}s
              </div>
            )}
          </div>

          {/* Radar Mini-Map */}
          <div className="relative w-44 h-44 rounded-2xl bg-black/90 border border-amber-500/40 p-2 shadow-2xl backdrop-blur-md">
            <svg viewBox="-180 -180 360 360" className="w-full h-full">
              <polygon
                points={currentTrack.waypoints.map(([wx, , wz]) => `${wx},${wz}`).join(' ')}
                fill="none"
                stroke="#1e293b"
                strokeWidth="28"
                strokeLinejoin="round"
              />
              <polygon
                points={currentTrack.waypoints.map(([wx, , wz]) => `${wx},${wz}`).join(' ')}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="6"
                strokeLinejoin="round"
                className="opacity-80"
              />

              <circle cx="0" cy="0" r="7" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />

              {participantsTelemetry.map((p) => (
                <circle
                  key={p.id}
                  cx={p.x}
                  cy={p.z}
                  r={p.isPlayer ? 8 : 5}
                  fill={p.colorHex}
                  stroke="#ffffff"
                  strokeWidth={p.isPlayer ? 2.5 : 1}
                />
              ))}
            </svg>

            <div className="absolute bottom-1.5 left-2 right-2 flex justify-between text-[9px] text-white/60">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-400" /> YOU
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-cyan-400" /> AI RIVALS
              </span>
            </div>
          </div>
        </div>

        {/* =================================================================== */}
        {/* SHOWCASE OVERLAY: LAUNCH BUTTON */}
        {/* =================================================================== */}
        {raceState === 'SHOWCASE' && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center p-4 bg-black/30 backdrop-blur-[1px]">
            <div className="flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={handleStartRace}
                className="group relative flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black font-anton text-2xl tracking-wider shadow-[0_0_40px_rgba(245,158,11,0.6)] hover:shadow-[0_0_60px_rgba(245,158,11,0.9)] hover:scale-105 active:scale-95 transition-all cursor-pointer border-2 border-white/40"
              >
                <Play className="w-7 h-7 fill-black" />
                <span>LAUNCH BAJA RALLY SIMULATOR</span>
              </button>
              <p className="text-xs text-white/80 font-sans text-center max-w-md bg-black/75 px-4 py-2 rounded-xl border border-white/10">
                Compete against 5 AI competitors across realistic rally circuits with automatic sequential CVT shifting and F1 starting lights.
              </p>
            </div>
          </div>
        )}

        {/* =================================================================== */}
        {/* ON-SCREEN INTERACTIVE DRIVING PEDALS (FOR MOUSE & TOUCH) */}
        {/* =================================================================== */}
        {raceState === 'RACING' && (
          <div className="absolute bottom-14 left-4 right-4 z-30 flex items-center justify-between pointer-events-auto">
            {/* Steering Left/Right Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onMouseDown={() => { keysRef.current['a'] = true; keysRef.current['steerleft'] = true; }}
                onMouseUp={() => { keysRef.current['a'] = false; keysRef.current['steerleft'] = false; }}
                onMouseLeave={() => { keysRef.current['a'] = false; keysRef.current['steerleft'] = false; }}
                onTouchStart={(e) => { e.preventDefault(); keysRef.current['a'] = true; keysRef.current['steerleft'] = true; }}
                onTouchEnd={(e) => { e.preventDefault(); keysRef.current['a'] = false; keysRef.current['steerleft'] = false; }}
                className="w-12 h-12 rounded-xl bg-white/10 hover:bg-white/20 active:bg-amber-500 active:text-black border border-white/20 flex items-center justify-center font-bold text-lg cursor-pointer transition-all shadow-lg backdrop-blur-md"
              >
                ◀
              </button>
              <button
                type="button"
                onMouseDown={() => { keysRef.current['d'] = true; keysRef.current['steerright'] = true; }}
                onMouseUp={() => { keysRef.current['d'] = false; keysRef.current['steerright'] = false; }}
                onMouseLeave={() => { keysRef.current['d'] = false; keysRef.current['steerright'] = false; }}
                onTouchStart={(e) => { e.preventDefault(); keysRef.current['d'] = true; keysRef.current['steerright'] = true; }}
                onTouchEnd={(e) => { e.preventDefault(); keysRef.current['d'] = false; keysRef.current['steerright'] = false; }}
                className="w-12 h-12 rounded-xl bg-white/10 hover:bg-white/20 active:bg-amber-500 active:text-black border border-white/20 flex items-center justify-center font-bold text-lg cursor-pointer transition-all shadow-lg backdrop-blur-md"
              >
                ▶
              </button>
            </div>

            {/* Pedals: Brake & Throttle */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onMouseDown={() => { keysRef.current['s'] = true; keysRef.current['brake'] = true; }}
                onMouseUp={() => { keysRef.current['s'] = false; keysRef.current['brake'] = false; }}
                onMouseLeave={() => { keysRef.current['s'] = false; keysRef.current['brake'] = false; }}
                onTouchStart={(e) => { e.preventDefault(); keysRef.current['s'] = true; keysRef.current['brake'] = true; }}
                onTouchEnd={(e) => { e.preventDefault(); keysRef.current['s'] = false; keysRef.current['brake'] = false; }}
                className="px-4 h-12 rounded-xl bg-red-600/30 hover:bg-red-600/50 active:bg-red-600 text-red-200 border border-red-500/50 flex items-center gap-1.5 font-bold text-xs cursor-pointer transition-all shadow-lg backdrop-blur-md"
              >
                BRAKE (S)
              </button>
              <button
                type="button"
                onMouseDown={() => { keysRef.current['w'] = true; keysRef.current['gas'] = true; }}
                onMouseUp={() => { keysRef.current['w'] = false; keysRef.current['gas'] = false; }}
                onMouseLeave={() => { keysRef.current['w'] = false; keysRef.current['gas'] = false; }}
                onTouchStart={(e) => { e.preventDefault(); keysRef.current['w'] = true; keysRef.current['gas'] = true; }}
                onTouchEnd={(e) => { e.preventDefault(); keysRef.current['w'] = false; keysRef.current['gas'] = false; }}
                className="px-6 h-12 rounded-xl bg-emerald-600/40 hover:bg-emerald-600/60 active:bg-emerald-500 text-emerald-200 border-2 border-emerald-400 flex items-center gap-1.5 font-anton text-base tracking-wider cursor-pointer transition-all shadow-[0_0_25px_rgba(16,185,129,0.4)] backdrop-blur-md"
              >
                GAS (W)
              </button>
            </div>
          </div>
        )}

        {/* =================================================================== */}
        {/* RACE FINISH CLASSIFICATION & PODIUM OVERLAY */}
        {/* =================================================================== */}
        {raceState === 'FINISHED' && finalResults && (
          <div className="absolute inset-0 z-40 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
            <div className="w-full max-w-lg bg-[#0e111a] border-2 border-amber-500 rounded-2xl p-5 shadow-[0_0_60px_rgba(245,158,11,0.5)] flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/40">
                    <Trophy className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="font-anton text-xl text-white tracking-wider">
                      🏁 RACE CLASSIFICATION & PODIUM
                    </span>
                    <p className="text-[11px] text-white/60 font-sans">
                      Official Finish Results • {currentTrack.name} Time Trial
                    </p>
                  </div>
                </div>
              </div>

              {/* Leaderboard Table */}
              <div className="space-y-1.5">
                {finalResults.map((res) => (
                  <div
                    key={res.rank}
                    className={`flex items-center justify-between px-3.5 py-2 rounded-xl border text-xs font-bold transition-all ${
                      res.isPlayer
                        ? 'bg-amber-500/20 border-amber-500 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.2)]'
                        : 'bg-white/5 border-white/10 text-white/80'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-anton text-base w-6 text-center">
                        {res.rank === 1 ? '🥇' : res.rank === 2 ? '🥈' : res.rank === 3 ? '🥉' : `P${res.rank}`}
                      </span>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span>{res.name}</span>
                          <span className="text-[10px] px-1 rounded bg-black/40 text-white/50">{res.numberTag}</span>
                        </div>
                        <span className="text-[10px] text-white/50 font-sans">Best Lap: {res.bestLap.toFixed(2)}s</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="font-mono text-sm text-white">{res.totalTime.toFixed(2)}s</div>
                      <div className="text-[10px] text-amber-400 font-mono">{res.gap}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={handleStartRace}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-anton text-base tracking-wider transition-all cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>RACE AGAIN (2 LAPS)</span>
                </button>
                <button
                  type="button"
                  onClick={resetToGrid}
                  className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-anton text-sm tracking-wider transition-all cursor-pointer"
                >
                  TURNTABLE
                </button>
                <button
                  type="button"
                  onClick={handleSwitchRandomMap}
                  className="px-4 py-3 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border border-sky-500/40 font-anton text-sm tracking-wider transition-all cursor-pointer"
                >
                  NEXT MAP
                </button>
              </div>
            </div>
          </div>
        )}

        {/* =================================================================== */}
        {/* BOTTOM CONTROLS HINT BAR */}
        {/* =================================================================== */}
        <div className="absolute bottom-3 left-4 right-4 z-20 flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/80 border border-white/10 backdrop-blur-md text-[11px] text-white/70">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/20 text-amber-400 font-bold">W / S</kbd> Throttle / Brakes
            </span>
            <span>
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/20 text-amber-400 font-bold">A / D</kbd> Steer
            </span>
            <span>
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/20 text-amber-400 font-bold">Automatic CVT Gears</kbd> (or E/Q Manual)
            </span>
            <span>
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/20 text-amber-400 font-bold">SPACE</kbd> Handbrake
            </span>
            <span>
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/20 text-amber-400 font-bold">C</kbd> Camera
            </span>
          </div>

          <div className="text-[10px] text-amber-400 font-bold tracking-wider">
            SAEINDIA BAJA 2027
          </div>
        </div>
      </div>

      {/* 3. FOOTER STRIP */}
      <div className="flex items-center justify-between px-5 py-2.5 bg-[#0f1118] border-t border-white/10 text-[11px] text-white/50">
        <div>Presented by Phoenix Velocis - Mepco Schlenk Engineering College (Autonomous), Sivakasi</div>
        <div className="text-[10px] text-white/40 font-mono">[Illustrative procedural layouts - Actual design may vary]</div>
      </div>
    </div>
  );
};
