import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Sparkles, Zap, Flame, ShieldAlert, CheckCircle2, RotateCcw } from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

interface EngineStartIgnitionProps {
  onEngineIgnited?: () => void;
}

export const EngineStartIgnition: React.FC<EngineStartIgnitionProps> = ({ onEngineIgnited }) => {
  const [engineState, setEngineState] = useState<'off' | 'cranking' | 'running'>('off');
  const [rpm, setRpm] = useState<number>(0);
  const [boost, setBoost] = useState<number>(0);
  const [gear, setGear] = useState<string>('P');
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isThrottling, setIsThrottling] = useState<boolean>(false);
  const [lightsActive, setLightsActive] = useState<boolean>(false);
  const animFrameRef = useRef<number | null>(null);

  const handleStartEngine = () => {
    if (engineState === 'cranking') return;

    if (engineState === 'running') {
      // Turn off
      soundEngine.playClick();
      soundEngine.stopEngine();
      setEngineState('off');
      setRpm(0);
      setBoost(0);
      setGear('P');
      setLightsActive(false);
      return;
    }

    // Crank sequence
    setEngineState('cranking');
    setGear('N');
    soundEngine.playEngineStart(() => {
      setEngineState('running');
      setGear('1');
      setLightsActive(true);
      if (onEngineIgnited) onEngineIgnited();
    });

    // Needle sweep animation during crank
    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step <= 8) {
        // Crank bounce
        setRpm(Math.floor(Math.random() * 800) + 200);
      } else if (step <= 14) {
        // Roar rev spike
        setRpm(6800 + Math.floor(Math.random() * 1200));
        setBoost(18);
        setLightsActive(true);
      } else {
        // Settle to idle
        setRpm(1250);
        setBoost(2.5);
        clearInterval(interval);
      }
    }, 70);
  };

  // Handle throttle rev
  const handleThrottleDown = () => {
    if (engineState !== 'running') return;
    setIsThrottling(true);
    soundEngine.revEngine(0.85);

    let targetRpm = 1250;
    const revUp = () => {
      targetRpm = Math.min(8400, targetRpm + 350 + Math.random() * 200);
      setRpm(targetRpm);
      setBoost(Number((targetRpm / 350).toFixed(1)));
      if (isThrottling) {
        animFrameRef.current = requestAnimationFrame(revUp);
      }
    };
    animFrameRef.current = requestAnimationFrame(revUp);
  };

  const handleThrottleUp = () => {
    if (engineState !== 'running') return;
    setIsThrottling(false);
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    soundEngine.releaseThrottle();

    // Settle back to idle
    const decay = () => {
      setRpm((prev) => {
        if (prev <= 1300) {
          setBoost(2.5);
          return 1250 + Math.floor(Math.random() * 50);
        }
        setBoost(Number((prev / 700).toFixed(1)));
        requestAnimationFrame(decay);
        return Math.floor(prev * 0.88);
      });
    };
    requestAnimationFrame(decay);
  };

  // Toggle Mute
  const toggleSound = () => {
    const next = !isMuted;
    setIsMuted(next);
    soundEngine.setMuted(next);
  };

  // Needle angle calculations (0 to 9000 RPM mapped to -120deg to +120deg)
  const rpmAngle = Math.min(120, Math.max(-120, -120 + (rpm / 9000) * 240));
  const boostAngle = Math.min(120, Math.max(-120, -120 + (boost / 25) * 240));

  return (
    <div className="relative w-full max-w-4xl mx-auto my-6 p-6 md:p-8 bg-phoenix-charcoalDark/95 border-2 border-phoenix-border hover:border-phoenix-orange/40 rounded-sm shadow-2xl overflow-hidden backdrop-blur-md">
      
      {/* High-Beam Headlight flare when running */}
      {lightsActive && (
        <div className="absolute inset-x-0 -top-24 h-48 bg-gradient-to-b from-phoenix-orange/20 via-transparent to-transparent pointer-events-none animate-pulse-subtle" />
      )}

      {/* Header telemetry and audio toggle */}
      <div className="flex items-center justify-between pb-4 border-b border-phoenix-border mb-6 font-mono-telemetry text-xs">
        <div className="flex items-center gap-2.5">
          <span className={`w-2.5 h-2.5 rounded-full ${engineState === 'running' ? 'bg-emerald-400 animate-ping' : engineState === 'cranking' ? 'bg-amber-400 animate-pulse' : 'bg-red-500'}`} />
          <span className="font-bold uppercase tracking-wider text-phoenix-warmWhite">
            {engineState === 'running' ? 'SYSTEM ONLINE - ENGINE RUNNING' : engineState === 'cranking' ? 'CRANKING STARTER MOTOR...' : 'SYSTEM STANDBY - READY TO START'}
          </span>
        </div>

        <button
          onClick={toggleSound}
          className="flex items-center gap-1.5 px-3 py-1 rounded-xs bg-phoenix-graphite border border-phoenix-border text-phoenix-warmWhite hover:text-phoenix-orange transition-colors"
          title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
          <span className="text-[11px] uppercase">{isMuted ? 'Sound Muted' : 'Sound Active'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        
        {/* =========================================================================
            GAUGE 1: TACHOMETER (RPM DIAL)
            ========================================================================= */}
        <div className="md:col-span-5 flex flex-col items-center">
          <div className="relative w-48 h-48 rounded-full bg-phoenix-charcoal border-4 border-phoenix-border flex items-center justify-center shadow-inner">
            {/* Dial Tick Marks */}
            <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full">
              {/* Dial Arc */}
              <circle
                cx="100"
                cy="100"
                r="82"
                fill="none"
                stroke="#292D33"
                strokeWidth="10"
                strokeDasharray="380"
                strokeDashoffset="120"
                strokeLinecap="round"
                transform="rotate(150 100 100)"
              />
              {/* Redline Arc (7,000 to 9,000 RPM) */}
              <circle
                cx="100"
                cy="100"
                r="82"
                fill="none"
                stroke="#F26A21"
                strokeWidth="12"
                strokeDasharray="80 400"
                strokeDashoffset="40"
                strokeLinecap="round"
                transform="rotate(150 100 100)"
              />
            </svg>

            {/* Needle */}
            <div
              className="absolute w-1.5 h-20 bg-phoenix-orange origin-bottom bottom-24 rounded-t-sm transition-transform duration-75 shadow-lg shadow-phoenix-orange/50"
              style={{ transform: `rotate(${rpmAngle}deg)` }}
            />
            {/* Center Cap */}
            <div className="w-8 h-8 rounded-full bg-phoenix-charcoalDark border-2 border-phoenix-orange z-10 flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-white" />
            </div>

            {/* Readout */}
            <div className="absolute bottom-5 text-center font-mono-telemetry">
              <div className="text-xl font-black text-phoenix-warmWhite tracking-tight">
                {rpm.toLocaleString()}
              </div>
              <div className="text-[9px] uppercase tracking-wider text-phoenix-mutedGrey font-bold">
                RPM x 1000
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-3 font-mono-telemetry text-xs">
            <span className="text-phoenix-mutedGrey">GEAR:</span>
            <span className="px-2 py-0.5 rounded-xs bg-phoenix-orange/20 text-phoenix-orange border border-phoenix-orange font-bold text-sm">
              {gear}
            </span>
          </div>
        </div>

        {/* =========================================================================
            CENTER: PUSH TO START BUTTON & STATUS CLUSTER
            ========================================================================= */}
        <div className="md:col-span-2 flex flex-col items-center justify-center space-y-4">
          {/* Tactical Engine Start Button */}
          <button
            onClick={handleStartEngine}
            disabled={engineState === 'cranking'}
            className={`relative group w-24 h-24 rounded-full flex flex-col items-center justify-center border-4 transition-all duration-300 transform active:scale-95 ${
              engineState === 'running'
                ? 'bg-phoenix-orange border-white shadow-xl shadow-phoenix-orange/60 animate-pulse-subtle'
                : engineState === 'cranking'
                ? 'bg-amber-500 border-amber-300 animate-spin'
                : 'bg-red-600/90 hover:bg-red-600 border-red-800 shadow-xl shadow-red-900/40 hover:scale-105'
            }`}
          >
            {/* Outer Pulsing Ring */}
            <div className="absolute -inset-2 rounded-full border border-phoenix-orange/30 group-hover:border-phoenix-orange/80 transition-colors animate-ping pointer-events-none opacity-40" />

            <Flame className="w-5 h-5 text-white mb-0.5" />
            <span className="font-mono-telemetry text-[9px] font-black uppercase tracking-tight text-white leading-tight text-center">
              {engineState === 'running' ? 'ENGINE STOP' : engineState === 'cranking' ? 'STARTING...' : 'ENGINE START'}
            </span>
          </button>

          <span className="font-mono-telemetry text-[10px] text-phoenix-mutedGrey uppercase tracking-wider text-center block">
            {engineState === 'running' ? 'Press to Shut Down' : 'Click to Ignite'}
          </span>

          {/* Interactive Gas Pedal (Rev Engine) */}
          {engineState === 'running' && (
            <div className="w-full pt-2">
              <button
                onMouseDown={handleThrottleDown}
                onMouseUp={handleThrottleUp}
                onMouseLeave={handleThrottleUp}
                onTouchStart={handleThrottleDown}
                onTouchEnd={handleThrottleUp}
                className="w-full py-3 px-2 bg-gradient-to-r from-phoenix-orange to-amber-500 text-white font-mono-telemetry text-xs font-black uppercase tracking-wider rounded-xs shadow-lg shadow-phoenix-orange/30 active:scale-95 transition-transform flex items-center justify-center gap-1.5"
              >
                <Zap className="w-4 h-4 fill-white" />
                <span>HOLD TO REV</span>
              </button>
            </div>
          )}
        </div>

        {/* =========================================================================
            GAUGE 2: BOOST & OIL PRESSURE (TELEMETRY DIAL)
            ========================================================================= */}
        <div className="md:col-span-5 flex flex-col items-center">
          <div className="relative w-48 h-48 rounded-full bg-phoenix-charcoal border-4 border-phoenix-border flex items-center justify-center shadow-inner">
            {/* Boost Arc */}
            <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full">
              <circle
                cx="100"
                cy="100"
                r="82"
                fill="none"
                stroke="#292D33"
                strokeWidth="10"
                strokeDasharray="380"
                strokeDashoffset="120"
                strokeLinecap="round"
                transform="rotate(150 100 100)"
              />
              <circle
                cx="100"
                cy="100"
                r="82"
                fill="none"
                stroke="#FF8C38"
                strokeWidth="10"
                strokeDasharray="60 400"
                strokeDashoffset="60"
                strokeLinecap="round"
                transform="rotate(150 100 100)"
              />
            </svg>

            {/* Boost Needle */}
            <div
              className="absolute w-1.5 h-20 bg-amber-400 origin-bottom bottom-24 rounded-t-sm transition-transform duration-75 shadow-lg shadow-amber-400/50"
              style={{ transform: `rotate(${boostAngle}deg)` }}
            />
            {/* Center Cap */}
            <div className="w-8 h-8 rounded-full bg-phoenix-charcoalDark border-2 border-amber-400 z-10 flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-white" />
            </div>

            {/* Readout */}
            <div className="absolute bottom-5 text-center font-mono-telemetry">
              <div className="text-xl font-black text-phoenix-warmWhite tracking-tight">
                {boost}
              </div>
              <div className="text-[9px] uppercase tracking-wider text-amber-400 font-bold">
                BOOST // PSI
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-4 font-mono-telemetry text-[11px] text-phoenix-mutedGrey">
            <span className="flex items-center gap-1">
              <span className={`w-2 h-2 rounded-full ${engineState === 'running' ? 'bg-emerald-400' : 'bg-phoenix-slate'}`} />
              ECU ACTIVE
            </span>
            <span className="flex items-center gap-1">
              <span className={`w-2 h-2 rounded-full ${engineState === 'running' ? 'bg-emerald-400' : 'bg-phoenix-slate'}`} />
              CAN-BUS OK
            </span>
          </div>
        </div>

      </div>

      {/* Sub-strip status summary */}
      <div className="mt-6 pt-4 border-t border-phoenix-border/60 flex flex-wrap items-center justify-between gap-3 text-xs font-mono-telemetry text-phoenix-mutedGrey">
        <div>
          <span className="text-phoenix-warmWhite font-bold uppercase">TEAM PHOENIX POWERTRAIN CONSOLE:</span> Click Engine Start to experience the machine awakening.
        </div>
        <div className="text-phoenix-orange font-bold uppercase">
          {engineState === 'running' ? 'THROTTLE ENGAGED' : 'AWAITING IGNITION'}
        </div>
      </div>

    </div>
  );
};
