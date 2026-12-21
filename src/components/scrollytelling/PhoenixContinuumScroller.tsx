import React, { useEffect, useRef, useState } from 'react';
import { 
  Flame, 
  Compass, 
  Cpu, 
  ArrowRight, 
  ChevronRight, 
  Activity, 
  Gauge, 
  Sliders, 
  Layers,
  Sparkles,
  Mouse
} from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

interface PhoenixContinuumScrollerProps {
  onNavigateDivision: (divisionId: string) => void;
}

export const PhoenixContinuumScroller: React.FC<PhoenixContinuumScrollerProps> = ({
  onNavigateDivision
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Scroll Progress (0.00 to 1.00)
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [activeChapter, setActiveChapter] = useState<'velocis' | 'aeris' | 'ignis'>('velocis');

  // Internal physics & rendering state
  const stateRef = useRef({
    progress: 0,
    prevProgress: 0,
    speed: 0,
    time: 0,
    // Baja particles
    dirtParticles: [] as { x: number; y: number; vx: number; vy: number; size: number; alpha: number; color: string }[],
    // Drone particles (downwash air)
    airParticles: [] as { x: number; y: number; vx: number; vy: number; size: number; alpha: number }[],
    // RC smoke particles & skidmarks
    smokeParticles: [] as { x: number; y: number; vx: number; vy: number; size: number; alpha: number }[],
    skidMarks: [] as { x1: number; y1: number; x2: number; y2: number; alpha: number }[],
    lastIgnisPos: { x: 0, y: 0 }
  });

  // Track window scroll inside pinned container
  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;

      if (totalScrollable > 0) {
        const currentScrolled = -rect.top;
        const p = Math.min(1, Math.max(0, currentScrolled / totalScrollable));
        setScrollProgress(p);
        stateRef.current.progress = p;

        // Determine active chapter
        if (p < 0.38) {
          setActiveChapter('velocis');
        } else if (p < 0.72) {
          setActiveChapter('aeris');
        } else {
          setActiveChapter('ignis');
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Jump to Chapter Helper
  const jumpToChapter = (chapter: 'velocis' | 'aeris' | 'ignis') => {
    const container = containerRef.current;
    if (!container) return;

    soundEngine.playClick();
    const rect = container.getBoundingClientRect();
    const containerTop = window.scrollY + rect.top;
    const totalScrollable = rect.height - window.innerHeight;

    let targetP = 0.05;
    if (chapter === 'velocis') targetP = 0.15;
    if (chapter === 'aeris') targetP = 0.52;
    if (chapter === 'ignis') targetP = 0.85;

    window.scrollTo({
      top: containerTop + totalScrollable * targetP,
      behavior: 'smooth'
    });
  };

  // 60 FPS Render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const render = () => {
      const state = stateRef.current;
      const w = canvas.width;
      const h = canvas.height;

      state.time += 0.03;
      const p = state.progress;

      // Scroll speed delta (tracks scrolling momentum)
      const scrollDelta = Math.abs(p - state.prevProgress);
      state.prevProgress = p;
      state.speed = 0.015 + scrollDelta * 12;

      ctx.clearRect(0, 0, w, h);

      // =============================================================
      // SCENE 1: PHOENIX VELOCIS (Progress 0.00 to 0.40)
      // BAJA ALL-TERRAIN RUNNER & DOUBLE-WISHBONE KINEMATICS
      // =============================================================
      if (p <= 0.42) {
        const velocisAlpha = p < 0.34 ? 1 : Math.max(0, 1 - (p - 0.34) / 0.08);

        ctx.save();
        ctx.globalAlpha = velocisAlpha;

        // Sunset / Dusty Desert Sky
        const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.6);
        skyGrad.addColorStop(0, '#12141A');
        skyGrad.addColorStop(0.6, '#3A1E14');
        skyGrad.addColorStop(1, '#8C3818');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, w, h);

        // Distant Mesa / Canyon Silhouettes
        ctx.fillStyle = '#1D1310';
        ctx.beginPath();
        ctx.moveTo(0, h * 0.52);
        ctx.lineTo(w * 0.2, h * 0.48);
        ctx.lineTo(w * 0.45, h * 0.50);
        ctx.lineTo(w * 0.7, h * 0.45);
        ctx.lineTo(w, h * 0.52);
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fill();

        // Dynamic Undulating Hill Terrain
        const groundGrad = ctx.createLinearGradient(0, h * 0.5, 0, h);
        groundGrad.addColorStop(0, '#3A2016');
        groundGrad.addColorStop(0.3, '#2A160F');
        groundGrad.addColorStop(1, '#150B07');
        ctx.fillStyle = groundGrad;

        // Terrain function: y = f(x, time)
        const terrainOffset = p * 4500 + state.time * 40;
        const getTerrainY = (screenX: number) => {
          const worldX = screenX + terrainOffset;
          return h * 0.68 + Math.sin(worldX * 0.0035) * 45 + Math.cos(worldX * 0.008) * 18;
        };

        ctx.beginPath();
        ctx.moveTo(0, h);
        ctx.lineTo(0, getTerrainY(0));
        for (let x = 0; x <= w; x += 15) {
          ctx.lineTo(x, getTerrainY(x));
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fill();

        // -----------------------------------------------------------
        // DRAW BAJA ALL-TERRAIN SPACE-FRAME RACER
        // -----------------------------------------------------------
        // Vehicle screen position
        const carX = w * 0.38 + (p * 0.6 * w * 0.2); // progresses forward slightly
        const groundAtRear = getTerrainY(carX - 60);
        const groundAtFront = getTerrainY(carX + 60);
        const groundUnderCar = (groundAtRear + groundAtFront) * 0.5;

        // Slope angle of chassis
        const carSlope = Math.atan2(groundAtFront - groundAtRear, 120);

        // Dynamic suspension compression (spring bounce)
        const bounce = Math.sin(state.time * 8 + p * 30) * 8 * Math.min(1, state.speed * 8);

        ctx.save();
        ctx.translate(carX, groundUnderCar - 42 + bounce);
        ctx.rotate(carSlope);

        const carLen = 140;
        const carH = 75;

        // Rear & Front Knobby Off-Road Wheels
        const drawKnobbyWheel = (wx: number, wy: number) => {
          ctx.save();
          ctx.translate(wx, wy);
          ctx.rotate(terrainOffset * 0.06);

          // Tire shadow
          ctx.fillStyle = 'rgba(0,0,0,0.85)';
          ctx.beginPath();
          ctx.ellipse(0, 22, 24, 7, 0, 0, Math.PI * 2);
          ctx.fill();

          // Black rubber tire
          ctx.fillStyle = '#14161A';
          ctx.strokeStyle = '#282C34';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(0, 0, 24, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Knobby tread lugs
          ctx.fillStyle = '#0F1014';
          for (let lug = 0; lug < 8; lug++) {
            const rad = (lug * Math.PI) / 4;
            ctx.fillRect(Math.cos(rad) * 22 - 3, Math.sin(rad) * 22 - 3, 6, 6);
          }

          // Orange Beadlock Rim
          ctx.fillStyle = '#F26A21';
          ctx.beginPath();
          ctx.arc(0, 0, 13, 0, Math.PI * 2);
          ctx.fill();

          // Hub nut
          ctx.fillStyle = '#F7F6F2';
          ctx.beginPath();
          ctx.arc(0, 0, 4, 0, Math.PI * 2);
          ctx.fill();

          ctx.restore();
        };

        // Draw rear and front wheels
        drawKnobbyWheel(-52, 28);
        drawKnobbyWheel(52, 28);

        // Double-Wishbone & Damper Coilovers (Connecting wheels to chassis)
        ctx.strokeStyle = '#EF4444';
        ctx.lineWidth = 4;
        // Rear shock
        ctx.beginPath();
        ctx.moveTo(-52, 28);
        ctx.lineTo(-32, -8);
        ctx.stroke();
        // Front shock
        ctx.beginPath();
        ctx.moveTo(52, 28);
        ctx.lineTo(34, -8);
        ctx.stroke();

        // High-Strength Space-Frame Tubular Roll Cage
        ctx.strokeStyle = '#F26A21';
        ctx.lineWidth = 3.5;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';

        ctx.beginPath();
        // Base skid plate
        ctx.moveTo(-60, 10);
        ctx.lineTo(60, 10);
        // Front nose / bumper
        ctx.lineTo(75, 4);
        ctx.lineTo(60, -12);
        // Hood line
        ctx.lineTo(15, -16);
        // A-pillar to Roof
        ctx.lineTo(-8, -carH * 0.65);
        ctx.lineTo(-44, -carH * 0.65);
        // B-pillar to Rear
        ctx.lineTo(-65, -8);
        ctx.lineTo(-60, 10);
        ctx.stroke();

        // Internal cross bracing (TIG welded roll cage triangulation)
        ctx.strokeStyle = '#D97706';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(15, -16);
        ctx.lineTo(-44, -carH * 0.65);
        ctx.moveTo(-8, -carH * 0.65);
        ctx.lineTo(-32, 10);
        ctx.moveTo(-44, -carH * 0.65);
        ctx.lineTo(-60, 10);
        ctx.stroke();

        // Driver Helmet
        ctx.fillStyle = '#F7F6F2';
        ctx.beginPath();
        ctx.arc(-22, -carH * 0.35, 10, 0, Math.PI * 2);
        ctx.fill();
        // Dark Visor
        ctx.fillStyle = '#111215';
        ctx.fillRect(-18, -carH * 0.38, 7, 7);

        // LED Roof Light Bar
        ctx.fillStyle = '#FFEAA7';
        ctx.fillRect(-8, -carH * 0.68, 28, 4);

        // Headlight beam projection onto dirt
        const lightGrad = ctx.createRadialGradient(75, 0, 10, 240, 20, 140);
        lightGrad.addColorStop(0, 'rgba(255, 235, 160, 0.45)');
        lightGrad.addColorStop(0.7, 'rgba(242, 106, 33, 0.12)');
        lightGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = lightGrad;
        ctx.beginPath();
        ctx.moveTo(75, 0);
        ctx.lineTo(260, -30);
        ctx.lineTo(260, 60);
        ctx.closePath();
        ctx.fill();

        ctx.restore(); // End Baja car

        // -----------------------------------------------------------
        // DIRT & ROOST DUST PARTICLES
        // -----------------------------------------------------------
        if (state.dirtParticles.length < 50) {
          state.dirtParticles.push({
            x: carX - 58,
            y: groundAtRear + 15,
            vx: -Math.random() * 5 - 2,
            vy: -Math.random() * 4 - 1,
            size: Math.random() * 8 + 4,
            alpha: 0.6,
            color: Math.random() > 0.4 ? 'rgba(180, 83, 9,' : 'rgba(120, 53, 15,'
          });
        }

        for (let i = state.dirtParticles.length - 1; i >= 0; i--) {
          const dp = state.dirtParticles[i];
          dp.x += dp.vx;
          dp.y += dp.vy;
          dp.vy += 0.15; // gravity
          dp.size += 0.25;
          dp.alpha -= 0.015;

          if (dp.alpha <= 0) {
            state.dirtParticles.splice(i, 1);
            continue;
          }

          ctx.fillStyle = `${dp.color} ${dp.alpha})`;
          ctx.beginPath();
          ctx.arc(dp.x, dp.y, dp.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore(); // End Velocis
      }

      // =============================================================
      // SCENE 2: PHOENIX AERIS (Progress 0.35 to 0.75)
      // AUTONOMOUS UAV AERIAL SYSTEMS & PERCHING MECHANISMS
      // =============================================================
      if (p >= 0.32 && p <= 0.76) {
        // Smooth cross-fade alpha in and out
        let aerisAlpha = 1;
        if (p < 0.42) {
          aerisAlpha = (p - 0.32) / 0.10;
        } else if (p > 0.68) {
          aerisAlpha = Math.max(0, 1 - (p - 0.68) / 0.08);
        }

        ctx.save();
        ctx.globalAlpha = aerisAlpha;

        // Vast Twilight / High Altitude Sky Gradient
        const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
        skyGrad.addColorStop(0, '#0A0F1D');
        skyGrad.addColorStop(0.4, '#0F1D38');
        skyGrad.addColorStop(0.7, '#1E293B');
        skyGrad.addColorStop(1, '#38BDF8/20');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, w, h);

        // Atmospheric Cloud Layers passing below
        ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
        for (let c = 0; c < 5; c++) {
          const cx = ((state.time * 20 + c * 320) % (w + 400)) - 200;
          const cy = h * 0.7 + Math.sin(c + state.time * 0.5) * 30;
          ctx.beginPath();
          ctx.ellipse(cx, cy, 140, 32, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        // Radar / Telemetry Grid Rings in Background
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
        ctx.lineWidth = 1;
        const radarCenterX = w * 0.5;
        const radarCenterY = h * 0.48;
        for (let r = 1; r <= 4; r++) {
          ctx.beginPath();
          ctx.arc(radarCenterX, radarCenterY, r * 90, 0, Math.PI * 2);
          ctx.stroke();
        }

        // -----------------------------------------------------------
        // DRAW AUTONOMOUS QUADROTOR UAV DRONE
        // -----------------------------------------------------------
        // Drone screen trajectory
        const droneProg = (p - 0.35) / 0.35; // 0 to 1
        const droneX = w * 0.5 + Math.sin(state.time * 1.5) * 45;
        const droneY = h * 0.52 - Math.sin(droneProg * Math.PI) * 75; // swoops up & levels

        // Drone pitch/roll banking angle
        const bankAngle = Math.sin(state.time * 2.2) * 0.14;

        ctx.save();
        ctx.translate(droneX, droneY);
        ctx.rotate(bankAngle);

        const armSpan = 150;

        // Carbon-Fiber X-Airframe Arms
        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(-armSpan * 0.5, -armSpan * 0.3);
        ctx.lineTo(armSpan * 0.5, armSpan * 0.3);
        ctx.moveTo(-armSpan * 0.5, armSpan * 0.3);
        ctx.lineTo(armSpan * 0.5, -armSpan * 0.3);
        ctx.stroke();

        // Arm Accent Pinstripes (Sky Blue #38BDF8)
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // 4 Brushless Motor Pods & Spinning Rotor Discs
        const drawRotor = (rx: number, ry: number) => {
          ctx.save();
          ctx.translate(rx, ry);

          // Motor Can
          ctx.fillStyle = '#0F172A';
          ctx.strokeStyle = '#38BDF8';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(0, 0, 9, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Spinning Propeller Disc (Stroboscopic Motion Blur)
          ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
          ctx.beginPath();
          ctx.ellipse(0, 0, 48, 12, state.time * 15, 0, Math.PI * 2);
          ctx.fill();

          // Rotor tip LED
          ctx.fillStyle = '#38BDF8';
          ctx.beginPath();
          ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.restore();
        };

        drawRotor(-armSpan * 0.5, -armSpan * 0.3);
        drawRotor(armSpan * 0.5, -armSpan * 0.3);
        drawRotor(-armSpan * 0.5, armSpan * 0.3);
        drawRotor(armSpan * 0.5, armSpan * 0.3);

        // Central Avionics Fuselage Pod
        ctx.fillStyle = '#0F172A';
        ctx.strokeStyle = '#F26A21';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-24, -20, 48, 40, 8);
        ctx.fill();
        ctx.stroke();

        // Status LED Beacon (Blinking green/orange)
        const isBeaconOn = Math.floor(Date.now() / 250) % 2 === 0;
        ctx.fillStyle = isBeaconOn ? '#38BDF8' : '#F26A21';
        ctx.beginPath();
        ctx.arc(0, 0, 4, 0, Math.PI * 2);
        ctx.fill();

        // Underactuated Perching Claw Mechanism (Deployed below fuselage)
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 3;
        // Claw arm 1
        ctx.beginPath();
        ctx.moveTo(-10, 18);
        ctx.lineTo(-18, 38);
        ctx.lineTo(-8, 48);
        ctx.stroke();
        // Claw arm 2
        ctx.beginPath();
        ctx.moveTo(10, 18);
        ctx.lineTo(18, 38);
        ctx.lineTo(8, 48);
        ctx.stroke();

        ctx.restore(); // End Drone

        // Downwash Airflow Particles
        if (state.airParticles.length < 40) {
          state.airParticles.push({
            x: droneX + (Math.random() - 0.5) * armSpan,
            y: droneY + 25,
            vx: (Math.random() - 0.5) * 2,
            vy: Math.random() * 5 + 3,
            size: Math.random() * 4 + 2,
            alpha: 0.5
          });
        }

        for (let i = state.airParticles.length - 1; i >= 0; i--) {
          const ap = state.airParticles[i];
          ap.x += ap.vx;
          ap.y += ap.vy;
          ap.alpha -= 0.02;

          if (ap.alpha <= 0) {
            state.airParticles.splice(i, 1);
            continue;
          }

          ctx.fillStyle = `rgba(56, 189, 248, ${ap.alpha})`;
          ctx.beginPath();
          ctx.arc(ap.x, ap.y, ap.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore(); // End Aeris
      }

      // =============================================================
      // SCENE 3: PHOENIX IGNIS (Progress 0.68 to 1.00)
      // 1:10 SCALE RC DRIFT KINEMATICS & GLOWING PCB TRACES
      // =============================================================
      if (p >= 0.65) {
        const ignisAlpha = p < 0.75 ? (p - 0.65) / 0.10 : 1;

        ctx.save();
        ctx.globalAlpha = ignisAlpha;

        // Dark High-Tech Asphalt & Carbon Testbed
        ctx.fillStyle = '#0F1014';
        ctx.fillRect(0, 0, w, h);

        // Glowing PCB Circuit Traces beneath the track
        ctx.strokeStyle = 'rgba(242, 106, 33, 0.18)';
        ctx.lineWidth = 2;
        const traceSpacing = 65;
        for (let tx = 0; tx < w; tx += traceSpacing) {
          ctx.beginPath();
          ctx.moveTo(tx, 0);
          ctx.lineTo(tx, h * 0.4);
          ctx.lineTo(tx + 40, h * 0.6);
          ctx.lineTo(tx + 40, h);
          ctx.stroke();

          // SMT Pads on intersections
          ctx.fillStyle = 'rgba(242, 106, 33, 0.45)';
          ctx.beginPath();
          ctx.arc(tx + 40, h * 0.6, 3, 0, Math.PI * 2);
          ctx.fill();
        }

        // Circuit Data Pulses (High-speed electrical flow)
        for (let d = 0; d < 8; d++) {
          const dy = ((state.time * 140 + d * 110) % h);
          const dx = (d * traceSpacing * 2) % w;
          ctx.fillStyle = d % 2 === 0 ? '#F26A21' : '#38BDF8';
          ctx.shadowColor = ctx.fillStyle;
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(dx, dy, 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        }

        // -----------------------------------------------------------
        // DRAW 1:10 SCALE RC DRIFT CAR
        // -----------------------------------------------------------
        const rcProg = (p - 0.70) / 0.30;
        const rcX = w * 0.46 + Math.sin(state.time * 2.5) * 60;
        const rcY = h * 0.54 + Math.cos(state.time * 1.8) * 35;
        const driftAngle = Math.sin(state.time * 2.5) * 0.42;

        ctx.save();
        ctx.translate(rcX, rcY);
        ctx.rotate(driftAngle);

        const carLen = 80;
        const carW = 42;

        // Chassis Drop Shadow
        ctx.fillStyle = 'rgba(0,0,0,0.7)';
        ctx.beginPath();
        ctx.roundRect(-carLen * 0.5, -carW * 0.5 + 4, carLen, carW, 6);
        ctx.fill();

        // 4 Drift Wheels (Hard compound Polycarbonate)
        const drawRCWheel = (wx: number, wy: number, isSteer: boolean) => {
          ctx.save();
          ctx.translate(wx, wy);
          if (isSteer) ctx.rotate(-driftAngle * 1.4); // counter-steer!
          ctx.fillStyle = '#17191E';
          ctx.strokeStyle = '#F26A21';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(-10, -5, 20, 10, 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        };

        drawRCWheel(carLen * 0.34, -carW * 0.52, true);
        drawRCWheel(carLen * 0.34, carW * 0.52, true);
        drawRCWheel(-carLen * 0.34, -carW * 0.52, false);
        drawRCWheel(-carLen * 0.34, carW * 0.52, false);

        // RC Car Polycarbonate Aero Body
        ctx.fillStyle = '#1E2127';
        ctx.strokeStyle = '#F26A21';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-carLen * 0.48, -carW * 0.45, carLen * 0.96, carW * 0.9, 8);
        ctx.fill();
        ctx.stroke();

        // Phoenix Orange Racing Livery
        ctx.fillStyle = '#F26A21';
        ctx.fillRect(-carLen * 0.35, -4, carLen * 0.7, 8);

        // Cockpit Window with Microcontroller PCB visible
        ctx.fillStyle = '#090D16';
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(-carLen * 0.12, -carW * 0.3, carLen * 0.32, carW * 0.6, 4);
        ctx.fill();
        ctx.stroke();

        // Microcontroller Status LED
        ctx.fillStyle = '#38BDF8';
        ctx.beginPath();
        ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Rear Downforce Wing
        ctx.fillStyle = '#0B0C0E';
        ctx.strokeStyle = '#F26A21';
        ctx.lineWidth = 1.5;
        ctx.fillRect(-carLen * 0.52, -carW * 0.46, 6, carW * 0.92);

        // Front Headlight Projection
        const rcHeadlight = ctx.createRadialGradient(carLen * 0.5, 0, 5, carLen * 0.5 + 90, 0, 60);
        rcHeadlight.addColorStop(0, 'rgba(255, 230, 160, 0.4)');
        rcHeadlight.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = rcHeadlight;
        ctx.beginPath();
        ctx.moveTo(carLen * 0.48, -carW * 0.35);
        ctx.lineTo(carLen * 0.48 + 110, -50);
        ctx.lineTo(carLen * 0.48 + 110, 50);
        ctx.lineTo(carLen * 0.48, carW * 0.35);
        ctx.closePath();
        ctx.fill();

        ctx.restore(); // End RC Car

        // Tire Smoke Particles during drift
        if (state.smokeParticles.length < 45) {
          state.smokeParticles.push({
            x: rcX - 25 + (Math.random() - 0.5) * 10,
            y: rcY + (Math.random() - 0.5) * 15,
            vx: -Math.random() * 2 - 1,
            vy: (Math.random() - 0.5) * 2,
            size: Math.random() * 7 + 4,
            alpha: 0.5
          });
        }

        for (let i = state.smokeParticles.length - 1; i >= 0; i--) {
          const sp = state.smokeParticles[i];
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.size += 0.35;
          sp.alpha -= 0.015;

          if (sp.alpha <= 0) {
            state.smokeParticles.splice(i, 1);
            continue;
          }

          ctx.fillStyle = `rgba(230, 230, 240, ${sp.alpha})`;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore(); // End Ignis
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-[450vh] bg-phoenix-charcoalDark"
    >
      {/* Pinned Viewport Container (Sticky 100vh) */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between">
        {/* Full-bleed 60 FPS Canvas */}
        <canvas
          ref={canvasRef}
          width={1600}
          height={900}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* =============================================================
            TOP CHAPTER PROGRESSION BAR (TACTICAL TELEMETRY STYLE)
            ============================================================= */}
        <div className="relative z-20 pt-6 px-6 sm:px-12 flex items-center justify-between font-mono-telemetry text-xs pointer-events-auto">
          {/* Chapter Segmented Switcher */}
          <div className="flex items-center gap-2 bg-black/80 backdrop-blur-md border border-phoenix-border px-3 py-1.5 rounded-xs">
            <span className="text-[10px] text-phoenix-mutedGrey uppercase mr-2 hidden sm:inline">
              DIVISION CONTINUUM
            </span>

            {[
              { id: 'velocis' as const, num: '01', name: 'VELOCIS (BAJA)', color: 'text-phoenix-orange' },
              { id: 'aeris' as const, num: '02', name: 'AERIS (UAV)', color: 'text-sky-400' },
              { id: 'ignis' as const, num: '03', name: 'IGNIS (RC)', color: 'text-amber-400' }
            ].map((chap) => {
              const isActive = activeChapter === chap.id;
              return (
                <button
                  key={chap.id}
                  onClick={() => jumpToChapter(chap.id)}
                  className={`px-2.5 py-1 rounded-xs font-bold uppercase transition-all text-[11px] flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-phoenix-graphite border border-phoenix-border text-white shadow-md'
                      : 'text-phoenix-mutedGrey hover:text-white'
                  }`}
                >
                  <span className={isActive ? chap.color : 'text-phoenix-mutedGrey'}>
                    {chap.num}
                  </span>
                  <span>{chap.name}</span>
                </button>
              );
            })}
          </div>

          {/* Scrubbable Progress Meter */}
          <div className="hidden md:flex items-center gap-3 bg-black/80 backdrop-blur-md border border-phoenix-border px-4 py-2 rounded-xs">
            <span className="text-[10px] text-phoenix-mutedGrey uppercase">SCROLL CONTINUUM</span>
            <div className="w-28 h-1.5 bg-phoenix-graphite rounded-xs overflow-hidden">
              <div 
                className="h-full bg-phoenix-orange transition-all duration-75"
                style={{ width: `${Math.floor(scrollProgress * 100)}%` }}
              />
            </div>
            <span className="text-xs font-bold text-phoenix-warmWhite">
              {Math.floor(scrollProgress * 100)}%
            </span>
          </div>
        </div>

        {/* =============================================================
            DYNAMIC CHAPTER EDITORIAL OVERLAY (FADES WITH SCROLL PROGRESS)
            ============================================================= */}
        <div className="relative z-20 px-6 sm:px-12 pb-16 pointer-events-none">
          {/* VELOCIS CHAPTER OVERLAY (Progress 0.00 to 0.38) */}
          {activeChapter === 'velocis' && (
            <div className="max-w-xl space-y-3 bg-black/85 backdrop-blur-xl border border-phoenix-orange/50 p-6 rounded-sm shadow-[0_0_30px_rgba(242,106,33,0.25)] pointer-events-auto animate-fade-in">
              <div className="flex items-center justify-between font-mono-telemetry text-xs">
                <span className="text-phoenix-orange font-bold uppercase tracking-widest flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5" />
                  <span>CHAPTER 01 - GROUND MOBILITY</span>
                </span>
                <span className="text-[10px] text-phoenix-warmWhite px-2 py-0.5 bg-phoenix-charcoalDark rounded-xs border border-phoenix-border">
                  TUBULAR SPACEFRAME
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-phoenix-warmWhite">
                PHOENIX <span className="text-phoenix-orange">VELOCIS</span>
              </h2>
              <div className="text-xs font-bold uppercase tracking-wider text-phoenix-warmWhite/80 font-mono-telemetry">
                Vehicle Dynamics, Spaceframe FEA & BAJA Endurance
              </div>

              <p className="text-xs text-phoenix-mutedGrey leading-relaxed pt-1">
                Engineering competition space-frame vehicles with custom double-wishbone SLA suspension kinematics, 280mm coilover travel, and rugged all-terrain capability for national SAEINDIA endurance arenas.
              </p>

              <div className="pt-2 flex items-center gap-3 font-mono-telemetry text-xs">
                <button
                  onClick={() => onNavigateDivision('velocis')}
                  className="px-4 py-2 bg-phoenix-orange hover:bg-phoenix-darkOrange text-white font-bold uppercase rounded-xs transition-colors flex items-center gap-1.5"
                >
                  <span>Explore VELOCIS Specs</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <span className="text-[10px] text-phoenix-slate uppercase hidden sm:inline">
                  Scroll down for AERIS ➔
                </span>
              </div>
            </div>
          )}

          {/* AERIS CHAPTER OVERLAY (Progress 0.38 to 0.72) */}
          {activeChapter === 'aeris' && (
            <div className="max-w-xl space-y-3 bg-black/85 backdrop-blur-xl border border-sky-400/50 p-6 rounded-sm shadow-[0_0_30px_rgba(56,189,248,0.25)] pointer-events-auto animate-fade-in">
              <div className="flex items-center justify-between font-mono-telemetry text-xs">
                <span className="text-sky-400 font-bold uppercase tracking-widest flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5" />
                  <span>CHAPTER 02 - AERIAL SYSTEMS</span>
                </span>
                <span className="text-[10px] text-phoenix-warmWhite px-2 py-0.5 bg-phoenix-charcoalDark rounded-xs border border-phoenix-border">
                  ANSYS CFD
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-phoenix-warmWhite">
                PHOENIX <span className="text-sky-400">AERIS</span>
              </h2>
              <div className="text-xs font-bold uppercase tracking-wider text-phoenix-warmWhite/80 font-mono-telemetry">
                Autonomous Flight Dynamics, Fixed-Wing & Perching UAS
              </div>

              <p className="text-xs text-phoenix-mutedGrey leading-relaxed pt-1">
                Pioneering autonomous multi-rotor and fixed-wing unmanned aerial vehicles. Validating aerodynamic lift-to-drag polars, PX4 waypoint guidance, optical flow tracking, and underactuated autonomous perching claws.
              </p>

              <div className="pt-2 flex items-center gap-3 font-mono-telemetry text-xs">
                <button
                  onClick={() => onNavigateDivision('aeris')}
                  className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-white font-bold uppercase rounded-xs transition-colors flex items-center gap-1.5"
                >
                  <span>Explore AERIS Specs</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <span className="text-[10px] text-phoenix-slate uppercase hidden sm:inline">
                  Scroll down for IGNIS ➔
                </span>
              </div>
            </div>
          )}

          {/* IGNIS CHAPTER OVERLAY (Progress 0.72 to 1.00) */}
          {activeChapter === 'ignis' && (
            <div className="max-w-xl space-y-3 bg-black/85 backdrop-blur-xl border border-amber-400/50 p-6 rounded-sm shadow-[0_0_30px_rgba(245,158,11,0.25)] pointer-events-auto animate-fade-in">
              <div className="flex items-center justify-between font-mono-telemetry text-xs">
                <span className="text-amber-400 font-bold uppercase tracking-widest flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>CHAPTER 03 - EMBEDDED INTELLIGENCE</span>
                </span>
                <span className="text-[10px] text-phoenix-warmWhite px-2 py-0.5 bg-phoenix-charcoalDark rounded-xs border border-phoenix-border">
                  32K RPM RC
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-phoenix-warmWhite">
                PHOENIX <span className="text-amber-400">IGNIS</span>
              </h2>
              <div className="text-xs font-bold uppercase tracking-wider text-phoenix-warmWhite/80 font-mono-telemetry">
                1:10 Drift RC Kinematics, Firmware & Rapid Prototyping
              </div>

              <p className="text-xs text-phoenix-mutedGrey leading-relaxed pt-1">
                The core embedded intelligence engine of TEAM PHOENIX. Benchmarking high-speed 1:10 scale RC brushless drift chassis, custom STM32/ESP32 motor driver circuits, SMT PCB fabrication, and tactical robotic manipulators.
              </p>

              <div className="pt-2 flex items-center gap-3 font-mono-telemetry text-xs">
                <button
                  onClick={() => onNavigateDivision('ignis')}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-phoenix-charcoalDark font-bold uppercase rounded-xs transition-colors flex items-center gap-1.5"
                >
                  <span>Explore IGNIS Specs</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <span className="text-[10px] text-phoenix-slate uppercase hidden sm:inline">
                  Scroll down to Simulators ➔
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Scroll helper indicator in bottom right */}
        <div className="absolute bottom-6 right-6 z-20 hidden lg:flex items-center gap-2 font-mono-telemetry text-[11px] text-phoenix-mutedGrey bg-black/80 px-3 py-1.5 rounded-xs border border-phoenix-border pointer-events-none">
          <Mouse className="w-3.5 h-3.5 text-phoenix-orange animate-bounce" />
          <span>SCROLL DOWN TO PROGRESS • SCROLL UP TO REVERSE</span>
        </div>
      </div>
    </div>
  );
};
