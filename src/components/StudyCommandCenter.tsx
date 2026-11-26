import React, { useState } from 'react';
import { X, Play, Clock, BookOpen, AlertCircle, ChevronRight, CheckCircle, RefreshCcw } from 'lucide-react';
import { StudySubject } from '../types/luma';

interface StudyCommandCenterProps {
  subjects: StudySubject[];
  isOpen: boolean;
  onClose: () => void;
  onStartFocus: (subjectName: string) => void;
  onToggleChapter: (subjectId: string, chapterId: string) => void;
}

export const StudyCommandCenter: React.FC<StudyCommandCenterProps> = ({
  subjects,
  isOpen,
  onClose,
  onStartFocus,
  onToggleChapter,
}) => {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(subjects[0]?.id || 'sub-physics');
  const [activeTab, setActiveTab] = useState<'chapters' | 'flashcards' | 'mistakes'>('chapters');
  const [currentFlashcardIndex, setCurrentFlashcardIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  if (!isOpen) return null;

  const currentSubject = subjects.find((s) => s.id === selectedSubjectId) || subjects[0];
  const totalHours = subjects.reduce((sum, s) => sum + s.hoursSpent, 0);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/65 backdrop-blur-xl flex flex-col items-center justify-start p-3 sm:p-6 animate-in fade-in duration-300">
      <div className="w-full max-w-2xl bg-[#F8FAFC] rounded-[32px] shadow-2xl border border-white/80 overflow-hidden my-auto flex flex-col max-h-[94vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200/60 bg-white/70 backdrop-blur-md sticky top-0 z-20">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-sky-600">
              Feature 03 · Cognitive Architecture
            </span>
            <h2 className="text-xl font-display font-bold text-slate-900">
              Study Command Center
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
          {/* Hero Study Ring & Hours */}
          <div className="glass-panel rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              {/* Circular Study Progress */}
              <div className="relative w-24 h-24 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-slate-200"
                    strokeWidth="3.5"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-sky-600 transition-all duration-1000"
                    strokeDasharray="72, 100"
                    strokeLinecap="round"
                    strokeWidth="3.5"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-sm font-bold font-display text-slate-900">72%</span>
                  <span className="text-[9px] uppercase tracking-wider text-slate-400">Weekly</span>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs text-sky-700 font-semibold uppercase tracking-wider">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Cognitive Synthesis</span>
                </div>
                <h3 className="text-2xl font-bold font-display text-slate-900 mt-0.5">
                  {totalHours.toFixed(1)} Hours Total
                </h3>
                <p className="text-xs text-slate-500 font-editorial">
                  &ldquo;A workspace for ambitious minds seeking first principles.&rdquo;
                </p>
              </div>
            </div>

            {/* Quick Deep Focus CTA */}
            <button
              onClick={() => onStartFocus(currentSubject.name)}
              className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-slate-900 text-white font-semibold text-xs flex items-center justify-center gap-2 hover:bg-slate-800 shadow-xl shadow-slate-900/15 active:scale-95 transition-all"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Launch Deep Focus</span>
            </button>
          </div>

          {/* Subject Cards Grid with flowing river progress bar */}
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Active Knowledge Fields
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {subjects.map((sub) => {
                const isSelected = sub.id === selectedSubjectId;
                return (
                  <div
                    key={sub.id}
                    onClick={() => {
                      setSelectedSubjectId(sub.id);
                      setCurrentFlashcardIndex(0);
                      setShowAnswer(false);
                    }}
                    className={`p-4 rounded-2xl border transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? 'bg-sky-50/70 border-sky-300 shadow-md ring-2 ring-sky-400/20'
                        : 'bg-white border-slate-200/80 hover:border-slate-300 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-xs font-mono font-medium text-slate-400">
                          {sub.hoursSpent}h / {sub.targetHours}h
                        </span>
                        <h4 className="text-base font-bold font-display text-slate-900 mt-0.5">
                          {sub.name}
                        </h4>
                      </div>
                      <span className="text-xs font-bold font-mono px-2 py-0.5 rounded-full bg-white text-sky-700 border border-slate-200">
                        {sub.progressPercent}%
                      </span>
                    </div>

                    {/* Flowing river progress representation */}
                    <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden my-3 relative">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-600 transition-all duration-700"
                        style={{ width: `${sub.progressPercent}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span className="truncate max-w-[170px]">
                        Weakness: {sub.weakness.split('&')[0]}
                      </span>
                      <span className="text-sky-600 font-medium">Inspect →</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Subject Detail: Glass Notebook Aesthetic */}
          <div className="glass-panel rounded-3xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/80 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-sky-600 font-mono">
                  Curriculum Mastery · {currentSubject.name}
                </span>
                <h3 className="text-lg font-display font-bold text-slate-900">
                  Glass Notebook & Memory Bank
                </h3>
              </div>

              {/* Segmented Tab Controls */}
              <div className="flex items-center gap-1 p-1 bg-slate-200/60 rounded-xl">
                <button
                  onClick={() => setActiveTab('chapters')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === 'chapters' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Chapters ({currentSubject.chapters.length})
                </button>
                <button
                  onClick={() => setActiveTab('flashcards')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === 'flashcards' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Flashcards ({currentSubject.flashcards.length})
                </button>
                <button
                  onClick={() => setActiveTab('mistakes')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === 'mistakes' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Mistakes ({currentSubject.mistakes.length})
                </button>
              </div>
            </div>

            {/* TAB CONTENT: Chapters */}
            {activeTab === 'chapters' && (
              <div className="space-y-2.5">
                {currentSubject.chapters.map((ch) => (
                  <div
                    key={ch.id}
                    onClick={() => onToggleChapter(currentSubject.id, ch.id)}
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-slate-200/80 hover:border-sky-200 cursor-pointer transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle className={`w-5 h-5 ${ch.mastered ? 'text-emerald-500 fill-emerald-100' : 'text-slate-300'}`} />
                      <span className={`text-sm font-medium ${ch.mastered ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                        {ch.title}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                      {ch.mastered ? 'Mastered' : 'Pending Proof'}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* TAB CONTENT: Flashcards */}
            {activeTab === 'flashcards' && (
              <div className="space-y-4">
                {currentSubject.flashcards.length > 0 ? (
                  <div className="p-6 rounded-2xl bg-white border border-slate-200 text-center space-y-4 shadow-sm">
                    <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                      Card {currentFlashcardIndex + 1} of {currentSubject.flashcards.length}
                    </span>

                    <p className="text-base font-semibold text-slate-900 font-editorial">
                      {currentSubject.flashcards[currentFlashcardIndex]?.question}
                    </p>

                    {showAnswer ? (
                      <div className="p-4 rounded-xl bg-sky-50 text-sky-900 text-sm font-medium border border-sky-100 animate-in fade-in">
                        {currentSubject.flashcards[currentFlashcardIndex]?.answer}
                      </div>
                    ) : (
                      <button
                        onClick={() => setShowAnswer(true)}
                        className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200 transition-colors"
                      >
                        Reveal Principle
                      </button>
                    )}

                    <div className="flex items-center justify-center gap-3 pt-2">
                      <button
                        onClick={() => {
                          setShowAnswer(false);
                          setCurrentFlashcardIndex((prev) =>
                            prev > 0 ? prev - 1 : currentSubject.flashcards.length - 1
                          );
                        }}
                        className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-600 hover:bg-slate-50"
                      >
                        Previous
                      </button>
                      <button
                        onClick={() => {
                          setShowAnswer(false);
                          setCurrentFlashcardIndex((prev) =>
                            (prev + 1) % currentSubject.flashcards.length
                          );
                        }}
                        className="px-3 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700 shadow-sm"
                      >
                        Next Card
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 italic text-center py-4">
                    No flashcards saved for this domain yet.
                  </p>
                )}
              </div>
            )}

            {/* TAB CONTENT: Mistakes */}
            {activeTab === 'mistakes' && (
              <div className="space-y-2.5">
                {currentSubject.mistakes.length > 0 ? (
                  currentSubject.mistakes.map((m, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-2xl bg-rose-50/50 border border-rose-100 text-rose-950"
                    >
                      <AlertCircle className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" />
                      <p className="text-xs font-medium leading-relaxed">{m}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-400 italic text-center py-4">
                    Zero recorded conceptual errors. Synthesis is clean.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-white/90 border-t border-slate-200 flex items-center justify-between sticky bottom-0 z-20">
          <span className="text-xs text-slate-500 font-mono">
            Upcoming revision: {currentSubject.upcomingRevision}
          </span>
          <button
            onClick={() => onStartFocus(currentSubject.name)}
            className="px-6 py-2.5 rounded-xl bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700 shadow-md flex items-center gap-2 active:scale-95 transition-all"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Enter Flow State</span>
          </button>
        </div>
      </div>
    </div>
  );
};
