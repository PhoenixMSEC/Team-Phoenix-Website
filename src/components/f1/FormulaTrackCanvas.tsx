import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, RotateCcw, Zap, Gauge } from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

interface FormulaTrackCanvasProps {
  scrollProgress: number; // 0 to 1 based on page scroll
  speedMultiplier?: number;
  onGantryPassed?: (gantryId: string) => void;
}

interface OverheadGantry {
  zPos: number; // position on track
  title: string;
  subtitle: string;
  tag: string;
}

export const FormulaTrackCanvas: React.FC<FormulaTrackCanvasProps> = ({
  scrollProgress,
  speedMultiplier = 1,
  onGantryPassed
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Live telemetry
  const [telemetry, setTelemetry] = useState({
    speedKmh: 285,
    gear: 6,
    rpm: 12400,
    drsActive: true,
    distanceMeters: 450
  });

  // Animation internal state
  const stateRef = useRef({
    distance: 0,
    cameraZ: 0,
    wheelAngle: 0,
    smokeParticles: [] as { x: number; y: number; z: number; size: number; alpha: number; vx: number; vy: number }[],
    speedStreakParticles: [] as { x: number; y: number; z: number; length: number; speed: number }[],
    lastScroll: 0,
    activeGear: 6,
    speedVal: 285
  });

  // Pre-seed speed streaks
  useEffect(() => {
    const streaks = [];
    for (let i = 0; i < 40; i++) {
      streaks.push({
        x: (Math.random() - 0.5) * 1200,
        y: Math.random() * 400 + 200,
        z: Math.random() * 1000 + 100,
        length: Math.random() * 80 + 30,
        speed: Math.random() * 15 + 25
      });
    }
    stateRef.current.speedStreakParticles = streaks;
  }, []);

  // 60 FPS Render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const render = () => {
      const state = stateRef.current;
      const width = canvas.width;
      const height = canvas.height;

      // Base speed plus scroll-injected thrust
      const scrollDelta = Math.abs(scrollProgress - state.lastScroll);
      state.lastScroll = scrollProgress;

      const baseSpeed = 7.5 * speedMultiplier;
      const dynamicSpeed = baseSpeed + scrollDelta * 280;
      state.distance += dynamicSpeed;
      state.cameraZ = state.distance;
      state.wheelAngle += dynamicSpeed * 0.08;

      // Calculate dynamic Gear and Speed km/h based on progress & momentum
      const progressPercent = Math.min(1, Math.max(0, scrollProgress));
      const targetGear = progressPercent < 0.15 ? 3 : progressPercent < 0.35 ? 4 : progressPercent < 0.6 ? 6 : progressPercent < 0.85 ? 7 : 8;
      const targetSpeed = Math.floor(180 + progressPercent * 135 + Math.sin(state.distance * 0.02) * 8);
      const targetRpm = Math.floor(11500 + Math.sin(state.distance * 0.05) * 1200);

      state.activeGear = targetGear;
      state.speedVal = targetSpeed;

      // -------------------------------------------------------------
      // DRAW 3D PERSPECTIVE TRACK
      // -------------------------------------------------------------
      ctx.clearRect(0, 0, width, height);

      // Horizon line
      const horizonY = height * 0.44;
      const vanishingX = width * 0.5;

      // Sky / Darkness gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
      skyGrad.addColorStop(0, '#0D0E11');
      skyGrad.addColorStop(1, '#17191D');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, horizonY);

      // Distant track lights glow on horizon
      const horizonGlow = ctx.createRadialGradient(vanishingX, horizonY, 5, vanishingX, horizonY, width * 0.45);
      horizonGlow.addColorStop(0, 'rgba(242, 106, 33, 0.22)');
      horizonGlow.addColorStop(0.5, 'rgba(242, 106, 33, 0.06)');
      horizonGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = horizonGlow;
      ctx.fillRect(0, horizonY - 120, width, 140);

      // Asphalt Ground Plane
      const groundGrad = ctx.createLinearGradient(0, horizonY, 0, height);
      groundGrad.addColorStop(0, '#15171B');
      groundGrad.addColorStop(0.4, '#1A1D22');
      groundGrad.addColorStop(1, '#111215');
      ctx.fillStyle = groundGrad;
      ctx.fillRect(0, horizonY, width, height - horizonY);

      // -------------------------------------------------------------
      // 3D TRACK SEGMENTS & KERBS
      // -------------------------------------------------------------
      const numSegments = 60;
      const segmentLength = 25;
      const trackWidthBottom = width * 0.76;
      const trackWidthTop = 8;

      const trackOffset = (state.distance % (segmentLength * 2));

      for (let i = numSegments; i >= 1; i--) {
        const segZ = i * segmentLength - trackOffset;
        if (segZ <= 0) continue;

        const nextSegZ = (i - 1) * segmentLength - trackOffset;

        // Perspective projection factor (1 / z)
        const p1 = 300 / (segZ + 300);
        const p2 = 300 / (nextSegZ + 300);

        const y1 = horizonY + (height - horizonY) * (1 - p1);
        const y2 = horizonY + (height - horizonY) * (1 - p2);

        const w1 = trackWidthBottom * (1 - p1) + trackWidthTop * p1;
        const w2 = trackWidthBottom * (1 - p2) + trackWidthTop * p2;

        const x1L = vanishingX - w1 * 0.5;
        const x1R = vanishingX + w1 * 0.5;
        const x2L = vanishingX - w2 * 0.5;
        const x2R = vanishingX + w2 * 0.5;

        // Alternating asphalt shade
        const isAlternate = Math.floor((state.distance + i * segmentLength) / 50) % 2 === 0;
        ctx.fillStyle = isAlternate ? '#1C1F25' : '#181A20';

        ctx.beginPath();
        ctx.moveTo(x1L, y1);
        ctx.lineTo(x1R, y1);
        ctx.lineTo(x2R, y2);
        ctx.lineTo(x2L, y2);
        ctx.closePath();
        ctx.fill();

        // -------------------------------------------------------------
        // KERBS (Phoenix Orange #F26A21 & Warm White #F7F6F2)
        // -------------------------------------------------------------
        const kerbWidth1 = 28 * (1 - p1);
        const kerbWidth2 = 28 * (1 - p2);

        const kerbColor = Math.floor((state.distance + i * segmentLength) / 25) % 2 === 0 ? '#F26A21' : '#F7F6F2';
        ctx.fillStyle = kerbColor;

        // Left Kerb
        ctx.beginPath();
        ctx.moveTo(x1L - kerbWidth1, y1);
        ctx.lineTo(x1L, y1);
        ctx.lineTo(x2L, y2);
        ctx.lineTo(x2L - kerbWidth2, y2);
        ctx.closePath();
        ctx.fill();

        // Right Kerb
        ctx.beginPath();
        ctx.moveTo(x1R, y1);
        ctx.lineTo(x1R + kerbWidth1, y1);
        ctx.lineTo(x2R + kerbWidth2, y2);
        ctx.lineTo(x2R, y2);
        ctx.closePath();
        ctx.fill();

        // -------------------------------------------------------------
        // CENTER DASHED RACING LINE
        // -------------------------------------------------------------
        const isCenterDash = Math.floor((state.distance + i * segmentLength) / 40) % 2 === 0;
        if (isCenterDash) {
          const dashW1 = Math.max(1, 4 * (1 - p1));
          const dashW2 = Math.max(1, 4 * (1 - p2));
          ctx.fillStyle = 'rgba(247, 246, 242, 0.4)';
          ctx.beginPath();
          ctx.moveTo(vanishingX - dashW1, y1);
          ctx.lineTo(vanishingX + dashW1, y1);
          ctx.lineTo(vanishingX + dashW2, y2);
          ctx.lineTo(vanishingX - dashW2, y2);
          ctx.closePath();
          ctx.fill();
        }
      }

      // -------------------------------------------------------------
      // SPEED STREAK PARTICLES
      // -------------------------------------------------------------
      ctx.strokeStyle = 'rgba(242, 106, 33, 0.35)';
      ctx.lineWidth = 1.5;
      state.speedStreakParticles.forEach(pt => {
        pt.z -= pt.speed + (scrollDelta * 120);
        if (pt.z <= 10) {
          pt.z = 1000;
          pt.x = (Math.random() - 0.5) * 1000;
          pt.y = horizonY + Math.random() * (height - horizonY);
        }

        const p = 300 / (pt.z + 300);
        const screenX = vanishingX + pt.x * (1 - p);
        const screenY = horizonY + (pt.y - horizonY) * (1 - p);
        const streakLen = pt.length * (1 - p);

        ctx.beginPath();
        ctx.moveTo(screenX, screenY);
        ctx.lineTo(screenX + (screenX - vanishingX) * 0.08, screenY + streakLen);
        ctx.stroke();
      });

      // -------------------------------------------------------------
      // OVERHEAD DIGITAL TELEMETRY GANTRY (Appears periodically)
      // -------------------------------------------------------------
      const gantryCycle = 750;
      const gantryDist = (state.distance % gantryCycle);
      const gantryZ = gantryCycle - gantryDist;

      if (gantryZ > 40 && gantryZ < 950) {
        const pG = 300 / (gantryZ + 300);
        const gY = horizonY - 140 * (1 - pG);
        const gW = (width * 0.85) * (1 - pG);
        const gH = 34 * (1 - pG);
        const gLeft = vanishingX - gW * 0.5;
        const gRight = vanishingX + gW * 0.5;

        // Vertical Gantry Pillars
        ctx.strokeStyle = '#292D33';
        ctx.lineWidth = Math.max(2, 6 * (1 - pG));
        // Left pillar
        ctx.beginPath();
        ctx.moveTo(gLeft, height);
        ctx.lineTo(gLeft, gY);
        ctx.stroke();
        // Right pillar
        ctx.beginPath();
        ctx.moveTo(gRight, height);
        ctx.lineTo(gRight, gY);
        ctx.stroke();

        // Horizontal Bridge
        ctx.fillStyle = '#17191D';
        ctx.fillRect(gLeft, gY, gW, gH);
        ctx.strokeStyle = '#F26A21';
        ctx.lineWidth = 2 * (1 - pG);
        ctx.strokeRect(gLeft, gY, gW, gH);

        // LED Telemetry Text on Gantry
        if (gantryZ < 600) {
          ctx.fillStyle = '#F26A21';
          const fontSize = Math.max(8, Math.floor(13 * (1 - pG)));
          ctx.font = `bold ${fontSize}px "JetBrains Mono", monospace`;
          ctx.textAlign = 'center';
          ctx.fillText(`TEAM PHOENIX // TRACK TELEMETRY // SPEED: ${state.speedVal} KM/H`, vanishingX, gY + gH * 0.65);
        }
      }

      // -------------------------------------------------------------
      // 3D FORMULA 1 CAR COCKPIT / FRONT NOSE VIEW IN FOREGROUND
      // -------------------------------------------------------------
      const carBaseY = height - 12;
      const carCenterX = vanishingX;
      const noseWidth = width * 0.18;

      ctx.save();
      // Subtle chassis bounce with track speed
      const carBounce = Math.sin(state.distance * 0.3) * 1.5;
      ctx.translate(0, carBounce);

      // Left Front Wheel
      const wheelW = Math.max(28, width * 0.045);
      const wheelH = Math.max(70, height * 0.16);
      const wheelLeftX = carCenterX - noseWidth * 1.6;
      const wheelRightX = carCenterX + noseWidth * 1.6;
      const wheelY = carBaseY - wheelH * 0.8;

      const drawFrontWheel = (wx: number) => {
        ctx.save();
        ctx.translate(wx, wheelY);

        // Tire Shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
        ctx.fillRect(-wheelW / 2 - 4, wheelH * 0.45, wheelW + 8, 12);

        // Slick Racing Tire Outer
        ctx.fillStyle = '#111215';
        ctx.strokeStyle = '#282C34';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-wheelW / 2, -wheelH / 2, wheelW, wheelH, 6);
        ctx.fill();
        ctx.stroke();

        // Tire Compound Marking (PHOENIX ORANGE STRIPE)
        ctx.fillStyle = '#F26A21';
        ctx.fillRect(-wheelW / 2 + 2, -wheelH * 0.45, 3, wheelH * 0.9);

        // Wheel Rim & Center Nut
        ctx.fillStyle = '#1E2127';
        ctx.beginPath();
        ctx.ellipse(0, 0, wheelW * 0.28, wheelH * 0.32, 0, 0, Math.PI * 2);
        ctx.fill();

        // Glowing Brake Disc behind Rim
        ctx.fillStyle = 'rgba(242, 106, 33, 0.45)';
        ctx.beginPath();
        ctx.ellipse(0, 0, wheelW * 0.18, wheelH * 0.22, 0, 0, Math.PI * 2);
        ctx.fill();

        // Center nut
        ctx.fillStyle = '#F7F6F2';
        ctx.beginPath();
        ctx.arc(0, 0, 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      };

      drawFrontWheel(wheelLeftX);
      drawFrontWheel(wheelRightX);

      // Carbon Suspension Wishbones (connecting wheels to chassis)
      ctx.strokeStyle = '#2E323A';
      ctx.lineWidth = 3;
      // Left wishbones
      ctx.beginPath();
      ctx.moveTo(wheelLeftX + wheelW * 0.4, wheelY - 10);
      ctx.lineTo(carCenterX - noseWidth * 0.45, carBaseY - 55);
      ctx.moveTo(wheelLeftX + wheelW * 0.4, wheelY + 15);
      ctx.lineTo(carCenterX - noseWidth * 0.45, carBaseY - 30);
      ctx.stroke();

      // Right wishbones
      ctx.beginPath();
      ctx.moveTo(wheelRightX - wheelW * 0.4, wheelY - 10);
      ctx.lineTo(carCenterX + noseWidth * 0.45, carBaseY - 55);
      ctx.moveTo(wheelRightX - wheelW * 0.4, wheelY + 15);
      ctx.lineTo(carCenterX + noseWidth * 0.45, carBaseY - 30);
      ctx.stroke();

      // Front Aerodynamic Wing & Endplates
      const wingW = noseWidth * 3.4;
      const wingY = carBaseY - 22;
      ctx.fillStyle = '#1A1C21';
      ctx.strokeStyle = '#F26A21';
      ctx.lineWidth = 2;

      ctx.beginPath();
      ctx.roundRect(carCenterX - wingW / 2, wingY, wingW, 14, 2);
      ctx.fill();
      ctx.stroke();

      // Wing flaps
      ctx.fillStyle = '#F26A21';
      ctx.fillRect(carCenterX - wingW * 0.48, wingY + 3, wingW * 0.96, 3);

      // Left & Right Wing Endplates
      ctx.fillStyle = '#0F1013';
      ctx.fillRect(carCenterX - wingW / 2, wingY - 14, 6, 26);
      ctx.fillRect(carCenterX + wingW / 2 - 6, wingY - 14, 6, 26);

      // Aerodynamic Nose Cone (Tapering forward)
      const noseGrad = ctx.createLinearGradient(0, carBaseY - 80, 0, carBaseY);
      noseGrad.addColorStop(0, '#1E2127');
      noseGrad.addColorStop(0.5, '#292D33');
      noseGrad.addColorStop(1, '#17191D');
      ctx.fillStyle = noseGrad;
      ctx.strokeStyle = '#F26A21';
      ctx.lineWidth = 1.5;

      ctx.beginPath();
      ctx.moveTo(carCenterX - noseWidth * 0.45, carBaseY);
      ctx.lineTo(carCenterX - noseWidth * 0.22, carBaseY - 70);
      ctx.lineTo(carCenterX + noseWidth * 0.22, carBaseY - 70);
      ctx.lineTo(carCenterX + noseWidth * 0.45, carBaseY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Phoenix Crest / Racing Livery Stripe on Nose
      ctx.fillStyle = '#F26A21';
      ctx.beginPath();
      ctx.moveTo(carCenterX - 4, carBaseY - 70);
      ctx.lineTo(carCenterX + 4, carBaseY - 70);
      ctx.lineTo(carCenterX + 9, carBaseY);
      ctx.lineTo(carCenterX - 9, carBaseY);
      ctx.closePath();
      ctx.fill();

      // Driver Halo Structure
      ctx.strokeStyle = '#0E1013';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(carCenterX - 28, carBaseY - 75);
      ctx.lineTo(carCenterX, carBaseY - 95);
      ctx.lineTo(carCenterX + 28, carBaseY - 75);
      ctx.stroke();

      ctx.restore();

      // Telemetry update rate limiter
      if (Math.random() < 0.2) {
        setTelemetry({
          speedKmh: state.speedVal,
          gear: state.activeGear,
          rpm: targetRpm,
          drsActive: state.speedVal > 240,
          distanceMeters: Math.floor(state.distance * 0.5)
        });
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [scrollProgress, speedMultiplier]);

  return (
    <div 
      ref={containerRef}
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none select-none z-0"
    >
      <canvas
        ref={canvasRef}
        width={1440}
        height={850}
        className="w-full h-full object-cover"
      />

      {/* F1 HUD TELEMETRY BAR (Bottom / Corner HUD) */}
      <div className="absolute bottom-6 right-6 pointer-events-auto hidden sm:flex items-center gap-3 bg-phoenix-charcoalDark/90 backdrop-blur-md border border-phoenix-border px-4 py-2.5 rounded-xs font-mono-telemetry text-xs shadow-2xl">
        {/* Speed KM/H */}
        <div className="border-r border-phoenix-border/70 pr-3">
          <div className="text-[10px] text-phoenix-mutedGrey uppercase">SPEED</div>
          <div className="text-xl font-black text-phoenix-warmWhite">
            {telemetry.speedKmh} <span className="text-xs text-phoenix-orange font-bold">KM/H</span>
          </div>
        </div>

        {/* Gear Box */}
        <div className="border-r border-phoenix-border/70 pr-3 text-center">
          <div className="text-[10px] text-phoenix-mutedGrey uppercase">GEAR</div>
          <div className="text-xl font-black text-phoenix-orange">
            {telemetry.gear}
          </div>
        </div>

        {/* Tachometer RPM */}
        <div className="border-r border-phoenix-border/70 pr-3">
          <div className="text-[10px] text-phoenix-mutedGrey uppercase flex items-center justify-between">
            <span>RPM</span>
            <span className="text-emerald-400 font-bold">{telemetry.rpm.toLocaleString()}</span>
          </div>
          <div className="w-24 h-2 bg-phoenix-graphite rounded-xs overflow-hidden mt-1 flex gap-0.5">
            <div 
              className="h-full bg-emerald-500 transition-all duration-75"
              style={{ width: `${Math.min(60, (telemetry.rpm / 14000) * 100)}%` }}
            />
            <div 
              className="h-full bg-amber-500 transition-all duration-75"
              style={{ width: `${Math.max(0, Math.min(25, ((telemetry.rpm - 8000) / 14000) * 100))}%` }}
            />
            <div 
              className="h-full bg-phoenix-orange animate-pulse"
              style={{ width: `${Math.max(0, ((telemetry.rpm - 11500) / 14000) * 100)}%` }}
            />
          </div>
        </div>

        {/* DRS Status */}
        <div>
          <div className="text-[10px] text-phoenix-mutedGrey uppercase">AERO // DRS</div>
          <div className={`text-xs font-bold uppercase px-2 py-0.5 rounded-xs border ${
            telemetry.drsActive
              ? 'bg-emerald-400/15 border-emerald-400 text-emerald-400'
              : 'bg-phoenix-graphite border-phoenix-border text-phoenix-mutedGrey'
          }`}>
            {telemetry.drsActive ? 'DRS OPEN' : 'NORMAL'}
          </div>
        </div>
      </div>
    </div>
  );
};
