import React from 'react';
import { SlidersHorizontal, Sparkles } from 'lucide-react';

export type CompareMode = 'manual' | 'ai';

interface CompareModeSwitcherProps {
  mode: CompareMode;
  onSelectMode: (mode: CompareMode) => void;
}

export const CompareModeSwitcher: React.FC<CompareModeSwitcherProps> = ({
  mode,
  onSelectMode,
}) => {
  return (
    <div className="mt-6 flex justify-center">
      <div className="inline-flex w-full max-w-xl rounded-2xl border border-[#DDD6C9] bg-[#EFEAE1]/70 p-1.5 shadow-2xs backdrop-blur-xs">
        <button
          type="button"
          onClick={() => onSelectMode('manual')}
          className={`flex-1 flex items-center justify-center gap-2 rounded-xl py-3 px-6 text-sm font-bold transition-all ${
            mode === 'manual'
              ? 'bg-[#12100E] text-[#F5F0E8] shadow-md'
              : 'text-[#665E55] hover:bg-white/60 hover:text-[#12100E]'
          }`}
        >
          <SlidersHorizontal className="h-4 w-4" />
          <span>Manual Comparison</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectMode('ai')}
          className={`flex-1 flex items-center justify-center gap-2 rounded-xl py-3 px-6 text-sm font-bold transition-all ${
            mode === 'ai'
              ? 'bg-[#12100E] text-[#F5F0E8] shadow-md'
              : 'text-[#665E55] hover:bg-white/60 hover:text-[#12100E]'
          }`}
        >
          <Sparkles className="h-4 w-4 text-amber-400" />
          <span>AI Comparison</span>
        </button>
      </div>
    </div>
  );
};
