import React from 'react';
import { X, Sparkles, Layers, Atom, Flame, Brain, Moon, Feather, Mountain } from 'lucide-react';

interface CreateActionSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectAction: (actionKey: string) => void;
}

export const CreateActionSheet: React.FC<CreateActionSheetProps> = ({
  isOpen,
  onClose,
  onSelectAction,
}) => {
  if (!isOpen) return null;

  const actions = [
    { key: 'emotion', label: 'Plot Emotional Coordinates', desc: 'Drag orb on Energy vs Calm field', icon: Sparkles, color: 'text-indigo-600 bg-indigo-50' },
    { key: 'habits', label: 'Add Tower Habit Layer', desc: 'Add physical layer to an identity tower', icon: Layers, color: 'text-emerald-600 bg-emerald-50' },
    { key: 'deep-focus', label: 'Launch Deep Focus Flow', desc: 'Sacred timer with 108Hz binaural drone', icon: Flame, color: 'text-sky-600 bg-sky-50' },
    { key: 'brain-dump', label: 'Cast Brain Dump Thought', desc: 'Add floating synaptic node to canvas', icon: Brain, color: 'text-purple-600 bg-purple-50' },
    { key: 'sleep', label: 'Log Circadian Rest', desc: 'Moon phase, bedtime dial & quality', icon: Moon, color: 'text-blue-600 bg-blue-50' },
    { key: 'reflection', label: 'Daily Introspective Reflection', desc: 'Write notebook response to 3 prompts', icon: Feather, color: 'text-rose-600 bg-rose-50' },
    { key: 'mountain', label: 'Ascend Goal Mountain', desc: 'Inspect or record mountain milestone', icon: Mountain, color: 'text-amber-600 bg-amber-50' },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-[#F8FAFC] rounded-t-[32px] sm:rounded-[32px] shadow-2xl border border-white p-6 space-y-5 animate-in slide-in-from-bottom duration-300">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 font-mono">
              Quick Creation
            </span>
            <h3 className="text-xl font-display font-bold text-slate-900">
              What moved your life forward?
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Action Items List */}
        <div className="space-y-2.5">
          {actions.map((act) => {
            const Icon = act.icon;
            return (
              <button
                key={act.key}
                onClick={() => {
                  onClose();
                  onSelectAction(act.key);
                }}
                className="w-full p-3.5 rounded-2xl bg-white border border-slate-200/80 hover:border-indigo-300 hover:shadow-md transition-all flex items-center gap-3.5 text-left group"
              >
                <div className={`p-2.5 rounded-xl ${act.color} transition-transform group-hover:scale-110`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 font-display">
                    {act.label}
                  </h4>
                  <p className="text-xs text-slate-500 font-editorial">
                    {act.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
