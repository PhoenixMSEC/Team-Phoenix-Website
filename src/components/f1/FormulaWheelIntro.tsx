import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Sparkles, Zap, Flame, ChevronDown, Play } from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

interface FormulaWheelIntroProps {
  onLaunched?: () => void;
  onScrollToNext?: () => void;
}

export const FormulaWheelIntro: React.FC<FormulaWheelIntroProps> = ({ 
  onLaunched,
  onScrollToNext 
}) => {
  const [phase, setPhase] = useState<'idle' | 'countdown' | 'burnout' | 'launched'>('idle');
  const [lightsCount, setLightsCount] = useState<number>(0);
  const [wheelSpeed, setWheelSpeed] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [hasInteracted, setHasInteracted] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const smokeParticles = useRef<{ x: number; y: number; vx: number; vy: number; size: number; alpha: number }[]>([]);
  const animFrameRef = useRef<number | null>(null);
  const wheelAngleRef = useRef<number>(0);

  // Wheel Canvas 60 FPS Render
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let id: number;

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      const cx = w * 0.5;
      const cy = h * 0.5;

      ctx.clearRect(0, 0, w, h);

      // Rotate wheel
      wheelAngleRef.current += wheelSpeed;

      // -------------------------------------------------------------
      // DRAW CLOSE-UP MACRO WHEEL
      // -------------------------------------------------------------
      const wheelRadius = Math.min(w, h) * 0.38;

      ctx.save();
      ctx.translate(cx, cy);

      // Tire Outer Shadow & Tarmac Contact
      ctx.fillStyle = 'rgba(0,0,0,0.7)';
      ctx.beginPath();
      ctx.ellipse(0, wheelRadius + 8, wheelRadius * 0.85, 20, 0, 0, Math.PI * 2);
      ctx.fill();

      // Tire Tread Outer Ring (Black slick racing rubber)
      ctx.fillStyle = '#101114';
      ctx.beginPath();
      ctx.arc(0, 0, wheelRadius, 0, Math.PI * 2);
      ctx.fill();

      // Tire Sidewall
      ctx.fillStyle = '#181A1F';
      ctx.beginPath();
      ctx.arc(0, 0, wheelRadius * 0.94, 0, Math.PI * 2);
      ctx.fill();

      // Rotating Wheel Branding & Phoenix Orange Pinstripe
      ctx.save();
      ctx.rotate(wheelAngleRef.current);

      // Phoenix Orange Pinstripe ring
      ctx.strokeStyle = '#F26A21';
      ctx.lineWidth = wheelRadius * 0.04;
      ctx.beginPath();
      ctx.arc(0, 0, wheelRadius * 0.88, 0, Math.PI * 2);
      ctx.stroke();

      // Sidewall Text Lettering (Stroboscopic effect when fast)
      const textRadius = wheelRadius * 0.82;
      ctx.fillStyle = '#F7F6F2';
      ctx.font = `bold ${Math.floor(wheelRadius * 0.07)}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';

      for (let a = 0; a < 4; a++) {
        ctx.save();
        ctx.rotate((a * Math.PI) / 2);
        ctx.fillText("PHOENIX RACING • SOFT COMPOUND", 0, -textRadius);
        ctx.restore();
      }

      // Wheel Rim Outer Lip
      ctx.fillStyle = '#22252C';
      ctx.beginPath();
      ctx.arc(0, 0, wheelRadius * 0.72, 0, Math.PI * 2);
      ctx.fill();

      // Ventilated Carbon-Ceramic Brake Disc (Glows red/orange with speed!)
      const discHeatAlpha = Math.min(0.9, wheelSpeed * 2.5);
      const brakeGrad = ctx.createRadialGradient(0, 0, wheelRadius * 0.2, 0, 0, wheelRadius * 0.65);
      brakeGrad.addColorStop(0, '#262930');
      brakeGrad.addColorStop(0.7, `rgba(242, 106, 33, ${discHeatAlpha})`);
      brakeGrad.addColorStop(1, `rgba(255, 60, 0, ${discHeatAlpha * 0.7})`);

      ctx.fillStyle = brakeGrad;
      ctx.beginPath();
      ctx.arc(0, 0, wheelRadius * 0.65, 0, Math.PI * 2);
      ctx.fill();

      // Ventilation Holes in Brake Disc
      ctx.fillStyle = '#121316';
      for (let hIdx = 0; hIdx < 16; hIdx++) {
        const rad = (hIdx * Math.PI) / 8;
        const hx = Math.cos(rad) * (wheelRadius * 0.48);
        const hy = Math.sin(rad) * (wheelRadius * 0.48);
        ctx.beginPath();
        ctx.arc(hx, hy, wheelRadius * 0.02, 0, Math.PI * 2);
        ctx.fill();
      }

      // Magnesium Alloy Spokes (10-spoke split design)
      ctx.strokeStyle = '#2F343E';
      ctx.lineWidth = wheelRadius * 0.055;
      for (let s = 0; s < 10; s++) {
        const spokeRad = (s * Math.PI) / 5;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(spokeRad) * (wheelRadius * 0.7), Math.sin(spokeRad) * (wheelRadius * 0.7));
        ctx.stroke();
      }

      // Center-Lock Wheel Nut (Anodized Phoenix Orange)
      ctx.fillStyle = '#F26A21';
      ctx.beginPath();
      ctx.arc(0, 0, wheelRadius * 0.16, 0, Math.PI * 2);
      ctx.fill();

      // Center Hub Pin
      ctx.fillStyle = '#F7F6F2';
      ctx.beginPath();
      ctx.arc(0, 0, wheelRadius * 0.05, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore(); // End rotating wheel

      // Brembo-style High Performance Brake Caliper (Stationary at 9 o'clock)
      ctx.save();
      ctx.translate(-wheelRadius * 0.48, 0);
      ctx.fillStyle = '#F26A21';
      ctx.beginPath();
      ctx.roundRect(-wheelRadius * 0.12, -wheelRadius * 0.28, wheelRadius * 0.24, wheelRadius * 0.56, 6);
      ctx.fill();

      // Caliper Lettering
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `bold ${Math.floor(wheelRadius * 0.05)}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.save();
      ctx.rotate(-Math.PI / 2);
      ctx.fillText("PHOENIX", 0, wheelRadius * 0.02);
      ctx.restore();

      ctx.restore(); // End Caliper

      ctx.restore(); // End wheel

      // -------------------------------------------------------------
      // TIRE BURNOUT SMOKE PARTICLES
      // -------------------------------------------------------------
      if (wheelSpeed > 0.05) {
        for (let p = 0; p < (phase === 'burnout' ? 6 : 2); p++) {
          smokeParticles.current.push({
            x: cx + (Math.random() - 0.5) * wheelRadius * 0.8,
            y: cy + wheelRadius * 0.85 + (Math.random() - 0.5) * 20,
            vx: (Math.random() - 0.5) * 3 + (wheelSpeed * 10),
            vy: -Math.random() * 2.5 - 0.5,
            size: Math.random() * 8 + 6,
            alpha: 0.55
          });
        }
      }

      for (let i = smokeParticles.current.length - 1; i >= 0; i--) {
        const pt = smokeParticles.current[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.size += 0.4;
        pt.alpha -= 0.012;

        if (pt.alpha <= 0) {
          smokeParticles.current.splice(i, 1);
          continue;
        }

        ctx.fillStyle = `rgba(235, 235, 245, ${pt.alpha})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }

      id = requestAnimationFrame(render);
    };

    id = requestAnimationFrame(render);
    return () => cancelAnimationFrame(id);
  }, [wheelSpeed, phase]);

  // Handle User Launch Action
  const triggerLaunchSequence = () => {
    if (phase !== 'idle') return;
    setHasInteracted(true);
    setPhase('countdown');

    // Play initial starter whine and F1 audio
    soundEngine.playF1Launch(() => {
      // Audio finished or continuing
    });

    // 5-Red-Light Countdown
    let currentLight = 0;
    const interval = setInterval(() => {
      currentLight++;
      setLightsCount(currentLight);
      soundEngine.playClick();
      setWheelSpeed((prev) => prev + 0.04);

      if (currentLight >= 5) {
        clearInterval(interval);

        // Hold tension at 5 lights for 800ms
        setTimeout(() => {
          // LIGHTS OUT!
          setLightsCount(0);
          setPhase('burnout');
          setWheelSpeed(0.55); // Massive burnout spin!

          // Transition to launched
          setTimeout(() => {
            setPhase('launched');
            if (onLaunched) onLaunched();
          }, 1100);
        }, 800);
      }
    }, 450);
  };

  // Auto trigger on first user scroll or click if idle
  useEffect(() => {
    const handleFirstUserGesture = () => {
      if (!hasInteracted && phase === 'idle') {
        triggerLaunchSequence();
      }
    };

    window.addEventListener('scroll', handleFirstUserGesture, { once: true });
    window.addEventListener('keydown', handleFirstUserGesture, { once: true });

    return () => {
      window.removeEventListener('scroll', handleFirstUserGesture);
      window.removeEventListener('keydown', handleFirstUserGesture);
    };
  }, [hasInteracted, phase]);

  return (
    <div className="relative w-full min-h-[92vh] flex flex-col items-center justify-between overflow-hidden bg-phoenix-charcoalDark text-phoenix-warmWhite py-10 px-4">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />

      {/* Top Telemetry & Audio Bar */}
      <div className="relative z-20 w-full max-w-7xl mx-auto flex items-center justify-between font-mono-telemetry text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-phoenix-orange animate-ping" />
          <span className="font-bold uppercase tracking-wider text-phoenix-warmWhite">
            STARTING GRID // FORMULA LAUNCH TELEMETRY
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              const muted = soundEngine.toggleMute();
              setIsMuted(muted);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xs bg-phoenix-graphite border border-phoenix-border hover:border-phoenix-orange text-phoenix-warmWhite transition-colors"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5 text-phoenix-mutedGrey" /> : <Volume2 className="w-3.5 h-3.5 text-phoenix-orange" />}
            <span className="text-[11px] font-bold">{isMuted ? 'AUDIO: MUTED' : 'AUDIO: V10 ACTIVE'}</span>
          </button>
        </div>
      </div>

      {/* Central 5-Red-Light Starting Gantry */}
      <div className="relative z-20 my-4 flex flex-col items-center gap-2">
        <div className="bg-phoenix-charcoal/95 border-2 border-phoenix-border px-5 py-2.5 rounded-xs flex items-center gap-3 shadow-2xl">
          {[1, 2, 3, 4, 5].map((lightIdx) => {
            const isLit = lightsCount >= lightIdx;
            return (
              <div
                key={lightIdx}
                className="flex flex-col items-center gap-1 p-1 bg-black/60 rounded-xs border border-phoenix-border/60"
              >
                <div
                  className={`w-5 h-5 rounded-full border transition-all duration-150 ${
                    isLit
                      ? 'bg-red-500 border-red-300 shadow-[0_0_15px_rgba(239,68,68,0.9)] animate-pulse'
                      : 'bg-red-950/40 border-red-900/30'
                  }`}
                />
                <span className="text-[9px] font-mono-telemetry text-phoenix-mutedGrey">
                  0{lightIdx}
                </span>
              </div>
            );
          })}
        </div>

        <div className="text-[11px] font-mono-telemetry uppercase tracking-wider text-phoenix-mutedGrey font-bold">
          {phase === 'idle' && "STANDBY • READY TO ENGAGE"}
          {phase === 'countdown' && "START SEQUENCE ENGAGED • RPM CLIMBING"}
          {phase === 'burnout' && "🟢 LIGHTS OUT AND AWAY WE GO!"}
          {phase === 'launched' && "TRACK LAUNCH COMMENCED"}
        </div>
      </div>

      {/* Extreme Close-Up Wheel Canvas & Cinematic Flare */}
      <div className="relative z-10 w-full max-w-3xl aspect-[16/10] max-h-[480px] flex items-center justify-center my-2">
        <canvas
          ref={canvasRef}
          width={800}
          height={500}
          className="w-full h-full object-contain cursor-pointer"
          onClick={triggerLaunchSequence}
        />

        {/* Big Interactive "PUSH TO LAUNCH" trigger button if idle */}
        {phase === 'idle' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-xs">
            <button
              onClick={triggerLaunchSequence}
              className="px-8 py-4 bg-phoenix-orange hover:bg-phoenix-darkOrange active:scale-95 text-white font-mono-telemetry text-sm font-black uppercase tracking-widest rounded-xs shadow-2xl shadow-phoenix-orange/40 flex items-center gap-3 group transition-all"
            >
              <Play className="w-5 h-5 fill-white group-hover:scale-110 transition-transform" />
              <span>CLICK TO ENGAGE FORMULA START & SOUND</span>
            </button>
            <p className="mt-2 text-xs font-mono-telemetry text-phoenix-mutedGrey">
              Or scroll down to initiate launch
            </p>
          </div>
        )}
      </div>

      {/* Cinematic "TEAM PHOENIX" Title Reveal */}
      <div className="relative z-20 text-center space-y-2 mt-2">
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-tight text-phoenix-warmWhite leading-none drop-shadow-2xl">
          TEAM <span className="text-phoenix-orange">PHOENIX</span>
        </h1>
        <div className="font-mono-telemetry text-sm sm:text-base md:text-lg uppercase tracking-widest text-phoenix-mutedGrey font-bold flex items-center justify-center gap-3">
          <span className="text-phoenix-orange">ENGINEERING IN MOTION.</span>
          <span>//</span>
          <span>REBUILD. REINVENT. RISE.</span>
        </div>
      </div>

      {/* Bottom Scroll Prompt Indicator */}
      <div className="relative z-20 pt-4 flex flex-col items-center gap-1.5 cursor-pointer" onClick={onScrollToNext}>
        <span className="text-[10px] font-mono-telemetry uppercase tracking-widest text-phoenix-mutedGrey">
          SCROLL TO COMMENCE TRACK RUN
        </span>
        <ChevronDown className="w-4 h-4 text-phoenix-orange animate-bounce" />
      </div>
    </div>
  );
};
