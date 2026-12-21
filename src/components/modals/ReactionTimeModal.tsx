import React, { useState, useEffect, useRef } from 'react';
import { X, Play, RotateCcw, AlertTriangle } from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

interface ReactionTimeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReactionTimeModal: React.FC<ReactionTimeModalProps> = ({ isOpen, onClose }) => {
  const [gameState, setGameState] = useState<'idle' | 'ready' | 'waiting' | 'go' | 'result' | 'jump'>('idle');
  const [lightsCount, setLightsCount] = useState<number>(0);
  const [reactionTime, setReactionTime] = useState<number | null>(null);
  const [bestTime, setBestTime] = useState<number | null>(null);

  const startTimeRef = useRef<number>(0);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  if (!isOpen) return null;

  const startTest = () => {
    setGameState('ready');
    setLightsCount(0);
    setReactionTime(null);
    soundEngine.playClick();

    let count = 0;
    const lightInterval = setInterval(() => {
      count++;
      setLightsCount(count);
      soundEngine.playClick();

      if (count >= 5) {
        clearInterval(lightInterval);
        setGameState('waiting');

        const randomDelay = Math.floor(Math.random() * 2000) + 1200;
        timeoutRef.current = window.setTimeout(() => {
          setLightsCount(0);
          setGameState('go');
          startTimeRef.current = performance.now();
        }, randomDelay);
      }
    }, 500);
  };

  const handleScreenClick = () => {
    if (gameState === 'waiting') {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
      setGameState('jump');
      setLightsCount(0);
      soundEngine.playClick();
    } else if (gameState === 'go') {
      const elapsed = Math.round(performance.now() - startTimeRef.current);
      setReactionTime(elapsed);
      setGameState('result');
      soundEngine.playClick();
      setBestTime(prev => (prev === null ? elapsed : Math.min(prev, elapsed)));
    }
  };

  const getRank = (ms: number) => {
    if (ms < 190) return { label: 'WORLD CHAMPION TIER (SUB-190MS)', color: 'text-amber-400' };
    if (ms < 240) return { label: 'PRO MOTORSPORT DRIVER (SUB-240MS)', color: 'text-emerald-400' };
    if (ms < 300) return { label: 'ADVANCED RACING ACADEMY CADET', color: 'text-sky-400' };
    return { label: 'STREET DRIVER REFLEXES', color: 'text-[#94a3b8]' };
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in select-none">
      <div
        onClick={gameState === 'waiting' || gameState === 'go' ? handleScreenClick : undefined}
        className={`relative w-full max-w-xl bg-[#0b0c10] border-2 border-amber-500/60 rounded-2xl p-6 md:p-8 shadow-[0_0_50px_rgba(245,158,11,0.25)] overflow-hidden font-mono ${
          gameState === 'waiting' || gameState === 'go' ? 'cursor-pointer active:bg-[#121217]' : ''
        }`}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg bg-[#121217] border border-white/15 hover:border-amber-500 text-neutral-400 hover:text-white transition-colors z-20 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center space-y-1 mb-6">
          <span className="text-[10px] uppercase tracking-widest text-amber-400 font-bold">
            DRIVER TELEMETRY // REACTION BENCHMARK
          </span>
          <h3 className="text-2xl font-bold uppercase text-white tracking-tight font-['Space_Grotesk']">
            Check Your Reaction Time
          </h3>
          <p className="text-xs text-neutral-400">
            When all 5 red lights turn OFF, click or tap immediately. Do not jump start!
          </p>
        </div>

        <div className="bg-[#050505] border border-white/10 p-4 rounded-xl mb-6 flex justify-center gap-3">
          {[1, 2, 3, 4, 5].map(i => {
            const isLit = lightsCount >= i;
            return (
              <div key={i} className="flex flex-col items-center gap-1.5">
                <div
                  className={`w-7 h-7 sm:w-9 sm:h-9 rounded-full border-2 transition-all duration-150 ${
                    isLit
                      ? 'bg-[#e10600] border-red-300 shadow-[0_0_25px_rgba(225,6,0,1)]'
                      : 'bg-red-950/40 border-red-900/30'
                  }`}
                />
                <span className="text-[10px] text-neutral-500">0{i}</span>
              </div>
            );
          })}
        </div>

        <div className="text-center py-4 min-h-[140px] flex flex-col items-center justify-center">
          {gameState === 'idle' && (
            <button
              onClick={startTest}
              className="px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold uppercase tracking-wider rounded-full shadow-[0_0_20px_rgba(245,158,11,0.35)] flex items-center gap-2 transition-all active:scale-95 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-black" />
              <span>START REACTION TEST</span>
            </button>
          )}

          {gameState === 'ready' && (
            <div className="text-sm font-bold text-neutral-400 animate-pulse">
              RED LIGHTS CHARGING... HOLD POSITION
            </div>
          )}

          {gameState === 'waiting' && (
            <div className="text-sm font-black text-amber-400 animate-pulse">
              LIGHTS READY... CLICK AS SOON AS THEY GO OUT!
            </div>
          )}

          {gameState === 'go' && (
            <div className="text-4xl font-black text-emerald-400 animate-bounce">
              LIGHTS OUT! CLICK NOW!
            </div>
          )}

          {gameState === 'jump' && (
            <div className="space-y-3">
              <div className="flex items-center justify-center gap-2 text-red-400 font-bold text-sm">
                <AlertTriangle className="w-5 h-5" />
                <span>FALSE START! 5-SECOND TIME PENALTY</span>
              </div>
              <p className="text-xs text-neutral-400">
                You clicked before the red lights went out.
              </p>
              <button
                onClick={startTest}
                className="px-6 py-2 bg-[#121217] border border-white/15 hover:border-amber-500 text-xs uppercase font-bold text-white rounded-full transition-colors cursor-pointer"
              >
                TRY AGAIN
              </button>
            </div>
          )}

          {gameState === 'result' && reactionTime !== null && (
            <div className="space-y-3 animate-fade-in">
              <div className="text-5xl font-black text-white">
                {reactionTime} <span className="text-xl text-amber-400">MS</span>
              </div>
              <div className={`text-xs font-bold uppercase ${getRank(reactionTime).color}`}>
                {getRank(reactionTime).label}
              </div>
              {bestTime && (
                <div className="text-[11px] text-neutral-400">
                  Personal Best: <span className="text-emerald-400 font-bold">{bestTime} ms</span>
                </div>
              )}
              <div className="pt-2">
                <button
                  onClick={startTest}
                  className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-black text-xs uppercase font-bold rounded-full shadow-[0_0_15px_rgba(245,158,11,0.3)] transition-all flex items-center gap-1.5 mx-auto cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>TEST AGAIN</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
