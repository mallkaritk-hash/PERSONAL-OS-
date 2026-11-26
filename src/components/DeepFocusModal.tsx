import React, { useState, useEffect, useRef } from 'react';
import { X, Play, Pause, Square, Sparkles, Volume2, VolumeX, CheckCircle2 } from 'lucide-react';

interface DeepFocusModalProps {
  initialSubject?: string;
  isOpen: boolean;
  onClose: () => void;
  onCompleteSession: (summary: {
    subject: string;
    durationMinutes: number;
    quality: number;
    difficulty: string;
    distractions: string;
    notes: string;
  }) => void;
}

export const DeepFocusModal: React.FC<DeepFocusModalProps> = ({
  initialSubject = 'Physics Synthesis',
  isOpen,
  onClose,
  onCompleteSession,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [soundscape, setSoundscape] = useState<'binaural' | 'rain' | 'silence'>('binaural');
  const [showReflection, setShowReflection] = useState(false);

  // Reflection form state
  const [quality, setQuality] = useState(5);
  const [difficulty, setDifficulty] = useState<'Effortless' | 'Moderate' | 'Friction-Heavy'>('Moderate');
  const [distractions, setDistractions] = useState('Zero phone checks');
  const [notes, setNotes] = useState('');

  // Audio Context Ref for synthetic soundscapes (no broken external mp3 links!)
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  useEffect(() => {
    let interval: any = null;
    if (isActive && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (secondsLeft === 0 && isActive) {
      setIsActive(false);
      setShowReflection(true);
    }
    return () => clearInterval(interval);
  }, [isActive, secondsLeft]);

  // Handle ambient synthesis
  const toggleAmbientAudio = () => {
    if (!audioPlaying) {
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new AudioCtx();
        audioCtxRef.current = ctx;

        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0.04, ctx.currentTime);
        gainNode.connect(ctx.destination);
        gainNodeRef.current = gainNode;

        // Create warm binaural sine drone
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        osc1.type = 'sine';
        osc2.type = 'sine';
        osc1.frequency.setValueAtTime(108, ctx.currentTime); // Sacred resonant frequency
        osc2.frequency.setValueAtTime(114, ctx.currentTime); // 6 Hz theta beat

        osc1.connect(gainNode);
        osc2.connect(gainNode);
        osc1.start();
        osc2.start();

        setAudioPlaying(true);
      } catch (e) {
        console.error('Audio synthesis failed', e);
      }
    } else {
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
      setAudioPlaying(false);
    }
  };

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  if (!isOpen) return null;

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const timeFormatted = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  const totalElapsedMinutes = Math.max(1, Math.round((25 * 60 - secondsLeft) / 60));

  const handleFinish = () => {
    onCompleteSession({
      subject: initialSubject,
      durationMinutes: totalElapsedMinutes,
      quality,
      difficulty,
      distractions,
      notes,
    });
    if (audioCtxRef.current) {
      audioCtxRef.current.close();
    }
    setShowReflection(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#070B19] text-white flex flex-col justify-between overflow-hidden animate-in fade-in duration-500">
      {/* Floating stars & cosmic particles */}
      <div className="absolute inset-0 pointer-events-none opacity-60">
        {[...Array(60)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-indigo-200"
            style={{
              width: `${(i % 3) + 1}px`,
              height: `${(i % 3) + 1}px`,
              left: `${(i * 13) % 98}%`,
              top: `${(i * 19) % 96}%`,
              opacity: (i % 5) * 0.2 + 0.3,
            }}
          />
        ))}
      </div>

      {/* Top Header */}
      <div className="relative z-10 flex items-center justify-between p-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
          <span className="text-xs uppercase tracking-widest text-sky-400 font-mono">
            Sacred Flow Sanctuary
          </span>
        </div>

        <button
          onClick={onClose}
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Center Area: Breathing Ring + Timer */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 my-auto">
        <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
          {/* Animated breathing glow ring */}
          <div className={`absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-500/20 via-sky-500/20 to-teal-500/10 blur-2xl transition-all duration-1000 ${isActive ? 'scale-110 opacity-70 animate-pulse-slow' : 'opacity-40'}`} />
          
          {/* Border glass ring */}
          <div className="absolute inset-2 rounded-full border border-sky-400/30 backdrop-blur-sm" />
          <div className="absolute inset-6 rounded-full border border-indigo-400/20" />

          {/* Central Timer & Subject */}
          <div className="text-center z-10 space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-sky-300">
              {initialSubject}
            </span>
            <div className="text-6xl sm:text-7xl font-mono font-bold tracking-tighter drop-shadow-lg text-white">
              {timeFormatted}
            </div>
            <p className="text-xs font-editorial text-indigo-200/80 italic">
              {isActive ? 'Inhale stillness, exhale distortion' : 'Paused in time'}
            </p>
          </div>
        </div>

        {/* Fading Philosophic Quote */}
        <div className="max-w-md text-center mt-6 px-4">
          <p className="text-sm font-editorial text-slate-300 italic">
            &ldquo;Focus is not saying yes to what you must do; it is the sacred stillness of saying no to the thousand other temptations.&rdquo;
          </p>
        </div>
      </div>

      {/* Bottom Controls Bar */}
      <div className="relative z-10 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-xl mx-auto w-full">
        {/* Ambient soundscape toggle */}
        <button
          onClick={toggleAmbientAudio}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium border transition-all ${
            audioPlaying 
              ? 'bg-sky-500/20 border-sky-400 text-sky-300' 
              : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
          }`}
        >
          {audioPlaying ? <Volume2 className="w-4 h-4 text-sky-400" /> : <VolumeX className="w-4 h-4" />}
          <span>108Hz Theta Drone {audioPlaying ? '(Active)' : '(Muted)'}</span>
        </button>

        {/* Core Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsActive(!isActive)}
            className="px-6 py-3 rounded-full bg-white text-slate-900 font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-slate-100 active:scale-95 shadow-lg shadow-white/10 transition-all"
          >
            {isActive ? (
              <>
                <Pause className="w-4 h-4 fill-slate-900" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-slate-900" />
                <span>Resume</span>
              </>
            )}
          </button>

          <button
            onClick={() => setShowReflection(true)}
            className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold uppercase tracking-wider text-white transition-colors"
          >
            End Session
          </button>
        </div>
      </div>

      {/* Post-Session Reflection Sheet */}
      {showReflection && (
        <div className="absolute inset-0 z-50 bg-slate-950/80 backdrop-blur-2xl flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#F8FAFC] text-slate-900 rounded-[32px] p-6 shadow-2xl border border-white space-y-5 animate-in zoom-in-95 duration-200">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-sky-600">
                Session Complete · {totalElapsedMinutes} Minutes
              </span>
              <h3 className="text-xl font-display font-bold text-slate-900 mt-0.5">
                Reflect on Your Depth
              </h3>
            </div>

            {/* Quality Stars */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Focus Quality ({quality}/5)
              </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    onClick={() => setQuality(s)}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                      quality === s
                        ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Cognitive Friction
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['Effortless', 'Moderate', 'Friction-Heavy'] as const).map((d) => (
                  <button
                    key={d}
                    onClick={() => setDifficulty(d)}
                    className={`py-2 rounded-xl text-xs font-semibold border transition-all ${
                      difficulty === d
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Distractions & Notes */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Distraction Log & Epiphanies
              </label>
              <input
                type="text"
                value={distractions}
                onChange={(e) => setDistractions(e.target.value)}
                placeholder="E.g., Zero phone checks, 1 mental wander"
                className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 focus:outline-none"
              />
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="What principle did you internalize?"
                rows={2}
                className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 focus:outline-none resize-none"
              />
            </div>

            {/* Complete Button */}
            <button
              onClick={handleFinish}
              className="w-full py-3 rounded-xl bg-slate-900 text-white font-semibold text-xs flex items-center justify-center gap-2 hover:bg-slate-800 shadow-lg active:scale-95 transition-all"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Record Flow Session</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
