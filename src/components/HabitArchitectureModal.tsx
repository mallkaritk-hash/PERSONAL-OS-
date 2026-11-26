import React, { useState } from 'react';
import { X, CheckCircle2, Circle, Layers, Plus, Sparkles, Dumbbell, Brain, Atom, Laptop, Heart } from 'lucide-react';
import { IdentityPillar, HabitItem } from '../types/luma';

interface HabitArchitectureModalProps {
  pillars: IdentityPillar[];
  initialPillarName?: string;
  isOpen: boolean;
  onClose: () => void;
  onToggleHabit: (pillarName: string, habitId: string) => void;
  onAddHabit?: (pillarName: string, habit: Omit<HabitItem, 'id' | 'completed'>) => void;
}

export const HabitArchitectureModal: React.FC<HabitArchitectureModalProps> = ({
  pillars,
  initialPillarName,
  isOpen,
  onClose,
  onToggleHabit,
}) => {
  const [activePillar, setActivePillar] = useState<'Mind' | 'Body' | 'Knowledge' | 'Craft' | 'Spirit'>(
    (initialPillarName as any) || 'Body'
  );
  const [newHabitName, setNewHabitName] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  if (!isOpen) return null;

  const currentPillarData = pillars.find((p) => p.name === activePillar) || pillars[0];
  const completedCount = currentPillarData.habits.filter((h) => h.completed).length;
  const totalCount = currentPillarData.habits.length;

  const getPillarIcon = (name: string) => {
    switch (name) {
      case 'Mind': return <Brain className="w-4 h-4" />;
      case 'Body': return <Dumbbell className="w-4 h-4" />;
      case 'Knowledge': return <Atom className="w-4 h-4" />;
      case 'Craft': return <Laptop className="w-4 h-4" />;
      case 'Spirit': return <Heart className="w-4 h-4" />;
      default: return <Layers className="w-4 h-4" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/65 backdrop-blur-xl flex flex-col items-center justify-start p-3 sm:p-6 animate-in fade-in duration-300">
      <div className="w-full max-w-2xl bg-[#F8FAFC] rounded-[32px] shadow-2xl border border-white/80 overflow-hidden my-auto flex flex-col max-h-[94vh]">
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200/60 bg-white/70 backdrop-blur-md sticky top-0 z-20">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600">
              Feature 02 · Identity Architecture
            </span>
            <h2 className="text-xl font-display font-bold text-slate-900">
              The 5 Architectural Towers
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-100 transition-colors text-slate-500 hover:text-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 space-y-6 flex-1">
          {/* Philosophy Banner */}
          <div className="text-center max-w-md mx-auto">
            <p className="text-sm font-editorial text-slate-600 italic">
              &ldquo;No streaks. No calendars. Only identity. Each action adds another physical layer to the monuments of who you are becoming.&rdquo;
            </p>
          </div>

          {/* 5 Towers 3D-styled Interactive Stage */}
          <div className="p-6 rounded-3xl bg-slate-900 text-white shadow-xl relative overflow-hidden border border-slate-800">
            {/* Subtle ambient light behind pillars */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900 to-indigo-950/40 pointer-events-none" />

            <div className="relative z-10 grid grid-cols-5 gap-3 items-end min-h-[170px] pt-4">
              {pillars.map((pillar) => {
                const comp = pillar.habits.filter((h) => h.completed).length;
                const tot = pillar.habits.length;
                const ratio = tot > 0 ? comp / tot : 0;
                const heightPx = Math.min(150, 48 + ratio * 100);
                const isSelected = pillar.name === activePillar;

                return (
                  <button
                    key={pillar.name}
                    onClick={() => setActivePillar(pillar.name)}
                    className="flex flex-col items-center group cursor-pointer focus:outline-none"
                  >
                    {/* Architectural Pillar Body */}
                    <div className="relative w-full max-w-[50px] flex items-end justify-center h-[155px]">
                      {/* Halo when selected */}
                      {isSelected && (
                        <div className="absolute inset-x-0 -bottom-2 h-14 bg-emerald-400/20 blur-md rounded-full" />
                      )}

                      <div
                        className={`w-full rounded-2xl p-[2px] transition-all duration-700 ease-out shadow-2xl relative ${
                          isSelected ? 'ring-2 ring-emerald-400 scale-105' : 'opacity-80 group-hover:opacity-100'
                        }`}
                        style={{
                          height: `${heightPx}px`,
                          background: 'linear-gradient(to top, rgba(255,255,255,0.15), rgba(255,255,255,0.4))',
                        }}
                      >
                        {/* Gradient core */}
                        <div className={`w-full h-full rounded-[14px] bg-gradient-to-t ${pillar.gradient} relative overflow-hidden p-1 flex flex-col justify-end gap-1.5`}>
                          {/* Physical glass layers */}
                          {pillar.habits.map((h) => (
                            <div
                              key={h.id}
                              className={`w-full h-3 rounded transition-all duration-500 ${
                                h.completed 
                                  ? 'bg-white/95 shadow-sm transform translate-y-0' 
                                  : 'bg-white/20'
                              }`}
                            />
                          ))}
                          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-white/40 pointer-events-none" />
                        </div>
                      </div>
                    </div>

                    {/* Pillar Name & Stats */}
                    <div className="mt-3 text-center">
                      <span className={`text-xs font-semibold block ${isSelected ? 'text-emerald-400' : 'text-slate-300'}`}>
                        {pillar.name}
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono">
                        {comp}/{tot}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Workspace Selector Tabs */}
          <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-slate-200/60 overflow-x-auto no-scrollbar">
            {pillars.map((p) => {
              const isSelected = p.name === activePillar;
              return (
                <button
                  key={p.name}
                  onClick={() => setActivePillar(p.name)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {getPillarIcon(p.name)}
                  <span>{p.name}</span>
                </button>
              );
            })}
          </div>

          {/* Focused Pillar Workspace */}
          <div className="glass-panel rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {activePillar} Identity Workspace
                </span>
                <h3 className="text-lg font-display font-bold text-slate-900">
                  {currentPillarData.description}
                </h3>
              </div>
              <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800">
                {completedCount} / {totalCount} completed
              </span>
            </div>

            {/* Habit Items List with sliding layer animation on toggle */}
            <div className="space-y-3 pt-1">
              {currentPillarData.habits.map((habit) => (
                <div
                  key={habit.id}
                  onClick={() => onToggleHabit(activePillar, habit.id)}
                  className={`group p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex items-start justify-between ${
                    habit.completed
                      ? 'bg-emerald-50/50 border-emerald-200/60 text-slate-500'
                      : 'bg-white border-slate-200 hover:border-emerald-300 hover:shadow-md text-slate-800'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <button
                      type="button"
                      className={`mt-0.5 transition-transform duration-300 group-hover:scale-110 ${
                        habit.completed ? 'text-emerald-600' : 'text-slate-300'
                      }`}
                    >
                      {habit.completed ? (
                        <CheckCircle2 className="w-5 h-5 fill-emerald-100" />
                      ) : (
                        <Circle className="w-5 h-5" />
                      )}
                    </button>
                    <div>
                      <p className={`text-sm font-semibold tracking-tight ${habit.completed ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                        {habit.name}
                      </p>
                      {habit.notes && (
                        <p className="text-xs text-slate-400 font-editorial mt-0.5 italic">
                          {habit.notes}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-right">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                      {habit.frequency}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100/70 text-emerald-800">
                      Weight {habit.weight}x
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-white/90 border-t border-slate-200 flex items-center justify-between sticky bottom-0 z-20">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>Habits physically shift the tower center of mass</span>
          </div>
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 shadow-md active:scale-95 transition-all"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
