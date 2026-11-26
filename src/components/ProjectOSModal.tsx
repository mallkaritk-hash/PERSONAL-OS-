import React, { useState } from 'react';
import { X, CheckCircle2, Circle, Mountain, Calendar, ArrowRight, ExternalLink, Sparkles } from 'lucide-react';
import { ProjectItem } from '../types/luma';

interface ProjectOSModalProps {
  projects: ProjectItem[];
  initialProjectId?: string;
  isOpen: boolean;
  onClose: () => void;
  onToggleTask: (projectId: string, taskId: string) => void;
  onToggleMilestone: (projectId: string, milestoneId: string) => void;
}

export const ProjectOSModal: React.FC<ProjectOSModalProps> = ({
  projects,
  initialProjectId,
  isOpen,
  onClose,
  onToggleTask,
  onToggleMilestone,
}) => {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    initialProjectId || projects[0]?.id || 'proj-smartmeds'
  );
  const [activeTab, setActiveTab] = useState<'overview' | 'milestones' | 'tasks' | 'resources'>('overview');

  if (!isOpen) return null;

  const currentProject = projects.find((p) => p.id === selectedProjectId) || projects[0];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/65 backdrop-blur-xl flex flex-col items-center justify-start p-3 sm:p-6 animate-in fade-in duration-300">
      <div className="w-full max-w-2xl bg-[#F8FAFC] rounded-[32px] shadow-2xl border border-white/80 overflow-hidden my-auto flex flex-col max-h-[94vh]">
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200/60 bg-white/70 backdrop-blur-md sticky top-0 z-20">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600">
              Feature 04 · Artifact OS
            </span>
            <h2 className="text-xl font-display font-bold text-slate-900">
              Project Architecture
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
          {/* Projects Horizontal Carousel / Selector */}
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-1">
            {projects.map((proj) => {
              const isSelected = proj.id === selectedProjectId;
              return (
                <button
                  key={proj.id}
                  onClick={() => setSelectedProjectId(proj.id)}
                  className={`flex-shrink-0 text-left p-4 rounded-2xl border transition-all duration-300 w-52 ${
                    isSelected
                      ? 'bg-white border-amber-400 shadow-md ring-2 ring-amber-400/20'
                      : 'bg-white/70 border-slate-200 hover:bg-white'
                  }`}
                >
                  <div className={`w-8 h-2 rounded-full bg-gradient-to-r ${proj.gradient} mb-2`} />
                  <h4 className="text-sm font-bold text-slate-900 font-display truncate">
                    {proj.name}
                  </h4>
                  <div className="flex items-center justify-between text-xs text-slate-400 mt-2 font-mono">
                    <span>{proj.progress}%</span>
                    <span>{proj.deadline}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Project Hero Card */}
          <div className="glass-panel rounded-3xl p-6 relative overflow-hidden space-y-4">
            <div 
              className={`absolute -right-10 -top-10 w-44 h-44 rounded-full blur-3xl opacity-20 bg-gradient-to-br ${currentProject.gradient}`}
            />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-mono font-semibold text-amber-700 uppercase">
                  Target Release: {currentProject.deadline}
                </span>
                <h3 className="text-2xl font-bold font-display text-slate-900 mt-0.5">
                  {currentProject.name}
                </h3>
                <p className="text-xs text-slate-600 font-editorial italic mt-1">
                  &ldquo;{currentProject.tagline}&rdquo;
                </p>
              </div>

              {/* Progress Ring */}
              <div className="flex items-center gap-3 bg-white/80 p-3 rounded-2xl border border-slate-200/80 shadow-sm self-start">
                <div className="relative w-12 h-12 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-slate-100"
                      strokeWidth="3.5"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                      className="text-amber-500 transition-all duration-700"
                      strokeDasharray={`${currentProject.progress}, 100`}
                      strokeLinecap="round"
                      strokeWidth="3.5"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                  <span className="absolute text-xs font-bold font-mono text-slate-800">
                    {currentProject.progress}%
                  </span>
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-900 block">
                    Velocity
                  </span>
                  <span className="text-[10px] text-slate-500">
                    {currentProject.milestones.filter((m) => m.completed).length} of {currentProject.milestones.length} camps reached
                  </span>
                </div>
              </div>
            </div>

            {/* Sub-Tabs */}
            <div className="flex items-center gap-1.5 p-1 bg-slate-200/60 rounded-xl overflow-x-auto no-scrollbar">
              {(['overview', 'milestones', 'tasks', 'resources'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                    activeTab === tab ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* TAB: Overview / Mountain Trail */}
            {(activeTab === 'overview' || activeTab === 'milestones') && (
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700">
                    <Mountain className="w-4 h-4 text-amber-600" />
                    <span>The Mountain Milestone Trail</span>
                  </div>
                  <span className="text-[11px] text-slate-400">
                    Each summit ascent builds compound equity
                  </span>
                </div>

                {/* Mountain Ascent Visual Nodes */}
                <div className="relative pl-6 space-y-4 pt-2">
                  <div className="absolute left-2.5 top-3 bottom-3 w-[2px] bg-gradient-to-b from-amber-400 via-orange-400 to-slate-200" />

                  {currentProject.milestones.map((m, idx) => (
                    <div
                      key={m.id}
                      onClick={() => onToggleMilestone(currentProject.id, m.id)}
                      className={`relative flex items-center justify-between p-3.5 rounded-2xl border transition-all cursor-pointer ${
                        m.completed
                          ? 'bg-amber-50/70 border-amber-200 text-slate-800 shadow-sm'
                          : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      {/* Node circle */}
                      <button
                        type="button"
                        className={`absolute -left-6 w-5 h-5 rounded-full flex items-center justify-center border-2 ${
                          m.completed
                            ? 'bg-amber-500 border-white text-white shadow-sm'
                            : 'bg-white border-slate-300 text-slate-300'
                        }`}
                        aria-label={m.completed ? "Mark milestone incomplete" : "Mark milestone complete"}
                      >
                        {m.completed && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </button>

                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono font-bold text-amber-800">
                          Camp {idx + 1}
                        </span>
                        <span className={`text-sm font-medium ${m.completed ? 'font-semibold text-slate-900' : ''}`}>
                          {m.title}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-slate-400 font-mono">
                          {m.elevation}m · {m.date}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: Tasks */}
            {activeTab === 'tasks' && (
              <div className="space-y-2.5 pt-2">
                {currentProject.tasks.map((t) => (
                  <div
                    key={t.id}
                    onClick={() => onToggleTask(currentProject.id, t.id)}
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-slate-200 hover:border-amber-200 cursor-pointer transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        className={`${t.done ? 'text-emerald-500' : 'text-slate-300'}`}
                        aria-label={t.done ? "Mark task incomplete" : "Mark task complete"}
                      >
                        {t.done ? <CheckCircle2 className="w-5 h-5 fill-emerald-100" /> : <Circle className="w-5 h-5" />}
                      </button>
                      <span className={`text-sm font-medium ${t.done ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                        {t.text}
                      </span>
                    </div>
                    <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
                      Action
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* TAB: Resources */}
            {activeTab === 'resources' && (
              <div className="space-y-2.5 pt-2">
                {currentProject.resources.map((res, i) => (
                  <a
                    key={i}
                    href={res.url}
                    onClick={(e) => e.preventDefault()}
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-slate-200 hover:border-amber-300 transition-all text-slate-800"
                  >
                    <span className="text-sm font-medium">{res.title}</span>
                    <ExternalLink className="w-4 h-4 text-slate-400" />
                  </a>
                ))}
                <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-100">
                  <p className="text-xs text-amber-900 font-editorial italic">
                    Notes: {currentProject.notes}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-white/90 border-t border-slate-200 flex items-center justify-between sticky bottom-0 z-20">
          <span className="text-xs text-slate-500">
            {currentProject.milestones.length} High-altitude milestones
          </span>
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 shadow-md active:scale-95 transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
