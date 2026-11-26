import React, { useState } from 'react';
import { Sparkles, Moon, Brain, Dumbbell, BookOpen, Activity, Zap } from 'lucide-react';

export const LifeAnalyticsView: React.FC = () => {
  const [selectedMetric, setSelectedMetric] = useState<'all' | 'mood-sleep' | 'study-focus' | 'body'>('all');

  return (
    <div className="space-y-6 pb-28 pt-2">
      {/* Header */}
      <header className="px-1">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 font-mono">
          Feature 12 · Holistic Equilibrium
        </span>
        <h1 className="text-3xl font-display font-bold text-slate-900 tracking-tight mt-0.5">
          Life Analytics
        </h1>
        <p className="text-sm text-slate-500 font-editorial italic mt-0.5">
          &ldquo;Every dimension of living informs every other dimension.&rdquo;
        </p>
      </header>

      {/* Hero Life Balance Ring */}
      <section className="glass-panel rounded-[28px] p-6 flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div 
          className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full blur-3xl opacity-20 bg-indigo-500 pointer-events-none"
        />

        <div className="flex items-center gap-6">
          {/* Life Balance Ring SVG */}
          <div className="relative w-28 h-28 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
              {/* Outer Ring: Mind */}
              <circle
                cx="18" cy="18" r="16"
                fill="none" stroke="#EEF2FF" strokeWidth="2.5"
              />
              <circle
                cx="18" cy="18" r="16"
                fill="none" stroke="#818CF8" strokeWidth="2.5"
                strokeDasharray="88, 100" strokeLinecap="round"
              />
              {/* Middle Ring: Body */}
              <circle
                cx="18" cy="18" r="12.5"
                fill="none" stroke="#ECFDF5" strokeWidth="2.5"
              />
              <circle
                cx="18" cy="18" r="12.5"
                fill="none" stroke="#34D399" strokeWidth="2.5"
                strokeDasharray="80, 100" strokeLinecap="round"
              />
              {/* Inner Ring: Knowledge */}
              <circle
                cx="18" cy="18" r="9"
                fill="none" stroke="#F0F9FF" strokeWidth="2.5"
              />
              <circle
                cx="18" cy="18" r="9"
                fill="none" stroke="#38BDF8" strokeWidth="2.5"
                strokeDasharray="92, 100" strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-base font-bold font-display text-slate-900">86</span>
              <span className="text-[9px] uppercase tracking-wider text-slate-400">Harmony</span>
            </div>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
              Composite Equilibrium
            </span>
            <h3 className="text-xl font-bold font-display text-slate-900">
              Optimal Autonomic Flow
            </h3>
            <p className="text-xs text-slate-500 font-editorial">
              Your sleep regularity (+8h) is directly sustaining cognitive endurance in physics.
            </p>
          </div>
        </div>

        {/* 3 Ring Dimension Legend */}
        <div className="space-y-1.5 text-xs font-medium text-slate-600 self-stretch sm:self-auto border-t sm:border-t-0 sm:border-l border-slate-200/80 pt-3 sm:pt-0 sm:pl-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
              <span>Mind Stillness</span>
            </div>
            <span className="font-mono font-bold text-slate-900">88%</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span>Physical Vitality</span>
            </div>
            <span className="font-mono font-bold text-slate-900">80%</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-sky-500" />
              <span>Cognitive Depth</span>
            </div>
            <span className="font-mono font-bold text-slate-900">92%</span>
          </div>
        </div>
      </section>

      {/* GRAPH 1: Mood vs Sleep (Curved Organic Spline) */}
      <section className="glass-panel rounded-[28px] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600">
              <Moon className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold font-display text-slate-900">
                Mood Equilibrium vs Sleep Hours
              </h3>
              <span className="text-xs text-slate-500">Last 7 Days Continuous Correlator</span>
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1 text-indigo-600 font-medium">
              <span className="w-2 h-2 rounded-full bg-indigo-600" /> Mood (0-100)
            </span>
            <span className="flex items-center gap-1 text-slate-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-slate-400" /> Sleep (h)
            </span>
          </div>
        </div>

        {/* Smooth Curved SVG Chart */}
        <div className="h-44 w-full relative pt-2">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 500 140" preserveAspectRatio="none">
            <defs>
              <linearGradient id="moodFill" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#818cf8" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#818cf8" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Smooth Spline Area */}
            <path
              d="M0,75 C70,90 140,40 210,50 C280,60 350,30 420,35 C460,40 500,20 500,20 L500,140 L0,140 Z"
              fill="url(#moodFill)"
            />
            {/* Smooth Mood Spline Line */}
            <path
              d="M0,75 C70,90 140,40 210,50 C280,60 350,30 420,35 C460,40 500,20 500,20"
              fill="none"
              stroke="#6366f1"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {/* Sleep Dashed Line */}
            <path
              d="M0,85 C70,75 140,65 210,70 C280,55 350,45 420,50 C460,45 500,40 500,40"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="2"
              strokeDasharray="4 4"
              strokeLinecap="round"
            />

            {/* Data points */}
            <circle cx="210" cy="50" r="4" fill="#6366f1" stroke="#ffffff" strokeWidth="2" />
            <circle cx="420" cy="35" r="4" fill="#6366f1" stroke="#ffffff" strokeWidth="2" />
            <circle cx="500" cy="20" r="5" fill="#6366f1" stroke="#ffffff" strokeWidth="2" />
          </svg>

          {/* Days axis */}
          <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono mt-3">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span className="font-bold text-indigo-700">Today (Sun)</span>
          </div>
        </div>
      </section>

      {/* GRAPH 2: Study vs Deep Focus Rhythm */}
      <section className="glass-panel rounded-[28px] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-sky-50 text-sky-600">
              <Brain className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold font-display text-slate-900">
                Cognitive Synthesis vs Flow
              </h3>
              <span className="text-xs text-slate-500">Daily Hours Logged</span>
            </div>
          </div>
          <span className="text-xs font-mono font-bold text-sky-700 px-2.5 py-1 rounded-full bg-sky-50 border border-sky-100">
            Avg 4.8h / Day
          </span>
        </div>

        {/* Smooth Curved Wave */}
        <div className="h-36 w-full relative pt-2">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 500 120" preserveAspectRatio="none">
            <defs>
              <linearGradient id="studyFill" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            <path
              d="M0,80 C60,40 120,60 180,30 C240,50 300,20 360,40 C420,20 480,15 500,10 L500,120 L0,120 Z"
              fill="url(#studyFill)"
            />
            <path
              d="M0,80 C60,40 120,60 180,30 C240,50 300,20 360,40 C420,20 480,15 500,10"
              fill="none"
              stroke="#0284c7"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>
          <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono mt-3">
            <span>2.5h</span>
            <span>4.0h</span>
            <span>3.5h</span>
            <span>5.2h</span>
            <span>4.5h</span>
            <span>5.8h</span>
            <span className="font-bold text-sky-700">6.0h Today</span>
          </div>
        </div>
      </section>

      {/* Energy Heatmap Calendar Grid */}
      <section className="glass-panel rounded-[28px] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-500" />
            <h3 className="text-base font-bold font-display text-slate-900">
              September Energy Topography
            </h3>
          </div>
          <span className="text-xs text-slate-400 font-mono">27 Days Recorded</span>
        </div>

        {/* 27 Days Matrix */}
        <div className="grid grid-cols-7 gap-2 pt-1">
          {[...Array(27)].map((_, i) => {
            const intensity = (i * 7 + 13) % 4; // 0 to 3
            const bgClass =
              intensity === 3
                ? 'bg-indigo-600 text-white shadow-sm'
                : intensity === 2
                ? 'bg-indigo-400 text-white'
                : intensity === 1
                ? 'bg-indigo-200 text-indigo-900'
                : 'bg-slate-100 text-slate-500';

            return (
              <div
                key={i}
                className={`h-9 rounded-xl flex items-center justify-center text-xs font-mono font-semibold ${bgClass}`}
              >
                {i + 1}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
