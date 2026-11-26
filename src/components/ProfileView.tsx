import React, { useState } from 'react';
import { 
  User, 
  Sparkles, 
  Award, 
  BookOpen, 
  Laptop, 
  Layers, 
  Settings, 
  RotateCcw, 
  Compass, 
  CheckCircle2, 
  ShieldCheck,
  ChevronRight,
  Target
} from 'lucide-react';
import { UserProfile, IdentityPillar, ProjectItem, BookItem } from '../types/luma';

interface ProfileViewProps {
  profile: UserProfile;
  pillars: IdentityPillar[];
  projects: ProjectItem[];
  books: BookItem[];
  onOpenGalaxy: () => void;
  onOpenHabits: () => void;
  onReopenOnboarding: () => void;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  profile,
  pillars,
  projects,
  books,
  onOpenGalaxy,
  onOpenHabits,
  onReopenOnboarding,
  onUpdateProfile,
}) => {
  const [editingPhilosophy, setEditingPhilosophy] = useState(false);
  const [philosophyText, setPhilosophyText] = useState(profile.philosophy);

  const achievements = [
    { title: 'Identity Architect', desc: 'Added 50+ physical layers across all 5 towers', unlocked: true },
    { title: 'The 108Hz Flow', desc: 'Sustained 2+ unbroken hours in Sacred Deep Focus', unlocked: true },
    { title: 'Celestial Chronometer', desc: 'Maintained circadian balance for 7 consecutive days', unlocked: true },
    { title: 'Summit Ascent', desc: 'Reached Camp 3 on the SmartMeds Mountain', unlocked: false },
  ];

  return (
    <div className="space-y-6 pb-28 pt-2">
      {/* Header */}
      <header className="px-1">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 font-mono">
          Identity Profile
        </span>
        <h1 className="text-3xl font-display font-bold text-slate-900 tracking-tight mt-0.5">
          {profile.name}&apos;s Continuum
        </h1>
        <p className="text-sm text-slate-500 font-editorial italic mt-0.5">
          Role: {profile.role} · {profile.age} Years of Age
        </p>
      </header>

      {/* Hero Portrait & Philosophy Card */}
      <section className="glass-panel rounded-[28px] p-6 space-y-5 relative overflow-hidden">
        <div className="flex items-center gap-4">
          {/* Avatar representation with gradient ring */}
          <div className="relative w-16 h-16 rounded-full p-1 bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
            <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-white">
              <span className="text-xl font-bold font-display">
                {profile.name.charAt(0)}
              </span>
            </div>
            <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center text-white text-[9px] font-bold">
              ✓
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold font-display text-slate-900">
              {profile.name}
            </h2>
            <span className="text-xs text-indigo-700 font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-100 mt-1 inline-block">
              {profile.role} · First Principles Thinker
            </span>
          </div>
        </div>

        {/* Life Philosophy */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono">
              Core Life Philosophy
            </span>
            <button
              onClick={() => {
                if (editingPhilosophy) {
                  onUpdateProfile({ philosophy: philosophyText });
                  setEditingPhilosophy(false);
                } else {
                  setEditingPhilosophy(true);
                }
              }}
              className="text-xs text-indigo-600 font-semibold hover:text-indigo-800"
            >
              {editingPhilosophy ? 'Save Principle' : 'Refine'}
            </button>
          </div>

          {editingPhilosophy ? (
            <textarea
              value={philosophyText}
              onChange={(e) => setPhilosophyText(e.target.value)}
              rows={2}
              className="w-full text-sm font-editorial italic text-slate-800 bg-slate-50 p-2 rounded-xl border border-slate-200 focus:outline-none"
            />
          ) : (
            <p className="text-sm font-editorial italic text-slate-800 leading-relaxed">
              &ldquo;{profile.philosophy}&rdquo;
            </p>
          )}
        </div>

        {/* Current Core Objective */}
        <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-amber-50/60 border border-amber-200/70 text-amber-950">
          <Target className="w-5 h-5 text-amber-600 shrink-0" />
          <div className="text-xs">
            <span className="font-bold font-mono block text-amber-900">Paramount Vision</span>
            <span className="font-medium text-slate-800">{profile.mainGoal}</span>
          </div>
        </div>
      </section>

      {/* Mini Galaxy Widget */}
      <section 
        onClick={onOpenGalaxy}
        className="glass-panel rounded-[28px] p-6 cursor-pointer group hover:border-indigo-300 transition-all space-y-3"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-indigo-600" />
            <h3 className="text-base font-bold font-display text-slate-900">
              Cosmic 365 Memory Galaxy
            </h3>
          </div>
          <span className="text-xs text-indigo-600 font-semibold group-hover:translate-x-0.5 transition-transform">
            Launch Canvas →
          </span>
        </div>

        {/* Visual Mini Galaxy Star Strip */}
        <div className="h-16 rounded-2xl bg-slate-950 p-3 flex items-center justify-between overflow-hidden relative shadow-inner">
          <div className="flex items-center gap-1.5 w-full justify-around">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full"
                style={{
                  backgroundColor: ['#818CF8', '#34D399', '#38BDF8', '#FBBF24', '#F472B6'][i % 5],
                  opacity: (i % 4) * 0.25 + 0.35,
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Identity Pillars Overview */}
      <section className="glass-panel rounded-[28px] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-600" />
            <h3 className="text-base font-bold font-display text-slate-900">
              Identity Pillar Monuments
            </h3>
          </div>
          <button
            onClick={onOpenHabits}
            className="text-xs text-emerald-700 font-semibold hover:text-emerald-900"
          >
            Inspect Towers
          </button>
        </div>

        <div className="grid grid-cols-5 gap-2 text-center">
          {pillars.map((p) => {
            const comp = p.habits.filter((h) => h.completed).length;
            return (
              <div key={p.name} className="p-2.5 rounded-2xl bg-white border border-slate-200">
                <span className="text-xs font-bold text-slate-900 block">{p.name}</span>
                <span className="text-[10px] text-slate-400 font-mono">{comp}/{p.habits.length}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Achievement Showcase */}
      <section className="glass-panel rounded-[28px] p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Award className="w-4 h-4 text-amber-500" />
          <h3 className="text-base font-bold font-display text-slate-900">
            Apple Design & Human Mastery Milestones
          </h3>
        </div>

        <div className="space-y-2.5">
          {achievements.map((ach, idx) => (
            <div
              key={idx}
              className={`p-3.5 rounded-2xl border flex items-center justify-between ${
                ach.unlocked
                  ? 'bg-amber-50/40 border-amber-200 text-slate-900'
                  : 'bg-white/60 border-slate-200 text-slate-400'
              }`}
            >
              <div>
                <span className="text-xs font-bold font-display block">
                  {ach.title}
                </span>
                <span className="text-[11px] text-slate-500">
                  {ach.desc}
                </span>
              </div>
              <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full ${
                ach.unlocked ? 'bg-amber-100 text-amber-900 font-bold' : 'bg-slate-100 text-slate-400'
              }`}>
                {ach.unlocked ? 'Unlocked' : 'In Progress'}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* System Settings & Onboarding Replay */}
      <section className="glass-panel rounded-[28px] p-6 space-y-3">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 font-mono">
          System Preferences & Experience Flow
        </h3>

        <div className="space-y-2">
          <button
            onClick={onReopenOnboarding}
            className="w-full p-4 rounded-2xl bg-white border border-slate-200 hover:border-indigo-300 flex items-center justify-between text-slate-800 transition-all text-left"
          >
            <div className="flex items-center gap-3">
              <RotateCcw className="w-4 h-4 text-indigo-600" />
              <div>
                <span className="text-xs font-bold block">Re-experience LUMA Onboarding (6 Screens)</span>
                <span className="text-[11px] text-slate-400">Walk through the dynamic orb, coordinate field & galaxy intro</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </button>
        </div>
      </section>
    </div>
  );
};
