import React from 'react';
import { ExternalLink, Bookmark, Star, GitCompare, Check } from 'lucide-react';
import { AITool, CATEGORIES } from '../data/toolsData';

interface ToolTableViewProps {
  tools: AITool[];
  bookmarkedIds: Set<string>;
  onToggleBookmark: (toolId: string) => void;
  comparedIds: Set<string>;
  onToggleCompare: (toolId: string) => void;
  onSelectTool: (tool: AITool) => void;
}

export const ToolTableView: React.FC<ToolTableViewProps> = ({
  tools,
  bookmarkedIds,
  onToggleBookmark,
  comparedIds,
  onToggleCompare,
  onSelectTool,
}) => {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/60 shadow-sm">
      <table className="w-full text-left text-xs">
        <thead className="border-b border-slate-800 bg-slate-900 text-slate-400">
          <tr>
            <th className="py-3 pl-4 pr-3 font-semibold">Tool</th>
            <th className="px-3 py-3 font-semibold">Category</th>
            <th className="px-3 py-3 font-semibold">Pricing Model</th>
            <th className="px-3 py-3 font-semibold">Rating</th>
            <th className="px-3 py-3 font-semibold">Platforms</th>
            <th className="px-3 py-3 font-semibold text-center">API</th>
            <th className="py-3 pr-4 pl-3 text-right font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/60 text-slate-300">
          {tools.map((tool) => {
            const isBookmarked = bookmarkedIds.has(tool.id);
            const isCompared = comparedIds.has(tool.id);
            const categoryMeta = CATEGORIES.find((c) => c.id === tool.category);

            return (
              <tr
                key={tool.id}
                onClick={() => onSelectTool(tool)}
                className="group cursor-pointer transition-colors hover:bg-slate-800/50"
              >
                {/* Tool Name & Tagline */}
                <td className="py-3 pl-4 pr-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 font-mono text-xs font-bold text-white">
                      {tool.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-white group-hover:text-indigo-300">
                          {tool.name}
                        </span>
                        {tool.badge && (
                          <span className="text-[10px] font-medium text-indigo-400">
                            {tool.badge}
                          </span>
                        )}
                      </div>
                      <div className="truncate text-[11px] text-slate-400 max-w-xs">
                        {tool.tagline}
                      </div>
                    </div>
                  </div>
                </td>

                {/* Category */}
                <td className="px-3 py-3 whitespace-nowrap text-slate-400">
                  {categoryMeta?.label || tool.category}
                </td>

                {/* Pricing */}
                <td className="px-3 py-3 whitespace-nowrap">
                  <div className="font-medium text-slate-200">{tool.pricingType}</div>
                  <div className="truncate text-[11px] text-slate-400 max-w-[160px]">
                    {tool.pricingDetails}
                  </div>
                </td>

                {/* Rating */}
                <td className="px-3 py-3 whitespace-nowrap font-mono tabular-nums">
                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <span className="font-semibold text-white">{tool.rating.toFixed(1)}</span>
                    <span className="text-[11px] text-slate-400">
                      ({tool.reviewsCount.toLocaleString()})
                    </span>
                  </div>
                </td>

                {/* Platforms */}
                <td className="px-3 py-3 whitespace-nowrap text-slate-400">
                  {tool.platforms.slice(0, 3).join(', ')}
                  {tool.platforms.length > 3 && ` +${tool.platforms.length - 3}`}
                </td>

                {/* API */}
                <td className="px-3 py-3 whitespace-nowrap text-center">
                  {tool.apiAvailable ? (
                    <span className="font-mono text-emerald-400">Yes</span>
                  ) : (
                    <span className="text-slate-600">-</span>
                  )}
                </td>

                {/* Actions */}
                <td
                  className="py-3 pr-4 pl-3 text-right whitespace-nowrap"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      onClick={() => onToggleCompare(tool.id)}
                      className={`rounded p-1.5 transition-colors cursor-pointer ${
                        isCompared
                          ? 'bg-indigo-600 text-white'
                          : 'text-slate-400 hover:bg-slate-700 hover:text-white'
                      }`}
                      title="Compare"
                    >
                      <GitCompare className="h-3.5 w-3.5" />
                    </button>

                    <button
                      onClick={() => onToggleBookmark(tool.id)}
                      className={`rounded p-1.5 transition-colors cursor-pointer ${
                        isBookmarked
                          ? 'bg-indigo-900/60 text-indigo-300'
                          : 'text-slate-400 hover:bg-slate-700 hover:text-white'
                      }`}
                      title="Bookmark"
                    >
                      <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                    </button>

                    <a
                      href={tool.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded p-1.5 text-indigo-400 hover:bg-slate-700 hover:text-indigo-300 transition-colors"
                      title="Visit Site"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
