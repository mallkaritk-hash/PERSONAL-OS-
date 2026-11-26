import React, { useState } from 'react';
import { Sparkles, ArrowRight, Check, Compass, Layers, Atom, BookOpen, Clock } from 'lucide-react';
import { UserProfile } from '../types/luma';

interface OnboardingFlowProps {
  initialProfile: UserProfile;
  isOpen: boolean;
  onFinish: (profile: UserProfile) => void;
}

export const OnboardingFlow: React.FC<OnboardingFlowProps> = ({
  initialProfile,
  isOpen,
  onFinish,
}) => {
  const [step, setStep] = useState(1);
  const [orbCoords, setOrbCoords] = useState({ x: 0, y: 0.2 });
  const [profileData, setProfileData] = useState<UserProfile>(initialProfile);

  if (!isOpen) return null;

  const nextStep = () => {
    if (step < 6) {
      setStep(step + 1);
    } else {
      onFinish({ ...profileData, hasOnboarded: true });
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#070B19] text-white flex flex-col justify-between overflow-hidden animate-in fade-in duration-500">
      {/* Dynamic ambient background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute -top-[20%] -left-[10%] w-[600px] h-[600px] rounded-full blur-[120px] opacity-40 animate-morph"
          style={{
            background: 'radial-gradient(circle, rgba(129, 140, 248, 0.8) 0%, rgba(244, 114, 182, 0.4) 60%, transparent 100%)',
          }}
        />
        <div 
          className="absolute -bottom-[20%] -right-[10%] w-[600px] h-[600px] rounded-full blur-[120px] opacity-35 animate-morph"
          style={{
            animationDelay: '-8s',
            background: 'radial-gradient(circle, rgba(56, 189, 248, 0.8) 0%, rgba(52, 211, 153, 0.4) 60%, transparent 100%)',
          }}
        />
      </div>

      {/* Top Progress Indicator */}
      <div className="relative z-20 p-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-display font-bold text-lg tracking-tight text-white">
            LUMA
          </span>
          <span className="text-xs font-mono text-slate-400">· 2026</span>
        </div>

        {/* Elegant step dots */}
        <div className="flex items-center gap-1.5">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                step === i
                  ? 'w-6 bg-white'
                  : step > i
                  ? 'w-2 bg-indigo-400'
                  : 'w-2 bg-white/20'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Screen Body */}
      <div className="relative z-20 flex-1 flex flex-col items-center justify-center p-6 text-center max-w-lg mx-auto w-full">
        {/* SCREEN 1: Brand Awakening */}
        {step === 1 && (
          <div className="space-y-8 animate-in zoom-in-95 duration-500 flex flex-col items-center">
            {/* Large Floating Glowing Orb */}
            <div className="relative w-48 h-48 sm:w-60 sm:h-60 rounded-full flex items-center justify-center animate-float">
              <div 
                className="w-full h-full rounded-full animate-morph"
                style={{
                  background: 'radial-gradient(circle at 35% 35%, #818CF8 0%, #C084FC 45%, #F472B6 85%)',
                  boxShadow: '0 0 90px rgba(129, 140, 248, 0.6)',
                }}
              />
              <div className="absolute inset-2 rounded-full border border-white/60 backdrop-blur-[2px]" />
            </div>

            <div className="space-y-3">
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight leading-tight">
                Your life deserves a better interface.
              </h2>
              <p className="text-sm font-editorial text-slate-300 italic max-w-sm">
                See your life. Don&apos;t just track it.
              </p>
            </div>
          </div>
        )}

        {/* SCREEN 2: Coordinates, Not Emojis */}
        {step === 2 && (
          <div className="space-y-6 animate-in zoom-in-95 duration-500 w-full flex flex-col items-center">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
                Emotions aren&apos;t emojis. They&apos;re coordinates.
              </h2>
              <p className="text-xs font-editorial text-slate-300 italic">
                Drag the luminous field to map how you feel right now.
              </p>
            </div>

            {/* Interactive Coordinate Canvas */}
            <div 
              onPointerDown={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
                const y = (1 - (e.clientY - rect.top) / rect.height) * 2 - 1;
                setOrbCoords({ x, y });
              }}
              className="relative w-64 h-64 rounded-3xl bg-slate-900/80 border border-white/20 p-2 overflow-hidden shadow-2xl cursor-pointer"
            >
              <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 opacity-20 border-white">
                <div className="border-r border-b border-white" />
                <div className="border-b border-white" />
                <div className="border-r border-white" />
                <div />
              </div>

              {/* Draggable Glowing Orb */}
              <div
                className="absolute w-12 h-12 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-lg transition-transform duration-100"
                style={{
                  left: `${((orbCoords.x + 1) / 2) * 100}%`,
                  top: `${((1 - orbCoords.y) / 2) * 100}%`,
                  background: 'radial-gradient(circle, #ffffff 0%, #818CF8 60%, #C084FC 100%)',
                  boxShadow: '0 0 30px #818CF8',
                }}
              />
            </div>
          </div>
        )}

        {/* SCREEN 3: 5 Glass Pillars */}
        {step === 3 && (
          <div className="space-y-6 animate-in zoom-in-95 duration-500 w-full flex flex-col items-center">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
                Build identities. Not streaks.
              </h2>
              <p className="text-xs font-editorial text-slate-300 italic">
                Every action adds a physical glass layer to your personal monuments.
              </p>
            </div>

            {/* 5 Towers growing preview */}
            <div className="grid grid-cols-5 gap-2.5 items-end h-44 w-full max-w-xs pt-4">
              {[80, 110, 140, 100, 75].map((h, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div
                    className="w-full max-w-[42px] rounded-xl bg-gradient-to-t from-indigo-500/80 to-purple-400/80 border border-white/40 shadow-xl transition-all duration-700"
                    style={{ height: `${h}px` }}
                  />
                  <span className="text-[10px] font-mono text-slate-400 mt-2">
                    {['Mind', 'Body', 'Know', 'Craft', 'Spirit'][i]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SCREEN 4: Study Workspace */}
        {step === 4 && (
          <div className="space-y-6 animate-in zoom-in-95 duration-500 w-full flex flex-col items-center">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
                A workspace for ambitious minds.
              </h2>
              <p className="text-xs font-editorial text-slate-300 italic">
                First principles curriculum, river mastery & sacred deep focus.
              </p>
            </div>

            {/* Mini Study Card */}
            <div className="p-6 rounded-3xl bg-slate-900/90 border border-sky-400/30 max-w-sm w-full space-y-4 shadow-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Atom className="w-5 h-5 text-sky-400" />
                  <span className="font-bold text-sm">Physics Electrodynamics</span>
                </div>
                <span className="text-xs font-mono text-sky-300">72% River Flow</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                <div className="w-3/4 h-full bg-gradient-to-r from-sky-400 to-blue-600 rounded-full" />
              </div>
              <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                <span>Maxwells Equations</span>
                <span>42.5 Hours</span>
              </div>
            </div>
          </div>
        )}

        {/* SCREEN 5: 365 Cosmic Galaxy */}
        {step === 5 && (
          <div className="space-y-6 animate-in zoom-in-95 duration-500 w-full flex flex-col items-center">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
                Every day becomes a memory.
              </h2>
              <p className="text-xs font-editorial text-slate-300 italic">
                365 glowing stars. Brightness encodes balance; hue encodes feeling.
              </p>
            </div>

            {/* Mini Cosmic Grid */}
            <div className="p-6 rounded-3xl bg-slate-950 border border-white/20 w-full max-w-sm grid grid-cols-10 gap-2 shadow-2xl">
              {[...Array(30)].map((_, i) => (
                <div
                  key={i}
                  className="w-3 h-3 rounded-full animate-pulse"
                  style={{
                    backgroundColor: ['#818CF8', '#34D399', '#38BDF8', '#FBBF24', '#F472B6'][i % 5],
                    opacity: (i % 3) * 0.3 + 0.4,
                    animationDelay: `${i * 0.1}s`,
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* SCREEN 6: Profile Setup */}
        {step === 6 && (
          <div className="space-y-4 animate-in zoom-in-95 duration-500 w-full max-w-sm text-left">
            <div className="text-center space-y-1 mb-4">
              <h2 className="text-2xl font-display font-bold text-white tracking-tight">
                Initialize Your Identity
              </h2>
              <p className="text-xs font-editorial text-slate-300 italic">
                Configure your personal operating frequency.
              </p>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 uppercase font-mono block mb-1">Full Name</label>
                <input
                  type="text"
                  value={profileData.name}
                  onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white font-semibold focus:outline-none focus:border-indigo-400"
                />
              </div>

              <div>
                <label className="text-slate-400 uppercase font-mono block mb-1">Primary Role</label>
                <div className="grid grid-cols-2 gap-2">
                  {(['Student', 'Professional', 'Creator', 'Researcher'] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setProfileData({ ...profileData, role: r })}
                      className={`py-2 rounded-xl border font-semibold ${
                        profileData.role === r
                          ? 'bg-indigo-600 text-white border-indigo-500'
                          : 'bg-slate-900 text-slate-300 border-slate-700'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-slate-400 uppercase font-mono block mb-1">Paramount Goal</label>
                <input
                  type="text"
                  value={profileData.mainGoal}
                  onChange={(e) => setProfileData({ ...profileData, mainGoal: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white font-semibold focus:outline-none focus:border-indigo-400"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Continue Button */}
      <div className="relative z-20 p-6 flex items-center justify-between max-w-lg mx-auto w-full">
        {step > 1 ? (
          <button
            onClick={() => setStep(step - 1)}
            className="text-xs text-slate-400 hover:text-white transition-colors"
          >
            Back
          </button>
        ) : (
          <div />
        )}

        <button
          onClick={nextStep}
          className="px-6 py-3 rounded-full bg-white text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-slate-200 shadow-xl shadow-white/10 active:scale-95 transition-all"
        >
          <span>{step === 6 ? 'Enter LUMA OS' : 'Continue'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
