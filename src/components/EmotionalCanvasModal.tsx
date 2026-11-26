import React, { useState, useRef, useEffect } from 'react';
import { X, Sparkles, Check, RefreshCw, Palette } from 'lucide-react';
import { EmotionCoordinates, EmotionTexture } from '../types/luma';

interface EmotionalCanvasModalProps {
  initialEmotion: EmotionCoordinates;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updated: EmotionCoordinates) => void;
}

const ALL_TEXTURES: EmotionTexture[] = [
  'Clear',
  'Heavy',
  'Warm',
  'Sharp',
  'Restless',
  'Hopeful',
  'Numb',
  'Grounded',
  'Curious',
  'Courageous',
];

const PROMPTS = [
  'What changed your energy today?',
  'What stayed with you from this morning?',
  'What surprised you about how you felt?',
  'Where did you feel greatest cognitive stillness?',
];

export const EmotionalCanvasModal: React.FC<EmotionalCanvasModalProps> = ({
  initialEmotion,
  isOpen,
  onClose,
  onSave,
}) => {
  const [x, setX] = useState(initialEmotion.x);
  const [y, setY] = useState(initialEmotion.y);
  const [textures, setTextures] = useState<EmotionTexture[]>(initialEmotion.selectedTextures);
  const [reflection, setReflection] = useState(initialEmotion.reflectionText);
  const [promptIndex, setPromptIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [artworkSeed, setArtworkSeed] = useState(initialEmotion.artworkSeed || 'seed-1');

  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setX(initialEmotion.x);
      setY(initialEmotion.y);
      setTextures(initialEmotion.selectedTextures);
      setReflection(initialEmotion.reflectionText);
    }
  }, [isOpen, initialEmotion]);

  if (!isOpen) return null;

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    updateCoords(e);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    updateCoords(e);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const updateCoords = (e: React.PointerEvent) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const rawX = (e.clientX - rect.left) / rect.width; // 0 to 1
    const rawY = (e.clientY - rect.top) / rect.height; // 0 to 1

    const clampedX = Math.max(0, Math.min(1, rawX));
    const clampedY = Math.max(0, Math.min(1, rawY));

    // Convert to -1 to 1:
    // Left = -1 (Calm), Right = 1 (Overwhelmed)
    // Top = 1 (High Energy), Bottom = -1 (Low Energy)
    const coordX = clampedX * 2 - 1;
    const coordY = (1 - clampedY) * 2 - 1;

    setX(Number(coordX.toFixed(2)));
    setY(Number(coordY.toFixed(2)));
  };

  const toggleTexture = (t: EmotionTexture) => {
    if (textures.includes(t)) {
      setTextures(textures.filter((item) => item !== t));
    } else {
      if (textures.length >= 2) {
        // Replace first
        setTextures([textures[1], t]);
      } else {
        setTextures([...textures, t]);
      }
    }
  };

  // Generate deterministic gradient for Artwork
  const energyNorm = (y + 1) / 2; // 0 to 1
  const calmNorm = (1 - x) / 2;   // 0 to 1
  const color1 = `hsl(${Math.round(220 + energyNorm * 80)}, 85%, 65%)`;
  const color2 = `hsl(${Math.round(150 + calmNorm * 120)}, 75%, 60%)`;
  const color3 = `hsl(${Math.round(330 + energyNorm * 40)}, 80%, 70%)`;

  const handleSave = () => {
    onSave({
      x,
      y,
      selectedTextures: textures,
      reflectionText: reflection,
      artworkSeed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xl flex flex-col items-center justify-start p-4 sm:p-6 animate-in fade-in duration-300">
      <div className="w-full max-w-xl bg-[#F8FAFC] rounded-[32px] shadow-2xl border border-white/80 overflow-hidden my-auto flex flex-col max-h-[92vh]">
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200/60 bg-white/70 backdrop-blur-md sticky top-0 z-20">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
              Feature 01 · Emotional Coordinate Field
            </span>
            <h2 className="text-xl font-display font-bold text-slate-900">
              Emotional Canvas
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
          {/* Tagline */}
          <div className="text-center max-w-md mx-auto">
            <p className="text-sm font-editorial text-slate-600 italic">
              &ldquo;Emotions aren&apos;t emojis. They&apos;re coordinates in the multidimensional space of human energy.&rdquo;
            </p>
          </div>

          {/* Interactive Coordinate Field */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500 font-medium px-2">
              <span>Energy: {Math.round(((y + 1) / 2) * 100)}%</span>
              <span>Coordinates: ({x > 0 ? `+${x}` : x}, {y > 0 ? `+${y}` : y})</span>
              <span>Calm: {Math.round(((1 - x) / 2) * 100)}%</span>
            </div>

            <div
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              className="relative w-full aspect-square max-h-[300px] rounded-3xl bg-slate-900 overflow-hidden cursor-crosshair touch-none select-none shadow-inner border border-slate-800"
            >
              {/* Grid Lines */}
              <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 pointer-events-none opacity-20">
                <div className="border-r border-b border-white" />
                <div className="border-b border-white" />
                <div className="border-r border-white" />
                <div />
              </div>

              {/* Axis labels */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[10px] font-semibold uppercase tracking-wider text-slate-300 pointer-events-none">
                High Energy ↑
              </div>
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] font-semibold uppercase tracking-wider text-slate-400 pointer-events-none">
                Low Energy ↓
              </div>
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-semibold uppercase tracking-wider text-indigo-300 pointer-events-none">
                ← Deep Calm
              </div>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-semibold uppercase tracking-wider text-rose-300 pointer-events-none">
                Overwhelmed →
              </div>

              {/* Glowing Inertia Liquid Orb */}
              <div
                className="absolute w-14 h-14 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none transition-transform duration-75 ease-out shadow-2xl"
                style={{
                  left: `${((x + 1) / 2) * 100}%`,
                  top: `${((1 - y) / 2) * 100}%`,
                }}
              >
                {/* Outer Glow aura */}
                <div
                  className="absolute inset-[-14px] rounded-full blur-xl opacity-80 animate-pulse-slow"
                  style={{
                    background: `radial-gradient(circle, ${color1} 0%, ${color3} 70%, transparent 100%)`,
                  }}
                />
                {/* Physical orb body */}
                <div
                  className="relative w-full h-full rounded-full border-2 border-white flex items-center justify-center shadow-lg"
                  style={{
                    background: `radial-gradient(circle at 35% 30%, #ffffff 0%, ${color1} 50%, ${color2} 100%)`,
                  }}
                >
                  <Sparkles className="w-5 h-5 text-white drop-shadow" />
                </div>
              </div>
            </div>
            <p className="text-center text-[11px] text-slate-400">
              Drag the luminous orb to place your emotional coordinates
            </p>
          </div>

          {/* Emotional Textures */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-800 uppercase tracking-wider">
                Emotional Textures (Select up to 2)
              </span>
              <span className="text-xs text-indigo-600 font-mono">
                {textures.length}/2
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {ALL_TEXTURES.map((texture) => {
                const isSelected = textures.includes(texture);
                return (
                  <button
                    key={texture}
                    onClick={() => toggleTexture(texture)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-300 active:scale-95 ${
                      isSelected
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/25 border border-indigo-500 scale-105'
                        : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                    }`}
                  >
                    {texture}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Daily Reflection */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-800 uppercase tracking-wider">
                Introspective Reflection
              </span>
              <button
                onClick={() => setPromptIndex((prev) => (prev + 1) % PROMPTS.length)}
                className="flex items-center gap-1 text-[11px] text-indigo-600 hover:text-indigo-800"
              >
                <RefreshCw className="w-3 h-3" />
                <span>New Prompt</span>
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
              <p className="text-xs font-medium text-slate-600 font-editorial italic">
                &ldquo;{PROMPTS[promptIndex]}&rdquo;
              </p>
              <textarea
                value={reflection}
                onChange={(e) => setReflection(e.target.value)}
                placeholder="Write honestly without judging your feelings..."
                rows={3}
                className="w-full text-sm text-slate-800 bg-transparent resize-none focus:outline-none placeholder:text-slate-400 font-sans"
              />
            </div>
          </div>

          {/* Deterministic Emotional Artwork Card */}
          <div className="p-4 rounded-2xl glass-panel border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Palette className="w-4 h-4 text-indigo-600" />
                <span className="text-xs font-semibold text-slate-800">
                  Deterministic Daily Artwork
                </span>
              </div>
              <button
                onClick={() => setArtworkSeed(`seed-${Date.now()}`)}
                className="text-[11px] text-indigo-600 hover:text-indigo-800"
              >
                Regenerate Grain
              </button>
            </div>

            <div 
              className="w-full h-24 rounded-xl overflow-hidden relative shadow-md transition-all duration-700"
              style={{
                background: `linear-gradient(135deg, ${color1} 0%, ${color2} 50%, ${color3} 100%)`,
              }}
            >
              <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px]" />
              <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[10px] text-white font-mono drop-shadow">
                <span>LUMA #{artworkSeed.slice(-4)}</span>
                <span>{textures.join(' · ') || 'Unlabeled'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-white/90 border-t border-slate-200 flex items-center justify-end gap-3 sticky bottom-0 z-20">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 shadow-md flex items-center gap-2 active:scale-95 transition-all"
          >
            <Check className="w-4 h-4" />
            <span>Save Coordinates</span>
          </button>
        </div>
      </div>
    </div>
  );
};
