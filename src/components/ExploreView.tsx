import React from 'react';
import { 
  Sparkles, 
  Layers, 
  Atom, 
  Laptop, 
  Brain, 
  Flame, 
  Wind, 
  Moon, 
  BookOpen, 
  Feather, 
  Mountain, 
  BarChart3, 
  Users, 
  Wallet, 
  Compass,
  ArrowRight
} from 'lucide-react';

interface ExploreViewProps {
  onOpenSystem: (systemKey: string) => void;
}

export const ExploreView: React.FC<ExploreViewProps> = ({ onOpenSystem }) => {
  const systems = [
    {
      key: 'emotion',
      num: '01',
      title: 'Emotional Canvas',
      tagline: 'Coordinates, textures & deterministic memory artwork',
      icon: Sparkles,
      gradient: 'from-indigo-500 to-purple-600',
      badge: 'Interactive Field',
    },
    {
      key: 'habits',
      num: '02',
      title: 'Habit Architecture',
      tagline: '5 massive glass towers that gain physical layers',
      icon: Layers,
      gradient: 'from-emerald-500 to-teal-600',
      badge: 'Identity OS',
    },
    {
      key: 'study',
      num: '03',
      title: 'Study Command Center',
      tagline: 'Flowing river mastery, physics, math & flashcards',
      icon: Atom,
      gradient: 'from-sky-500 to-blue-600',
      badge: 'Curriculum',
    },
    {
      key: 'projects',
      num: '04',
      title: 'Project OS',
      tagline: 'SmartMeds, LUMA & mountain milestone trail',
      icon: Laptop,
      gradient: 'from-amber-500 to-orange-600',
      badge: 'Artifacts',
    },
    {
      key: 'brain-dump',
      num: '05',
      title: 'Brain Dump Studio',
      tagline: 'Infinite canvas with glowing synaptic thought nodes',
      icon: Brain,
      gradient: 'from-purple-600 to-pink-600',
      badge: 'Non-Linear',
    },
    {
      key: 'deep-focus',
      num: '06',
      title: 'Deep Focus Sanctuary',
      tagline: 'Midnight blue environment, breathing ring & 108Hz drone',
      icon: Flame,
      gradient: 'from-blue-600 to-indigo-900',
      badge: 'Sacred Flow',
    },
    {
      key: 'recovery',
      num: '07',
      title: 'Recovery Chamber',
      tagline: '2m Box Breath, 5m Liquid Reset & 10m Detox',
      icon: Wind,
      gradient: 'from-teal-500 to-cyan-600',
      badge: 'Somatic',
    },
    {
      key: 'sleep',
      num: '08',
      title: 'Sleep Sanctuary',
      tagline: 'Waxing Gibbous moon alignment & dream notes',
      icon: Moon,
      gradient: 'from-indigo-800 to-slate-900',
      badge: 'Circadian',
    },
    {
      key: 'reading',
      num: '09',
      title: 'Reading Library',
      tagline: 'Standing 3D book covers, highlights & quotes',
      icon: BookOpen,
      gradient: 'from-amber-700 to-yellow-900',
      badge: 'Editorial',
    },
    {
      key: 'reflection',
      num: '10',
      title: 'Daily Reflection',
      tagline: 'Premium notebook & 3 introspective inquiries',
      icon: Feather,
      gradient: 'from-purple-700 to-rose-800',
      badge: 'Introspective',
    },
    {
      key: 'mountain',
      num: '11',
      title: 'Goal Mountain',
      tagline: 'Ascend elevation camps toward the 6,200m summit',
      icon: Mountain,
      gradient: 'from-amber-600 to-orange-700',
      badge: 'Topological',
    },
    {
      key: 'galaxy',
      num: '15',
      title: '365 Year Galaxy',
      tagline: 'Every single day of the year becomes an illuminated star',
      icon: Compass,
      gradient: 'from-indigo-950 via-slate-950 to-black',
      badge: 'Masterpiece',
    },
    {
      key: 'social',
      num: '13',
      title: 'Social Balance Orbit',
      tagline: 'Three gravitational planets: Family, Friends, Self',
      icon: Users,
      gradient: 'from-rose-500 to-pink-600',
      badge: 'Relational',
    },
    {
      key: 'finance',
      num: '14',
      title: 'Minimal Wealth OS',
      tagline: 'Liquid independence runway & capital allocation',
      icon: Wallet,
      gradient: 'from-emerald-600 to-teal-700',
      badge: 'Autonomy',
    },
  ];

  return (
    <div className="space-y-6 pb-28 pt-2">
      {/* Header */}
      <header className="px-1">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 font-mono">
          System Architecture · 15 Modules
        </span>
        <h1 className="text-3xl font-display font-bold text-slate-900 tracking-tight mt-0.5">
          Explore LUMA OS
        </h1>
        <p className="text-sm text-slate-500 font-editorial italic mt-0.5">
          &ldquo;Choose any module to immerse your mind in focused creation or contemplation.&rdquo;
        </p>
      </header>

      {/* Systems Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {systems.map((sys) => {
          const Icon = sys.icon;
          return (
            <div
              key={sys.key}
              onClick={() => onOpenSystem(sys.key)}
              className="group p-5 rounded-[26px] glass-panel border border-slate-200/80 hover:border-indigo-300 hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-4"
            >
              <div className="flex items-start justify-between">
                <div className={`w-11 h-11 rounded-2xl bg-gradient-to-tr ${sys.gradient} text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono uppercase font-bold text-slate-400">
                    MOD {sys.num}
                  </span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    {sys.badge}
                  </span>
                </div>
              </div>

              <div>
                <h3 className="text-base font-bold font-display text-slate-900 group-hover:text-indigo-950 transition-colors">
                  {sys.title}
                </h3>
                <p className="text-xs text-slate-500 font-editorial mt-0.5 leading-relaxed">
                  {sys.tagline}
                </p>
              </div>

              <div className="flex items-center justify-between text-xs text-indigo-600 font-semibold pt-1 border-t border-slate-100">
                <span>Enter Space</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
