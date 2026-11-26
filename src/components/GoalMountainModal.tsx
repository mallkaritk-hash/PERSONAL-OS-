import React from 'react';
import { X, Mountain, Flag, Sparkles, CheckCircle2, ChevronUp } from 'lucide-react';
import { Milestone } from '../types/luma';

interface GoalMountainModalProps {
  isOpen: boolean;
  onClose: () => void;
  milestones: Milestone[];
  onToggleMilestone: (id: string) => void;
}

export const GoalMountainModal: React.FC<GoalMountainModalProps> = ({
  isOpen,
  onClose,
  milestones,
  onToggleMilestone,
}) => {
  if (!isOpen) return null;

  const completedCount = milestones.filter((m) => m.completed).length;
  const currentElevation = completedCount * 1400; // Simulated current altitude

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/65 backdrop-blur-xl flex flex-col items-center justify-start p-3 sm:p-6 animate-in fade-in duration-300">
      <div className="w-full max-w-2xl bg-[#F8FAFC] rounded-[32px] shadow-2xl border border-white/80 overflow-hidden my-auto flex flex-col max-h-[94vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200/60 bg-white/70 backdrop-blur-md sticky top-0 z-20">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600">
              Feature 11 · Topological Vision
            </span>
            <h2 className="text-xl font-display font-bold text-slate-900">
              Goal Mountain: Launch SmartMeds
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-100 transition-colors text-slate-500 hover:text-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Mountain Body */}
        <div className="overflow-y-auto p-6 space-y-6 flex-1">
          {/* Mountain Canvas Stage */}
          <div className="relative rounded-3xl bg-slate-950 text-white p-6 overflow-hidden min-h-[360px] flex flex-col justify-between border border-slate-800 shadow-2xl">
            {/* Mountain SVG Silhouette and Glowing Summit */}
            <div className="absolute inset-0 pointer-events-none">
              <svg className="w-full h-full" viewBox="0 0 400 300" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="mountainGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#312e81" stopOpacity="0.8" />
                    <stop offset="50%" stopColor="#1e1b4b" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#0f172a" stopOpacity="1" />
                  </linearGradient>
                  <linearGradient id="ridgeLight" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.2" />
                  </linearGradient>
                </defs>

                {/* Background Peaks */}
                <path d="M0,300 L90,130 L160,210 L280,70 L350,170 L400,300 Z" fill="#0b0f19" opacity="0.6" />
                {/* Foreground Mountain Mass */}
                <path d="M0,300 L60,190 L140,240 L200,60 L270,180 L340,110 L400,300 Z" fill="url(#mountainGrad)" />
                {/* Ridge Line */}
                <path d="M60,190 L200,60 L270,180" stroke="url(#ridgeLight)" strokeWidth="3" fill="none" />
              </svg>
            </div>

            {/* Glowing Summit Star */}
            <div className="absolute top-10 left-1/2 -translate-x-1/2 flex flex-col items-center">
              <div className="relative w-10 h-10 rounded-full bg-amber-400/20 blur-md animate-pulse-slow" />
              <div className="absolute top-2 w-6 h-6 rounded-full bg-amber-300 shadow-lg shadow-amber-300 flex items-center justify-center">
                <Flag className="w-3.5 h-3.5 text-slate-950" />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-300 font-bold mt-1">
                Summit: 6,200m (Oct 28)
              </span>
            </div>

            {/* Top Stat Overlay */}
            <div className="relative z-10 flex items-center justify-between">
              <div>
                <span className="text-xs font-mono text-slate-400">Current Altitude</span>
                <div className="text-2xl font-bold font-display text-white">
                  {currentElevation}m / 6,200m
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs font-mono text-slate-400">Expedition Status</span>
                <div className="text-sm font-bold text-amber-400">
                  {completedCount} of {milestones.length} Camps Reached
                </div>
              </div>
            </div>

            {/* Elevation indicator climber bar */}
            <div className="relative z-10 space-y-2 pt-16">
              <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                <span>Base Camp (Valley)</span>
                <span className="text-amber-300 flex items-center gap-1 font-bold">
                  <ChevronUp className="w-4 h-4 animate-bounce" />
                  Ascending
                </span>
                <span>The Summit</span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 via-orange-400 to-rose-400 transition-all duration-700"
                  style={{ width: `${(completedCount / milestones.length) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Camps / Milestones interactive trail */}
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block font-mono">
              Expedition Camps Along The Ridge
            </span>

            <div className="space-y-2.5">
              {milestones.map((m, idx) => (
                <div
                  key={m.id}
                  onClick={() => onToggleMilestone(m.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                    m.completed
                      ? 'bg-amber-50/60 border-amber-300 text-slate-900 shadow-sm'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <button
                      type="button"
                      className={`w-6 h-6 rounded-full flex items-center justify-center border-2 ${
                        m.completed ? 'bg-amber-500 border-amber-500 text-white' : 'border-slate-300'
                      }`}
                      aria-label={m.completed ? "Mark camp reached" : "Mark camp unreached"}
                    >
                      {m.completed && <CheckCircle2 className="w-4 h-4" />}
                    </button>
                    <div>
                      <span className="text-xs font-mono font-bold text-amber-800 block">
                        Camp {idx + 1} · {m.elevation}m
                      </span>
                      <p className="text-sm font-semibold tracking-tight text-slate-900">
                        {m.title}
                      </p>
                    </div>
                  </div>

                  <span className="text-xs text-slate-400 font-mono">
                    {m.date}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-white/90 border-t border-slate-200 flex items-center justify-end sticky bottom-0 z-20">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 shadow-md active:scale-95 transition-all"
          >
            Close Landscape
          </button>
        </div>
      </div>
    </div>
  );
};
