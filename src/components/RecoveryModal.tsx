import React, { useState, useEffect } from 'react';
import { X, Wind, Droplets, Sun, Sparkles, Pause, Play } from 'lucide-react';

interface RecoveryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RecoveryModal: React.FC<RecoveryModalProps> = ({ isOpen, onClose }) => {
  const [mode, setMode] = useState<'breath' | 'reset' | 'detox'>('breath');
  const [breathPhase, setBreathPhase] = useState<'Inhale' | 'Hold' | 'Exhale' | 'Stillness'>('Inhale');
  const [secondsRemaining, setSecondsRemaining] = useState(120);
  const [isRunning, setIsRunning] = useState(true);

  // 4-4-4-4 Box Breathing cycle
  useEffect(() => {
    if (!isOpen || mode !== 'breath' || !isRunning) return;

    const interval = setInterval(() => {
      setSecondsRemaining((prev) => (prev > 0 ? prev - 1 : 120));
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen, mode, isRunning]);

  useEffect(() => {
    if (mode !== 'breath') return;
    const cycle = (120 - secondsRemaining) % 16;
    if (cycle < 4) setBreathPhase('Inhale');
    else if (cycle < 8) setBreathPhase('Hold');
    else if (cycle < 12) setBreathPhase('Exhale');
    else setBreathPhase('Stillness');
  }, [secondsRemaining, mode]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#0B0F19] text-white flex flex-col justify-between overflow-hidden animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="relative z-10 flex items-center justify-between p-6 bg-slate-950/40 backdrop-blur-md border-b border-white/10">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-rose-400">
            Feature 07 · Neuro-Somatic Restoration
          </span>
          <h2 className="text-xl font-display font-bold text-white mt-0.5">
            Recovery Chamber
          </h2>
        </div>

        <button
          onClick={onClose}
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Mode Selector Tabs */}
      <div className="relative z-10 flex justify-center p-3">
        <div className="flex items-center gap-1.5 p-1 bg-white/10 rounded-full backdrop-blur-md border border-white/10">
          <button
            onClick={() => { setMode('breath'); setSecondsRemaining(120); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              mode === 'breath' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Wind className="w-3.5 h-3.5" />
            <span>2 Min Breath</span>
          </button>
          <button
            onClick={() => { setMode('reset'); setSecondsRemaining(300); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              mode === 'reset' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>5 Min Reset</span>
          </button>
          <button
            onClick={() => { setMode('detox'); setSecondsRemaining(600); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              mode === 'detox' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-300 hover:text-white'
            }`}
          >
            <Droplets className="w-3.5 h-3.5" />
            <span>10 Min Detox</span>
          </button>
        </div>
      </div>

      {/* Main Experience Screen */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-6 text-center">
        {/* EXPERIENCE 1: 2 MINUTE BREATH */}
        {mode === 'breath' && (
          <div className="space-y-8 flex flex-col items-center">
            {/* Expanding Luminous Sphere */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
              <div 
                className={`rounded-full transition-all duration-[4000ms] ease-in-out ${
                  breathPhase === 'Inhale' 
                    ? 'w-64 h-64 sm:w-72 sm:h-72 opacity-95 blur-md' 
                    : breathPhase === 'Hold' 
                    ? 'w-64 h-64 sm:w-72 sm:h-72 opacity-90' 
                    : breathPhase === 'Exhale' 
                    ? 'w-32 h-32 opacity-40 blur-lg' 
                    : 'w-32 h-32 opacity-30'
                }`}
                style={{
                  background: 'radial-gradient(circle, rgba(168, 85, 247, 0.9) 0%, rgba(244, 114, 182, 0.7) 40%, rgba(56, 189, 248, 0.4) 100%)',
                  boxShadow: '0 0 80px rgba(168, 85, 247, 0.5)'
                }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl sm:text-3xl font-display font-bold tracking-tight text-white drop-shadow">
                  {breathPhase}
                </span>
                <span className="text-xs font-mono text-indigo-200 mt-1 uppercase tracking-widest">
                  4 Seconds
                </span>
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-3xl font-mono font-bold text-white">
                {Math.floor(secondsRemaining / 60)}:{String(secondsRemaining % 60).padStart(2, '0')}
              </div>
              <p className="text-xs font-editorial text-slate-400 italic">
                Box breathing resets autonomic sympathetic overload.
              </p>
            </div>
          </div>
        )}

        {/* EXPERIENCE 2: 5 MINUTE RESET */}
        {mode === 'reset' && (
          <div className="space-y-6 flex flex-col items-center max-w-md">
            <div className="w-72 h-72 rounded-full overflow-hidden relative shadow-2xl border border-white/20">
              <div 
                className="w-full h-full animate-morph"
                style={{
                  background: 'radial-gradient(circle at 40% 40%, #06b6d4 0%, #3b82f6 50%, #6366f1 100%)',
                }}
              />
              <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]" />
            </div>

            <h3 className="text-xl font-display font-bold text-white">
              Liquid Neural Reset
            </h3>
            <p className="text-xs font-editorial text-slate-300 italic leading-relaxed">
              No demands. No metrics. Let the visual fluid dissolve residual cognitive residues.
            </p>
          </div>
        )}

        {/* EXPERIENCE 3: 10 MINUTE DETOX */}
        {mode === 'detox' && (
          <div className="space-y-6 flex flex-col items-center max-w-md">
            <div className="grid grid-cols-3 gap-3 w-full">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center space-y-2">
                <Sun className="w-5 h-5 text-amber-400 mx-auto animate-pulse" />
                <span className="text-xs font-semibold block text-slate-200">Pure Light</span>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center space-y-2">
                <Wind className="w-5 h-5 text-sky-400 mx-auto animate-pulse" />
                <span className="text-xs font-semibold block text-slate-200">Clouds</span>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center space-y-2">
                <Droplets className="w-5 h-5 text-teal-400 mx-auto animate-pulse" />
                <span className="text-xs font-semibold block text-slate-200">Water</span>
              </div>
            </div>

            <p className="text-sm font-editorial text-slate-300 italic">
              &ldquo;Step away from all screens after this. Go touch real stone or gaze at the horizon.&rdquo;
            </p>
          </div>
        )}
      </div>

      {/* Bottom Actions */}
      <div className="relative z-10 p-6 flex items-center justify-center gap-4 bg-slate-950/40 backdrop-blur-md border-t border-white/10">
        <button
          onClick={() => setIsRunning(!isRunning)}
          className="px-6 py-3 rounded-full bg-white text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-slate-200 active:scale-95 transition-all shadow-lg"
        >
          {isRunning ? <Pause className="w-4 h-4 fill-slate-950" /> : <Play className="w-4 h-4 fill-slate-950" />}
          <span>{isRunning ? 'Pause Flow' : 'Resume Flow'}</span>
        </button>
      </div>
    </div>
  );
};
