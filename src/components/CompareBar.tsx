import React from 'react';
import { GitCompare, X, ArrowRight } from 'lucide-react';
import { ToolItem } from '../data/toolfounderData';

interface CompareBarProps {
  comparedTools: ToolItem[];
  onRemove: (id: string) => void;
  onClear: () => void;
  onLaunchCompare: () => void;
}

export const CompareBar: React.FC<CompareBarProps> = ({
  comparedTools,
  onRemove,
  onClear,
  onLaunchCompare,
}) => {
  if (comparedTools.length === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2 transform animate-in slide-in-from-bottom-5 duration-200">
      <div className="flex items-center gap-3 rounded-full border border-[#DDD6C9] bg-[#12100E] px-4 py-2.5 text-white shadow-2xl backdrop-blur-md">
        <div className="flex items-center gap-2">
          <GitCompare className="h-4 w-4 text-amber-400" />
          <span className="text-xs font-semibold">
            {comparedTools.length} {comparedTools.length === 1 ? 'tool' : 'tools'} selected
          </span>
        </div>

        {/* Selected mini avatars */}
        <div className="flex items-center gap-1.5 pl-2 border-l border-stone-800">
          {comparedTools.map((tool) => (
            <div
              key={tool.id}
              className="flex items-center gap-1 rounded-full bg-stone-900 border border-stone-700 py-0.5 pl-1.5 pr-1 text-xs"
            >
              <div
                className="flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-bold text-white"
                style={{ backgroundColor: tool.color }}
              >
                {tool.initials}
              </div>
              <span className="max-w-[70px] truncate text-[11px] font-medium text-stone-200">
                {tool.name}
              </span>
              <button
                type="button"
                onClick={() => onRemove(tool.id)}
                className="rounded-full p-0.5 text-stone-400 hover:text-white"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>

        {/* Clear all */}
        <button
          type="button"
          onClick={onClear}
          className="text-xs text-stone-400 hover:text-white underline px-1"
        >
          Clear
        </button>

        {/* Launch Compare */}
        <button
          type="button"
          onClick={onLaunchCompare}
          className="flex items-center gap-1 rounded-full bg-[#FAF6F0] px-3.5 py-1 text-xs font-bold text-[#12100E] hover:bg-white shadow-xs"
        >
          <span>Compare</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
