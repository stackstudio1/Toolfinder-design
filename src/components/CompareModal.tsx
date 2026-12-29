import React from 'react';
import { X, ExternalLink, Star, Check, GitCompare, Bookmark } from 'lucide-react';
import { AITool } from '../data/toolsData';

interface CompareModalProps {
  tools: AITool[];
  onClose: () => void;
  onRemoveTool: (id: string) => void;
  bookmarkedIds: Set<string>;
  onToggleBookmark: (id: string) => void;
  onSelectTool: (tool: AITool) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  tools,
  onClose,
  onRemoveTool,
  bookmarkedIds,
  onToggleBookmark,
  onSelectTool,
}) => {
  if (tools.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative z-10 w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl">
        {/* Header bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-800 bg-slate-900/95 px-6 py-4 backdrop-blur">
          <div className="flex items-center gap-2">
            <GitCompare className="h-4 w-4 text-indigo-400" />
            <h2 className="text-base font-bold text-white">
              AI Tools Comparison Matrix ({tools.length})
            </h2>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Comparison Matrix Table */}
        <div className="overflow-x-auto p-6">
          <table className="w-full min-w-[640px] text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800">
                <th className="w-36 py-4 text-slate-400 font-medium">Attribute</th>
                {tools.map((tool) => (
                  <th key={tool.id} className="py-4 px-3 align-top min-w-[200px]">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 font-mono text-xs font-bold text-white">
                          {tool.name.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-bold text-white text-sm">{tool.name}</div>
                          <div className="text-[11px] text-slate-400 truncate max-w-[140px]">
                            {tool.subcategory}
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => onRemoveTool(tool.id)}
                        className="rounded p-1 text-slate-500 hover:bg-slate-800 hover:text-white"
                        title="Remove"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center gap-2">
                      <a
                        href={tool.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex flex-1 items-center justify-center gap-1 rounded bg-indigo-600 py-1.5 text-[11px] font-semibold text-white hover:bg-indigo-500"
                      >
                        <span>Visit</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                      <button
                        onClick={() => onToggleBookmark(tool.id)}
                        className={`rounded border p-1.5 transition-colors cursor-pointer ${
                          bookmarkedIds.has(tool.id)
                            ? 'border-indigo-500 bg-indigo-950/60 text-indigo-300'
                            : 'border-slate-700 bg-slate-800 text-slate-400 hover:text-white'
                        }`}
                        title="Save in Stack"
                      >
                        <Bookmark
                          className={`h-3 w-3 ${bookmarkedIds.has(tool.id) ? 'fill-current' : ''}`}
                        />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-800/60">
              {/* Pricing Type */}
              <tr>
                <td className="py-3 font-semibold text-slate-400">Pricing Model</td>
                {tools.map((tool) => (
                  <td key={tool.id} className="py-3 px-3">
                    <span className="font-bold text-white">{tool.pricingType}</span>
                  </td>
                ))}
              </tr>

              {/* Pricing Details */}
              <tr>
                <td className="py-3 font-semibold text-slate-400">Pricing Details</td>
                {tools.map((tool) => (
                  <td key={tool.id} className="py-3 px-3 text-slate-300">
                    {tool.pricingDetails}
                  </td>
                ))}
              </tr>

              {/* Rating */}
              <tr>
                <td className="py-3 font-semibold text-slate-400">Rating & Reviews</td>
                {tools.map((tool) => (
                  <td key={tool.id} className="py-3 px-3 font-mono tabular-nums">
                    <div className="flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      <span className="font-bold text-white">{tool.rating.toFixed(1)}</span>
                      <span className="text-slate-400">
                        ({tool.reviewsCount.toLocaleString()})
                      </span>
                    </div>
                  </td>
                ))}
              </tr>

              {/* API Available */}
              <tr>
                <td className="py-3 font-semibold text-slate-400">Developer API</td>
                {tools.map((tool) => (
                  <td key={tool.id} className="py-3 px-3">
                    {tool.apiAvailable ? (
                      <span className="text-emerald-400 font-semibold">Yes, Official API</span>
                    ) : (
                      <span className="text-slate-500">No public API</span>
                    )}
                  </td>
                ))}
              </tr>

              {/* Supported Platforms */}
              <tr>
                <td className="py-3 font-semibold text-slate-400">Platforms</td>
                {tools.map((tool) => (
                  <td key={tool.id} className="py-3 px-3 text-slate-300">
                    {tool.platforms.join(', ')}
                  </td>
                ))}
              </tr>

              {/* Best For */}
              <tr>
                <td className="py-3 font-semibold text-slate-400">Target Audience</td>
                {tools.map((tool) => (
                  <td key={tool.id} className="py-3 px-3 text-slate-300">
                    {tool.bestFor}
                  </td>
                ))}
              </tr>

              {/* Key Features */}
              <tr>
                <td className="py-3 font-semibold text-slate-400">Key Features</td>
                {tools.map((tool) => (
                  <td key={tool.id} className="py-3 px-3 align-top">
                    <ul className="space-y-1.5 text-slate-300">
                      {tool.keyFeatures.map((f, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <Check className="h-3 w-3 mt-0.5 text-emerald-400 shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>

              {/* Pros */}
              <tr>
                <td className="py-3 font-semibold text-slate-400">Core Pros</td>
                {tools.map((tool) => (
                  <td key={tool.id} className="py-3 px-3 align-top">
                    <ul className="space-y-1 text-slate-300">
                      {tool.pros.map((p, i) => (
                        <li key={i} className="flex items-start gap-1 text-[11px]">
                          <span className="text-emerald-400 font-bold">+</span>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
