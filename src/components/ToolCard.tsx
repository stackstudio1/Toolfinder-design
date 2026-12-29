import React from 'react';
import { Star, Heart, GitCompare, ExternalLink } from 'lucide-react';
import { ToolItem } from '../data/toolfounderData';

interface ToolCardProps {
  tool: ToolItem;
  onSelect: (tool: ToolItem) => void;
  isSaved: boolean;
  onToggleSave: (toolId: string) => void;
  isCompared: boolean;
  onToggleCompare: (toolId: string) => void;
}

export const ToolCard: React.FC<ToolCardProps> = ({
  tool,
  onSelect,
  isSaved,
  onToggleSave,
  isCompared,
  onToggleCompare,
}) => {
  // Format saves e.g. 48,700
  const formattedSaves = tool.saves.toLocaleString();

  // Simple mini SVG sparkline
  const minVal = Math.min(...tool.spark);
  const maxVal = Math.max(...tool.spark);
  const range = maxVal - minVal || 1;
  const points = tool.spark
    .map((v, i) => {
      const x = (i / (tool.spark.length - 1)) * 36;
      const y = 14 - ((v - minVal) / range) * 12;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div
      onClick={() => onSelect(tool)}
      className="group relative flex flex-col justify-between rounded-2xl border border-[#DDD6C9] bg-white p-4.5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#12100E]/40 hover:shadow-md cursor-pointer"
    >
      <div>
        {/* Top Line: Rank, Avatar, Name, Tag, Sparkline */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-semibold text-[#8C8275] min-w-[20px]">
              #{tool.rank}
            </span>
            <div
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white shadow-2xs"
              style={{ backgroundColor: tool.color }}
            >
              {tool.initials}
            </div>
            <div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-sm font-bold text-[#12100E] group-hover:text-black">
                  {tool.name}
                </span>
                {tool.tag && (
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] font-semibold tracking-tight ${
                      tool.tag === 'NEW'
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                        : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    }`}
                  >
                    {tool.tag}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Mini Sparkline & Quick Actions */}
          <div className="flex items-center gap-1.5">
            <svg className="h-4 w-9 shrink-0 text-emerald-600 overflow-visible" viewBox="0 0 36 14">
              <polyline
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={points}
              />
            </svg>

            {/* Subtle compare check button */}
            <button
              type="button"
              title={isCompared ? 'Remove from compare' : 'Compare tool'}
              onClick={(e) => {
                e.stopPropagation();
                onToggleCompare(tool.id);
              }}
              className={`rounded-md p-1 transition-all ${
                isCompared
                  ? 'bg-[#12100E] text-white'
                  : 'text-[#8C8275] opacity-0 group-hover:opacity-100 hover:bg-[#EFEAE1] hover:text-[#12100E]'
              }`}
            >
              <GitCompare className="h-3.5 w-3.5" />
            </button>

            {/* Heart save button */}
            <button
              type="button"
              title={isSaved ? 'Remove from saved' : 'Save tool'}
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave(tool.id);
              }}
              className={`rounded-md p-1.5 transition-all cursor-pointer ${
                isSaved
                  ? 'text-rose-600 bg-rose-50'
                  : 'text-[#8C8275] hover:bg-[#EFEAE1] hover:text-rose-500'
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}`}
              />
            </button>
          </div>
        </div>

        {/* Subtitle Metadata: Category • Provider • Badge */}
        <div className="mt-1.5 ml-7 text-[11px] text-[#665E55] flex items-center gap-1.5">
          <span>{tool.category}</span>
          <span>•</span>
          <span>{tool.provider}</span>
          <span>•</span>
          <span
            className={
              tool.badgeType === 'Verified'
                ? 'font-medium text-emerald-700'
                : 'text-[#8C8275]'
            }
          >
            {tool.badgeType}
          </span>
        </div>

        {/* Reason highlight badge */}
        <div className="mt-2.5">
          <div className="inline-block rounded-md bg-[#FAF4E6] border border-[#E8DCBF] px-2 py-0.5 text-[11px] font-medium text-[#7C5E10]">
            {tool.reason}
          </div>
        </div>

        {/* 2-line Description */}
        <p className="mt-2 text-xs text-[#665E55] leading-relaxed line-clamp-2">
          {tool.description}
        </p>
      </div>

      {/* Bottom stats: rating, saves, price, View button */}
      <div className="mt-4 flex items-center justify-between border-t border-[#EFEAE1] pt-3">
        <div className="flex items-center gap-2 text-xs font-mono text-[#665E55]">
          <span className="flex items-center gap-0.5 font-medium text-[#12100E]">
            ★ {tool.rating}
          </span>
          <span>•</span>
          <button
            type="button"
            title={isSaved ? 'Remove from saved' : 'Save tool'}
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(tool.id);
            }}
            className={`flex items-center gap-1 rounded-md px-1 py-0.5 transition-colors cursor-pointer ${
              isSaved
                ? 'text-rose-600 font-semibold bg-rose-50'
                : 'text-[#8C8275] hover:text-rose-600 hover:bg-[#F5F0E8]'
            }`}
          >
            <Heart className={`h-3 w-3 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}`} />
            <span>{(tool.saves + (isSaved ? 1 : 0)).toLocaleString()}</span>
          </button>
          <span>•</span>
          <span className="font-semibold text-[#12100E]">{tool.pricingText}</span>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(tool);
          }}
          className="rounded-md border border-[#DDD6C9] bg-[#F5F0E8] px-3 py-1 text-xs font-semibold text-[#12100E] shadow-2xs transition-all hover:bg-[#EAE4D9] hover:border-[#12100E]/30"
        >
          View
        </button>
      </div>
    </div>
  );
};
