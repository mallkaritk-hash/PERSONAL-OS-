import React from 'react';
import { 
  Sparkles, 
  ArrowUpRight, 
  CheckCircle2, 
  Circle, 
  Clock, 
  Layers, 
  BookOpen, 
  Dumbbell, 
  Atom, 
  Laptop, 
  Heart,
  ChevronRight,
  Flame,
  Sun
} from 'lucide-react';
import { 
  EmotionCoordinates, 
  IdentityPillar, 
  PriorityItem, 
  TimelineEvent, 
  UserProfile 
} from '../types/luma';

interface TodayViewProps {
  profile: UserProfile;
  emotion: EmotionCoordinates;
  pillars: IdentityPillar[];
  priorities: PriorityItem[];
  timeline: TimelineEvent[];
  onOpenEmotion: () => void;
  onOpenHabits: (pillarName?: string) => void;
  onOpenStudy: () => void;
  onOpenProject: (projectId?: string) => void;
  onOpenGalaxy: () => void;
  onTogglePriority: (id: string) => void;
  onToggleTimeline: (id: string) => void;
}

export const TodayView: React.FC<TodayViewProps> = ({
  profile,
  emotion,
  pillars,
  priorities,
  timeline,
  onOpenEmotion,
  onOpenHabits,
  onOpenStudy,
  onOpenProject,
  onOpenGalaxy,
  onTogglePriority,
  onToggleTimeline,
}) => {
  // Energy calculation: mapped from -1..1 to 0..100
  const energyPercent = Math.round(((emotion.y + 1) / 2) * 100);
  const calmPercent = Math.round(((1 - emotion.x) / 2) * 100);
  const optimismPercent = Math.round((energyPercent * 0.6 + calmPercent * 0.4));

  // Count habits completed today
  const totalHabits = pillars.reduce((sum, p) => sum + p.habits.length, 0);
  const completedHabits = pillars.reduce(
    (sum, p) => sum + p.habits.filter((h) => h.completed).length,
    0
  );

  return (
    <div className="space-y-6 pb-28 pt-2">
      {/* Hero Greeting Zone */}
      <header className="relative flex items-start justify-between px-1">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 tracking-wide uppercase">
            <span className="flex items-center gap-1 text-amber-600">
              <Sun className="w-3.5 h-3.5" />
              Sunday
            </span>
            <span>·</span>
            <span>September 27, 2026</span>
          </div>
          <h1 className="text-3xl font-display font-bold text-slate-900 tracking-tight mt-1">
            Good Morning, {profile.name}
          </h1>
          <p className="text-sm text-slate-500 font-editorial italic mt-0.5">
            &ldquo;What moved your life forward today?&rdquo;
          </p>
        </div>

        {/* Top Right: Today's Emotional Orb trigger */}
        <button
          onClick={onOpenEmotion}
          className="group relative flex flex-col items-center justify-center p-2 rounded-2xl glass-panel hover:scale-105 active:scale-95 transition-all duration-300"
          title="Open Emotional Canvas"
        >
          <div className="relative w-12 h-12 rounded-full overflow-hidden flex items-center justify-center shadow-inner">
            <div 
              className="absolute inset-0 animate-pulse-slow"
              style={{
                background: `radial-gradient(circle at ${(emotion.x + 1) * 50}% ${(1 - emotion.y) * 50}%, rgba(129, 140, 248, 0.9) 0%, rgba(244, 114, 182, 0.8) 50%, rgba(56, 189, 248, 0.7) 100%)`,
              }}
            />
            <div className="absolute inset-1 rounded-full border border-white/50 backdrop-blur-[2px]" />
            <Sparkles className="w-4 h-4 text-white drop-shadow relative z-10" />
          </div>
          <span className="text-[10px] font-medium text-slate-600 mt-1">
            {emotion.selectedTextures[0] || 'Vibrant'}
          </span>
        </button>
      </header>

      {/* CARD 1 — Emotional Canvas Preview */}
      <section 
        onClick={onOpenEmotion}
        className="group relative overflow-hidden glass-panel rounded-[28px] p-6 transition-all duration-300 hover:shadow-xl hover:border-indigo-200/80 cursor-pointer"
      >
        {/* Soft atmospheric gradient background */}
        <div 
          className="absolute -right-16 -top-16 w-56 h-56 rounded-full blur-3xl opacity-35 transition-all duration-500 group-hover:scale-110"
          style={{
            background: 'radial-gradient(circle, rgba(165, 180, 252, 0.9) 0%, rgba(244, 114, 182, 0.7) 60%, transparent 100%)',
          }}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-indigo-900/80 uppercase tracking-wider">
                Emotional Canvas
              </span>
              <span className="text-xs text-slate-400">·</span>
              <span className="text-xs text-slate-500 font-mono">
                {emotion.timestamp}
              </span>
            </div>
            <div className="flex items-center gap-1 text-xs font-medium text-indigo-600 group-hover:translate-x-0.5 transition-transform">
              <span>Coordinate Field</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          </div>

          <div className="grid grid-cols-12 gap-4 mt-4 items-center">
            {/* Liquid Orb Interactive Preview */}
            <div className="col-span-5 flex flex-col items-center">
              <div className="relative w-24 h-24 rounded-full flex items-center justify-center p-1 shadow-lg shadow-indigo-500/10">
                <div 
                  className="w-full h-full rounded-full animate-morph"
                  style={{
                    background: 'radial-gradient(circle at 35% 35%, #818CF8 0%, #C084FC 45%, #F472B6 85%)',
                  }}
                />
                <div className="absolute inset-0 rounded-full border border-white/60" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white drop-shadow">
                  <span className="text-xs font-bold font-display tracking-tight">
                    {energyPercent}%
                  </span>
                  <span className="text-[9px] uppercase tracking-wider opacity-90">
                    Energy
                  </span>
                </div>
              </div>
            </div>

            {/* Metrics & Textures */}
            <div className="col-span-7 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">Equilibrium Calm</span>
                <span className="font-mono font-semibold text-slate-800">{calmPercent}%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                <div 
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 to-indigo-500 transition-all duration-700" 
                  style={{ width: `${calmPercent}%` }} 
                />
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">Cognitive Optimism</span>
                <span className="font-mono font-semibold text-slate-800">{optimismPercent}%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                <div 
                  className="h-full rounded-full bg-gradient-to-r from-amber-400 to-pink-500 transition-all duration-700" 
                  style={{ width: `${optimismPercent}%` }} 
                />
              </div>

              {/* Texture Pills */}
              <div className="pt-1 flex flex-wrap gap-1.5">
                {emotion.selectedTextures.map((texture) => (
                  <span 
                    key={texture} 
                    className="px-2.5 py-0.5 text-[11px] font-medium rounded-full bg-indigo-50 text-indigo-800 border border-indigo-100/80"
                  >
                    {texture}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Abstract Artwork snippet */}
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
            <p className="line-clamp-1 italic font-editorial text-slate-600 pr-2">
              &ldquo;{emotion.reflectionText}&rdquo;
            </p>
            <span className="shrink-0 text-[10px] font-medium text-indigo-500">
              Tap to reflect
            </span>
          </div>
        </div>
      </section>

      {/* CARD 2 — Identity Architecture: 5 Vertical Glass Pillars */}
      <section className="glass-panel rounded-[28px] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-emerald-900/80 uppercase tracking-wider">
                Identity Architecture
              </span>
              <span className="text-xs text-slate-400">·</span>
              <span className="text-xs text-slate-500">
                {completedHabits} of {totalHabits} layers built
              </span>
            </div>
            <h2 className="text-lg font-display font-bold text-slate-900 tracking-tight mt-0.5">
              Build identities. Not streaks.
            </h2>
          </div>

          <button
            onClick={() => onOpenHabits()}
            className="flex items-center gap-1 text-xs font-medium text-emerald-700 hover:text-emerald-900 transition-colors"
          >
            <span>Towers</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* 5 Architectural Towers */}
        <div className="grid grid-cols-5 gap-2.5 pt-4 pb-2 items-end min-h-[190px]">
          {pillars.map((pillar) => {
            const completedCount = pillar.habits.filter((h) => h.completed).length;
            const habitCount = pillar.habits.length;
            // Physical height calculation: baseHeight + added height for completed habits
            const calculatedHeight = Math.min(160, 48 + (completedCount / habitCount) * 110);

            return (
              <div 
                key={pillar.name}
                onClick={() => onOpenHabits(pillar.name)}
                className="group flex flex-col items-center cursor-pointer"
              >
                {/* Physical Tower Container */}
                <div className="relative w-full flex items-end justify-center h-40">
                  {/* Tower Body with glass reflection */}
                  <div 
                    className="relative w-full max-w-[48px] rounded-2xl p-[2px] transition-all duration-700 ease-out group-hover:scale-105 shadow-md"
                    style={{
                      height: `${calculatedHeight}px`,
                      background: `linear-gradient(to top, rgba(255,255,255,0.7), rgba(255,255,255,0.9))`,
                      border: `1px solid rgba(255,255,255,0.85)`,
                    }}
                  >
                    {/* Layer fill based on habits completed */}
                    <div 
                      className={`w-full h-full rounded-[14px] bg-gradient-to-t ${pillar.gradient} opacity-85 relative overflow-hidden transition-all duration-500`}
                    >
                      {/* Physical layered striations */}
                      <div className="absolute inset-0 flex flex-col justify-end gap-1.5 p-1">
                        {pillar.habits.map((h, i) => (
                          <div 
                            key={h.id}
                            className={`w-full h-2.5 rounded-sm transition-all duration-300 ${
                              h.completed 
                                ? 'bg-white/80 shadow-sm' 
                                : 'bg-white/20'
                            }`}
                            title={`${h.name} (${h.completed ? 'Completed' : 'Pending'})`}
                          />
                        ))}
                      </div>

                      {/* Glass light reflection on surface */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/25 to-white/40 pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* Pillar Label */}
                <div className="text-center mt-2">
                  <span className="text-xs font-semibold text-slate-800 tracking-tight block">
                    {pillar.name}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">
                    {completedCount}/{habitCount}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Tap to complete habit */}
        <div className="bg-slate-50/70 border border-slate-200/60 rounded-2xl p-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <Layers className="w-3.5 h-3.5" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-800">
                Pillar completion adds physical glass weight
              </p>
              <p className="text-[11px] text-slate-400">
                Tap any tower to enter its focused workspace
              </p>
            </div>
          </div>
          <button
            onClick={() => onOpenHabits()}
            className="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 active:scale-95 transition-all"
          >
            Review
          </button>
        </div>
      </section>

      {/* CARD 3 — Today's Intent (Priorities) */}
      <section className="glass-panel rounded-[28px] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-amber-900/80 uppercase tracking-wider">
                Today&apos;s Intent
              </span>
              <span className="text-xs text-slate-400">·</span>
              <span className="text-xs text-slate-500">
                {priorities.filter((p) => p.completed).length} of {priorities.length} completed
              </span>
            </div>
            <h2 className="text-lg font-display font-bold text-slate-900 tracking-tight mt-0.5">
              The Critical Path
            </h2>
          </div>

          <div className="p-2 rounded-full bg-amber-50 text-amber-600">
            <Flame className="w-4 h-4" />
          </div>
        </div>

        {/* Priority items */}
        <div className="space-y-2.5">
          {priorities.map((item) => (
            <div
              key={item.id}
              onClick={() => onTogglePriority(item.id)}
              className={`group flex items-center justify-between p-3.5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                item.completed
                  ? 'bg-emerald-50/40 border-emerald-200/50 text-slate-400'
                  : 'bg-white/80 border-slate-200/70 hover:border-amber-200 text-slate-800 hover:shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className={`transition-colors ${
                    item.completed ? 'text-emerald-600' : 'text-slate-300 group-hover:text-amber-500'
                  }`}
                  aria-label={item.completed ? "Mark incomplete" : "Mark complete"}
                >
                  {item.completed ? (
                    <CheckCircle2 className="w-5 h-5 fill-emerald-100" />
                  ) : (
                    <Circle className="w-5 h-5" />
                  )}
                </button>
                <span
                  className={`text-sm font-medium tracking-tight ${
                    item.completed ? 'line-through text-slate-400' : 'text-slate-800'
                  }`}
                >
                  {item.title}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[11px] text-slate-400 font-mono">
                  {item.timeEstimate}
                </span>
                <span className="text-[10px] uppercase font-semibold tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CARD 4 — Living Timeline */}
      <section className="glass-panel rounded-[28px] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-indigo-900/80 uppercase tracking-wider">
              Living Timeline
            </span>
            <h2 className="text-lg font-display font-bold text-slate-900 tracking-tight mt-0.5">
              Flow of Today
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-500">
            6 Activities
          </span>
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-6 space-y-4 mt-2">
          {/* Timeline continuous vertical line */}
          <div className="absolute left-2.5 top-3 bottom-3 w-[2px] bg-gradient-to-b from-indigo-300 via-emerald-300 to-slate-200" />

          {timeline.map((event) => {
            const getIcon = () => {
              switch (event.type) {
                case 'study':
                  return <Atom className="w-4 h-4 text-blue-600" />;
                case 'body':
                  return <Dumbbell className="w-4 h-4 text-emerald-600" />;
                case 'project':
                  return <Laptop className="w-4 h-4 text-amber-600" />;
                case 'reading':
                  return <BookOpen className="w-4 h-4 text-amber-700" />;
                case 'reflection':
                  return <Heart className="w-4 h-4 text-purple-600" />;
                default:
                  return <Sparkles className="w-4 h-4 text-indigo-600" />;
              }
            };

            return (
              <div 
                key={event.id}
                className="relative group flex items-start gap-3.5"
              >
                {/* Timeline node */}
                <button
                  onClick={() => onToggleTimeline(event.id)}
                  className={`absolute -left-6 mt-1 w-5 h-5 rounded-full flex items-center justify-center transition-transform hover:scale-110 active:scale-95 border-2 ${
                    event.completed
                      ? 'bg-emerald-500 border-white text-white shadow-sm'
                      : 'bg-white border-indigo-400 text-indigo-400'
                  }`}
                  aria-label={`Toggle ${event.title}`}
                >
                  <div className={`w-1.5 h-1.5 rounded-full ${event.completed ? 'bg-white' : 'bg-indigo-500'}`} />
                </button>

                {/* Event Card */}
                <div 
                  onClick={() => {
                    if (event.type === 'study') onOpenStudy();
                    else if (event.type === 'project') onOpenProject();
                    else onToggleTimeline(event.id);
                  }}
                  className={`flex-1 p-3.5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                    event.completed 
                      ? 'bg-white/50 border-slate-200/50 opacity-75' 
                      : 'bg-white/90 border-slate-200 hover:border-indigo-300 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-slate-100">
                        {getIcon()}
                      </div>
                      <span className="text-xs font-mono font-semibold text-slate-600">
                        {event.time}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{event.duration}</span>
                    </div>
                  </div>

                  <p className="text-sm font-semibold text-slate-900 mt-2">
                    {event.title}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Year Galaxy Direct Portal Card */}
      <section 
        onClick={onOpenGalaxy}
        className="relative overflow-hidden rounded-[28px] p-6 bg-slate-950 text-white cursor-pointer group shadow-2xl transition-all hover:scale-[1.01]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/60 via-slate-950 to-black" />
        {/* Floating star particles inside card */}
        <div className="absolute inset-0 opacity-40">
          {[...Array(24)].map((_, i) => (
            <div 
              key={i}
              className="absolute w-1 h-1 rounded-full bg-white animate-pulse"
              style={{
                left: `${(i * 17) % 95}%`,
                top: `${(i * 23) % 90}%`,
                animationDelay: `${i * 0.3}s`
              }}
            />
          ))}
        </div>

        <div className="relative z-10 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-400">
              Cosmic Memory Engine
            </span>
            <h3 className="text-xl font-display font-bold text-white tracking-tight">
              365 Year Galaxy
            </h3>
            <p className="text-xs text-slate-400 font-editorial">
              Every day becomes an illuminated star in your personal sky.
            </p>
          </div>

          <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Sparkles className="w-5 h-5 text-indigo-300" />
          </div>
        </div>
      </section>
    </div>
  );
};
