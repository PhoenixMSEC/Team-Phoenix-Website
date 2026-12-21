import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { Volume2, VolumeX, RefreshCw, Cpu, Gauge, Shield, Award, Zap, Camera, Flame, Eye, Trophy, Play, Pause } from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

export const IgnisDriftSimulator: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  // Play / Activation State (Single active game at a time)
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // HUD telemetry state
  const [speed, setSpeed] = useState<number>(0);
  const [motorRpm, setMotorRpm] = useState<number>(0);
  const [driftAngle, setDriftAngle] = useState<number>(0);
  const [driftScore, setDriftScore] = useState<number>(0);
  const [driftMultiplier, setDriftMultiplier] = useState<number>(1);
  const [lapTime, setLapTime] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [cameraMode, setCameraMode] = useState<'CHASE_CLOSE' | 'CHASE_FAR' | 'HOOD' | 'CINEMATIC'>('CHASE_CLOSE');

  // Input tracking
  const keysRef = useRef<{ [key: string]: boolean }>({});

  // Simulation State Ref (True Free-Roaming Rigid Body Drift Physics)
  const simRef = useRef({
    isPlaying: false,
    showcaseAngle: 0,
    pos: new THREE.Vector3(0, 0, 0),
    vel: new THREE.Vector3(0, 0, 0),
    yaw: 0, // car heading (radians)
    bodyPitch: 0,
    bodyRoll: 0,
    speed: 0, // longitudinal speed (m/s)
    lateralVel: 0, // sideways drift velocity (m/s)
    steerAngle: 0, // front wheel angle
    slipAngleDeg: 0,
    driftScore: 0,
    driftMult: 1,
    driftTimer: 0,
    lapTime: 0,
    cameraMode: 'CHASE_CLOSE' as 'CHASE_FAR' | 'CHASE_CLOSE' | 'HOOD' | 'CINEMATIC',
    cameraPos: new THREE.Vector3(0, 8, -16),
    cameraLook: new THREE.Vector3(0, 0, 0),
    scene: null as THREE.Scene | null,
    camera: null as THREE.PerspectiveCamera | null,
    renderer: null as THREE.WebGLRenderer | null,
    car: null as THREE.Group | null,
    chassisMesh: null as THREE.Group | null,
    frontWheelPivots: [] as THREE.Group[],
    wheels: [] as THREE.Mesh[],
    headlights: [] as THREE.SpotLight[],
    brakeLights: [] as THREE.Mesh[],
    underglow: null as THREE.PointLight | null,
    lidarPuck: null as THREE.Mesh | null,
    particlePositions: null as Float32Array | null,
    particleSystem: null as THREE.Points | null
  });

  // Start / Launch Drift Arena
  const handleStartDrive = () => {
    soundEngine.initContext();
    soundEngine.playSuccess();
    simRef.current.isPlaying = true;
    setIsPlaying(true);
  };

  // Pause / Exit to Showcase
  const handlePauseDrive = () => {
    soundEngine.stopRCMotor();
    soundEngine.playClick();
    simRef.current.isPlaying = false;
    setIsPlaying(false);
  };

  // Reset car to starting grid
  const resetCar = () => {
    const s = simRef.current;
    s.pos.set(0, 0, 0);
    s.vel.set(0, 0, 0);
    s.yaw = 0;
    s.speed = 0;
    s.lateralVel = 0;
    s.steerAngle = 0;
    s.slipAngleDeg = 0;
    s.driftScore = 0;
    s.driftMult = 1;
    s.driftTimer = 0;
    s.lapTime = 0;
    setDriftScore(0);
    setDriftMultiplier(1);
    soundEngine.playSuccess();
  };

  // Keyboard Event Listeners (Active ONLY when isPlaying is TRUE)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!simRef.current.isPlaying) return;

      soundEngine.initContext();
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }
      keysRef.current[e.key.toLowerCase()] = true;
      keysRef.current[e.code] = true;

      if (e.key === 'c' || e.key === 'C') {
        const modes: ('CHASE_CLOSE' | 'CHASE_FAR' | 'HOOD' | 'CINEMATIC')[] = [
          'CHASE_CLOSE',
          'CHASE_FAR',
          'HOOD',
          'CINEMATIC'
        ];
        const currentIdx = modes.indexOf(simRef.current.cameraMode);
        const nextCam = modes[(currentIdx + 1) % modes.length];
        simRef.current.cameraMode = nextCam;
        setCameraMode(nextCam);
        soundEngine.playClick();
      } else if (e.key === 'r' || e.key === 'R') {
        resetCar();
      } else if (e.key === 'Escape') {
        handlePauseDrive();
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
      soundEngine.stopRCMotor();
    };
  }, []);

  // Initialize GTA / Asphalt Level Photorealistic Cyber Drift Scene
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 800;
    const height = 520;

    // 1. SCENE WITH NOCTURNAL CYBER ATMOSPHERE
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060810);
    scene.fog = new THREE.FogExp2(0x070c18, 0.0035);
    simRef.current.scene = scene;

    // 2. CAMERA
    const camera = new THREE.PerspectiveCamera(62, width / height, 0.4, 1800);
    camera.position.set(0, 8, -16);
    simRef.current.camera = camera;

    // 3. RENDERER WITH ACES FILMIC POST-PROCESSING & SOFT SHADOWS
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.65;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    simRef.current.renderer = renderer;

    // 4. PHOTOREALISTIC SKY DOME (NOCTURNAL CYBER SKY)
    const skyGeom = new THREE.SphereGeometry(900, 32, 24);
    const sCanvas = document.createElement('canvas');
    sCanvas.width = 512;
    sCanvas.height = 512;
    const sctx = sCanvas.getContext('2d')!;
    const skyGrad = sctx.createLinearGradient(0, 0, 0, 512);
    skyGrad.addColorStop(0, '#03050c'); // Deep night zenith
    skyGrad.addColorStop(0.5, '#081020'); // Mid blue dusk
    skyGrad.addColorStop(0.8, '#0f172a'); // Horizon atmospheric haze
    skyGrad.addColorStop(1, '#0284c7'); // Cyan horizon atmospheric glow
    sctx.fillStyle = skyGrad;
    sctx.fillRect(0, 0, 512, 512);
    const skyTex = new THREE.CanvasTexture(sCanvas);
    const skyDome = new THREE.Mesh(skyGeom, new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide }));
    scene.add(skyDome);

    // 5. LIGHTING SETUP (Atmospheric Night Arena & Stadium Spotlights)
    const ambientLight = new THREE.AmbientLight(0x38bdf8, 0.6);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0x38bdf8, 0x090d16, 0.7);
    scene.add(hemiLight);

    const mainMoon = new THREE.DirectionalLight(0x93c5fd, 2.2);
    mainMoon.position.set(130, 180, -100);
    mainMoon.castShadow = true;
    mainMoon.shadow.mapSize.width = 2048;
    mainMoon.shadow.mapSize.height = 2048;
    mainMoon.shadow.camera.near = 0.5;
    mainMoon.shadow.camera.far = 600;
    mainMoon.shadow.camera.left = -160;
    mainMoon.shadow.camera.right = 160;
    mainMoon.shadow.camera.top = 160;
    mainMoon.shadow.camera.bottom = -160;
    mainMoon.shadow.bias = -0.0003;
    scene.add(mainMoon);

    // Dedicated Key Spotlight on RC Car (Showcase mode)
    const heroSpot = new THREE.SpotLight(0x38bdf8, 6.0, 45, Math.PI / 3, 0.3);
    heroSpot.position.set(6, 18, 10);
    heroSpot.target.position.set(0, 0.8, 0);
    scene.add(heroSpot);
    scene.add(heroSpot.target);

    // 6. 3D DRIFT ARENA (HIGH-RES WET TARMAC, RUMBLE KERBS & PERIMETER WALLS)
    const arenaSize = 450;

    const aCanvas = document.createElement('canvas');
    aCanvas.width = 1024;
    aCanvas.height = 1024;
    const ac = aCanvas.getContext('2d')!;
    ac.fillStyle = '#0a0d14'; // dark wet asphalt
    ac.fillRect(0, 0, 1024, 1024);

    for (let i = 0; i < 9000; i++) {
      ac.fillStyle = Math.random() > 0.5 ? '#141a28' : '#05070a';
      ac.fillRect(Math.random() * 1024, Math.random() * 1024, 2, 2);
    }

    // Grid test markings
    ac.strokeStyle = 'rgba(56, 189, 248, 0.15)';
    ac.lineWidth = 1.5;
    for (let x = 0; x <= 1024; x += 64) {
      ac.beginPath();
      ac.moveTo(x, 0);
      ac.lineTo(x, 1024);
      ac.stroke();
    }
    for (let y = 0; y <= 1024; y += 64) {
      ac.beginPath();
      ac.moveTo(0, y);
      ac.lineTo(1024, y);
      ac.stroke();
    }

    // High-visibility starting grid box
    ac.strokeStyle = '#f59e0b';
    ac.lineWidth = 6;
    ac.strokeRect(460, 460, 104, 104);
    ac.fillStyle = 'rgba(245, 158, 11, 0.2)';
    ac.fillRect(460, 460, 104, 104);

    const tarmacTexture = new THREE.CanvasTexture(aCanvas);
    tarmacTexture.wrapS = THREE.RepeatWrapping;
    tarmacTexture.wrapT = THREE.RepeatWrapping;
    tarmacTexture.repeat.set(14, 14);

    const tarmacGeom = new THREE.PlaneGeometry(arenaSize, arenaSize);
    const tarmacMat = new THREE.MeshStandardMaterial({
      map: tarmacTexture,
      roughness: 0.35, // sleek wet tarmac reflection
      metalness: 0.25
    });
    const tarmac = new THREE.Mesh(tarmacGeom, tarmacMat);
    tarmac.rotation.x = -Math.PI / 2;
    tarmac.receiveShadow = true;
    scene.add(tarmac);

    // Inner Drift Circuit Kerb Ring (Red & White Racing Kerbs)
    const kerbRingGeom = new THREE.RingGeometry(55, 62, 48);
    const kCanvas = document.createElement('canvas');
    kCanvas.width = 512;
    kCanvas.height = 64;
    const kc = kCanvas.getContext('2d')!;
    for (let i = 0; i < 16; i++) {
      kc.fillStyle = i % 2 === 0 ? '#ef4444' : '#ffffff';
      kc.fillRect(i * 32, 0, 32, 64);
    }
    const kerbTexture = new THREE.CanvasTexture(kCanvas);
    kerbTexture.wrapS = THREE.RepeatWrapping;
    kerbTexture.repeat.set(16, 1);
    const kerbMat = new THREE.MeshStandardMaterial({ map: kerbTexture, roughness: 0.4 });
    const kerbRing = new THREE.Mesh(kerbRingGeom, kerbMat);
    kerbRing.rotation.x = -Math.PI / 2;
    kerbRing.position.y = 0.05;
    kerbRing.receiveShadow = true;
    scene.add(kerbRing);

    // Center Arena Monolith with Neon Phoenix Ignis Branding
    const centerTower = new THREE.Mesh(
      new THREE.CylinderGeometry(8, 10, 12, 24),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.85, roughness: 0.25 })
    );
    centerTower.position.set(0, 6, 0);
    centerTower.castShadow = true;
    scene.add(centerTower);

    const centerRingLight = new THREE.Mesh(
      new THREE.TorusGeometry(8.5, 0.4, 12, 32),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 3.5 })
    );
    centerRingLight.rotation.x = Math.PI / 2;
    centerRingLight.position.set(0, 8, 0);
    scene.add(centerRingLight);

    // Perimeter Heavy Steel & Concrete Crash Barriers
    const barrierMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 });
    const neonStripeMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 2.8 });

    const createWallSegment = (x: number, z: number, w: number, d: number) => {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(w, 4.5, d), barrierMat);
      wall.position.set(x, 2.25, z);
      wall.castShadow = true;
      wall.receiveShadow = true;
      scene.add(wall);

      const stripe = new THREE.Mesh(
        new THREE.BoxGeometry(w > d ? w : 0.6, 0.4, d > w ? d : 0.6),
        neonStripeMat
      );
      stripe.position.set(x, 3.8, z);
      scene.add(stripe);
    };

    const half = arenaSize / 2 - 4;
    createWallSegment(0, -half, arenaSize, 3);
    createWallSegment(0, half, arenaSize, 3);
    createWallSegment(-half, 0, 3, arenaSize);
    createWallSegment(half, 0, 3, arenaSize);

    // Four Corner Arena Stadium Floodlight Gantries
    const cornerOffsets = [
      [-120, -120],
      [120, -120],
      [-120, 120],
      [120, 120]
    ];
    for (const [cx, cz] of cornerOffsets) {
      const pole = new THREE.Mesh(
        new THREE.CylinderGeometry(1.2, 1.8, 36, 12),
        new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.85 })
      );
      pole.position.set(cx, 18, cz);
      pole.castShadow = true;
      scene.add(pole);

      const spot = new THREE.SpotLight(0x38bdf8, 6.5, 170, Math.PI / 4, 0.35, 1.2);
      spot.position.set(cx, 35, cz);
      spot.target.position.set(cx * 0.4, 0, cz * 0.4);
      scene.add(spot);
      scene.add(spot.target);
    }

    // -------------------------------------------------------------
    // 7. HIGH-PRECISION 3D DRIFT SUPERCAR (PHOENIX IGNIS WIDEBODY)
    // -------------------------------------------------------------
    const car = new THREE.Group();
    simRef.current.car = car;

    const chassisGroup = new THREE.Group();
    car.add(chassisGroup);
    simRef.current.chassisMesh = chassisGroup;

    // A. Main Sleek Carbon & Aerodynamic Monocoque (Glossy Obsidian Finish)
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x080b12,
      metalness: 0.95,
      roughness: 0.12
    });

    const bodyLower = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.75, 7.2), bodyMat);
    bodyLower.position.y = 0.85;
    bodyLower.castShadow = true;
    chassisGroup.add(bodyLower);

    // B. Cockpit Canopy Glass
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      metalness: 0.9,
      roughness: 0.05,
      transparent: true,
      opacity: 0.75
    });
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.8, 3.5), glassMat);
    canopy.position.set(0, 1.55, -0.4);
    canopy.castShadow = true;
    chassisGroup.add(canopy);

    // C. Carbon Fiber Front Splitter & Dive Planes
    const carbonMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.3, metalness: 0.7 });
    const splitter = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.12, 1.3), carbonMat);
    splitter.position.set(0, 0.4, 3.8);
    splitter.castShadow = true;
    chassisGroup.add(splitter);

    // D. Aggressive Rear GT Swan-Neck Wing
    const wingMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.85, roughness: 0.2 });
    const wingBlade = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.12, 0.95), wingMat);
    wingBlade.position.set(0, 2.25, -3.2);
    wingBlade.castShadow = true;
    chassisGroup.add(wingBlade);

    const strutL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.0, 0.3), carbonMat);
    strutL.position.set(-1.2, 1.7, -3.1);
    strutL.rotation.x = 0.2;
    chassisGroup.add(strutL);

    const strutR = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.0, 0.3), carbonMat);
    strutR.position.set(1.2, 1.7, -3.1);
    strutR.rotation.x = 0.2;
    chassisGroup.add(strutR);

    // E. 360° Rotating LiDAR Puck Sensor (Tactical Robotics Benchmark)
    const lidarPuck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.42, 0.38, 20),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 3.2 })
    );
    lidarPuck.position.set(0, 2.05, -0.4);
    chassisGroup.add(lidarPuck);
    simRef.current.lidarPuck = lidarPuck;

    // F. 4 Deep-Dish Forged Wheels with Racing Slicks
    const tireGeom = new THREE.CylinderGeometry(1.05, 1.05, 0.95, 20);
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x05070a, roughness: 0.75 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.95, roughness: 0.15 });
    const discMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.95, roughness: 0.1 });
    const caliperMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.3 });

    const createDriftWheel = (x: number, y: number, z: number, isFront: boolean) => {
      const pivot = new THREE.Group();
      pivot.position.set(x, y, z);
      car.add(pivot);

      const wheelMesh = new THREE.Mesh(tireGeom, tireMat);
      wheelMesh.rotation.z = Math.PI / 2;
      wheelMesh.castShadow = true;
      pivot.add(wheelMesh);

      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.98, 16), rimMat);
      rim.rotation.z = Math.PI / 2;
      pivot.add(rim);

      const rotor = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.1, 16), discMat);
      rotor.position.x = x > 0 ? -0.35 : 0.35;
      rotor.rotation.z = Math.PI / 2;
      pivot.add(rotor);

      const caliper = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.35, 0.2), caliperMat);
      caliper.position.set(x > 0 ? -0.35 : 0.35, 0.4, 0);
      pivot.add(caliper);

      simRef.current.wheels.push(wheelMesh);
      if (isFront) simRef.current.frontWheelPivots.push(pivot);
      return pivot;
    };

    createDriftWheel(-2.1, 0.9, 2.2, true);
    createDriftWheel(2.1, 0.9, 2.2, true);
    createDriftWheel(-2.2, 0.9, -2.2, false);
    createDriftWheel(2.2, 0.9, -2.2, false);

    // G. Projector Headlights
    const spotL = new THREE.SpotLight(0x38bdf8, 6.0, 140, Math.PI / 4.5, 0.35, 1.2);
    spotL.position.set(-1.3, 0.95, 3.7);
    spotL.target.position.set(-1.3, 0, 50);
    chassisGroup.add(spotL);
    chassisGroup.add(spotL.target);
    simRef.current.headlights.push(spotL);

    const spotR = new THREE.SpotLight(0x38bdf8, 6.0, 140, Math.PI / 4.5, 0.35, 1.2);
    spotR.position.set(1.3, 0.95, 3.7);
    spotR.target.position.set(1.3, 0, 50);
    chassisGroup.add(spotR);
    chassisGroup.add(spotR.target);
    simRef.current.headlights.push(spotR);

    // H. Red LED Brake Light Strip
    const brakeMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 0.6 });
    const brakeStrip = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.22, 0.15), brakeMat);
    brakeStrip.position.set(0, 1.15, -3.6);
    chassisGroup.add(brakeStrip);
    simRef.current.brakeLights.push(brakeStrip);

    // I. Vibrant Neon Cyan Underglow
    const underglow = new THREE.PointLight(0x0284c7, 5.0, 18, 1.2);
    underglow.position.set(0, 0.25, 0);
    chassisGroup.add(underglow);
    simRef.current.underglow = underglow;

    car.position.set(0, 0, 0);
    scene.add(car);

    // 8. 3D DENSE TIRE SMOKE PARTICLE SYSTEM
    const pCount = 300;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = 0;
      pPos[i * 3 + 1] = -50;
      pPos[i * 3 + 2] = 0;
    }
    const pGeom = new THREE.BufferGeometry();
    pGeom.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xe2e8f0,
      size: 3.2,
      transparent: true,
      opacity: 0.65
    });
    const smokeSystem = new THREE.Points(pGeom, pMat);
    scene.add(smokeSystem);
    simRef.current.particleSystem = smokeSystem;
    simRef.current.particlePositions = pPos;

    // 9. ANIMATION, SHOWCASE ORBIT & FREE-ROAMING DRIFT LOOP
    let animationFrameId: number;
    let lastTime = performance.now();
    let smokeIdx = 0;

    const animate = (time: number) => {
      const dt = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;

      const s = simRef.current;
      const keys = keysRef.current;

      if (!s.isPlaying) {
        // =========================================================
        // SHOWCASE PRE-DRIVE TURNTABLE MODE
        // =========================================================
        s.showcaseAngle += 0.45 * dt;
        car.position.set(0, 0.05, 0);
        car.rotation.set(0, s.showcaseAngle, 0);

        if (chassisGroup) {
          chassisGroup.rotation.set(0, 0, 0);
        }

        if (s.lidarPuck) {
          s.lidarPuck.rotation.y += 8 * dt;
        }

        // Camera Orbit around Supercar (Cinematic Hero 3/4 View)
        const camDist = 9.8;
        camera.fov = 48;
        camera.updateProjectionMatrix();
        camera.position.set(
          Math.sin(s.showcaseAngle * 0.5) * camDist,
          3.2,
          Math.cos(s.showcaseAngle * 0.5) * camDist
        );
        camera.lookAt(new THREE.Vector3(0, 1.0, 0));
      } else {
        // =========================================================
        // ACTIVE GTA / ASPHALT DRIFT MODE
        // =========================================================
        const isThrottling = Boolean(keys['w'] || keys['arrowup']);
        const isBraking = Boolean(keys['s'] || keys['arrowdown']);
        const isSteerLeft = Boolean(keys['a'] || keys['arrowleft']);
        const isSteerRight = Boolean(keys['d'] || keys['arrowright']);
        const isHandbrake = Boolean(keys[' ']);

        const maxSteer = 0.54;
        const targetSteer = isSteerLeft ? -maxSteer : isSteerRight ? maxSteer : 0;
        s.steerAngle += (targetSteer - s.steerAngle) * (isSteerLeft || isSteerRight ? 12 * dt : 16 * dt);

        for (const p of s.frontWheelPivots) {
          p.rotation.y = s.steerAngle;
        }

        // Instant Electric Torque
        const topSpeed = 38.0; // m/s (≈ 137 km/h)
        const accelRate = 22.0;

        if (isThrottling) {
          s.speed = Math.min(topSpeed, s.speed + accelRate * dt);
        } else if (isBraking) {
          if (s.speed > 1.0) {
            s.speed = Math.max(0, s.speed - 32.0 * dt);
          } else if (s.speed < -0.5) {
            s.speed = Math.min(0, s.speed + 32.0 * dt);
          } else {
            s.speed = Math.max(-10.0, s.speed - 12.0 * dt);
          }
        } else {
          s.speed *= 0.985;
        }

        if (isHandbrake) {
          s.speed *= 0.96;
        }

        for (const bl of s.brakeLights) {
          (bl.material as THREE.MeshStandardMaterial).emissiveIntensity = isBraking ? 3.5 : 0.6;
        }

        // Drift Dynamics
        const wheelbase = 2.4;
        const speedAbs = Math.abs(s.speed);
        const isDriftTriggered = Boolean(
          (isHandbrake && speedAbs > 6.0) ||
          (Math.abs(s.steerAngle) > 0.28 && speedAbs > 14.0)
        );

        const driftMult = isDriftTriggered ? 2.4 : 1.0;
        const turnRate = (s.speed / wheelbase) * Math.tan(s.steerAngle) * driftMult;
        s.yaw += turnRate * dt;

        const forwardX = Math.sin(s.yaw) * s.speed;
        const forwardZ = Math.cos(s.yaw) * s.speed;

        const lateralGrip = isDriftTriggered ? 0.82 : 0.95;
        s.vel.x = s.vel.x * lateralGrip + forwardX * (1 - lateralGrip);
        s.vel.z = s.vel.z * lateralGrip + forwardZ * (1 - lateralGrip);

        const motionAngle = Math.atan2(s.vel.x, s.vel.z);
        let angleDiff = Math.abs(motionAngle - s.yaw);
        while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
        angleDiff = Math.abs(angleDiff);

        const slipDeg = speedAbs > 4.0 ? Math.min(55, Math.round(angleDiff * (180 / Math.PI))) : 0;
        s.slipAngleDeg = slipDeg;
        setDriftAngle(slipDeg);

        s.pos.x += s.vel.x * dt;
        s.pos.z += s.vel.z * dt;

        // Arena boundary
        const arenaLimit = arenaSize / 2 - 8;
        if (Math.abs(s.pos.x) > arenaLimit) {
          s.pos.x = Math.sign(s.pos.x) * arenaLimit;
          s.vel.x *= -0.4;
          soundEngine.playClick();
        }
        if (Math.abs(s.pos.z) > arenaLimit) {
          s.pos.z = Math.sign(s.pos.z) * arenaLimit;
          s.vel.z *= -0.4;
          soundEngine.playClick();
        }

        // Scoring
        if (slipDeg > 15 && speedAbs > 8.0) {
          s.driftTimer += dt;
          s.driftMult = Math.min(5, 1 + Math.floor(s.driftTimer * 1.5));
          s.driftScore += Math.round(slipDeg * s.driftMult * dt * 10);
          setDriftScore(s.driftScore);
          setDriftMultiplier(s.driftMult);
        } else {
          s.driftTimer = Math.max(0, s.driftTimer - dt * 2);
        }

        // Pitch & Roll
        const targetPitch = isBraking ? -0.06 : isThrottling ? 0.04 : 0;
        s.bodyPitch += (targetPitch - s.bodyPitch) * 0.25;

        const targetRoll = -s.steerAngle * (speedAbs / 30) * 0.22;
        s.bodyRoll += (targetRoll - s.bodyRoll) * 0.25;

        car.position.copy(s.pos);
        car.rotation.set(0, s.yaw, 0);

        if (chassisGroup) {
          chassisGroup.rotation.x = s.bodyPitch;
          chassisGroup.rotation.z = s.bodyRoll;
        }

        if (s.lidarPuck) {
          s.lidarPuck.rotation.y += 18 * dt;
        }

        // Spin Wheels
        const wheelCircumference = Math.PI * 2.1;
        const wheelAngularSpeed = (s.speed / wheelCircumference) * Math.PI * 2 * dt;
        for (const w of s.wheels) {
          w.rotation.x += wheelAngularSpeed;
        }

        // Tire Smoke
        if (slipDeg > 12 && speedAbs > 5.0 && s.particlePositions) {
          const rearLeftX = s.pos.x - Math.sin(s.yaw) * 2.4 - Math.cos(s.yaw) * 1.4;
          const rearLeftZ = s.pos.z - Math.cos(s.yaw) * 2.4 + Math.sin(s.yaw) * 1.4;
          const rearRightX = s.pos.x - Math.sin(s.yaw) * 2.4 + Math.cos(s.yaw) * 1.4;
          const rearRightZ = s.pos.z - Math.cos(s.yaw) * 2.4 - Math.sin(s.yaw) * 1.4;

          pPos[smokeIdx * 3] = (smokeIdx % 2 === 0 ? rearLeftX : rearRightX) + (Math.random() - 0.5) * 0.6;
          pPos[smokeIdx * 3 + 1] = 0.4 + Math.random() * 0.8;
          pPos[smokeIdx * 3 + 2] = (smokeIdx % 2 === 0 ? rearLeftZ : rearRightZ) + (Math.random() - 0.5) * 0.6;
          smokeIdx = (smokeIdx + 1) % pCount;
          pGeom.attributes.position.needsUpdate = true;
        }

        const kmh = Math.round(speedAbs * 3.6);
        setSpeed(kmh);
        const motorRpmVal = Math.round((speedAbs / topSpeed) * 31500 + (isThrottling ? 2200 : 0));
        setMotorRpm(motorRpmVal);

        if (!isMuted) {
          const speedRatio = Math.min(1, speedAbs / topSpeed);
          soundEngine.setRCAudio(speedRatio, isThrottling, slipDeg > 15);
        }

        // Dynamic Chase Camera with Drift Swing
        const targetFov = s.cameraMode === 'CHASE_FAR' ? 74 : 64 + (kmh / 140) * 16;
        camera.fov += (targetFov - camera.fov) * 0.1;
        camera.updateProjectionMatrix();

        if (s.cameraMode === 'CHASE_CLOSE' || s.cameraMode === 'CHASE_FAR') {
          const dist = s.cameraMode === 'CHASE_FAR' ? 14.5 : 9.5;
          const height = s.cameraMode === 'CHASE_FAR' ? 5.2 : 3.6;

          const driftCamAngle = s.yaw - (s.steerAngle * 0.35);
          const idealCamPos = new THREE.Vector3(
            s.pos.x - Math.sin(driftCamAngle) * dist,
            s.pos.y + height,
            s.pos.z - Math.cos(driftCamAngle) * dist
          );

          s.cameraPos.lerp(idealCamPos, 0.2);
          camera.position.copy(s.cameraPos);

          const lookTarget = new THREE.Vector3(
            s.pos.x + Math.sin(s.yaw) * 8,
            s.pos.y + 1.2,
            s.pos.z + Math.cos(s.yaw) * 8
          );
          s.cameraLook.lerp(lookTarget, 0.22);
          camera.lookAt(s.cameraLook);
        } else if (s.cameraMode === 'HOOD') {
          camera.position.set(
            s.pos.x + Math.sin(s.yaw) * 0.8,
            s.pos.y + 1.8,
            s.pos.z + Math.cos(s.yaw) * 0.8
          );
          camera.lookAt(
            s.pos.x + Math.sin(s.yaw) * 30,
            s.pos.y + 1.2,
            s.pos.z + Math.cos(s.yaw) * 30
          );
        } else {
          // Orbit
          const orbAngle = time * 0.0006;
          camera.position.set(
            s.pos.x + Math.sin(orbAngle) * 22,
            s.pos.y + 9,
            s.pos.z + Math.cos(orbAngle) * 22
          );
          camera.lookAt(s.pos);
        }

        s.lapTime += dt;
        setLapTime(Math.round(s.lapTime * 10) / 10);
      }

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    const handleResize = () => {
      if (container && renderer && camera) {
        const newW = container.clientWidth || 800;
        camera.aspect = newW / height;
        camera.updateProjectionMatrix();
        renderer.setSize(newW, height);
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      soundEngine.stopRCMotor();
      renderer.dispose();
      container.innerHTML = '';
    };
  }, [isMuted]);

  return (
    <div className="relative w-full rounded-2xl overflow-hidden bg-[#07090e] border-2 border-orange-500/50 shadow-[0_0_60px_rgba(249,115,22,0.3)] select-none font-mono">
      {/* 3D WebGL Canvas Mount */}
      <div ref={mountRef} className="w-full h-[520px] block cursor-pointer" />

      {/* =========================================================================
          SHOWCASE PRE-DRIVE OVERLAY (WHEN NOT PLAYING)
          ========================================================================= */}
      {!isPlaying && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-between p-6 z-20 pointer-events-none">
          {/* Top Spec Card */}
          <div className="flex items-start justify-between">
            <div className="p-3.5 rounded-xl bg-black/85 backdrop-blur-md border border-orange-500/40 text-left space-y-1 shadow-2xl pointer-events-auto">
              <span className="text-[10px] text-orange-400 font-bold uppercase tracking-widest block font-mono">
                PHOENIX IGNIS - 1:10 CYBER DRIFT RC &amp; SLAM
              </span>
              <h2 className="font-anton text-2xl sm:text-3xl text-white uppercase tracking-wide">
                TACTICAL MOBILE ROBOTICS<span className="text-orange-400">.</span>
              </h2>
              <div className="flex items-center gap-3 text-[11px] text-white/70 font-sans pt-1">
                <span>• 32,000 RPM Brushless Motor</span>
                <span>• 360° RPLiDAR SLAM</span>
                <span>• Electronic Drift Vectoring</span>
              </div>
            </div>

            <div className="px-3 py-1.5 rounded-lg bg-orange-500/20 text-orange-300 border border-orange-500/50 text-[10px] font-bold uppercase tracking-widest pointer-events-auto">
              STANDBY - 3D SHOWCASE
            </div>
          </div>

          {/* Center Play Button Callout */}
          <div className="flex flex-col items-center justify-center space-y-3 pointer-events-auto">
            <button
              type="button"
              onClick={handleStartDrive}
              className="px-8 py-4 rounded-2xl bg-orange-500 hover:bg-white text-black font-anton text-xl uppercase tracking-wider transition-all duration-300 shadow-[0_0_40px_rgba(249,115,22,0.7)] flex items-center gap-3 cursor-pointer transform hover:scale-105 active:scale-95 animate-pulse hover:animate-none"
            >
              <Play className="w-6 h-6 fill-black" />
              <span>LAUNCH CYBER DRIFT SIMULATOR</span>
            </button>
            <p className="font-mono text-xs text-white/80 bg-black/80 px-4 py-1.5 rounded-full border border-white/15">
              Click to activate keyboard controls &amp; execute high-speed power slide drifts
            </p>
          </div>

          {/* Bottom Quick Controls Overview */}
          <div className="p-3 rounded-xl bg-black/80 backdrop-blur-md border border-white/15 flex flex-wrap items-center justify-between gap-3 text-[11px] text-white/70 pointer-events-auto">
            <div className="flex items-center gap-2">
              <span className="text-orange-400 font-bold font-mono">CONTROLS:</span>
              <span>W/S (Electric Throttle/Reverse) • A/D (Steer) • SPACE (E-Brake Drift) • C (Camera) • R (Reset)</span>
            </div>
            <span className="text-orange-400 font-mono font-bold">ASPHALT / NFS DRIFT PHYSICS</span>
          </div>
        </div>
      )}

      {/* =========================================================================
          ACTIVE DRIFTING HUD OVERLAY (WHEN PLAYING)
          ========================================================================= */}
      {isPlaying && (
        <>
          {/* Top Left Drift Telemetry */}
          <div className="absolute top-4 left-4 p-3.5 rounded-xl bg-black/85 backdrop-blur-md border border-orange-500/40 text-left space-y-1 shadow-2xl">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-orange-400 font-bold uppercase tracking-widest">
                IGNIS - DRIFT TELEMETRY
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>

            <div className="flex items-baseline gap-3">
              <span className="font-anton text-4xl text-white tracking-wide">
                {speed} <span className="text-xs font-mono text-orange-400">KM/H</span>
              </span>
              <span className="font-anton text-2xl text-sky-400">
                {motorRpm.toLocaleString()} <span className="text-xs font-mono text-white/60">RPM</span>
              </span>
            </div>

            {/* Drift Multiplier & Angle Gauge */}
            <div className="flex items-center gap-3 pt-1">
              <div className="flex items-center gap-1.5">
                <Flame className={`w-4 h-4 ${driftAngle > 15 ? 'text-orange-500 animate-pulse' : 'text-white/30'}`} />
                <span className="text-xs font-anton text-orange-400">
                  {driftAngle}° SLIP
                </span>
              </div>

              <div className="flex items-center gap-1 bg-orange-500/20 px-2 py-0.5 rounded border border-orange-500/40">
                <span className="text-[10px] text-orange-300 font-bold">MULT:</span>
                <span className="text-xs font-anton text-white">x{driftMultiplier}</span>
              </div>
            </div>
          </div>

          {/* Top Right Score & Pause Button */}
          <div className="absolute top-4 right-4 flex items-start gap-2">
            <div className="p-3.5 rounded-xl bg-black/85 backdrop-blur-md border border-orange-500/40 text-right space-y-1 shadow-2xl">
              <div className="flex items-center justify-end gap-1.5 text-amber-400">
                <Trophy className="w-4 h-4" />
                <span className="font-anton text-2xl text-white tracking-wide">
                  {driftScore.toLocaleString()} <span className="text-xs font-mono text-amber-400">PTS</span>
                </span>
              </div>
              <span className="text-[9px] text-white/60 block font-mono">
                TIME: {lapTime.toFixed(1)}s
              </span>
              <span className="text-[10px] text-sky-400 font-bold block">
                VIEW: {cameraMode} [C]
              </span>
            </div>

            <button
              type="button"
              onClick={handlePauseDrive}
              className="p-3 rounded-xl bg-black/85 backdrop-blur-md border border-red-500/40 text-red-400 hover:bg-red-500 hover:text-white transition-all cursor-pointer shadow-xl flex items-center gap-1.5"
              title="Pause & Exit to Showcase (ESC)"
            >
              <Pause className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase">PAUSE</span>
            </button>
          </div>

          {/* Bottom Control Bar */}
          <div className="p-3 bg-[#0a0d14]/95 border-t border-orange-500/40 flex flex-wrap items-center justify-between gap-3 text-xs">
            {/* Controls Instructions */}
            <div className="flex flex-wrap items-center gap-2 text-[11px] text-white/80">
              <span className="px-2 py-0.5 rounded bg-orange-500/20 text-orange-400 border border-orange-500/40 font-bold">
                W / S
              </span>
              <span className="text-white/60">Throttle / Reverse</span>
              <span className="text-white/30">•</span>
              <span className="px-2 py-0.5 rounded bg-orange-500/20 text-orange-400 border border-orange-500/40 font-bold">
                A / D
              </span>
              <span className="text-white/60">Steer</span>
              <span className="text-white/30">•</span>
              <span className="px-2 py-0.5 rounded bg-orange-500/20 text-orange-400 border border-orange-500/40 font-bold">
                SPACE
              </span>
              <span className="text-orange-300 font-bold">E-Brake Drift Slide</span>
              <span className="text-white/30">•</span>
              <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-400 border border-sky-500/40 font-bold">
                C
              </span>
              <span className="text-white/60">Camera</span>
              <span className="text-white/30">•</span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-bold">
                R
              </span>
              <span className="text-white/60">Reset</span>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={resetCar}
                className="px-2.5 py-1.5 rounded bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/20 transition-all flex items-center gap-1 cursor-pointer text-xs"
                title="Reset to Grid (R)"
              >
                <RefreshCw className="w-3.5 h-3.5 text-orange-400" />
                <span className="text-[10px]">RESET</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const modes: ('CHASE_CLOSE' | 'CHASE_FAR' | 'HOOD' | 'CINEMATIC')[] = [
                    'CHASE_CLOSE',
                    'CHASE_FAR',
                    'HOOD',
                    'CINEMATIC'
                  ];
                  const currentIdx = modes.indexOf(simRef.current.cameraMode);
                  const nextCam = modes[(currentIdx + 1) % modes.length];
                  simRef.current.cameraMode = nextCam;
                  setCameraMode(nextCam);
                  soundEngine.playClick();
                }}
                className="px-2.5 py-1.5 rounded bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/20 transition-all flex items-center gap-1 cursor-pointer text-xs"
                title="Switch Camera View (C)"
              >
                <Camera className="w-3.5 h-3.5 text-orange-400" />
                <span className="text-[10px]">{cameraMode}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const muted = soundEngine.toggleMute();
                  setIsMuted(muted);
                }}
                className="px-2.5 py-1.5 rounded bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/20 transition-all flex items-center gap-1 cursor-pointer text-xs"
                title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5 text-orange-400" />}
                <span className="text-[10px]">{isMuted ? 'MUTED' : 'AUDIO ACTIVE'}</span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
