import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Search,
  History,
  X,
  Star,
  ArrowRight,
  Sparkles,
  Tag,
  Check,
  Trash2,
  Clock,
  Layers,
  Filter,
  Zap,
  Globe,
  SlidersHorizontal,
  Code,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { ToolItem } from '../data/toolfounderData';
import { SidebarFilterState } from './discover/DiscoverSidebar';

export interface HeroSearchFilters {
  chips: string[];
  pricingModel?: 'all' | 'free' | 'paid' | 'freemium' | 'opensource';
  apiSupport?: string[];
  privacy?: string[];
}

interface HeroSearchProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit?: (query: string, filters?: Partial<SidebarFilterState>) => void;
  onSelectTool: (tool: ToolItem) => void;
  onApplyFilterTag: (tag: string) => void;
  tools: ToolItem[];
}

const DEFAULT_POPULAR_IDS = [
  'chatgpt',
  'claude-3-5-sonnet',
  'midjourney-v6',
  'cursor',
  'runway-gen3',
  'perplexity-ai',
];

const FILTER_CHIPS = [
  { id: 'Free', label: 'Free', icon: Tag, desc: 'Free or freemium plan available' },
  { id: 'Open Source', label: 'Open Source', icon: Code, desc: 'Community codebase & self-hostable' },
  { id: 'API', label: 'API', icon: Globe, desc: 'Developer API endpoints available' },
  { id: 'Commercial Use', label: 'Commercial Use', icon: Layers, desc: 'Commercial license permitted' },
  { id: 'Fast', label: 'Fast', icon: Zap, desc: 'Sub-500ms low-latency models' },
];

const DEFAULT_HISTORY = [
  'AI video editor',
  'free logo generator',
  'ChatGPT alternatives',
  'Coding assistant',
];

export const HeroSearch: React.FC<HeroSearchProps> = ({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onSelectTool,
  onApplyFilterTag,
  tools,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [selectedChips, setSelectedChips] = useState<string[]>([]);
  const [selectedKeyboardIndex, setSelectedKeyboardIndex] = useState<number>(0);
  const [isClearingHistoryConfirm, setIsClearingHistoryConfirm] = useState(false);

  // Search history state persisted in localStorage
  const [searchHistory, setSearchHistory] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('tf_search_history');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return DEFAULT_HISTORY;
  });

  // Recently clicked tools state persisted in localStorage
  const [recentToolIds, setRecentToolIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('tf_recent_tools');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return ['chatgpt', 'claude-3-5-sonnet'];
  });

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Detect OS for shortcut symbol (⌘ vs Ctrl)
  const isMac = useMemo(() => {
    if (typeof navigator !== 'undefined' && navigator.userAgent) {
      return /Mac|iPhone|iPod|iPad/i.test(navigator.userAgent);
    }
    return true;
  }, []);

  // Save history to state and localStorage
  const saveHistory = (items: string[]) => {
    setSearchHistory(items);
    try {
      localStorage.setItem('tf_search_history', JSON.stringify(items));
    } catch {
      // ignore
    }
  };

  // Record tool in recently viewed
  const recordRecentTool = (toolId: string) => {
    const next = [toolId, ...recentToolIds.filter((id) => id !== toolId)].slice(0, 6);
    setRecentToolIds(next);
    try {
      localStorage.setItem('tf_recent_tools', JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsFocused(false);
        setIsClearingHistoryConfirm(false);
        setSelectedKeyboardIndex(0);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Keyboard shortcut listener (Cmd+K / Ctrl+K and Escape)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setIsFocused(true);
      }
      if (e.key === 'Escape' && isFocused) {
        e.preventDefault();
        setIsFocused(false);
        setIsClearingHistoryConfirm(false);
        setSelectedKeyboardIndex(0);
        inputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFocused]);

  // Convert selected filter chips to Discover SidebarFilterState
  const mapChipsToSidebarFilters = useCallback(
    (chips: string[]): Partial<SidebarFilterState> => {
      const filters: Partial<SidebarFilterState> = {};
      const apiSupport: string[] = [];
      const privacy: string[] = [];

      for (const chip of chips) {
        if (chip === 'Free') {
          filters.pricingModel = 'free';
        } else if (chip === 'Open Source') {
          apiSupport.push('Open Source');
          filters.pricingModel = 'opensource';
        } else if (chip === 'API') {
          apiSupport.push('API Available');
        } else if (chip === 'Commercial Use') {
          privacy.push('Commercial Use');
        } else if (chip === 'Fast') {
          filters.minRating = Math.max(filters.minRating || 0, 4.0);
        }
      }

      if (apiSupport.length > 0) filters.apiSupport = apiSupport;
      if (privacy.length > 0) filters.privacy = privacy;

      return filters;
    },
    []
  );

  // Filter tool based on active chips
  const matchesFilterChips = useCallback((tool: ToolItem, chips: string[]): boolean => {
    if (chips.length === 0) return true;

    for (const chip of chips) {
      if (chip === 'Free') {
        if (tool.pricingType !== 'Free' && tool.pricingType !== 'Freemium') return false;
      } else if (chip === 'Open Source') {
        if (
          tool.pricingType !== 'Open Source' &&
          !tool.features.some((f) => f.toLowerCase().includes('open source'))
        ) {
          return false;
        }
      } else if (chip === 'API') {
        if (!tool.hasApi && !tool.features.some((f) => f.toLowerCase().includes('api'))) {
          return false;
        }
      } else if (chip === 'Commercial Use') {
        const descLower = tool.description.toLowerCase();
        if (descLower.includes('non-commercial') || descLower.includes('personal only')) {
          return false;
        }
      } else if (chip === 'Fast') {
        const isFast =
          tool.rating >= 4.5 ||
          tool.features.some((f) => f.toLowerCase().includes('fast') || f.toLowerCase().includes('speed'));
        if (!isFast) return false;
      }
    }
    return true;
  }, []);

  // Filter tool by text query across name, category, developer, description, features
  const matchesSearchText = useCallback((tool: ToolItem, rawQuery: string): boolean => {
    const q = rawQuery.trim().toLowerCase();
    if (!q) return true;

    return (
      tool.name.toLowerCase().includes(q) ||
      tool.category.toLowerCase().includes(q) ||
      tool.provider.toLowerCase().includes(q) ||
      tool.description.toLowerCase().includes(q) ||
      tool.reason.toLowerCase().includes(q) ||
      (tool.features && tool.features.some((f) => f.toLowerCase().includes(q))) ||
      (tool.models && tool.models.some((m) => m.toLowerCase().includes(q)))
    );
  }, []);

  // Suggestions for live query matching
  const matchingSuggestions = useMemo(() => {
    const q = searchQuery.trim();
    if (!q) {
      const list = tools.filter((t) => matchesFilterChips(t, selectedChips));
      const recents = recentToolIds
        .map((id) => list.find((t) => t.id === id))
        .filter(Boolean) as ToolItem[];

      const popular = DEFAULT_POPULAR_IDS.map((id) => list.find((t) => t.id === id)).filter(
        Boolean
      ) as ToolItem[];

      const combined: ToolItem[] = [];
      const seen = new Set<string>();

      for (const t of [...recents, ...popular, ...list]) {
        if (!seen.has(t.id)) {
          seen.add(t.id);
          combined.push(t);
        }
        if (combined.length >= 8) break;
      }
      return combined;
    }

    return tools
      .filter((t) => matchesSearchText(t, q) && matchesFilterChips(t, selectedChips))
      .slice(0, 8);
  }, [tools, searchQuery, selectedChips, recentToolIds, matchesFilterChips, matchesSearchText]);

  // Total count of tools that match the query and filter chips
  const totalMatchCount = useMemo(() => {
    return tools.filter(
      (t) => matchesSearchText(t, searchQuery) && matchesFilterChips(t, selectedChips)
    ).length;
  }, [tools, searchQuery, selectedChips, matchesSearchText, matchesFilterChips]);

  // Execute search submission
  const handleExecuteSearch = (customQuery?: string) => {
    const query = (customQuery !== undefined ? customQuery : searchQuery).trim();

    if (query) {
      const filtered = searchHistory.filter((h) => h.toLowerCase() !== query.toLowerCase());
      const updated = [query, ...filtered].slice(0, 10);
      saveHistory(updated);
    }

    onSearchChange(query);
    setIsFocused(false);
    setSelectedKeyboardIndex(0);

    const filterObj = mapChipsToSidebarFilters(selectedChips);
    if (onSearchSubmit) {
      onSearchSubmit(query, filterObj);
    }
  };

  // Keyboard navigation handler inside input
  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isFocused) setIsFocused(true);

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (matchingSuggestions.length === 0) return;
      setSelectedKeyboardIndex((prev) =>
        prev < matchingSuggestions.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (matchingSuggestions.length === 0) return;
      setSelectedKeyboardIndex((prev) =>
        prev > 0 ? prev - 1 : matchingSuggestions.length - 1
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (
        selectedKeyboardIndex >= 0 &&
        selectedKeyboardIndex < matchingSuggestions.length
      ) {
        const chosen = matchingSuggestions[selectedKeyboardIndex];
        recordRecentTool(chosen.id);
        onSelectTool(chosen);
        setIsFocused(false);
        setSelectedKeyboardIndex(0);
      } else {
        handleExecuteSearch();
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setIsFocused(false);
      setSelectedKeyboardIndex(0);
      inputRef.current?.blur();
    }
  };

  // Toggle filter chip selection
  const handleToggleChip = (chipId: string) => {
    setSelectedChips((prev) => {
      const exists = prev.includes(chipId);
      const next = exists ? prev.filter((id) => id !== chipId) : [...prev, chipId];
      return next;
    });
    setSelectedKeyboardIndex(0);
  };

  // Clear single history item
  const handleRemoveHistoryItem = (e: React.MouseEvent, item: string) => {
    e.stopPropagation();
    const updated = searchHistory.filter((h) => h !== item);
    saveHistory(updated);
  };

  // Clear all history items
  const handleConfirmClearHistory = (e: React.MouseEvent) => {
    e.stopPropagation();
    saveHistory([]);
    setIsClearingHistoryConfirm(false);
  };

  // Select tool row click
  const handleSelectToolRow = (tool: ToolItem) => {
    recordRecentTool(tool.id);
    onSelectTool(tool);
    setIsFocused(false);
    setSelectedKeyboardIndex(0);
  };

  return (
    <section className="relative px-4 pt-10 pb-12 sm:px-6 lg:px-8 text-center">
      <div className="mx-auto max-w-4xl">
        {/* Main Fraunces Headline */}
        <h1 className="font-serif font-serif-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#12100E] dark:text-white leading-[1.12]">
          Discover AI tools{' '}
          <span className="relative inline-block">
            <span className="relative z-10">that actually ship.</span>
            <span className="absolute inset-x-0 bottom-1.5 h-3 bg-[#FDE047]/65 dark:bg-indigo-500/40 -rotate-1 rounded-sm z-0"></span>
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-[#665E55] dark:text-slate-300 leading-relaxed">
          We test, rank and track top AI tools with verified pricing, features, benchmarks and change history. No fluff, just what founders use.
        </p>

        {/* ================= SEARCH BAR CONTAINER (Inline Dropdown) ================= */}
        <div ref={containerRef} className="relative mx-auto mt-8 max-w-3xl">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleExecuteSearch();
            }}
            className={`relative flex h-14 sm:h-15 w-full items-center rounded-full border bg-white dark:bg-slate-900 px-3 sm:px-4 shadow-md transition-all duration-200 ${
              isFocused
                ? 'border-[#12100E] dark:border-indigo-500 ring-2 ring-[#12100E]/10 dark:ring-indigo-500/20 shadow-lg'
                : 'border-[#DDD6C9] dark:border-slate-800 hover:border-[#12100E]/40 dark:hover:border-slate-700'
            }`}
          >
            {/* Search Icon */}
            <div className="flex items-center pl-1 sm:pl-2 text-[#8C8275] dark:text-slate-400 shrink-0">
              <Search className="h-5 w-5" />
            </div>

            {/* Main Input Field */}
            <input
              ref={inputRef}
              type="text"
              placeholder="Search by tool name, category, developer, feature (e.g. 'Cursor', 'Claude', 'video')..."
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setSelectedKeyboardIndex(0);
                if (!isFocused) setIsFocused(true);
              }}
              onFocus={() => setIsFocused(true)}
              onKeyDown={handleInputKeyDown}
              className="h-full flex-1 bg-transparent px-3 text-xs sm:text-sm font-medium text-[#12100E] dark:text-white placeholder-[#8C8275] dark:placeholder-slate-500 focus:outline-hidden"
              aria-label="Search AI Tools"
              aria-expanded={isFocused}
              aria-autocomplete="list"
            />

            {/* Clear Query (X) Button */}
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  onSearchChange('');
                  inputRef.current?.focus();
                  setSelectedKeyboardIndex(0);
                }}
                className="mr-2 rounded-full p-1 text-[#8C8275] hover:bg-[#F5F0E8] dark:hover:bg-slate-800 hover:text-[#12100E] dark:hover:text-white transition cursor-pointer"
                title="Clear search text"
              >
                <X className="h-4 w-4" />
              </button>
            )}

            {/* Keyboard Shortcut Indicator & Search Button */}
            <div className="flex items-center gap-2 shrink-0">
              <span className="hidden sm:inline-flex items-center rounded-lg border border-[#DDD6C9] dark:border-slate-800 bg-[#FAF6F0] dark:bg-slate-800 px-2 py-1 text-[10px] font-mono font-semibold text-[#665E55] dark:text-slate-400">
                {isMac ? '⌘K' : 'Ctrl+K'}
              </span>

              <button
                type="submit"
                className="flex items-center gap-1.5 rounded-full bg-[#12100E] dark:bg-indigo-600 px-4 sm:px-5 py-2 text-xs font-bold text-white transition-all hover:bg-black dark:hover:bg-indigo-500 focus:outline-hidden shadow-xs cursor-pointer active:scale-95"
              >
                <span>Search</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </form>

          {/* ================= INLINE DROPDOWN PANEL ================= */}
          {isFocused && (
            <div
              className="absolute left-0 right-0 top-full z-50 mt-2.5 rounded-2xl border border-[#DDD6C9] dark:border-slate-800 bg-[#FAF6F0] dark:bg-[#0B0F17] p-4 sm:p-5 text-left shadow-2xl backdrop-blur-md transition-all animate-in fade-in slide-in-from-top-1 duration-150 max-h-[80vh] overflow-y-auto"
              role="listbox"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-start">
                {/* ================= LEFT COLUMN: SUGGESTIONS & RECENT (col-span-7) ================= */}
                <div className="md:col-span-7 flex flex-col justify-between h-full">
                  <div>
                    {/* Header: Title + Result Count / Action */}
                    <div className="flex items-center justify-between pb-2.5 mb-2 border-b border-[#EAE4D9] dark:border-slate-800">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C8275] dark:text-slate-400">
                          {searchQuery.trim()
                            ? `Suggestions (${matchingSuggestions.length})`
                            : 'Recent & Popular'}
                        </span>
                        {selectedChips.length > 0 && (
                          <span className="rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20 px-2 py-0.2 text-[10px] font-bold">
                            {selectedChips.join(', ')}
                          </span>
                        )}
                      </div>

                      {searchQuery.trim() && (
                        <button
                          type="button"
                          onClick={() => handleExecuteSearch()}
                          className="flex items-center gap-1 text-[11px] font-bold text-[#12100E] dark:text-indigo-400 hover:underline cursor-pointer"
                        >
                          <span>View all {totalMatchCount} tools</span>
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      )}
                    </div>

                    {/* Suggestions List */}
                    <div ref={listRef} className="space-y-1.5">
                      {matchingSuggestions.length === 0 ? (
                        <div className="py-8 px-4 text-center rounded-xl border border-dashed border-[#DDD6C9] dark:border-slate-800 bg-white/50 dark:bg-slate-900/40">
                          <AlertCircle className="h-7 w-7 text-[#8C8275] dark:text-slate-500 mx-auto" />
                          <p className="mt-2 text-xs font-bold text-[#12100E] dark:text-white">
                            No tools match &quot;{searchQuery}&quot;
                            {selectedChips.length > 0 && ` with ${selectedChips.join(', ')}`}
                          </p>
                          <p className="text-[11px] text-[#665E55] dark:text-slate-400 mt-1 max-w-sm mx-auto">
                            Try broadening your keywords, removing filter chips, or search the entire database.
                          </p>
                          <div className="mt-3.5 flex items-center justify-center gap-2">
                            {selectedChips.length > 0 && (
                              <button
                                type="button"
                                onClick={() => setSelectedChips([])}
                                className="rounded-lg border border-[#DDD6C9] dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-[#12100E] dark:text-white hover:bg-[#F5F0E8] dark:hover:bg-slate-700 cursor-pointer"
                              >
                                Clear filter chips
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => handleExecuteSearch()}
                              className="rounded-lg bg-[#12100E] dark:bg-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-black dark:hover:bg-indigo-500 cursor-pointer"
                            >
                              Search all tools
                            </button>
                          </div>
                        </div>
                      ) : (
                        matchingSuggestions.map((tool, idx) => {
                          const isHighlighted = idx === selectedKeyboardIndex;
                          return (
                            <div
                              key={tool.id}
                              onClick={() => handleSelectToolRow(tool)}
                              onMouseEnter={() => setSelectedKeyboardIndex(idx)}
                              className={`group flex items-center justify-between gap-3 p-2.5 rounded-xl border transition-all cursor-pointer ${
                                isHighlighted
                                  ? 'bg-[#EFEAE1] dark:bg-slate-800 border-[#12100E]/20 dark:border-indigo-500/40 shadow-xs ring-1 ring-[#12100E]/10 dark:ring-indigo-500/30'
                                  : 'bg-white dark:bg-slate-900/70 border-transparent hover:bg-[#EFEAE1]/70 dark:hover:bg-slate-800/80 hover:border-[#DDD6C9] dark:hover:border-slate-800'
                              }`}
                              role="option"
                              aria-selected={isHighlighted}
                            >
                              {/* Left: Tool Avatar & Title */}
                              <div className="flex items-center gap-3 min-w-0">
                                <div
                                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold text-white shadow-2xs"
                                  style={{ backgroundColor: tool.color }}
                                >
                                  {tool.initials}
                                </div>
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    <span className="text-xs font-bold text-[#12100E] dark:text-white group-hover:text-black dark:group-hover:text-indigo-300 transition truncate">
                                      {tool.name}
                                    </span>
                                    <span className="rounded-md bg-[#FAF6F0] dark:bg-slate-800 border border-[#DDD6C9] dark:border-slate-700 px-1.5 py-0.2 text-[9px] font-semibold text-[#665E55] dark:text-slate-400">
                                      {tool.category}
                                    </span>
                                  </div>
                                  <div className="text-[11px] text-[#665E55] dark:text-slate-400 truncate mt-0.5">
                                    by {tool.provider} • {tool.description}
                                  </div>
                                </div>
                              </div>

                              {/* Right: Pricing & Rating */}
                              <div className="flex items-center gap-2.5 shrink-0 text-right">
                                <span className="hidden sm:inline-block font-mono text-[10px] font-semibold text-[#8C8275] dark:text-slate-400 bg-[#FAF6F0] dark:bg-slate-800 px-2 py-0.5 rounded-md border border-[#DDD6C9]/80 dark:border-slate-800">
                                  {tool.pricingText}
                                </span>
                                <div className="flex items-center gap-0.5 text-xs font-bold text-[#12100E] dark:text-white">
                                  <span>{tool.rating.toFixed(1)}</span>
                                  <Star className="h-3 w-3 fill-amber-400 text-amber-500" />
                                </div>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>

                  {/* Footer hint for keyboard navigation */}
                  <div className="mt-3 pt-2.5 border-t border-[#EAE4D9] dark:border-slate-800 flex items-center justify-between text-[10px] text-[#8C8275] dark:text-slate-500">
                    <span className="flex items-center gap-1">
                      <span className="px-1 py-0.5 rounded bg-white dark:bg-slate-800 border border-[#DDD6C9] dark:border-slate-700 font-mono">
                        ↑↓
                      </span>
                      <span>Navigate</span>
                      <span className="ml-1.5 px-1 py-0.5 rounded bg-white dark:bg-slate-800 border border-[#DDD6C9] dark:border-slate-700 font-mono">
                        ↵
                      </span>
                      <span>Select</span>
                    </span>
                    <span>Click tool for full technical spec</span>
                  </div>
                </div>

                {/* ================= RIGHT COLUMN: FILTERS & SEARCH HISTORY (col-span-5) ================= */}
                <div className="md:col-span-5 border-t md:border-t-0 md:border-l border-[#DDD6C9] dark:border-slate-800 pt-4 md:pt-0 md:pl-5 flex flex-col justify-between h-full space-y-5">
                  {/* TOP: FILTER CHIPS SECTION */}
                  <div>
                    <div className="flex items-center justify-between mb-2.5">
                      <h3 className="text-[11px] font-bold tracking-wider text-[#8C8275] dark:text-slate-400 uppercase flex items-center gap-1.5">
                        <Filter className="h-3.5 w-3.5 text-[#8C8275] dark:text-slate-400" />
                        <span>Filter By</span>
                      </h3>
                      {selectedChips.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setSelectedChips([])}
                          className="text-[10px] font-bold text-[#8C8275] hover:text-[#12100E] dark:hover:text-white underline cursor-pointer"
                        >
                          Reset filters
                        </button>
                      )}
                    </div>

                    {/* Compact Filter Chips Grid (Multi-select) */}
                    <div className="flex flex-wrap gap-1.5">
                      {FILTER_CHIPS.map((chip) => {
                        const isSelected = selectedChips.includes(chip.id);
                        const Icon = chip.icon;
                        return (
                          <button
                            key={chip.id}
                            type="button"
                            onClick={() => handleToggleChip(chip.id)}
                            className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                              isSelected
                                ? 'bg-[#12100E] dark:bg-indigo-600 text-white border-[#12100E] dark:border-indigo-600 shadow-xs'
                                : 'bg-white dark:bg-slate-900 text-[#12100E] dark:text-slate-300 border-[#DDD6C9] dark:border-slate-800 hover:border-[#12100E]/40 hover:bg-[#F5F0E8] dark:hover:bg-slate-800'
                            }`}
                            title={chip.desc}
                          >
                            <Icon
                              className={`h-3 w-3 ${
                                isSelected
                                  ? 'text-amber-400 dark:text-white'
                                  : 'text-[#8C8275] dark:text-slate-400 group-hover:text-[#12100E] dark:group-hover:text-white'
                              }`}
                            />
                            <span>{chip.label}</span>
                            {isSelected && <Check className="h-3 w-3 text-amber-300 ml-0.5" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* BOTTOM: SEARCH HISTORY SECTION */}
                  <div className="border-t border-[#EAE4D9] dark:border-slate-800 pt-4">
                    <div className="flex items-center justify-between mb-2.5">
                      <h3 className="text-[11px] font-bold tracking-wider text-[#8C8275] dark:text-slate-400 uppercase flex items-center gap-1.5">
                        <History className="h-3.5 w-3.5 text-[#8C8275] dark:text-slate-400" />
                        <span>Recent Searches</span>
                      </h3>

                      {searchHistory.length > 0 && !isClearingHistoryConfirm && (
                        <button
                          type="button"
                          onClick={() => setIsClearingHistoryConfirm(true)}
                          className="text-[10px] text-[#8C8275] dark:text-slate-400 hover:text-rose-600 underline decoration-dotted cursor-pointer transition"
                        >
                          Clear all
                        </button>
                      )}

                      {/* Confirmation dialog for clearing history */}
                      {isClearingHistoryConfirm && (
                        <div className="flex items-center gap-1 text-[10px]">
                          <span className="text-[#8C8275] dark:text-slate-400">Clear all?</span>
                          <button
                            type="button"
                            onClick={handleConfirmClearHistory}
                            className="font-bold text-rose-600 hover:underline px-1 cursor-pointer"
                          >
                            Yes
                          </button>
                          <span className="text-[#8C8275]">•</span>
                          <button
                            type="button"
                            onClick={() => setIsClearingHistoryConfirm(false)}
                            className="text-[#665E55] dark:text-slate-400 hover:underline px-1 cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Recent Search Items List */}
                    <div className="space-y-1">
                      {searchHistory.length === 0 ? (
                        <div className="rounded-xl border border-dashed border-[#DDD6C9] dark:border-slate-800 p-3 text-center text-xs text-[#8C8275] dark:text-slate-500">
                          <span>No recent searches</span>
                        </div>
                      ) : (
                        searchHistory.slice(0, 5).map((item) => (
                          <div
                            key={item}
                            onClick={() => handleExecuteSearch(item)}
                            className="group flex cursor-pointer items-center justify-between rounded-xl px-2.5 py-1.5 text-xs text-[#12100E] dark:text-slate-200 transition-all hover:bg-white dark:hover:bg-slate-900 border border-transparent hover:border-[#DDD6C9] dark:hover:border-slate-800"
                            title={`Search for "${item}"`}
                          >
                            <div className="flex items-center gap-2 truncate min-w-0">
                              <Clock className="h-3 w-3 text-[#8C8275] dark:text-slate-400 shrink-0" />
                              <span className="truncate group-hover:text-black dark:group-hover:text-white font-medium">
                                {item}
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={(e) => handleRemoveHistoryItem(e, item)}
                              className="p-1 rounded-md text-[#8C8275] hover:text-rose-600 hover:bg-[#F5F0E8] dark:hover:bg-slate-800 transition cursor-pointer"
                              title={`Remove "${item}" from history`}
                              aria-label={`Remove ${item} from search history`}
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
