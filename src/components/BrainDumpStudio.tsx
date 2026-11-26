import React, { useState } from 'react';
import { X, Plus, Sparkles, Move, Zap } from 'lucide-react';
import { ThoughtNode } from '../types/luma';

interface BrainDumpStudioProps {
  initialThoughts: ThoughtNode[];
  isOpen: boolean;
  onClose: () => void;
  onAddThought: (thought: ThoughtNode) => void;
}

const CATEGORY_COLORS: Record<ThoughtNode['category'], { border: string; bg: string; text: string; glow: string }> = {
  vision: { border: 'border-purple-400', bg: 'bg-purple-950/70', text: 'text-purple-200', glow: 'rgba(168, 85, 247, 0.4)' },
  epiphany: { border: 'border-amber-400', bg: 'bg-amber-950/70', text: 'text-amber-200', glow: 'rgba(245, 158, 11, 0.4)' },
  question: { border: 'border-sky-400', bg: 'bg-sky-950/70', text: 'text-sky-200', glow: 'rgba(56, 189, 248, 0.4)' },
  plan: { border: 'border-emerald-400', bg: 'bg-emerald-950/70', text: 'text-emerald-200', glow: 'rgba(16, 185, 129, 0.4)' },
  doubt: { border: 'border-rose-400', bg: 'bg-rose-950/70', text: 'text-rose-200', glow: 'rgba(244, 63, 94, 0.4)' },
};

export const BrainDumpStudio: React.FC<BrainDumpStudioProps> = ({
  initialThoughts,
  isOpen,
  onClose,
  onAddThought,
}) => {
  const [thoughts, setThoughts] = useState<ThoughtNode[]>(initialThoughts);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [newThoughtText, setNewThoughtText] = useState('');
  const [newCategory, setNewCategory] = useState<ThoughtNode['category']>('vision');
  const [showAddModal, setShowAddModal] = useState(false);

  if (!isOpen) return null;

  const handleCreateNode = () => {
    if (!newThoughtText.trim()) return;
    const newNode: ThoughtNode = {
      id: `th-${Date.now()}`,
      text: newThoughtText.trim(),
      category: newCategory,
      x: 200 + Math.random() * 150,
      y: 180 + Math.random() * 150,
      connectedTo: selectedNodeId ? [selectedNodeId] : [],
    };
    setThoughts([...thoughts, newNode]);
    onAddThought(newNode);
    setNewThoughtText('');
    setShowAddModal(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#060913] text-white flex flex-col justify-between overflow-hidden animate-in fade-in duration-300">
      {/* Top Header Bar */}
      <div className="relative z-20 flex items-center justify-between p-6 bg-slate-950/60 backdrop-blur-md border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-purple-400">
              Feature 05 · Non-Linear Synapses
            </span>
            <span className="text-white/30">·</span>
            <span className="text-xs text-slate-400">No Folders. Color Topography Only.</span>
          </div>
          <h2 className="text-xl font-display font-bold text-white mt-0.5">
            Brain Dump Studio
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-lg shadow-indigo-600/30 active:scale-95 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Cast Thought</span>
          </button>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Infinite Canvas Simulation */}
      <div className="relative flex-1 w-full overflow-hidden cursor-grab active:cursor-grabbing">
        {/* Subtle grid dots background */}
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)',
            backgroundSize: '32px 32px'
          }}
        />

        {/* SVG Glowing Connection Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
          <defs>
            <linearGradient id="lineGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#818CF8" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#F472B6" stopOpacity="0.8" />
            </linearGradient>
          </defs>
          {thoughts.map((node) =>
            node.connectedTo.map((targetId) => {
              const target = thoughts.find((t) => t.id === targetId);
              if (!target) return null;
              return (
                <line
                  key={`${node.id}-${target.id}`}
                  x1={node.x + 80}
                  y1={node.y + 40}
                  x2={target.x + 80}
                  y2={target.y + 40}
                  stroke="url(#lineGlow)"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  className="animate-pulse"
                />
              );
            })
          )}
        </svg>

        {/* Floating Draggable Thought Bubbles */}
        {thoughts.map((node) => {
          const style = CATEGORY_COLORS[node.category] || CATEGORY_COLORS.vision;
          const isSelected = node.id === selectedNodeId;

          return (
            <div
              key={node.id}
              onClick={() => setSelectedNodeId(isSelected ? null : node.id)}
              className={`absolute p-4 rounded-3xl backdrop-blur-xl border transition-all duration-300 cursor-pointer shadow-2xl max-w-xs z-10 select-none ${style.bg} ${style.border} ${
                isSelected ? 'scale-110 ring-4 ring-indigo-400 shadow-indigo-500/50' : 'hover:scale-105'
              }`}
              style={{
                left: `${node.x}px`,
                top: `${node.y}px`,
                boxShadow: `0 12px 36px -10px ${style.glow}`,
              }}
            >
              <div className="flex items-center justify-between gap-3 mb-1.5">
                <span className={`text-[10px] font-mono uppercase tracking-widest font-bold ${style.text}`}>
                  {node.category}
                </span>
                <span className="w-2 h-2 rounded-full bg-white/40" />
              </div>
              <p className="text-xs font-editorial leading-relaxed text-slate-100">
                {node.text}
              </p>
              {isSelected && (
                <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-indigo-300">
                  <span>Selected Node</span>
                  <span className="text-white/60 font-mono">Connects {node.connectedTo.length} lines</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Category Legend & Helper */}
      <div className="relative z-20 p-4 bg-slate-950/80 backdrop-blur-md border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {(Object.keys(CATEGORY_COLORS) as Array<ThoughtNode['category']>).map((cat) => (
            <div key={cat} className="flex items-center gap-1.5 text-xs">
              <div className={`w-2.5 h-2.5 rounded-full ${CATEGORY_COLORS[cat].border.replace('border', 'bg')}`} />
              <span className="capitalize text-slate-400">{cat}</span>
            </div>
          ))}
        </div>

        <p className="text-xs font-editorial text-slate-400 italic">
          Click any thought to select and anchor new connected synapses.
        </p>
      </div>

      {/* Add Thought Sheet */}
      {showAddModal && (
        <div className="absolute inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-3xl p-6 space-y-4 text-white">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold font-display text-white">
                Cast Unfiltered Thought
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <textarea
              value={newThoughtText}
              onChange={(e) => setNewThoughtText(e.target.value)}
              placeholder="Dump whatever thought is bouncing inside your consciousness..."
              rows={3}
              className="w-full p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700 text-sm text-white focus:outline-none focus:border-indigo-500 resize-none"
            />

            <div>
              <label className="text-xs text-slate-400 uppercase tracking-wider block mb-2 font-mono">
                Synaptic Spectrum
              </label>
              <div className="grid grid-cols-5 gap-1.5">
                {(['vision', 'epiphany', 'question', 'plan', 'doubt'] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setNewCategory(cat)}
                    className={`py-2 rounded-xl text-xs font-bold capitalize border transition-all ${
                      newCategory === cat
                        ? 'bg-indigo-600 text-white border-indigo-500'
                        : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleCreateNode}
              className="w-full py-3 rounded-xl bg-white text-slate-900 font-bold text-xs uppercase tracking-wider hover:bg-slate-200 transition-colors shadow-lg"
            >
              Materialize Thought
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
