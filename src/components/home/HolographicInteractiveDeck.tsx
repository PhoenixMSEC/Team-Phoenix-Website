import React, { useState, useEffect, useRef, useMemo } from 'react';
import * as THREE from 'three';
import { 
  ArrowUpRight, 
  Sparkles, 
  Plane, 
  Car, 
  Rotate3d, 
  Maximize2,
  Minimize2,
  Crosshair,
  Building2,
  Radio,
  X,
  Calendar,
  Users,
  Award,
  ChevronRight
} from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

interface HolographicInteractiveDeckProps {
  onNavigate: (path: string) => void;
}

type ViewMode = 'institution' | 'velocis' | 'aeris' | 'ignis';
type DivisionId = 'velocis' | 'aeris' | 'ignis';

export const HolographicInteractiveDeck: React.FC<HolographicInteractiveDeckProps> = ({ onNavigate }) => {
  // Primary state: Club & Institution established primarily; switches when user clicks a division
  const [selectedView, setSelectedView] = useState<ViewMode>('institution');
  const [isExploded, setIsExploded] = useState<boolean>(false);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [selectedHotspotId, setSelectedHotspotId] = useState<number | null>(null);

  const activeDivision: DivisionId = selectedView === 'institution' ? 'velocis' : selectedView;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Drag interaction refs
  const isDraggingRef = useRef(false);
  const previousMousePositionRef = useRef({ x: 0, y: 0 });
  const rotationTargetRef = useRef({ x: 0.15, y: 0.45 });
  const currentRotationRef = useRef({ x: 0.15, y: 0.45 });
  const explodeProgressRef = useRef(0);

  // Generalized division data: Short, high-level engineering references without microscopic specs
  const divisionData = useMemo(() => {
    return {
      velocis: {
        id: 'velocis' as DivisionId,
        kicker: 'DIVISION 01',
        title: 'PHOENIX VELOCIS.',
        subtitle: 'All-Terrain Vehicle Engineering & Off-Road Dynamics',
        color: '#f59e0b',
        hexColor: 0xf59e0b,
        accentBg: 'bg-amber-500/15',
        borderColor: 'border-amber-500/40',
        textGlow: 'text-amber-400',
        shortDescription: 'Phoenix Velocis designs and fabricates single-seat all-terrain vehicles for national endurance competitions. The team focuses on off-road vehicle dynamics, custom suspension kinematics, automatic transmission systems, and driver safety.',
        focusPills: [
          'All-Terrain Vehicle Dynamics',
          'Independent Suspension',
          'Automatic CVT Powertrain',
          'Driver Safety Cell'
        ],
        hotspots: [
          { 
            id: 1, 
            label: '01 ROLL CAGE', 
            title: '01 · ROLL CAGE SAFETY CELL & NERF BARS',
            desc: 'Continuous tubular roll cage with overhead halo, diagonal rear bracing, side nerf bars, and aerodynamic body panels engineered for cockpit structural integrity.'
          },
          { 
            id: 2, 
            label: '02 SUSPENSION', 
            title: '02 · DOUBLE-WISHBONE SUSPENSION & COILOVERS',
            desc: 'Independent front double-wishbone A-arms, steering rack with tie-rods, and long-travel coilover dampers equipped with piggyback reservoirs for extreme off-road terrain.'
          },
          { 
            id: 3, 
            label: '03 POWERTRAIN', 
            title: '03 · BRIGGS ENGINE, CVT & DISC BRAKES',
            desc: 'Single-cylinder off-road engine with cooling fins, continuously variable transmission (CVT), rear live drive axle with ventilated disc brake rotor, and straight exhaust canister.'
          }
        ],
        path: '/divisions#velocis'
      },
      aeris: {
        id: 'aeris' as DivisionId,
        kicker: 'DIVISION 02',
        title: 'PHOENIX AERIS.',
        subtitle: 'NIDAR Autonomous Tactical Defense UAV Platform',
        color: '#38bdf8',
        hexColor: 0x38bdf8,
        accentBg: 'bg-sky-500/15',
        borderColor: 'border-sky-500/40',
        textGlow: 'text-sky-400',
        shortDescription: 'Phoenix Aeris develops the NIDAR autonomous tactical defense UAV platform engineered for GPS-denied reconnaissance, 360° LiDAR SLAM mapping, and real-time aerial surveillance.',
        focusPills: [
          'NIDAR Autonomous Platform',
          'Ducted Quad-Rotor Airframe',
          '360° LiDAR SLAM & Avionics',
          'FLIR Thermal Recon Gimbal'
        ],
        hotspots: [
          { 
            id: 1, 
            label: '01 AIRFRAME', 
            title: '01 · CARBON MONOCOQUE & DUCTED ROTOR AIRFRAME',
            desc: 'High-strength carbon composite central fuselage monocoque with four diagonal tubular arms and 360° ducted fan aerodynamic shrouds for close-quarters tactical protection.'
          },
          { 
            id: 2, 
            label: '02 AVIONICS & LIDAR', 
            title: '02 · 360° LIDAR SLAM & AUTONOMOUS AVIONICS',
            desc: 'Top-mounted 360° LiDAR scanner puck paired with RTK-GPS mast, onboard edge AI neural processor, and forward-stabilized FLIR thermal optical camera gimbal.'
          },
          { 
            id: 3, 
            label: '03 PROPULSION', 
            title: '03 · DUCTED BRUSHLESS MOTORS & MULTI-BLADE ROTORS',
            desc: 'Four high-torque brushless outrunner motors housed in stator-guided ducted cowlings with counter-rotating bullnose multi-blade propellers and underslung high-discharge LiPo battery.'
          }
        ],
        path: '/divisions#aeris'
      },
      ignis: {
        id: 'ignis' as DivisionId,
        kicker: 'DIVISION 03',
        title: 'PHOENIX IGNIS.',
        subtitle: '1:8 & 1:10 Scale Off-Road Competition RC Buggy Platforms',
        color: '#f97316',
        hexColor: 0xf97316,
        accentBg: 'bg-orange-500/15',
        borderColor: 'border-orange-500/40',
        textGlow: 'text-orange-400',
        shortDescription: 'Phoenix Ignis engineers championship-tier competition RC racing platforms. The division focuses on cab-forward aerodynamics, big-bore coilover kinematics, high-downforce aero wings, and precision off-road chassis dynamics.',
        focusPills: [
          'Competition RC Platforms',
          'Big-Bore Coilover Kinematics',
          'Cab-Forward Aero Body',
          'High-Downforce Rear Wing'
        ],
        hotspots: [
          { 
            id: 1, 
            label: '01 CHASSIS & AERO', 
            title: '01 · CAB-FORWARD LEXAN BODY & PAN CHASSIS',
            desc: 'Low-slung aluminum pan chassis plate with kick-up front bumper skid, sculpted cab-forward aerodynamic body shell, and side dirt guards.'
          },
          { 
            id: 2, 
            label: '02 BIG-BORE SUSPENSION', 
            title: '02 · SHOCK TOWERS & BIG-BORE COILOVERS',
            desc: 'Front and rear vertical carbon shock towers with massive angled big-bore threaded coilover dampers, dual-rate springs, and adjustable turnbuckle links.'
          },
          { 
            id: 3, 
            label: '03 POWERTRAIN & WING', 
            title: '03 · FINNED COOLING HEAD & HIGH-DOWNFORCE WING',
            desc: 'Stacked finned heat sink cooling head with polished side tuned exhaust stinger, central drivetrain differentials, and high-downforce dual-element rear wing.'
          }
        ],
        path: '/divisions#ignis'
      }
    };
  }, []);

  const currentDiv = divisionData[activeDivision];
  const activeHotspot = currentDiv.hotspots.find(h => h.id === selectedHotspotId) || null;

  // ---------------------------------------------------------------------------
  // THREE.JS 3D SCENE: RUNS WHEN A DIVISION IS SELECTED
  // ---------------------------------------------------------------------------
  useEffect(() => {
    if (selectedView === 'institution') return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    let width = canvas.parentElement?.clientWidth || 700;
    let height = canvas.parentElement?.clientHeight || 480;
    renderer.setSize(width, height);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.45, 4.4);
    camera.lookAt(0, 0, 0);

    const hologramGroup = new THREE.Group();
    scene.add(hologramGroup);

    // Platform (Cyber Pedestal with concentric rotating telemetry rings)
    const platformGroup = new THREE.Group();
    platformGroup.position.y = -0.78;
    scene.add(platformGroup);

    const ringGeo1 = new THREE.RingGeometry(1.6, 1.63, 64);
    const ringMat1 = new THREE.MeshBasicMaterial({ color: currentDiv.hexColor, side: THREE.DoubleSide, transparent: true, opacity: 0.55 });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 2;
    platformGroup.add(ring1);

    const ringGeo2 = new THREE.RingGeometry(2.3, 2.32, 64);
    const ringMat2 = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, transparent: true, opacity: 0.22 });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = Math.PI / 2;
    platformGroup.add(ring2);

    const gridHelper = new THREE.GridHelper(4.8, 16, currentDiv.hexColor, 0x1e293b);
    gridHelper.position.y = 0;
    (gridHelper.material as THREE.Material).transparent = true;
    (gridHelper.material as THREE.Material).opacity = 0.25;
    platformGroup.add(gridHelper);

    // Aerodynamic CFD Streamlines
    const streamlineCount = 140;
    const streamlineGeo = new THREE.BufferGeometry();
    const linePositions = new Float32Array(streamlineCount * 2 * 3);
    const lineColors = new Float32Array(streamlineCount * 2 * 3);
    const streamlineData: { x: number; y: number; z: number; speed: number; len: number }[] = [];

    for (let i = 0; i < streamlineCount; i++) {
      const radX = (Math.random() - 0.5) * 4.2;
      const radY = Math.random() * 2.2 - 0.7;
      const zPos = (Math.random() - 0.5) * 7.5;
      const spd = 3.5 + Math.random() * 3.5;
      const length = 0.5 + Math.random() * 0.6;
      streamlineData.push({ x: radX, y: radY, z: zPos, speed: spd, len: length });

      const idx = i * 6;
      linePositions[idx] = radX;
      linePositions[idx + 1] = radY;
      linePositions[idx + 2] = zPos;
      linePositions[idx + 3] = radX;
      linePositions[idx + 4] = radY;
      linePositions[idx + 5] = zPos - length;

      const dist = Math.sqrt(radX * radX + radY * radY);
      const col = new THREE.Color(dist < 1.0 ? currentDiv.hexColor : 0x38bdf8);
      lineColors[idx] = col.r;
      lineColors[idx + 1] = col.g;
      lineColors[idx + 2] = col.b;
      lineColors[idx + 3] = col.r * 0.25;
      lineColors[idx + 4] = col.g * 0.25;
      lineColors[idx + 5] = col.b * 0.25;
    }

    streamlineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    streamlineGeo.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));

    const streamlineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending
    });
    const streamlineSystem = new THREE.LineSegments(streamlineGeo, streamlineMat);
    scene.add(streamlineSystem);

    // Standard materials
    const wire = new THREE.MeshBasicMaterial({ color: currentDiv.hexColor, wireframe: true, transparent: true, opacity: 0.85 });
    const highlight = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 });
    const panelMat = new THREE.MeshBasicMaterial({ color: currentDiv.hexColor, transparent: true, opacity: 0.22, side: THREE.DoubleSide });

    let currentModelGroup = new THREE.Group();
    hologramGroup.add(currentModelGroup);

    let movableParts: { mesh: THREE.Object3D; basePos: THREE.Vector3; explodeOffset: THREE.Vector3 }[] = [];
    let spinningParts: THREE.Object3D[] = [];

    const buildModel = () => {
      while (currentModelGroup.children.length > 0) {
        currentModelGroup.remove(currentModelGroup.children[0]);
      }
      movableParts = [];
      spinningParts = [];

      if (activeDivision === 'velocis') {
        // --- BAJA ALL-TERRAIN BUGGY (REFERENCED FROM BAJA SAEINDIA VEHICLE DYNAMICS) ---
        // Perfectly centered at (0, 0, 0) for expansive, unclipped spatial holographic display
        const baja = new THREE.Group();
        currentModelGroup.add(baja);

        // Helper to construct tubular roll cage & frame members
        const addTube = (
          p1: [number, number, number], 
          p2: [number, number, number], 
          radius = 0.022, 
          mat: THREE.Material = wire,
          parent: THREE.Group = baja
        ) => {
          const v1 = new THREE.Vector3(...p1);
          const v2 = new THREE.Vector3(...p2);
          const dir = new THREE.Vector3().subVectors(v2, v1);
          const len = dir.length();
          const geom = new THREE.CylinderGeometry(radius, radius, len, 8);
          const mesh = new THREE.Mesh(geom, mat);
          mesh.position.copy(v1).addScaledVector(dir, 0.5);
          mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
          parent.add(mesh);
          return mesh;
        };

        // Luminous CAD joint node sphere helper
        const addNode = (pos: [number, number, number], parent: THREE.Group = baja) => {
          const nodeGeo = new THREE.SphereGeometry(0.038, 8, 8);
          const nodeMesh = new THREE.Mesh(nodeGeo, highlight);
          nodeMesh.position.set(...pos);
          parent.add(nodeMesh);
          return nodeMesh;
        };

        // 1. Lower Chassis Skid Plate & Perimeter Frame
        const skidGeo = new THREE.BoxGeometry(0.88, 0.04, 2.4, 3, 1, 4);
        const skid = new THREE.Mesh(skidGeo, wire);
        skid.position.set(0, -0.48, 0);
        baja.add(skid);

        addTube([-0.42, -0.46, -1.25], [-0.42, -0.46, 0.85], 0.026, wire);
        addTube([0.42, -0.46, -1.25], [0.42, -0.46, 0.85], 0.026, wire);
        addTube([-0.42, -0.46, 0.85], [0.42, -0.46, 0.85], 0.026, wire);
        addTube([-0.42, -0.46, -1.25], [0.42, -0.46, -1.25], 0.026, wire);
        addTube([-0.42, -0.46, -0.15], [0.42, -0.46, -0.15], 0.024, wire);

        // 2. Continuous Tubular Roll Cage & Roof Halo (lifts upwards on explode)
        const cageGroup = new THREE.Group();
        baja.add(cageGroup);

        // Main Roll Hoop (behind driver head) - top at Y = 0.72
        addTube([-0.42, -0.46, -0.15], [-0.42, 0.72, -0.15], 0.028, highlight, cageGroup);
        addTube([0.42, -0.46, -0.15], [0.42, 0.72, -0.15], 0.028, highlight, cageGroup);
        addTube([-0.42, 0.72, -0.15], [0.42, 0.72, -0.15], 0.028, highlight, cageGroup);
        addTube([-0.42, -0.38, -0.15], [0.42, 0.72, -0.15], 0.02, wire, cageGroup);
        addTube([0.42, -0.38, -0.15], [-0.42, 0.72, -0.15], 0.02, wire, cageGroup);

        addNode([-0.42, 0.72, -0.15], cageGroup);
        addNode([0.42, 0.72, -0.15], cageGroup);

        // Front Roll Hoop (A-pillars sloping down to cowl)
        addTube([-0.38, -0.15, 0.85], [-0.38, 0.72, 0.15], 0.028, highlight, cageGroup);
        addTube([0.38, -0.15, 0.85], [0.38, 0.72, 0.15], 0.028, highlight, cageGroup);
        addTube([-0.38, 0.72, 0.15], [0.38, 0.72, 0.15], 0.028, highlight, cageGroup);
        addTube([-0.38, -0.15, 0.85], [0.38, -0.15, 0.85], 0.024, wire, cageGroup);

        addNode([-0.38, 0.72, 0.15], cageGroup);
        addNode([0.38, 0.72, 0.15], cageGroup);
        addNode([-0.38, -0.15, 0.85], cageGroup);
        addNode([0.38, -0.15, 0.85], cageGroup);

        // Overhead Roof Halo bars & diagonal roof brace
        addTube([-0.38, 0.72, 0.15], [-0.42, 0.72, -0.15], 0.026, highlight, cageGroup);
        addTube([0.38, 0.72, 0.15], [0.42, 0.72, -0.15], 0.026, highlight, cageGroup);
        addTube([-0.38, 0.72, 0.15], [0.42, 0.72, -0.15], 0.02, wire, cageGroup);

        // Rear Diagonal Braces (from main hoop top down to rear frame)
        addTube([-0.42, 0.72, -0.15], [-0.42, -0.25, -1.25], 0.026, highlight, cageGroup);
        addTube([0.42, 0.72, -0.15], [0.42, -0.25, -1.25], 0.026, highlight, cageGroup);
        addTube([-0.42, -0.25, -1.25], [0.42, -0.25, -1.25], 0.024, wire, cageGroup);

        addNode([-0.42, -0.25, -1.25], cageGroup);
        addNode([0.42, -0.25, -1.25], cageGroup);

        // Side Intrusion / Cockpit Diagonal Protection Bars
        addTube([-0.46, -0.02, -0.15], [-0.4, -0.15, 0.85], 0.024, wire, cageGroup);
        addTube([0.46, -0.02, -0.15], [0.4, -0.15, 0.85], 0.024, wire, cageGroup);
        addTube([-0.46, -0.02, -0.15], [-0.42, -0.46, 0.35], 0.02, wire, cageGroup);
        addTube([0.46, -0.02, -0.15], [0.42, -0.46, 0.35], 0.02, wire, cageGroup);

        // Cockpit Rear Firewall Panel (protective partition behind driver seat)
        const firewallGeo = new THREE.BoxGeometry(0.82, 0.74, 0.02);
        const firewall = new THREE.Mesh(firewallGeo, panelMat);
        firewall.position.set(0, 0.06, -0.16);
        cageGroup.add(firewall);

        movableParts.push({ 
          mesh: cageGroup, 
          basePos: new THREE.Vector3(0, 0, 0), 
          explodeOffset: new THREE.Vector3(0, 0.88, 0) 
        });

        // 3. Side Tubular Nerf Bars & Lower Door Panels (Protective outer loops)
        const nerfLeft = new THREE.Group();
        const nerfRight = new THREE.Group();
        baja.add(nerfLeft);
        baja.add(nerfRight);

        // Left Nerf Bar (outer protective loop)
        addTube([-0.42, -0.32, 0.72], [-0.7, -0.32, 0.6], 0.024, highlight, nerfLeft);
        addTube([-0.7, -0.32, 0.6], [-0.7, -0.32, -0.1], 0.024, highlight, nerfLeft);
        addTube([-0.7, -0.32, -0.1], [-0.42, -0.32, -0.15], 0.024, highlight, nerfLeft);
        addTube([-0.7, -0.32, 0.25], [-0.42, -0.46, 0.25], 0.02, wire, nerfLeft);
        const doorL = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.28, 0.88), panelMat);
        doorL.position.set(-0.43, -0.28, 0.3);
        nerfLeft.add(doorL);

        // Right Nerf Bar (outer protective loop)
        addTube([0.42, -0.32, 0.72], [0.7, -0.32, 0.6], 0.024, highlight, nerfRight);
        addTube([0.7, -0.32, 0.6], [0.7, -0.32, -0.1], 0.024, highlight, nerfRight);
        addTube([0.7, -0.32, -0.1], [0.42, -0.32, -0.15], 0.024, highlight, nerfRight);
        addTube([0.7, -0.32, 0.25], [0.42, -0.46, 0.25], 0.02, wire, nerfRight);
        const doorR = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.28, 0.88), panelMat);
        doorR.position.set(0.43, -0.28, 0.3);
        nerfRight.add(doorR);

        movableParts.push({ mesh: nerfLeft, basePos: new THREE.Vector3(0, 0, 0), explodeOffset: new THREE.Vector3(-0.45, 0, 0) });
        movableParts.push({ mesh: nerfRight, basePos: new THREE.Vector3(0, 0, 0), explodeOffset: new THREE.Vector3(0.45, 0, 0) });

        // 4. Front Nose Cone & Cowl Hood (moves forward on explode)
        const noseGroup = new THREE.Group();
        baja.add(noseGroup);

        addTube([-0.32, -0.32, 1.48], [0.32, -0.32, 1.48], 0.026, highlight, noseGroup);
        addTube([-0.38, -0.46, 0.85], [-0.32, -0.32, 1.48], 0.024, wire, noseGroup);
        addTube([0.38, -0.46, 0.85], [0.32, -0.32, 1.48], 0.024, wire, noseGroup);
        addTube([-0.38, -0.15, 0.85], [-0.28, -0.06, 1.32], 0.022, wire, noseGroup);
        addTube([0.38, -0.15, 0.85], [0.28, -0.06, 1.32], 0.022, wire, noseGroup);
        addTube([-0.28, -0.06, 1.32], [0.28, -0.06, 1.32], 0.022, wire, noseGroup);
        addTube([-0.28, -0.06, 1.32], [-0.32, -0.32, 1.48], 0.022, wire, noseGroup);
        addTube([0.28, -0.06, 1.32], [0.32, -0.32, 1.48], 0.022, wire, noseGroup);

        addNode([-0.32, -0.32, 1.48], noseGroup);
        addNode([0.32, -0.32, 1.48], noseGroup);

        // Sloping Front Hood Panel
        const hoodGeo = new THREE.BoxGeometry(0.62, 0.02, 0.52);
        const hood = new THREE.Mesh(hoodGeo, panelMat);
        hood.position.set(0, -0.12, 1.12);
        hood.rotation.x = -0.25;
        noseGroup.add(hood);

        movableParts.push({
          mesh: noseGroup,
          basePos: new THREE.Vector3(0, 0, 0),
          explodeOffset: new THREE.Vector3(0, 0, 0.95)
        });

        // 5. Cockpit Interior: Bucket Seat with Bolsters, Steering Rack & Foot Pedals
        const seatBackGeo = new THREE.BoxGeometry(0.48, 0.72, 0.08);
        const seatBack = new THREE.Mesh(seatBackGeo, wire);
        seatBack.position.set(0, 0.05, -0.2);
        seatBack.rotation.x = -0.15;
        baja.add(seatBack);

        const seatPanGeo = new THREE.BoxGeometry(0.48, 0.08, 0.45);
        const seatPan = new THREE.Mesh(seatPanGeo, wire);
        seatPan.position.set(0, -0.34, 0.02);
        baja.add(seatPan);

        // Deep Side Bolsters for Racing Seat
        const bolsterGeo = new THREE.BoxGeometry(0.06, 0.42, 0.38);
        const bolsterL = new THREE.Mesh(bolsterGeo, wire);
        bolsterL.position.set(-0.25, -0.1, -0.02);
        bolsterL.rotation.x = -0.15;
        baja.add(bolsterL);

        const bolsterR = new THREE.Mesh(bolsterGeo, wire);
        bolsterR.position.set(0.25, -0.1, -0.02);
        bolsterR.rotation.x = -0.15;
        baja.add(bolsterR);

        // Steering Column & 3-Spoke Racing Wheel
        const colGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.46, 6);
        const column = new THREE.Mesh(colGeo, wire);
        column.position.set(0, -0.08, 0.42);
        column.rotation.x = -Math.PI / 4;
        baja.add(column);

        const wheelRimGeo = new THREE.TorusGeometry(0.13, 0.016, 8, 16);
        const steerWheel = new THREE.Mesh(wheelRimGeo, highlight);
        steerWheel.position.set(0, 0.08, 0.26);
        steerWheel.rotation.x = Math.PI / 4;
        baja.add(steerWheel);

        // Steering Wheel Spokes
        for (let sp = 0; sp < 3; sp++) {
          const spokeAngle = (sp * 2 * Math.PI) / 3;
          const spokeGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.12, 4);
          const spoke = new THREE.Mesh(spokeGeo, highlight);
          spoke.position.set(
            Math.cos(spokeAngle) * 0.06,
            0.08 + Math.sin(spokeAngle) * 0.06 * Math.SQRT1_2,
            0.26 - Math.sin(spokeAngle) * 0.06 * Math.SQRT1_2
          );
          baja.add(spoke);
        }

        // Steering Rack & Tie-Rods extending to front uprights
        addTube([-0.26, -0.24, 0.8], [0.26, -0.24, 0.8], 0.02, highlight);
        addTube([-0.26, -0.24, 0.8], [-0.85, -0.26, 0.85], 0.014, highlight);
        addTube([0.26, -0.24, 0.8], [0.85, -0.26, 0.85], 0.014, highlight);

        // Foot Pedals (Throttle & Brake)
        const pedalGeo = new THREE.BoxGeometry(0.08, 0.12, 0.02);
        const throttlePedal = new THREE.Mesh(pedalGeo, highlight);
        throttlePedal.position.set(0.12, -0.38, 1.05);
        throttlePedal.rotation.x = -0.3;
        baja.add(throttlePedal);

        const brakePedal = new THREE.Mesh(pedalGeo, highlight);
        brakePedal.position.set(-0.08, -0.38, 1.05);
        brakePedal.rotation.x = -0.3;
        baja.add(brakePedal);

        // Safety Fire Extinguisher (chassis-mounted red cylinder)
        const extGeo = new THREE.CylinderGeometry(0.048, 0.048, 0.32, 8);
        const ext = new THREE.Mesh(extGeo, highlight);
        ext.position.set(-0.35, -0.15, 0.05);
        ext.rotation.z = 0.2;
        baja.add(ext);

        // 6. Powertrain Bay: Briggs Engine with Finned Head, CVT & Rear Disc Brake Axle
        const engGroup = new THREE.Group();
        baja.add(engGroup);

        // Engine Block Crankcase
        const blockGeo = new THREE.BoxGeometry(0.52, 0.42, 0.48, 2, 2, 2);
        const block = new THREE.Mesh(blockGeo, wire);
        block.position.set(0, -0.25, -0.75);
        engGroup.add(block);

        // Finned Cylinder Head
        const cylGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.28, 10);
        const cyl = new THREE.Mesh(cylGeo, highlight);
        cyl.position.set(0, 0.04, -0.75);
        engGroup.add(cyl);

        // Cooling Fins Discs
        for (let f = 0; f < 4; f++) {
          const finGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.015, 12);
          const fin = new THREE.Mesh(finGeo, highlight);
          fin.position.set(0, -0.04 + f * 0.06, -0.75);
          engGroup.add(fin);
        }

        // Recoil Pull Starter on Right Side
        const recoilGeo = new THREE.CylinderGeometry(0.13, 0.13, 0.08, 12);
        const recoil = new THREE.Mesh(recoilGeo, highlight);
        recoil.position.set(0.28, -0.22, -0.75);
        recoil.rotation.z = Math.PI / 2;
        engGroup.add(recoil);

        // Air Cleaner Box
        const airBoxGeo = new THREE.BoxGeometry(0.18, 0.16, 0.22);
        const airBox = new THREE.Mesh(airBoxGeo, wire);
        airBox.position.set(-0.12, 0.04, -0.58);
        engGroup.add(airBox);

        // CVT Transmission Unit on Left Side (Drive & Driven Pulleys with Cover)
        const cvtGeo = new THREE.BoxGeometry(0.14, 0.34, 0.68, 1, 2, 2);
        const cvt = new THREE.Mesh(cvtGeo, highlight);
        cvt.position.set(-0.33, -0.25, -0.78);
        engGroup.add(cvt);

        // Straight Horizontal Exhaust Canister pointing rearward (clean, NO hook)
        addTube([0.14, 0.04, -0.75], [0.26, -0.06, -0.85], 0.024, highlight, engGroup);
        const exhMufflerGeo = new THREE.CylinderGeometry(0.048, 0.048, 0.38, 8);
        const exhMuffler = new THREE.Mesh(exhMufflerGeo, highlight);
        exhMuffler.position.set(0.26, -0.06, -1.05);
        exhMuffler.rotation.x = Math.PI / 2;
        engGroup.add(exhMuffler);

        // Rear Live Drive Axle
        addTube([-0.95, -0.45, -0.88], [0.95, -0.45, -0.88], 0.028, highlight, engGroup);

        // Disc Brake Rotor & Caliper on Drive Axle
        const rotorGeo = new THREE.RingGeometry(0.07, 0.22, 16);
        const rotor = new THREE.Mesh(rotorGeo, highlight);
        rotor.position.set(-0.16, -0.45, -0.88);
        rotor.rotation.y = Math.PI / 2;
        engGroup.add(rotor);

        const caliperGeo = new THREE.BoxGeometry(0.06, 0.1, 0.12);
        const caliper = new THREE.Mesh(caliperGeo, highlight);
        caliper.position.set(-0.16, -0.38, -0.88);
        engGroup.add(caliper);

        movableParts.push({
          mesh: engGroup,
          basePos: new THREE.Vector3(0, 0, 0),
          explodeOffset: new THREE.Vector3(0, 0, -0.95)
        });

        // 7. Independent Double-Wishbone Suspension with Piggyback Damper Coilovers
        const addShockWithPiggyback = (top: [number, number, number], bot: [number, number, number], sign: number) => {
          // Main shock body & damper shaft
          addTube(top, bot, 0.026, highlight);
          
          // Coiled spring rings along damper body
          const vTop = new THREE.Vector3(...top);
          const vBot = new THREE.Vector3(...bot);
          for (let s = 1; s <= 4; s++) {
            const frac = s / 5;
            const p = new THREE.Vector3().lerpVectors(vTop, vBot, frac);
            const coilGeo = new THREE.TorusGeometry(0.045, 0.009, 6, 12);
            const coilMesh = new THREE.Mesh(coilGeo, highlight);
            coilMesh.position.copy(p);
            coilMesh.rotation.x = Math.PI / 2;
            baja.add(coilMesh);
          }

          // Piggyback Reservoir Canister (distinct physical feature on Baja coilovers)
          const resGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.22, 8);
          const res = new THREE.Mesh(resGeo, highlight);
          const resPos = new THREE.Vector3().lerpVectors(vTop, vBot, 0.35);
          resPos.x += sign * 0.07;
          res.position.copy(resPos);
          res.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3().subVectors(vBot, vTop).normalize());
          baja.add(res);

          // Brackets connecting reservoir to shock body
          addTube([resPos.x, resPos.y + 0.06, resPos.z], [resPos.x - sign * 0.07, resPos.y + 0.06, resPos.z], 0.01, highlight);
          addTube([resPos.x, resPos.y - 0.06, resPos.z], [resPos.x - sign * 0.07, resPos.y - 0.06, resPos.z], 0.01, highlight);
        };

        [-1, 1].forEach((side) => {
          const sign = side;
          // Front Upper A-arm (double wishbone)
          addTube([sign * 0.38, -0.22, 0.75], [sign * 0.88, -0.24, 0.85], 0.02, wire);
          addTube([sign * 0.38, -0.22, 0.95], [sign * 0.88, -0.24, 0.85], 0.02, wire);

          // Front Lower A-arm (double wishbone)
          addTube([sign * 0.42, -0.46, 0.72], [sign * 0.88, -0.48, 0.85], 0.024, wire);
          addTube([sign * 0.42, -0.46, 0.98], [sign * 0.88, -0.48, 0.85], 0.024, wire);

          // Front Upright / Spindle
          addTube([sign * 0.88, -0.24, 0.85], [sign * 0.88, -0.48, 0.85], 0.024, highlight);

          // Front Coilover with Piggyback Canister
          addShockWithPiggyback([sign * 0.38, 0.05, 0.78], [sign * 0.86, -0.45, 0.85], sign);

          // Rear Suspension Wishbones & Links
          addTube([sign * 0.42, -0.25, -0.75], [sign * 0.92, -0.25, -0.88], 0.022, wire);
          addTube([sign * 0.42, -0.25, -1.02], [sign * 0.92, -0.25, -0.88], 0.022, wire);
          addTube([sign * 0.42, -0.46, -0.75], [sign * 0.92, -0.48, -0.88], 0.024, wire);
          addTube([sign * 0.42, -0.46, -1.02], [sign * 0.92, -0.48, -0.88], 0.024, wire);

          // Rear Knuckle
          addTube([sign * 0.92, -0.25, -0.88], [sign * 0.92, -0.48, -0.88], 0.026, highlight);

          // Rear Coilover with Piggyback Canister
          addShockWithPiggyback([sign * 0.42, 0.15, -0.78], [sign * 0.9, -0.42, -0.88], sign);
        });

        // 8. Deep-Dish Polished Metallic Rims with 4 Lug Bolts & Clean Off-Road Tires
        const makeBajaWheel = (radius: number, width: number, sign: number) => {
          const wGroup = new THREE.Group();

          // Clean Off-Road Tire Carcass (clean wireframe, NO white bars/blocks)
          const tireGeo = new THREE.CylinderGeometry(radius, radius, width, 18, 4);
          const tire = new THREE.Mesh(tireGeo, wire);
          tire.rotation.z = Math.PI / 2;
          wGroup.add(tire);

          // Outer Deep-Dish Metallic Rim Lip
          const rimLipGeo = new THREE.CylinderGeometry(radius * 0.62, radius * 0.62, width * 1.02, 16, 1);
          const rimLip = new THREE.Mesh(rimLipGeo, highlight);
          rimLip.rotation.z = Math.PI / 2;
          wGroup.add(rimLip);

          // Deep Dish Recessed Rim Barrel
          const barrelGeo = new THREE.CylinderGeometry(radius * 0.52, radius * 0.52, width * 0.95, 14, 1);
          const barrel = new THREE.Mesh(barrelGeo, wire);
          barrel.rotation.z = Math.PI / 2;
          wGroup.add(barrel);

          // Center Wheel Spindle Nut
          const hubGeo = new THREE.CylinderGeometry(radius * 0.16, radius * 0.16, width * 1.08, 8);
          const hub = new THREE.Mesh(hubGeo, highlight);
          hub.rotation.z = Math.PI / 2;
          wGroup.add(hub);

          // 4 Lug Bolts arranged at 90° intervals around center hub
          const lugCircleRadius = radius * 0.32;
          for (let l = 0; l < 4; l++) {
            const lugAngle = (l * Math.PI) / 2;
            const lugGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.04, 6);
            const lug = new THREE.Mesh(lugGeo, highlight);
            lug.rotation.z = Math.PI / 2;
            lug.position.set(
              sign * (width * 0.52),
              Math.sin(lugAngle) * lugCircleRadius,
              Math.cos(lugAngle) * lugCircleRadius
            );
            wGroup.add(lug);
          }

          return wGroup;
        };

        const wheelConfigs = [
          { pos: [-0.98, -0.48, 0.85] as [number, number, number], exp: [-0.85, 0, 0.35], r: 0.38, w: 0.28, sign: -1 },
          { pos: [0.98, -0.48, 0.85] as [number, number, number], exp: [0.85, 0, 0.35], r: 0.38, w: 0.28, sign: 1 },
          { pos: [-1.02, -0.45, -0.88] as [number, number, number], exp: [-0.85, 0, -0.35], r: 0.42, w: 0.32, sign: -1 },
          { pos: [1.02, -0.45, -0.88] as [number, number, number], exp: [0.85, 0, -0.35], r: 0.42, w: 0.32, sign: 1 }
        ];

        wheelConfigs.forEach((wc) => {
          const w = makeBajaWheel(wc.r, wc.w, wc.sign);
          w.position.set(...wc.pos);
          baja.add(w);
          movableParts.push({
            mesh: w,
            basePos: new THREE.Vector3(...wc.pos),
            explodeOffset: new THREE.Vector3(...wc.exp)
          });
        });

      } else if (activeDivision === 'aeris') {
        // --- PHOENIX AERIS NIDAR AUTONOMOUS TACTICAL DUCTED UAV ---
        const nidar = new THREE.Group();
        currentModelGroup.add(nidar);

        // Helper for tubular carbon struts
        const addCarbonStrut = (
          p1: [number, number, number],
          p2: [number, number, number],
          radius = 0.024,
          mat: THREE.Material = wire,
          parent: THREE.Group = nidar
        ) => {
          const v1 = new THREE.Vector3(...p1);
          const v2 = new THREE.Vector3(...p2);
          const dir = new THREE.Vector3().subVectors(v2, v1);
          const len = dir.length();
          const geom = new THREE.CylinderGeometry(radius, radius, len, 8);
          const mesh = new THREE.Mesh(geom, mat);
          mesh.position.copy(v1).addScaledVector(dir, 0.5);
          mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
          parent.add(mesh);
          return mesh;
        };

        // 1. Central Core Fuselage & Avionics Bay Monocoque
        const coreGroup = new THREE.Group();
        nidar.add(coreGroup);

        // Central hub top plate & bottom plate
        const hubPlateGeo = new THREE.CylinderGeometry(0.58, 0.58, 0.06, 16);
        const hubPlateTop = new THREE.Mesh(hubPlateGeo, wire);
        hubPlateTop.position.set(0, 0.06, 0);
        coreGroup.add(hubPlateTop);

        const hubPlateBot = new THREE.Mesh(hubPlateGeo, wire);
        hubPlateBot.position.set(0, -0.12, 0);
        coreGroup.add(hubPlateBot);

        // Aerodynamic Monocoque Center Canopy (lifts up on explode)
        const canopyGroup = new THREE.Group();
        nidar.add(canopyGroup);

        const canopyGeo = new THREE.ConeGeometry(0.52, 0.35, 8);
        canopyGeo.rotateX(Math.PI / 2);
        const canopy = new THREE.Mesh(canopyGeo, panelMat);
        canopy.position.set(0, 0.14, 0.08);
        canopy.scale.set(1.15, 0.75, 1.45);
        canopyGroup.add(canopy);

        // Dorsal structural spine
        const spineGeo = new THREE.BoxGeometry(0.08, 0.04, 0.85);
        const spine = new THREE.Mesh(spineGeo, highlight);
        spine.position.set(0, 0.26, 0.05);
        canopyGroup.add(spine);

        // Internal flight controller & edge-AI avionics stack
        const avionicsGeo = new THREE.BoxGeometry(0.32, 0.14, 0.32);
        const avionics = new THREE.Mesh(avionicsGeo, highlight);
        avionics.position.set(0, -0.02, 0);
        coreGroup.add(avionics);

        movableParts.push({
          mesh: canopyGroup,
          basePos: new THREE.Vector3(0, 0, 0),
          explodeOffset: new THREE.Vector3(0, 0.75, 0)
        });

        // 2. 360° LiDAR Scanner Puck & RTK-GPS Mast (lifts highest on explode)
        const sensorMastGroup = new THREE.Group();
        nidar.add(sensorMastGroup);

        // LiDAR Puck
        const lidarPuckGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.16, 20);
        const lidarPuck = new THREE.Mesh(lidarPuckGeo, highlight);
        lidarPuck.position.set(0, 0.36, 0);
        sensorMastGroup.add(lidarPuck);

        const lidarScanRing = new THREE.Mesh(new THREE.RingGeometry(0.205, 0.22, 24), highlight);
        lidarScanRing.rotation.x = Math.PI / 2;
        lidarScanRing.position.set(0, 0.36, 0);
        sensorMastGroup.add(lidarScanRing);

        // RTK-GPS Mast & Dome
        const gpsMastGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.34, 8);
        const gpsMast = new THREE.Mesh(gpsMastGeo, highlight);
        gpsMast.position.set(0, 0.38, -0.42);
        sensorMastGroup.add(gpsMast);

        const gpsDomeGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.04, 16);
        const gpsDome = new THREE.Mesh(gpsDomeGeo, highlight);
        gpsDome.position.set(0, 0.55, -0.42);
        sensorMastGroup.add(gpsDome);

        movableParts.push({
          mesh: sensorMastGroup,
          basePos: new THREE.Vector3(0, 0, 0),
          explodeOffset: new THREE.Vector3(0, 1.25, 0)
        });

        // 3. Four Diagonal Carbon Tube Arms & 360° Ducted Fan Shrouds
        const ductConfigs = [
          { x: -0.92, z: 0.92, expX: -0.7, expZ: 0.7, isFront: true, isLeft: true },
          { x: 0.92, z: 0.92, expX: 0.7, expZ: 0.7, isFront: true, isLeft: false },
          { x: -0.92, z: -0.92, expX: -0.7, expZ: -0.7, isFront: false, isLeft: true },
          { x: 0.92, z: -0.92, expX: 0.7, expZ: -0.7, isFront: false, isLeft: false }
        ];

        ductConfigs.forEach((cfg) => {
          const podGroup = new THREE.Group();
          nidar.add(podGroup);

          // Diagonal Carbon Structural Arm from Center Hub to Duct Pod
          addCarbonStrut([0, -0.03, 0], [cfg.x, 0.04, cfg.z], 0.034, wire, podGroup);
          addCarbonStrut([0, -0.1, 0], [cfg.x * 0.75, 0.0, cfg.z * 0.75], 0.024, wire, podGroup);

          // Clamp block at arm-duct junction
          const clampGeo = new THREE.BoxGeometry(0.12, 0.1, 0.12);
          const clamp = new THREE.Mesh(clampGeo, highlight);
          clamp.position.set(cfg.x, 0.05, cfg.z);
          podGroup.add(clamp);

          // Aerodynamic Airfoil Ducted Fan Shroud (360° Protective Carbon Duct)
          const ductRadius = 0.52;
          const ductHeight = 0.28;

          // Outer cylindrical shroud body
          const shroudGeo = new THREE.CylinderGeometry(ductRadius, ductRadius * 0.96, ductHeight, 24, 2, true);
          const shroud = new THREE.Mesh(shroudGeo, panelMat);
          shroud.position.set(cfg.x, 0.06, cfg.z);
          podGroup.add(shroud);

          // Upper aerodynamic toroidal inlet lip ring
          const lipGeo = new THREE.TorusGeometry(ductRadius, 0.028, 8, 24);
          const lipRing = new THREE.Mesh(lipGeo, highlight);
          lipRing.rotation.x = Math.PI / 2;
          lipRing.position.set(cfg.x, 0.06 + ductHeight / 2, cfg.z);
          podGroup.add(lipRing);

          // Lower diffuser exit ring
          const diffGeo = new THREE.TorusGeometry(ductRadius * 0.96, 0.024, 8, 24);
          const diffRing = new THREE.Mesh(diffGeo, wire);
          diffRing.rotation.x = Math.PI / 2;
          diffRing.position.set(cfg.x, 0.06 - ductHeight / 2, cfg.z);
          podGroup.add(diffRing);

          // Stator Guide Vanes (3 radial aerodynamic vanes supporting motor mount)
          for (let v = 0; v < 3; v++) {
            const vAngle = (v * Math.PI * 2) / 3;
            const vaneGeo = new THREE.BoxGeometry(0.02, 0.04, ductRadius * 0.88);
            const vane = new THREE.Mesh(vaneGeo, wire);
            vane.position.set(
              cfg.x + Math.sin(vAngle) * (ductRadius * 0.44),
              0.02,
              cfg.z + Math.cos(vAngle) * (ductRadius * 0.44)
            );
            vane.rotation.y = vAngle;
            podGroup.add(vane);
          }

          // High-Torque Brushless Outrunner Motor Bell
          const motorBellGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.14, 16);
          const motorBell = new THREE.Mesh(motorBellGeo, highlight);
          motorBell.position.set(cfg.x, 0.04, cfg.z);
          podGroup.add(motorBell);

          const motorCapGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.03, 16);
          const motorCap = new THREE.Mesh(motorCapGeo, highlight);
          motorCap.position.set(cfg.x, 0.11, cfg.z);
          podGroup.add(motorCap);

          // 3-Blade Bullnose Twisted Propeller Assembly (spins in real time)
          const propAssembly = new THREE.Group();
          propAssembly.position.set(cfg.x, 0.14, cfg.z);
          podGroup.add(propAssembly);

          const propHubGeo = new THREE.CylinderGeometry(0.048, 0.048, 0.04, 12);
          const propHub = new THREE.Mesh(propHubGeo, highlight);
          propAssembly.add(propHub);

          for (let b = 0; b < 3; b++) {
            const bAngle = (b * Math.PI * 2) / 3;
            const bladeGeo = new THREE.BoxGeometry(0.07, 0.016, 0.42);
            const blade = new THREE.Mesh(bladeGeo, wire);
            blade.position.set(
              Math.sin(bAngle) * 0.22,
              0,
              Math.cos(bAngle) * 0.22
            );
            blade.rotation.y = bAngle;
            blade.rotation.x = 0.18;
            propAssembly.add(blade);
          }

          spinningParts.push(propAssembly);

          // Navigation Strobe LEDs
          const ledColor = cfg.isFront ? (cfg.isLeft ? 0xef4444 : 0x10b981) : 0xffffff;
          const navLed = new THREE.Mesh(
            new THREE.SphereGeometry(0.04, 8, 8),
            new THREE.MeshBasicMaterial({ color: ledColor })
          );
          navLed.position.set(cfg.x * 1.35, 0.08, cfg.z * 1.35);
          podGroup.add(navLed);

          movableParts.push({
            mesh: podGroup,
            basePos: new THREE.Vector3(0, 0, 0),
            explodeOffset: new THREE.Vector3(cfg.expX, 0, cfg.expZ)
          });
        });

        // 4. Underslung 2-Axis Stabilized FLIR Camera Gimbal
        const gimbalGroup = new THREE.Group();
        nidar.add(gimbalGroup);

        const gimbalArmGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.18, 8);
        const gimbalArm = new THREE.Mesh(gimbalArmGeo, wire);
        gimbalArm.position.set(0, -0.22, 0.32);
        gimbalGroup.add(gimbalArm);

        const cameraBallGeo = new THREE.SphereGeometry(0.14, 16, 16);
        const cameraBall = new THREE.Mesh(cameraBallGeo, highlight);
        cameraBall.position.set(0, -0.32, 0.36);
        gimbalGroup.add(cameraBall);

        // Optical Lens Element
        const lensGeo = new THREE.CylinderGeometry(0.07, 0.07, 0.04, 16);
        const lens = new THREE.Mesh(lensGeo, highlight);
        lens.rotation.x = Math.PI / 2;
        lens.position.set(0, -0.32, 0.48);
        gimbalGroup.add(lens);

        movableParts.push({
          mesh: gimbalGroup,
          basePos: new THREE.Vector3(0, 0, 0),
          explodeOffset: new THREE.Vector3(0, -0.65, 0.45)
        });

        // 5. Underslung High-Capacity LiPo Battery & Power Distribution Unit
        const batteryGroup = new THREE.Group();
        nidar.add(batteryGroup);

        const lipoGeo = new THREE.BoxGeometry(0.38, 0.18, 0.62);
        const lipo = new THREE.Mesh(lipoGeo, wire);
        lipo.position.set(0, -0.26, -0.1);
        batteryGroup.add(lipo);

        // High-current XT60 gold power connector
        const xt60Geo = new THREE.BoxGeometry(0.08, 0.06, 0.1);
        const xt60 = new THREE.Mesh(xt60Geo, highlight);
        xt60.position.set(0.14, -0.22, -0.38);
        batteryGroup.add(xt60);

        // Twin Forward Searchlights / Headlights
        [-0.22, 0.22].forEach((hx) => {
          const lightLensGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.04, 12);
          const lightLens = new THREE.Mesh(lightLensGeo, highlight);
          lightLens.rotation.x = Math.PI / 2;
          lightLens.position.set(hx, -0.16, 0.42);
          batteryGroup.add(lightLens);
        });

        movableParts.push({
          mesh: batteryGroup,
          basePos: new THREE.Vector3(0, 0, 0),
          explodeOffset: new THREE.Vector3(0, -0.75, -0.25)
        });

        // 6. Tactical Landing Gear Skids
        [-0.45, 0.45].forEach((gx) => {
          // Longitudinal skid tube
          addCarbonStrut([gx, -0.42, -0.65], [gx, -0.42, 0.65], 0.024, highlight, coreGroup);
          // Front curved skid tip
          addCarbonStrut([gx, -0.42, 0.65], [gx, -0.34, 0.82], 0.022, highlight, coreGroup);
          // Vertical skid struts to lower hub
          addCarbonStrut([gx * 0.7, -0.12, 0.3], [gx, -0.42, 0.3], 0.022, wire, coreGroup);
          addCarbonStrut([gx * 0.7, -0.12, -0.3], [gx, -0.42, -0.3], 0.022, wire, coreGroup);
        });

      } else if (activeDivision === 'ignis') {
        // --- PHOENIX IGNIS: 1:8 / 1:10 SCALE OFF-ROAD COMPETITION RC RACING BUGGY ---
        // (FAITHFULLY REFERENCED FROM USER COMPETITION RC BUGGY PHOTO)
        const rcBuggy = new THREE.Group();
        currentModelGroup.add(rcBuggy);

        // Helper for suspension linkages & turnbuckles
        const addLink = (
          p1: [number, number, number],
          p2: [number, number, number],
          radius = 0.016,
          mat: THREE.Material = wire,
          parent: THREE.Group = rcBuggy
        ) => {
          const v1 = new THREE.Vector3(...p1);
          const v2 = new THREE.Vector3(...p2);
          const dir = new THREE.Vector3().subVectors(v2, v1);
          const len = dir.length();
          const geom = new THREE.CylinderGeometry(radius, radius, len, 8);
          const mesh = new THREE.Mesh(geom, mat);
          mesh.position.copy(v1).addScaledVector(dir, 0.5);
          mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
          parent.add(mesh);
          return mesh;
        };

        // 1. Lower Aluminum Pan Chassis Plate with Kick-Up & Front Bumper Skid
        const chassisPlateGeo = new THREE.BoxGeometry(0.88, 0.03, 2.25, 4, 1, 6);
        const chassisPlate = new THREE.Mesh(chassisPlateGeo, wire);
        chassisPlate.position.set(0, -0.36, 0);
        rcBuggy.add(chassisPlate);

        // Front Chassis Kick-up plate
        const kickupGeo = new THREE.BoxGeometry(0.72, 0.03, 0.35);
        const kickup = new THREE.Mesh(kickupGeo, wire);
        kickup.position.set(0, -0.32, 1.25);
        kickup.rotation.x = -0.22;
        rcBuggy.add(kickup);

        // Heavy-duty rounded front bumper skid
        const bumperGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.52, 12);
        const bumper = new THREE.Mesh(bumperGeo, highlight);
        bumper.rotation.z = Math.PI / 2;
        bumper.position.set(0, -0.28, 1.42);
        rcBuggy.add(bumper);

        // Side mud guard dirt deflectors (left & right)
        [-1, 1].forEach((sign) => {
          const guardGeo = new THREE.BoxGeometry(0.02, 0.14, 1.2);
          const guard = new THREE.Mesh(guardGeo, panelMat);
          guard.position.set(sign * 0.46, -0.28, 0.05);
          guard.rotation.z = sign * 0.2;
          rcBuggy.add(guard);
        });

        // 2. Cab-Forward Aerodynamic Polycarbonate Body Shell (lifts up on explode)
        const bodyGroup = new THREE.Group();
        rcBuggy.add(bodyGroup);

        // Cab-forward main cockpit greenhouse
        const cabGeo = new THREE.BoxGeometry(0.56, 0.32, 0.72, 2, 2, 2);
        const cab = new THREE.Mesh(cabGeo, panelMat);
        cab.position.set(0, 0.02, 0.32);
        bodyGroup.add(cab);

        // Sloping Front Windshield
        const windshieldGeo = new THREE.BoxGeometry(0.54, 0.02, 0.42);
        const windshield = new THREE.Mesh(windshieldGeo, highlight);
        windshield.position.set(0, 0.05, 0.72);
        windshield.rotation.x = -0.58;
        bodyGroup.add(windshield);

        // Nose Hood tapering forward to front shock tower
        const noseHoodGeo = new THREE.BoxGeometry(0.48, 0.02, 0.45);
        const noseHood = new THREE.Mesh(noseHoodGeo, panelMat);
        noseHood.position.set(0, -0.12, 1.05);
        noseHood.rotation.x = -0.18;
        bodyGroup.add(noseHood);

        // Stepped down rear deck directing airflow into cooling head & wing
        const rearDeckGeo = new THREE.BoxGeometry(0.64, 0.02, 0.68);
        const rearDeck = new THREE.Mesh(rearDeckGeo, panelMat);
        rearDeck.position.set(0, -0.08, -0.32);
        rearDeck.rotation.x = 0.12;
        bodyGroup.add(rearDeck);

        // Sculpted Left & Right Side Pods with aerodynamic air scoops
        [-1, 1].forEach((sign) => {
          const podGeo = new THREE.BoxGeometry(0.24, 0.18, 0.95);
          const pod = new THREE.Mesh(podGeo, panelMat);
          pod.position.set(sign * 0.36, -0.16, 0.12);
          bodyGroup.add(pod);

          // Side pod accent ridge
          const ridgeGeo = new THREE.BoxGeometry(0.02, 0.03, 0.95);
          const ridge = new THREE.Mesh(ridgeGeo, highlight);
          ridge.position.set(sign * 0.48, -0.12, 0.12);
          bodyGroup.add(ridge);
        });

        movableParts.push({
          mesh: bodyGroup,
          basePos: new THREE.Vector3(0, 0, 0),
          explodeOffset: new THREE.Vector3(0, 0.85, 0)
        });

        // 3. Front & Rear Carbon Shock Towers with Big-Bore Coilover Shocks
        // Front Shock Tower (vertical carbon plate)
        const frontTowerGeo = new THREE.BoxGeometry(0.68, 0.34, 0.04);
        const frontTower = new THREE.Mesh(frontTowerGeo, highlight);
        frontTower.position.set(0, 0.02, 0.92);
        rcBuggy.add(frontTower);

        // Rear Shock Tower (taller carbon plate with multi-mount holes)
        const rearTowerGeo = new THREE.BoxGeometry(0.78, 0.46, 0.04);
        const rearTower = new THREE.Mesh(rearTowerGeo, highlight);
        rearTower.position.set(0, 0.12, -0.78);
        rcBuggy.add(rearTower);

        // Helper for Big-Bore Threaded Coilover Shock Absorber
        const addBigBoreShock = (top: [number, number, number], bot: [number, number, number]) => {
          // Inner Damper Shaft & Body
          addLink(top, bot, 0.032, highlight);

          // Threaded Damper Body Upper Sleeve
          const vTop = new THREE.Vector3(...top);
          const vBot = new THREE.Vector3(...bot);
          const shockDir = new THREE.Vector3().subVectors(vBot, vTop);
          const shockLen = shockDir.length();

          const sleeveGeo = new THREE.CylinderGeometry(0.046, 0.046, shockLen * 0.55, 12);
          const sleeve = new THREE.Mesh(sleeveGeo, highlight);
          sleeve.position.copy(vTop).addScaledVector(shockDir, 0.32);
          sleeve.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), shockDir.clone().normalize());
          rcBuggy.add(sleeve);

          // Threaded Preload Collar Ring
          const collarGeo = new THREE.TorusGeometry(0.052, 0.012, 6, 14);
          const collar = new THREE.Mesh(collarGeo, highlight);
          collar.position.copy(vTop).addScaledVector(shockDir, 0.18);
          collar.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), shockDir.clone().normalize());
          rcBuggy.add(collar);

          // Visible Coiled Spring Rings along shock body
          for (let s = 1; s <= 5; s++) {
            const frac = 0.15 + (s / 6) * 0.65;
            const p = new THREE.Vector3().lerpVectors(vTop, vBot, frac);
            const springCoil = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.008, 6, 12), wire);
            springCoil.position.copy(p);
            springCoil.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), shockDir.clone().normalize());
            rcBuggy.add(springCoil);
          }
        };

        // Front Suspension: Lower A-Arms, Camber Turnbuckles & Big-Bore Shocks
        [-1, 1].forEach((sign) => {
          // Lower Front Suspension Arm (triangular wishbone)
          addLink([sign * 0.18, -0.34, 0.82], [sign * 0.78, -0.34, 0.92], 0.024, wire);
          addLink([sign * 0.18, -0.34, 1.02], [sign * 0.78, -0.34, 0.92], 0.024, wire);
          addLink([sign * 0.18, -0.34, 0.82], [sign * 0.18, -0.34, 1.02], 0.02, wire);

          // Front Upper Camber Turnbuckle Link
          addLink([sign * 0.22, -0.06, 0.92], [sign * 0.74, -0.16, 0.92], 0.014, highlight);

          // Front Steering Tie Rod Link
          addLink([sign * 0.15, -0.22, 1.02], [sign * 0.74, -0.26, 1.02], 0.014, highlight);

          // Front Big-Bore Inward-Angled Shock
          addBigBoreShock([sign * 0.26, 0.12, 0.92], [sign * 0.68, -0.32, 0.92]);

          // Rear Suspension: Lower Wishbones, Upper Links & Big-Bore Shocks
          addLink([sign * 0.18, -0.34, -0.68], [sign * 0.82, -0.32, -0.82], 0.026, wire);
          addLink([sign * 0.18, -0.34, -0.92], [sign * 0.82, -0.32, -0.82], 0.026, wire);
          addLink([sign * 0.18, -0.34, -0.68], [sign * 0.18, -0.34, -0.92], 0.022, wire);

          // Rear Upper Camber Turnbuckle Link
          addLink([sign * 0.25, 0.04, -0.78], [sign * 0.78, -0.12, -0.82], 0.016, highlight);

          // Rear Big-Bore Inward-Angled Shock
          addBigBoreShock([sign * 0.3, 0.26, -0.78], [sign * 0.74, -0.3, -0.82]);
        });

        // 4. Prominent Stacked Finned Engine Cooling Head & Side Tuned Pipe
        const engineGroup = new THREE.Group();
        rcBuggy.add(engineGroup);

        // Crankcase block sitting on chassis plate
        const crankGeo = new THREE.BoxGeometry(0.32, 0.22, 0.32);
        const crank = new THREE.Mesh(crankGeo, wire);
        crank.position.set(0.16, -0.24, -0.22);
        engineGroup.add(crank);

        // Prominent Stacked Cylindrical Finned Cooling Head (visible through body cutout)
        const coolingHeadBase = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.28, 16), highlight);
        coolingHeadBase.position.set(0.16, -0.02, -0.22);
        engineGroup.add(coolingHeadBase);

        // Stacked Horizontal Cooling Fins (7 circular plates with gaps)
        for (let fin = 0; fin < 7; fin++) {
          const finDiscGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.018, 18);
          const finDisc = new THREE.Mesh(finDiscGeo, highlight);
          finDisc.position.set(0.16, -0.12 + fin * 0.045, -0.22);
          engineGroup.add(finDisc);
        }

        // Finned Head Top Combustion Cap
        const headCapGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.03, 14);
        const headCap = new THREE.Mesh(headCapGeo, wire);
        headCap.position.set(0.16, 0.19, -0.22);
        engineGroup.add(headCap);

        // Air Filter Snorkel / Neck
        const filterElbow = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.16, 8), highlight);
        filterElbow.position.set(-0.06, -0.12, -0.08);
        filterElbow.rotation.x = Math.PI / 4;
        engineGroup.add(filterElbow);

        const filterFoam = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.14, 12), wire);
        filterFoam.position.set(-0.06, -0.02, -0.02);
        engineGroup.add(filterFoam);

        // Polished Tuned Exhaust Pipe & Stinger
        // Header manifold from engine to right side
        addLink([0.28, -0.16, -0.28], [0.42, -0.2, -0.18], 0.032, highlight, engineGroup);
        // Tuned Expansion Chamber Pipe running along right side pod
        const pipeChamberGeo = new THREE.CylinderGeometry(0.075, 0.06, 0.58, 12);
        const pipeChamber = new THREE.Mesh(pipeChamberGeo, highlight);
        pipeChamber.rotation.x = Math.PI / 2;
        pipeChamber.position.set(0.44, -0.22, 0.12);
        engineGroup.add(pipeChamber);

        // Exhaust Stinger Tip outlet pipe pointing outward
        const stingerGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.14, 8);
        const stinger = new THREE.Mesh(stingerGeo, highlight);
        stinger.rotation.z = Math.PI / 2;
        stinger.position.set(0.52, -0.22, 0.24);
        engineGroup.add(stinger);

        movableParts.push({
          mesh: engineGroup,
          basePos: new THREE.Vector3(0, 0, 0),
          explodeOffset: new THREE.Vector3(0.35, 0.2, -0.4)
        });

        // 5. High-Downforce Multi-Element Rear Aero Wing on Raked Wing Stays
        const wingGroup = new THREE.Group();
        rcBuggy.add(wingGroup);

        // Twin Raked Wing Stays / Pylons rising from rear shock tower
        [-0.18, 0.18].forEach((wx) => {
          addLink([wx, 0.16, -0.82], [wx, 0.42, -1.18], 0.024, highlight, wingGroup);
          addLink([wx, 0.04, -0.88], [wx, 0.42, -1.18], 0.02, wire, wingGroup);
        });

        // Main Aerodynamic Wing Blade
        const wingBladeGeo = new THREE.BoxGeometry(1.35, 0.03, 0.38, 4, 1, 2);
        const wingBlade = new THREE.Mesh(wingBladeGeo, panelMat);
        wingBlade.position.set(0, 0.44, -1.22);
        wingBlade.rotation.x = -0.14;
        wingGroup.add(wingBlade);

        // Stepped Wickerbill / Gurney Flap on trailing edge
        const gurneyGeo = new THREE.BoxGeometry(1.35, 0.05, 0.02);
        const gurney = new THREE.Mesh(gurneyGeo, highlight);
        gurney.position.set(0, 0.47, -1.39);
        wingGroup.add(gurney);

        // Vertical Wing Side Endplates ("WD IF 8" style plates)
        [-0.68, 0.68].forEach((ex) => {
          const endplateGeo = new THREE.BoxGeometry(0.02, 0.26, 0.44);
          const endplate = new THREE.Mesh(endplateGeo, highlight);
          endplate.position.set(ex, 0.46, -1.22);
          endplate.rotation.x = -0.14;
          wingGroup.add(endplate);
        });

        movableParts.push({
          mesh: wingGroup,
          basePos: new THREE.Vector3(0, 0, 0),
          explodeOffset: new THREE.Vector3(0, 0.55, -0.75)
        });

        // 6. Solid Dish Aero Wheels & Dense Micro-Pin Off-Road Racing Tires
        const makeRcBuggyWheel = (radius: number, width: number, sign: number) => {
          const wGroup = new THREE.Group();

          // Off-Road Micro-Pin Racing Tire Carcass
          const tireGeo = new THREE.CylinderGeometry(radius, radius, width, 18, 3);
          const tire = new THREE.Mesh(tireGeo, wire);
          tire.rotation.z = Math.PI / 2;
          wGroup.add(tire);

          // Solid Dish Aerodynamic Wheel Face (smooth white dish, no spokes)
          const dishGeo = new THREE.CylinderGeometry(radius * 0.68, radius * 0.68, width * 0.98, 18, 1);
          const dish = new THREE.Mesh(dishGeo, highlight);
          dish.rotation.z = Math.PI / 2;
          wGroup.add(dish);

          // Recessed Center Wheel Hub with Large Hex Wheel Nut
          const hexNutGeo = new THREE.CylinderGeometry(radius * 0.18, radius * 0.18, width * 1.08, 6);
          const hexNut = new THREE.Mesh(hexNutGeo, highlight);
          hexNut.rotation.z = Math.PI / 2;
          wGroup.add(hexNut);

          // Center axle pin
          const pinGeo = new THREE.CylinderGeometry(radius * 0.07, radius * 0.07, width * 1.15, 8);
          const pin = new THREE.Mesh(pinGeo, wire);
          pin.rotation.z = Math.PI / 2;
          wGroup.add(pin);

          return wGroup;
        };

        const rcWheelConfigs = [
          { pos: [-0.94, -0.28, 0.92] as [number, number, number], exp: [-0.75, 0, 0.25], r: 0.36, w: 0.26, sign: -1 },
          { pos: [0.94, -0.28, 0.92] as [number, number, number], exp: [0.75, 0, 0.25], r: 0.36, w: 0.26, sign: 1 },
          { pos: [-1.02, -0.24, -0.82] as [number, number, number], exp: [-0.75, 0, -0.25], r: 0.4, w: 0.32, sign: -1 },
          { pos: [1.02, -0.24, -0.82] as [number, number, number], exp: [0.75, 0, -0.25], r: 0.4, w: 0.32, sign: 1 }
        ];

        rcWheelConfigs.forEach((wc) => {
          const w = makeRcBuggyWheel(wc.r, wc.w, wc.sign);
          w.position.set(...wc.pos);
          rcBuggy.add(w);
          movableParts.push({
            mesh: w,
            basePos: new THREE.Vector3(...wc.pos),
            explodeOffset: new THREE.Vector3(...wc.exp)
          });
        });
      }
    };

    buildModel();

    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      if (autoRotate && !isDraggingRef.current) {
        rotationTargetRef.current.y += delta * 0.35;
      }

      currentRotationRef.current.x += (rotationTargetRef.current.x - currentRotationRef.current.x) * 0.08;
      currentRotationRef.current.y += (rotationTargetRef.current.y - currentRotationRef.current.y) * 0.08;

      hologramGroup.rotation.x = currentRotationRef.current.x;
      hologramGroup.rotation.y = currentRotationRef.current.y;
      platformGroup.rotation.y = -elapsed * 0.15;

      spinningParts.forEach((part) => {
        part.rotation.y += delta * 12;
      });

      const targetExplode = isExploded ? 1 : 0;
      explodeProgressRef.current += (targetExplode - explodeProgressRef.current) * 0.1;

      movableParts.forEach((p) => {
        p.mesh.position.x = p.basePos.x + p.explodeOffset.x * explodeProgressRef.current;
        p.mesh.position.y = p.basePos.y + p.explodeOffset.y * explodeProgressRef.current;
        p.mesh.position.z = p.basePos.z + p.explodeOffset.z * explodeProgressRef.current;
      });

      const positions = streamlineGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < streamlineCount; i++) {
        const item = streamlineData[i];
        item.z -= delta * item.speed;
        if (item.z < -4.5) item.z = 4.5;
        const idx = i * 6;
        positions[idx] = item.x;
        positions[idx + 1] = item.y;
        positions[idx + 2] = item.z;
        positions[idx + 3] = item.x;
        positions[idx + 4] = item.y;
        positions[idx + 5] = item.z + item.len;
      }
      streamlineGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.parentElement.clientWidth;
      height = canvas.parentElement.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      streamlineGeo.dispose();
      streamlineMat.dispose();
      wire.dispose();
      highlight.dispose();
      panelMat.dispose();
    };
  }, [selectedView, activeDivision, isExploded, autoRotate]);

  // Pointer event handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - previousMousePositionRef.current.x;
    const deltaY = e.clientY - previousMousePositionRef.current.y;
    rotationTargetRef.current.y += deltaX * 0.008;
    rotationTargetRef.current.x = Math.max(-0.45, Math.min(0.65, rotationTargetRef.current.x + deltaY * 0.005));
    previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-auto lg:h-full lg:min-h-[580px] max-w-7xl xl:max-w-[1480px] mx-auto flex flex-col justify-between py-1 select-none font-mono text-white"
    >

      {/* =======================================================================
          STAGE 1: INSTITUTIONAL SHOWCASE (MAXIMIZED SPACE & ALIGNED PRESENTATION)
          ======================================================================= */}
      {selectedView === 'institution' && (
        <div className="relative flex-1 grid grid-cols-1 lg:grid-cols-12 gap-7 xl:gap-10 items-center py-2 animate-fade-in">
          
          {/* LEFT 5 COLS: EDITORIAL INSTITUTIONAL IDENTITY */}
          <div className="lg:col-span-5 z-20 space-y-5 text-left pointer-events-auto">
            <div className="space-y-3">
              {/* Institutional & Chapter Badge Row */}
              <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-white/[0.04] border border-amber-500/35 text-amber-400 text-[10px] font-mono font-bold uppercase tracking-widest backdrop-blur-md">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                <span>SAEINDIA Collegiate Chapter &bull; No. 2005-TN</span>
              </div>

              <h2 className="font-['Space_Grotesk'] text-4xl sm:text-5xl xl:text-[56px] font-bold text-white tracking-tight leading-[1.02]">
                Engineering <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400">
                  Innovation.
                </span>
              </h2>

              <div className="pl-3 border-l-2 border-amber-500/70">
                <p className="font-mono text-xs text-amber-300 font-semibold tracking-wider uppercase">
                  Mepco Schlenk Engineering College (Autonomous), Sivakasi
                </p>
              </div>

              {/* Expanded narrative with strict word-justified formatting */}
              <p
                className="text-justify-word font-sans text-xs sm:text-[13.5px] xl:text-sm text-neutral-300 leading-relaxed pt-1"
                style={{ textAlign: 'justify', textJustify: 'inter-word', hyphens: 'none', WebkitHyphens: 'none', wordBreak: 'normal', overflowWrap: 'normal' }}
              >
                Founded on October 17, 1984 and conferred UGC Autonomous status, Mepco Schlenk Engineering College, Sivakasi hosts SAEINDIA Collegiate Chapter No. 2005-TN—chartered on January 30, 2005 under the Department of Mechanical Engineering. Backed by NAAC &ldquo;A&rdquo; and NBA Tier-I accredited academic programs, dedicated workshop bays, and engineering design laboratories, Team Phoenix unites 50+ undergraduate engineers across Mechanical, Electronics, Electrical, and Computing disciplines to design, fabricate, and validate competitive off-road vehicles, autonomous aerial platforms, and embedded robotics across Velocis, Aeris, and Ignis.
              </p>
            </div>

            {/* CTA Triggers */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('/about');
                }}
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-[0_0_25px_rgba(245,158,11,0.3)] flex items-center gap-2 cursor-pointer group"
              >
                <span>Explore Chapter Heritage</span>
                <ArrowUpRight className="w-4 h-4 text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('/divisions');
                }}
                className="px-4 py-2.5 rounded-xl border border-white/15 hover:border-amber-500/70 text-neutral-200 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] font-mono text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer backdrop-blur-md flex items-center gap-1.5"
              >
                <span>Our 3 Divisions</span>
                <ChevronRight className="w-3.5 h-3.5 text-amber-400" />
              </button>
            </div>

          </div>

          {/* RIGHT 7 COLS: UNIFIED TELEMETRY + LARGE PURE CAMPUS PHOTOS + 3D DOCK CUE */}
          <div className="lg:col-span-7 z-20 flex flex-col justify-between gap-4 pointer-events-auto lg:h-full lg:max-h-[560px]">
            
            {/* 1. Unified Precision Metric Strip */}
            <div className="grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/15 bg-[#080a10]/90 backdrop-blur-xl shadow-2xl overflow-hidden shrink-0">
              <div className="relative px-2.5 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between gap-1.5 sm:gap-2 group hover:bg-white/[0.03] transition-colors">
                <span className="absolute inset-x-0 top-0 h-0.5 bg-sky-400/70" />
                <div className="min-w-0">
                  <span className="text-[8.5px] sm:text-[9.5px] font-mono text-sky-400 font-bold uppercase tracking-wider block truncate">Established</span>
                  <span className="font-['Space_Grotesk'] text-xl sm:text-3xl font-bold text-white tabular-nums leading-tight">2005</span>
                  <span className="text-[9px] sm:text-[10px] font-sans text-neutral-400 block truncate">Chapter 2005-TN</span>
                </div>
                <div className="hidden sm:flex w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-500/25 items-center justify-center shrink-0">
                  <Calendar className="w-4 h-4 text-sky-400" />
                </div>
              </div>

              <div className="relative px-2.5 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between gap-1.5 sm:gap-2 group hover:bg-white/[0.03] transition-colors">
                <span className="absolute inset-x-0 top-0 h-0.5 bg-amber-400/70" />
                <div className="min-w-0">
                  <span className="text-[8.5px] sm:text-[9.5px] font-mono text-amber-400 font-bold uppercase tracking-wider block truncate">Members</span>
                  <span className="font-['Space_Grotesk'] text-xl sm:text-3xl font-bold text-amber-400 tabular-nums leading-tight">50+</span>
                  <span className="text-[9px] sm:text-[10px] font-sans text-neutral-400 block truncate">Engineers</span>
                </div>
                <div className="hidden sm:flex w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/25 items-center justify-center shrink-0">
                  <Users className="w-4 h-4 text-amber-400" />
                </div>
              </div>

              <div className="relative px-2.5 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between gap-1.5 sm:gap-2 group hover:bg-white/[0.03] transition-colors">
                <span className="absolute inset-x-0 top-0 h-0.5 bg-emerald-400/70" />
                <div className="min-w-0">
                  <span className="text-[8.5px] sm:text-[9.5px] font-mono text-emerald-400 font-bold uppercase tracking-wider block truncate">Awards</span>
                  <span className="font-['Space_Grotesk'] text-xl sm:text-3xl font-bold text-emerald-400 tabular-nums leading-tight">60+</span>
                  <span className="text-[9px] sm:text-[10px] font-sans text-neutral-400 block truncate">National Podiums</span>
                </div>
                <div className="hidden sm:flex w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/25 items-center justify-center shrink-0">
                  <Award className="w-4 h-4 text-emerald-400" />
                </div>
              </div>
            </div>

            {/* 2. Expanded Dual-Campus Gallery (Pure photographs inside boxes, zero overlaid text) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1 min-h-[200px] sm:min-h-[260px]">
              {/* Photo 1: Mepco Main Campus */}
              <div className="relative rounded-2xl border border-white/15 hover:border-amber-500/50 bg-[#080a10] overflow-hidden shadow-2xl h-48 sm:h-full sm:min-h-[260px] group transition-colors">
                <img 
                  src="/assets/images/mepco-main-building-front.jpg" 
                  alt="Mepco Schlenk Engineering College Main Campus" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Photo 2: Department of Mechanical Engineering */}
              <div className="relative rounded-2xl border border-white/15 hover:border-amber-500/50 bg-[#080a10] overflow-hidden shadow-2xl h-48 sm:h-full sm:min-h-[260px] group transition-colors">
                <img 
                  src="/assets/images/mepco-mechanical-dept.jpg" 
                  alt="Department of Mechanical Engineering Building" 
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            {/* 3. Sleek Interactive 3D Dock Guidance & Direct Launch Bar */}
            <div className="px-4 py-2.5 rounded-2xl border border-amber-500/30 bg-[#0c0e16]/90 backdrop-blur-md flex flex-wrap items-center justify-between gap-2 text-xs font-mono shrink-0">
              <div className="flex items-center gap-2 text-amber-400">
                <Sparkles className="w-4 h-4 animate-pulse shrink-0" />
                <span className="font-semibold tracking-wide text-[11px] sm:text-xs">
                  Inspect live 3D vehicle &amp; UAV CAD models below &darr;
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                {[
                  { id: 'velocis' as DivisionId, label: 'Velocis', dot: 'bg-amber-400' },
                  { id: 'aeris' as DivisionId, label: 'Aeris', dot: 'bg-sky-400' },
                  { id: 'ignis' as DivisionId, label: 'Ignis', dot: 'bg-orange-400' }
                ].map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setSelectedView(d.id);
                      setSelectedHotspotId(null);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/10 border border-white/10 hover:border-amber-500/40 text-[10px] text-neutral-200 hover:text-white transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${d.dot}`} />
                    <span>{d.label}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}

      {/* =======================================================================
          STAGE 2: DIVISION EXPLORATION STATE (SEPARATE VIEW PER DIVISION)
          - Left 4 cols: Short generalized content specific to that division
          - Right 8 cols: Large, prominent 3D hologram stage where it can be viewed much better!
          ======================================================================= */}
      {selectedView !== 'institution' && (
        <div className="relative flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center my-1.5 sm:my-2 animate-fade-in">
          
          {/* LEFT 4 COLS: SHORT GENERALIZED CONTENT SPECIFIC TO CHOSEN DIVISION */}
          <div className="lg:col-span-4 z-20 space-y-3.5 pointer-events-auto transition-all duration-500 text-left">
            
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded bg-white/5 border border-white/15 text-[10px] font-bold uppercase tracking-widest text-white/70">
                <Sparkles className="w-3 h-3 text-amber-400" />
                <span>{currentDiv.kicker}</span>
              </div>

              <h2 className="font-anton text-4xl sm:text-5xl text-white uppercase tracking-wide leading-[0.95] drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                {currentDiv.title}
              </h2>

              <p className={`font-mono text-xs font-bold tracking-wider uppercase ${currentDiv.textGlow}`}>
                {currentDiv.subtitle}
              </p>

              {/* SHORT GENERALIZED DESCRIPTION (NO BROKEN WORDS) */}
              <p 
                className="text-justify-word font-sans text-xs sm:text-[13px] text-white/85 leading-relaxed font-normal pt-2"
                style={{ textAlign: 'justify', textJustify: 'inter-word', hyphens: 'none', WebkitHyphens: 'none', wordBreak: 'normal', overflowWrap: 'normal' }}
              >
                {currentDiv.shortDescription}
              </p>
            </div>

            {/* Quick Domain Focus Tags */}
            <div className="pt-1">
              <span className="text-[9px] font-mono font-bold text-white/40 uppercase tracking-wider block mb-1.5">
                Primary Engineering Domains:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {currentDiv.focusPills.map((pill, idx) => (
                  <span 
                    key={idx}
                    className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-white/80 font-mono text-[10px] tracking-wide"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate(currentDiv.path);
                }}
                className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-white text-black font-mono text-xs font-black uppercase tracking-wider transition-all shadow-[0_0_25px_rgba(245,158,11,0.35)] flex items-center gap-2 cursor-pointer group"
              >
                <span>EXPLORE IN DIVISIONS</span>
                <ArrowUpRight className="w-4 h-4 text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedView('institution');
                }}
                className="px-4 py-2.5 rounded-lg border border-white/20 hover:border-amber-500 text-white/80 hover:text-white bg-black/50 font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer backdrop-blur-md"
              >
                <span>BACK TO INSTITUTION</span>
              </button>
            </div>

          </div>

          {/* RIGHT 8 COLS: EXPANSIVE BORDERLESS 3D HOLOGRAM STAGE (CENTERED & UNCUT) */}
          <div 
            className="lg:col-span-8 relative h-[300px] sm:h-[440px] lg:h-[560px] flex items-center justify-center cursor-grab active:cursor-grabbing pointer-events-auto overflow-visible"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
          >
            {/* Subtle Futuristic Hologram Projection Field Reticles */}
            <div className="absolute top-1 left-1 w-5 h-5 border-t border-l border-amber-500/50 pointer-events-none" />
            <div className="absolute top-1 right-1 w-5 h-5 border-t border-r border-amber-500/50 pointer-events-none" />
            <div className="absolute bottom-1 left-1 w-5 h-5 border-b border-l border-amber-500/50 pointer-events-none" />
            <div className="absolute bottom-1 right-1 w-5 h-5 border-b border-r border-amber-500/50 pointer-events-none" />

            <canvas 
              ref={canvasRef} 
              className="w-full h-full block touch-none z-10" 
            />

            {/* Interactive Top Tool Bar: Explode CAD, Fixed Subsystem HUD Dock (1, 2, 3), and Auto-Rotate */}
            <div className="absolute top-3 inset-x-3 flex flex-wrap items-center justify-between gap-2 pointer-events-auto text-[9px] z-20">
              
              {/* Deconstruct / Assemble Button */}
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setIsExploded(prev => !prev);
                }}
                className={`px-3 py-1.5 rounded-lg border font-mono font-bold uppercase transition-all flex items-center gap-1.5 cursor-pointer backdrop-blur-md ${
                  isExploded
                    ? 'bg-amber-500 text-black border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.5)]'
                    : 'bg-black/75 text-white/80 border-white/20 hover:border-amber-400 hover:text-white'
                }`}
              >
                {isExploded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                <span>{isExploded ? 'ASSEMBLE' : 'DECONSTRUCT (EXPLODED CAD)'}</span>
              </button>

              {/* PROPERLY FIXED SUBSYSTEM HUD DOCK: Eliminates random floating and overlapping pins */}
              <div className="flex items-center gap-1.5 p-1 rounded-xl bg-black/85 border border-white/15 backdrop-blur-md shadow-xl">
                <span className="text-[9px] text-white/40 uppercase px-1.5 font-bold hidden xl:inline">
                  SUBSYSTEMS:
                </span>
                {currentDiv.hotspots.map((spot) => {
                  const isSelected = selectedHotspotId === spot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        soundEngine.playClick();
                        setSelectedHotspotId(selectedHotspotId === spot.id ? null : spot.id);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold tracking-wider uppercase transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                        isSelected
                          ? 'bg-amber-500 text-black shadow-[0_0_15px_rgba(245,158,11,0.6)] font-black'
                          : 'text-white/70 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-black animate-ping' : 'bg-amber-400'}`} />
                      <span>{spot.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* 360° Auto-Rotate Button */}
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setAutoRotate(prev => !prev);
                }}
                className={`px-3 py-1.5 rounded-lg border font-mono font-bold uppercase transition-all flex items-center gap-1.5 cursor-pointer backdrop-blur-md ${
                  autoRotate
                    ? 'bg-black/70 text-amber-400 border-amber-500/40'
                    : 'bg-black/70 text-white/50 border-white/10 hover:text-white'
                }`}
              >
                <Rotate3d className="w-3.5 h-3.5" />
                <span>{autoRotate ? '360° AUTO ROTATE' : 'MANUAL ORBIT'}</span>
              </button>
            </div>

            {/* DOCKED SUBSYSTEM DIAGNOSTIC HUD CARD (Appears cleanly when 1, 2, or 3 is selected) */}
            {activeHotspot ? (
              <div className="absolute bottom-4 inset-x-4 sm:inset-x-8 z-30 pointer-events-auto animate-fade-in">
                <div className="p-3.5 sm:p-4 rounded-xl bg-black/90 border border-amber-500/50 backdrop-blur-xl shadow-[0_0_30px_rgba(0,0,0,0.8)] text-left flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                      <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-widest">
                        {activeHotspot.label} &bull; SUBSYSTEM DIAGNOSTICS
                      </span>
                    </div>
                    <h4 className="font-anton text-lg sm:text-xl text-white uppercase tracking-wide">
                      {activeHotspot.title}
                    </h4>
                    <p className="font-sans text-xs text-white/80 leading-relaxed max-w-2xl">
                      {activeHotspot.desc}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      soundEngine.playClick();
                      setSelectedHotspotId(null);
                    }}
                    className="p-1 rounded-lg border border-white/20 hover:border-amber-400 text-white/60 hover:text-white bg-white/5 cursor-pointer transition-colors"
                    aria-label="Close subsystem details"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              /* Floating Orbit Hint */
              <div className="absolute bottom-3 inset-x-0 flex items-center justify-center pointer-events-none z-20">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/75 border border-white/15 text-white/60 text-[10px] font-mono backdrop-blur-md shadow-lg">
                  <Crosshair className="w-3.5 h-3.5 text-amber-500 animate-spin" style={{ animationDuration: '8s' }} />
                  <span>SELECT SUBSYSTEM ABOVE OR DRAG TO ORBIT 3D MODEL</span>
                </span>
              </div>
            )}

          </div>

        </div>
      )}

      {/* =======================================================================
          BOTTOM DOCK: VIEW & DIVISION SELECTOR
          User can toggle between CLUB & INSTITUTION and the 3 Divisions
          Lifted slightly above the viewport bottom edge for floating breathing room
          ======================================================================= */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-3 pt-2.5 pb-0.5 mb-0 border-t border-white/10 z-20 pointer-events-auto">
        
        {/* Interactive Division & Institution Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-1 p-1 rounded-xl bg-black/85 border border-white/15 backdrop-blur-xl shadow-xl">
          <span className="text-[9.5px] text-white/40 uppercase px-2 font-bold hidden xl:inline">
            SELECT VIEW:
          </span>

          {/* Primary Club & Institution View Tab */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setSelectedView('institution');
            }}
            className={`px-2.5 py-1.5 rounded-lg text-[10.5px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              selectedView === 'institution'
                ? 'bg-amber-500 text-black shadow-[0_0_15px_rgba(245,158,11,0.4)]'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>CLUB &amp; INSTITUTION</span>
          </button>

          {/* Division 01: Velocis Baja */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setSelectedView('velocis');
              setSelectedHotspotId(null);
            }}
            className={`px-2.5 py-1.5 rounded-lg text-[10.5px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              selectedView === 'velocis'
                ? 'bg-amber-500 text-black shadow-[0_0_15px_rgba(245,158,11,0.4)]'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <Car className="w-3.5 h-3.5" />
            <span>01 &bull; VELOCIS (BAJA)</span>
          </button>

          {/* Division 02: Aeris UAV */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setSelectedView('aeris');
              setSelectedHotspotId(null);
            }}
            className={`px-2.5 py-1.5 rounded-lg text-[10.5px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              selectedView === 'aeris'
                ? 'bg-sky-500 text-black shadow-[0_0_15px_rgba(56,189,248,0.4)]'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <Plane className="w-3.5 h-3.5" />
            <span>02 &bull; AERIS (NIDAR UAV)</span>
          </button>

          {/* Division 03: Ignis RC Car */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setSelectedView('ignis');
              setSelectedHotspotId(null);
            }}
            className={`px-2.5 py-1.5 rounded-lg text-[10.5px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              selectedView === 'ignis'
                ? 'bg-orange-500 text-black shadow-[0_0_15px_rgba(249,115,22,0.4)]'
                : 'text-white/70 hover:text-white hover:bg-white/5'
            }`}
          >
            <Radio className="w-3.5 h-3.5" />
            <span>03 &bull; IGNIS (RC BUGGY)</span>
          </button>
        </div>

      </div>

    </div>
  );
};
