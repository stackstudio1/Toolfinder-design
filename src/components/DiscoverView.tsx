import React, { useState, useMemo, useEffect } from 'react';
import {
  LayoutGrid,
  List,
  RotateCcw,
  ChevronDown,
  X,
  Search,
  Filter,
  Sparkles,
  Download,
} from 'lucide-react';
import { ToolItem, CategoryType } from '../data/toolfounderData';
import { DiscoverSidebar, SidebarFilterState } from './discover/DiscoverSidebar';
import { DiscoverToolCard } from './discover/DiscoverToolCard';
import { FindMyToolModal, QuestionnaireAnswers } from './discover/FindMyToolModal';

interface DiscoverViewProps {
  tools: ToolItem[];
  onSelectTool: (tool: ToolItem) => void;
  savedToolIds: Set<string>;
  onToggleSave: (id: string) => void;
  comparedToolIds: Set<string>;
  onToggleCompare: (id: string) => void;
  initialSearchQuery?: string;
  initialFilters?: Partial<SidebarFilterState>;
  onToast: (msg: string) => void;
}

export type SortOption =
  | 'relevance'
  | 'rating'
  | 'popularity'
  | 'price-asc'
  | 'price-desc'
  | 'name';

// Priority ordering for premier flagship tools
const PREMIER_TOP_ORDER: Record<string, number> = {
  chatgpt: 1,
  'claude-3-5-sonnet': 2,
  'midjourney-v6': 3,
  'dall-e-3': 4,
  'runway-gen3': 5,
  'pika-2': 6,
};

export const matchesTask = (tool: ToolItem, taskName: string): boolean => {
  const t = taskName.toLowerCase().trim();
  const cat = tool.category.toLowerCase();
  const desc = tool.description.toLowerCase();
  const features = tool.features.map((f) => f.toLowerCase()).join(' ');
  const reason = tool.reason.toLowerCase();
  const name = tool.name.toLowerCase();

  // 1. Write & Content
  if (t.includes('write') || t.includes('content')) {
    return (
      cat === 'writing' ||
      desc.includes('writing') ||
      desc.includes('content') ||
      desc.includes('copywriting') ||
      desc.includes('text') ||
      features.includes('writing') ||
      features.includes('copy') ||
      ['chatgpt', 'claude-3-5-sonnet', 'jasper', 'copy-ai', 'notion-ai', 'grammarly', 'writesonic'].includes(tool.id)
    );
  }

  // 2. Research & Search
  if (t.includes('research') || t.includes('search')) {
    return (
      cat === 'research' ||
      desc.includes('research') ||
      desc.includes('search') ||
      desc.includes('citation') ||
      desc.includes('academic') ||
      features.includes('search') ||
      features.includes('citation') ||
      ['perplexity', 'consensus', 'elicit', 'chatgpt', 'claude-3-5-sonnet'].includes(tool.id)
    );
  }

  // 3. Code & Software
  if (t.includes('code') || t.includes('software')) {
    return (
      cat === 'coding' ||
      desc.includes('code') ||
      desc.includes('software') ||
      desc.includes('developer') ||
      desc.includes('programming') ||
      features.includes('code') ||
      features.includes('syntax') ||
      features.includes('github') ||
      features.includes('ide') ||
      ['chatgpt', 'claude-3-5-sonnet', 'cursor', 'github-copilot', 'v0', 'replit-agent', 'tabnine'].includes(tool.id)
    );
  }

  // 4. Generate Images
  if (t.includes('image')) {
    return (
      cat === 'image' ||
      desc.includes('image') ||
      desc.includes('photo') ||
      desc.includes('illustration') ||
      desc.includes('artwork') ||
      features.includes('image') ||
      features.includes('visual') ||
      ['midjourney-v6', 'dall-e-3', 'flux-1', 'stable-diffusion-3', 'recraft', 'leonardo-ai', 'ideogram'].includes(tool.id)
    );
  }

  // 5. Generate Video
  if (t.includes('video')) {
    return (
      cat === 'video' ||
      desc.includes('video') ||
      desc.includes('cinematic') ||
      desc.includes('animation') ||
      features.includes('video') ||
      features.includes('motion') ||
      ['runway-gen3', 'pika-2', 'kling-ai', 'luma-dream-machine', 'heygen', 'sora'].includes(tool.id)
    );
  }

  // 6. Voice & Music
  if (t.includes('voice') || t.includes('music') || t.includes('audio')) {
    return (
      cat === 'audio' ||
      desc.includes('voice') ||
      desc.includes('audio') ||
      desc.includes('music') ||
      desc.includes('speech') ||
      features.includes('audio') ||
      features.includes('voice') ||
      features.includes('speech') ||
      ['elevenlabs', 'suno-v3', 'udio', 'whisper', 'descript'].includes(tool.id)
    );
  }

  // 7. Data Analysis
  if (t.includes('data') || t.includes('analysis')) {
    return (
      cat === 'research' ||
      cat === 'productivity' ||
      desc.includes('data') ||
      desc.includes('analysis') ||
      desc.includes('chart') ||
      desc.includes('table') ||
      features.includes('data') ||
      ['chatgpt', 'claude-3-5-sonnet'].includes(tool.id)
    );
  }

  // 8. Presentations
  if (t.includes('presentation')) {
    return (
      cat === 'productivity' ||
      desc.includes('presentation') ||
      desc.includes('slide') ||
      desc.includes('deck') ||
      features.includes('presentation') ||
      features.includes('slide') ||
      ['gamma', 'tome', 'notion-ai'].includes(tool.id)
    );
  }

  // 9. Workflow Automation
  if (t.includes('automation') || t.includes('workflow')) {
    return (
      cat === 'productivity' ||
      desc.includes('automation') ||
      desc.includes('workflow') ||
      desc.includes('pipeline') ||
      desc.includes('agent') ||
      features.includes('automation') ||
      features.includes('workflow') ||
      ['make', 'zapier', 'chatgpt', 'claude-3-5-sonnet'].includes(tool.id)
    );
  }

  // 10. Marketing & SEO
  if (t.includes('marketing') || t.includes('seo')) {
    return (
      cat === 'writing' ||
      cat === 'productivity' ||
      desc.includes('marketing') ||
      desc.includes('seo') ||
      desc.includes('campaign') ||
      desc.includes('audience') ||
      features.includes('seo') ||
      features.includes('marketing') ||
      ['jasper', 'copy-ai', 'writesonic', 'chatgpt'].includes(tool.id)
    );
  }

  // 11. Learning & Education
  if (t.includes('learn') || t.includes('education')) {
    return (
      cat === 'research' ||
      cat === 'productivity' ||
      desc.includes('learn') ||
      desc.includes('student') ||
      desc.includes('education') ||
      desc.includes('explain') ||
      ['chatgpt', 'claude-3-5-sonnet', 'perplexity', 'consensus'].includes(tool.id)
    );
  }

  // Generic fallback for custom tasks
  return (
    cat.includes(t) ||
    desc.includes(t) ||
    features.includes(t) ||
    reason.includes(t) ||
    name.includes(t)
  );
};

export const DiscoverView: React.FC<DiscoverViewProps> = ({
  tools,
  onSelectTool,
  savedToolIds,
  onToggleSave,
  comparedToolIds,
  onToggleCompare,
  initialSearchQuery = '',
  initialFilters,
  onToast,
}) => {
  // 1. Sidebar Filter State
  const [sidebarFilters, setSidebarFilters] = useState<SidebarFilterState>(() => {
    return {
      searchQuery: initialSearchQuery,
      category: 'All',
      subcategory: 'All Subcategories',
      pricingModel: 'all',
      pricingCheckboxes: [],
      minRating: 0,
      multimodalInputs: [],
      priceRange: [0, 500],
      tasks: [],
      industries: [],
      userTypes: [],
      platforms: [],
      apiSupport: [],
      integrations: [],
      privacy: [],
      experienceLevel: [],
      verification: [],
      ...initialFilters,
    };
  });

  // Sync external search query
  useEffect(() => {
    if (initialSearchQuery !== undefined) {
      setSidebarFilters((prev) => ({ ...prev, searchQuery: initialSearchQuery }));
    }
  }, [initialSearchQuery]);

  // Sync external initial filters
  useEffect(() => {
    if (initialFilters) {
      setSidebarFilters((prev) => ({ ...prev, ...initialFilters }));
    }
  }, [initialFilters]);

  // 2. Find My Tool Modal State & Custom Options
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMoreFiltersOpen, setIsMoreFiltersOpen] = useState(false);

  const [questionnaireAnswers, setQuestionnaireAnswers] = useState<QuestionnaireAnswers>({
    tasks: [],
    userTypes: [],
    budget: '',
    priorities: [],
    technical: {
      apiAccess: false,
      openSource: false,
      worksWithDocuments: false,
      multimodalInput: false,
      commercialUse: false,
      selfHosted: false,
    },
  });

  const [customTasks, setCustomTasks] = useState<string[]>([]);
  const [customUserTypes, setCustomUserTypes] = useState<string[]>([]);
  const [customPriorities, setCustomPriorities] = useState<string[]>([]);

  // 3. View Mode: Grid vs List
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // 4. Sorting option
  const [sortBy, setSortBy] = useState<SortOption>('relevance');

  // 5. Pagination
  const [visibleCount, setVisibleCount] = useState(12);

  // 6. Mobile filter drawer
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Check if questionnaire has any active filters
  const isQuestionnaireActive = useMemo(() => {
    const { tasks, userTypes, budget, priorities, technical } = questionnaireAnswers;
    return (
      tasks.length > 0 ||
      userTypes.length > 0 ||
      budget !== '' ||
      priorities.length > 0 ||
      Object.values(technical).some(Boolean)
    );
  }, [questionnaireAnswers]);

  // Personalized Matching Engine & Filtering Logic
  const scoredAndFilteredTools = useMemo(() => {
    const {
      searchQuery,
      category,
      subcategory,
      pricingModel,
      pricingCheckboxes = [],
      minRating,
      multimodalInputs,
      priceRange,
      tasks,
      industries,
      userTypes,
      platforms,
      apiSupport,
      integrations,
      privacy,
      experienceLevel,
      verification,
    } = sidebarFilters;

    const {
      tasks: qTasks,
      userTypes: qUserTypes,
      budget: qBudget,
      priorities: qPriorities,
      technical: qTech,
    } = questionnaireAnswers;

    const result: { tool: ToolItem; matchScore?: number }[] = [];

    for (const tool of tools) {
      // Search text matching
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = tool.name.toLowerCase().includes(q);
        const matchDesc = tool.description.toLowerCase().includes(q);
        const matchProvider = tool.provider.toLowerCase().includes(q);
        const matchCat = tool.category.toLowerCase().includes(q);
        const matchFeatures = tool.features.some((f) => f.toLowerCase().includes(q));
        if (!matchName && !matchDesc && !matchProvider && !matchCat && !matchFeatures) {
          continue;
        }
      }

      // Category filter
      if (category !== 'All' && tool.category !== category) {
        continue;
      }

      // Subcategory filter
      if (subcategory !== 'All Subcategories') {
        const subLower = subcategory.toLowerCase();
        const inReason = tool.reason.toLowerCase().includes(subLower);
        const inFeatures = tool.features.some((f) => f.toLowerCase().includes(subLower));
        const inDesc = tool.description.toLowerCase().includes(subLower);
        if (!inReason && !inFeatures && !inDesc) {
          continue;
        }
      }

      // Pricing Model filter
      if (pricingModel === 'free') {
        if (tool.pricingType !== 'Free' && tool.pricingType !== 'Freemium') continue;
      } else if (pricingModel === 'paid') {
        if (tool.pricingType !== 'Paid' && tool.monthlyCost <= 0) continue;
      }

      // Pricing checkboxes
      if (pricingCheckboxes.length > 0) {
        const matchesCheckbox = pricingCheckboxes.some((cb) => {
          if (cb === 'Free') return tool.pricingType === 'Free';
          if (cb === 'Freemium') return tool.pricingType === 'Freemium';
          if (cb === 'Subscription') return tool.monthlyCost > 0;
          if (cb === 'Open Source') return tool.pricingType === 'Open Source';
          if (cb === 'Free Trial') return tool.pricingType === 'Freemium' || tool.pricingType === 'Free';
          if (cb === 'Pay as You Go') return tool.features.some((f) => f.toLowerCase().includes('token') || f.toLowerCase().includes('api'));
          return false;
        });
        if (!matchesCheckbox) continue;
      }

      // Price Range filter
      if (tool.monthlyCost > priceRange[1]) {
        continue;
      }

      // Rating filter
      if (minRating > 0) {
        const effectiveRating = minRating > 5 ? minRating / 2 : minRating;
        if (tool.rating < effectiveRating) {
          continue;
        }
      }

      // Multimodal input filter
      if (multimodalInputs.length > 0) {
        const hasMatchedInput = multimodalInputs.some((input) => {
          const clean = input.replace('Out:', '').toLowerCase();
          return (
            tool.features.some((f) => f.toLowerCase().includes(clean)) ||
            tool.description.toLowerCase().includes(clean) ||
            tool.category.toLowerCase().includes(clean)
          );
        });
        if (!hasMatchedInput) continue;
      }

      // Platform filter
      if (platforms.length > 0) {
        const matchPlatform = platforms.some((p) =>
          tool.platforms.some((tp) => tp.toLowerCase().includes(p.toLowerCase()))
        );
        if (!matchPlatform) continue;
      }

      // API Developer Support filter
      if (apiSupport.length > 0) {
        if (apiSupport.includes('API Available') && !tool.hasApi) continue;
        if (apiSupport.includes('Open Source') && tool.pricingType !== 'Open Source') continue;
      }

      // Verification filter
      if (verification.includes('Verified Tools') && tool.badgeType !== 'Verified') {
        continue;
      }
      if (verification.includes('Free Plan Available') && tool.pricingType !== 'Free' && tool.pricingType !== 'Freemium') {
        continue;
      }

      // QUESTIONNAIRE MANDATORY FILTERS
      // 1. Task filter: tool must match at least one selected task
      if (qTasks.length > 0) {
        const matchesAnyTask = qTasks.some((task) => matchesTask(tool, task));
        if (!matchesAnyTask) {
          continue;
        }
      }

      // 2. Budget filter
      if (qBudget === 'free') {
        if (tool.pricingType !== 'Free' && tool.pricingType !== 'Freemium') continue;
      } else if (qBudget === 'budget') {
        if (tool.monthlyCost > 25 && tool.pricingType !== 'Free' && tool.pricingType !== 'Freemium') continue;
      } else if (qBudget === 'enterprise') {
        if (tool.monthlyCost > 0 && tool.monthlyCost < 25 && tool.pricingType !== 'Paid') continue;
      }

      // 3. Technical requirement filters
      if (qTech.apiAccess && !tool.hasApi) continue;
      if (qTech.openSource && tool.pricingType !== 'Open Source') continue;
      if (qTech.worksWithDocuments) {
        const hasDocSupport =
          tool.features.some((f) => f.toLowerCase().includes('doc') || f.toLowerCase().includes('pdf') || f.toLowerCase().includes('file')) ||
          tool.description.toLowerCase().includes('document') ||
          tool.description.toLowerCase().includes('pdf') ||
          ['chatgpt', 'claude-3-5-sonnet', 'perplexity', 'consensus', 'notion-ai'].includes(tool.id);
        if (!hasDocSupport) continue;
      }
      if (qTech.multimodalInput) {
        const isMulti =
          tool.features.some((f) => f.toLowerCase().includes('vision') || f.toLowerCase().includes('multimodal') || f.toLowerCase().includes('image') || f.toLowerCase().includes('audio')) ||
          ['chatgpt', 'claude-3-5-sonnet', 'gemini-1-5-pro', 'runway-gen3', 'midjourney-v6', 'dall-e-3'].includes(tool.id);
        if (!isMulti) continue;
      }
      if (qTech.selfHosted) {
        if (tool.pricingType !== 'Open Source' && !tool.features.some((f) => f.toLowerCase().includes('local') || f.toLowerCase().includes('self-host'))) {
          continue;
        }
      }

      // RELEVANCE & MATCH SCORING (80 to 99)
      let matchScore = 78;

      if (isQuestionnaireActive) {
        // Task match strength (+12)
        if (qTasks.length > 0) {
          const matchedTasksCount = qTasks.filter((t) => matchesTask(tool, t)).length;
          matchScore += Math.round((matchedTasksCount / qTasks.length) * 12);
        } else {
          matchScore += 8;
        }

        // Priority matching (+5)
        if (qPriorities.length > 0) {
          const priorityMatches = qPriorities.filter((p) => {
            const pLow = p.toLowerCase();
            return (
              tool.strengths.some((s) => s.toLowerCase().includes(pLow)) ||
              tool.features.some((f) => f.toLowerCase().includes(pLow)) ||
              tool.description.toLowerCase().includes(pLow)
            );
          }).length;
          matchScore += Math.round((priorityMatches / qPriorities.length) * 5);
        } else {
          matchScore += 3;
        }

        // User-type suitability (+5)
        if (qUserTypes.length > 0) {
          const userTypeLow = qUserTypes.join(' ').toLowerCase();
          if (userTypeLow.includes('developer') && (tool.category === 'Coding' || tool.hasApi)) {
            matchScore += 5;
          } else if (
            userTypeLow.includes('creator') &&
            (tool.category === 'Image' || tool.category === 'Video' || tool.category === 'Audio')
          ) {
            matchScore += 5;
          } else if (
            userTypeLow.includes('researcher') &&
            (tool.category === 'Research' || tool.category === 'Writing')
          ) {
            matchScore += 5;
          } else if (
            userTypeLow.includes('student') &&
            (tool.pricingType === 'Free' || tool.pricingType === 'Freemium')
          ) {
            matchScore += 5;
          } else {
            matchScore += 3;
          }
        }

        // Quality rating bonus (+4)
        matchScore += Math.round((tool.rating / 5) * 4);
      } else {
        matchScore = (tool.rating / 5) * 50 + (tool.trendingScore / 100) * 50;
      }

      const normalizedScore = isQuestionnaireActive
        ? Math.min(99, Math.max(82, matchScore))
        : Math.min(99, Math.round(matchScore));

      result.push({
        tool,
        matchScore: isQuestionnaireActive ? normalizedScore : undefined,
      });
    }

    result.sort((a, b) => {
      if (sortBy === 'relevance') {
        if (isQuestionnaireActive) {
          return (b.matchScore || 0) - (a.matchScore || 0);
        }
        const orderA = PREMIER_TOP_ORDER[a.tool.id] || 100 + a.tool.rank;
        const orderB = PREMIER_TOP_ORDER[b.tool.id] || 100 + b.tool.rank;
        return orderA - orderB;
      }
      if (sortBy === 'rating') return b.tool.rating - a.tool.rating;
      if (sortBy === 'popularity') return b.tool.saves - a.tool.saves;
      if (sortBy === 'price-asc') return a.tool.monthlyCost - b.tool.monthlyCost;
      if (sortBy === 'price-desc') return b.tool.monthlyCost - a.tool.monthlyCost;
      if (sortBy === 'name') return a.tool.name.localeCompare(b.tool.name);
      return 0;
    });

    return result;
  }, [tools, sidebarFilters, questionnaireAnswers, sortBy]);

  // Active filter chips list
  const activeChips = useMemo(() => {
    const chips: { id: string; label: string; onRemove: () => void; isCustom?: boolean }[] = [];

    if (sidebarFilters.searchQuery) {
      chips.push({
        id: 'search',
        label: `"${sidebarFilters.searchQuery}"`,
        onRemove: () => setSidebarFilters((prev) => ({ ...prev, searchQuery: '' })),
      });
    }

    if (sidebarFilters.category !== 'All') {
      chips.push({
        id: 'category',
        label: sidebarFilters.category,
        onRemove: () => setSidebarFilters((prev) => ({ ...prev, category: 'All' })),
      });
    }

    if (sidebarFilters.subcategory !== 'All Subcategories') {
      chips.push({
        id: 'subcategory',
        label: sidebarFilters.subcategory,
        onRemove: () => setSidebarFilters((prev) => ({ ...prev, subcategory: 'All Subcategories' })),
      });
    }

    if (sidebarFilters.pricingModel !== 'all') {
      chips.push({
        id: 'pricing',
        label: sidebarFilters.pricingModel === 'free' ? 'Free' : sidebarFilters.pricingModel,
        onRemove: () => setSidebarFilters((prev) => ({ ...prev, pricingModel: 'all' })),
      });
    }

    if (sidebarFilters.minRating > 0) {
      chips.push({
        id: 'rating',
        label: `Rating ${sidebarFilters.minRating > 5 ? (sidebarFilters.minRating / 2).toFixed(0) : sidebarFilters.minRating}+`,
        onRemove: () => setSidebarFilters((prev) => ({ ...prev, minRating: 0 })),
      });
    }

    sidebarFilters.multimodalInputs.forEach((item) => {
      chips.push({
        id: `multi_${item}`,
        label: item.replace('Out:', ''),
        onRemove: () =>
          setSidebarFilters((prev) => ({
            ...prev,
            multimodalInputs: prev.multimodalInputs.filter((i) => i !== item),
          })),
      });
    });

    sidebarFilters.apiSupport.forEach((item) => {
      chips.push({
        id: `api_${item}`,
        label: item === 'API Available' ? 'API available' : item,
        onRemove: () =>
          setSidebarFilters((prev) => ({
            ...prev,
            apiSupport: prev.apiSupport.filter((i) => i !== item),
          })),
      });
    });

    // Questionnaire chips
    questionnaireAnswers.tasks.forEach((task) => {
      chips.push({
        id: `task_${task}`,
        label: task,
        isCustom: customTasks.includes(task),
        onRemove: () =>
          setQuestionnaireAnswers((prev) => ({
            ...prev,
            tasks: prev.tasks.filter((t) => t !== task),
          })),
      });
    });

    questionnaireAnswers.userTypes.forEach((ut) => {
      chips.push({
        id: `ut_${ut}`,
        label: ut,
        isCustom: customUserTypes.includes(ut),
        onRemove: () =>
          setQuestionnaireAnswers((prev) => ({
            ...prev,
            userTypes: prev.userTypes.filter((u) => u !== ut),
          })),
      });
    });

    if (questionnaireAnswers.budget) {
      chips.push({
        id: 'budget',
        label:
          questionnaireAnswers.budget === 'budget'
            ? 'Under $20/mo'
            : `Budget: ${questionnaireAnswers.budget}`,
        onRemove: () => setQuestionnaireAnswers((prev) => ({ ...prev, budget: '' })),
      });
    }

    questionnaireAnswers.priorities.forEach((p) => {
      chips.push({
        id: `pri_${p}`,
        label: p,
        isCustom: customPriorities.includes(p),
        onRemove: () =>
          setQuestionnaireAnswers((prev) => ({
            ...prev,
            priorities: prev.priorities.filter((item) => item !== p),
          })),
      });
    });

    return chips;
  }, [sidebarFilters, questionnaireAnswers, customTasks, customUserTypes, customPriorities]);

  const handleClearAll = () => {
    setSidebarFilters({
      searchQuery: '',
      category: 'All',
      subcategory: 'All Subcategories',
      pricingModel: 'all',
      pricingCheckboxes: [],
      minRating: 0,
      multimodalInputs: [],
      priceRange: [0, 500],
      tasks: [],
      industries: [],
      userTypes: [],
      platforms: [],
      apiSupport: [],
      integrations: [],
      privacy: [],
      experienceLevel: [],
      verification: [],
    });

    setQuestionnaireAnswers({
      tasks: [],
      userTypes: [],
      budget: '',
      priorities: [],
      technical: {
        apiAccess: false,
        openSource: false,
        worksWithDocuments: false,
        multimodalInput: false,
        commercialUse: false,
        selfHosted: false,
      },
    });

    onToast('Reset all filters and questionnaire answers');
  };



  const visibleToolItems = scoredAndFilteredTools.slice(0, visibleCount);
  const remainingCount = Math.max(0, scoredAndFilteredTools.length - visibleCount);

  return (
    <div className="bg-[#FEFCF8] min-h-screen text-[#12100E] pb-16 pt-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        {/* ================= TOP DISCOVERY CONTROLS ROW ================= */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-[#DDD6C9] pb-4">
          <div className="flex items-center gap-3">
            {/* Find My Tool Pull-up Button (placed where heading was) */}
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 rounded-xl bg-[#12100E] hover:bg-black px-4 py-2 text-xs font-bold text-white shadow-xs transition cursor-pointer"
            >
              <Sparkles className="h-4 w-4 text-amber-400" />
              <span>Find My Tool</span>
            </button>

            {/* Active matching tools count badge */}
            <span className="rounded-full bg-[#F5F0E8] border border-[#DDD6C9] px-2.5 py-1 text-xs font-mono font-semibold text-[#665E55]">
              {scoredAndFilteredTools.length} tools
            </span>

            {/* Mobile Filter Toggle */}
            <button
              type="button"
              onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
              className="lg:hidden flex items-center gap-1.5 rounded-xl border border-[#DDD6C9] bg-white px-3 py-1.5 text-xs font-bold text-[#12100E] shadow-2xs"
            >
              <Filter className="h-3.5 w-3.5 text-[#12100E]" />
              <span>Filters</span>
            </button>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            {/* Sorting Dropdown */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="appearance-none rounded-xl border border-[#DDD6C9] bg-white py-2 pl-3 pr-8 text-xs font-semibold text-[#12100E] hover:border-[#12100E]/40 focus:border-[#12100E] focus:outline-hidden cursor-pointer shadow-2xs"
              >
                <option value="relevance" className="bg-white text-[#12100E]">
                  Sort: Relevance
                </option>
                <option value="rating" className="bg-white text-[#12100E]">
                  Sort: Highest Rating
                </option>
                <option value="popularity" className="bg-white text-[#12100E]">
                  Sort: Most Saved
                </option>
                <option value="price-asc" className="bg-white text-[#12100E]">
                  Price: Low to High
                </option>
                <option value="price-desc" className="bg-white text-[#12100E]">
                  Price: High to Low
                </option>
                <option value="name" className="bg-white text-[#12100E]">
                  Sort: Name A-Z
                </option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-2.5 h-3.5 w-3.5 text-[#8C8275]" />
            </div>

            {/* Grid / List View Toggle */}
            <div className="flex items-center rounded-xl border border-[#DDD6C9] bg-[#F5F0E8] p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-white text-[#12100E] shadow-2xs border border-[#DDD6C9] font-bold'
                    : 'text-[#665E55] hover:text-[#12100E]'
                }`}
                title="Grid View"
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Grid</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-white text-[#12100E] shadow-2xs border border-[#DDD6C9] font-bold'
                    : 'text-[#665E55] hover:text-[#12100E]'
                }`}
                title="List View"
              >
                <List className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">List</span>
              </button>
            </div>


          </div>
        </div>

        {/* ================= ACTIVE FILTER CHIPS ROW ================= */}
        {activeChips.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-1 animate-in fade-in duration-150">
            {activeChips.map((chip) => (
              <span
                key={chip.id}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#DDD6C9] bg-white text-[#12100E] px-3 py-1 text-xs font-medium shadow-2xs transition"
              >
                <span>{chip.label}</span>
                <button
                  type="button"
                  onClick={chip.onRemove}
                  className="rounded-full p-0.5 hover:bg-[#F5F0E8] text-[#8C8275] hover:text-[#12100E] cursor-pointer"
                  title="Remove filter"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}

            <button
              type="button"
              onClick={handleClearAll}
              className="text-xs font-bold text-[#8C8275] hover:text-[#12100E] transition ml-1 cursor-pointer"
            >
              Clear All
            </button>
          </div>
        )}

        {/* ================= MAIN CONTENT LAYOUT ================= */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* LEFT SIDEBAR */}
          <div className={`${isMobileFiltersOpen ? 'block' : 'hidden'} lg:block w-full lg:w-80 shrink-0`}>
            <DiscoverSidebar
              filters={sidebarFilters}
              onFilterChange={setSidebarFilters}
              onClearAll={handleClearAll}
              onOpenFindMyTool={() => setIsModalOpen(true)}
              filteredCount={scoredAndFilteredTools.length}
              isMoreFiltersOpen={isMoreFiltersOpen}
              onToggleMoreFilters={() => setIsMoreFiltersOpen(!isMoreFiltersOpen)}
            />
          </div>

          {/* RIGHT COLUMN: Tool Cards (Always visible, More Filters opens inline inside sidebar) */}
          <div className="flex-1 w-full space-y-6">
            {/* FIND MY TOOL ACTIVE RECOMMENDATION BANNER */}
            {isQuestionnaireActive && scoredAndFilteredTools.length > 0 && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 text-[#12100E] shadow-2xs animate-in fade-in duration-200">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/20 text-amber-600 shrink-0">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
                        Find My Tool Recommendations
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-900 border border-amber-500/30">
                        {scoredAndFilteredTools.length} Matched Tools
                      </span>
                    </div>
                    <p className="text-xs text-[#665E55] mt-0.5">
                      Personalized recommendations based on your selected tasks, role, and budget
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="px-3 py-1.5 rounded-xl border border-amber-600/30 bg-white hover:bg-amber-50/50 text-xs font-bold text-[#12100E] shadow-2xs transition cursor-pointer"
                  >
                    Edit Answers
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setQuestionnaireAnswers({
                        tasks: [],
                        userTypes: [],
                        budget: '',
                        priorities: [],
                        technical: {
                          apiAccess: false,
                          openSource: false,
                          worksWithDocuments: false,
                          multimodalInput: false,
                          commercialUse: false,
                          selfHosted: false,
                        },
                      });
                      onToast('Reset Find My Tool questionnaire');
                    }}
                    className="px-3 py-1.5 rounded-xl text-xs font-semibold text-[#8C8275] hover:text-[#12100E] transition cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
              </div>
            )}

            {scoredAndFilteredTools.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#DDD6C9] bg-white p-12 text-center space-y-4 shadow-2xs">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5F0E8] border border-[#DDD6C9] text-[#12100E] mx-auto">
                  <Search className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#12100E]">
                    No tools match your current requirements
                  </h3>
                  <p className="text-xs text-[#665E55] max-w-md mx-auto mt-1">
                    Try broadening your filters, lowering your rating threshold, or clearing specific constraints.
                  </p>
                </div>
                <div className="flex items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleClearAll}
                    className="rounded-xl bg-[#12100E] px-4 py-2 text-xs font-bold text-white hover:bg-black transition cursor-pointer"
                  >
                    Clear All Filters
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="rounded-xl border border-[#DDD6C9] bg-white px-4 py-2 text-xs font-semibold text-[#12100E] hover:bg-[#F5F0E8] transition cursor-pointer"
                  >
                    Edit Questionnaire
                  </button>
                </div>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {visibleToolItems.map(({ tool, matchScore }) => (
                  <DiscoverToolCard
                    key={tool.id}
                    tool={tool}
                    viewMode="grid"
                    onSelect={onSelectTool}
                    isSaved={savedToolIds.has(tool.id)}
                    onToggleSave={onToggleSave}
                    isCompared={comparedToolIds.has(tool.id)}
                    onToggleCompare={onToggleCompare}
                    onToast={onToast}
                    matchScore={matchScore}
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-3.5">
                {visibleToolItems.map(({ tool, matchScore }) => (
                  <DiscoverToolCard
                    key={tool.id}
                    tool={tool}
                    viewMode="list"
                    onSelect={onSelectTool}
                    isSaved={savedToolIds.has(tool.id)}
                    onToggleSave={onToggleSave}
                    isCompared={comparedToolIds.has(tool.id)}
                    onToggleCompare={onToggleCompare}
                    onToast={onToast}
                    matchScore={matchScore}
                  />
                ))}
              </div>
            )}

            {/* Load More Button */}
            {!isMoreFiltersOpen && remainingCount > 0 && (
              <div className="text-center pt-4">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 12)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#DDD6C9] bg-white hover:bg-[#F5F0E8] px-6 py-3 text-xs font-bold text-[#12100E] transition shadow-2xs cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Load More • {remainingCount} left</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ================= FIND MY TOOL MODAL ================= */}
      <FindMyToolModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        answers={questionnaireAnswers}
        onSaveAnswers={(newAnswers) => {
          setQuestionnaireAnswers(newAnswers);
          onToast('Updated recommendations based on your preferences!');
        }}
        onResetAnswers={() => {
          setQuestionnaireAnswers({
            tasks: [],
            userTypes: [],
            budget: '',
            priorities: [],
            technical: {
              apiAccess: false,
              openSource: false,
              worksWithDocuments: false,
              multimodalInput: false,
              commercialUse: false,
              selfHosted: false,
            },
          });
          onToast('Reset personalized questionnaire answers');
        }}
        customTasks={customTasks}
        onAddCustomTask={(task) => setCustomTasks((prev) => [...prev, task])}
        customUserTypes={customUserTypes}
        onAddCustomUserType={(userType) => setCustomUserTypes((prev) => [...prev, userType])}
        customPriorities={customPriorities}
        onAddCustomPriority={(priority) => setCustomPriorities((prev) => [...prev, priority])}
      />
    </div>
  );
};
