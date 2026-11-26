import React, { useState } from 'react';
import { X, BookOpen, Clock, Quote, Sparkles, Plus, Check } from 'lucide-react';
import { BookItem } from '../types/luma';

interface ReadingLibraryModalProps {
  books: BookItem[];
  isOpen: boolean;
  onClose: () => void;
  onUpdateBookProgress: (bookId: string, newPage: number) => void;
}

export const ReadingLibraryModal: React.FC<ReadingLibraryModalProps> = ({
  books,
  isOpen,
  onClose,
  onUpdateBookProgress,
}) => {
  const [selectedBookId, setSelectedBookId] = useState<string>(books[0]?.id || 'bk-1');
  const [inputPage, setInputPage] = useState<number>(books[0]?.currentPage || 0);

  if (!isOpen) return null;

  const currentBook = books.find((b) => b.id === selectedBookId) || books[0];
  const progressPercent = Math.round((currentBook.currentPage / currentBook.totalPages) * 100);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/65 backdrop-blur-xl flex flex-col items-center justify-start p-3 sm:p-6 animate-in fade-in duration-300">
      <div className="w-full max-w-2xl bg-[#FCFAF7] rounded-[32px] shadow-2xl border border-white/80 overflow-hidden my-auto flex flex-col max-h-[94vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-amber-900/10 bg-[#FAF7F2]/80 backdrop-blur-md sticky top-0 z-20">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
              Feature 09 · Editorial Sanctuary
            </span>
            <h2 className="text-xl font-display font-bold text-stone-900">
              Reading Library
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-stone-200/50 transition-colors text-stone-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-6 space-y-6 flex-1">
          {/* Standing 3D Bookshelf Display */}
          <div className="p-6 rounded-3xl bg-[#F4EFE6] border border-stone-200 shadow-inner">
            <span className="text-xs font-mono uppercase tracking-widest text-stone-500 block mb-6 text-center">
              Active Intellectual Shelf
            </span>

            {/* Standing 3D Books Showcase */}
            <div className="flex items-end justify-center gap-6 pb-2 perspective-[1000px]">
              {books.map((b) => {
                const isSelected = b.id === selectedBookId;
                return (
                  <button
                    key={b.id}
                    onClick={() => {
                      setSelectedBookId(b.id);
                      setInputPage(b.currentPage);
                    }}
                    className={`group relative flex flex-col items-center cursor-pointer transition-all duration-300 focus:outline-none ${
                      isSelected ? 'scale-105 -translate-y-2' : 'hover:-translate-y-1 opacity-80 hover:opacity-100'
                    }`}
                  >
                    {/* Realistic Standing 3D Book Cover */}
                    <div
                      className={`relative w-28 h-40 rounded-r-xl rounded-l-sm shadow-2xl flex flex-col justify-between p-3.5 text-white transition-all duration-300 ${
                        isSelected ? 'ring-4 ring-amber-500/30' : ''
                      }`}
                      style={{
                        background: `linear-gradient(135deg, ${
                          b.id === 'bk-1' ? '#78350f, #312e81' : b.id === 'bk-2' ? '#065f46, #0f172a' : '#0369a1, #1e1b4b'
                        })`,
                        boxShadow: isSelected
                          ? '12px 18px 30px -8px rgba(0,0,0,0.45), inset 4px 0 6px rgba(255,255,255,0.2)'
                          : '6px 10px 20px -5px rgba(0,0,0,0.3)',
                        transform: 'rotateY(-10deg)',
                      }}
                    >
                      {/* Spine Crease */}
                      <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-black/25 rounded-l-sm shadow-inner" />

                      <div className="relative z-10 pl-2">
                        <span className="text-[9px] font-mono uppercase tracking-wider text-amber-200">
                          {b.author}
                        </span>
                        <h4 className="text-xs font-bold font-editorial leading-tight mt-1 line-clamp-3">
                          {b.title}
                        </h4>
                      </div>

                      <div className="relative z-10 pl-2 flex items-center justify-between text-[10px] font-mono text-white/80">
                        <span>{Math.round((b.currentPage / b.totalPages) * 100)}%</span>
                        <span>{b.currentPage}p</span>
                      </div>
                    </div>

                    {/* Book Base Shadow */}
                    <div className="w-24 h-2.5 bg-stone-400/40 rounded-full blur-[3px] mt-2 group-hover:scale-110 transition-transform" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Book In-Depth View */}
          <div className="p-6 rounded-3xl bg-white border border-stone-200/80 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-mono font-semibold text-amber-800">
                  {currentBook.author}
                </span>
                <h3 className="text-xl font-display font-bold text-stone-900 mt-0.5">
                  {currentBook.title}
                </h3>
              </div>

              <div className="flex items-center gap-3 bg-[#FAF7F2] px-3.5 py-2 rounded-2xl border border-stone-200">
                <Clock className="w-4 h-4 text-amber-700" />
                <div className="text-xs">
                  <span className="font-bold text-stone-900 block font-mono">
                    {currentBook.readingTimeMinutes} Minutes
                  </span>
                  <span className="text-stone-500 text-[10px]">Total immersion</span>
                </div>
              </div>
            </div>

            {/* Reading Progress Bar & Update Form */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-stone-600 font-mono">
                <span>Page {currentBook.currentPage} of {currentBook.totalPages}</span>
                <span className="font-bold text-amber-900">{progressPercent}% Mastered</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-stone-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-amber-600 transition-all duration-700"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <span className="text-xs text-stone-500">Update current page:</span>
                <input
                  type="number"
                  min="0"
                  max={currentBook.totalPages}
                  value={inputPage}
                  onChange={(e) => setInputPage(Number(e.target.value))}
                  className="w-20 px-2.5 py-1 text-xs font-mono font-bold rounded-lg border border-stone-300 focus:outline-none"
                />
                <button
                  onClick={() => onUpdateBookProgress(currentBook.id, inputPage)}
                  className="px-3 py-1 rounded-lg bg-stone-900 text-white text-xs font-medium hover:bg-stone-800 transition-colors"
                >
                  Save Progress
                </button>
              </div>
            </div>

            {/* Featured Quote */}
            <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-amber-200/50 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs text-amber-800 font-semibold uppercase">
                <Quote className="w-3.5 h-3.5" />
                <span>Illuminated Quote</span>
              </div>
              <p className="text-sm font-editorial italic text-stone-800 leading-relaxed">
                &ldquo;{currentBook.quote}&rdquo;
              </p>
            </div>

            {/* Highlights */}
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-400 block font-mono">
                Key Marginalia & Passages
              </span>
              <div className="space-y-2">
                {currentBook.highlights.map((h, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-stone-50 border border-stone-200/60 text-xs font-editorial text-stone-800 leading-relaxed"
                  >
                    • {h}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#FAF7F2] border-t border-amber-900/10 flex items-center justify-end sticky bottom-0 z-20">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800 shadow-md active:scale-95 transition-all"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
