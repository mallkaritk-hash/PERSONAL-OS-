import React, { useState } from 'react';
import { X, Sparkles, ZoomIn, ZoomOut, Calendar, Clock, Layers, Flame } from 'lucide-react';
import { GalaxyStar } from '../types/luma';

interface YearGalaxyModalProps {
  stars: GalaxyStar[];
  isOpen: boolean;
  onClose: () => void;
}

export const YearGalaxyModal: React.FC<YearGalaxyModalProps> = ({
  stars,
  isOpen,
  onClose,
}) => {
  const [selectedStar, setSelectedStar] = useState<GalaxyStar | null>(stars[269] || stars[0]); // Day 270 is today
  const [activeMonth, setActiveMonth] = useState<string>('All');

  if (!isOpen) return null;

  const months = ['All', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const filteredStars = activeMonth === 'All' 
    ? stars 
    : stars.filter((s) => s.month === activeMonth);

  return (
    <div className="fixed inset-0 z-50 bg-[#030611] text-white flex flex-col justify-between overflow-hidden animate-in fade-in duration-500">
      {/* Top Header Bar */}
      <div className="relative z-20 flex items-center justify-between p-6 bg-slate-950/60 backdrop-blur-md border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-indigo-400 font-mono">
              Feature 15 · Cosmic Chronicle
            </span>
            <span className="text-white/30">·</span>
            <span className="text-xs text-slate-400">365 Days of Existence</span>
          </div>
          <h2 className="text-xl font-display font-bold text-white mt-0.5">
            The 365 Year Galaxy
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Month Filter Selector */}
      <div className="relative z-20 px-6 py-2 bg-slate-950/40 backdrop-blur-sm border-b border-white/5 flex items-center gap-2 overflow-x-auto no-scrollbar">
        {months.map((m) => (
          <button
            key={m}
            onClick={() => setActiveMonth(m)}
            className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              activeMonth === m
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      {/* Main Cosmic Star Field Canvas */}
      <div className="relative flex-1 w-full overflow-y-auto p-6 flex flex-col items-center">
        {/* Ambient Nebula backdrops */}
        <div className="absolute top-[20%] left-[10%] w-96 h-96 rounded-full bg-indigo-600/15 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[20%] right-[10%] w-96 h-96 rounded-full bg-purple-600/15 blur-[120px] pointer-events-none" />

        {/* 365 Stars Matrix */}
        <div className="relative z-10 max-w-4xl w-full grid grid-cols-7 sm:grid-cols-14 md:grid-cols-20 gap-2.5 py-6">
          {filteredStars.map((star) => {
            const isSelected = selectedStar?.dayOfYear === star.dayOfYear;
            const isToday = star.dayOfYear === 270;
            const opacity = Math.max(0.25, star.balanceScore / 100);

            return (
              <button
                key={star.dayOfYear}
                onClick={() => setSelectedStar(star)}
                className={`group relative flex flex-col items-center justify-center p-1 rounded-xl transition-all duration-300 focus:outline-none ${
                  isSelected ? 'scale-125 z-20' : 'hover:scale-115'
                }`}
                title={`${star.dateString} · Balance: ${star.balanceScore}%`}
              >
                {/* Glow ring when selected or today */}
                {isSelected && (
                  <div
                    className="absolute -inset-1 rounded-full blur-md opacity-90 animate-pulse"
                    style={{ background: star.color }}
                  />
                )}

                {/* Star Orb */}
                <div
                  className={`w-3.5 h-3.5 rounded-full transition-all duration-300 relative ${
                    isToday ? 'ring-2 ring-white scale-110' : ''
                  }`}
                  style={{
                    backgroundColor: star.color,
                    opacity: opacity,
                    boxShadow: `0 0 ${star.balanceScore / 8}px ${star.color}`,
                  }}
                />

                <span className="text-[9px] font-mono text-slate-500 mt-1 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {star.dayOfYear}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Day Inspection Card (Bottom Drawer) */}
      {selectedStar && (
        <div className="relative z-20 p-5 bg-slate-900/90 backdrop-blur-2xl border-t border-white/15 max-w-xl mx-auto w-full rounded-t-3xl shadow-2xl animate-in slide-in-from-bottom duration-300">
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div
                className="w-3.5 h-3.5 rounded-full shadow-md"
                style={{ backgroundColor: selectedStar.color }}
              />
              <div>
                <span className="text-xs font-mono font-bold text-white">
                  {selectedStar.dateString}
                </span>
                <span className="text-[11px] text-slate-400 block">
                  Day {selectedStar.dayOfYear} of 365
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-white/10 text-white border border-white/15">
                Balance: {selectedStar.balanceScore}%
              </span>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-500/30 text-indigo-300 border border-indigo-500/40">
                {selectedStar.primaryEmotion}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 text-xs">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-0.5">
              <span className="text-[10px] uppercase font-mono text-slate-400">Deep Study</span>
              <div className="text-sm font-bold text-sky-300">
                {selectedStar.hoursStudied} Hours Synthesized
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-0.5">
              <span className="text-[10px] uppercase font-mono text-slate-400">Identity Layers</span>
              <div className="text-sm font-bold text-emerald-300">
                {selectedStar.habitsCompleted} Habits Completed
              </div>
            </div>
          </div>

          <p className="text-xs font-editorial text-slate-300 italic mt-3 line-clamp-2">
            &ldquo;{selectedStar.summary}&rdquo;
          </p>
        </div>
      )}
    </div>
  );
};
