import React, { useState } from 'react';
import {
  X,
  ExternalLink,
  Bookmark,
  GitCompare,
  Star,
  Check,
  AlertCircle,
  Share2,
  Copy,
  CheckCircle2,
  Laptop,
} from 'lucide-react';
import { AITool, CATEGORIES } from '../data/toolsData';

interface ToolDetailModalProps {
  tool: AITool | null;
  onClose: () => void;
  isBookmarked: boolean;
  onToggleBookmark: (toolId: string) => void;
  isCompared: boolean;
  onToggleCompare: (toolId: string) => void;
  onSelectAlternative: (altName: string) => void;
}

export const ToolDetailModal: React.FC<ToolDetailModalProps> = ({
  tool,
  onClose,
  isBookmarked,
  onToggleBookmark,
  isCompared,
  onToggleCompare,
  onSelectAlternative,
}) => {
  const [copied, setCopied] = useState(false);

  if (!tool) return null;

  const categoryMeta = CATEGORIES.find((c) => c.id === tool.category);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`${window.location.origin}/#${tool.id}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl">
        {/* Header bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-800 bg-slate-900/95 px-6 py-4 backdrop-blur">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span>{categoryMeta?.label || tool.category}</span>
            <span aria-hidden="true">·</span>
            <span>{tool.subcategory}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyLink}
              className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs text-slate-300 transition-colors hover:bg-slate-700 hover:text-white cursor-pointer"
              title="Copy share link"
            >
              {copied ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" />
                  <span>Share</span>
                </>
              )}
            </button>

            <button
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Content body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Top Title Lockup */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-gradient-to-br from-slate-800 to-slate-900 font-mono text-xl font-bold text-white shadow-md">
                {tool.name.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="flex items-center gap-2.5">
                  <h2 className="text-2xl font-bold text-white">{tool.name}</h2>
                  {tool.badge && (
                    <span className="text-xs font-semibold text-indigo-400">
                      {tool.badge}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-slate-300">{tool.tagline}</p>
              </div>
            </div>

            {/* Top Primary Actions */}
            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href={tool.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-indigo-500"
              >
                <span>Visit Official Site</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <button
                onClick={() => onToggleBookmark(tool.id)}
                className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  isBookmarked
                    ? 'border-indigo-500/60 bg-indigo-950/60 text-indigo-300'
                    : 'border-slate-700 bg-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                <span>{isBookmarked ? 'In My Stack' : 'Save to Stack'}</span>
              </button>

              <button
                onClick={() => onToggleCompare(tool.id)}
                className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  isCompared
                    ? 'border-indigo-500/60 bg-indigo-950/60 text-indigo-300'
                    : 'border-slate-700 bg-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                <GitCompare className="h-3.5 w-3.5" />
                <span>{isCompared ? 'Compared' : 'Compare'}</span>
              </button>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 rounded-xl border border-slate-800 bg-slate-950/60 p-4">
            <div>
              <div className="text-[11px] text-slate-400">Pricing Model</div>
              <div className="mt-0.5 text-sm font-semibold text-white">{tool.pricingType}</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">User Rating</div>
              <div className="mt-0.5 flex items-center gap-1 text-sm font-semibold text-white">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                <span>{tool.rating.toFixed(1)}</span>
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  ({tool.reviewsCount.toLocaleString()})
                </span>
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">Developer API</div>
              <div className="mt-0.5 text-sm font-semibold text-white">
                {tool.apiAvailable ? 'Available' : 'No public API'}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">Platforms</div>
              <div className="mt-0.5 text-sm font-semibold text-white truncate">
                {tool.platforms.join(', ')}
              </div>
            </div>
          </div>

          {/* Detailed Description */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Overview & Architecture
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {tool.description}
            </p>
          </div>

          {/* Pricing Details */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Pricing & Free Tier Specs
            </h4>
            <p className="mt-1 text-sm font-medium text-slate-200">
              {tool.pricingDetails}
            </p>
          </div>

          {/* Key Features */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Key Capabilities
            </h4>
            <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {tool.keyFeatures.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pros & Cons */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-4">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
                <Check className="h-4 w-4" />
                <span>Core Strengths</span>
              </div>
              <ul className="mt-2.5 space-y-2 text-xs text-slate-300">
                {tool.pros.map((pro, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold">+</span>
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-4">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400">
                <AlertCircle className="h-4 w-4" />
                <span>Trade-offs & Limits</span>
              </div>
              <ul className="mt-2.5 space-y-2 text-xs text-slate-300">
                {tool.cons.map((con, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-500 font-bold">-</span>
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Best For */}
          <div className="rounded-xl border border-indigo-500/20 bg-indigo-950/20 p-4">
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-400">
              Target Workflow & Ideal User
            </div>
            <p className="mt-1 text-sm font-medium text-slate-200">
              {tool.bestFor}
            </p>
          </div>

          {/* Similar / Alternative Tools */}
          {tool.alternatives.length > 0 && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Top Alternatives
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {tool.alternatives.map((alt) => (
                  <button
                    key={alt}
                    onClick={() => onSelectAlternative(alt)}
                    className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs text-slate-300 transition-colors hover:border-indigo-500 hover:text-white cursor-pointer"
                  >
                    {alt} →
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
