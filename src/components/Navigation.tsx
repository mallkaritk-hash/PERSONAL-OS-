import React from 'react';
import { Sparkles, Compass, Plus, BarChart3, User } from 'lucide-react';

interface NavigationProps {
  currentTab: 'today' | 'explore' | 'analytics' | 'profile';
  onSelectTab: (tab: 'today' | 'explore' | 'analytics' | 'profile') => void;
  onOpenCreate: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentTab,
  onSelectTab,
  onOpenCreate,
}) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 max-w-lg mx-auto px-4 pb-6 pointer-events-none">
      <div className="relative glass-panel rounded-full px-3 py-2 flex items-center justify-between shadow-xl pointer-events-auto border border-white/60 bg-white/70 backdrop-blur-xl">
        {/* Today Tab */}
        <button
          onClick={() => onSelectTab('today')}
          className={`flex flex-col items-center justify-center w-14 h-12 rounded-full transition-all duration-300 ${
            currentTab === 'today'
              ? 'text-indigo-950 font-semibold scale-105'
              : 'text-slate-500 hover:text-slate-800'
          }`}
          aria-label="Today"
        >
          <div className={`p-1.5 rounded-full transition-colors ${currentTab === 'today' ? 'bg-indigo-100/70 text-indigo-700' : ''}`}>
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="text-[10px] tracking-tight mt-0.5">Today</span>
        </button>

        {/* Explore Tab */}
        <button
          onClick={() => onSelectTab('explore')}
          className={`flex flex-col items-center justify-center w-14 h-12 rounded-full transition-all duration-300 ${
            currentTab === 'explore'
              ? 'text-indigo-950 font-semibold scale-105'
              : 'text-slate-500 hover:text-slate-800'
          }`}
          aria-label="Explore"
        >
          <div className={`p-1.5 rounded-full transition-colors ${currentTab === 'explore' ? 'bg-indigo-100/70 text-indigo-700' : ''}`}>
            <Compass className="w-5 h-5" />
          </div>
          <span className="text-[10px] tracking-tight mt-0.5">Explore</span>
        </button>

        {/* Floating Create Button */}
        <div className="relative -top-5 flex items-center justify-center px-1">
          <button
            onClick={onOpenCreate}
            className="group relative w-14 h-14 rounded-full p-[2px] transition-transform duration-300 active:scale-95 hover:scale-105 shadow-xl shadow-indigo-500/25 cursor-pointer"
            aria-label="Create something new"
          >
            {/* Outer glass glow */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-400 opacity-90 blur-[2px] group-hover:opacity-100 transition-opacity" />
            <div className="relative w-full h-full rounded-full bg-slate-900/90 backdrop-blur-md flex items-center justify-center border border-white/30 text-white">
              <Plus className="w-6 h-6 transition-transform duration-300 group-hover:rotate-90 text-white" />
              <div className="absolute inset-2 rounded-full bg-indigo-500/30 blur-sm pointer-events-none" />
            </div>
          </button>
        </div>

        {/* Analytics Tab */}
        <button
          onClick={() => onSelectTab('analytics')}
          className={`flex flex-col items-center justify-center w-14 h-12 rounded-full transition-all duration-300 ${
            currentTab === 'analytics'
              ? 'text-indigo-950 font-semibold scale-105'
              : 'text-slate-500 hover:text-slate-800'
          }`}
          aria-label="Analytics"
        >
          <div className={`p-1.5 rounded-full transition-colors ${currentTab === 'analytics' ? 'bg-indigo-100/70 text-indigo-700' : ''}`}>
            <BarChart3 className="w-5 h-5" />
          </div>
          <span className="text-[10px] tracking-tight mt-0.5">Life Ring</span>
        </button>

        {/* Profile Tab */}
        <button
          onClick={() => onSelectTab('profile')}
          className={`flex flex-col items-center justify-center w-14 h-12 rounded-full transition-all duration-300 ${
            currentTab === 'profile'
              ? 'text-indigo-950 font-semibold scale-105'
              : 'text-slate-500 hover:text-slate-800'
          }`}
          aria-label="Profile"
        >
          <div className={`p-1.5 rounded-full transition-colors ${currentTab === 'profile' ? 'bg-indigo-100/70 text-indigo-700' : ''}`}>
            <User className="w-5 h-5" />
          </div>
          <span className="text-[10px] tracking-tight mt-0.5">Identity</span>
        </button>
      </div>
    </div>
  );
};
