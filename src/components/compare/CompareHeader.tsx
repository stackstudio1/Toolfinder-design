import React, { useState, useRef, useEffect } from 'react';
import { Trash2 } from 'lucide-react';

interface CompareHeaderProps {
  toolCount: number;
  onClearAll: () => void;
}

export const CompareHeader: React.FC<CompareHeaderProps> = ({
  toolCount,
  onClearAll,
}) => {
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const confirmRef = useRef<HTMLDivElement>(null);

  // Close confirmation on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (confirmRef.current && !confirmRef.current.contains(e.target as Node)) {
        setIsConfirmOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close confirmation on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsConfirmOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleConfirmClear = () => {
    onClearAll();
    setIsConfirmOpen(false);
  };

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[#DDD6C9] pb-6">
      <div>
        <h1 className="font-serif font-serif-heading text-3xl font-bold tracking-tight text-[#12100E]">
          Compare AI Tools
        </h1>
        <p className="mt-1 text-xs text-[#665E55]">
          Compare AI tools using verified data, pricing, features and intelligent analysis.
        </p>
      </div>

      <div className="flex items-center gap-2 relative">
        {toolCount > 0 && (
          <div ref={confirmRef} className="relative">
            {/* Clear All Pull-Up Button */}
            <button
              type="button"
              onClick={() => setIsConfirmOpen(!isConfirmOpen)}
              className={`flex items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold shadow-2xs transition cursor-pointer ${
                isConfirmOpen
                  ? 'border-rose-400 bg-rose-50 text-rose-700'
                  : 'border-[#DDD6C9] bg-white text-[#665E55] hover:text-rose-600 hover:border-rose-300 hover:bg-rose-50/50'
              }`}
              aria-expanded={isConfirmOpen}
              aria-label="Clear all compared tools"
            >
              <Trash2 className="h-3.5 w-3.5 text-rose-500" />
              <span>Clear All ({toolCount})</span>
            </button>

            {/* Pull-Up / Pop-Up Confirmation Panel */}
            {isConfirmOpen && (
              <div className="absolute right-0 top-full mt-2 z-40 w-72 rounded-2xl border border-[#DDD6C9] bg-white p-4 shadow-xl animate-in fade-in slide-in-from-top-1">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-rose-50 border border-rose-200 text-rose-600 mt-0.5">
                    <Trash2 className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-[#12100E]">
                      Clear all comparisons?
                    </h4>
                    <p className="mt-0.5 text-[11px] text-[#665E55] leading-relaxed">
                      This will remove all {toolCount} tools from your comparison tray.
                    </p>
                  </div>
                </div>

                <div className="mt-3.5 flex items-center justify-end gap-2 border-t border-[#EAE4D9] pt-3">
                  <button
                    type="button"
                    onClick={() => setIsConfirmOpen(false)}
                    className="rounded-lg px-2.5 py-1 text-xs font-semibold text-[#665E55] hover:text-[#12100E] transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmClear}
                    className="rounded-lg bg-rose-600 hover:bg-rose-700 px-3 py-1 text-xs font-bold text-white shadow-2xs transition cursor-pointer"
                  >
                    Yes, Clear All
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
