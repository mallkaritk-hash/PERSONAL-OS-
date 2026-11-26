import React, { useState } from 'react';
import { X, TrendingUp, DollarSign, Wallet, ShieldCheck, PieChart, ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface FinanceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FinanceModal: React.FC<FinanceModalProps> = ({ isOpen, onClose }) => {
  const [savingsRate, setSavingsRate] = useState(42);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/65 backdrop-blur-xl flex flex-col items-center justify-start p-3 sm:p-6 animate-in fade-in duration-300">
      <div className="w-full max-w-2xl bg-[#F8FAFC] rounded-[32px] shadow-2xl border border-white/80 overflow-hidden my-auto flex flex-col max-h-[94vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200/60 bg-white/70 backdrop-blur-md sticky top-0 z-20">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
              Feature 14 · Financial Autonomy
            </span>
            <h2 className="text-xl font-display font-bold text-slate-900">
              Minimal Wealth Architecture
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
          {/* Net Wealth Hero Card */}
          <div className="glass-panel rounded-3xl p-6 bg-gradient-to-br from-white via-emerald-50/30 to-teal-50/20 border-emerald-100 space-y-3">
            <span className="text-xs font-mono font-semibold text-emerald-800 uppercase tracking-wider block">
              Liquid Independence Runway
            </span>
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-display font-bold text-slate-900 tabular-nums">
                $24,850.00
              </span>
              <span className="flex items-center text-xs font-semibold text-emerald-700">
                <ArrowUpRight className="w-4 h-4" />
                +14.2% YoY
              </span>
            </div>
            <p className="text-xs text-slate-500 font-editorial">
              18 Months of pure autonomous runway for high-conviction building.
            </p>
          </div>

          {/* 4 Glass Cards Grid: Income, Expense, Savings, Investments */}
          <div className="grid grid-cols-2 gap-3.5">
            <div className="p-4 rounded-2xl glass-panel space-y-1">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Inflow (Monthly)</span>
                <ArrowUpRight className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-xl font-bold font-display text-slate-900 tabular-nums">
                $4,200
              </div>
              <span className="text-[10px] text-emerald-600 font-medium">Stipend & Research grant</span>
            </div>

            <div className="p-4 rounded-2xl glass-panel space-y-1">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Outflow (Monthly)</span>
                <ArrowDownRight className="w-4 h-4 text-rose-500" />
              </div>
              <div className="text-xl font-bold font-display text-slate-900 tabular-nums">
                $2,150
              </div>
              <span className="text-[10px] text-slate-400">Living & Lab equipment</span>
            </div>

            <div className="p-4 rounded-2xl glass-panel space-y-1">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Safe Reserves</span>
                <ShieldCheck className="w-4 h-4 text-teal-600" />
              </div>
              <div className="text-xl font-bold font-display text-slate-900 tabular-nums">
                $11,400
              </div>
              <span className="text-[10px] text-teal-700 font-medium">4.5% High-Yield Cash</span>
            </div>

            <div className="p-4 rounded-2xl glass-panel space-y-1">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Index Assets</span>
                <TrendingUp className="w-4 h-4 text-blue-600" />
              </div>
              <div className="text-xl font-bold font-display text-slate-900 tabular-nums">
                $13,450
              </div>
              <span className="text-[10px] text-blue-600 font-medium">Global Equities Index</span>
            </div>
          </div>

          {/* Allocation Donut Stage */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold font-display text-slate-900">
                Capital Allocation Equilibrium
              </h4>
              <span className="text-xs font-mono font-bold text-emerald-700">
                Savings Rate: {savingsRate}%
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              {/* Donut Chart SVG */}
              <div className="relative w-36 h-36 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                  {/* Segment 1: Expenses */}
                  <circle
                    cx="18" cy="18" r="15.915"
                    fill="none" stroke="#E2E8F0" strokeWidth="4"
                  />
                  {/* Segment 2: Cash Reserves */}
                  <circle
                    cx="18" cy="18" r="15.915"
                    fill="none" stroke="#10B981" strokeWidth="4"
                    strokeDasharray="45, 100" strokeDashoffset="0"
                  />
                  {/* Segment 3: Investments */}
                  <circle
                    cx="18" cy="18" r="15.915"
                    fill="none" stroke="#3B82F6" strokeWidth="4"
                    strokeDasharray="35, 100" strokeDashoffset="-45"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-xs font-mono font-bold text-slate-900">45% Cash</span>
                  <span className="text-[9px] text-slate-400">55% Equities</span>
                </div>
              </div>

              {/* Legend */}
              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="font-medium text-slate-700">Emergency & Autonomy Runway</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500" />
                  <span className="font-medium text-slate-700">Compound Index Portfolio</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-slate-300" />
                  <span className="font-medium text-slate-700">Monthly Operating Expenses</span>
                </div>
              </div>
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
