import React, { useState } from 'react';
import { X, Users, Heart, User, Sparkles } from 'lucide-react';

interface SocialBalanceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SocialBalanceModal: React.FC<SocialBalanceModalProps> = ({ isOpen, onClose }) => {
  const [familyHours, setFamilyHours] = useState(8);
  const [friendsHours, setFriendsHours] = useState(6);
  const [selfHours, setSelfHours] = useState(14);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/65 backdrop-blur-xl flex flex-col items-center justify-start p-3 sm:p-6 animate-in fade-in duration-300">
      <div className="w-full max-w-2xl bg-[#F8FAFC] rounded-[32px] shadow-2xl border border-white/80 overflow-hidden my-auto flex flex-col max-h-[94vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200/60 bg-white/70 backdrop-blur-md sticky top-0 z-20">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600">
              Feature 13 · Relational Gravitation
            </span>
            <h2 className="text-xl font-display font-bold text-slate-900">
              Social Balance Orbit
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
          <div className="text-center max-w-md mx-auto">
            <p className="text-sm font-editorial text-slate-600 italic">
              &ldquo;Three bodies in continuous orbital balance: Family, Friends, and Self. Harmony comes from intentional gravitation.&rdquo;
            </p>
          </div>

          {/* Orbiting Planets Stage */}
          <div className="p-6 rounded-3xl bg-slate-950 text-white relative overflow-hidden min-h-[320px] flex items-center justify-center border border-slate-800 shadow-2xl">
            {/* Orbital Rings */}
            <div className="absolute w-44 h-44 rounded-full border border-white/10" />
            <div className="absolute w-64 h-64 rounded-full border border-white/10" />
            <div className="absolute w-80 h-80 rounded-full border border-white/10" />

            {/* Central Sun (Core Life Essence) */}
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-400 to-rose-400 shadow-lg shadow-rose-500/50 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>

            {/* Planet 1: Family */}
            <div 
              className="absolute flex flex-col items-center animate-pulse-slow"
              style={{
                transform: `rotate(45deg) translate(${70 + familyHours * 2}px) rotate(-45deg)`,
              }}
            >
              <div 
                className="rounded-full bg-gradient-to-br from-rose-400 to-pink-600 flex items-center justify-center shadow-lg shadow-rose-500/30 text-white transition-all duration-500"
                style={{ width: `${Math.min(56, 32 + familyHours * 1.5)}px`, height: `${Math.min(56, 32 + familyHours * 1.5)}px` }}
              >
                <Heart className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-mono mt-1 text-rose-300 font-bold">Family ({familyHours}h)</span>
            </div>

            {/* Planet 2: Friends */}
            <div 
              className="absolute flex flex-col items-center animate-pulse-slow"
              style={{
                transform: `rotate(160deg) translate(${90 + friendsHours * 2}px) rotate(-160deg)`,
              }}
            >
              <div 
                className="rounded-full bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center shadow-lg shadow-sky-500/30 text-white transition-all duration-500"
                style={{ width: `${Math.min(56, 32 + friendsHours * 1.5)}px`, height: `${Math.min(56, 32 + friendsHours * 1.5)}px` }}
              >
                <Users className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-mono mt-1 text-sky-300 font-bold">Friends ({friendsHours}h)</span>
            </div>

            {/* Planet 3: Self Solitude */}
            <div 
              className="absolute flex flex-col items-center animate-pulse-slow"
              style={{
                transform: `rotate(280deg) translate(${110 + selfHours * 1.5}px) rotate(-280deg)`,
              }}
            >
              <div 
                className="rounded-full bg-gradient-to-br from-indigo-400 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 text-white transition-all duration-500"
                style={{ width: `${Math.min(56, 32 + selfHours * 1.5)}px`, height: `${Math.min(56, 32 + selfHours * 1.5)}px` }}
              >
                <User className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-mono mt-1 text-indigo-300 font-bold">Self ({selfHours}h)</span>
            </div>
          </div>

          {/* Time Gravitation Sliders */}
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block font-mono">
              Adjust Weekly Orbital Gravitation
            </span>

            <div className="p-4 rounded-2xl glass-panel space-y-2">
              <div className="flex items-center justify-between text-xs font-medium text-slate-700">
                <span className="flex items-center gap-1.5 text-rose-700">
                  <Heart className="w-3.5 h-3.5" />
                  Family Connection
                </span>
                <span className="font-mono font-bold">{familyHours} Hours / week</span>
              </div>
              <input
                type="range"
                min="1"
                max="25"
                value={familyHours}
                onChange={(e) => setFamilyHours(Number(e.target.value))}
                className="w-full accent-rose-500 cursor-pointer"
              />
            </div>

            <div className="p-4 rounded-2xl glass-panel space-y-2">
              <div className="flex items-center justify-between text-xs font-medium text-slate-700">
                <span className="flex items-center gap-1.5 text-sky-700">
                  <Users className="w-3.5 h-3.5" />
                  Friendship & Peers
                </span>
                <span className="font-mono font-bold">{friendsHours} Hours / week</span>
              </div>
              <input
                type="range"
                min="1"
                max="25"
                value={friendsHours}
                onChange={(e) => setFriendsHours(Number(e.target.value))}
                className="w-full accent-sky-500 cursor-pointer"
              />
            </div>

            <div className="p-4 rounded-2xl glass-panel space-y-2">
              <div className="flex items-center justify-between text-xs font-medium text-slate-700">
                <span className="flex items-center gap-1.5 text-indigo-700">
                  <User className="w-3.5 h-3.5" />
                  Sacred Solitude (Self)
                </span>
                <span className="font-mono font-bold">{selfHours} Hours / week</span>
              </div>
              <input
                type="range"
                min="1"
                max="30"
                value={selfHours}
                onChange={(e) => setSelfHours(Number(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-white/90 border-t border-slate-200 flex items-center justify-end sticky bottom-0 z-20">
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
