import React from 'react';
import { Search, Sparkles, X, ArrowRight } from 'lucide-react';

interface HeroProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenMatchmaker: () => void;
  totalTools: number;
  totalCategories: number;
}

export const Hero: React.FC<HeroProps> = ({
  searchQuery,
  onSearchChange,
  onOpenMatchmaker,
  totalTools,
  totalCategories,
}) => {
  const quickSearches = ['Cursor', 'Video', 'FLUX', 'Open Source', 'Free', 'ElevenLabs', 'Research'];

  return (
    <section className="relative overflow-hidden border-b border-slate-800/80 bg-slate-950 px-4 pt-12 pb-16 sm:px-6 lg:px-8">
      {/* Subtle background ambient mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(99,102,241,0.15),rgba(255,255,255,0))]"
      />

      <div className="mx-auto max-w-4xl text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl [text-wrap:balance]">
          Find the exact AI tool for your workflow
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-400 sm:text-lg [text-wrap:balance]">
          Explore a curated directory of verified AI software, filter by pricing and platforms, or let our AI Stack Architect build your end-to-end pipeline.
        </p>

        {/* Search input container */}
        <div className="mx-auto mt-8 max-w-2xl">
          <div className="relative flex items-center">
            <Search className="pointer-events-none absolute left-4 h-5 w-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by tool name, use case, model, or task (e.g. 'podcast video', 'code editor')..."
              className="w-full rounded-xl border border-slate-700/80 bg-slate-900/90 py-3.5 pr-24 pl-12 text-sm text-white placeholder-slate-500 shadow-lg shadow-black/40 transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
            />
            {searchQuery ? (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 rounded-md p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
                title="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            ) : (
              <span className="pointer-events-none absolute right-4 hidden rounded border border-slate-700 bg-slate-800/80 px-2 py-0.5 font-mono text-[11px] text-slate-400 sm:inline-block">
                ⌘K
              </span>
            )}
          </div>

          {/* Quick filter chips & AI matchmaker callout */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-400">
            <span className="text-slate-500">Popular searches:</span>
            {quickSearches.map((tag) => (
              <button
                key={tag}
                onClick={() => onSearchChange(tag)}
                className="rounded-md bg-slate-900 px-2.5 py-1 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Matchmaker CTA banner */}
          <div className="mt-6 flex flex-col items-center justify-between gap-3 rounded-xl border border-indigo-500/20 bg-indigo-950/30 p-4 text-left sm:flex-row">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-600/20 text-indigo-400">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-semibold text-white">Not sure what you need?</div>
                <div className="text-xs text-slate-400">
                  Describe what you are trying to build and get a custom multi-tool stack recommendation.
                </div>
              </div>
            </div>
            <button
              onClick={onOpenMatchmaker}
              className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-indigo-500 whitespace-nowrap cursor-pointer shrink-0"
            >
              <span>Launch AI Matchmaker</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 4-column KPI strip */}
      <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-4 border-t border-slate-800/80 pt-8 sm:grid-cols-4">
        <div className="text-center">
          <div className="font-mono text-2xl font-bold text-white tabular-nums sm:text-3xl">
            {totalTools}+
          </div>
          <div className="mt-1 text-xs text-slate-400">Curated AI Tools</div>
        </div>
        <div className="text-center">
          <div className="font-mono text-2xl font-bold text-white tabular-nums sm:text-3xl">
            {totalCategories}
          </div>
          <div className="mt-1 text-xs text-slate-400">Core Tech Categories</div>
        </div>
        <div className="text-center">
          <div className="font-mono text-2xl font-bold text-white tabular-nums sm:text-3xl">
            100%
          </div>
          <div className="mt-1 text-xs text-slate-400">Verified Pricing Specs</div>
        </div>
        <div className="text-center">
          <div className="font-mono text-2xl font-bold text-indigo-400 tabular-nums sm:text-3xl">
            Gemini 3.8
          </div>
          <div className="mt-1 text-xs text-slate-400">Stack Architecture Engine</div>
        </div>
      </div>
    </section>
  );
};
