import React from 'react';
import { LayoutGrid, List, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { CATEGORIES, ToolCategory, PricingType } from '../data/toolsData';

interface FilterBarProps {
  selectedCategory: ToolCategory | 'all';
  onSelectCategory: (cat: ToolCategory | 'all') => void;
  selectedPricing: PricingType | 'all';
  onSelectPricing: (pricing: PricingType | 'all') => void;
  selectedPlatform: string | 'all';
  onSelectPlatform: (platform: string | 'all') => void;
  sortBy: 'popular' | 'rating' | 'reviews' | 'name';
  onSelectSort: (sort: 'popular' | 'rating' | 'reviews' | 'name') => void;
  onlyApi: boolean;
  onToggleOnlyApi: () => void;
  viewMode: 'grid' | 'table';
  onChangeViewMode: (mode: 'grid' | 'table') => void;
  filteredCount: number;
  totalCount: number;
  onResetFilters: () => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  selectedCategory,
  onSelectCategory,
  selectedPricing,
  onSelectPricing,
  selectedPlatform,
  onSelectPlatform,
  sortBy,
  onSelectSort,
  onlyApi,
  onToggleOnlyApi,
  viewMode,
  onChangeViewMode,
  filteredCount,
  totalCount,
  onResetFilters,
}) => {
  const platforms = ['All', 'Web', 'Mac', 'Windows', 'Linux', 'iOS', 'Android', 'API', 'CLI'];
  const pricingOptions: (PricingType | 'all')[] = ['all', 'Free', 'Freemium', 'Paid', 'Open Source'];

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedPricing !== 'all' ||
    selectedPlatform !== 'all' ||
    onlyApi ||
    sortBy !== 'popular';

  return (
    <div id="categories" className="space-y-4">
      {/* Category segmented filter bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => onSelectCategory('all')}
          className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800'
          }`}
        >
          All Categories ({totalCount})
        </button>

        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Secondary filter controls bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-slate-800/80 py-3 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 text-slate-400">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span className="font-medium">Filter:</span>
          </div>

          {/* Pricing selector */}
          <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900/90 p-0.5">
            {pricingOptions.map((opt) => (
              <button
                key={opt}
                onClick={() => onSelectPricing(opt)}
                className={`px-2.5 py-1 font-medium rounded-md transition-colors cursor-pointer capitalize ${
                  selectedPricing === opt
                    ? 'bg-slate-800 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          {/* Platform selector */}
          <select
            value={selectedPlatform}
            onChange={(e) => onSelectPlatform(e.target.value)}
            className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 text-slate-300 focus:border-indigo-500 focus:outline-none cursor-pointer"
          >
            <option value="all">Platform: All</option>
            {platforms.slice(1).map((p) => (
              <option key={p} value={p}>
                Platform: {p}
              </option>
            ))}
          </select>

          {/* API toggle */}
          <button
            onClick={onToggleOnlyApi}
            className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-medium transition-colors cursor-pointer ${
              onlyApi
                ? 'border-indigo-500/50 bg-indigo-950/60 text-indigo-300'
                : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>Developer API</span>
          </button>

          {hasActiveFilters && (
            <button
              onClick={onResetFilters}
              className="flex items-center gap-1 rounded-md px-2 py-1 text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
              title="Reset all filters"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset</span>
            </button>
          )}
        </div>

        {/* Right side: Sort & View Toggle */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-slate-400">
            <span>Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) =>
                onSelectSort(e.target.value as 'popular' | 'rating' | 'reviews' | 'name')
              }
              className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 text-slate-300 focus:border-indigo-500 focus:outline-none cursor-pointer"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="reviews">Most Reviewed</option>
              <option value="name">Name (A-Z)</option>
            </select>
          </div>

          {/* View Mode Switcher */}
          <div className="flex items-center rounded-lg border border-slate-800 bg-slate-900 p-0.5">
            <button
              onClick={() => onChangeViewMode('grid')}
              className={`rounded p-1 transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Grid Card View"
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              onClick={() => onChangeViewMode('table')}
              className={`rounded p-1 transition-colors cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Dense Table View"
            >
              <List className="h-4 w-4" />
            </button>
          </div>

          {/* Count */}
          <div className="font-mono text-xs text-slate-400 tabular-nums">
            Showing <span className="font-semibold text-white">{filteredCount}</span> of {totalCount}
          </div>
        </div>
      </div>
    </div>
  );
};
