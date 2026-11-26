import React, { useState } from 'react';
import { X, Moon, Sparkles, Check, Clock, CloudMoon, Flame } from 'lucide-react';
import { SleepRecord } from '../types/luma';

interface SleepJournalModalProps {
  initialSleep: SleepRecord;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updated: SleepRecord) => void;
}

export const SleepJournalModal: React.FC<SleepJournalModalProps> = ({
  initialSleep,
  isOpen,
  onClose,
  onSave,
}) => {
  const [bedtime, setBedtime] = useState(initialSleep.bedtime);
  const [wakeTime, setWakeTime] = useState(initialSleep.wakeTime);
  const [duration, setDuration] = useState(initialSleep.durationHours);
  const [quality, setQuality] = useState(initialSleep.qualityScore);
  const [morningEnergy, setMorningEnergy] = useState<SleepRecord['morningEnergy']>(initialSleep.morningEnergy);
  const [dreamNotes, setDreamNotes] = useState(initialSleep.dreamNotes);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave({
      bedtime,
      wakeTime,
      durationHours: duration,
      qualityScore: quality,
      morningEnergy,
      dreamNotes,
      moonPhase: initialSleep.moonPhase,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/65 backdrop-blur-xl flex flex-col items-center justify-start p-3 sm:p-6 animate-in fade-in duration-300">
      <div className="w-full max-w-2xl bg-[#F8FAFC] rounded-[32px] shadow-2xl border border-white/80 overflow-hidden my-auto flex flex-col max-h-[94vh]">
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200/60 bg-white/70 backdrop-blur-md sticky top-0 z-20">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700">
              Feature 08 · Circadian Architecture
            </span>
            <h2 className="text-xl font-display font-bold text-slate-900">
              Luxury Sleep Sanctuary
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-100 transition-colors text-slate-500 hover:text-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-6 space-y-6 flex-1">
          {/* Moon Header Banner */}
          <div className="p-6 rounded-3xl bg-slate-950 text-white relative overflow-hidden shadow-xl border border-slate-800">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-950 via-slate-950 to-blue-950" />
            <div className="relative z-10 flex items-center justify-between">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-indigo-400">
                  Celestial Alignment
                </span>
                <h3 className="text-2xl font-display font-bold text-white mt-1">
                  {initialSleep.moonPhase} Moon
                </h3>
                <p className="text-xs text-slate-400 font-editorial mt-0.5">
                  Deep REM sleep synchronizes with biological rhythms.
                </p>
              </div>

              {/* Luminous Moon Orb */}
              <div className="w-16 h-16 rounded-full bg-slate-200 relative overflow-hidden shadow-2xl shadow-indigo-500/20 flex items-center justify-center border-2 border-white/30">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,_#ffffff_0%,_#cbd5e1_60%,_#64748b_100%)]" />
                <Moon className="w-6 h-6 text-slate-700 relative z-10" />
              </div>
            </div>
          </div>

          {/* Times & Duration Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl glass-panel space-y-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Bedtime Anchor
              </span>
              <input
                type="text"
                value={bedtime}
                onChange={(e) => setBedtime(e.target.value)}
                className="w-full text-lg font-bold font-mono text-slate-900 bg-transparent focus:outline-none"
              />
              <span className="text-[10px] text-slate-400">Melatonin window</span>
            </div>

            <div className="p-4 rounded-2xl glass-panel space-y-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Awakening
              </span>
              <input
                type="text"
                value={wakeTime}
                onChange={(e) => setWakeTime(e.target.value)}
                className="w-full text-lg font-bold font-mono text-slate-900 bg-transparent focus:outline-none"
              />
              <span className="text-[10px] text-slate-400">Natural daylight</span>
            </div>

            <div className="p-4 rounded-2xl glass-panel space-y-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Rest Restored
              </span>
              <div className="text-lg font-bold font-mono text-indigo-700">
                {duration} Hours
              </div>
              <span className="text-[10px] text-emerald-600 font-semibold">98% efficiency</span>
            </div>
          </div>

          {/* Quality Wheel & Morning Energy */}
          <div className="glass-panel rounded-3xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Somatic Quality Index
                </span>
                <h4 className="text-lg font-bold font-display text-slate-900">
                  {quality}% Restorative Depth
                </h4>
              </div>
              <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-indigo-100 text-indigo-800">
                Optimal Zone
              </span>
            </div>

            {/* Slider */}
            <input
              type="range"
              min="50"
              max="100"
              value={quality}
              onChange={(e) => setQuality(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />

            {/* Morning Energy Selector */}
            <div className="space-y-2 pt-2">
              <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider block">
                Morning Emergence State
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(['Grounded', 'Vibrant', 'Slow', 'Restless'] as const).map((energy) => (
                  <button
                    key={energy}
                    onClick={() => setMorningEnergy(energy)}
                    className={`py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                      morningEnergy === energy
                        ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {energy}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Dream Notes */}
          <div className="glass-panel rounded-3xl p-6 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
              Subconscious & Dream Journal
            </span>
            <textarea
              value={dreamNotes}
              onChange={(e) => setDreamNotes(e.target.value)}
              placeholder="What imagery emerged from the subconscious during the night?"
              rows={3}
              className="w-full p-4 rounded-2xl bg-white border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-indigo-400 font-editorial resize-none italic"
            />
          </div>

          {/* Weekly Sleep River Flow */}
          <div className="glass-panel rounded-3xl p-6 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
              Weekly Circadian River
            </span>
            <div className="w-full h-14 rounded-2xl bg-gradient-to-r from-indigo-900 via-blue-800 to-indigo-950 p-2 flex items-center justify-between text-white text-[11px] font-mono px-4 shadow-inner">
              <span>Mon: 7.8h</span>
              <span>Tue: 8.2h</span>
              <span>Wed: 7.5h</span>
              <span>Thu: 8.0h</span>
              <span>Fri: 8.5h</span>
              <span className="font-bold text-indigo-300">Today: 8.0h</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-white/90 border-t border-slate-200 flex items-center justify-end gap-3 sticky bottom-0 z-20">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 shadow-md flex items-center gap-2 active:scale-95 transition-all"
          >
            <Check className="w-4 h-4" />
            <span>Record Rest</span>
          </button>
        </div>
      </div>
    </div>
  );
};
