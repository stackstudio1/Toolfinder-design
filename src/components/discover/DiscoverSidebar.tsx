import React from 'react';
import {
  SlidersHorizontal,
  Search,
  RotateCcw,
  Sparkles,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Shield,
  Layers,
  FileText,
  Image as ImageIcon,
  Mic,
  Video,
  FileCode,
  DollarSign,
  Star,
} from 'lucide-react';
import { CategoryType } from '../../data/toolfounderData';

export interface SidebarFilterState {
  searchQuery: string;
  category: CategoryType | 'All';
  subcategory: string;
  pricingModel: 'all' | 'free' | 'paid' | 'freemium' | 'opensource';
  pricingCheckboxes?: string[];
  minRating: number;
  multimodalInputs: string[];
  priceRange: [number, number];
  // Advanced filters
  tasks: string[];
  industries: string[];
  userTypes: string[];
  platforms: string[];
  apiSupport: string[];
  integrations: string[];
  privacy: string[];
  experienceLevel: string[];
  verification: string[];
}

interface DiscoverSidebarProps {
  filters: SidebarFilterState;
  onFilterChange: (newFilters: SidebarFilterState) => void;
  onClearAll: () => void;
  onOpenFindMyTool: () => void;
  filteredCount: number;
  isMoreFiltersOpen: boolean;
  onToggleMoreFilters: () => void;
}

const SUBCATEGORIES_MAP: Record<string, string[]> = {
  All: ['All Subcategories', 'Text-to-Image', 'Video Generation', 'Chat & Writing', 'Code Generation', 'Voice Synthesis', 'Search & Citations', 'Workflow Automation'],
  Image: ['All Subcategories', 'Text-to-Image', 'Image Editing', 'Image Enhancement', 'Inpainting & Outpainting'],
  Video: ['All Subcategories', 'Text-to-Video', 'Video Generation', 'Video Editing', 'Motion VFX & Lip Sync'],
  Writing: ['All Subcategories', 'Chat & Writing', 'Copywriting', 'Research & Long-form', 'Grammar & Editing'],
  Coding: ['All Subcategories', 'Code Generation', 'AI Code Editor', 'Terminal Agent', 'Debugging & Review'],
  Audio: ['All Subcategories', 'Voice Synthesis', 'Music Generation', 'Audio Cleanup & Dubbing'],
  Research: ['All Subcategories', 'Search & Citations', 'Document Analysis', 'Scientific Papers', 'Fact Checking'],
  Productivity: ['All Subcategories', 'Workflow Automation', 'Presentations & Slides', 'Knowledge Management'],
  '3D & Motion': ['All Subcategories', '3D Asset Generation', 'Physics & Motion Simulation', 'Textures'],
};

export const DiscoverSidebar: React.FC<DiscoverSidebarProps> = ({
  filters,
  onFilterChange,
  onClearAll,
  onOpenFindMyTool,
  filteredCount,
  isMoreFiltersOpen,
  onToggleMoreFilters,
}) => {
  const RECENT_SEARCHES = ['chatgpt', 'image generator', 'video editing', 'ai agent'];

  const CATEGORY_PILLS: { id: CategoryType | 'All'; label: string }[] = [
    { id: 'All', label: 'All' },
    { id: 'Writing', label: 'Chat & LLMs' },
    { id: 'Writing', label: 'Writing' },
    { id: 'Image', label: 'Image' },
    { id: 'Video', label: 'Video' },
    { id: 'Audio', label: 'Audio' },
    { id: 'Coding', label: 'Code' },
    { id: 'Research', label: 'Research' },
    { id: 'Productivity', label: 'Productivity' },
    { id: 'Image', label: 'Design' },
    { id: 'Writing', label: 'Marketing' },
    { id: 'Productivity', label: 'Business' },
  ];

  const subcategoryOptions = SUBCATEGORIES_MAP[filters.category] || ['All Subcategories'];

  const handleToggleMultimodal = (item: string) => {
    const next = filters.multimodalInputs.includes(item)
      ? filters.multimodalInputs.filter((i) => i !== item)
      : [...filters.multimodalInputs, item];
    onFilterChange({ ...filters, multimodalInputs: next });
  };

  const handleTogglePricingCheckbox = (item: string) => {
    const current = filters.pricingCheckboxes || [];
    const next = current.includes(item)
      ? current.filter((i) => i !== item)
      : [...current, item];
    onFilterChange({ ...filters, pricingCheckboxes: next });
  };

  return (
    <aside className="w-full shrink-0 space-y-5 text-[#12100E]">
      <div className="rounded-2xl border border-[#DDD6C9] bg-white p-5 shadow-2xs space-y-6">
        {/* Sidebar Header: FILTERS & Clear All */}
        <div className="flex items-center justify-between border-b border-[#DDD6C9] pb-3.5">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-[#12100E]" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#12100E]">
              FILTERS
            </h2>
          </div>

          <button
            type="button"
            onClick={onClearAll}
            className="flex items-center gap-1 text-[11px] font-semibold text-[#8C8275] hover:text-[#12100E] transition cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Clear All</span>
          </button>
        </div>

        {/* Search Bar in Sidebar */}
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-[#8C8275]" />
          <input
            type="text"
            value={filters.searchQuery}
            onChange={(e) => onFilterChange({ ...filters, searchQuery: e.target.value })}
            placeholder="Search tools, features, or providers..."
            className="w-full rounded-xl border border-[#DDD6C9] bg-[#FDFBF7] py-2 pl-9 pr-3 text-xs text-[#12100E] placeholder-[#8C8275] focus:border-[#12100E] focus:outline-hidden transition"
          />
        </div>

        {/* Recent Searches */}
        <div className="space-y-1.5">
          <span className="text-[10px] uppercase font-bold text-[#8C8275] tracking-wider block">
            Recent Searches
          </span>
          <div className="flex flex-wrap gap-1.5">
            {RECENT_SEARCHES.map((query) => (
              <button
                key={query}
                type="button"
                onClick={() => onFilterChange({ ...filters, searchQuery: query })}
                className="rounded-lg bg-[#F5F0E8] border border-[#DDD6C9] px-2 py-0.5 text-[10px] text-[#665E55] hover:bg-[#EAE4D9] hover:text-[#12100E] transition cursor-pointer"
              >
                {query}
              </button>
            ))}
          </div>
        </div>

        {/* Category: Dropdown & Grid */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#12100E] flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-[#12100E]" />
              <span>Category</span>
            </span>
            <span className="text-[10px] text-[#8C8275]">All Categories (26) ⌵</span>
          </div>

          {/* Quick Category Buttons Grid */}
          <div className="grid grid-cols-3 gap-1.5 pt-1">
            {CATEGORY_PILLS.map((cat, idx) => {
              const isDirectCat = cat.label === 'All' ? filters.category === 'All' : filters.category === cat.id;

              return (
                <button
                  key={`${cat.label}_${idx}`}
                  type="button"
                  onClick={() =>
                    onFilterChange({
                      ...filters,
                      category: cat.id,
                      subcategory: 'All Subcategories',
                    })
                  }
                  className={`rounded-lg py-1.5 px-1.5 text-center text-[10px] font-semibold transition truncate cursor-pointer ${
                    isDirectCat && (cat.label === 'All' || idx <= 8)
                      ? 'bg-[#12100E] text-white font-bold shadow-2xs'
                      : 'bg-[#FDFBF7] border border-[#DDD6C9] text-[#665E55] hover:bg-[#F5F0E8] hover:text-[#12100E]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Subcategory Dropdown */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#12100E]">Subcategory</span>
            <span className="text-[10px] text-[#8C8275]">({subcategoryOptions.length})</span>
          </div>
          <div className="relative">
            <select
              value={filters.subcategory}
              onChange={(e) => onFilterChange({ ...filters, subcategory: e.target.value })}
              className="w-full appearance-none rounded-xl border border-[#DDD6C9] bg-[#FDFBF7] py-2 pl-3 pr-8 text-xs font-medium text-[#12100E] focus:border-[#12100E] focus:outline-hidden cursor-pointer"
            >
              {subcategoryOptions.map((sub) => (
                <option key={sub} value={sub} className="bg-white text-[#12100E]">
                  {sub}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-2.5 h-3.5 w-3.5 text-[#8C8275]" />
          </div>
        </div>

        {/* Pricing Model: Segmented Tabs & Checkboxes */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#12100E] flex items-center gap-1.5">
              <DollarSign className="h-3.5 w-3.5 text-[#12100E]" />
              <span>Pricing Model</span>
            </span>
            <span className="text-[10px] text-[#8C8275]">All (6)</span>
          </div>

          {/* Segmented Controls */}
          <div className="inline-flex w-full rounded-xl border border-[#DDD6C9] bg-[#F5F0E8] p-1">
            <button
              type="button"
              onClick={() => onFilterChange({ ...filters, pricingModel: 'all' })}
              className={`flex-1 rounded-lg py-1.5 text-center text-xs font-semibold transition cursor-pointer ${
                filters.pricingModel === 'all'
                  ? 'bg-[#12100E] text-white font-bold shadow-2xs'
                  : 'text-[#665E55] hover:text-[#12100E]'
              }`}
            >
              All
            </button>
            <button
              type="button"
              onClick={() => onFilterChange({ ...filters, pricingModel: 'free' })}
              className={`flex-1 rounded-lg py-1.5 text-center text-xs font-semibold transition cursor-pointer ${
                filters.pricingModel === 'free'
                  ? 'bg-[#12100E] text-white font-bold shadow-2xs'
                  : 'text-[#665E55] hover:text-[#12100E]'
              }`}
            >
              Free Plan
            </button>
            <button
              type="button"
              onClick={() => onFilterChange({ ...filters, pricingModel: 'paid' })}
              className={`flex-1 rounded-lg py-1.5 text-center text-xs font-semibold transition cursor-pointer ${
                filters.pricingModel === 'paid'
                  ? 'bg-[#12100E] text-white font-bold shadow-2xs'
                  : 'text-[#665E55] hover:text-[#12100E]'
              }`}
            >
              Paid
            </button>
          </div>

          {/* Pricing Checkboxes */}
          <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
            {['Free', 'Subscription', 'Freemium', 'Pay as You Go', 'Free Trial', 'Open Source'].map((type) => {
              const isChecked =
                (filters.pricingCheckboxes || []).includes(type) ||
                (type === 'Free' && filters.pricingModel === 'free');
              return (
                <label
                  key={type}
                  className="flex items-center gap-2 text-[#665E55] hover:text-[#12100E] cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleTogglePricingCheckbox(type)}
                    className="rounded accent-[#12100E] h-3.5 w-3.5"
                  />
                  <span>{type}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Price Range Slider */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-[#12100E] flex items-center gap-1.5">
              <DollarSign className="h-3.5 w-3.5 text-[#12100E]" />
              <span>Price Range</span>
            </span>
            <span className="font-mono text-[11px] text-[#12100E] font-bold">
              ${filters.priceRange[0]} - ${filters.priceRange[1] >= 500 ? '500+' : filters.priceRange[1]}
            </span>
          </div>

          <input
            type="range"
            min="0"
            max="500"
            step="10"
            value={filters.priceRange[1]}
            onChange={(e) =>
              onFilterChange({
                ...filters,
                priceRange: [filters.priceRange[0], Number(e.target.value)],
              })
            }
            className="w-full accent-[#12100E] cursor-pointer"
          />

          <div className="flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-1 rounded-lg border border-[#DDD6C9] bg-[#FDFBF7] px-2.5 py-1">
              <span className="text-[10px] text-[#8C8275]">Min</span>
              <span className="font-mono font-bold text-[#12100E]">${filters.priceRange[0]}</span>
            </div>
            <div className="flex items-center gap-1 rounded-lg border border-[#DDD6C9] bg-[#FDFBF7] px-2.5 py-1">
              <span className="text-[10px] text-[#8C8275]">Max</span>
              <span className="font-mono font-bold text-[#12100E]">
                ${filters.priceRange[1] >= 500 ? '500+' : filters.priceRange[1]}
              </span>
            </div>
          </div>
        </div>

        {/* Minimum Rating */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#12100E] flex items-center gap-1.5">
              <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
              <span>Minimum Rating</span>
            </span>
            <span className="text-[10px] text-[#8C8275]">
              {filters.minRating === 0 ? 'Any' : `${filters.minRating}+`}
            </span>
          </div>

          <div className="inline-flex w-full rounded-xl border border-[#DDD6C9] bg-[#F5F0E8] p-1">
            {[
              { val: 0, label: 'Any' },
              { val: 8.5, label: '8.5+' },
              { val: 9.0, label: '9.0+' },
              { val: 9.5, label: '9.5+' },
            ].map((r) => (
              <button
                key={r.label}
                type="button"
                onClick={() => onFilterChange({ ...filters, minRating: r.val })}
                className={`flex-1 rounded-lg py-1.5 text-center text-xs font-semibold transition cursor-pointer ${
                  filters.minRating === r.val
                    ? 'bg-[#12100E] text-white font-bold shadow-2xs'
                    : 'text-[#665E55] hover:text-[#12100E]'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {/* Multimodal Input Checkboxes */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#12100E]">Multimodal Input</span>
            <span className="text-[10px] text-[#8C8275]">All</span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            {[
              { label: 'Text', icon: FileText },
              { label: 'Image', icon: ImageIcon },
              { label: 'Audio', icon: Mic },
              { label: 'Video', icon: Video },
              { label: 'Document', icon: FileText },
              { label: 'Code', icon: FileCode },
            ].map(({ label, icon: IconComponent }) => {
              const isChecked = filters.multimodalInputs.includes(label);
              return (
                <label
                  key={label}
                  className="flex items-center gap-2 text-[#665E55] hover:text-[#12100E] cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleToggleMultimodal(label)}
                    className="rounded accent-[#12100E] h-3.5 w-3.5"
                  />
                  <IconComponent className="h-3 w-3 text-[#8C8275]" />
                  <span>{label}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* More Filters Toggle */}
        <div className="pt-2 border-t border-[#DDD6C9]">
          <button
            type="button"
            onClick={onToggleMoreFilters}
            className="w-full flex items-center justify-between rounded-xl border border-[#DDD6C9] bg-[#FDFBF7] hover:bg-[#F5F0E8] p-3 text-xs font-bold text-[#12100E] transition cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-[#12100E]" />
              <span>More Filters (15+)</span>
            </div>
            {isMoreFiltersOpen ? (
              <ChevronUp className="h-4 w-4 text-[#8C8275]" />
            ) : (
              <ChevronDown className="h-4 w-4 text-[#8C8275]" />
            )}
          </button>

          {/* Inline Expandable More Filters (opens at bottom of filter options, NOT in a box!) */}
          {isMoreFiltersOpen && (
            <div className="mt-3 space-y-4 rounded-xl border border-[#DDD6C9] bg-[#FDFBF7] p-3.5 text-xs animate-in fade-in duration-150">
              {/* Task / Use Case */}
              <div className="space-y-2">
                <span className="text-[10px] uppercase font-bold text-[#8C8275] tracking-wider block">
                  Task / Use Case
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    'Chat & LLMs',
                    'Writing & Copywriting',
                    'Image Generation',
                    'Video Creation',
                    'Code Generation',
                    'Voice Synthesis',
                    'Research & Citations',
                    'Workflow Automation',
                  ].map((task) => {
                    const isSelected = (filters.tasks || []).includes(task);
                    return (
                      <button
                        key={task}
                        type="button"
                        onClick={() => {
                          const current = filters.tasks || [];
                          const next = current.includes(task)
                            ? current.filter((t) => t !== task)
                            : [...current, task];
                          onFilterChange({ ...filters, tasks: next });
                        }}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition cursor-pointer border ${
                          isSelected
                            ? 'bg-[#12100E] border-[#12100E] text-white font-bold shadow-2xs'
                            : 'bg-white border-[#DDD6C9] text-[#665E55] hover:border-[#12100E] hover:text-[#12100E]'
                        }`}
                      >
                        {task}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Best For / User Type */}
              <div className="space-y-2 pt-2 border-t border-[#EAE4D9]">
                <span className="text-[10px] uppercase font-bold text-[#8C8275] tracking-wider block">
                  Best For / Target User
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    'Developers',
                    'Designers',
                    'Content Creators',
                    'Researchers',
                    'Students & Educators',
                    'Small Business Owners',
                  ].map((user) => {
                    const isSelected = (filters.userTypes || []).includes(user);
                    return (
                      <button
                        key={user}
                        type="button"
                        onClick={() => {
                          const current = filters.userTypes || [];
                          const next = current.includes(user)
                            ? current.filter((u) => u !== user)
                            : [...current, user];
                          onFilterChange({ ...filters, userTypes: next });
                        }}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition cursor-pointer border ${
                          isSelected
                            ? 'bg-[#12100E] border-[#12100E] text-white font-bold shadow-2xs'
                            : 'bg-white border-[#DDD6C9] text-[#665E55] hover:border-[#12100E] hover:text-[#12100E]'
                        }`}
                      >
                        {user}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Platforms */}
              <div className="space-y-2 pt-2 border-t border-[#EAE4D9]">
                <span className="text-[10px] uppercase font-bold text-[#8C8275] tracking-wider block">
                  Platforms & Deployment
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {['Web', 'Desktop', 'Mobile', 'Self-Hosted', 'Cloud'].map((plat) => {
                    const isSelected = (filters.platforms || []).includes(plat);
                    return (
                      <button
                        key={plat}
                        type="button"
                        onClick={() => {
                          const current = filters.platforms || [];
                          const next = current.includes(plat)
                            ? current.filter((p) => p !== plat)
                            : [...current, plat];
                          onFilterChange({ ...filters, platforms: next });
                        }}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition cursor-pointer border ${
                          isSelected
                            ? 'bg-[#12100E] border-[#12100E] text-white font-bold shadow-2xs'
                            : 'bg-white border-[#DDD6C9] text-[#665E55] hover:border-[#12100E] hover:text-[#12100E]'
                        }`}
                      >
                        {plat}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* API Support */}
              <div className="space-y-2 pt-2 border-t border-[#EAE4D9]">
                <span className="text-[10px] uppercase font-bold text-[#8C8275] tracking-wider block">
                  API & Developer
                </span>
                <div className="space-y-1.5">
                  {['API Available', 'SDK Available'].map((api) => {
                    const isChecked = (filters.apiSupport || []).includes(api);
                    return (
                      <label
                        key={api}
                        className="flex items-center gap-2 text-[#665E55] hover:text-[#12100E] cursor-pointer select-none"
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {
                            const current = filters.apiSupport || [];
                            const next = current.includes(api)
                              ? current.filter((a) => a !== api)
                              : [...current, api];
                            onFilterChange({ ...filters, apiSupport: next });
                          }}
                          className="rounded accent-[#12100E] h-3.5 w-3.5"
                        />
                        <span>{api}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Privacy */}
              <div className="space-y-2 pt-2 border-t border-[#EAE4D9]">
                <span className="text-[10px] uppercase font-bold text-[#8C8275] tracking-wider block">
                  Privacy & Compliance
                </span>
                <div className="space-y-1.5">
                  {['SOC2 Certified', 'GDPR Compliant', 'Zero Data Retention'].map((item) => {
                    const isChecked = (filters.privacy || []).includes(item);
                    return (
                      <label
                        key={item}
                        className="flex items-center gap-2 text-[#665E55] hover:text-[#12100E] cursor-pointer select-none"
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {
                            const current = filters.privacy || [];
                            const next = current.includes(item)
                              ? current.filter((p) => p !== item)
                              : [...current, item];
                            onFilterChange({ ...filters, privacy: next });
                          }}
                          className="rounded accent-[#12100E] h-3.5 w-3.5"
                        />
                        <span>{item}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>


      </div>
    </aside>
  );
};
