import React from 'react';
import { GitCompare, X, ArrowRight } from 'lucide-react';
import { AITool } from '../data/toolsData';

interface CompareTrayProps {
  comparedTools: AITool[];
  onRemoveTool: (toolId: string) => void;
  onClearAll: () => void;
  onOpenCompareModal: () => void;
}

export const CompareTray: React.FC<CompareTrayProps> = ({
  comparedTools,
  onRemoveTool,
  onClearAll,
  onOpenCompareModal,
}) => {
  if (comparedTools.length === 0) return null;

  return (
    <div className="fixed bottom-5 inset-x-0 z-40 flex justify-center px-4 pointer-events-none">
      <div className="pointer-events-auto flex items-center justify-between gap-4 rounded-2xl border border-indigo-500/30 bg-slate-900/95 p-3.5 shadow-2xl backdrop-blur-md max-w-2xl w-full">
        {/* Left: Indicator & Tools list */}
        <div className="flex items-center gap-3 overflow-x-auto">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600/30 text-indigo-400">
            <GitCompare className="h-4 w-4" />
          </div>
          <div className="flex items-center gap-1.5">
            {comparedTools.map((tool) => (
              <div
                key={tool.id}
                className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/90 py-1 pr-1.5 pl-2.5 text-xs text-white"
              >
                <span className="font-medium truncate max-w-[100px]">{tool.name}</span>
                <button
                  onClick={() => onRemoveTool(tool.id)}
                  className="rounded p-0.5 text-slate-400 hover:bg-slate-700 hover:text-white transition-colors cursor-pointer"
                  title="Remove"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}

            {comparedTools.length < 4 && (
              <span className="hidden text-xs text-slate-500 sm:inline-block">
                (Add up to {4 - comparedTools.length} more)
              </span>
            )}
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onClearAll}
            className="text-xs text-slate-400 hover:text-rose-400 transition-colors px-2 py-1 cursor-pointer"
          >
            Clear
          </button>
          <button
            onClick={onOpenCompareModal}
            className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-indigo-500 cursor-pointer"
          >
            <span>Compare ({comparedTools.length})</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
