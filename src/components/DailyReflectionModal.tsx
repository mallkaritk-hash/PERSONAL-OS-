import React, { useState } from 'react';
import { X, BookOpen, Check, Sparkles, Feather, Calendar } from 'lucide-react';

interface DailyReflectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveReflection: (entry: { q1: string; q2: string; q3: string }) => void;
}

export const DailyReflectionModal: React.FC<DailyReflectionModalProps> = ({
  isOpen,
  onClose,
  onSaveReflection,
}) => {
  const [q1, setQ1] = useState('Deep cognitive focus during the Maxwell derivations. Feeling unburdened by outside noise.');
  const [q2, setQ2] = useState('Encountered minor fatigue around 3 PM; took a walking break instead of scrolling.');
  const [q3, setQ3] = useState('Wake up without looking at notifications, hydrate immediately, and solve the remaining math integrals.');

  if (!isOpen) return null;

  const handleSave = () => {
    onSaveReflection({ q1, q2, q3 });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/65 backdrop-blur-xl flex flex-col items-center justify-start p-3 sm:p-6 animate-in fade-in duration-300">
      <div className="w-full max-w-2xl bg-[#FAF9F5] rounded-[32px] shadow-2xl border border-stone-200 overflow-hidden my-auto flex flex-col max-h-[94vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-stone-200/80 bg-[#F5F3EC]/80 backdrop-blur-md sticky top-0 z-20">
          <div className="flex items-center gap-2">
            <Feather className="w-4 h-4 text-purple-700" />
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-purple-700 block">
                Feature 10 · Introspective Synthesis
              </span>
              <h2 className="text-xl font-display font-bold text-stone-900">
                Daily Reflection Notebook
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-stone-200/50 transition-colors text-stone-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Notebook Body */}
        <div className="overflow-y-auto p-6 space-y-6 flex-1">
          <div className="text-center max-w-md mx-auto">
            <span className="text-xs font-mono uppercase tracking-widest text-stone-400">
              Sunday · September 27, 2026
            </span>
            <p className="text-sm font-editorial text-stone-700 italic mt-1">
              &ldquo;We do not learn from experience. We learn from reflecting on experience.&rdquo;
            </p>
          </div>

          {/* 3 Introspective Questions */}
          <div className="space-y-5">
            {/* Question 1 */}
            <div className="p-5 rounded-2xl bg-white border border-stone-200/90 shadow-sm space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-purple-900 block font-mono">
                1. What moved your life or mind forward today?
              </label>
              <textarea
                value={q1}
                onChange={(e) => setQ1(e.target.value)}
                rows={3}
                className="w-full text-sm text-stone-800 bg-transparent resize-none focus:outline-none font-editorial leading-relaxed italic placeholder:text-stone-300"
                placeholder="Write freely..."
              />
            </div>

            {/* Question 2 */}
            <div className="p-5 rounded-2xl bg-white border border-stone-200/90 shadow-sm space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-purple-900 block font-mono">
                2. Where did you encounter resistance, and what did it teach you?
              </label>
              <textarea
                value={q2}
                onChange={(e) => setQ2(e.target.value)}
                rows={3}
                className="w-full text-sm text-stone-800 bg-transparent resize-none focus:outline-none font-editorial leading-relaxed italic placeholder:text-stone-300"
                placeholder="Write freely..."
              />
            </div>

            {/* Question 3 */}
            <div className="p-5 rounded-2xl bg-white border border-stone-200/90 shadow-sm space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-purple-900 block font-mono">
                3. What single sacred intention will you hold for tomorrow?
              </label>
              <textarea
                value={q3}
                onChange={(e) => setQ3(e.target.value)}
                rows={3}
                className="w-full text-sm text-stone-800 bg-transparent resize-none focus:outline-none font-editorial leading-relaxed italic placeholder:text-stone-300"
                placeholder="Write freely..."
              />
            </div>
          </div>

          {/* Stacked Memory Archive Cards */}
          <div className="space-y-3 pt-2">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-400 block font-mono">
              Stacked Memory Archive
            </span>

            <div className="space-y-2.5">
              <div className="p-4 rounded-2xl bg-stone-100/70 border border-stone-200 text-xs space-y-1">
                <div className="flex items-center justify-between text-stone-500 font-mono">
                  <span>Saturday · Sep 26</span>
                  <span className="text-purple-700 font-semibold">Calm & Grounded</span>
                </div>
                <p className="font-editorial text-stone-700 italic">
                  &ldquo;Deep gratitude for silent morning hours before the world started texting.&rdquo;
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-stone-100/70 border border-stone-200 text-xs space-y-1">
                <div className="flex items-center justify-between text-stone-500 font-mono">
                  <span>Friday · Sep 25</span>
                  <span className="text-purple-700 font-semibold">Hopeful & Clear</span>
                </div>
                <p className="font-editorial text-stone-700 italic">
                  &ldquo;Shared a long conversation with Maya about healthcare access in rural areas.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#F5F3EC] border-t border-stone-200 flex items-center justify-end gap-3 sticky bottom-0 z-20">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-stone-600 hover:bg-stone-200/60"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2.5 rounded-xl bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800 shadow-md flex items-center gap-2 active:scale-95 transition-all"
          >
            <Check className="w-4 h-4" />
            <span>Seal Entry</span>
          </button>
        </div>
      </div>
    </div>
  );
};
