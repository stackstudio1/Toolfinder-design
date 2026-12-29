import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { ChevronDown, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  ToolItem,
  CategoryType,
  SubFilterType,
  TrendingPeriod,
  ALL_CATEGORIES,
} from '../data/toolfounderData';
import { ToolCard } from './ToolCard';

interface TrendingSectionProps {
  tools: ToolItem[];
  onSelectTool: (tool: ToolItem) => void;
  savedToolIds: Set<string>;
  onToggleSave: (id: string) => void;
  comparedToolIds: Set<string>;
  onToggleCompare: (id: string) => void;
  onToast: (msg: string) => void;
  selectedCategory: CategoryType;
  onSelectCategory: (cat: CategoryType) => void;
}

const PERIOD_OPTIONS: TrendingPeriod[] = ['Week', 'Month', 'Year'];
const SUB_FILTERS: SubFilterType[] = ['All', 'Gainers', 'Most Saved', 'Editor Picks'];

export const TrendingSection: React.FC<TrendingSectionProps> = ({
  tools,
  onSelectTool,
  savedToolIds,
  onToggleSave,
  comparedToolIds,
  onToggleCompare,
  onToast,
  selectedCategory,
  onSelectCategory,
}) => {
  const [period, setPeriod] = useState<TrendingPeriod>(() => {
    return (localStorage.getItem('tf_trending_period') as TrendingPeriod) || 'Week';
  });
  const [isPeriodMenuOpen, setIsPeriodMenuOpen] = useState(false);
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const [activeSubFilter, setActiveSubFilter] = useState<SubFilterType>('All');

  // Six category factors with persistence and LIFO / sliding queue history
  const [categoryFactors, setCategoryFactors] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('tf_trending_category_factors');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === 6) {
          return parsed;
        }
      }
    } catch (e) {}
    return ['Coding', 'Writing', 'Image', 'Video', 'Research', 'Audio'];
  });

  const [dropdownSearchText, setDropdownSearchText] = useState('');
  const dropdownInputRef = useRef<HTMLInputElement>(null);

  const periodRef = useRef<HTMLDivElement>(null);
  const categoryMenuRef = useRef<HTMLDivElement>(null);
  const pillTrackRef = useRef<HTMLDivElement>(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  // Check scroll position for arrow buttons
  const checkScroll = useCallback(() => {
    if (pillTrackRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = pillTrackRef.current;
      setCanScrollLeft(scrollLeft > 4);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 4);
    }
  }, []);

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, [checkScroll]);

  const handleScroll = (direction: 'left' | 'right') => {
    if (pillTrackRef.current) {
      const distance = 240;
      pillTrackRef.current.scrollBy({
        left: direction === 'left' ? -distance : distance,
        behavior: 'smooth',
      });
      setTimeout(checkScroll, 250);
    }
  };

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (periodRef.current && !periodRef.current.contains(e.target as Node)) {
        setIsPeriodMenuOpen(false);
      }
      if (categoryMenuRef.current && !categoryMenuRef.current.contains(e.target as Node)) {
        setIsCategoryDropdownOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsPeriodMenuOpen(false);
        setIsCategoryDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handlePeriodChange = (newPeriod: TrendingPeriod) => {
    setPeriod(newPeriod);
    localStorage.setItem('tf_trending_period', newPeriod);
    setIsPeriodMenuOpen(false);
    onToast(`Trending period set to ${newPeriod}`);
  };

  // Handle selecting or adding category from dropdown with LIFO history update
  const handleSelectCategoryFactor = (cat: CategoryType) => {
    onSelectCategory(cat);
    localStorage.setItem('tf_trending_category', cat);
    setIsCategoryDropdownOpen(false);
    setDropdownSearchText('');

    if (cat !== 'All') {
      let newFactors = [...categoryFactors];
      const existingIdx = newFactors.findIndex(
        (f) => f.toLowerCase() === cat.toLowerCase()
      );
      if (existingIdx !== -1) {
        // Move to newest position (end) if already exists
        const matched = newFactors.splice(existingIdx, 1)[0];
        newFactors.push(matched);
      } else {
        // Remove oldest (index 0) and add new at end
        if (newFactors.length >= 6) {
          newFactors.shift();
        }
        newFactors.push(cat);
      }
      setCategoryFactors(newFactors);
      localStorage.setItem('tf_trending_category_factors', JSON.stringify(newFactors));
    }
    onToast(`Filtered: ${cat}`);
  };

  const handleDropdownInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const text = dropdownSearchText.trim();
      if (text) {
        const matchedCat =
          ALL_CATEGORIES.find((c) => c.toLowerCase() === text.toLowerCase()) ||
          (text as CategoryType);
        handleSelectCategoryFactor(matchedCat);
      }
    }
  };

  const filteredDropdownCategories = useMemo(() => {
    const q = dropdownSearchText.trim().toLowerCase();
    if (!q) return ALL_CATEGORIES;
    return ALL_CATEGORIES.filter((c) => c.toLowerCase().includes(q));
  }, [dropdownSearchText]);

  // Filter and sort the tools
  const filteredAndSortedTools = React.useMemo(() => {
    let list = [...tools];

    // Category filter
    if (selectedCategory !== 'All') {
      list = list.filter((t) => t.category === selectedCategory);
    }

    // Sub filter
    if (activeSubFilter === 'Gainers') {
      list = list.filter((t) => t.isGainer || (t.tag && t.tag.startsWith('+')));
    } else if (activeSubFilter === 'Editor Picks') {
      list = list.filter((t) => t.editorPick);
    } else if (activeSubFilter === 'Most Saved') {
      list.sort((a, b) => b.saves - a.saves);
    }

    // Period sorting if not Most Saved override
    if (activeSubFilter !== 'Most Saved') {
      if (period === 'Week') {
        list.sort((a, b) => a.rank - b.rank);
      } else if (period === 'Month') {
        list.sort((a, b) => b.saves - a.saves);
      } else if (period === 'Year') {
        list.sort((a, b) => b.rating - a.rating || b.saves - a.saves);
      }
    }

    return list;
  }, [tools, selectedCategory, activeSubFilter, period]);

  return (
    <section className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header Row: Title with Period Dropdown + Subtitle & Filter Pills */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-serif font-serif-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#12100E]">
                Trending
              </h2>

              {/* Period Dropdown Button */}
              <div ref={periodRef} className="relative inline-block">
                <button
                  type="button"
                  onClick={() => setIsPeriodMenuOpen(!isPeriodMenuOpen)}
                  className="flex items-center gap-1 font-serif font-serif-heading text-2xl sm:text-3xl font-bold text-[#12100E] underline decoration-[#DDD6C9] decoration-2 underline-offset-4 hover:decoration-[#12100E] focus:outline-hidden cursor-pointer"
                >
                  <span>{period}</span>
                  <ChevronDown className="h-5 w-5 text-[#8C8275]" />
                </button>

                {isPeriodMenuOpen && (
                  <div className="absolute left-0 top-full z-40 mt-1.5 w-36 rounded-xl border border-[#DDD6C9] bg-white py-1.5 shadow-xl">
                    {PERIOD_OPTIONS.map((p) => (
                      <button
                        key={p}
                        onClick={() => handlePeriodChange(p)}
                        className="flex w-full items-center justify-between px-3.5 py-1.5 text-xs font-medium text-[#12100E] hover:bg-[#F5F0E8] cursor-pointer"
                      >
                        <span>{p}</span>
                        {period === p && <Check className="h-3.5 w-3.5 text-emerald-600" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Sub-filters on the right */}
          <div className="flex flex-wrap items-center gap-1.5 self-start sm:self-auto">
            {SUB_FILTERS.map((filter) => {
              const isActive = activeSubFilter === filter;
              return (
                <button
                  key={filter}
                  onClick={() => {
                    setActiveSubFilter(filter);
                    onToast(`View: ${filter}`);
                  }}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#12100E] text-[#F5F0E8] shadow-xs'
                      : 'text-[#665E55] hover:bg-[#EAE4D9] hover:text-[#12100E]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Pills Navigation Row with standalone Pop-up/Pull-down button & smooth scrolling track */}
        <div className="mt-6 border-b border-[#EAE4D9] pb-3">
          <div className="flex items-center gap-2 relative">
            {/* Standalone All ▾ Dropdown / Pull-down Menu Button (OUTSIDE the scroll container so it's NEVER clipped) */}
            <div ref={categoryMenuRef} className="relative shrink-0">
              <button
                type="button"
                onClick={() => setIsCategoryDropdownOpen(!isCategoryDropdownOpen)}
                className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer shadow-xs ${
                  selectedCategory === 'All'
                    ? 'bg-[#12100E] text-[#F5F0E8] ring-1 ring-[#12100E]'
                    : 'border border-[#DDD6C9] bg-white text-[#12100E] hover:bg-[#F5F0E8]'
                }`}
                aria-expanded={isCategoryDropdownOpen}
                aria-label="Filter category dropdown"
              >
                <span>{selectedCategory === 'All' ? 'All' : selectedCategory}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    isCategoryDropdownOpen ? 'rotate-180 text-emerald-600' : 'opacity-70'
                  }`}
                />
              </button>

              {/* Pop-up / Pull-down Category Selector with Typing Area */}
              {isCategoryDropdownOpen && (
                <div className="absolute left-0 top-full z-50 mt-2 w-56 rounded-2xl border border-[#DDD6C9] bg-white p-2 shadow-2xl animate-in fade-in slide-in-from-top-1">
                  {/* Typing Area replacing "SELECT CATEGORY" */}
                  <div className="mb-2 px-1 pt-1">
                    <input
                      ref={dropdownInputRef}
                      type="text"
                      placeholder="Type category & Enter..."
                      value={dropdownSearchText}
                      onChange={(e) => setDropdownSearchText(e.target.value)}
                      onKeyDown={handleDropdownInputKeyDown}
                      className="w-full rounded-xl border border-[#DDD6C9] bg-[#FAF6F0] px-3 py-1.5 text-xs font-semibold text-[#12100E] placeholder-[#8C8275] focus:outline-hidden focus:ring-1 focus:ring-[#12100E]"
                      autoFocus
                    />
                  </div>

                  <div className="max-h-60 overflow-y-auto space-y-0.5">
                    {filteredDropdownCategories.length === 0 ? (
                      <div className="px-3 py-2 text-xs text-[#8C8275]">
                        Press Enter to add &quot;{dropdownSearchText}&quot;
                      </div>
                    ) : (
                      filteredDropdownCategories.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => handleSelectCategoryFactor(cat)}
                          className={`flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                            selectedCategory === cat
                              ? 'bg-[#F5F0E8] font-bold text-[#12100E]'
                              : 'text-[#665E55] hover:bg-[#F5F0E8] hover:text-[#12100E]'
                          }`}
                        >
                          <span>{cat === 'All' ? 'All' : cat}</span>
                          {selectedCategory === cat && (
                            <Check className="h-3.5 w-3.5 text-emerald-600 stroke-[2.5]" />
                          )}
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Subtle vertical separator */}
            <div className="h-5 w-px bg-[#DDD6C9] shrink-0" />

            {/* Left Scroll Arrow Button */}
            {canScrollLeft && (
              <button
                type="button"
                onClick={() => handleScroll('left')}
                className="shrink-0 flex h-7 w-7 items-center justify-center rounded-full border border-[#DDD6C9] bg-white text-[#665E55] hover:bg-[#F5F0E8] hover:text-[#12100E] shadow-xs transition cursor-pointer"
                aria-label="Scroll left"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
            )}

            {/* Scrollable Category Pills Track with All + 6 Permanent Factors */}
            <div
              ref={pillTrackRef}
              onScroll={checkScroll}
              onWheel={(e) => {
                if (e.deltaY !== 0 && pillTrackRef.current) {
                  pillTrackRef.current.scrollBy({ left: e.deltaY, behavior: 'auto' });
                  checkScroll();
                }
              }}
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-smooth py-0.5"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {/* Quick 'All' pill (fixed at the beginning) */}
              <button
                type="button"
                onClick={() => handleSelectCategoryFactor('All')}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                  selectedCategory === 'All'
                    ? 'bg-[#12100E] text-[#F5F0E8] shadow-xs'
                    : 'text-[#665E55] hover:bg-[#EAE4D9] hover:text-[#12100E]'
                }`}
              >
                All
              </button>

              {/* 6 Category Factors (LIFO / Sliding Queue) */}
              {categoryFactors.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleSelectCategoryFactor(cat as CategoryType)}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#12100E] text-[#F5F0E8] shadow-xs font-semibold'
                        : 'text-[#665E55] hover:bg-[#EAE4D9] hover:text-[#12100E]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Right Scroll Arrow Button */}
            {canScrollRight && (
              <button
                type="button"
                onClick={() => handleScroll('right')}
                className="shrink-0 flex h-7 w-7 items-center justify-center rounded-full border border-[#DDD6C9] bg-white text-[#665E55] hover:bg-[#F5F0E8] hover:text-[#12100E] shadow-xs transition cursor-pointer"
                aria-label="Scroll right"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* 3-Column Tool Cards Grid */}
        <div className="mt-6">
          {filteredAndSortedTools.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#DDD6C9] p-12 text-center">
              <p className="text-sm font-medium text-[#12100E]">
                No tools found matching your current filter.
              </p>
              <button
                onClick={() => {
                  onSelectCategory('All');
                  setActiveSubFilter('All');
                }}
                className="mt-3 rounded-full bg-[#12100E] px-4 py-1.5 text-xs font-medium text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredAndSortedTools.map((tool) => (
                <ToolCard
                  key={tool.id}
                  tool={tool}
                  onSelect={onSelectTool}
                  isSaved={savedToolIds.has(tool.id)}
                  onToggleSave={onToggleSave}
                  isCompared={comparedToolIds.has(tool.id)}
                  onToggleCompare={onToggleCompare}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
