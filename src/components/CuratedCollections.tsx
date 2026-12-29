import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  SlidersHorizontal,
  ChevronDown,
  X,
  Search,
  Plus,
  Check,
  FolderOpen,
  Sparkles,
  ArrowRight,
  RotateCcw,
  Heart,
  ExternalLink,
  Layers,
  Share2,
  Bookmark,
} from 'lucide-react';
import { CuratedCollection, ToolItem } from '../data/toolfounderData';

interface CuratedCollectionsProps {
  collections: CuratedCollection[];
  tools: ToolItem[];
  onOpenCreateModal: () => void;
  onSelectCollection?: (col: CuratedCollection) => void;
  onSelectTool?: (tool: ToolItem) => void;
  savedToolIds?: Set<string>;
  onToggleSaveTool?: (toolId: string) => void;
  onSaveAllTools?: (toolIds: string[], collectionTitle: string) => void;
  onToast?: (msg: string) => void;
}

export const CuratedCollections: React.FC<CuratedCollectionsProps> = ({
  collections,
  tools,
  onOpenCreateModal,
  onSelectCollection,
  onSelectTool,
  savedToolIds = new Set(),
  onToggleSaveTool,
  onSaveAllTools,
  onToast,
}) => {
  // 1. Filter Panel State
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterPanelRef = useRef<HTMLDivElement>(null);

  // 2. Collection Details Modal State (opens in Home section only)
  const [detailModalCollection, setDetailModalCollection] = useState<CuratedCollection | null>(null);

  // 3. Liked Collections State (Heart like button)
  const [likedCollectionIds, setLikedCollectionIds] = useState<Set<string>>(() => {
    try {
      const stored = localStorage.getItem('tf_liked_collections');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) return new Set(parsed);
      }
    } catch {
      // ignore
    }
    return new Set<string>();
  });

  // Persist liked collection IDs to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('tf_liked_collections', JSON.stringify(Array.from(likedCollectionIds)));
    } catch {
      // ignore
    }
  }, [likedCollectionIds]);

  // Toggle Like handler
  const handleToggleLikeCollection = (colId: string, colTitle: string) => {
    const next = new Set(likedCollectionIds);
    const wasLiked = next.has(colId);
    if (wasLiked) {
      next.delete(colId);
      onToast?.(`Removed like from "${colTitle}"`);
    } else {
      next.add(colId);
      onToast?.(`Liked "${colTitle}"! ♡`);
    }
    setLikedCollectionIds(next);
  };

  // 4. Applied selections (IDs of collections to show on Home, max 6, default to all 6)
  const [appliedCollectionIds, setAppliedCollectionIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('tf_home_selected_collections');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const valid = parsed.filter((id) => collections.some((c) => c.id === id));
          if (valid.length > 0) return valid.slice(0, 6);
        }
      }
    } catch {
      // ignore
    }
    return collections.map((c) => c.id).slice(0, 6);
  });

  // 5. Draft selection state (only active when filter is open)
  const [draftSelectedIds, setDraftSelectedIds] = useState<string[]>(appliedCollectionIds);

  // 6. Search query inside filter panel
  const [filterSearch, setFilterSearch] = useState('');

  // Sync draft state whenever filter panel opens
  useEffect(() => {
    if (isFilterOpen) {
      setDraftSelectedIds(appliedCollectionIds);
      setFilterSearch('');
    }
  }, [isFilterOpen, appliedCollectionIds]);

  // Persist applied collections to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('tf_home_selected_collections', JSON.stringify(appliedCollectionIds));
    } catch {
      // ignore
    }
  }, [appliedCollectionIds]);

  // Close filter panel or detail modal on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (detailModalCollection) {
          setDetailModalCollection(null);
        } else if (isFilterOpen) {
          setIsFilterOpen(false);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFilterOpen, detailModalCollection]);

  // Filter the 6 fixed collections for the filter panel search
  const filteredOptions = useMemo(() => {
    if (!filterSearch.trim()) return collections;
    const q = filterSearch.toLowerCase().trim();
    return collections.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
    );
  }, [collections, filterSearch]);

  // Visible collections on Home based on applied IDs
  const visibleCollections = useMemo(() => {
    const appliedSet = new Set(appliedCollectionIds);
    return collections.filter((c) => appliedSet.has(c.id));
  }, [collections, appliedCollectionIds]);

  // Toggle selection in draft state with strict maximum 6 rule
  const handleToggleDraft = (id: string) => {
    setDraftSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      } else {
        if (prev.length >= 6) {
          return prev;
        }
        return [...prev, id];
      }
    });
  };

  // Reset draft to all 6 collections
  const handleResetDraft = () => {
    setDraftSelectedIds(collections.map((c) => c.id).slice(0, 6));
  };

  // Apply filters
  const handleApplyFilters = () => {
    const toApply = draftSelectedIds.length > 0 ? draftSelectedIds : collections.map((c) => c.id);
    setAppliedCollectionIds(toApply);
    setIsFilterOpen(false);
  };

  // Cancel / Close filter panel
  const handleCancelFilter = () => {
    setDraftSelectedIds(appliedCollectionIds);
    setIsFilterOpen(false);
  };

  // Open Collection Details Modal in Home
  const handleOpenCollectionDetails = (col: CuratedCollection) => {
    setDetailModalCollection(col);
    if (onSelectCollection) {
      onSelectCollection(col);
    }
  };

  // Save all tools from the active modal collection
  const handleSaveModalStack = () => {
    if (!detailModalCollection) return;
    if (onSaveAllTools) {
      onSaveAllTools(detailModalCollection.toolIds, detailModalCollection.title);
    } else {
      detailModalCollection.toolIds.forEach((id) => {
        if (!savedToolIds.has(id)) {
          onToggleSaveTool?.(id);
        }
      });
      onToast?.(`Saved all tools from "${detailModalCollection.title}" to Workspace!`);
    }
  };

  // Share collection details to clipboard
  const handleShareCollection = (col: CuratedCollection) => {
    const colTools = col.toolIds
      .map((id) => tools.find((t) => t.id === id))
      .filter(Boolean) as ToolItem[];

    const text = `🚀 Curated Collection: ${col.title}\n${col.description}\nEstimated Cost: ${col.monthlyCost}\n\nTools:\n${colTools
      .map((t) => `• ${t.name} (${t.category}) - ${t.pricingText}`)
      .join('\n')}\n\nDiscovered on ToolFinder`;

    navigator.clipboard?.writeText(text);
    onToast?.(`Copied "${col.title}" stack to clipboard!`);
  };

  return (
    <section className="relative px-4 py-14 sm:px-6 lg:px-8 border-t border-[#DDD6C9] bg-[#FEFCF8] text-[#12100E]">
      <div className="relative mx-auto max-w-7xl">
        {/* ================= HEADER SECTION ================= */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
          <div>
            <h2 className="font-serif font-serif-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#12100E]">
              Curated Collections
            </h2>
          </div>

          {/* Collections Filter Button */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all cursor-pointer shadow-xs border ${
                isFilterOpen
                  ? 'bg-[#12100E] text-white border-[#12100E] shadow-sm'
                  : 'bg-white hover:bg-[#F5F0E8] text-[#12100E] border-[#DDD6C9] hover:border-[#12100E]'
              }`}
              aria-expanded={isFilterOpen}
              aria-label="Filter collections"
            >
              <SlidersHorizontal className={`h-3.5 w-3.5 ${isFilterOpen ? 'text-amber-400' : 'text-[#665E55]'}`} />
              <span>Collections</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  isFilterOpen
                    ? 'bg-white/20 text-white'
                    : 'bg-[#F5F0E8] border border-[#DDD6C9] text-[#12100E]'
                }`}
              >
                {appliedCollectionIds.length} of 6
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  isFilterOpen ? 'rotate-180 text-white' : 'text-[#8C8275]'
                }`}
              />
            </button>
          </div>
        </div>

        {/* ================= MAIN CONTENT: GRID + FILTER PANEL ================= */}
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* LEFT: COLLECTION CARDS GRID */}
          <div
            className={`flex-1 w-full transition-all duration-300 ${
              isFilterOpen
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-5'
                : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'
            }`}
          >
            {visibleCollections.length === 0 ? (
              <div className="col-span-full rounded-2xl border border-dashed border-[#DDD6C9] bg-[#F5F0E8]/50 p-12 text-center">
                <FolderOpen className="mx-auto h-8 w-8 text-[#8C8275] mb-2" />
                <h3 className="font-serif text-base font-bold text-[#12100E]">No collections selected</h3>
                <p className="mt-1 text-xs text-[#665E55]">
                  Select at least one collection from the filter panel to display on Home.
                </p>
                <button
                  type="button"
                  onClick={handleResetDraft}
                  className="mt-4 rounded-xl bg-[#12100E] px-4 py-2 text-xs font-bold text-white hover:bg-black transition cursor-pointer"
                >
                  Show All 6 Collections
                </button>
              </div>
            ) : (
              visibleCollections.map((col) => {
                const isLiked = likedCollectionIds.has(col.id);

                // Find tool objects for avatars
                const colTools = col.toolIds
                  .map((id) => tools.find((t) => t.id === id))
                  .filter(Boolean) as ToolItem[];

                // Unique tool categories
                const categories = Array.from(new Set(colTools.map((t) => t.category)));
                const primaryCategory = categories[0] || 'AI Stack';

                return (
                  <div
                    key={col.id}
                    onClick={() => handleOpenCollectionDetails(col)}
                    className="group relative flex flex-col justify-between rounded-2xl border border-[#DDD6C9] bg-white hover:border-[#12100E] hover:shadow-lg p-5 transition-all duration-200 cursor-pointer"
                  >
                    <div>
                      {/* Top Bar: Tool Avatars Cluster + Category / Count Badge */}
                      <div className="flex items-center justify-between gap-2">
                        {/* Avatar Cluster */}
                        <div className="flex items-center">
                          {colTools.slice(0, 5).map((tool, idx) => (
                            <div
                              key={tool.id}
                              title={tool.name}
                              className={`flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full text-[10px] font-black text-white shadow-xs ring-2 ring-white transition-transform group-hover:scale-105 ${
                                idx > 0 ? '-ml-2.5' : ''
                              }`}
                              style={{
                                backgroundColor: tool.color || '#3B82F6',
                                zIndex: 10 - idx,
                              }}
                            >
                              {tool.initials}
                            </div>
                          ))}
                          {colTools.length > 5 && (
                            <div
                              className="-ml-2.5 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-[#EAE4D9] text-[10px] font-bold text-[#665E55] ring-2 ring-white"
                              style={{ zIndex: 4 }}
                            >
                              +{colTools.length - 5}
                            </div>
                          )}
                        </div>

                        {/* Category & Tools Badge */}
                        <div className="flex items-center gap-1.5">
                          <span className="rounded-full bg-[#F5F0E8] border border-[#DDD6C9] px-2.5 py-0.5 text-[10px] font-semibold text-[#665E55]">
                            {primaryCategory}
                          </span>
                          <span className="rounded-full bg-[#FAF7F2] border border-[#DDD6C9] px-2 py-0.5 text-[10px] font-mono text-[#8C8275]">
                            {col.toolIds.length} tools
                          </span>
                        </div>
                      </div>

                      {/* Collection Title */}
                      <h3 className="mt-4 font-serif font-serif-heading text-base sm:text-lg font-bold text-[#12100E] group-hover:text-amber-900 transition-colors flex items-center justify-between">
                        <span>{col.title}</span>
                        <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity text-[#8C8275]" />
                      </h3>

                      {/* Description */}
                      <p className="mt-1.5 text-xs text-[#665E55] line-clamp-2 leading-relaxed">
                        {col.description}
                      </p>

                      {/* Mini Tool Chips */}
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {colTools.slice(0, 3).map((t) => (
                          <span
                            key={t.id}
                            className="inline-flex items-center gap-1 rounded-md bg-[#F5F0E8] border border-[#DDD6C9] px-2 py-0.5 text-[10px] text-[#665E55]"
                          >
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{ backgroundColor: t.color || '#3B82F6' }}
                            />
                            {t.name}
                          </span>
                        ))}
                        {colTools.length > 3 && (
                          <span className="rounded-md bg-[#FAF7F2] border border-[#EAE4D9] px-1.5 py-0.5 text-[10px] text-[#8C8275]">
                            +{colTools.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Card Footer: Monthly Cost + Working Heart Like Button */}
                    <div className="mt-5 flex items-center justify-between border-t border-[#EAE4D9] pt-3.5 text-xs">
                      <div className="flex items-baseline gap-1">
                        <span className="text-[10px] uppercase font-bold text-[#8C8275]">
                          Est.
                        </span>
                        <span className="font-mono text-xs sm:text-sm font-bold text-[#12100E]">
                          {col.monthlyCost}
                        </span>
                      </div>

                      {/* Working Heart Like Button */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleLikeCollection(col.id, col.title);
                        }}
                        className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-mono transition-all cursor-pointer ${
                          isLiked
                            ? 'bg-rose-50 border border-rose-200 text-rose-600 font-semibold shadow-2xs'
                            : 'bg-[#F5F0E8] border border-[#DDD6C9] text-[#665E55] hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200'
                        }`}
                        title={isLiked ? 'Unlike collection' : 'Like collection'}
                        aria-label={isLiked ? 'Unlike collection' : 'Like collection'}
                      >
                        <Heart
                          className={`h-3.5 w-3.5 transition-transform active:scale-125 ${
                            isLiked ? 'fill-rose-500 text-rose-500' : 'text-[#8C8275]'
                          }`}
                        />
                        <span>{(col.saves + (isLiked ? 1 : 0)).toLocaleString()}</span>
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* RIGHT: FILTER PANEL (Desktop Side Panel / Tablet & Mobile Drawer) */}
          {isFilterOpen && (
            <div
              ref={filterPanelRef}
              className="w-full lg:w-80 xl:w-88 shrink-0 rounded-2xl border border-[#DDD6C9] bg-white p-5 shadow-xl transition-all duration-200 animate-in fade-in slide-in-from-right-4"
            >
              {/* Filter Panel Header */}
              <div className="flex items-start justify-between border-b border-[#EAE4D9] pb-3.5">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif font-serif-heading text-sm font-bold text-[#12100E]">
                      Filter Collections
                    </h3>
                    <span className="rounded-full bg-[#F5F0E8] border border-[#DDD6C9] px-2 py-0.5 text-[10px] font-bold text-[#12100E]">
                      {draftSelectedIds.length} of 6 selected
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#665E55]">
                    Select up to 6 collections to show on Home
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCancelFilter}
                  className="rounded-lg p-1 text-[#8C8275] hover:bg-[#F5F0E8] hover:text-[#12100E] transition cursor-pointer"
                  aria-label="Close filter panel"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Search Collections Input */}
              <div className="relative mt-3.5">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-[#8C8275]" />
                <input
                  type="text"
                  placeholder="Search collections..."
                  value={filterSearch}
                  onChange={(e) => setFilterSearch(e.target.value)}
                  className="w-full rounded-xl border border-[#DDD6C9] bg-[#FEFCF8] pl-9 pr-3 py-2 text-xs text-[#12100E] placeholder-[#8C8275] focus:border-[#12100E] focus:outline-hidden"
                />
                {filterSearch && (
                  <button
                    type="button"
                    onClick={() => setFilterSearch('')}
                    className="absolute right-2.5 top-2.5 text-[#8C8275] hover:text-[#12100E] cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Collection Options List */}
              <div className="mt-3.5 max-h-72 overflow-y-auto space-y-1.5 pr-1 divide-y divide-[#EAE4D9]/60">
                {filteredOptions.length === 0 ? (
                  <div className="py-6 text-center text-xs text-[#8C8275]">
                    No collections match &quot;{filterSearch}&quot;
                  </div>
                ) : (
                  filteredOptions.map((col) => {
                    const isSelected = draftSelectedIds.includes(col.id);
                    const isMaxReached = draftSelectedIds.length >= 6 && !isSelected;

                    const colTools = col.toolIds
                      .map((id) => tools.find((t) => t.id === id))
                      .filter(Boolean) as ToolItem[];

                    return (
                      <div
                        key={col.id}
                        onClick={() => {
                          if (!isMaxReached) {
                            handleToggleDraft(col.id);
                          }
                        }}
                        className={`group flex items-center justify-between p-2.5 rounded-xl transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#F5F0E8] border border-[#DDD6C9]'
                            : isMaxReached
                            ? 'opacity-40 cursor-not-allowed border border-transparent'
                            : 'hover:bg-[#FAF7F2] border border-transparent'
                        }`}
                        title={isMaxReached ? 'Maximum 6 collections selected' : undefined}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {/* Accessible Checkbox */}
                          <div
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition ${
                              isSelected
                                ? 'border-[#12100E] bg-[#12100E] text-white'
                                : 'border-[#DDD6C9] bg-white group-hover:border-[#8C8275]'
                            }`}
                          >
                            {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                          </div>

                          {/* Mini Tool Avatars */}
                          <div className="flex items-center -space-x-1.5 shrink-0">
                            {colTools.slice(0, 3).map((t, idx) => (
                              <div
                                key={t.id}
                                className="flex h-5 w-5 items-center justify-center rounded-full text-[8px] font-bold text-white ring-1 ring-white"
                                style={{ backgroundColor: t.color || '#3B82F6', zIndex: 5 - idx }}
                              >
                                {t.initials}
                              </div>
                            ))}
                          </div>

                          {/* Title & Metadata */}
                          <div className="min-w-0">
                            <span className="text-xs font-bold text-[#12100E] block truncate">
                              {col.title}
                            </span>
                            <span className="text-[10px] text-[#665E55] block truncate">
                              {col.toolIds.length} tools • {col.monthlyCost}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Action Buttons: Reset & Apply */}
              <div className="mt-4 pt-3.5 border-t border-[#EAE4D9] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handleResetDraft}
                  className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold text-[#665E55] hover:text-[#12100E] hover:bg-[#F5F0E8] transition cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCancelFilter}
                    className="rounded-xl px-3 py-1.5 text-xs font-medium text-[#665E55] hover:text-[#12100E] transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleApplyFilters}
                    className="rounded-xl bg-[#12100E] hover:bg-black px-4 py-1.5 text-xs font-bold text-white shadow-xs transition cursor-pointer"
                  >
                    Apply Filters
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ================= BOTTOM ACTION: CREATE COLLECTION BUTTON ================= */}
        <div className="mt-10 flex items-center justify-between border-t border-[#EAE4D9] pt-6">
          <button
            type="button"
            onClick={onOpenCreateModal}
            className="flex items-center gap-2 rounded-xl border border-[#DDD6C9] bg-white hover:bg-[#F5F0E8] px-4 py-2.5 text-xs font-semibold text-[#12100E] shadow-xs transition hover:border-[#12100E] cursor-pointer"
          >
            <Plus className="h-4 w-4 text-[#D97706]" />
            <span>Create collection</span>
          </button>
        </div>
      </div>

      {/* ================= COLLECTION DETAILS MODAL (STAYS IN HOME SECTION ONLY) ================= */}
      {detailModalCollection && (() => {
        const isLiked = likedCollectionIds.has(detailModalCollection.id);
        const colTools = detailModalCollection.toolIds
          .map((id) => tools.find((t) => t.id === id))
          .filter(Boolean) as ToolItem[];

        const categories = Array.from(new Set(colTools.map((t) => t.category)));
        const primaryCategory = categories[0] || 'AI Stack';

        const allToolsSaved = colTools.every((t) => savedToolIds.has(t.id));

        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
            <div className="w-full max-w-2xl rounded-2xl border border-[#DDD6C9] bg-white shadow-2xl flex flex-col max-h-[90vh] overflow-hidden text-[#12100E]">
              {/* Modal Header */}
              <div className="flex items-start justify-between border-b border-[#EAE4D9] p-5 bg-[#FAF7F2]">
                <div className="flex items-start gap-3 min-w-0 pr-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F5F0E8] border border-[#DDD6C9] text-[#12100E] shadow-2xs mt-0.5">
                    <Layers className="h-5 w-5 text-[#D97706]" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="rounded-full bg-[#F5F0E8] border border-[#DDD6C9] px-2.5 py-0.5 text-[10px] font-semibold text-[#665E55]">
                        {primaryCategory}
                      </span>
                      <span className="rounded-full bg-[#FAF7F2] border border-[#DDD6C9] px-2 py-0.5 text-[10px] font-mono text-[#8C8275]">
                        {colTools.length} tools
                      </span>
                      <span className="font-mono text-xs font-bold text-[#12100E]">
                        {detailModalCollection.monthlyCost}
                      </span>
                    </div>
                    <h3 className="font-serif font-serif-heading text-lg sm:text-xl font-bold text-[#12100E]">
                      {detailModalCollection.title}
                    </h3>
                    <p className="text-xs text-[#665E55] mt-1 leading-relaxed">
                      {detailModalCollection.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {/* Heart like button in modal header */}
                  <button
                    type="button"
                    onClick={() => handleToggleLikeCollection(detailModalCollection.id, detailModalCollection.title)}
                    className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-mono transition-all cursor-pointer ${
                      isLiked
                        ? 'bg-rose-50 border border-rose-200 text-rose-600 font-semibold shadow-2xs'
                        : 'bg-white border border-[#DDD6C9] text-[#665E55] hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200'
                    }`}
                    title={isLiked ? 'Unlike collection' : 'Like collection'}
                  >
                    <Heart
                      className={`h-3.5 w-3.5 transition-transform active:scale-125 ${
                        isLiked ? 'fill-rose-500 text-rose-500' : 'text-[#8C8275]'
                      }`}
                    />
                    <span>{(detailModalCollection.saves + (isLiked ? 1 : 0)).toLocaleString()}</span>
                  </button>

                  {/* Share button */}
                  <button
                    type="button"
                    onClick={() => handleShareCollection(detailModalCollection)}
                    className="rounded-lg p-2 text-[#8C8275] hover:bg-[#EAE4D9] hover:text-[#12100E] transition cursor-pointer"
                    title="Copy stack summary"
                  >
                    <Share2 className="h-4 w-4" />
                  </button>

                  {/* Close button */}
                  <button
                    type="button"
                    onClick={() => setDetailModalCollection(null)}
                    className="rounded-lg p-2 text-[#8C8275] hover:bg-[#EAE4D9] hover:text-[#12100E] transition cursor-pointer"
                    aria-label="Close modal"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Tools List in this Collection */}
              <div className="flex-1 overflow-y-auto p-5 space-y-3">
                <div className="flex items-center justify-between text-xs text-[#665E55] pb-1 border-b border-[#EAE4D9]">
                  <span className="font-semibold text-[#12100E]">Tools in this stack ({colTools.length})</span>
                  <span>Click tool for full specs</span>
                </div>

                {colTools.map((tool) => {
                  const isToolSaved = savedToolIds.has(tool.id);

                  return (
                    <div
                      key={tool.id}
                      className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl border border-[#DDD6C9] bg-[#FEFCF8] hover:border-[#12100E] hover:bg-white transition-all shadow-2xs"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        {/* Tool Avatar */}
                        <div
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white shadow-xs mt-0.5"
                          style={{ backgroundColor: tool.color || '#3B82F6' }}
                        >
                          {tool.initials}
                        </div>

                        {/* Tool Details */}
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-bold text-[#12100E]">
                              {tool.name}
                            </span>
                            <span className="rounded-full bg-[#F5F0E8] border border-[#DDD6C9] px-2 py-0.2 text-[9px] font-semibold text-[#665E55]">
                              {tool.category}
                            </span>
                            <span className="text-[10px] text-[#8C8275]">
                              by {tool.provider}
                            </span>
                            <span className="text-[10px] font-medium text-emerald-700">
                              ★ {tool.rating}
                            </span>
                          </div>

                          <p className="text-xs text-[#665E55] mt-1 line-clamp-2">
                            {tool.reason || tool.description}
                          </p>
                        </div>
                      </div>

                      {/* Right Action Controls for each tool */}
                      <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                        <span className="font-mono text-xs font-bold text-[#12100E] mr-1">
                          {tool.pricingText}
                        </span>

                        {/* Quick View Button (opens Drawer) */}
                        <button
                          type="button"
                          onClick={() => onSelectTool?.(tool)}
                          className="rounded-lg border border-[#DDD6C9] bg-[#F5F0E8] hover:bg-[#EAE4D9] px-2.5 py-1 text-xs font-semibold text-[#12100E] transition cursor-pointer"
                        >
                          Specs
                        </button>

                        {/* Save Tool Heart Button */}
                        <button
                          type="button"
                          onClick={() => {
                            onToggleSaveTool?.(tool.id);
                            onToast?.(isToolSaved ? `Removed ${tool.name}` : `Saved ${tool.name}`);
                          }}
                          className={`rounded-lg p-1.5 transition-all cursor-pointer ${
                            isToolSaved
                              ? 'text-rose-600 bg-rose-50'
                              : 'text-[#8C8275] hover:bg-[#EAE4D9] hover:text-rose-500'
                          }`}
                          title={isToolSaved ? 'Saved to workspace' : 'Save tool'}
                        >
                          <Heart
                            className={`h-4 w-4 ${isToolSaved ? 'fill-rose-500 text-rose-500' : ''}`}
                          />
                        </button>

                        {/* External Link */}
                        <a
                          href={tool.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-lg p-1.5 text-[#8C8275] hover:bg-[#EAE4D9] hover:text-[#12100E] transition"
                          title="Visit official website"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-between border-t border-[#EAE4D9] p-4 bg-[#FAF7F2]">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-mono font-bold text-[#12100E]">
                    {colTools.length} tools
                  </span>
                  <span className="text-[#DDD6C9]">•</span>
                  <span className="font-mono font-bold text-[#12100E]">
                    {detailModalCollection.monthlyCost}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setDetailModalCollection(null)}
                    className="rounded-xl px-4 py-2 text-xs font-semibold text-[#665E55] hover:text-[#12100E] transition cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveModalStack}
                    className="flex items-center gap-1.5 rounded-xl bg-[#12100E] hover:bg-black px-4.5 py-2 text-xs font-bold text-white shadow-xs transition cursor-pointer"
                  >
                    {allToolsSaved ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>All Saved to Workspace</span>
                      </>
                    ) : (
                      <>
                        <Bookmark className="h-3.5 w-3.5 text-amber-400" />
                        <span>Save Stack to Workspace</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
};
